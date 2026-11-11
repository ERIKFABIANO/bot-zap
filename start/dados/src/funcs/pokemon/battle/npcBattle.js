import {lockFor} from '../ranked/store.js';
/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║     POKÉMON MMORPG - BATALHA DE EQUIPE CONTRA NPC (2.0)         ║
 * ║  Ginásios / Elite Four / Campeão interativos, time completo,    ║
 * ║  reaproveitando o motor de combate (tipo, STAB, PP, status).    ║
 * ╚══════════════════════════════════════════════════════════════════╝
 *
 * Esta tabela (`npc_battles`) é intencionalmente separada da tabela `battles`
 * usada pelo PvP e pelo PvE de 1 Pokémon (battle/npc.js). Isso garante que
 * qualquer ajuste de regra feito aqui (Ginásio/Elite Four/Campeão/Ranqueada
 * futura) nunca arrisque corromper ou travar o fluxo de PvP existente.
 *
 * Contrato pensado para ser reaproveitado por uma futura Batalha Ranqueada
 * (ver RANKED_MODE_CONTRACT no final do arquivo): o mesmo conceito de sessão,
 * snapshot de equipe e resolução de turno pode trocar o "time NPC" por um
 * segundo jogador humano, sem recompensas/Elo ativados nesta entrega.
 */

import { getDB } from '../core/database.js';
import { getParty, getPokemonById, generateMovesForPokemon } from '../core/trainer.js';
import { getPokemon, getMove, calculateStats, generateIVs, generateEVs, getRandomNature, formatPokemonName } from '../core/pokeapi.js';
import { calculateDamage, getTypeEffectiveness, checkAccuracy, checkCrit } from './battle.js';
import { addLog, LOG_TYPES } from '../core/logger.js';
import { SHOP_ITEMS } from '../economy/shop.js';

const MAX_PARTY_SIZE = 6;
const DEFAULT_TURN_TIMEOUT_MS = 15 * 60 * 1000; // 15 minutos por turno (mesmo padrão do PvE atual)

// Struggle: usado apenas quando TODOS os golpes de um lado ficam sem PP.
// Simplificação documentada: sem recuo de dano (diferente do jogo oficial),
// para manter o motor previsível e fácil de testar.
const STRUGGLE_MOVE = { name: 'struggle', pp: 1, maxPp: 1, power: 50, accuracy: 100, type: 'normal', damageClass: 'physical', ailment: null, ailmentChance: 0, critRate: 0 };

function now() {
  return Date.now();
}

function parseTypes(tList) {
  if (!Array.isArray(tList) || tList.length === 0) return ['normal'];
  return tList.map(t => (typeof t === 'string' ? t : (t?.type?.name || t?.name || 'normal'))).map(t => String(t).toLowerCase()).filter(Boolean);
}

function rowToSession(row) {
  if (!row) return null;
  return {
    ...row,
    playerPartyIds: JSON.parse(row.player_party_ids || '[]'),
    playerMovesCache: JSON.parse(row.player_moves_cache || '{}'),
    playerTypesCache: JSON.parse(row.player_types_cache || '{}'),
    // `playerSnapshot`: ÚNICA fonte de verdade para HP/status/golpes/PP/tipos
    // do time do jogador DURANTE a batalha (ver cabeçalho do arquivo). Nunca
    // ler `pokemon`/`getParty`/`getPokemonById` para decidir o combate — só
    // este array, congelado no início da sessão e atualizado a cada turno
    // exclusivamente dentro desta tabela (`npc_battles`).
    playerSnapshot: JSON.parse(row.player_snapshot || '[]'),
    npcTeam: JSON.parse(row.npc_team || '[]'),
    rewardPayload: JSON.parse(row.reward_payload || '{}'),
    battleLog: JSON.parse(row.battle_log || '[]')
  };
}

/** Clona o snapshot do jogador (deep clone, inclusive dos golpes) para mutação segura dentro de um turno. */
function cloneSnapshot(playerSnapshot) {
  return (playerSnapshot || []).map(mon => ({ ...mon, moves: (mon.moves || []).map(mv => ({ ...mv })) }));
}

/** Busca um Pokémon do jogador EXCLUSIVAMENTE no snapshot congelado da sessão (nunca no banco). */
function findSnapshotMon(session, pokemonId) {
  if (pokemonId === null || pokemonId === undefined) return null;
  return (session.playerSnapshot || []).find(m => String(m.id) === String(pokemonId)) || null;
}

function getSessionById(id) {
  const db = getDB();
  return rowToSession(db.prepare('SELECT * FROM npc_battles WHERE id = ?').get(id));
}

/**
 * Expira sessões cujo prazo de turno estourou. Diferente do PvP, aqui não há
 * "passar o turno" — uma sessão expirada apenas encerra sem recompensa,
 * preservando badges/progresso (a derrota explícita é tratada separadamente).
 */
export function cleanExpiredNpcTeamBattles() {
  const db = getDB();
  const cutoff = now();
  const expiring = db.prepare(`SELECT * FROM npc_battles WHERE status = 'active' AND expires_at < ?`).all(cutoff);
  for (const row of expiring) {
    try { applyFinalSnapshotToDatabase(rowToSession(row)); } catch (e) { /* nunca corromper a sessão por isso */ }
  }
  db.prepare(`UPDATE npc_battles SET status = 'expired' WHERE status = 'active' AND expires_at < ?`).run(cutoff);
}

export function getActiveNpcTeamBattle(userId, groupId) {
  cleanExpiredNpcTeamBattles();
  const db = getDB();
  const row = db.prepare(`
    SELECT * FROM npc_battles WHERE user_id = ? AND group_id = ? AND status = 'active'
    ORDER BY id DESC LIMIT 1
  `).get(userId, groupId);
  return rowToSession(row);
}

/**
 * Sessões já encerradas (status != 'active') que ficaram sem liquidar por
 * queda/erro: snapshot final ainda não aplicado, ou vitória sem recompensa
 * paga. Ver recoverPendingNpcTeamVictories em gym.js.
 */
export function getUnsettledNpcTeamBattles(userId, groupId) {
  const db = getDB();
  return db.prepare(`
    SELECT * FROM npc_battles
    WHERE user_id = ? AND group_id = ? AND status != 'active'
      AND (snapshot_applied = 0 OR (status = 'victory' AND reward_granted = 0))
    ORDER BY id ASC
  `).all(userId, groupId).map(rowToSession);
}

/**
 * Retorna um Pokémon do jogador a partir do snapshot congelado da sessão
 * (ver `playerSnapshot` em rowToSession). EXPORTADO para a tela de batalha
 * (handler.js) poder renderizar o Pokémon ativo/trocas sem nunca tocar no
 * banco em uma sessão ativa — ver docs/COMBATE_GINASIO_2_0.md.
 */
export function getSnapshotPokemon(session, pokemonId) {
  return findSnapshotMon(session, pokemonId);
}

function getAlivePartyMembers(session) {
  return (session.playerSnapshot || []).filter(p => p && Number(p.current_hp) > 0);
}

/** Verdadeiro quando o Pokémon ativo do jogador desmaiou e ele precisa escolher um substituto. */
export function isAwaitingPlayerSwitch(session) {
  const active = findSnapshotMon(session, session.player_active_id);
  const aliveOthers = getAlivePartyMembers(session).filter(p => String(p.id) !== String(session.player_active_id));
  if (!active || Number(active.current_hp) <= 0) {
    return aliveOthers.length > 0;
  }
  return false;
}

export function computeSurvivorCounts(session) {
  const snapshot = session.playerSnapshot || [];
  const playerAlive = snapshot.filter(p => Number(p.current_hp) > 0).length;
  const npcAlive = session.npcTeam.filter(m => Number(m.current_hp) > 0).length;
  return {
    playerAlive, playerTotal: snapshot.length,
    npcAlive, npcTotal: session.npcTeam.length
  };
}

/**
 * Reimplementação PURA (sem efeitos colaterais no banco) do tick de status no
 * início do turno. battle.js:processStatusEffect grava direto na tabela
 * `pokemon` — inaceitável aqui, pois corromperia o isolamento do snapshot.
 * Mantém a mesma mecânica (queimadura/veneno/congelamento/sono/paralisia),
 * mas só muta o objeto em memória recebido (snapshot do jogador OU NPC).
 */
function applySnapshotStatusTick(mon) {
  const status = mon.status_condition || 'none';
  let skipTurn = false;
  let damage = 0;
  let message = '';
  const pokeName = formatPokemonName(mon.species_name);

  if (status === 'burn') {
    damage = Math.max(1, Math.floor(mon.stat_hp * 0.0625));
    message = `🔥 *QUEIMADURA* • *${pokeName}* sofreu *${damage} HP* de dano!`;
  } else if (status === 'poison') {
    damage = Math.max(1, Math.floor(mon.stat_hp * 0.125));
    message = `☠️ *VENENO* • *${pokeName}* sofreu *${damage} HP* de dano!`;
  } else if (status === 'freeze') {
    skipTurn = Math.random() < 0.5;
    if (skipTurn) message = `❄️ *CONGELADO* • *${pokeName}* está preso no gelo!`;
    else {
      message = `❄️ *DESCONGELOU* • *${pokeName}* se libertou do gelo!`;
      mon.status_condition = 'none';
    }
  } else if (status === 'sleep') {
    skipTurn = true;
    message = `💤 *DORMINDO* • *${pokeName}* está em sono profundo...`;
    if (Math.random() < 0.33) {
      skipTurn = false;
      message = `💤 *ACORDOU!* • *${pokeName}* abriu os olhos!`;
      mon.status_condition = 'none';
    }
  } else if (status === 'paralysis') {
    skipTurn = Math.random() < 0.25;
    if (skipTurn) message = `⚡ *PARALISIA* • *${pokeName}* não consegue se mover!`;
  }

  if (damage > 0) {
    mon.current_hp = Math.max(0, Number(mon.current_hp) - damage);
  }

  return { skipTurn, damage, message };
}

async function resolveMoveData(moveEntry) {
  const fallback = {
    name: moveEntry.name, pp: moveEntry.pp ?? 20, maxPp: moveEntry.maxPp ?? moveEntry.pp ?? 20,
    power: 50, accuracy: 100, type: 'normal', damageClass: 'physical', ailment: null, ailmentChance: 0, critRate: 0
  };
  let data = null;
  try { data = await getMove(moveEntry.name); } catch (e) { data = null; }
  if (!data || typeof data !== 'object') return fallback;

  const typeName = (typeof data.type === 'string' ? data.type : data.type?.name) || 'normal';
  const damageClassName = (typeof data.damage_class === 'string' ? data.damage_class : data.damage_class?.name) || 'physical';
  const ailmentName = data.meta?.ailment?.name;

  return {
    name: moveEntry.name,
    pp: moveEntry.pp ?? (data.pp || 20),
    maxPp: moveEntry.maxPp ?? moveEntry.pp ?? (data.pp || 20),
    power: (data.power && data.power > 0) ? data.power : 50,
    accuracy: data.accuracy || 100,
    type: typeName.toLowerCase(),
    damageClass: damageClassName,
    ailment: (ailmentName && ailmentName !== 'none') ? ailmentName : null,
    ailmentChance: data.meta?.ailment_chance || ((damageClassName === 'status' && ailmentName && ailmentName !== 'none') ? 100 : 0),
    critRate: data.meta?.crit_rate || 0
  };
}

/** Resolve tipos + golpes (poder/precisão/categoria reais) de um Pokémon do jogador uma única vez. */
export async function resolvePlayerCombatProfile(pokemon) {
  let pokeData = null;
  try { pokeData = await getPokemon(pokemon.species_id || pokemon.species_name); } catch (e) { pokeData = null; }
  const types = parseTypes(pokeData?.types);
  const sourceMoves = (pokemon.moves && pokemon.moves.length) ? pokemon.moves : [{ name: 'tackle', pp: 20, maxPp: 20 }];
  const moves = await Promise.all(sourceMoves.map(resolveMoveData));
  return { types, moves };
}

function normalizeNpcMon(mon, idx) {
  const moves = (mon.moves && mon.moves.length ? mon.moves : [{ name: 'tackle' }]).map(m => ({
    name: m.name,
    pp: m.pp ?? 20,
    maxPp: m.maxPp ?? m.pp ?? 20,
    power: (m.power && m.power > 0) ? m.power : 50,
    accuracy: m.accuracy || 100,
    type: (typeof m.type === 'string' ? m.type : m.type?.name) || 'normal',
    damageClass: (typeof m.damageClass === 'string' ? m.damageClass : (m.damage_class?.name || m.damageClass)) || 'physical',
    ailment: m.ailment || null,
    ailmentChance: m.ailmentChance || 0,
    critRate: m.critRate || 0
  }));
  const statHp = Math.max(1, Math.floor(mon.stat_hp || mon.hp || 50));
  return {
    id: mon.id ?? `npc_${idx}_${mon.species_id || mon.species_name || idx}`,
    species_id: mon.species_id,
    species_name: mon.species_name,
    level: mon.level || 50,
    stat_hp: statHp,
    current_hp: Math.max(0, Math.min(statHp, mon.current_hp ?? statHp)),
    stat_atk: Math.max(1, Math.floor(mon.stat_atk || 50)),
    stat_def: Math.max(1, Math.floor(mon.stat_def || 50)),
    stat_spa: Math.max(1, Math.floor(mon.stat_spa || mon.stat_atk || 50)),
    stat_spd: Math.max(1, Math.floor(mon.stat_spd || mon.stat_def || 50)),
    stat_spe: Math.max(1, Math.floor(mon.stat_spe || 50)),
    types: Array.isArray(mon.types) && mon.types.length ? mon.types.map(t => String(t).toLowerCase()) : ['normal'],
    moves,
    status_condition: mon.status_condition || 'none'
  };
}

/**
 * Monta um time NPC completo (stats reais via PokeAPI) a partir de specs simples
 * [{ id, name, level }]. Usado pelos Ginásios, Elite Four e Campeão. Em caso de
 * falha de rede, cai em um fallback fixo (nunca trava a batalha).
 */
export async function buildNpcTeamFromSpecs(specs, opts = {}) {
  // hpMultiplier: ajuste de dificuldade aplicado SOMENTE ao HP máximo/inicial, uma única
  // vez na montagem do time (a sessão guarda o time pronto; retomada não reaplica).
  const { statMultiplier = 1, hpMultiplier = 1 } = opts;
  const scaleHp = hp => Math.max(1, Math.round(hp * hpMultiplier));
  const team = [];
  for (const spec of specs) {
    let pokeData = null;
    try { pokeData = await getPokemon(spec.id); } catch (e) { pokeData = null; }
    const level = spec.level || 50;

    if (!pokeData) {
      team.push(normalizeNpcMon({
        species_id: spec.id, species_name: spec.name, level,
        stat_hp: scaleHp(110 * statMultiplier), stat_atk: 85 * statMultiplier, stat_def: 80 * statMultiplier,
        stat_spa: 85 * statMultiplier, stat_spd: 80 * statMultiplier, stat_spe: 75 * statMultiplier,
        types: ['normal'],
        moves: [{ name: 'tackle' }, { name: 'hyper-beam', power: 150 }]
      }, team.length));
      continue;
    }

    const getBase = (key) => pokeData.stats.find(s => s.stat.name === key)?.base_stat || 50;
    const base = {
      hp: getBase('hp'), attack: getBase('attack'), defense: getBase('defense'),
      special_attack: getBase('special-attack'), special_defense: getBase('special-defense'), speed: getBase('speed')
    };
    const stats = calculateStats(base, generateIVs(), generateEVs(), level, getRandomNature());
    const types = parseTypes(pokeData.types);
    const rawMoves = generateMovesForPokemon(pokeData, level);
    const moves = await Promise.all(rawMoves.map(resolveMoveData));

    team.push(normalizeNpcMon({
      species_id: spec.id, species_name: spec.name || pokeData.name, level,
      stat_hp: scaleHp(Math.floor(stats.hp * statMultiplier)),
      stat_atk: Math.floor(stats.atk * statMultiplier),
      stat_def: Math.floor(stats.def * statMultiplier),
      stat_spa: Math.floor(stats.spa * statMultiplier),
      stat_spd: Math.floor(stats.spd * statMultiplier),
      stat_spe: Math.floor(stats.spe * statMultiplier),
      types, moves
    }, team.length));
  }
  return team;
}

/**
 * Teto de nível na batalha (ex.: Elite Four = 90). Pokémon acima do teto lutam
 * no teto: o ENTRY do snapshot (nunca o Pokémon real) recebe nível e stats
 * recalculados com os IV/EV/nature reais já gravados. HP atual é mantido
 * proporcional ao HP máximo anterior: round(hp * novoMax / maxAnterior), mínimo
 * 1 se vivo; HP 0 continua 0. Guarda `real_level`/`real_stat_hp` para a
 * finalização reconverter o HP (ver applyFinalSnapshotToDatabase). Sem teto ou
 * Pokémon <= teto: entry inalterado. Se a espécie não puder ser resolvida,
 * cai em escala proporcional dos stats atuais (cap / nível).
 */
export async function applyBattleLevelCap(entry, mon, cap) {
  if (!cap || Number(mon.level) <= cap) return entry;

  let stats = null;
  try {
    const pokeData = await getPokemon(mon.species_id);
    if (pokeData?.stats) {
      const base = { hp: 45, attack: 45, defense: 45, special_attack: 45, special_defense: 45, speed: 45 };
      for (const s of pokeData.stats) {
        const key = s.stat.name.replace('-', '_');
        if (key in base) base[key] = s.base_stat;
      }
      const ivs = { hp: mon.iv_hp ?? 0, atk: mon.iv_atk ?? 0, def: mon.iv_def ?? 0, spa: mon.iv_spa ?? 0, spd: mon.iv_spd ?? 0, spe: mon.iv_spe ?? 0 };
      const evs = { hp: mon.ev_hp ?? 0, atk: mon.ev_atk ?? 0, def: mon.ev_def ?? 0, spa: mon.ev_spa ?? 0, spd: mon.ev_spd ?? 0, spe: mon.ev_spe ?? 0 };
      stats = calculateStats(base, ivs, evs, cap, mon.nature);
    }
  } catch (e) { stats = null; }
  if (!stats) {
    const ratio = cap / Math.max(1, Number(mon.level));
    const scale = v => Math.max(1, Math.floor(Number(v) * ratio));
    stats = { hp: scale(mon.stat_hp), atk: scale(mon.stat_atk), def: scale(mon.stat_def), spa: scale(mon.stat_spa), spd: scale(mon.stat_spd), spe: scale(mon.stat_spe) };
  }

  const oldMax = Math.max(1, Number(mon.stat_hp) || 1);
  const currentHp = Number(mon.current_hp) > 0
    ? Math.max(1, Math.min(stats.hp, Math.round(Number(mon.current_hp) * stats.hp / oldMax)))
    : 0;
  return {
    ...entry,
    level: cap, real_level: mon.level, real_stat_hp: mon.stat_hp,
    stat_hp: stats.hp, stat_atk: stats.atk, stat_def: stats.def, stat_spa: stats.spa, stat_spd: stats.spd, stat_spe: stats.spe,
    current_hp: currentHp
  };
}

/**
 * Equipe que entra na batalha: os `limit` primeiros Pokémon VIVOS do time, na
 * ordem de `party_slot` (o time já vem ordenado). Desmaiados não ocupam vaga;
 * time menor que o limite entra inteiro. Determinístico, sem estado extra: o
 * jogador controla a escolha reordenando com !lider/!equipar antes do desafio.
 */
export function selectBattleTeam(party, limit = MAX_PARTY_SIZE) {
  return (party || []).filter(p => Number(p.current_hp) > 0).slice(0, clampTeamLimit(limit));
}

function clampTeamLimit(limit) {
  return Math.max(1, Math.min(MAX_PARTY_SIZE, Math.floor(Number(limit)) || MAX_PARTY_SIZE));
}

/**
 * Inicia uma sessão de batalha de equipe contra NPC (Ginásio/Elite Four/Campeão).
 * `npcTeam` já deve vir pronto (ver buildNpcTeamFromSpecs ou um array já normalizado).
 */
export async function startNpcTeamBattle(userId, groupId, opts = {}) {
  if(lockFor(userId))return {success:false,message:'❌ Termine a partida ranqueada ou cancele o convite antes de iniciar ginásio/liga.'};
  const {
    mode, contextId = null, arenaTheme = 'default', battleMode = mode,
    npcTeam, npcLabel = 'Treinador NPC', rewardPayload = {}, turnTimeoutMs = DEFAULT_TURN_TIMEOUT_MS,
    maxPlayerTeam = MAX_PARTY_SIZE, maxPlayerLevel = null
  } = opts;

  if (!mode) throw new Error('startNpcTeamBattle: "mode" é obrigatório (gym|elite|champion|ranked).');
  if (!Array.isArray(npcTeam) || npcTeam.length === 0) {
    return { success: false, message: '❌ Não foi possível montar o time adversário. Tente novamente.' };
  }

  const existing = getActiveNpcTeamBattle(userId, groupId);
  if (existing) {
    return {
      success: false,
      alreadyActive: true,
      session: existing,
      message: '❌ Você já tem uma batalha de Ginásio/Liga em andamento! Conclua, troque de Pokémon ou desista (*!fugir*) antes de iniciar outra.'
    };
  }

  const party = getParty(userId, groupId);
  if (party.length === 0) {
    return { success: false, message: '❌ Você não tem Pokémon no time! Monte seu time com *!time*.' };
  }
  const aliveParty = party.filter(p => Number(p.current_hp) > 0);
  if (aliveParty.length === 0) {
    return { success: false, message: '❌ Todo o seu time está desmaiado! Use *!curar* no Centro Pokémon antes de desafiar.' };
  }

  // Limite de equipe da etapa: os N primeiros Pokémon VIVOS, na ordem dos
  // slots (ver selectBattleTeam). Os demais ficam de fora da sessão inteira.
  const battleTeam = selectBattleTeam(party, maxPlayerTeam);
  const playerPartyIds = battleTeam.map(p => p.id);
  const playerActive = battleTeam[0];

  // Resolve o perfil de combate (tipos + golpes reais) de TODO o time uma única
  // vez e monta o SNAPSHOT completo e congelado de cada Pokémon (estatísticas,
  // HP atual, status, golpes com PP/PP máximo, tipos, slot original). A partir
  // daqui, qualquer alteração externa ao time (!curar, !lider, box, venda,
  // troca, síntese, evolução) NUNCA mais é lida por esta sessão: toda decisão
  // de combate passa a usar exclusivamente `playerSnapshot` (ver rowToSession
  // e docs/COMBATE_GINASIO_2_0.md, seção "Isolamento da Sessão").
  const movesCache = {};
  const typesCache = {};
  const playerSnapshot = [];
  for (const mon of battleTeam) {
    let profile;
    try {
      profile = await resolvePlayerCombatProfile(mon);
    } catch (e) {
      profile = {
        types: ['normal'],
        moves: (mon.moves || []).map(m => ({
          name: m.name, pp: m.pp ?? 20, maxPp: m.maxPp ?? m.pp ?? 20,
          power: 50, accuracy: 100, type: 'normal', damageClass: 'physical', ailment: null, ailmentChance: 0, critRate: 0
        }))
      };
    }
    movesCache[mon.id] = profile.moves;
    typesCache[mon.id] = profile.types;
    playerSnapshot.push(await applyBattleLevelCap({
      id: mon.id,
      slot: mon.party_slot ?? playerSnapshot.length,
      species_id: mon.species_id,
      species_name: mon.species_name,
      level: mon.level,
      stat_hp: mon.stat_hp,
      stat_atk: mon.stat_atk,
      stat_def: mon.stat_def,
      stat_spa: mon.stat_spa,
      stat_spd: mon.stat_spd,
      stat_spe: mon.stat_spe,
      current_hp: mon.current_hp,
      status_condition: mon.status_condition || 'none',
      types: profile.types,
      moves: profile.moves.map(mv => ({ ...mv }))
    }, mon, maxPlayerLevel));
  }

  const normalizedNpcTeam = npcTeam.map((mon, idx) => normalizeNpcMon(mon, idx));

  const db = getDB();
  const expiresAt = now() + turnTimeoutMs;
  const insert = db.prepare(`
    INSERT INTO npc_battles (
      user_id, group_id, mode, context_id, arena_theme, battle_mode, npc_label,
      player_party_ids, player_moves_cache, player_types_cache, player_snapshot, player_active_id,
      npc_team, npc_active_index, turn, current_turn, status, reward_payload,
      battle_log, started_at, last_action, expires_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 1, 'player', 'active', ?, '[]', ?, ?, ?)
  `);
  const result = insert.run(
    userId, groupId, mode, contextId ? String(contextId) : null, arenaTheme, battleMode, npcLabel,
    JSON.stringify(playerPartyIds), JSON.stringify(movesCache), JSON.stringify(typesCache), JSON.stringify(playerSnapshot), playerActive.id,
    JSON.stringify(normalizedNpcTeam), JSON.stringify(rewardPayload), now(), now(), expiresAt
  );

  const session = getSessionById(result.lastInsertRowid);
  addLog(LOG_TYPES.BATTLE, { type: 'npc_team', mode, contextId, started: true }, groupId, userId);
  return { success: true, session, playerActive, npcActive: session.npcTeam[0], battleTeam, partySize: party.length, aliveCount: aliveParty.length, teamLimit: clampTeamLimit(maxPlayerTeam), levelCap: maxPlayerLevel, cappedIds: playerSnapshot.filter(m => m.real_level).map(m => m.id) };
}

function buildEngineMove(move) {
  return {
    power: move.power,
    accuracy: move.accuracy,
    damage_class: move.damageClass,
    type: move.type,
    meta: { crit_rate: move.critRate || 0, ailment: { name: move.ailment || 'none' }, ailment_chance: move.ailmentChance || 0 }
  };
}

function pickNpcMove(npcMon, defenderTypes) {
  const usable = (npcMon.moves || []).filter(m => (m.pp ?? 1) > 0);
  const pool = usable.length > 0 ? usable : [STRUGGLE_MOVE];
  let best = pool[0];
  let bestScore = -Infinity;
  for (const move of pool) {
    const eff = getTypeEffectiveness(move.type, defenderTypes);
    const stab = (npcMon.types || []).includes(move.type) ? 1.5 : 1;
    const score = move.power * eff * stab;
    if (score > bestScore) { bestScore = score; best = move; }
  }
  return best;
}

function persistSession(sessionRow, updates) {
  const db = getDB();
  const fields = Object.keys(updates).map(k => `${k} = ?`).join(', ');
  const values = Object.values(updates);
  db.prepare(`UPDATE npc_battles SET ${fields} WHERE id = ?`).run(...values, sessionRow.id);
  return getSessionById(sessionRow.id);
}

function appendLog(session, newLines) {
  return [...session.battleLog, ...newLines.filter(Boolean)];
}

/**
 * Resolve o contra-ataque/ataque do NPC contra o Pokémon ativo do jogador.
 * Retorna {messages, playerFainted}. Muda `playerMon` e `npcMon` SOMENTE em
 * memória (ambos os objetos recebidos devem ser clones do snapshot da
 * sessão) — NUNCA toca na tabela `pokemon`. É responsabilidade exclusiva do
 * chamador persistir o snapshot mutado em `npc_battles.player_snapshot`.
 */
function resolveNpcAction(npcMon, playerMon, playerTypes) {
  const messages = [];
  if (Number(npcMon.current_hp) <= 0) return { messages, playerFainted: false };

  const npcStatus = applySnapshotStatusTick(npcMon);
  if (npcStatus.message) messages.push(npcStatus.message);
  if (Number(npcMon.current_hp) <= 0) return { messages, playerFainted: false };
  if (npcStatus.skipTurn) return { messages, playerFainted: false };

  const move = pickNpcMove(npcMon, playerTypes);
  const engineMove = buildEngineMove(move);
  const npcName = formatPokemonName(npcMon.species_name);
  const playerName = formatPokemonName(playerMon.species_name);
  const moveFormatted = formatPokemonName(move.name);

  const hits = checkAccuracy(engineMove, npcMon, playerMon);
  if (move.pp !== undefined && move !== STRUGGLE_MOVE) move.pp = Math.max(0, move.pp - 1);

  if (!hits) {
    messages.push(`💨 *${npcName}* usou *${moveFormatted}* mas o ataque falhou!`);
    return { messages, playerFainted: false };
  }

  const isCrit = checkCrit(engineMove);
  const isSTAB = (npcMon.types || []).includes(move.type);
  const damageResult = calculateDamage(npcMon, playerMon, engineMove, { isCrit, isSTAB, defenderTypes: playerTypes });
  const rawDamage = damageResult?.damage || 0;
  const damageVal = Math.max(1, Math.floor(rawDamage));

  const playerMaxHp = Number(playerMon.stat_hp) || 50;
  const newPlayerHp = Math.max(0, Number(playerMon.current_hp) - damageVal);
  playerMon.current_hp = newPlayerHp;

  let msg = `🛡️ *${npcName}* usou *${moveFormatted}*!\n`;
  if (isCrit) msg += `💥 *Golpe Crítico!*\n`;
  if (damageResult.typeMod >= 2) msg += `🔥 *Super eficaz! (${damageResult.typeMod}x)*\n`;
  else if (damageResult.typeMod < 1 && damageResult.typeMod > 0) msg += `🛡️ *Pouco eficaz... (${damageResult.typeMod}x)*\n`;
  msg += `💢 Causou *${damageVal}* de dano em *${playerName}*!\n`;
  msg += newPlayerHp <= 0
    ? `😵 *${playerName} desmaiou!* (0/${playerMaxHp} HP)`
    : `❤️ HP de *${playerName}*: *${newPlayerHp}/${playerMaxHp} HP*`;
  messages.push(msg);

  if (newPlayerHp > 0 && move.ailment && Math.random() * 100 < (move.ailmentChance || 0)) {
    playerMon.status_condition = move.ailment;
    messages.push(`✨ *STATUS* • *${playerName}* foi afetado por *${move.ailment}*!`);
  }

  return { messages, playerFainted: newPlayerHp <= 0 };
}

// ─── IA de chefe (Elite Four e Campeão) ────────────────────────────────────
// Ginásios comuns seguem a IA simples (sempre o melhor golpe). Elite Four e
// Campeão leem o Pokémon do jogador e: trocam de Pokémon quando estão em
// desvantagem de tipo, usam itens de cura quando o HP fica baixo e escolhem o
// melhor Pokémon para entrar quando um desmaia. Estado persistido em
// `reward_payload.ai` (itens restantes, trocas feitas e turno da última troca).
const SMART_AI_MODES = Object.freeze({
  elite: { heals: 2, healPct: 0.5, healBelow: 0.35, healItem: 'Hyper Potion', maxSwitches: 3, curesStatus: false },
  champion: { heals: 3, healPct: 0.6, healBelow: 0.4, healItem: 'Full Restore', maxSwitches: 5, curesStatus: true }
});
const AI_SWITCH_COOLDOWN_TURNS = 3;

function getNpcAi(session) {
  const cfg = SMART_AI_MODES[session?.mode];
  if (!cfg) return null;
  const saved = session.rewardPayload?.ai || {};
  return { cfg, healsLeft: saved.healsLeft ?? cfg.heals, switches: saved.switches ?? 0, lastSwitchTurn: saved.lastSwitchTurn ?? -99 };
}

function aiPayload(session, ai) {
  return JSON.stringify({ ...(session.rewardPayload || {}), ai: { healsLeft: ai.healsLeft, switches: ai.switches, lastSwitchTurn: ai.lastSwitchTurn } });
}

function bestHitScore(attacker, defenderTypes, attacksOnly = false) {
  let best = 0;
  for (const move of attacker.moves || []) {
    if ((move.pp ?? 1) <= 0) continue;
    if (attacksOnly && (!(Number(move.power) > 0) || move.damageClass === 'status')) continue;
    const eff = getTypeEffectiveness(move.type, defenderTypes);
    const stab = (attacker.types || []).includes(move.type) ? 1.5 : 1;
    best = Math.max(best, (Number(move.power) || 50) * eff * stab);
  }
  return best;
}

function maxEffectivenessAgainst(attacker, defenderTypes) {
  let best = 0;
  for (const move of attacker.moves || []) {
    if ((move.pp ?? 1) <= 0 || !(Number(move.power) > 0) || move.damageClass === 'status') continue;
    best = Math.max(best, getTypeEffectiveness(move.type, defenderTypes));
  }
  return best || 1;
}

function matchupScore(npcMon, playerMon, playerTypes) {
  return bestHitScore(npcMon, playerTypes) / Math.max(1, bestHitScore(playerMon, npcMon.types || ['normal'], true));
}

function chooseNpcSwitch(npcTeam, activeIdx, playerMon, playerTypes, ai, turn) {
  if (ai.switches >= ai.cfg.maxSwitches || turn - ai.lastSwitchTurn < AI_SWITCH_COOLDOWN_TURNS) return -1;
  const active = npcTeam[activeIdx];
  if (maxEffectivenessAgainst(playerMon, active.types || ['normal']) < 2) return -1; // sem perigo de tipo
  let best = -1;
  let bestScore = matchupScore(active, playerMon, playerTypes) * 1.5; // só troca por uma melhora clara
  npcTeam.forEach((mon, idx) => {
    if (idx === activeIdx || Number(mon.current_hp) <= 0) return;
    if (Number(mon.current_hp) / Math.max(1, Number(mon.stat_hp)) < 0.5) return;
    if (maxEffectivenessAgainst(playerMon, mon.types || ['normal']) >= 2) return;
    const score = matchupScore(mon, playerMon, playerTypes);
    if (score > bestScore) { bestScore = score; best = idx; }
  });
  return best;
}

/**
 * Turno do NPC. Sem `ai` (ginásios comuns) é a IA simples de sempre. Com `ai`:
 * cura se o HP está baixo, troca se está em desvantagem de tipo, senão ataca.
 * Retorna também o índice do Pokémon NPC ativo (muda quando ele troca).
 */
function npcTakeTurn(session, npcTeam, activeIdx, playerMon, playerTypes, ai) {
  const npcMon = npcTeam[activeIdx];
  if (!ai) return { ...resolveNpcAction(npcMon, playerMon, playerTypes), activeIdx };
  if (Number(npcMon.current_hp) <= 0) return { messages: [], playerFainted: false, activeIdx };

  const trainer = session.npc_label || 'Treinador NPC';
  const name = formatPokemonName(npcMon.species_name);
  const maxHp = Math.max(1, Number(npcMon.stat_hp));
  if (ai.healsLeft > 0 && Number(npcMon.current_hp) / maxHp <= ai.cfg.healBelow) {
    npcMon.current_hp = Math.min(maxHp, Number(npcMon.current_hp) + Math.ceil(maxHp * ai.cfg.healPct));
    if (ai.cfg.curesStatus) npcMon.status_condition = 'none';
    ai.healsLeft -= 1;
    const left = ai.healsLeft > 0 ? `restam ${ai.healsLeft}` : 'era o último';
    return {
      messages: [`🧪 *${trainer}* usou *${ai.cfg.healItem}* em *${name}*!\n❤️ HP de *${name}*: *${npcMon.current_hp}/${maxHp} HP* (${left})`],
      playerFainted: false, activeIdx
    };
  }

  const turn = Number(session.turn) || 1;
  const swapTo = chooseNpcSwitch(npcTeam, activeIdx, playerMon, playerTypes, ai, turn);
  if (swapTo !== -1) {
    ai.switches += 1;
    ai.lastSwitchTurn = turn;
    return {
      messages: [`🔄 *${trainer}* percebeu a desvantagem, recolheu *${name}* e enviou *${formatPokemonName(npcTeam[swapTo].species_name)}*!`],
      playerFainted: false, activeIdx: swapTo
    };
  }
  return { ...resolveNpcAction(npcMon, playerMon, playerTypes), activeIdx };
}

/** Faz o time NPC avançar para o próximo Pokémon vivo (na IA de chefe, o de melhor confronto contra o jogador). Retorna a mensagem de troca ou null se não houver mais. */
function advanceNpcTeam(session, npcTeam, playerMon = null) {
  let nextIdx = -1;
  if (playerMon) {
    const playerTypes = playerMon.types || ['normal'];
    let bestScore = -Infinity;
    npcTeam.forEach((mon, idx) => {
      if (Number(mon.current_hp) <= 0) return;
      const score = matchupScore(mon, playerMon, playerTypes);
      if (score > bestScore) { bestScore = score; nextIdx = idx; }
    });
  } else {
    nextIdx = npcTeam.findIndex(m => Number(m.current_hp) > 0);
  }
  if (nextIdx === -1) return null;
  const nextMon = npcTeam[nextIdx];
  return { index: nextIdx, message: `🔄 *${session.npc_label || 'Treinador NPC'}* enviou *${formatPokemonName(nextMon.species_name)}*!` };
}

function finalizeOutcome(session, npcTeam, playerFaintedWithNoReserve) {
  if (npcTeam.every(m => Number(m.current_hp) <= 0)) return 'victory';
  if (playerFaintedWithNoReserve) return 'defeat';
  return 'active';
}

/**
 * Executa o golpe do jogador (1-4 ou nome) contra o Pokémon ativo do NPC,
 * depois resolve a IA do NPC. Troca automática do lado NPC ao desmaiar;
 * do lado jogador, exige escolha manual se houver mais de uma reserva viva
 * (auto-troca com aviso quando restar exatamente uma).
 */
export async function performPlayerMove(userId, groupId, moveInput) {
  const session = getActiveNpcTeamBattle(userId, groupId);
  if (!session) return { success: false, message: '❌ Você não está em uma batalha de Ginásio/Liga ativa!' };

  if (isAwaitingPlayerSwitch(session)) {
    return { success: false, awaitingSwitch: true, session, message: '❌ Seu Pokémon atual desmaiou! Escolha um substituto com *!trocar [slot]* antes de atacar.' };
  }

  // Clone do snapshot congelado: TODA leitura/escrita de HP/status/PP deste
  // turno acontece exclusivamente aqui, nunca em `getParty`/`getPokemonById`.
  const snapshot = cloneSnapshot(session.playerSnapshot);
  const activeIdx = snapshot.findIndex(m => String(m.id) === String(session.player_active_id));
  const playerMon = activeIdx !== -1 ? snapshot[activeIdx] : null;
  if (!playerMon || Number(playerMon.current_hp) <= 0) {
    return { success: false, battleEnded: true, message: '❌ Seu time inteiro foi derrotado nesta batalha.' };
  }

  const movesCache = playerMon.moves || [];
  let moveIdx = -1;
  const slot = parseInt(moveInput, 10) - 1;
  if (!isNaN(slot) && slot >= 0 && slot < movesCache.length) {
    moveIdx = slot;
  } else if (typeof moveInput === 'string') {
    const clean = moveInput.toLowerCase().replace(/[^a-z0-9]/g, '');
    moveIdx = movesCache.findIndex(m => m.name.toLowerCase().replace(/[^a-z0-9]/g, '') === clean || formatPokemonName(m.name).toLowerCase().replace(/[^a-z0-9]/g, '') === clean);
  }

  if (moveIdx === -1) {
    return { success: false, message: `❌ Movimento inválido. Use *!atacar [1-${movesCache.length}]* ou o nome do golpe.` };
  }
  const move = movesCache[moveIdx];
  if ((move.pp ?? 0) <= 0) {
    return { success: false, message: `❌ O golpe *${formatPokemonName(move.name)}* não tem mais PP!` };
  }

  const npcTeam = session.npcTeam.map(m => ({ ...m }));
  let npcMon = npcTeam[session.npc_active_index];
  const playerTypes = playerMon.types || ['normal'];
  const ai = getNpcAi(session);
  const logLines = [];

  // Status do próprio Pokémon antes de agir (queimadura, veneno, sono, etc.)
  const statusResult = applySnapshotStatusTick(playerMon);
  if (statusResult.message) logLines.push(statusResult.message);

  let playerFainted = Number(playerMon.current_hp) <= 0;

  if (!playerFainted && !statusResult.skipTurn) {
    const attackerName = formatPokemonName(playerMon.species_name);
    const npcName = formatPokemonName(npcMon.species_name);
    const moveFormatted = formatPokemonName(move.name);
    const engineMove = buildEngineMove(move);
    const isSTAB = playerTypes.includes(move.type);

    const hits = checkAccuracy(engineMove, playerMon, npcMon);
    move.pp = Math.max(0, (move.pp ?? 1) - 1);

    if (!hits) {
      logLines.push(`💨 *ERROU!* • *${attackerName}* usou *${moveFormatted}* mas o ataque falhou!`);
    } else {
      const isCrit = checkCrit(engineMove);
      const damageResult = calculateDamage(playerMon, npcMon, engineMove, { isCrit, isSTAB, defenderTypes: npcMon.types });
      const damageVal = Math.max(0, Math.floor(damageResult.damage || 0));
      const newNpcHp = Math.max(0, Number(npcMon.current_hp) - damageVal);
      npcMon.current_hp = newNpcHp;

      let msg = `⚔️ *${attackerName}* usou *${moveFormatted}*!\n`;
      if (isCrit) msg += `💥 *GOLPE CRÍTICO!*\n`;
      if (damageResult.typeMod >= 2) msg += `🔥 *SUPER EFICAZ! (${damageResult.typeMod}x)*\n`;
      else if (damageResult.typeMod < 1 && damageResult.typeMod > 0) msg += `🛡️ *Pouco eficaz... (${damageResult.typeMod}x)*\n`;
      else if (damageResult.typeMod === 0) msg += `🚫 *Sem efeito! (0x)*\n`;
      msg += `💢 Dano: *${damageVal} HP*\n`;
      msg += newNpcHp <= 0 ? `☠️ *${npcName}* desmaiou!` : `❤️ *${npcName}:* ${newNpcHp}/${npcMon.stat_hp} HP`;
      logLines.push(msg);

      if (newNpcHp > 0 && move.ailment && Math.random() * 100 < (move.ailmentChance || 0)) {
        npcMon.status_condition = move.ailment;
        logLines.push(`✨ *STATUS* • *${npcName}* foi afetado por *${move.ailment}*!`);
      }
    }
  }

  npcTeam[session.npc_active_index] = npcMon;

  // NPC desmaiou? Avança o time dele automaticamente (sem ação do jogador).
  if (Number(npcMon.current_hp) <= 0) {
    const advance = advanceNpcTeam(session, npcTeam, ai ? playerMon : null);
    if (advance) {
      logLines.push(advance.message);
      session.npc_active_index = advance.index;
      npcMon = npcTeam[advance.index];
    }
  }

  const npcAllFainted = npcTeam.every(m => Number(m.current_hp) <= 0);

  // Se o jogador não desmaiou e o NPC ainda tem Pokémon, ele contra-ataca.
  if (!npcAllFainted && !playerFainted) {
    const npcAction = npcTakeTurn(session, npcTeam, session.npc_active_index, playerMon, playerTypes, ai);
    logLines.push(...npcAction.messages);
    session.npc_active_index = npcAction.activeIdx;
    playerFainted = npcAction.playerFainted;
  }

  const newLog = appendLog(session, logLines);
  const aliveOthers = snapshot.filter(p => Number(p.current_hp) > 0 && String(p.id) !== String(playerMon.id));

  let outcome = 'active';
  let nextActiveId = session.player_active_id;
  if (npcAllFainted) {
    outcome = 'victory';
  } else if (playerFainted) {
    if (aliveOthers.length === 0) {
      outcome = 'defeat';
    } else if (aliveOthers.length === 1) {
      nextActiveId = aliveOthers[0].id;
      newLog.push(`🔄 *TROCA AUTOMÁTICA!* Seu último substituto, *${formatPokemonName(aliveOthers[0].species_name)}*, entrou em campo!`);
    } // else: mantém player_active_id apontando pro desmaiado → isAwaitingPlayerSwitch cuida do resto
  }

  const updated = persistSession(session, {
    npc_team: JSON.stringify(npcTeam),
    npc_active_index: session.npc_active_index,
    player_active_id: nextActiveId,
    player_snapshot: JSON.stringify(snapshot),
    status: outcome === 'active' ? 'active' : outcome,
    turn: (session.turn || 1) + 1,
    battle_log: JSON.stringify(newLog),
    last_action: now(),
    expires_at: now() + DEFAULT_TURN_TIMEOUT_MS,
    ...(ai ? { reward_payload: aiPayload(session, ai) } : {})
  });

  if (outcome === 'victory' || outcome === 'defeat') {
    addLog(LOG_TYPES.BATTLE, { type: 'npc_team', mode: session.mode, contextId: session.context_id, won: outcome === 'victory' }, session.group_id, userId);
    // Batalha terminou de verdade (não só mais um turno): aplica o estado
    // final (HP/status/PP) do snapshot de volta aos Pokémon reais do
    // jogador, exatamente uma vez (ver applyFinalSnapshotToDatabase).
    applyFinalSnapshotToDatabase(updated);
  }

  return {
    success: true,
    battleEnded: outcome !== 'active',
    won: outcome === 'victory',
    lost: outcome === 'defeat',
    awaitingSwitch: outcome === 'active' && isAwaitingPlayerSwitch(updated),
    session: updated,
    message: logLines.join('\n\n')
  };
}

export async function performSwitch(userId, groupId, pokemonId) {
  const session = getActiveNpcTeamBattle(userId, groupId);
  if (!session) return { success: false, message: '❌ Você não está em uma batalha de Ginásio/Liga ativa!' };

  const isValidMember = session.playerPartyIds.some(id => String(id) === String(pokemonId));
  if (!isValidMember) return { success: false, message: '❌ Esse Pokémon não faz parte da sua equipe nesta batalha (equipe travada no início do combate).' };

  // Clone do snapshot congelado (nunca o time vivo do banco) para decidir e
  // mutar a troca com segurança.
  const snapshot = cloneSnapshot(session.playerSnapshot);
  const targetIdx = snapshot.findIndex(m => String(m.id) === String(pokemonId));
  const target = targetIdx !== -1 ? snapshot[targetIdx] : null;
  if (!target) return { success: false, message: '❌ Pokémon não encontrado.' };
  if (Number(target.current_hp) <= 0) return { success: false, message: '❌ Este Pokémon está desmaiado!' };
  if (String(target.id) === String(session.player_active_id) && !isAwaitingPlayerSwitch(session)) {
    return { success: false, message: '❌ Este Pokémon já está em campo!' };
  }

  const npcTeam = session.npcTeam.map(m => ({ ...m }));
  const npcMon = npcTeam[session.npc_active_index];
  const playerTypes = target.types || ['normal'];
  const ai = getNpcAi(session);
  const switchMsg = `🔄 *TROCA!* *${formatPokemonName(target.species_name)}* entrou em campo!`;
  const logLines = [switchMsg];

  // Troca forçada (o Pokémon ativo desmaiou) só repõe o campo: o NPC já agiu no
  // turno em que derrubou o Pokémon e não ganha uma ação extra. A próxima ação é
  // do jogador, como no PvP/ranqueada. A troca voluntária continua gastando o turno.
  const forcedSwitch = isAwaitingPlayerSwitch(session);
  let playerFainted = false;
  if (!forcedSwitch && Number(npcMon.current_hp) > 0) {
    const npcAction = npcTakeTurn(session, npcTeam, session.npc_active_index, target, playerTypes, ai);
    logLines.push(...npcAction.messages);
    session.npc_active_index = npcAction.activeIdx;
    playerFainted = npcAction.playerFainted;
  }

  const newLog = appendLog(session, logLines);
  const aliveOthers = snapshot.filter(p => Number(p.current_hp) > 0 && String(p.id) !== String(target.id));

  let outcome = 'active';
  let nextActiveId = target.id;
  if (playerFainted) {
    if (aliveOthers.length === 0) {
      outcome = 'defeat';
    } else if (aliveOthers.length === 1) {
      nextActiveId = aliveOthers[0].id;
      newLog.push(`🔄 *TROCA AUTOMÁTICA!* Seu último substituto, *${formatPokemonName(aliveOthers[0].species_name)}*, entrou em campo!`);
    }
  }

  const updated = persistSession(session, {
    npc_team: JSON.stringify(npcTeam),
    npc_active_index: session.npc_active_index,
    player_active_id: nextActiveId,
    player_snapshot: JSON.stringify(snapshot),
    status: outcome,
    turn: (session.turn || 1) + 1,
    battle_log: JSON.stringify(newLog),
    last_action: now(),
    expires_at: now() + DEFAULT_TURN_TIMEOUT_MS,
    ...(ai ? { reward_payload: aiPayload(session, ai) } : {})
  });

  if (outcome === 'defeat') {
    addLog(LOG_TYPES.BATTLE, { type: 'npc_team', mode: session.mode, contextId: session.context_id, won: false }, session.group_id, userId);
    applyFinalSnapshotToDatabase(updated);
  }

  return {
    success: true,
    battleEnded: outcome === 'defeat',
    lost: outcome === 'defeat',
    awaitingSwitch: outcome === 'active' && isAwaitingPlayerSwitch(updated),
    session: updated,
    message: logLines.join('\n\n')
  };
}

/**
 * Itens de cura do jogador na Liga (Elite Four e Campeão). O item sai do
 * inventário comprado na loja (nada é dado de graça) e há um limite por
 * batalha, assim como o NPC tem um número fixo de curas. Ginásios comuns
 * continuam sem itens. Usar o item gasta o turno: o NPC age em seguida.
 */
export const PLAYER_LEAGUE_ITEM_LIMIT = 1;
const LEAGUE_ITEM_MODES = new Set(['elite', 'champion']);

/** Opções do botão ITENS: só na Liga, só itens de cura que o jogador possui. */
export function getLeagueItemOptions(session, userId) {
  if (!LEAGUE_ITEM_MODES.has(session?.mode)) return { allowed: false };
  const used = Number(session.rewardPayload?.playerItemsUsed) || 0;
  const row = getDB().prepare('SELECT settings FROM trainers WHERE id = ?').get(userId);
  const medicine = JSON.parse(row?.settings || '{}').medicine || {};
  const items = Object.entries(medicine)
    .filter(([key, count]) => Number(count) > 0 && SHOP_ITEMS[key]?.category === 'medicine' && !SHOP_ITEMS[key].revive)
    .map(([key, count]) => ({ key, count: Number(count), name: SHOP_ITEMS[key].name, description: SHOP_ITEMS[key].description }));
  return { allowed: true, used, limit: PLAYER_LEAGUE_ITEM_LIMIT, remaining: Math.max(0, PLAYER_LEAGUE_ITEM_LIMIT - used), items };
}

export async function useNpcBattleItem(userId, groupId, itemKey) {
  const session = getActiveNpcTeamBattle(userId, groupId);
  if (!session) return { success: false, message: '❌ Você não está em uma batalha de Ginásio/Liga ativa!' };
  if (!LEAGUE_ITEM_MODES.has(session.mode)) {
    return { success: false, message: '❌ Itens não podem ser usados em batalhas de Ginásio. Na Elite Four e contra o Campeão você pode usar 1 item de cura comprado na loja. Use *!curar* antes de desafiar.' };
  }
  const used = Number(session.rewardPayload?.playerItemsUsed) || 0;
  if (used >= PLAYER_LEAGUE_ITEM_LIMIT) {
    return { success: false, message: `❌ Você já usou ${PLAYER_LEAGUE_ITEM_LIMIT === 1 ? 'o seu item' : `os seus ${PLAYER_LEAGUE_ITEM_LIMIT} itens`} desta batalha.` };
  }
  if (isAwaitingPlayerSwitch(session)) return { success: false, message: '❌ Seu Pokémon desmaiou! Escolha um substituto com *!trocar [slot]* antes de usar um item.' };

  const key = String(itemKey || '').toLowerCase();
  const item = SHOP_ITEMS[key];
  if (!item || item.category !== 'medicine' || item.revive || !(item.healAmount || item.healFull || item.curesStatus || item.cures)) {
    return { success: false, message: '❌ Use um item de cura: potion, super_potion, hyper_potion, max_potion, full_restore ou um remédio de status.' };
  }

  const db = getDB();
  const trainerRow = db.prepare('SELECT settings FROM trainers WHERE id = ?').get(userId);
  const settings = JSON.parse(trainerRow?.settings || '{}');
  if (!(Number(settings.medicine?.[key]) > 0)) {
    return { success: false, message: `❌ Você não tem *${item.name}* no inventário. Compre na loja (*!pk loja*) antes de desafiar a Liga.` };
  }

  const snapshot = cloneSnapshot(session.playerSnapshot);
  const active = snapshot.find(m => String(m.id) === String(session.player_active_id));
  const name = formatPokemonName(active.species_name);
  const maxHp = Math.max(1, Number(active.stat_hp));
  const hp = Number(active.current_hp) || 0;
  const status = active.status_condition || 'none';
  const healsHp = (item.healAmount || item.healFull) && hp < maxHp;
  const curesStatus = status !== 'none' && (item.curesStatus || item.cures === status);
  if (!healsHp && !curesStatus) return { success: false, message: `⚠️ *${item.name}* não teria efeito em *${name}* agora. Seu item não foi gasto.` };

  let itemMsg = `🧪 Você usou *${item.name}* em *${name}*!`;
  if (healsHp) {
    const gain = item.healFull ? maxHp - hp : Math.min(item.healAmount, maxHp - hp);
    active.current_hp = hp + gain;
    itemMsg += ` (+${gain} HP → ${active.current_hp}/${maxHp})`;
  }
  if (curesStatus) { active.status_condition = 'none'; itemMsg += ' Status curado!'; }
  itemMsg += ` • Itens nesta batalha: ${used + 1}/${PLAYER_LEAGUE_ITEM_LIMIT}`;

  const npcTeam = session.npcTeam.map(m => ({ ...m }));
  const ai = getNpcAi(session);
  const logLines = [itemMsg];
  let playerFainted = false;
  if (Number(npcTeam[session.npc_active_index]?.current_hp) > 0) {
    const npcAction = npcTakeTurn(session, npcTeam, session.npc_active_index, active, active.types || ['normal'], ai);
    logLines.push(...npcAction.messages);
    session.npc_active_index = npcAction.activeIdx;
    playerFainted = npcAction.playerFainted;
  }

  const aliveOthers = snapshot.filter(p => Number(p.current_hp) > 0 && String(p.id) !== String(active.id));
  const newLog = appendLog(session, logLines);
  let outcome = 'active';
  let nextActiveId = active.id;
  if (playerFainted) {
    if (aliveOthers.length === 0) outcome = 'defeat';
    else if (aliveOthers.length === 1) {
      nextActiveId = aliveOthers[0].id;
      newLog.push(`🔄 *TROCA AUTOMÁTICA!* Seu último substituto, *${formatPokemonName(aliveOthers[0].species_name)}*, entrou em campo!`);
    }
  }

  // Débito do inventário e estado da batalha na mesma transação.
  const payload = { ...(session.rewardPayload || {}), playerItemsUsed: used + 1, ...(ai ? { ai: { healsLeft: ai.healsLeft, switches: ai.switches, lastSwitchTurn: ai.lastSwitchTurn } } : {}) };
  let updated;
  db.transaction(() => {
    settings.medicine[key] = Number(settings.medicine[key]) - 1;
    if (settings.medicine[key] <= 0) delete settings.medicine[key];
    db.prepare('UPDATE trainers SET settings = ?, updated_at = ? WHERE id = ?').run(JSON.stringify(settings), Date.now(), userId);
    updated = persistSession(session, {
      npc_team: JSON.stringify(npcTeam),
      npc_active_index: session.npc_active_index,
      player_active_id: nextActiveId,
      player_snapshot: JSON.stringify(snapshot),
      status: outcome,
      turn: (session.turn || 1) + 1,
      battle_log: JSON.stringify(newLog),
      last_action: now(),
      expires_at: now() + DEFAULT_TURN_TIMEOUT_MS,
      reward_payload: JSON.stringify(payload)
    });
  })();

  if (outcome === 'defeat') {
    addLog(LOG_TYPES.BATTLE, { type: 'npc_team', mode: session.mode, contextId: session.context_id, won: false }, session.group_id, userId);
    applyFinalSnapshotToDatabase(updated);
  }
  return {
    success: true,
    battleEnded: outcome === 'defeat',
    lost: outcome === 'defeat',
    awaitingSwitch: outcome === 'active' && isAwaitingPlayerSwitch(updated),
    session: updated,
    message: logLines.join('\n\n')
  };
}

/** Desistir: encerra sem recompensa (badges/progresso já conquistados permanecem intactos). */
export function fleeNpcTeamBattle(userId, groupId) {
  const session = getActiveNpcTeamBattle(userId, groupId);
  if (!session) return { success: false, message: '❌ Você não está em uma batalha de Ginásio/Liga ativa!' };

  const updated = persistSession(session, { status: 'fled', last_action: now() });
  applyFinalSnapshotToDatabase(updated);
  addLog(LOG_TYPES.BATTLE, { type: 'npc_team', mode: session.mode, contextId: session.context_id, fled: true }, session.group_id, userId);
  return { success: true, message: '🏃 Você desistiu da batalha. Nenhuma recompensa foi concedida e seu progresso anterior foi mantido.' };
}

/**
 * Aplica o estado FINAL (HP/status/PP) do snapshot congelado de volta aos
 * Pokémon reais do jogador — a ÚNICA escrita na tabela `pokemon` feita por
 * uma batalha de Ginásio/Elite Four/Campeão, e só acontece quando a sessão
 * chega a um estado terminal (vitória/derrota/fuga/expiração).
 *
 * Atômica e idempotente via `snapshot_applied`: updates + marcação rodam em
 * uma transação SQLite; nunca aplica duas vezes o mesmo snapshot, mesmo com
 * retry, reconexão ou `cleanExpiredNpcTeamBattles` processando a mesma sessão
 * mais de uma vez. Falha inesperada propaga (rollback total). Nunca sobrescreve propriedade/nível/espécie/outros dados — só
 * current_hp, status_condition e o PP dos golpes (por nome) que ainda
 * existirem na lista de golpes real do Pokémon. Se o Pokémon não existir
 * mais ou tiver trocado de dono nesse meio tempo (vendido/doado/trocado por
 * qualquer caminho fora desta sessão), simplesmente o ignora.
 */
export function applyFinalSnapshotToDatabase(session) {
  const db = getDB();
  // Leitura + updates + marcação `snapshot_applied = 1` na MESMA transação:
  // erro inesperado reverte tudo (nenhum Pokémon fica parcialmente
  // atualizado) e deixa `snapshot_applied = 0`, permitindo novo retry.
  const run = db.transaction(() => {
    const row = db.prepare('SELECT snapshot_applied FROM npc_battles WHERE id = ?').get(session.id);
    if (!row || row.snapshot_applied) return false;

    for (const mon of (session.playerSnapshot || [])) {
      const live = getPokemonById(mon.id);
      // Ausente ou de outro dono (vendido/doado/trocado fora da sessão): ignorado de propósito.
      if (!live || String(live.owner_id) !== String(session.user_id)) continue;

      const liveMoves = Array.isArray(live.moves) ? live.moves : [];
      const mergedMoves = liveMoves.map(liveMove => {
        const snapMove = (mon.moves || []).find(m => m.name === liveMove.name);
        return snapMove ? { ...liveMove, pp: Math.max(0, Math.min(Number(snapMove.maxPp ?? liveMove.maxPp ?? snapMove.pp), Number(snapMove.pp))) } : liveMove;
      });

      // Pokémon com teto de nível: reconverte o HP proporcionalmente ao HP máximo REAL (nunca altera nível/stats reais).
      let snapshotHp = Number(mon.current_hp) || 0;
      if (mon.real_stat_hp && Number(mon.stat_hp) > 0 && Number(mon.real_stat_hp) !== Number(mon.stat_hp)) {
        snapshotHp = snapshotHp > 0 ? Math.max(1, Math.round(snapshotHp * Number(mon.real_stat_hp) / Number(mon.stat_hp))) : 0;
      }
      const finalHp = Math.max(0, Math.min(Number(live.stat_hp) || Number(mon.real_stat_hp) || Number(mon.stat_hp) || 0, snapshotHp));
      db.prepare('UPDATE pokemon SET current_hp = ?, status_condition = ?, moves = ? WHERE id = ?')
        .run(finalHp, mon.status_condition || 'none', JSON.stringify(mergedMoves), mon.id);
    }

    db.prepare('UPDATE npc_battles SET snapshot_applied = 1 WHERE id = ? AND snapshot_applied = 0').run(session.id);
    return true;
  });
  return run();
}

/**
 * Concede o direito de receber a recompensa exatamente uma vez. Quando
 * `grantFn` é informado, a marcação `reward_granted = 1` e a própria
 * concessão da recompensa (badge/progresso/moedas/XP) acontecem dentro da
 * MESMA transação SQLite: se `grantFn` lançar ou o processo cair no meio,
 * a transação inteira é revertida — nunca fica `reward_granted = 1` sem a
 * recompensa ter sido de fato entregue. Protege contra clique duplicado,
 * reconexão ou reenvio de mensagem (a cláusula WHERE garante que só a
 * primeira chamada vitoriosa executa `grantFn`).
 */
export function claimVictoryReward(sessionId, grantFn) {
  const db = getDB();
  const run = db.transaction(() => {
    const result = db.prepare(`UPDATE npc_battles SET reward_granted = 1 WHERE id = ? AND status = 'victory' AND reward_granted = 0`).run(sessionId);
    if (result.changes !== 1) return false;
    if (typeof grantFn === 'function') grantFn();
    return true;
  });
  return run();
}

/**
 * Contrato reservado para a futura Batalha Ranqueada (NÃO ativado nesta
 * entrega: sem comando público, sem Elo, sem recompensa).
 *
 * A ideia é reaproveitar literalmente esta mesma tabela/engine trocando o
 * "time NPC" por um snapshot do time de um segundo jogador humano:
 *  - mode: 'ranked'
 *  - npcTeam: snapshot do time do oponente (resolvePlayerCombatProfile nos
 *    dois lados, igual já fazemos aqui para o jogador)
 *  - resolveNpcAction seria substituído por um turno real do oponente
 *    (sem IA), alternando current_turn entre os dois userIds
 *  - arenaTheme: 'ranked_arena' (ver canvas/arenaThemes.js)
 *  - reward_payload incluiria variação de Elo e fairness de ambos os lados
 * Nada disso é chamado por nenhum comando hoje — é só a documentação do
 * encaixe para quando a Ranqueada for implementada.
 */
export const RANKED_MODE_CONTRACT = Object.freeze({
  mode: 'ranked',
  status: 'not_implemented',
  reusesTable: 'npc_battles',
  reusesRenderer: 'generateBattleScreen (arenaTheme: ranked_arena)',
  notes: 'Ver comentário acima desta constante para o plano de integração.'
});
