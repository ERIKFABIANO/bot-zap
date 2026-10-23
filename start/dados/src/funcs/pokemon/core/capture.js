/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║          POKÉMON MMORPG - SISTEMA DE CAPTURA                   ║
 * ║  Mecânicas autênticas com múltiplas Pokébolas e berries         ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

import { getDB } from './database.js';
import { getActiveSpawn, removeActiveSpawn } from './spawn.js';
import { createPokemon, getOrCreateTrainer, addCoins, addTrainerExp, updateTrainer } from './trainer.js';
import { getPokemon, formatPokemonName, RARITY_EMOJI } from './pokeapi.js';
import { addLog, LOG_TYPES } from './logger.js';
import { applyCaptureAffinity } from './affinity.js';

// ═══════════════════════════════════════════════════
// POKÉBOLAS E SUAS PROPRIEDADES
// ═══════════════════════════════════════════════════
const POKEBALLS = {
  pokeball: {
    name: 'Poké Ball', emoji: '🔴', catchRate: 1.1,
    price: 200, description: 'A Pokébola padrão.'
  },
  greatball: {
    name: 'Great Ball', emoji: '🔵', catchRate: 1.65,
    price: 600, description: 'Melhor que a Poké Ball.'
  },
  ultraball: {
    name: 'Ultra Ball', emoji: '🟡', catchRate: 2.2,
    price: 1200, description: 'Excelente taxa de captura.'
  },
  masterball: {
    name: 'Master Ball', emoji: '🟣', catchRate: 255,
    price: 99999, description: 'Captura qualquer Pokémon!'
  },
  luxuryball: {
    name: 'Luxury Ball', emoji: '⚫', catchRate: 1.1,
    price: 1000, friendshipBonus: 2,
    description: 'Aumenta a amizade do Pokémon capturado.'
  },
  premierball: {
    name: 'Premier Ball', emoji: '⚪', catchRate: 1.1,
    price: 200, description: 'Bola comemorativa.'
  },
  quickball: {
    name: 'Quick Ball', emoji: '🟤', catchRate: 5.5,
    price: 1000, firstTurnOnly: true,
    description: 'Muito eficaz no primeiro turno.'
  },
  duskball: {
    name: 'Dusk Ball', emoji: '🌑', catchRate: 3.85,
    price: 1000, nightOnly: true,
    description: 'Eficaz à noite ou em cavernas.'
  },
  repeatball: {
    name: 'Repeat Ball', emoji: '🔁', catchRate: 3.85,
    price: 1000, caughtBefore: true,
    description: 'Eficaz para Pokémon já capturados.'
  },
  timerball: {
    name: 'Timer Ball', emoji: '⏱️', catchRate: 1.1,
    price: 1000, turnBonus: true,
    description: 'Mais eficaz com o passar dos turnos.'
  },
  heavyball: {
    name: 'Heavy Ball', emoji: '⚫', catchRate: 1.1,
    price: 800, weightBonus: true,
    description: 'Eficaz contra Pokémon pesados.'
  },
  netball: {
    name: 'Net Ball', emoji: '🟢', catchRate: 3.85,
    price: 1000, typeBonus: ['water', 'bug'],
    description: 'Eficaz contra Pokémon do tipo Água e Inseto.'
  },
  diveball: {
    name: 'Dive Ball', emoji: '💙', catchRate: 3.85,
    price: 1000, biomeBonus: ['oceano', 'pantano'],
    description: 'Eficaz em ambientes aquáticos.'
  },
  beastball: {
    name: 'Beast Ball', emoji: '🔷', catchRate: 0.11,
    price: 5000, ultraBeastBonus: 5.5,
    description: 'Especial para Ultra Beasts.'
  }
};

// ═══════════════════════════════════════════════════
// BERRIES E SEUS EFEITOS
// ═══════════════════════════════════════════════════
const BERRIES = {
  razz: { name: 'Razz Berry', emoji: '🍓', catchBonus: 1.5, price: 150 },
  golden_razz: { name: 'Golden Razz Berry', emoji: '⭐🍓', catchBonus: 2.5, price: 1500 },
  nanab: { name: 'Nanab Berry', emoji: '🍌', catchBonus: 1.0, calmsDown: true, price: 100 },
  pinap: { name: 'Pinap Berry', emoji: '🍍', catchBonus: 1.0, doubleCandy: true, price: 200 },
  silver_pinap: { name: 'Silver Pinap Berry', emoji: '⭐🍍', catchBonus: 1.8, doubleCandy: true, price: 800 }
};

// ═══════════════════════════════════════════════════
// CÁLCULO DE CHANCE DE CAPTURA
// ═══════════════════════════════════════════════════

/**
 * Calcula a chance de captura usando a fórmula oficial dos jogos
 */
function calculateCatchRate(spawn, ballType = 'pokeball', options = {}) {
  const ball = POKEBALLS[ballType] || POKEBALLS.pokeball;

  // Taxa base de captura do Pokémon (baseada na raridade)
  const baseCatchRates = {
    comum: 180, incomum: 120, raro: 75, epico: 45,
    ultra_raro: 25, lendario: 3, mitico: 3
  };
  const baseCatchRate = baseCatchRates[spawn.rarity] || 180;

  // HP atual vs máximo
  const hpRatio = spawn.current_hp / spawn.max_hp;
  const hpModifier = (3 * spawn.max_hp - 2 * spawn.current_hp) / (3 * spawn.max_hp);

  // Modificador da bola
  let ballModifier = ball.catchRate;

  // Quick Ball: 5.5x no primeiro turno
  if (ball.firstTurnOnly && spawn.attempts === 0) ballModifier = 5.5;

  // Dusk Ball: 3.85x à noite ou em caverna
  if (ball.nightOnly) {
    const hour = new Date().getHours();
    if (hour < 6 || hour >= 20 || spawn.biome === 'caverna') ballModifier = 3.85;
    else ballModifier = 1.1;
  }

  // Repeat Ball: 3.85x se já capturou antes
  if (ball.caughtBefore && options.caughtBefore) ballModifier = 3.85;

  // Timer Ball: aumenta com tentativas
  if (ball.turnBonus) {
    ballModifier = Math.min(4.4, 1.1 + (spawn.attempts || 0) * 0.33);
  }

  // Net Ball: 3.85x para água/inseto
  if (ball.typeBonus && options.types) {
    const hasType = ball.typeBonus.some(t => options.types.includes(t));
    if (hasType) ballModifier = 3.85;
    else ballModifier = 1.1;
  }

  // Dive Ball: 3.85x em biomas aquáticos
  if (ball.biomeBonus && ball.biomeBonus.includes(spawn.biome)) ballModifier = 3.85;

  // Master Ball: captura garantida
  if (ballModifier >= 255) return 1.0;

  // Modificador de status
  let statusModifier = 1.0;
  if (spawn.status === 'sleep' || spawn.status === 'freeze') statusModifier = 2.5;
  else if (['burn', 'poison', 'paralysis', 'confusion'].includes(spawn.status)) statusModifier = 1.5;

  // Modificador de berry
  const berryModifier = options.berryBonus || 1.0;

  // Modificador de shiny (mais difícil de capturar)
  const shinyModifier = spawn.isShiny ? 0.5 : 1.0;

  // Fórmula: a = ((3 * maxHP - 2 * currentHP) * catchRate * ballMod * statusMod * berryMod) / (3 * maxHP)
  const a = (hpModifier * baseCatchRate * ballModifier * statusModifier * berryModifier * shinyModifier);

  // Probabilidade final
  const catchProbability = Math.min(1.0, a / 255);

  return catchProbability;
}

/**
 * Devolve a Pokébola e Berry ao inventário do treinador se a captura falhou por concorrência
 */
function refundCaptureItem(db, userId, ballType, activeBerryInfo) {
  try {
    const trainerRow = db.prepare('SELECT settings FROM trainers WHERE id = ?').get(userId);
    if (trainerRow) {
      const inventory = JSON.parse(trainerRow.settings || '{}');
      if (!inventory.balls) inventory.balls = {};
      inventory.balls[ballType] = (inventory.balls[ballType] || 0) + 1;
      if (activeBerryInfo) {
        inventory.activeBerry = activeBerryInfo;
      }
      db.prepare('UPDATE trainers SET settings = ? WHERE id = ?')
        .run(JSON.stringify(inventory), userId);
    }
  } catch (err) {
    console.error('[Capture] Erro ao devolver item ao inventário:', err);
  }
}

function restoreSpawnAfterCaptureFailure(db, spawnRow) {
  try {
    db.prepare(`INSERT OR IGNORE INTO active_spawns (
      id, group_id, species_id, species_name, level, rarity, is_shiny, is_alpha,
      is_legendary, is_mythical, current_hp, max_hp, status, biome, weather,
      spawn_time, flee_time, attempts, data
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(
        spawnRow.id, spawnRow.group_id, spawnRow.species_id, spawnRow.species_name,
        spawnRow.level, spawnRow.rarity, spawnRow.is_shiny, spawnRow.is_alpha,
        spawnRow.is_legendary, spawnRow.is_mythical, spawnRow.current_hp,
        spawnRow.max_hp, spawnRow.status, spawnRow.biome, spawnRow.weather,
        spawnRow.spawn_time, spawnRow.flee_time, (spawnRow.attempts || 0) + 1,
        spawnRow.data
      );
  } catch (error) {
    console.error('[Capture] Falha ao restaurar spawn após erro:', error);
  }
}

/**
 * Tenta capturar um Pokémon selvagem
 */
async function attemptCapture(userId, groupId, ballType = 'pokeball', options = {}) {
  const db = getDB();
  const spawn = getActiveSpawn(groupId);

  if (!spawn) {
    return { success: false, reason: 'no_spawn', message: '❌ Não há nenhum Pokémon selvagem aqui agora!' };
  }

  // Verificar se o spawn ainda existe fisicamente no banco antes de qualquer desfalque
  const initialSpawnCheck = db.prepare('SELECT * FROM active_spawns WHERE group_id = ? AND id = ?').get(groupId, spawn.id);
  if (!initialSpawnCheck) {
    return {
      success: false,
      reason: 'already_caught',
      message: `⚡ *Que pena!* Outro treinador foi mais rápido e capturou o *${formatPokemonName(spawn.speciesName)}* primeiro!`
    };
  }

  // Verificar cooldown de captura (anti-spam)
  const trainer = getOrCreateTrainer(userId, groupId);
  const lastCapture = trainer.settings?.lastCaptureAttempt || 0;
  if (Date.now() - lastCapture < 3000) {
    return { success: false, reason: 'cooldown', message: '⏱️ Aguarde um momento antes de tentar novamente!' };
  }

  // Verificar e gerenciar estoque de Pokébolas
  const ball = POKEBALLS[ballType] || POKEBALLS.pokeball;
  const trainerRow = db.prepare('SELECT settings FROM trainers WHERE id = ?').get(userId);
  const inventory = JSON.parse(trainerRow?.settings || '{}');

  // Inicializar kit inicial se o treinador ainda não possuir estrutura de bolas
  if (!inventory.balls) {
    inventory.balls = { pokeball: 15, greatball: 3 };
  }

  const ballCount = inventory.balls[ballType] || 0;

  if (ballCount <= 0) {
    return {
      success: false,
      reason: 'no_ball',
      message: `❌ Você não possui nenhuma *${ball.name}* (${ball.emoji}) em seu inventário!\n\n💡 Compre mais na loja (*${options.prefix || '!'}pk shop*) ou resgate seu bônus diário (*${options.prefix || '!'}pk daily*)!`
    };
  }

  // Subtrair 1 Pokébola do inventário
  inventory.balls[ballType] = ballCount - 1;

  // Verificar se o treinador usou uma Berry antes deste arremesso
  const activeBerryInfo = inventory.activeBerry;
  let berryBonus = options.berryBonus || 1.0;
  let doubleCandy = false;
  let usedBerryData = null;

  if (activeBerryInfo && activeBerryInfo.groupId === groupId) {
    const berryData = BERRIES[activeBerryInfo.type];
    if (berryData) {
      berryBonus = berryData.catchBonus || 1.0;
      doubleCandy = Boolean(berryData.doubleCandy);
      usedBerryData = berryData;
    }
    // Consumir a berry ativa após o arremesso
    delete inventory.activeBerry;
  }

  // Calcular chance de captura
  const catchProbability = calculateCatchRate(spawn, ballType, {
    caughtBefore: options.caughtBefore,
    types: spawn.data?.types || [],
    berryBonus: berryBonus
  });

  // Incrementar tentativas no spawn
  db.prepare('UPDATE active_spawns SET attempts = attempts + 1 WHERE group_id = ?').run(groupId);

  // Atualizar timestamp de tentativa e salvar inventário atualizado (com bola e berry processadas)
  const newSettings = { ...inventory, lastCaptureAttempt: Date.now() };
  db.prepare('UPDATE trainers SET settings = ? WHERE id = ?')
    .run(JSON.stringify(newSettings), userId);

  // Rolar a captura
  const roll = Math.random();
  const caught = roll < catchProbability;

  // Animação de balanço
  const shakes = caught ? 3 : Math.floor(catchProbability * 4);

  if (!caught) {
    // Verificar se o spawn ainda existe no banco
    // Se outro jogador capturou primeiro simultaneamente, devolvemos a bola/berry ao jogador
    const checkStillActive = db.prepare('SELECT id FROM active_spawns WHERE group_id = ? AND id = ?').get(groupId, spawn.id);
    if (!checkStillActive) {
      refundCaptureItem(db, userId, ballType, activeBerryInfo);
      return {
        success: false,
        reason: 'already_caught',
        message: `⚡ *Que pena!* Outro treinador foi mais rápido e capturou o *${formatPokemonName(spawn.speciesName)}* primeiro!\n\n🛡️ *Sua ${ball.name} (${ball.emoji}) foi devolvida ao seu inventário.*`
      };
    }

    return {
      success: false,
      reason: 'escaped',
      shakes,
      catchProbability: Math.round(catchProbability * 100),
      message: `${ball.emoji} A Pokébola balançou ${shakes}x... mas ${spawn.speciesName} escapou! 💨\n_Chance de captura: ${Math.round(catchProbability * 100)}%_`
    };
  }

  // ✅ CAPTURADO!
  // Deletar o spawn atomicamente do banco de dados.
  // Se "changes === 0", significa que outro jogador enviou o comando ao mesmo tempo e capturou primeiro!
  const deleteResult = db.prepare('DELETE FROM active_spawns WHERE group_id = ? AND id = ?').run(groupId, spawn.id);
  if (deleteResult.changes === 0) {
    refundCaptureItem(db, userId, ballType, activeBerryInfo);
    return {
      success: false,
      reason: 'already_caught',
      message: `⚡ *Que pena!* Outro treinador foi mais rápido e capturou o *${formatPokemonName(spawn.speciesName)}* primeiro!\n\n🛡️ *Sua ${ball.name} (${ball.emoji}) foi devolvida ao seu inventário.*`
    };
  }

  // Criar o Pokémon no banco de dados. Se qualquer dependência falhar, o spawn
  // e os itens voltam para o estado anterior em vez de desaparecerem.
  let pokemon;
  try {
    pokemon = await createPokemon(userId, groupId, spawn.speciesId, {
      level: spawn.level,
      isShiny: spawn.isShiny,
      isAlpha: spawn.isAlpha,
      rarity: spawn.rarity,
      caughtIn: ballType,
      caughtBiome: spawn.biome,
      caughtWeather: spawn.weather
    });
    const affinity = applyCaptureAffinity(pokemon.id, ball.friendshipBonus);
    if (affinity) {
      pokemon = { ...pokemon, happiness: affinity.happiness, friendship: affinity.friendship };
    }
  } catch (error) {
    restoreSpawnAfterCaptureFailure(db, initialSpawnCheck);
    refundCaptureItem(db, userId, ballType, activeBerryInfo);
    console.error('[Capture] Falha ao criar Pokémon capturado:', error);
    return {
      success: false,
      reason: 'capture_processing_error',
      message: `⚠️ Não foi possível registrar a captura de *${formatPokemonName(spawn.speciesName)}*. O Pokémon continua no grupo e seus itens foram devolvidos.`
    };
  }

  // createPokemon já decide o slot de time/Box no mesmo INSERT. Consultar o
  // resultado evita dizer "Box" quando o último slot livre acabou de ser usado.
  const addedToParty = Boolean(pokemon.in_party);

  // Recompensas
  let expReward = spawn.level * 10 * (spawn.isShiny ? 5 : 1) * (spawn.rarity === 'lendario' ? 10 : 1);
  let coinReward = spawn.level * 5 * (spawn.isShiny ? 3 : 1);

  if (doubleCandy) {
    expReward *= 2;
    coinReward *= 2;
  }

  addCoins(userId, groupId, coinReward);
  const levelResult = addTrainerExp(userId, groupId, expReward);

  // createPokemon já atualiza os contadores de captura e a Pokédex. Não repetir
  // aqui: a versão antiga contabilizava cada captura duas vezes.

  // Log
  addLog(LOG_TYPES.CAPTURE, {
    userId, speciesId: spawn.speciesId, speciesName: spawn.speciesName,
    level: spawn.level, isShiny: spawn.isShiny, rarity: spawn.rarity, ballType
  }, groupId, userId);

  return {
    success: true,
    pokemon,
    addedToParty,
    expReward,
    coinReward,
    levelResult,
    shakes: 3,
    message: buildCaptureMessage(spawn, ball, pokemon, addedToParty, expReward, coinReward, levelResult, {
      doubleCandy,
      usedBerry: usedBerryData,
      friendshipBonus: ball.friendshipBonus || 0
    })
  };
}

/**
 * Constrói a mensagem de captura bem-sucedida
 */
function buildCaptureMessage(spawn, ball, pokemon, addedToParty, expReward, coinReward, levelResult, options = {}) {
  const rarityEmoji = RARITY_EMOJI[spawn.rarity] || '⚪';

  let msg = `${ball.emoji} *Capturado com sucesso!* 🎉\n\n`;

  if (spawn.isShiny) msg = `✨ *SHINY CAPTURADO!* ✨\n\n`;
  else if (spawn.isMythical) msg = `🌟 *MÍTICO CAPTURADO!* 🌟\n\n`;
  else if (spawn.isLegendary) msg = `⭐ *LENDÁRIO CAPTURADO!* ⭐\n\n`;

  msg += `🔹 *${formatPokemonName(spawn.speciesName)}* ${spawn.isShiny ? '✨' : ''}${spawn.isAlpha ? '🔴' : ''}\n`;
  msg += `${rarityEmoji} Raridade: *${spawn.rarity.replace('_', ' ').toUpperCase()}*\n`;
  msg += `⚔️ Nível: *${spawn.level}* | ♂/♀: *${pokemon.gender}*\n`;
  msg += `🌿 Natureza: *${pokemon.nature}*\n`;
  msg += `✨ Habilidade: *${pokemon.ability}*\n\n`;
  if (options.friendshipBonus) {
    msg += `🤝 *Afinidade:* +${options.friendshipBonus} (Luxury Ball)\n\n`;
  }

  msg += `📊 *Recompensas:*\n`;
  msg += `• +${expReward} XP de Treinador${options.doubleCandy ? ' 🍍 (2x Pinap Bonus!)' : ''}\n`;
  msg += `• +${coinReward} PokéCoins 💰${options.doubleCandy ? ' 🍍 (2x Pinap Bonus!)' : ''}\n`;

  if (levelResult?.leveledUp) {
    msg += `\n🎊 *LEVEL UP!* Nível ${levelResult.oldLevel} → *${levelResult.newLevel}*! 🎊\n`;
  }

  if (addedToParty) {
    msg += `\n✅ Adicionado ao seu time!`;
  } else {
    msg += `\n📦 Enviado para o PC (Box).`;
  }

  return msg;
}

/**
 * Usa uma berry antes da captura
 */
function useBerry(userId, groupId, berryType) {
  const spawn = getActiveSpawn(groupId);
  if (!spawn) {
    return { success: false, message: '❌ Não há nenhum Pokémon selvagem aqui agora para usar uma Berry!' };
  }

  const berry = BERRIES[berryType];
  if (!berry) return { success: false, message: '❌ Berry inválida!' };

  const db = getDB();
  const trainer = db.prepare('SELECT settings FROM trainers WHERE id = ?').get(userId);
  const settings = JSON.parse(trainer?.settings || '{}');
  const berries = settings.berries || {};

  if ((berries[berryType] || 0) <= 0) {
    return { success: false, message: `❌ Você não tem ${berry.name} (${berry.emoji}) em seu inventário!\n\n💡 Compre na loja (*!pk shop*)!` };
  }

  // Subtrair 1 berry e registrar a berry ativa para a captura
  berries[berryType]--;
  settings.berries = berries;
  settings.activeBerry = {
    type: berryType,
    groupId: groupId,
    appliedAt: Date.now()
  };

  db.prepare('UPDATE trainers SET settings = ? WHERE id = ?')
    .run(JSON.stringify(settings), userId);

  let extraMsg = '';
  if (berry.calmsDown) {
    const newFleeTime = spawn.fleeTime + 60000;
    db.prepare('UPDATE active_spawns SET flee_time = ? WHERE group_id = ?').run(newFleeTime, groupId);
    extraMsg = '\n🧘 O Pokémon se acalmou e permanecerá +60s no grupo!';
  } else if (berry.doubleCandy) {
    extraMsg = '\n🍍 As recompensas (XP e Coins) serão DOBRADAS se capturar!';
  } else if (berry.catchBonus > 1.0) {
    extraMsg = `\n🎯 Chance de captura aumentada em *+${Math.round((berry.catchBonus - 1) * 100)}%*!`;
  }

  return {
    success: true,
    berry,
    berryType,
    catchBonus: berry.catchBonus,
    message: `${berry.emoji} Você usou *${berry.name}* em *${formatPokemonName(spawn.speciesName)}*!${extraMsg}\n\n👉 *Agora escolha a sua Pokébola para capturar!*`
  };
}

export {
  POKEBALLS, BERRIES, calculateCatchRate, attemptCapture, useBerry, buildCaptureMessage
};
