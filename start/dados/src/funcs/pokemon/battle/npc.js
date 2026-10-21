/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║          POKÉMON MMORPG - BATALHA CONTRA NPC (PvE)             ║
 * ║  Batalhas Interativas contra NPCs Épicos e Lendários com TR     ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

import { getDB } from '../core/database.js';
import { getPokemon, formatPokemonName, getPokemonRarity, getMove } from '../core/pokeapi.js';
import { getLeadPokemon, getOrCreateTrainer, addCoins, addTrainerExp, createPokemon, updatePokemon, addPokemonExp, generateMovesForPokemon } from '../core/trainer.js';
import { calculateDamage, getTypeEffectiveness, checkAccuracy, checkCrit, STATUS_CONDITIONS, processStatusEffect } from './battle.js';
import { addLog, LOG_TYPES } from '../core/logger.js';

// Cooldowns em milissegundos
const COOLDOWN_EPICO_MS = 3 * 60 * 60 * 1000;    // 3 Horas
const COOLDOWN_LENDARIO_MS = 6 * 60 * 60 * 1000; // 6 Horas

// Lista restrita dos 24 Pokémon Lendários elegíveis para o drop de 0.5%
export const LEGENDARY_DROP_LIST = [
  { id: 144, name: 'articuno' },
  { id: 145, name: 'zapdos' },
  { id: 146, name: 'moltres' },
  { id: 243, name: 'raikou' },
  { id: 244, name: 'entei' },
  { id: 245, name: 'suicune' },
  { id: 377, name: 'regirock' },
  { id: 378, name: 'regice' },
  { id: 379, name: 'registeel' },
  { id: 480, name: 'uxie' },
  { id: 481, name: 'mesprit' },
  { id: 482, name: 'azelf' },
  { id: 638, name: 'cobalion' },
  { id: 639, name: 'terrakion' },
  { id: 640, name: 'virizion' },
  { id: 641, name: 'tornadus-incarnate' },
  { id: 642, name: 'thundurus-incarnate' },
  { id: 645, name: 'landorus-incarnate' },
  { id: 785, name: 'tapu-koko' },
  { id: 786, name: 'tapu-lele' },
  { id: 787, name: 'tapu-bulu' },
  { id: 788, name: 'tapu-fini' },
  { id: 772, name: 'type-null' },
  { id: 773, name: 'silvally' }
];

// Pool de Pokémon Épicos para drops de recompensa
export const EPIC_DROP_LIST = [
  { id: 149, name: 'dragonite' },
  { id: 248, name: 'tyranitar' },
  { id: 373, name: 'salamence' },
  { id: 376, name: 'metagross' },
  { id: 445, name: 'garchomp' },
  { id: 448, name: 'lucario' },
  { id: 635, name: 'hydreigon' },
  { id: 637, name: 'volcarona' },
  { id: 706, name: 'goodra' },
  { id: 784, name: 'kommo-o' },
  { id: 887, name: 'dragapult' },
  { id: 6,   name: 'charizard' },
  { id: 9,   name: 'blastoise' },
  { id: 3,   name: 'venusaur' },
  { id: 94,  name: 'gengar' },
  { id: 65,  name: 'alakazam' },
  { id: 130, name: 'gyarados' },
  { id: 143, name: 'snorlax' },
  { id: 212, name: 'scizor' }
];

/**
 * Obtém os tempos de recarga (TR) das batalhas NPC para um treinador
 */
export function getNpcBattleCooldownStatus(userId, groupId) {
  const trainer = getOrCreateTrainer(userId, groupId);
  let settings = {};
  if (trainer && trainer.settings) {
    if (typeof trainer.settings === 'object') {
      settings = trainer.settings;
    } else if (typeof trainer.settings === 'string') {
      try {
        settings = JSON.parse(trainer.settings);
      } catch (e) {
        settings = {};
      }
    }
  }

  const now = Date.now();

  const lastEpico = settings.last_npc_epico || 0;
  const timePassedEpico = now - lastEpico;
  const epicoRemaining = Math.max(0, COOLDOWN_EPICO_MS - timePassedEpico);

  const lastLendario = settings.last_npc_lendario || 0;
  const timePassedLendario = now - lastLendario;
  const lendarioRemaining = Math.max(0, COOLDOWN_LENDARIO_MS - timePassedLendario);

  const formatRemaining = (ms) => {
    if (ms <= 0) return { canParticipate: true, text: '🟢 DISPONÍVEL!' };
    const hours = Math.floor(ms / (1000 * 60 * 60));
    const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((ms % (1000 * 60)) / 1000);
    return {
      canParticipate: false,
      hours,
      minutes,
      seconds,
      remainingMs: ms,
      text: `⏳ ${hours}h ${minutes}m ${seconds}s`
    };
  };

  return {
    epico: formatRemaining(epicoRemaining),
    lendario: formatRemaining(lendarioRemaining)
  };
}

/**
 * Atualiza o horário da última batalha contra NPC no banco de dados
 */
export function updateNpcCooldown(userId, difficulty) {
  const db = getDB();
  const trainerRow = db.prepare('SELECT settings FROM trainers WHERE id = ?').get(userId);
  let settings = {};
  if (trainerRow && trainerRow.settings) {
    if (typeof trainerRow.settings === 'object') {
      settings = trainerRow.settings;
    } else if (typeof trainerRow.settings === 'string') {
      try {
        settings = JSON.parse(trainerRow.settings);
      } catch (e) {
        settings = {};
      }
    }
  }

  const key = difficulty === 'epico' ? 'last_npc_epico' : 'last_npc_lendario';
  settings[key] = Date.now();

  db.prepare('UPDATE trainers SET settings = ?, updated_at = ? WHERE id = ?')
    .run(JSON.stringify(settings), Date.now(), userId);
}

/**
 * Constrói a mensagem visual do Painel de Batalha NPC (com exibição de TR)
 */
export function buildNpcPanelMessage(userId, groupId, prefix = '!') {
  const cdStatus = getNpcBattleCooldownStatus(userId, groupId);
  const userTag = userId.split('@')[0];

  let text = `⚔️ *_\`BATALHA CONTRA NPC (PvE)\`_* ⚔️\n\n` +
    `👤 Treinador: *@${userTag}*\n\n`;

  text += `⏱️ *STATUS DE RECARGA (TR):*\n`;
  text += `───────────────────────────────\n`;
  text += `⚔️ *DIFICULDADE ÉPICA (TR 3 Hours):*\n`;
  text += `   └─ ${cdStatus.epico.text}\n\n`;

  text += `🔥 *DIFICULDADE LENDÁRIA (TR 6 Hours):*\n`;
  text += `   └─ ${cdStatus.lendario.text}\n`;
  text += `───────────────────────────────\n\n`;

  text += `💡 *Toque em um dos botões abaixo para iniciar o combate interativo:*`;

  const interactiveButtons = [
    {
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({ display_text: '⚔️ BATALHAR ÉPICO', id: `${prefix}pknpc epico` })
    },
    {
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({ display_text: '🔥 BATALHAR LENDÁRIO', id: `${prefix}pknpc lendario` })
    },
    {
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({ display_text: '🏥 CURAR TIME', id: `${prefix}pkcurar` })
    }
  ];

  return {
    text,
    mentions: [userId],
    interactiveButtons
  };
}

/**
 * Gera o Pokémon principal do NPC escalado condizentemente com o jogador
 */
async function generateNpcLeader(playerPokemon, difficulty) {
  const isLendario = difficulty === 'lendario';
  const playerLevel = Math.max(10, playerPokemon.level || 10);

  const levelBoost = isLendario ? Math.floor(Math.random() * 4) + 6 : Math.floor(Math.random() * 3) + 2; // +6..9 ou +2..4
  const npcLevel = Math.min(100, playerLevel + levelBoost);

  // Selecionar espécie
  let speciesPool = isLendario ? LEGENDARY_DROP_LIST : EPIC_DROP_LIST;
  const item = speciesPool[Math.floor(Math.random() * speciesPool.length)];

  const pokeData = await getPokemon(item.id).catch(() => null);
  if (!pokeData) {
    return {
      id: 9999,
      species_id: 149,
      species_name: 'dragonite',
      level: npcLevel,
      stat_hp: 180,
      current_hp: 180,
      stat_atk: 140,
      stat_def: 110,
      moves: [
        { name: 'dragon-claw', power: 80, type: { name: 'dragon' }, pp: 15, maxPp: 15 },
        { name: 'hyper-beam', power: 150, type: { name: 'normal' }, pp: 5, maxPp: 5 }
      ],
      owner_id: 'npc_' + difficulty,
      is_wild: false
    };
  }

  const baseHp = pokeData.stats.find(s => s.stat.name === 'hp')?.base_stat || 80;
  const baseAtk = pokeData.stats.find(s => s.stat.name === 'attack')?.base_stat || 80;
  const baseDef = pokeData.stats.find(s => s.stat.name === 'defense')?.base_stat || 80;
  const baseSpA = pokeData.stats.find(s => s.stat.name === 'special-attack')?.base_stat || 80;
  const baseSpD = pokeData.stats.find(s => s.stat.name === 'special-defense')?.base_stat || 80;
  const baseSpe = pokeData.stats.find(s => s.stat.name === 'speed')?.base_stat || 80;

  const statMult = isLendario ? 1.4 : 1.15;

  const maxHp = Math.floor((((2 * baseHp + 31) * npcLevel) / 100 + npcLevel + 10) * statMult);
  const atk = Math.floor((((2 * baseAtk + 31) * npcLevel) / 100 + 5) * statMult);
  const def = Math.floor((((2 * baseDef + 31) * npcLevel) / 100 + 5) * statMult);
  const spa = Math.floor((((2 * baseSpA + 31) * npcLevel) / 100 + 5) * statMult);
  const spd = Math.floor((((2 * baseSpD + 31) * npcLevel) / 100 + 5) * statMult);
  const spe = Math.floor((((2 * baseSpe + 31) * npcLevel) / 100 + 5) * statMult);

  const moves = generateMovesForPokemon(pokeData, npcLevel);

  return {
    id: 900000 + Math.floor(Math.random() * 90000),
    species_id: item.id,
    species_name: item.name,
    level: npcLevel,
    stat_hp: maxHp,
    current_hp: maxHp,
    stat_atk: atk,
    stat_def: def,
    stat_spa: spa,
    stat_spd: spd,
    stat_spe: spe,
    moves,
    owner_id: 'npc_' + difficulty,
    is_wild: false
  };
}

/**
 * Inicia uma Batalha Interativa em tempo real contra NPC
 */
export async function startNpcBattle(userId, groupId, difficultyInput = 'epico') {
  const db = getDB();
  const difficulty = (difficultyInput || 'epico').toLowerCase() === 'lendario' ? 'lendario' : 'epico';
  const isLendario = difficulty === 'lendario';

  // Verificar Cooldown / TR
  const cdStatus = getNpcBattleCooldownStatus(userId, groupId);
  const cdCheck = isLendario ? cdStatus.lendario : cdStatus.epico;

  if (!cdCheck.canParticipate) {
    const diffName = isLendario ? 'Lendária' : 'Épica';
    const reqHours = isLendario ? 6 : 3;
    return {
      success: false,
      message: `⏳ *RECARGA (TR) ATIVA PARA BATALHA ${diffName.toUpperCase()}!*\n\nVocê precisa aguardar o tempo de recarga de *${reqHours} horas* entre as batalhas ${diffName}.\n\n⏱️ *Tempo restante:* ${cdCheck.hours}h ${cdCheck.minutes}m ${cdCheck.seconds}s`
    };
  }

  // Verificar se o jogador já está em uma batalha ativa ou pendente
  const existingBattle = db.prepare(`
    SELECT id FROM battles 
    WHERE (challenger_id = ? OR defender_id = ?) 
      AND status IN ('active', 'pending')
  `).get(userId, userId);

  if (existingBattle) {
    return { success: false, message: '❌ Você já tem uma batalha ativa! Conclua ou fuja dela antes de desafiar o NPC.' };
  }

  // Obter Pokémon principal do jogador
  const playerPokemon = getLeadPokemon(userId, groupId);
  if (!playerPokemon) {
    return { success: false, message: '❌ Você não tem um Pokémon no time principal! Use *!time* para configurar.' };
  }

  if (playerPokemon.current_hp <= 0) {
    return {
      success: false,
      message: `💥 Seu Pokémon principal (*${formatPokemonName(playerPokemon.species_name)}*) está desmaiado (0 HP)!\n\n🏥 Use *!curar* para restaurá-lo antes de entrar na batalha.`
    };
  }

  // Gerar Pokémon do NPC
  const npcPokemon = await generateNpcLeader(playerPokemon, difficulty);
  const npcId = 'npc_' + difficulty;

  // Registrar início da recarga (TR) no momento do desafio
  updateNpcCooldown(userId, difficulty);

  const expiresAt = Date.now() + 15 * 60 * 1000; // 15 minutos

  // Criar registro na tabela battles do SQLite
  const result = db.prepare(`
    INSERT INTO battles (group_id, type, challenger_id, defender_id, challenger_pokemon, defender_pokemon,
      current_turn, status, started_at, last_action, expires_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    groupId, 'npc', userId, npcId,
    JSON.stringify(playerPokemon), JSON.stringify(npcPokemon),
    userId, 'active', Date.now(), Date.now(), expiresAt
  );

  const battle = db.prepare('SELECT * FROM battles WHERE id = ?').get(result.lastInsertRowid);

  return {
    success: true,
    battleId: result.lastInsertRowid,
    battle,
    playerPokemon,
    npcPokemon,
    difficulty
  };
}

/**
 * Executa o contra-ataque automático da IA do NPC
 */
export async function executeNpcAiCounterAttack(myPokemon, npcPokemon, weather = 'none') {
  if (npcPokemon.current_hp <= 0) return null;

  const moves = npcPokemon.moves || [];
  if (moves.length === 0) {
    moves.push({ name: 'tackle', power: 40, type: { name: 'normal' }, pp: 35, maxPp: 35 });
  }

  // Selecionar movimento aleatório disponível
  const availableMoves = moves.filter(m => m.pp === undefined || m.pp > 0);
  const move = availableMoves.length > 0
    ? availableMoves[Math.floor(Math.random() * availableMoves.length)]
    : moves[0];

  let moveData = null;
  try {
    moveData = await getMove(move.name);
  } catch (e) {
    moveData = { name: move.name || 'tackle', power: 50, accuracy: 100, type: { name: 'normal' }, damage_class: { name: 'physical' } };
  }

  const npcName = formatPokemonName(npcPokemon.species_name);
  const playerName = formatPokemonName(myPokemon.species_name);
  const moveFormatted = formatPokemonName(move.name);

  // Verificar precisão
  const hits = checkAccuracy(moveData, npcPokemon, myPokemon);
  if (!hits) {
    return {
      message: `💨 O contra-ataque *${moveFormatted}* do *${npcName}* errou!`,
      damage: 0,
      missed: true
    };
  }

  const isCrit = checkCrit(moveData);
  const damageResult = calculateDamage(npcPokemon, myPokemon, moveData, {
    weather,
    isCrit
  });

  let rawDamage = typeof damageResult === 'object' && damageResult !== null && !isNaN(damageResult.damage)
    ? damageResult.damage
    : (typeof damageResult === 'number' && !isNaN(damageResult) ? damageResult : 0);

  // Redução de 20% no dano do NPC
  const damageVal = Math.max(1, Math.floor(rawDamage * 0.8));

  const typeMod = damageResult?.typeMod || 1.0;

  const playerCurrentHp = Number(myPokemon.current_hp);
  const playerMaxHp = Number(myPokemon.stat_hp) || 50;
  const newPlayerHp = Math.max(0, playerCurrentHp - damageVal);

  myPokemon.current_hp = newPlayerHp;
  updatePokemon(myPokemon.id, { current_hp: newPlayerHp });

  let log = `🛡️ *${npcName}* CONTRA-ATACOU com *${moveFormatted}*!\n`;
  if (isCrit) log += `💥 *Golpe Crítico do NPC!*\n`;
  if (typeMod >= 2) log += `🔥 *É super eficaz no seu Pokémon! (${typeMod}x)*\n`;
  else if (typeMod < 1 && typeMod > 0) log += `🛡️ *Não é muito eficaz... (${typeMod}x)*\n`;
  log += `💢 Causou *${damageVal}* de dano em *${playerName}*!\n`;

  if (newPlayerHp <= 0) {
    log += `😵 *Seu ${playerName} desmaiou!* (0/${playerMaxHp} HP)`;
  } else {
    log += `❤️ HP de *${playerName}*: *${newPlayerHp}/${playerMaxHp} HP*`;
  }

  return {
    message: log,
    damage: damageVal,
    newPlayerHp,
    isPlayerFainted: newPlayerHp <= 0
  };
}

/**
 * Finaliza a batalha contra NPC e distribui recompensas/drops
 */
export async function finalizeNpcBattle(battle, winnerId) {
  const db = getDB();
  const isWinner = winnerId === battle.challenger_id;
  const userId = battle.challenger_id;
  const groupId = battle.group_id;

  const isLendario = battle.defender_id === 'npc_lendario';
  const difficulty = isLendario ? 'lendario' : 'epico';

  // Atualizar Cooldown TR
  updateNpcCooldown(userId, difficulty);

  if (isWinner) {
    // Vitória!
    db.prepare("UPDATE battles SET status = 'completed', last_action = ? WHERE id = ?").run(Date.now(), battle.id);

    const coinReward = isLendario
      ? Math.floor(Math.random() * 5000) + 5000  // 5.000 ~ 10.000 PokéCoins
      : Math.floor(Math.random() * 1500) + 1500; // 1.500 ~ 3.000 PokéCoins

    const trainerExpReward = isLendario
      ? Math.floor(Math.random() * 3000) + 3000  // 3.000 ~ 6.000 XP
      : Math.floor(Math.random() * 1000) + 1000; // 1.000 ~ 2.000 XP

    addCoins(userId, groupId, coinReward);
    addTrainerExp(userId, groupId, trainerExpReward);

    const leadPoke = getLeadPokemon(userId, groupId);
    let pokeExpMsg = '';
    if (leadPoke && leadPoke.id) {
      try {
        const expRes = await addPokemonExp(leadPoke.id, trainerExpReward);
        if (expRes) {
          const pName = formatPokemonName(leadPoke.species_name);
          if (expRes.leveledUp) {
            pokeExpMsg = `\n⭐ *${pName}*: +${expRes.expGained} XP 🆙 SUBIU PARA O NÍVEL ${expRes.newLevel}!`;
          } else {
            pokeExpMsg = `\n⭐ *${pName}*: +${expRes.expGained} XP (${expRes.isMaxLevel ? 'MAX' : `Faltam ${expRes.remainingExp} XP p/ Nv.${expRes.newLevel + 1}`})`;
          }
        }
      } catch (e) { /* ignore */ }
    }

    // Rolagem de Drops
    let dropMsg = '';

    // 1. Drop Lendário (0.5% na dificuldade Lendária)
    let gotLegendary = false;
    if (isLendario && Math.random() < 0.005) {
      try {
        const randomLegendary = LEGENDARY_DROP_LIST[Math.floor(Math.random() * LEGENDARY_DROP_LIST.length)];
        const legData = await getPokemon(randomLegendary.id);
        if (legData) {
          const rawLevel = Math.max(50, leadPoke ? leadPoke.level : 50);
          const dropLevel = Math.min(70, rawLevel);
          const newLegPoke = await createPokemon(userId, groupId, randomLegendary.id, {
            level: dropLevel,
            rarity: 'lendario',
            caughtIn: 'masterball'
          });
          gotLegendary = true;
          const legName = formatPokemonName(legData.name);
          dropMsg += `\n\n🎉🌟 *DROP LENDÁRIO RARO EXCLUSIVO! (0.5% CHANCE)* 🌟🎉\nVocê conquistou um *${legName}* (Nv.${newLegPoke.level})! Ele foi adicionado diretamente à sua Box!`;
        }
      } catch (e) { /* ignore */ }
    }

    // 2. Drop Épico (5% na Épica, 15% na Lendária)
    if (!gotLegendary) {
      const epicChance = isLendario ? 0.15 : 0.05;
      if (Math.random() < epicChance) {
        try {
          const randomEpic = EPIC_DROP_LIST[Math.floor(Math.random() * EPIC_DROP_LIST.length)];
          const epicData = await getPokemon(randomEpic.id);
          if (epicData) {
            const rawLevel = Math.max(25, leadPoke ? leadPoke.level - 5 : 25);
            const dropLevel = Math.min(70, rawLevel);
            const newEpicPoke = await createPokemon(userId, groupId, randomEpic.id, {
              level: dropLevel,
              rarity: 'epico',
              caughtIn: 'ultraball'
            });
            const epicName = formatPokemonName(epicData.name);
            dropMsg += `\n\n✨ *DROP ÉPICO CONQUISTADO!* ✨\nVocê conquistou um *${epicName}* (Nv.${newEpicPoke.level})! Ele foi adicionado diretamente à sua Box!`;
          }
        } catch (e) { /* ignore */ }
      }
    }

    addLog(LOG_TYPES.BATTLE, { type: 'npc', difficulty, won: true }, groupId, userId);

    const victoryMsg = `🏆 *VITÓRIA INCRÍVEL CONTRA O TREINADOR NPC ${difficulty.toUpperCase()}!* 🏆\n\n` +
      `💰 +${coinReward.toLocaleString()} PokéCoins | +${trainerExpReward.toLocaleString()} XP (Treinador)${pokeExpMsg}${dropMsg}`;

    return {
      success: true,
      won: true,
      difficulty,
      message: victoryMsg
    };
  } else {
    // Derrota
    db.prepare("UPDATE battles SET status = 'failed', last_action = ? WHERE id = ?").run(Date.now(), battle.id);

    addLog(LOG_TYPES.BATTLE, { type: 'npc', difficulty, won: false }, groupId, userId);

    const defeatMsg = `❌ *DERROTA NA BATALHA CONTRA O TREINADOR NPC ${difficulty.toUpperCase()}!*\n\n` +
      `Seu Pokémon desmaiou (0 HP).\n` +
      `🏥 Use *!curar* no Centro Pokémon e tente novamente após o tempo de recarga de ${isLendario ? '6 horas' : '3 horas'}!`;

    return {
      success: true,
      won: false,
      difficulty,
      message: defeatMsg
    };
  }
}
