/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║          POKÉMON MMORPG - SISTEMA DE BATALHA                   ║
 * ║  Batalhas PvE e PvP com mecânicas autênticas                   ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

import { getDB, getGroupChampionshipSettings } from '../core/database.js';
import { getLeadPokemon, getPokemonById, updatePokemon, addPokemonExp, getOrCreateTrainer, addCoins, addTrainerExp, updateTrainer, getParty, generateMovesForPokemon } from '../core/trainer.js';
import { getMove, getPokemon, formatPokemonName, TYPE_EMOJI, TYPE_PT } from '../core/pokeapi.js';
import { updateEloAfterBattle } from '../core/elo.js';
import { addLog, LOG_TYPES } from '../core/logger.js';
import { SHOP_ITEMS } from '../economy/shop.js';
import { executeNpcAiCounterAttack, finalizeNpcBattle, updateNpcCooldown } from './npc.js';
import { applyBattleVictoryAffinity } from '../core/affinity.js';

// ═══════════════════════════════════════════════════
// TABELA DE EFICÁCIA DE TIPOS
// ═══════════════════════════════════════════════════
const TYPE_CHART = {
  normal:   { rock: 0.5, ghost: 0, steel: 0.5 },
  fire:     { fire: 0.5, water: 0.5, grass: 2, ice: 2, bug: 2, rock: 0.5, dragon: 0.5, steel: 2 },
  water:    { fire: 2, water: 0.5, grass: 0.5, ground: 2, rock: 2, dragon: 0.5 },
  electric: { water: 2, electric: 0.5, grass: 0.5, ground: 0, flying: 2, dragon: 0.5 },
  grass:    { fire: 0.5, water: 2, grass: 0.5, poison: 0.5, ground: 2, flying: 0.5, bug: 0.5, rock: 2, dragon: 0.5, steel: 0.5 },
  ice:      { fire: 0.5, water: 0.5, grass: 2, ice: 0.5, ground: 2, flying: 2, dragon: 2, steel: 0.5 },
  fighting: { normal: 2, ice: 2, poison: 0.5, flying: 0.5, psychic: 0.5, bug: 0.5, rock: 2, ghost: 0, dark: 2, steel: 2, fairy: 0.5 },
  poison:   { grass: 2, poison: 0.5, ground: 0.5, rock: 0.5, ghost: 0.5, steel: 0, fairy: 2 },
  ground:   { fire: 2, electric: 2, grass: 0.5, poison: 2, flying: 0, bug: 0.5, rock: 2, steel: 2 },
  flying:   { electric: 0.5, grass: 2, fighting: 2, bug: 2, rock: 0.5, steel: 0.5 },
  psychic:  { fighting: 2, poison: 2, psychic: 0.5, dark: 0, steel: 0.5 },
  bug:      { fire: 0.5, grass: 2, fighting: 0.5, flying: 0.5, psychic: 2, ghost: 0.5, dark: 2, steel: 0.5, fairy: 0.5 },
  rock:     { fire: 2, ice: 2, fighting: 0.5, ground: 0.5, flying: 2, bug: 2, steel: 0.5 },
  ghost:    { normal: 0, psychic: 2, ghost: 2, dark: 0.5 },
  dragon:   { dragon: 2, steel: 0.5, fairy: 0 },
  dark:     { fighting: 0.5, psychic: 2, ghost: 2, dark: 0.5, fairy: 0.5 },
  steel:    { fire: 0.5, water: 0.5, electric: 0.5, ice: 2, rock: 2, steel: 0.5, fairy: 2 },
  fairy:    { fire: 0.5, fighting: 2, poison: 0.5, dragon: 2, dark: 2, steel: 0.5 }
};

// ═══════════════════════════════════════════════════
// CONDIÇÕES DE STATUS
// ═══════════════════════════════════════════════════
const STATUS_CONDITIONS = {
  none: { name: 'Nenhum', emoji: '' },
  burn: { name: 'Queimadura', emoji: '🔥', damagePercent: 0.0625 },
  poison: { name: 'Envenenamento', emoji: '☠️', damagePercent: 0.125 },
  bad_poison: { name: 'Envenenamento Grave', emoji: '💜', damagePercent: 0.0625, stacks: true },
  freeze: { name: 'Congelamento', emoji: '❄️', skipTurn: 0.5 },
  sleep: { name: 'Sono', emoji: '💤', skipTurn: 1.0, turns: [1, 3] },
  paralysis: { name: 'Paralisia', emoji: '⚡', skipTurn: 0.25, speedReduction: 0.5 },
  confusion: { name: 'Confusão', emoji: '😵', selfDamage: 0.25 }
};

/**
 * Calcula a eficácia de um tipo de ataque contra tipos defensores
 */
function getTypeEffectiveness(attackType, defenderTypes) {
  let multiplier = 1.0;
  for (const defType of defenderTypes) {
    const chart = TYPE_CHART[attackType] || {};
    multiplier *= (chart[defType] !== undefined ? chart[defType] : 1.0);
  }
  return multiplier;
}

/**
 * Calcula o dano de um ataque
 */
function calculateDamage(attacker, defender, move, options = {}) {
  const { weather = 'none', isCrit = false, isSTAB = false } = options;

  if (!move || typeof move !== 'object') {
    move = { power: 50, damage_class: { name: 'physical' }, type: { name: 'normal' } };
  }

  // Categoria do move (suporta objeto ou string)
  let damageClassName = '';
  if (typeof move.damage_class === 'string') {
    damageClassName = move.damage_class;
  } else if (move.damage_class?.name) {
    damageClassName = move.damage_class.name;
  } else {
    damageClassName = 'physical';
  }

  if (damageClassName === 'status' || move.power === 0) {
    return { damage: 0, typeMod: 1.0, isCrit: false, stabMod: 1.0 };
  }

  const isPhysical = damageClassName === 'physical';
  const isSpecial = damageClassName === 'special';

  // Stats do atacante e defensor
  const atkStat = Math.max(1, (isPhysical ? attacker.stat_atk : attacker.stat_spa) || 10);
  const defStat = Math.max(1, (isPhysical ? defender.stat_def : defender.stat_spd) || 10);
  const level = Math.max(1, attacker.level || 1);

  // Poder base do move de ataque (mínimo 25, padrão 50 se não especificado)
  const power = Math.max(25, (move.power && move.power > 0) ? move.power : 50);

  // Fórmula de dano: ((2*Level/5+2) * Power * Atk/Def) / 50 + 2
  let damage = Math.floor(((2 * level / 5 + 2) * power * atkStat / defStat) / 50 + 2);

  // Modificadores
  const stabMod = isSTAB ? 1.5 : 1.0;

  // Eficácia de tipo
  const defenderTypes = options.defenderTypes || ['normal'];
  const moveType = (typeof move.type === 'string' ? move.type : move.type?.name) || 'normal';
  const typeMod = getTypeEffectiveness(moveType, defenderTypes);

  // Crítico: 1.5x
  const critMod = isCrit ? 1.5 : 1.0;

  // Variação aleatória (85-100%)
  const randomMod = (Math.floor(Math.random() * 16) + 85) / 100;

  // Clima
  let weatherMod = 1.0;
  if (weather === 'chuva') {
    if (moveType === 'water') weatherMod = 1.5;
    if (moveType === 'fire') weatherMod = 0.5;
  } else if (weather === 'sol') {
    if (moveType === 'fire') weatherMod = 1.5;
    if (moveType === 'water') weatherMod = 0.5;
  }

  // Fator de balanceamento autêntico (ajustado para batalhas durarem 30% a mais)
  const BATTLE_DAMAGE_MODIFIER = 0.65;

  let finalDamage = Math.floor(damage * stabMod * typeMod * critMod * randomMod * weatherMod * BATTLE_DAMAGE_MODIFIER);

  if (typeMod === 0) {
    finalDamage = 0;
  } else {
    // Para ataques que não são imunes, o dano respeita estritamente o tipo (counters)
    finalDamage = Math.max(1, finalDamage);
  }

  if (isNaN(finalDamage) || !isFinite(finalDamage)) {
    finalDamage = 1;
  }

  return { damage: finalDamage, typeMod, isCrit, stabMod };
}

/**
 * Verifica se o ataque acerta (precisão)
 */
function checkAccuracy(move, attacker, defender) {
  const accuracy = move.accuracy || 100;
  // Modificadores de evasão/precisão (simplificado)
  return Math.random() * 100 < accuracy;
}

/**
 * Verifica se é um crítico
 */
function checkCrit(move) {
  const critRatio = move.meta?.crit_rate || 0;
  const critChances = [0.0417, 0.125, 0.5, 1.0];
  return Math.random() < (critChances[Math.min(critRatio, 3)] || 0.0417);
}

/**
 * Aplica efeito de status
 */
function applyStatusEffect(pokemon, status, turns = null) {
  const statusData = STATUS_CONDITIONS[status];
  if (!statusData) return;

  const update = { status_condition: status };
  if (turns) update.status_turns = turns;
  updatePokemon(pokemon.id, update);
}

/**
 * Processa efeito de status no início do turno
 */
function processStatusEffect(pokemon) {
  const status = pokemon.status_condition;
  let skipTurn = false;
  let damage = 0;
  let message = '';
  const pokeName = formatPokemonName(pokemon.species_name);

  if (status === 'burn') {
    damage = Math.max(1, Math.floor(pokemon.stat_hp * 0.0625));
    message = `🔥 *QUEIMADURA* • *${pokeName}* sofreu *${damage} HP* de dano!`;
  } else if (status === 'poison') {
    damage = Math.max(1, Math.floor(pokemon.stat_hp * 0.125));
    message = `☠️ *VENENO* • *${pokeName}* sofreu *${damage} HP* de dano!`;
  } else if (status === 'freeze') {
    skipTurn = Math.random() < 0.5;
    if (skipTurn) message = `❄️ *CONGELADO* • *${pokeName}* está preso no gelo!`;
    else {
      message = `❄️ *DESCONGELOU* • *${pokeName}* se libertou do gelo!`;
      updatePokemon(pokemon.id, { status_condition: 'none' });
      pokemon.status_condition = 'none';
    }
  } else if (status === 'sleep') {
    skipTurn = true;
    message = `💤 *DORMINDO* • *${pokeName}* está em sono profundo...`;
    // 33% chance de acordar por turno
    if (Math.random() < 0.33) {
      skipTurn = false;
      message = `💤 *ACORDOU!* • *${pokeName}* abriu os olhos!`;
      updatePokemon(pokemon.id, { status_condition: 'none' });
      pokemon.status_condition = 'none';
    }
  } else if (status === 'paralysis') {
    skipTurn = Math.random() < 0.25;
    if (skipTurn) message = `⚡ *PARALISIA* • *${pokeName}* não consegue se mover!`;
  }

  if (damage > 0) {
    const newHp = Math.max(0, pokemon.current_hp - damage);
    pokemon.current_hp = newHp;
    updatePokemon(pokemon.id, { current_hp: newHp });
  }

  return { skipTurn, damage, message };
}

// ═══════════════════════════════════════════════════
// GERENCIAMENTO DE BATALHAS
// ═══════════════════════════════════════════════════

/**
 * Inicia uma batalha PvP
 */
async function startPvPBattle(challengerId, defenderId, groupId) {
  const db = getDB();

  if (challengerId === defenderId) {
    return { success: false, message: '❌ Você não pode desafiar a si mesmo! Tag outro treinador.' };
  }

  // Verificar se challenger ou defender já estão em uma batalha ativa ou pendente
  const existingBattle = db.prepare(`
    SELECT id, challenger_id FROM battles 
    WHERE (challenger_id IN (?, ?) OR defender_id IN (?, ?)) 
      AND status IN ('active', 'pending')
  `).get(challengerId, defenderId, challengerId, defenderId);

  if (existingBattle) {
    if (existingBattle.challenger_id === challengerId) {
      return { success: false, message: '❌ Você já tem uma batalha ativa ou pendente!' };
    } else {
      return { success: false, message: '❌ O oponente desafiado já está em uma batalha!' };
    }
  }

  const challengerPokemon = getLeadPokemon(challengerId, groupId);
  const defenderPokemon = getLeadPokemon(defenderId, groupId);

  if (!challengerPokemon) return { success: false, message: '❌ Você não tem Pokémon no time!' };
  if (!defenderPokemon) return { success: false, message: '❌ O adversário não tem Pokémon no time!' };

  if (challengerPokemon.current_hp <= 0) {
    return { success: false, message: `❌ Seu Pokémon principal (*${formatPokemonName(challengerPokemon.species_name)}*) está desmaiado! Use *!curar* primeiro.` };
  }
  if (defenderPokemon.current_hp <= 0) {
    return { success: false, message: `❌ O Pokémon principal do adversário (*${formatPokemonName(defenderPokemon.species_name)}*) está desmaiado!` };
  }

  // O jogador desafiado (defender) tem o primeiro turno
  const firstTurn = defenderId;

  const champSettings = getGroupChampionshipSettings(groupId);
  const isChampionship = champSettings.championship_mode === 1 ? 1 : 0;
  const turnTimeSec = (isChampionship && champSettings.championship_turn_time > 0) ? champSettings.championship_turn_time : 300;
  const expiresAt = Date.now() + turnTimeSec * 1000;

  const result = db.prepare(`
    INSERT INTO battles (group_id, type, challenger_id, defender_id, challenger_pokemon, defender_pokemon,
      current_turn, status, started_at, last_action, expires_at, is_championship, challenger_switches, defender_switches)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0)
  `).run(
    groupId, 'pvp', challengerId, defenderId,
    JSON.stringify(challengerPokemon), JSON.stringify(defenderPokemon),
    firstTurn, 'pending', Date.now(), Date.now(), expiresAt, isChampionship
  );

  const battle = db.prepare('SELECT * FROM battles WHERE id = ?').get(result.lastInsertRowid);
  const parsedBattle = parseBattle(battle);

  return {
    success: true,
    battleId: result.lastInsertRowid,
    battle: parsedBattle,
    challengerPokemon,
    defenderPokemon,
    firstTurn,
    message: buildBattleStartMessage(challengerPokemon, defenderPokemon, firstTurn, challengerId)
  };
}

/**
 * Busca uma batalha por usuário com resiliência a variações de group_id
 */
function findUserBattle(userId, groupId = null, status = 'active') {
  cleanExpiredBattles();
  const db = getDB();
  if (groupId) {
    const battle = db.prepare('SELECT * FROM battles WHERE (challenger_id = ? OR defender_id = ?) AND group_id = ? AND status = ?')
      .get(userId, userId, groupId, status);
    if (battle) return battle;
  }
  return db.prepare('SELECT * FROM battles WHERE (challenger_id = ? OR defender_id = ?) AND status = ? ORDER BY last_action DESC LIMIT 1')
    .get(userId, userId, status) || null;
}

/** Retorna uma reserva viva sem alterar o líder salvo do treinador. */
function getNextUsablePartyPokemon(userId, groupId, faintedPokemonId) {
  return getParty(userId, groupId).find((pokemon) => (
    String(pokemon.id) !== String(faintedPokemonId)
    && Number(pokemon.current_hp) > 0
  )) || null;
}

/**
 * Mantém a batalha ativa após um desmaio quando ainda há reserva no time.
 * O treinador que perdeu o Pokémon recebe o próximo turno.
 */
function autoSwitchFaintedPokemon(battle, parsedBattle, userId, isChallenger, battleLog = [], turnTimeMs = 5 * 60 * 1000) {
  const activePokemon = isChallenger ? parsedBattle.challengerPokemon : parsedBattle.defenderPokemon;
  const replacement = getNextUsablePartyPokemon(userId, battle.group_id, activePokemon.id);
  if (!replacement) return null;

  const db = getDB();
  const trainer = getOrCreateTrainer(userId, battle.group_id);
  const trainerName = trainer?.name || userId.split('@')[0];
  const replacementName = formatPokemonName(replacement.species_name);
  const switchMessage = `🔄 *TROCA AUTOMÁTICA!* *@${trainerName}* enviou *${replacementName}* para o campo!`;
  // Persistir ambos os lados evita perder PP, HP ou status do golpe anterior.
  const challengerPokemon = isChallenger ? replacement : parsedBattle.challengerPokemon;
  const defenderPokemon = isChallenger ? parsedBattle.defenderPokemon : replacement;
  const expiresAt = Date.now() + turnTimeMs;
  const logs = [...parsedBattle.battleLog, ...battleLog, switchMessage];

  db.prepare(`
    UPDATE battles
    SET challenger_pokemon = ?, defender_pokemon = ?, current_turn = ?, turn = turn + 1,
        last_action = ?, expires_at = ?, battle_log = ?
    WHERE id = ?
  `).run(
    JSON.stringify(challengerPokemon), JSON.stringify(defenderPokemon), userId,
    Date.now(), expiresAt, JSON.stringify(logs), battle.id
  );

  const updatedBattle = db.prepare('SELECT * FROM battles WHERE id = ?').get(battle.id);
  return { battle: parseBattle(updatedBattle), replacement, message: switchMessage };
}

/**
 * Aceita uma batalha PvP pendente
 */
function acceptBattle(defenderId, groupId) {
  cleanExpiredBattles();
  const db = getDB();
  let battle = db.prepare('SELECT * FROM battles WHERE defender_id = ? AND group_id = ? AND status = ?')
    .get(defenderId, groupId, 'pending');

  if (!battle) {
    battle = db.prepare('SELECT * FROM battles WHERE defender_id = ? AND status = ? ORDER BY started_at DESC LIMIT 1')
      .get(defenderId, 'pending');
  }

  if (!battle) return { success: false, message: '❌ Nenhum desafio de batalha pendente encontrado para você (ou o desafio expirou em 5 minutos)!' };

  const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutos
  db.prepare('UPDATE battles SET status = ?, last_action = ?, expires_at = ? WHERE id = ?')
    .run('active', Date.now(), expiresAt, battle.id);
  const updatedBattle = db.prepare('SELECT * FROM battles WHERE id = ?').get(battle.id);
  return { success: true, battle: parseBattle(updatedBattle) };
}

/**
 * Executa um ataque em batalha
 */
async function executeAttack(userId, groupId, moveName) {
  const db = getDB();
  const battle = findUserBattle(userId, groupId, 'active');

  if (!battle) {
    // Verificar se existe um desafio pendente para o usuário
    const pendingBattle = findUserBattle(userId, groupId, 'pending');
    if (pendingBattle) {
      if (pendingBattle.defender_id === userId) {
        return { success: false, message: '⚠️ Você tem um desafio de batalha pendente! Use *!aceitar* para aceitar e iniciar o combate.' };
      } else {
        return { success: false, message: '⏳ Seu desafio de batalha ainda está aguardando o oponente aceitar (*!aceitar*)!' };
      }
    }

    // Verificar se a batalha expirou recentemente
    const expiredBattle = db.prepare('SELECT * FROM battles WHERE (challenger_id = ? OR defender_id = ?) AND status = ? ORDER BY last_action DESC LIMIT 1')
      .get(userId, userId, 'expired');
    if (expiredBattle && (Date.now() - expiredBattle.last_action < 5 * 60 * 1000)) {
      return { success: false, message: '⏳ Sua batalha ou desafio anterior expirou por inatividade (limite de 5min). Inicie uma nova batalha com *!batalhar @usuário*!' };
    }

    return { success: false, message: '❌ Você não está em uma batalha ativa!\n\n💡 Use *!batalhar @usuário* para desafiar alguém!' };
  }

  if (battle.current_turn !== userId) return { success: false, message: '❌ Não é o seu turno!' };

  const parsedBattle = parseBattle(battle);
  const isChallenger = battle.challenger_id === userId;
  const myPokemon = isChallenger ? parsedBattle.challengerPokemon : parsedBattle.defenderPokemon;
  const opponentPokemon = isChallenger ? parsedBattle.defenderPokemon : parsedBattle.challengerPokemon;

  // Auto-reparar movimentos se o Pokémon possui 1 ou 0 ataques conhecidos
  if (!myPokemon.moves || myPokemon.moves.length <= 1) {
    const pokeData = await getPokemon(myPokemon.species_id || myPokemon.species_name);
    myPokemon.moves = generateMovesForPokemon(pokeData, myPokemon.level || 1);
    updatePokemon(myPokemon.id, { moves: JSON.stringify(myPokemon.moves) });
  }

  // Seleção flexível de movimento (por número de slot 1-4 ou por nome)
  const slotIndex = parseInt(moveName) - 1;
  let move = null;
  if (!isNaN(slotIndex) && slotIndex >= 0 && slotIndex < (myPokemon.moves || []).length) {
    move = myPokemon.moves[slotIndex];
  } else if (typeof moveName === 'string') {
    const cleanSearch = moveName.toLowerCase().replace(/[^a-z0-9]/g, '');
    move = (myPokemon.moves || []).find(m => {
      const cleanName = m.name.toLowerCase().replace(/[^a-z0-9]/g, '');
      const cleanFormatted = formatPokemonName(m.name).toLowerCase().replace(/[^a-z0-9]/g, '');
      return cleanName === cleanSearch || cleanFormatted === cleanSearch;
    });
  }

  const attackerName = formatPokemonName(myPokemon.species_name);
  const defenderName = formatPokemonName(opponentPokemon.species_name);

  if (!move) {
    const movesList = (await Promise.all((myPokemon.moves || []).map(async (m, idx) => {
      let mData = null;
      try { mData = await getMove(m.name); } catch(e) {}
      const mType = (mData?.type?.name || m.type || 'normal').toLowerCase();
      const mEmoji = TYPE_EMOJI[mType] || '⚔️';
      return `${mEmoji} ${idx + 1}. *${formatPokemonName(m.name)}* (${(TYPE_PT[mType] || mType).toUpperCase()}) (PP: ${m.pp}/${m.maxPp || m.pp})`;
    }))).join('\n');
    return {
      success: false,
      message: `❌ *${attackerName}* não conhece o movimento *${moveName}*!\n\n⚔️ *Movimentos disponíveis de ${attackerName}:*\n${movesList}\n\n💡 Use *!atacar [1-${(myPokemon.moves || []).length}]* ou o nome do movimento.`
    };
  }
  if (move.pp <= 0) {
    return { success: false, message: `❌ O movimento *${formatPokemonName(move.name)}* não tem mais PP!` };
  }

  // Processar status do atacante
  const statusResult = processStatusEffect(myPokemon);
  let battleLog = [];

  if (statusResult.message) battleLog.push(statusResult.message);

  // Queimadura/veneno podem derrubar o ativo antes do golpe.
  if (Number(myPokemon.current_hp) <= 0) {
    const isNpcBattle = battle.type === 'npc' || (typeof battle.defender_id === 'string' && battle.defender_id.startsWith('npc_'));
    const replacement = autoSwitchFaintedPokemon(
      battle, parsedBattle, userId, isChallenger, battleLog,
      isNpcBattle ? 15 * 60 * 1000 : 5 * 60 * 1000
    );
    if (replacement) {
      return {
        success: true,
        message: `${battleLog.join('\n\n')}\n\n${replacement.message}`,
        nextTurn: userId,
        battle: replacement.battle,
        attackerPokemon: replacement.replacement,
        defenderPokemon: opponentPokemon
      };
    }
    const winnerId = isChallenger ? battle.defender_id : battle.challenger_id;
    const endResult = await handleBattleEnd(battle, winnerId, !isChallenger, battleLog, null, opponentPokemon);
    return { ...endResult, battleEnded: true, attackerPokemon: myPokemon, defenderPokemon: opponentPokemon };
  }

  if (statusResult.skipTurn) {
    const isNpcBattle = battle.type === 'npc' || (typeof battle.defender_id === 'string' && battle.defender_id.startsWith('npc_'));
    if (isNpcBattle) {
      const counterRes = await executeNpcAiCounterAttack(myPokemon, opponentPokemon, parsedBattle.weather);
      if (counterRes?.message) {
        battleLog.push(counterRes.message);
      }

      if (counterRes?.isPlayerFainted) {
        const replacement = autoSwitchFaintedPokemon(
          battle, parsedBattle, userId, true, battleLog, 15 * 60 * 1000
        );
        if (replacement) {
          return {
            success: true,
            message: `${battleLog.join('\n\n')}\n\n${replacement.message}`,
            nextTurn: userId,
            battle: replacement.battle,
            attackerPokemon: replacement.replacement,
            defenderPokemon: opponentPokemon
          };
        }
        const npcEndRes = await finalizeNpcBattle(battle, battle.defender_id);
        return {
          success: true,
          won: false,
          battleEnded: true,
          message: battleLog.join('\n\n') + '\n\n' + npcEndRes.message,
          attackerPokemon: myPokemon,
          defenderPokemon: opponentPokemon
        };
      }

      const nextTurn = userId;
      const expiresAt = Date.now() + 15 * 60 * 1000;
      db.prepare('UPDATE battles SET current_turn = ?, turn = turn + 1, last_action = ?, expires_at = ? WHERE id = ?')
        .run(nextTurn, Date.now(), expiresAt, battle.id);
      const updatedBattle = db.prepare('SELECT * FROM battles WHERE id = ?').get(battle.id);
      return { success: true, message: battleLog.join('\n\n'), skipped: true, nextTurn, battle: parseBattle(updatedBattle) };
    }

    // Passa o turno (PvP)
    const nextTurn = isChallenger ? battle.defender_id : battle.challenger_id;
    const expiresAt = Date.now() + 5 * 60 * 1000;
    db.prepare('UPDATE battles SET current_turn = ?, turn = turn + 1, last_action = ?, expires_at = ? WHERE id = ?')
      .run(nextTurn, Date.now(), expiresAt, battle.id);
    const updatedBattle = db.prepare('SELECT * FROM battles WHERE id = ?').get(battle.id);
    return { success: true, message: statusResult.message, skipped: true, nextTurn, battle: parseBattle(updatedBattle) };
  }

  // Buscar dados do move da PokeAPI com fallback resiliente
  let moveData = null;
  try {
    moveData = await getMove(move.name);
  } catch (e) {
    moveData = null;
  }

  if (!moveData || typeof moveData !== 'object') {
    moveData = { name: move.name, power: 50, accuracy: 100, type: { name: 'normal' }, damage_class: { name: 'physical' } };
  }

  const moveFormatted = formatPokemonName(move.name);

  // Buscar tipos reais do atacante e do defensor para STAB e Eficácia
  const [attackerPokeData, defenderPokeData] = await Promise.all([
    getPokemon(myPokemon.species_name || myPokemon.species_id).catch(() => null),
    getPokemon(opponentPokemon.species_name || opponentPokemon.species_id).catch(() => null)
  ]);

  const parseTypes = (tList) => {
    if (!Array.isArray(tList) || tList.length === 0) return ['normal'];
    return tList.map(t => typeof t === 'string' ? t.toLowerCase() : (t?.type?.name || t?.name || 'normal').toLowerCase()).filter(Boolean);
  };

  const attackerTypes = parseTypes(attackerPokeData?.types);
  const defenderTypes = parseTypes(defenderPokeData?.types);
  const isSTAB = attackerTypes.includes(moveData.type?.name);

  // Verificar precisão
  const hits = checkAccuracy(moveData, myPokemon, opponentPokemon);
  if (!hits) {
    const missMsg = `💨 *ERROU!* • *${attackerName}* usou *${moveFormatted}* mas o ataque falhou!`;
    battleLog.push(missMsg);

    const isNpcBattle = battle.type === 'npc' || (typeof battle.defender_id === 'string' && battle.defender_id.startsWith('npc_'));
    if (isNpcBattle) {
      const counterRes = await executeNpcAiCounterAttack(myPokemon, opponentPokemon, parsedBattle.weather);
      if (counterRes?.message) {
        battleLog.push(counterRes.message);
      }

      if (counterRes?.isPlayerFainted) {
        const replacement = autoSwitchFaintedPokemon(
          battle, parsedBattle, userId, true, battleLog, 15 * 60 * 1000
        );
        if (replacement) {
          return {
            success: true,
            message: `${battleLog.join('\n\n')}\n\n${replacement.message}`,
            nextTurn: userId,
            battle: replacement.battle,
            attackerPokemon: replacement.replacement,
            defenderPokemon: opponentPokemon
          };
        }
        const npcEndRes = await finalizeNpcBattle(battle, battle.defender_id);
        return {
          success: true,
          won: false,
          battleEnded: true,
          message: battleLog.join('\n\n') + '\n\n' + npcEndRes.message,
          attackerPokemon: myPokemon,
          defenderPokemon: opponentPokemon
        };
      }

      // O jogador sobreviveu ao contra-ataque: mantém o turno com o jogador!
      const nextTurn = userId;
      const updatedChallengerJson = JSON.stringify(isChallenger ? myPokemon : opponentPokemon);
      const updatedDefenderJson = JSON.stringify(isChallenger ? opponentPokemon : myPokemon);
      const expiresAt = Date.now() + 15 * 60 * 1000;

      db.prepare(`
        UPDATE battles 
        SET current_turn = ?, turn = turn + 1, last_action = ?, expires_at = ?, battle_log = ?,
            challenger_pokemon = ?, defender_pokemon = ?
        WHERE id = ?
      `).run(
        nextTurn, Date.now(), expiresAt, JSON.stringify([...parsedBattle.battleLog, ...battleLog]),
        updatedChallengerJson, updatedDefenderJson, battle.id
      );

      const updatedBattle = db.prepare('SELECT * FROM battles WHERE id = ?').get(battle.id);

      return {
        success: true,
        message: battleLog.join('\n\n'),
        missed: true,
        nextTurn,
        battle: parseBattle(updatedBattle),
        attackerPokemon: myPokemon,
        defenderPokemon: opponentPokemon
      };
    }

    const nextTurn = isChallenger ? battle.defender_id : battle.challenger_id;
    const expiresAt = Date.now() + 5 * 60 * 1000;
    db.prepare('UPDATE battles SET current_turn = ?, turn = turn + 1, last_action = ?, expires_at = ? WHERE id = ?')
      .run(nextTurn, Date.now(), expiresAt, battle.id);
    const updatedBattle = db.prepare('SELECT * FROM battles WHERE id = ?').get(battle.id);
    return { success: true, message: missMsg, missed: true, nextTurn, battle: parseBattle(updatedBattle) };
  }

  // Verificar crítico
  const isCrit = checkCrit(moveData);

  // Calcular dano balanceado
  const damageResult = calculateDamage(myPokemon, opponentPokemon, moveData, {
    weather: parsedBattle.weather,
    isCrit,
    isSTAB,
    defenderTypes
  });

  const damageVal = typeof damageResult === 'object' && damageResult !== null && !isNaN(damageResult.damage)
    ? damageResult.damage
    : (typeof damageResult === 'number' && !isNaN(damageResult) ? damageResult : 0);

  const typeMod = typeof damageResult === 'object' && damageResult !== null && !isNaN(damageResult.typeMod)
    ? damageResult.typeMod
    : 1.0;

  // Aplicar dano garantindo valores válidos para HP
  const oppCurrentHp = Number(opponentPokemon.current_hp);
  const oppMaxHp = Number(opponentPokemon.stat_hp) || 30;
  const validOppHp = isNaN(oppCurrentHp) ? oppMaxHp : oppCurrentHp;
  const newOpponentHp = Math.max(0, validOppHp - damageVal);

  opponentPokemon.current_hp = newOpponentHp;
  opponentPokemon.stat_hp = oppMaxHp;
  updatePokemon(opponentPokemon.id, { current_hp: newOpponentHp });

  // Reduzir PP do move
  const updatedMoves = (myPokemon.moves || []).map(m =>
    m.name === move.name ? { ...m, pp: Math.max(0, m.pp - 1) } : m
  );
  myPokemon.moves = updatedMoves;
  updatePokemon(myPokemon.id, { moves: JSON.stringify(updatedMoves) });

  // Construir mensagem de ataque limpa e universal
  const moveTypeUpper = (moveData.type?.name || 'normal').toUpperCase();
  const moveEmoji = TYPE_EMOJI[(moveData.type?.name || 'normal').toLowerCase()] || '⚔️';
  let attackMsg = `${moveEmoji} *${attackerName}* usou *${moveFormatted}* (${moveTypeUpper})\n`;
  if (isCrit) attackMsg += `💥 *GOLPE CRÍTICO!*\n`;
  if (typeMod >= 2) attackMsg += `🔥 *SUPER EFICAZ! (${typeMod}x)*\n`;
  else if (typeMod < 1 && typeMod > 0) attackMsg += `🛡️ *Pouco eficaz... (${typeMod}x)*\n`;
  else if (typeMod === 0) attackMsg += `🚫 *Sem efeito! (0x)*\n`;
  attackMsg += `💢 Dano: *${damageVal} HP*\n`;

  if (newOpponentHp <= 0) {
    attackMsg += `☠️ *${defenderName}* desmaiou! (0/${oppMaxHp} HP)`;
  } else {
    attackMsg += `❤️ *${defenderName}:* ${newOpponentHp}/${oppMaxHp} HP`;
  }

  battleLog.push(attackMsg);

  // Aplicar efeitos secundários do move (status, etc.)
  if (newOpponentHp > 0 && moveData.meta?.ailment?.name && moveData.meta.ailment.name !== 'none') {
    const ailmentChance = moveData.meta.ailment_chance || 100;
    if (Math.random() * 100 < ailmentChance) {
      applyStatusEffect(opponentPokemon, moveData.meta.ailment.name);
      opponentPokemon.status_condition = moveData.meta.ailment.name;
      battleLog.push(`${STATUS_CONDITIONS[moveData.meta.ailment.name]?.emoji || '✨'} *STATUS* • *${defenderName}* foi afetado por *${STATUS_CONDITIONS[moveData.meta.ailment.name]?.name || moveData.meta.ailment.name}*!`);
    }
  }

  // Verificar se o oponente foi derrotado
  if (newOpponentHp <= 0) {
    const isNpcBattle = battle.type === 'npc' || (typeof battle.defender_id === 'string' && battle.defender_id.startsWith('npc_'));
    // NPCs usam um único Pokémon; em PvP a luta termina apenas sem reservas.
    if (!isNpcBattle) {
      const faintedUserId = isChallenger ? battle.defender_id : battle.challenger_id;
      const replacement = autoSwitchFaintedPokemon(
        battle, parsedBattle, faintedUserId, !isChallenger, battleLog, 5 * 60 * 1000
      );
      if (replacement) {
        return {
          success: true,
          message: `${battleLog.join('\n\n')}\n\n${replacement.message}`,
          damage: damageResult.damage,
          opponentHp: 0,
          nextTurn: faintedUserId,
          battle: replacement.battle,
          attackerPokemon: myPokemon,
          defenderPokemon: replacement.replacement
        };
      }
    }
    const endResult = await handleBattleEnd(battle, userId, isChallenger, battleLog, damageResult, myPokemon);
    return {
      ...endResult,
      battleEnded: true,
      damage: damageResult.damage,
      opponentHp: 0,
      attackerPokemon: myPokemon,
      defenderPokemon: opponentPokemon
    };
  }

  // ─── TRATAMENTO DE CONTRA-ATAQUE DE BATALHA CONTRA NPC ─────────
  const isNpcBattle = battle.type === 'npc' || (typeof battle.defender_id === 'string' && battle.defender_id.startsWith('npc_'));
  if (isNpcBattle) {
    const counterRes = await executeNpcAiCounterAttack(myPokemon, opponentPokemon, parsedBattle.weather);
    if (counterRes?.message) {
      battleLog.push(counterRes.message);
    }

    if (counterRes?.isPlayerFainted) {
      const replacement = autoSwitchFaintedPokemon(
        battle, parsedBattle, userId, true, battleLog, 15 * 60 * 1000
      );
      if (replacement) {
        return {
          success: true,
          message: `${battleLog.join('\n\n')}\n\n${replacement.message}`,
          nextTurn: userId,
          battle: replacement.battle,
          attackerPokemon: replacement.replacement,
          defenderPokemon: opponentPokemon
        };
      }
      // O jogador não possui reserva viva.
      const npcEndRes = await finalizeNpcBattle(battle, battle.defender_id);
      return {
        success: true,
        won: false,
        battleEnded: true,
        message: battleLog.join('\n\n') + '\n\n' + npcEndRes.message,
        attackerPokemon: myPokemon,
        defenderPokemon: opponentPokemon
      };
    }

    // O jogador sobreviveu ao contra-ataque: mantém o turno com o jogador!
    const nextTurn = userId;
    const updatedChallengerJson = JSON.stringify(isChallenger ? myPokemon : opponentPokemon);
    const updatedDefenderJson = JSON.stringify(isChallenger ? opponentPokemon : myPokemon);
    const expiresAt = Date.now() + 15 * 60 * 1000;

    db.prepare(`
      UPDATE battles 
      SET current_turn = ?, turn = turn + 1, last_action = ?, expires_at = ?, battle_log = ?,
          challenger_pokemon = ?, defender_pokemon = ?
      WHERE id = ?
    `).run(
      nextTurn, Date.now(), expiresAt, JSON.stringify([...parsedBattle.battleLog, ...battleLog]),
      updatedChallengerJson, updatedDefenderJson, battle.id
    );

    const updatedBattle = db.prepare('SELECT * FROM battles WHERE id = ?').get(battle.id);

    return {
      success: true,
      message: battleLog.join('\n\n'),
      damage: damageResult.damage,
      opponentHp: newOpponentHp,
      nextTurn,
      battle: parseBattle(updatedBattle),
      attackerPokemon: myPokemon,
      defenderPokemon: opponentPokemon
    };
  }

  // Passar o turno e atualizar o estado do JSON no banco de dados para sincronizar HP e PP (PvP)
  const nextTurn = isChallenger ? battle.defender_id : battle.challenger_id;
  const updatedChallengerJson = JSON.stringify(isChallenger ? myPokemon : opponentPokemon);
  const updatedDefenderJson = JSON.stringify(isChallenger ? opponentPokemon : myPokemon);
  const expiresAt = Date.now() + 5 * 60 * 1000;

  db.prepare(`
    UPDATE battles 
    SET current_turn = ?, turn = turn + 1, last_action = ?, expires_at = ?, battle_log = ?,
        challenger_pokemon = ?, defender_pokemon = ?
    WHERE id = ?
  `).run(
    nextTurn, Date.now(), expiresAt, JSON.stringify([...parsedBattle.battleLog, ...battleLog]),
    updatedChallengerJson, updatedDefenderJson, battle.id
  );

  const updatedBattle = db.prepare('SELECT * FROM battles WHERE id = ?').get(battle.id);

  return {
    success: true,
    message: battleLog.join('\n'),
    damage: damageResult.damage,
    opponentHp: newOpponentHp,
    nextTurn,
    battle: parseBattle(updatedBattle),
    attackerPokemon: myPokemon,
    defenderPokemon: opponentPokemon
  };
}

/**
 * Lida com o fim de uma batalha
 */
async function handleBattleEnd(battle, winnerId, isChallenger, battleLog, damageResult, winningPokemon = null) {
  const isNpcBattle = battle.type === 'npc' || (typeof battle.defender_id === 'string' && battle.defender_id.startsWith('npc_'));
  if (isNpcBattle) {
    return await finalizeNpcBattle(battle, winnerId);
  }

  const db = getDB();
  const loserId = isChallenger ? battle.defender_id : battle.challenger_id;
  const groupId = battle.group_id;
  const isChampionship = battle.is_championship === 1;

  // Atualizar estatísticas do treinador
  db.prepare('UPDATE trainers SET battles_won = battles_won + 1, total_battles = total_battles + 1, updated_at = ? WHERE id = ?')
    .run(Date.now(), winnerId);
  db.prepare('UPDATE trainers SET total_battles = total_battles + 1, updated_at = ? WHERE id = ?')
    .run(Date.now(), loserId);

  // Finalizar batalha
  db.prepare('UPDATE battles SET status = ?, winner_id = ? WHERE id = ?').run('finished', winnerId, battle.id);

  // Log
  addLog(LOG_TYPES.PVP, { winnerId, loserId, turns: battle.turn, isChampionship }, groupId, winnerId);

  const winnerTrainer = getOrCreateTrainer(winnerId, groupId);
  const winnerName = winnerTrainer?.name || winnerId.split('@')[0];
  const loserTrainer = getOrCreateTrainer(loserId, groupId);
  const loserName = loserTrainer?.name || loserId.split('@')[0];

  // Se for Modo Campeonato: SEM RECOMPENSAS (0 XP, 0 PokéCoins, 0 ELO) e Mensagem Especial de Parabéns
  if (isChampionship) {
    const champMsg = [
      ...battleLog,
      ``,
      `🏆 *CAMPEONATO — FIM DA BATALHA!* 🏆`,
      `👑 *Vencedor:* *@${winnerName}*`,
      `💀 *Derrotado:* *@${loserName}*`,
      `🔢 *Turnos:* ${battle.turn || '?'}`,
      `📌 _Modo Campeonato: sem ganho de XP, PokéCoins ou ELO._`
    ].join('\n');

    return { success: true, battleEnded: true, winnerId, message: champMsg };
  }

  // Modo Normal: Entregar Recompensas de PokéCoins, XP e ELO
  const expReward = 150 + (battle.turn || 1) * 10;
  const coinReward = 200 + Math.floor(Math.random() * 300);

  addCoins(winnerId, groupId, coinReward);
  addTrainerExp(winnerId, groupId, expReward);

  // Conceder XP ao Pokémon vencedor se fornecido
  let pokemonLevelMsg = '';
  if (winningPokemon && winningPokemon.id) {
    try {
      const expRes = await addPokemonExp(winningPokemon.id, expReward);
      const affinity = applyBattleVictoryAffinity(winningPokemon.id);
      if (expRes) {
        const pName = formatPokemonName(winningPokemon.species_name);
        if (expRes.leveledUp) {
          pokemonLevelMsg = `\n⭐ *${pName}:* +${expRes.expGained} XP 🆙 *SUBIU PARA O NÍVEL ${expRes.newLevel}!* ${expRes.isMaxLevel ? '(MAX)' : `(Faltam ${expRes.remainingExp} XP)`}`;
        } else {
          pokemonLevelMsg = `\n⭐ *${pName}:* +${expRes.expGained} XP ${expRes.isMaxLevel ? '(MAX)' : `(Faltam ${expRes.remainingExp} XP)`}`;
        }
      }
      if (affinity?.friendshipChange) {
        pokemonLevelMsg += `\n🤝 *Afinidade:* +${affinity.friendshipChange}`;
      }
    } catch (e) { /* ignore */ }
  }

  // Atualizar ELO e estatísticas ranqueadas
  let eloMsg = '';
  try {
    const eloRes = updateEloAfterBattle(winnerId, loserId);
    if (eloRes?.winner) {
      eloMsg = `\n📈 *ELO:* +${eloRes.winner.change} (${eloRes.winner.newElo} pts - ${eloRes.winner.division.name})`;
    }
  } catch (e) { /* ignore */ }

  const finalMsg = [
    ...battleLog,
    ``,
    `🏆 *VITÓRIA DE ${winnerName.toUpperCase()}!* 🏆`,
    `🔢 *Turnos:* ${battle.turn || '?'}`,
    `💰 +*${coinReward}* PokéCoins | ✨ +*${expReward}* XP${pokemonLevelMsg}${eloMsg}`
  ].join('\n');

  return { success: true, battleEnded: true, winnerId, message: finalMsg };
}

/**
 * Foge de uma batalha (Considerado Derrota para quem fugiu e Vitória para o Oponente)
 */
function fleeBattle(userId, groupId) {
  const db = getDB();
  const battle = findUserBattle(userId, groupId, 'active');

  if (!battle) return { success: false, message: '❌ Você não está em uma batalha ativa!' };

  const isChallenger = battle.challenger_id === userId;
  const winnerId = isChallenger ? battle.defender_id : battle.challenger_id;

  const isNpcBattle = battle.type === 'npc' || (typeof battle.defender_id === 'string' && battle.defender_id.startsWith('npc_'));
  if (isNpcBattle) {
    const difficulty = battle.defender_id === 'npc_lendario' ? 'lendario' : 'epico';
    updateNpcCooldown(battle.challenger_id, difficulty);
    db.prepare("UPDATE battles SET status = 'finished', winner_id = ? WHERE id = ?")
      .run(battle.defender_id, battle.id);
    return { success: true, message: '🏃 Você fugiu da batalha!' };
  }

  // Batalha PvP: Fugir é considerado DERROTA para quem fugiu e VITÓRIA para o adversário!
  db.prepare("UPDATE battles SET status = 'finished', winner_id = ? WHERE id = ?")
    .run(winnerId, battle.id);

  // Atualizar estatísticas
  db.prepare('UPDATE trainers SET battles_won = battles_won + 1, total_battles = total_battles + 1, updated_at = ? WHERE id = ?')
    .run(Date.now(), winnerId);
  db.prepare('UPDATE trainers SET total_battles = total_battles + 1, updated_at = ? WHERE id = ?')
    .run(Date.now(), userId);

  const winnerTrainer = getOrCreateTrainer(winnerId, groupId);
  const winnerName = winnerTrainer?.name || winnerId.split('@')[0];
  const runnerTrainer = getOrCreateTrainer(userId, groupId);
  const runnerName = runnerTrainer?.name || userId.split('@')[0];

  const isChampionship = battle.is_championship === 1;

  if (isChampionship) {
    return {
      success: true,
      battleEnded: true,
      winnerId,
      message: `🏃 *DESISTÊNCIA!* *@${runnerName}* fugiu da batalha!\n🏆 *Vitória de Campeonato concedida a *@${winnerName}*!`
    };
  }

  return {
    success: true,
    battleEnded: true,
    winnerId,
    message: `🏃 *DESISTÊNCIA!* *@${runnerName}* fugiu da batalha!\n👑 *Vitória concedida a *@${winnerName}*!`
  };
}

/**
 * Troca de Pokémon durante a batalha
 */
async function switchPokemon(userId, groupId, slot) {
  const db = getDB();
  const battle = findUserBattle(userId, groupId, 'active');

  const normUser = (id) => id ? String(id).replace(/:.*@/, '@') : '';

  if (!battle) return { success: false, message: '❌ Você não está em uma batalha ativa!' };
  if (normUser(battle.current_turn) !== normUser(userId)) return { success: false, message: '❌ Não é o seu turno!' };

  const parsedBattle = parseBattle(battle);
  const party = getParty(userId, groupId);
  const targetPokemon = party[slot - 1];

  if (!targetPokemon) return { success: false, message: '❌ Pokémon inválido!' };
  if (targetPokemon.current_hp <= 0) return { success: false, message: '❌ Este Pokémon está desmaiado!' };

  const isChallenger = normUser(battle.challenger_id) === normUser(userId);
  const currentActive = isChallenger ? parsedBattle.challengerPokemon : parsedBattle.defenderPokemon;
  const opponentPokemon = isChallenger ? parsedBattle.defenderPokemon : parsedBattle.challengerPokemon;

  if (String(targetPokemon.id) === String(currentActive.id)) return { success: false, message: '❌ Este Pokémon já está em campo!' };

  const isChampionship = battle.is_championship === 1;
  const champSettings = getGroupChampionshipSettings(groupId);

  if (isChampionship || champSettings.championship_mode === 1) {
    const maxSwitches = champSettings.championship_max_switches ?? 2;
    const currentSwitches = isChallenger ? (battle.challenger_switches || 0) : (battle.defender_switches || 0);

    if (currentSwitches >= maxSwitches) {
      return {
        success: false,
        message: `❌ *LIMITE DE TROCAS ALCANÇADO!*\nVocê já utilizou o limite máximo de ${currentSwitches}/${maxSwitches} troca(s) nesta batalha de campeonato!`
      };
    }
  }

  const userTrainer = getOrCreateTrainer(userId, groupId);
  const userNick = userTrainer?.name || userId.split('@')[0];
  let switchMsg = `🔄 *TROCA!* *@${userNick}* trocou para *${formatPokemonName(targetPokemon.species_name)}*!`;

  const isNpcBattle = battle.type === 'npc' || (typeof battle.defender_id === 'string' && battle.defender_id.startsWith('npc_'));

  if (isNpcBattle) {
    // NPC realiza contra-ataque contra o novo Pokémon que entrou
    const counterRes = await executeNpcAiCounterAttack(targetPokemon, opponentPokemon, parsedBattle.weather);

    if (counterRes?.isPlayerFainted) {
      // A reserva recém-escolhida ainda não foi gravada no registro da
      // batalha; use-a como ativa para permitir voltar ao Pokémon anterior.
      const battleWithTargetActive = {
        ...parsedBattle,
        challengerPokemon: isChallenger ? targetPokemon : parsedBattle.challengerPokemon,
        defenderPokemon: isChallenger ? parsedBattle.defenderPokemon : targetPokemon
      };
      const replacement = autoSwitchFaintedPokemon(
        battle, battleWithTargetActive, userId, isChallenger,
        [switchMsg, counterRes.message].filter(Boolean), 15 * 60 * 1000
      );
      if (replacement) {
        return {
          success: true,
          message: `${switchMsg}\n\n${counterRes.message}\n\n${replacement.message}`,
          battle: replacement.battle,
          nextTurn: userId
        };
      }
      const npcEndRes = await finalizeNpcBattle(battle, battle.defender_id);
      return {
        success: true,
        won: false,
        battleEnded: true,
        message: `${switchMsg}\n\n${counterRes.message}\n\n${npcEndRes.message}`
      };
    }

    const updateField = isChallenger ? 'challenger_pokemon' : 'defender_pokemon';
    const expiresAt = Date.now() + 15 * 60 * 1000;

    db.prepare(`UPDATE battles SET ${updateField} = ?, current_turn = ?, turn = turn + 1, last_action = ?, expires_at = ? WHERE id = ?`)
      .run(JSON.stringify(targetPokemon), userId, Date.now(), expiresAt, battle.id);

    const updatedBattle = db.prepare('SELECT * FROM battles WHERE id = ?').get(battle.id);

    return {
      success: true,
      message: `${switchMsg}\n\n${counterRes ? counterRes.message : ''}`,
      battle: parseBattle(updatedBattle),
      nextTurn: userId
    };
  }

  // Atualizar o Pokémon ativo na batalha (PvP)
  if (isChampionship || champSettings.championship_mode === 1) {
    const currentSwitches = isChallenger ? (battle.challenger_switches || 0) : (battle.defender_switches || 0);
    const newSwitches = currentSwitches + 1;
    const switchField = isChallenger ? 'challenger_switches' : 'defender_switches';
    db.prepare(`UPDATE battles SET ${switchField} = ? WHERE id = ?`).run(newSwitches, battle.id);
  }

  const updateField = isChallenger ? 'challenger_pokemon' : 'defender_pokemon';
  const nextTurn = isChallenger ? battle.defender_id : battle.challenger_id;
  const turnTimeSec = (isChampionship && champSettings.championship_turn_time > 0) ? champSettings.championship_turn_time : 300;
  const expiresAt = Date.now() + turnTimeSec * 1000;

  db.prepare(`UPDATE battles SET ${updateField} = ?, current_turn = ?, turn = turn + 1, last_action = ?, expires_at = ? WHERE id = ?`)
    .run(JSON.stringify(targetPokemon), nextTurn, Date.now(), expiresAt, battle.id);

  const updatedBattle = db.prepare('SELECT * FROM battles WHERE id = ?').get(battle.id);

  return {
    success: true,
    message: switchMsg,
    battle: parseBattle(updatedBattle),
    nextTurn
  };
}

/**
 * Obtém a batalha ativa de um usuário
 */
function getActiveBattle(userId, groupId = null) {
  const battle = findUserBattle(userId, groupId, 'active') || findUserBattle(userId, groupId, 'pending');
  return battle ? parseBattle(battle) : null;
}

/**
 * Parseia uma batalha do banco de dados
 */
function parseBattle(battle) {
  const challengerPokemon = JSON.parse(battle.challenger_pokemon || '{}');
  const defenderPokemon = JSON.parse(battle.defender_pokemon || '{}');

  if (challengerPokemon && typeof challengerPokemon === 'object') {
    const maxHp = Number(challengerPokemon.stat_hp);
    challengerPokemon.stat_hp = (!isNaN(maxHp) && maxHp > 0) ? maxHp : 30;
    const curHp = Number(challengerPokemon.current_hp);
    challengerPokemon.current_hp = !isNaN(curHp) ? Math.min(challengerPokemon.stat_hp, Math.max(0, curHp)) : challengerPokemon.stat_hp;
  }
  if (defenderPokemon && typeof defenderPokemon === 'object') {
    const maxHp = Number(defenderPokemon.stat_hp);
    defenderPokemon.stat_hp = (!isNaN(maxHp) && maxHp > 0) ? maxHp : 30;
    const curHp = Number(defenderPokemon.current_hp);
    defenderPokemon.current_hp = !isNaN(curHp) ? Math.min(defenderPokemon.stat_hp, Math.max(0, curHp)) : defenderPokemon.stat_hp;
  }

  return {
    ...battle,
    challengerPokemon,
    defenderPokemon,
    challengerBuffs: JSON.parse(battle.challenger_buffs || '{}'),
    defenderBuffs: JSON.parse(battle.defender_buffs || '{}'),
    battleLog: JSON.parse(battle.battle_log || '[]')
  };
}

/**
 * Constrói a mensagem de início de batalha
 */
function buildBattleStartMessage(challengerPokemon, defenderPokemon, firstTurn, challengerId) {
  const isChallengerTurn = firstTurn === challengerId;
  const turnNick = isChallengerTurn ? challengerPokemon.species_name : defenderPokemon.species_name;

  return `⚔️ *BATALHA POKÉMON INICIADA!* ⚔️\n\n` +
    `🔴 *${formatPokemonName(challengerPokemon.species_name)}* (Nv.${challengerPokemon.level}) 🆚 🔵 *${formatPokemonName(defenderPokemon.species_name)}* (Nv.${defenderPokemon.level})\n\n` +
    `👉 *Primeiro turno:* ⚡ *${formatPokemonName(turnNick)}*`;
}

/**
 * Limpa batalhas expiradas ou passa o turno quando o tempo esgota
 */
function cleanExpiredBattles() {
  const db = getDB();
  const now = Date.now();

  // 1. Desafios pendentes (não aceitos) que expiraram
  db.prepare("UPDATE battles SET status = 'expired' WHERE status = 'pending' AND expires_at < ?")
    .run(now);

  // 2. Batalhas ativas onde o tempo do turno esgotou
  const expiredActive = db.prepare("SELECT * FROM battles WHERE status = 'active' AND expires_at < ?").all(now);
  const switchedBattles = [];

  for (const battle of expiredActive) {
    // Se a batalha estiver inativa há mais de 15 minutos (abandonada), expira completamente
    if (now - (battle.last_action || battle.started_at || 0) > 15 * 60 * 1000) {
      db.prepare("UPDATE battles SET status = 'expired' WHERE id = ?").run(battle.id);
      continue;
    }

    // Passa o turno para o outro jogador
    const idleUser = battle.current_turn;
    const nextTurn = (idleUser === battle.challenger_id) ? battle.defender_id : battle.challenger_id;

    const isChampionship = battle.is_championship === 1;
    const champSettings = getGroupChampionshipSettings(battle.group_id);
    const turnTimeSec = (isChampionship && champSettings.championship_turn_time > 0)
      ? champSettings.championship_turn_time
      : 300;

    const newExpiresAt = now + turnTimeSec * 1000;

    let logs = [];
    try {
      logs = JSON.parse(battle.battle_log || '[]');
    } catch (e) {}

    const idleTrainer = idleUser ? getOrCreateTrainer(idleUser, battle.group_id) : null;
    const nextTrainer = nextTurn ? getOrCreateTrainer(nextTurn, battle.group_id) : null;
    const idleNick = idleTrainer?.name || (idleUser ? idleUser.split('@')[0] : 'Jogador');
    const nextNick = nextTrainer?.name || (nextTurn ? nextTurn.split('@')[0] : 'Oponente');
    logs.push(`⏰ *TEMPO ESGOTADO!* @${idleNick} perdeu o turno ➜ @${nextNick}`);

    db.prepare(`
      UPDATE battles 
      SET current_turn = ?, turn = turn + 1, last_action = ?, expires_at = ?, battle_log = ? 
      WHERE id = ?
    `).run(nextTurn, now, newExpiresAt, JSON.stringify(logs), battle.id);

    switchedBattles.push({
      battleId: battle.id,
      groupId: battle.group_id,
      idleUser,
      nextTurn,
      isChampionship,
      turnTimeSec
    });
  }

  return switchedBattles;
}

/**
 * Usa um item medicinal durante a batalha
 */
async function useBattleItem(userId, groupId, itemKey) {
  const db = getDB();
  const battle = findUserBattle(userId, groupId, 'active');

  if (!battle) return { success: false, message: '❌ Você não está em uma batalha ativa!' };
  if (battle.current_turn !== userId) return { success: false, message: '❌ Não é o seu turno!' };

  const parsedBattle = parseBattle(battle);
  const isChallenger = battle.challenger_id === userId;
  const myPokemon = isChallenger ? parsedBattle.challengerPokemon : parsedBattle.defenderPokemon;
  const opponentPokemon = isChallenger ? parsedBattle.defenderPokemon : parsedBattle.challengerPokemon;

  // Verificar se o usuário tem o item no inventário
  const trainerRow = db.prepare('SELECT settings FROM trainers WHERE id = ?').get(userId);
  const settings = JSON.parse(trainerRow?.settings || '{}');
  const medicineCount = settings.medicine?.[itemKey] || 0;

  if (medicineCount <= 0) {
    return { success: false, message: `❌ Você não possui o item *${itemKey}* no seu inventário!` };
  }

  const item = SHOP_ITEMS[itemKey];
  if (!item) return { success: false, message: '❌ Item medicinal inválido!' };

  const pokeName = formatPokemonName(myPokemon.species_name);
  let logMessage = '';
  let itemUsed = false;

  const currentHp = Number(myPokemon.current_hp) || 0;
  const maxHp = Number(myPokemon.stat_hp) || 30;

  // Aplicar cura de HP
  if (item.healAmount || item.healFull) {
    if (currentHp >= maxHp && (!item.curesStatus || myPokemon.status_condition === 'none')) {
      return { success: false, message: `⚠️ *${pokeName}* já está com a vida cheia!` };
    }

    let healVal = 0;
    if (item.healFull) {
      healVal = maxHp - currentHp;
    } else {
      healVal = Math.min(item.healAmount, maxHp - currentHp);
    }

    const newHp = Math.min(maxHp, currentHp + healVal);
    myPokemon.current_hp = newHp;
    updatePokemon(myPokemon.id, { current_hp: newHp });

    logMessage = `🧪 *${userId.split('@')[0]}* usou *${item.name}* em *${pokeName}*! (+${healVal} HP)`;
    itemUsed = true;
  }

  // Cura de Status
  if (item.curesStatus || item.cures) {
    const statusToCure = item.cures || 'all';
    if (myPokemon.status_condition && myPokemon.status_condition !== 'none') {
      if (statusToCure === 'all' || myPokemon.status_condition === statusToCure) {
        myPokemon.status_condition = 'none';
        updatePokemon(myPokemon.id, { status_condition: 'none' });

        if (!logMessage) {
          logMessage = `💊 *${userId.split('@')[0]}* usou *${item.name}* em *${pokeName}* e curou seu status!`;
        } else {
          logMessage += ` e curou o status de alteração!`;
        }
        itemUsed = true;
      }
    }
  }

  if (!itemUsed) {
    return { success: false, message: `⚠️ O item *${item.name}* não teve efeito em *${pokeName}*!` };
  }

  // Deduzir 1 item do inventário
  settings.medicine[itemKey]--;
  if (settings.medicine[itemKey] <= 0) delete settings.medicine[itemKey];

  db.prepare('UPDATE trainers SET settings = ?, updated_at = ? WHERE id = ?')
    .run(JSON.stringify(settings), Date.now(), userId);

  const isNpcBattle = battle.type === 'npc' || (typeof battle.defender_id === 'string' && battle.defender_id.startsWith('npc_'));

  if (isNpcBattle) {
    const counterRes = await executeNpcAiCounterAttack(myPokemon, opponentPokemon, parsedBattle.weather);

    if (counterRes?.isPlayerFainted) {
      const replacement = autoSwitchFaintedPokemon(
        battle, parsedBattle, userId, isChallenger,
        [logMessage, counterRes.message].filter(Boolean), 15 * 60 * 1000
      );
      if (replacement) {
        return {
          success: true,
          message: `${logMessage}\n\n${counterRes.message}\n\n${replacement.message}`,
          nextTurn: userId,
          battle: replacement.battle
        };
      }
      const npcEndRes = await finalizeNpcBattle(battle, battle.defender_id);
      return {
        success: true,
        won: false,
        battleEnded: true,
        message: `${logMessage}\n\n${counterRes.message}\n\n${npcEndRes.message}`
      };
    }

    const nextTurn = userId;
    const updatedChallengerJson = JSON.stringify(isChallenger ? myPokemon : opponentPokemon);
    const updatedDefenderJson = JSON.stringify(isChallenger ? opponentPokemon : myPokemon);
    const expiresAt = Date.now() + 15 * 60 * 1000;
    const newLog = [...parsedBattle.battleLog, logMessage, counterRes?.message].filter(Boolean);

    db.prepare(`
      UPDATE battles 
      SET current_turn = ?, turn = turn + 1, last_action = ?, expires_at = ?, battle_log = ?,
          challenger_pokemon = ?, defender_pokemon = ?
      WHERE id = ?
    `).run(
      nextTurn, Date.now(), expiresAt, JSON.stringify(newLog),
      updatedChallengerJson, updatedDefenderJson, battle.id
    );

    const updatedBattle = db.prepare('SELECT * FROM battles WHERE id = ?').get(battle.id);

    return {
      success: true,
      message: `${logMessage}\n\n${counterRes ? counterRes.message : ''}`,
      nextTurn,
      battle: parseBattle(updatedBattle)
    };
  }

  // Passar o turno e atualizar banco (PvP)
  const nextTurn = isChallenger ? battle.defender_id : battle.challenger_id;
  const updatedChallengerJson = JSON.stringify(isChallenger ? myPokemon : opponentPokemon);
  const updatedDefenderJson = JSON.stringify(isChallenger ? opponentPokemon : myPokemon);
  const expiresAt = Date.now() + 10 * 60 * 1000;

  const newLog = [...parsedBattle.battleLog, logMessage];

  db.prepare(`
    UPDATE battles 
    SET current_turn = ?, turn = turn + 1, last_action = ?, expires_at = ?, battle_log = ?,
        challenger_pokemon = ?, defender_pokemon = ?
    WHERE id = ?
  `).run(
    nextTurn, Date.now(), expiresAt, JSON.stringify(newLog),
    updatedChallengerJson, updatedDefenderJson, battle.id
  );

  const updatedBattle = db.prepare('SELECT * FROM battles WHERE id = ?').get(battle.id);

  return {
    success: true,
    message: logMessage,
    nextTurn,
    battle: parseBattle(updatedBattle)
  };
}

export {
  TYPE_CHART, STATUS_CONDITIONS, getTypeEffectiveness, calculateDamage,
  checkAccuracy, checkCrit, applyStatusEffect, processStatusEffect,
  startPvPBattle, acceptBattle, executeAttack, handleBattleEnd, fleeBattle, switchPokemon,
  getActiveBattle, parseBattle, buildBattleStartMessage, cleanExpiredBattles, useBattleItem
};
