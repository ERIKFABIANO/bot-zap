/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║          POKÉMON MMORPG - SISTEMA DE RAIDS                     ║
 * ║  Batalhas cooperativas contra chefes poderosos                  ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

import { getDB, getSystemSetting } from '../core/database.js';
import { getPokemon, formatPokemonName, RARITY_EMOJI, getPokemonRarity, getRandomPokemonId } from '../core/pokeapi.js';
import { getLeadPokemon, getOrCreateTrainer, addCoins, addTrainerExp, createPokemon, updatePokemon, addPokemonExp } from '../core/trainer.js';
import { calculateDamage, getTypeEffectiveness } from './battle.js';
import { addLog, LOG_TYPES } from '../core/logger.js';

/**
 * Obtém o tempo de cooldown de Raid configurado pelo Pokedono
 */
function getRaidCooldownMs() {
  const hours = parseFloat(getSystemSetting('raid_cooldown_hours', 6)) || 6;
  return hours * 60 * 60 * 1000;
}

// Pokémon disponíveis para raids (lendários e míticos específicos)
const RAID_BOSSES = [
  // Aves Lendárias (Kanto)
  { id: 144, name: 'articuno', tier: 3, level: 60 },
  { id: 145, name: 'zapdos', tier: 3, level: 60 },
  { id: 146, name: 'moltres', tier: 3, level: 60 },
  // Cães Lendários (Johto)
  { id: 243, name: 'raikou', tier: 4, level: 65 },
  { id: 244, name: 'entei', tier: 4, level: 65 },
  { id: 245, name: 'suicune', tier: 4, level: 65 },
  // Regis / Golens Lendários (Hoenn)
  { id: 377, name: 'regirock', tier: 4, level: 65 },
  { id: 378, name: 'regice', tier: 4, level: 65 },
  { id: 379, name: 'registeel', tier: 4, level: 65 },
  // Duo Eon (Hoenn)
  { id: 380, name: 'latias', tier: 4, level: 65 },
  { id: 381, name: 'latios', tier: 4, level: 65 },
  // Guardiões do Lago (Sinnoh)
  { id: 480, name: 'uxie', tier: 4, level: 65 },
  { id: 481, name: 'mesprit', tier: 4, level: 65 },
  { id: 482, name: 'azelf', tier: 4, level: 65 },
  // Espadas da Justiça (Unova)
  { id: 638, name: 'cobalion', tier: 4, level: 65 },
  { id: 639, name: 'terrakion', tier: 4, level: 65 },
  { id: 640, name: 'virizion', tier: 4, level: 65 },
  // Forças da Natureza / Gênios (Unova)
  { id: 641, name: 'tornadus-incarnate', tier: 4, level: 65 },
  { id: 642, name: 'thundurus-incarnate', tier: 4, level: 65 },
  { id: 645, name: 'landorus-incarnate', tier: 4, level: 65 }
];

export const MEGA_RAID_BOSSES = [
  { id: 10033, name: 'venusaur-mega' },
  { id: 10034, name: 'charizard-mega-x' },
  { id: 10035, name: 'charizard-mega-y' },
  { id: 10036, name: 'blastoise-mega' },
  { id: 10037, name: 'alakazam-mega' },
  { id: 10038, name: 'gengar-mega' },
  { id: 10041, name: 'gyarados-mega' },
  { id: 10042, name: 'aerodactyl-mega' },
  { id: 10043, name: 'mewtwo-mega-x' },
  { id: 10044, name: 'mewtwo-mega-y' },
  { id: 10046, name: 'scizor-mega' },
  { id: 10049, name: 'tyranitar-mega' },
  { id: 10050, name: 'blaziken-mega' },
  { id: 10051, name: 'gardevoir-mega' },
  { id: 10058, name: 'garchomp-mega' },
  { id: 10059, name: 'lucario-mega' },
  { id: 10062, name: 'latias-mega' },
  { id: 10063, name: 'latios-mega' },
  { id: 10064, name: 'swampert-mega' },
  { id: 10065, name: 'sceptile-mega' },
  { id: 10076, name: 'metagross-mega' },
  { id: 10079, name: 'rayquaza-mega' },
  { id: 10089, name: 'salamence-mega' }
];

export const MEGA_LEGENDARY_DROP_IDS = [
  144, 145, 146, 243, 244, 245, 377, 378, 379, 480, 481, 482,
  638, 639, 640, 641, 642, 645, 785, 786, 787, 788, 772, 773
];

export const EPIC_DROP_IDS = [
  149, 248, 289, 373, 376, 445, 448, 468, 635, 637, 706, 784, 887, 143, 131, 59, 130, 65, 94, 68, 212
];

// A Mega Raid começa no Nv.150 com 70 mil de HP. Cada nível adicional deixa
// a dificuldade previsível para o grupo e aumenta o prêmio do MVP.
export const MEGA_RAID_BASE_LEVEL = 150;
export const MEGA_RAID_MAX_LEVEL = 300;
export const MEGA_RAID_BASE_HP = 70000;
export const MEGA_RAID_HP_PER_LEVEL = 1000;
const MEGA_MVP_BASE_COINS = 25000;
const MEGA_MVP_COINS_PER_LEVEL = 500;
const MEGA_MVP_BASE_TRAINER_EXP = 10000;
const MEGA_MVP_EXP_PER_LEVEL = 200;

const RAID_TIER_CONFIG = {
  1: { minPlayers: 1, maxPlayers: 3, hpMultiplier: 1.0, rewardCoins: 1200, rewardExp: 480 },
  2: { minPlayers: 1, maxPlayers: 5, hpMultiplier: 1.5, rewardCoins: 2400, rewardExp: 960 },
  3: { minPlayers: 2, maxPlayers: 8, hpMultiplier: 2.0, rewardCoins: 4800, rewardExp: 1920 },
  4: { minPlayers: 3, maxPlayers: 10, hpMultiplier: 3.0, rewardCoins: 8400, rewardExp: 3200 },
  5: { minPlayers: 4, maxPlayers: 15, hpMultiplier: 5.0, rewardCoins: 14400, rewardExp: 6400 }
};

/**
 * Verifica se o jogador está em cooldown para entrar/criar Raids
 */
export function checkRaidCooldown(userId, groupId) {
  const trainer = getOrCreateTrainer(userId, groupId);
  const lastRaid = trainer?.last_raid || 0;
  const now = Date.now();
  const timePassed = now - lastRaid;

  const raidCooldownMs = getRaidCooldownMs();
  const cooldownHours = parseFloat(getSystemSetting('raid_cooldown_hours', 6)) || 6;

  if (timePassed < raidCooldownMs) {
    const remainingMs = raidCooldownMs - timePassed;
    const hours = Math.floor(remainingMs / (1000 * 60 * 60));
    const minutes = Math.floor((remainingMs % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((remainingMs % (1000 * 60)) / 1000);
    return {
      canParticipate: false,
      remainingMs,
      hours,
      minutes,
      seconds,
      message: `⏳ *COOLDOWN DE RAID ATIVO!*\n\nVocê só pode entrar ou criar uma Raid a cada *${cooldownHours} hora(s)*.\n\n⏱️ *Tempo restante:* ${hours}h ${minutes}m ${seconds}s`
    };
  }

  return { canParticipate: true };
}

/**
 * Atualiza o horário da última raid do treinador
 */
function updateTrainerLastRaid(userId) {
  const db = getDB();
  db.prepare('UPDATE trainers SET last_raid = ?, updated_at = ? WHERE id = ?').run(Date.now(), Date.now(), userId);
}

/**
 * Adiciona Master Ball ao inventário do treinador
 */
function addMasterBallToTrainer(userId) {
  const db = getDB();
  const trainerRow = db.prepare('SELECT settings FROM trainers WHERE id = ?').get(userId);
  if (trainerRow) {
    const settings = JSON.parse(trainerRow.settings || '{}');
    if (!settings.balls) settings.balls = { pokeball: 15, greatball: 3 };
    settings.balls.masterball = (settings.balls.masterball || 0) + 1;
    db.prepare('UPDATE trainers SET settings = ? WHERE id = ?').run(JSON.stringify(settings), userId);
  }
}

/**
 * Limpa raids expiradas atualizando o status para 'expired'
 */
function cleanExpiredRaids(groupId = null) {
  const db = getDB();
  const now = Date.now();
  if (groupId) {
    db.prepare("UPDATE raids SET status = 'expired' WHERE group_id = ? AND status IN ('waiting', 'active') AND expires_at < ?").run(groupId, now);
  } else {
    db.prepare("UPDATE raids SET status = 'expired' WHERE status IN ('waiting', 'active') AND expires_at < ?").run(now);
  }
}

/**
 * Cria uma nova raid (1% de chance de ser Mega Raid ou forçado)
 */
async function createRaid(groupId, creatorId, bossId = null, forceMega = false, requestedBossLevel = null) {
  const db = getDB();

  cleanExpiredRaids(groupId);

  const existing = db.prepare("SELECT id, expires_at FROM raids WHERE group_id = ? AND status IN ('waiting', 'active')").get(groupId);
  if (existing) {
    if (Date.now() > existing.expires_at) {
      db.prepare("UPDATE raids SET status = 'expired' WHERE id = ?").run(existing.id);
    } else {
      return { success: false, message: `❌ Já existe uma raid ativa (#${existing.id}) neste grupo!` };
    }
  }

  if (!forceMega) {
    const cdCheck = checkRaidCooldown(creatorId, groupId);
    if (!cdCheck.canParticipate) {
      return { success: false, message: cdCheck.message };
    }
  }

  const isMega = forceMega || (Math.random() < 0.01);

  let boss, tier, tierConfig, maxHp, rewardCoins, rewardExp;

  if (isMega) {
    const megaBossObj = bossId
      ? (MEGA_RAID_BOSSES.find(b => b.id === bossId) || MEGA_RAID_BOSSES[Math.floor(Math.random() * MEGA_RAID_BOSSES.length)])
      : MEGA_RAID_BOSSES[Math.floor(Math.random() * MEGA_RAID_BOSSES.length)];

    const parsedLevel = Number.parseInt(requestedBossLevel, 10);
    const megaLevel = Number.isFinite(parsedLevel)
      ? Math.min(MEGA_RAID_MAX_LEVEL, Math.max(MEGA_RAID_BASE_LEVEL, parsedLevel))
      : MEGA_RAID_BASE_LEVEL;

    boss = { id: megaBossObj.id, name: megaBossObj.name, tier: 5, level: megaLevel };
    tier = 5;
    tierConfig = { minPlayers: 10, maxPlayers: 20, hpMultiplier: 15.0, rewardCoins: 36000, rewardExp: 16000 };
    maxHp = MEGA_RAID_BASE_HP + ((megaLevel - MEGA_RAID_BASE_LEVEL) * MEGA_RAID_HP_PER_LEVEL);
    rewardCoins = tierConfig.rewardCoins;
    rewardExp = tierConfig.rewardExp;
  } else {
    boss = bossId
      ? RAID_BOSSES.find(b => b.id === bossId)
      : RAID_BOSSES[Math.floor(Math.random() * RAID_BOSSES.length)];

    if (!boss) return { success: false, message: '❌ Boss inválido!' };

    tier = boss.tier || 3;
    tierConfig = RAID_TIER_CONFIG[tier] || RAID_TIER_CONFIG[3];

    const pokeData = await getPokemon(boss.id);
    if (!pokeData) return { success: false, message: '❌ Erro ao carregar dados do boss!' };

    const baseHp = pokeData.stats.find(s => s.stat.name === 'hp')?.base_stat || 100;
    maxHp = Math.floor(((2 * baseHp + 31) * boss.level) / 100 + boss.level + 10) * tierConfig.hpMultiplier * 3;
    rewardCoins = tierConfig.rewardCoins;
    rewardExp = tierConfig.rewardExp;
  }

  const expiresAt = Date.now() + 30 * 60 * 1000;
  const initialStatus = tierConfig.minPlayers <= 1 ? 'active' : 'waiting';

  const result = db.prepare(`
    INSERT INTO raids (group_id, boss_species_id, boss_species_name, boss_level, boss_max_hp, boss_current_hp,
      participants, status, min_players, max_players, reward_coins, reward_exp, started_at, expires_at, is_mega)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    groupId, boss.id, boss.name, boss.level, Math.floor(maxHp), Math.floor(maxHp),
    JSON.stringify([{ userId: creatorId, damage: 0, joined_at: Date.now() }]),
    initialStatus, tierConfig.minPlayers, tierConfig.maxPlayers,
    rewardCoins, rewardExp, Date.now(), expiresAt, isMega ? 1 : 0
  );

  if (!isMega) {
    updateTrainerLastRaid(creatorId);
  }

  return {
    success: true,
    isMega,
    raidId: result.lastInsertRowid,
    boss, tier, tierConfig, maxHp: Math.floor(maxHp),
    message: isMega
      ? buildMegaRaidStartMessage(boss, tierConfig, Math.floor(maxHp), result.lastInsertRowid)
      : buildRaidStartMessage(boss, tier, tierConfig, Math.floor(maxHp), result.lastInsertRowid)
  };
}

/**
 * Entra em uma raid
 */
function joinRaid(userId, groupId, raidId) {
  const db = getDB();

  cleanExpiredRaids(groupId);

  const raid = db.prepare('SELECT * FROM raids WHERE id = ? AND group_id = ?').get(raidId, groupId);

  if (!raid) return { success: false, message: '❌ Raid não encontrada!' };

  if (raid.status === 'completed' || raid.status === 'failed' || raid.status === 'expired') {
    return { success: false, message: '❌ Esta raid já foi encerrada ou expirou!' };
  }

  if (Date.now() > raid.expires_at) {
    db.prepare("UPDATE raids SET status = 'expired' WHERE id = ?").run(raidId);
    return { success: false, message: '❌ Esta raid expirou!' };
  }

  const isMega = raid.is_mega === 1;

  const participants = JSON.parse(raid.participants || '[]');
  const isAlreadyParticipant = participants.some(p => p.userId === userId);

  if (isAlreadyParticipant) {
    let started = raid.status === 'active';
    if (!started && participants.length >= raid.min_players) {
      db.prepare("UPDATE raids SET status = 'active' WHERE id = ?").run(raidId);
      started = true;
    }
    return {
      success: true,
      message: `ℹ️ Você já está participando desta ${isMega ? '⚡ MEGARAID' : 'raid'}! (${participants.length}/${raid.max_players} jogadores)${started ? '\n\n⚔️ *A raid está ativa!* Use *!raidataque ' + raidId + '* para atacar!' : `\n\nAguardando pelo menos ${raid.min_players} jogadores para iniciar.`}`
    };
  }

  if (!isMega) {
    const cdCheck = checkRaidCooldown(userId, groupId);
    if (!cdCheck.canParticipate) {
      return { success: false, message: cdCheck.message };
    }
  }

  if (participants.length >= raid.max_players) {
    return { success: false, message: '❌ Esta raid já atingiu o limite máximo de jogadores!' };
  }

  const pokemon = getLeadPokemon(userId, groupId);
  if (!pokemon) return { success: false, message: '❌ Você precisa ter um Pokémon no time principal para participar!' };

  participants.push({ userId, damage: 0, joined_at: Date.now() });

  let started = raid.status === 'active';
  if (!started && participants.length >= raid.min_players) {
    started = true;
  }

  const newStatus = started ? 'active' : raid.status;

  db.prepare('UPDATE raids SET participants = ?, status = ? WHERE id = ?')
    .run(JSON.stringify(participants), newStatus, raidId);

  if (!isMega) {
    updateTrainerLastRaid(userId);
  }

  return {
    success: true,
    participants: participants.length,
    started,
    message: `✅ Você entrou na ${isMega ? '⚡ *MEGARAID*' : 'raid'} com sucesso! (${participants.length}/${raid.max_players} jogadores)${started ? '\n\n⚔️ *A raid começou!* Use *!raidataque ' + raidId + '* para atacar!' : `\n\nAguardando pelo menos ${raid.min_players} jogadores para iniciar...`}`
  };
}

/**
 * Ataca o boss da raid
 */
async function attackRaidBoss(userId, groupId, raidId) {
  const db = getDB();

  cleanExpiredRaids(groupId);

  const raid = db.prepare('SELECT * FROM raids WHERE id = ? AND group_id = ?').get(raidId, groupId);

  if (!raid) return { success: false, message: '❌ Raid não encontrada!' };

  if (Date.now() > raid.expires_at || raid.status === 'expired') {
    db.prepare("UPDATE raids SET status = 'expired' WHERE id = ?").run(raidId);
    return { success: false, message: '❌ Esta raid expirou!' };
  }

  if (raid.status === 'completed') {
    return { success: false, message: '❌ Esta raid já foi concluída com vitória!' };
  }

  const isMega = raid.is_mega === 1;

  const participants = JSON.parse(raid.participants || '[]');
  let participant = participants.find(p => p.userId === userId);

  if (!participant) {
    if (participants.length >= raid.max_players) {
      return { success: false, message: '❌ Esta raid está cheia! Não é possível entrar.' };
    }

    if (!isMega) {
      const cdCheck = checkRaidCooldown(userId, groupId);
      if (!cdCheck.canParticipate) {
        return { success: false, message: cdCheck.message };
      }
    }

    const pokemon = getLeadPokemon(userId, groupId);
    if (!pokemon) return { success: false, message: '❌ Você precisa de um Pokémon no seu time principal para atacar!' };

    participant = { userId, damage: 0, joined_at: Date.now() };
    participants.push(participant);
    if (!isMega) {
      updateTrainerLastRaid(userId);
    }
  }

  if (raid.status === 'waiting') {
    if (participants.length >= raid.min_players) {
      raid.status = 'active';
      db.prepare("UPDATE raids SET status = 'active' WHERE id = ?").run(raidId);
    } else {
      db.prepare('UPDATE raids SET participants = ? WHERE id = ?').run(JSON.stringify(participants), raidId);
      return {
        success: false,
        message: `⏳ A ${isMega ? '⚡ MEGARAID' : 'raid'} precisa de pelo menos ${raid.min_players} jogador(es) para iniciar as batalhas! (${participants.length}/${raid.min_players} inscritos)`
      };
    }
  }

  if (participant.lastAttack && Date.now() - participant.lastAttack < 30000) {
    const remaining = Math.ceil((30000 - (Date.now() - participant.lastAttack)) / 1000);
    return { success: false, message: `⏱️ Aguarde ${remaining}s para atacar o boss novamente!` };
  }

  const pokemon = getLeadPokemon(userId, groupId);
  if (!pokemon) return { success: false, message: '❌ Você não tem Pokémon no time!' };

  if (pokemon.current_hp <= 0) {
    return {
      success: false,
      message: `💥 Seu *${formatPokemonName(pokemon.species_name)}* está desmaiado (0 HP)!\n🏥 Cure-o no Centro Pokémon (*!curar*) ou troque seu Pokémon principal (*!lider [id]*) antes de atacar novamente.`
    };
  }

  const baseDamage = Math.floor(pokemon.stat_atk * (pokemon.level / 50) * (Math.random() * 0.4 + 0.8));
  const damage = Math.max(5, baseDamage);

  const bossTier = raid.tier || 3;
  const bossAtkEstimate = Math.floor(raid.boss_level * 2.2 * (1 + (bossTier - 1) * 0.1));
  const playerDef = Math.max(10, pokemon.stat_def || 50);
  const rawBossDamage = Math.floor((bossAtkEstimate * (raid.boss_level / Math.max(1, pokemon.level))) * (Math.random() * 0.3 + 0.85) * (50 / playerDef) * 1.2);
  const bossDamage = Math.max(10, rawBossDamage);

  const newPokemonHp = Math.max(0, pokemon.current_hp - bossDamage);
  updatePokemon(pokemon.id, { current_hp: newPokemonHp });

  const newBossHp = Math.max(0, raid.boss_current_hp - damage);
  participant.damage += damage;
  participant.lastAttack = Date.now();

  db.prepare('UPDATE raids SET boss_current_hp = ?, participants = ? WHERE id = ?')
    .run(newBossHp, JSON.stringify(participants), raidId);

  let message = `⚔️ *${formatPokemonName(pokemon.species_name)}* de @${userId.split('@')[0]} atacou *${formatPokemonName(raid.boss_species_name)}*!\n`;
  message += `💥 Causou *${damage}* de dano!\n`;
  message += `❤️ Boss HP: *${newBossHp}/${raid.boss_max_hp}*\n\n`;

  message += `🛡️ *${formatPokemonName(raid.boss_species_name)}* CONTRA-ATACOU!\n`;
  message += `💢 Causou *${bossDamage}* de dano em *${formatPokemonName(pokemon.species_name)}*!\n`;

  if (newPokemonHp <= 0) {
    message += `😵 *Seu ${formatPokemonName(pokemon.species_name)} desmaiou!* (0/${pokemon.stat_hp} HP)\n`;
    message += `🏥 Use *!curar* ou troque seu Pokémon principal com *!lider [id]* para voltar à batalha!`;
  } else {
    message += `❤️ HP de *${formatPokemonName(pokemon.species_name)}*: *${newPokemonHp}/${pokemon.stat_hp}*`;
  }

  if (newBossHp <= 0) {
    return await handleRaidVictory(raid, participants, groupId);
  }

  return { success: true, damage, bossHp: newBossHp, message };
}

/**
 * Lida com a vitória na raid
 */
async function handleRaidVictory(raid, participants, groupId) {
  const db = getDB();
  db.prepare("UPDATE raids SET status = 'completed' WHERE id = ?").run(raid.id);

  const isMega = raid.is_mega === 1;
  const rewardMessages = [];
  const totalDamage = participants.reduce((sum, p) => sum + p.damage, 0);
  const topDamager = [...participants].sort((a, b) => b.damage - a.damage)[0];
  const mvpUserId = topDamager?.userId;

  for (const participant of participants) {
    const damagePercent = totalDamage > 0 ? participant.damage / totalDamage : 1 / participants.length;
    const rewardMult = isMega ? 2.0 : 1.0;
    const coinReward = Math.floor(raid.reward_coins * (0.5 + damagePercent * 0.5) * rewardMult);
    const trainerExpReward = Math.floor(raid.reward_exp * (0.5 + damagePercent * 0.5) * rewardMult);
    const pokemonExpReward = Math.floor(trainerExpReward * 2);

    addCoins(participant.userId, groupId, coinReward);
    addTrainerExp(participant.userId, groupId, trainerExpReward);
    const leadPoke = getLeadPokemon(participant.userId, groupId);
    if (leadPoke && leadPoke.id) {
      const expRes = await addPokemonExp(leadPoke.id, pokemonExpReward);
      if (expRes) {
        const pName = formatPokemonName(leadPoke.species_name);
        const userTag = participant.userId.split('@')[0];
        if (expRes.leveledUp) {
          rewardMessages.push(`⭐ *${pName}* (@${userTag}): +${expRes.expGained} XP e 🆙 SUBIU PARA O NÍVEL ${expRes.newLevel}!`);
        } else {
          rewardMessages.push(`⭐ *${pName}* (@${userTag}): +${expRes.expGained} XP!`);
        }
      }
    }

    if (isMega) {
      // 1) 30% Chance Master Ball
      if (Math.random() < 0.30) {
        addMasterBallToTrainer(participant.userId);
        rewardMessages.push(`🟣 @${participant.userId.split('@')[0]} recebeu 1x *Master Ball*!`);
      }

      // 2) 20% Lendário da Lista, ou 100% Épico Garantido se falhar + 1% Shiny
      const isShinyDrop = Math.random() < 0.01;
      let droppedPokemonId = null;
      let dropBadge = '';

      if (Math.random() < 0.20) {
        droppedPokemonId = MEGA_LEGENDARY_DROP_IDS[Math.floor(Math.random() * MEGA_LEGENDARY_DROP_IDS.length)];
        dropBadge = isShinyDrop ? '✨🟡 *LENDÁRIO SHINY*' : '🟡 *LENDÁRIO*';
      } else {
        droppedPokemonId = EPIC_DROP_IDS[Math.floor(Math.random() * EPIC_DROP_IDS.length)];
        dropBadge = isShinyDrop ? '✨🟣 *ÉPICO SHINY*' : '🟣 *ÉPICO GARANTIDO*';
      }

      if (droppedPokemonId) {
        try {
          const pokeMeta = await getPokemon(droppedPokemonId);
          const rarity = getPokemonRarity(droppedPokemonId);
          await createPokemon(participant.userId, groupId, droppedPokemonId, {
            level: 70,
            rarity: rarity,
            isShiny: isShinyDrop,
            caughtIn: 'masterball'
          });
          const pName = pokeMeta ? formatPokemonName(pokeMeta.name) : 'Pokémon';
          rewardMessages.push(`🎁 @${participant.userId.split('@')[0]} conquistou o drop ${dropBadge}: *${pName}*!`);
        } catch (e) { console.error('Erro no drop da Mega Raid:', e); }
      }
    } else {
      const bossRarity = getPokemonRarity(raid.boss_species_id);
      const isMythicalBoss = bossRarity === 'mitico';

      const baseBossChance = isMythicalBoss ? 0.015 : 0.03;
      const damageBonus = isMythicalBoss ? damagePercent * 0.015 : damagePercent * 0.03;
      const bossCatchChance = baseBossChance + damageBonus;

      let gotBoss = false;
      if (Math.random() < bossCatchChance) {
        try {
          await createPokemon(participant.userId, groupId, raid.boss_species_id, {
            level: raid.boss_level,
            rarity: bossRarity,
            caughtIn: 'masterball'
          });
          const badge = isMythicalBoss ? '✨ *MÍTICO*' : '🟡 *LENDÁRIO*';
          rewardMessages.push(`🎉 @${participant.userId.split('@')[0]} conquistou o drop ${badge}: *${formatPokemonName(raid.boss_species_name)}*!`);
          gotBoss = true;
        } catch (e) { /* ignore */ }
      }

      if (!gotBoss) {
        if (Math.random() < 0.015) {
          try {
            const randomRaidBoss = RAID_BOSSES[Math.floor(Math.random() * RAID_BOSSES.length)];
            const extraData = await getPokemon(randomRaidBoss.id);
            if (extraData) {
              const extraRarity = getPokemonRarity(randomRaidBoss.id);
              await createPokemon(participant.userId, groupId, randomRaidBoss.id, {
                level: Math.max(50, raid.boss_level - 10),
                rarity: extraRarity,
                caughtIn: 'masterball'
              });
              const badge = extraRarity === 'mitico' ? '✨ *MÍTICO*' : '🟡 *LENDÁRIO*';
              rewardMessages.push(`✨ *DROP RARO DE RAID!* @${participant.userId.split('@')[0]} ganhou um *${formatPokemonName(extraData.name)}* (${badge})!`);
            }
          } catch (e) { /* ignore */ }
        }
      }
    }
  }

  if (isMega && mvpUserId) {
    const levelOverBase = Math.max(0, Number(raid.boss_level || MEGA_RAID_BASE_LEVEL) - MEGA_RAID_BASE_LEVEL);
    const mvpCoinBonus = MEGA_MVP_BASE_COINS + (levelOverBase * MEGA_MVP_COINS_PER_LEVEL);
    const mvpExpBonus = MEGA_MVP_BASE_TRAINER_EXP + (levelOverBase * MEGA_MVP_EXP_PER_LEVEL);
    addCoins(mvpUserId, groupId, mvpCoinBonus);
    addTrainerExp(mvpUserId, groupId, mvpExpBonus);
    addMasterBallToTrainer(mvpUserId);
    rewardMessages.unshift(`🥇 *BÔNUS MVP* @${mvpUserId.split('@')[0]}: +${mvpCoinBonus.toLocaleString()} PokéCoins, +${mvpExpBonus.toLocaleString()} XP e 1x *Master Ball* garantida!`);
  }

  addLog(LOG_TYPES.RAID, { bossId: raid.boss_species_id, participants: participants.length }, groupId);

  let victoryMsg = `🏆 *${isMega ? 'MEGARAID' : 'RAID'} CONCLUÍDA!* 🏆\n\n`;
  victoryMsg += `✅ *${formatPokemonName(raid.boss_species_name)}* foi derrotado!\n\n`;
  victoryMsg += `🥇 MVP: @${topDamager.userId.split('@')[0]} (${topDamager.damage} dano)\n\n`;
  victoryMsg += `💰 Recompensas distribuídas${isMega ? ' (2X BÔNUS DE MEGARAID)' : ''}!\n`;
  if (rewardMessages.length > 0) victoryMsg += '\n' + rewardMessages.join('\n');

  return { success: true, raidEnded: true, victory: true, message: victoryMsg };
}

function getRaidInfo(raidId, groupId) {
  const db = getDB();
  cleanExpiredRaids(groupId);
  const raid = db.prepare('SELECT * FROM raids WHERE id = ? AND group_id = ?').get(raidId, groupId);
  if (!raid) return null;
  return {
    ...raid,
    participants: JSON.parse(raid.participants || '[]'),
    damageLog: JSON.parse(raid.damage_log || '[]')
  };
}

function getActiveRaids(groupId) {
  const db = getDB();
  cleanExpiredRaids(groupId);
  return db.prepare("SELECT * FROM raids WHERE group_id = ? AND status IN ('waiting', 'active') AND expires_at > ? ORDER BY started_at DESC")
    .all(groupId, Date.now())
    .map(r => ({ ...r, participants: JSON.parse(r.participants || '[]') }));
}

function buildRaidStartMessage(boss, tier, tierConfig, maxHp, raidId) {
  const stars = '⭐'.repeat(tier);
  return `🚨 *_\`NOVA RAID DISPONÍVEL!\`_* 🚨

${stars} *TIER ${tier}* ${stars}
👾 Boss: *${formatPokemonName(boss.name)}* (Nv.${boss.level})
❤️ HP: *${maxHp.toLocaleString()}*
👥 Jogadores: ${tierConfig.minPlayers}-${tierConfig.maxPlayers}
💰 Recompensa: *${tierConfig.rewardCoins} PokéCoins* + *${tierConfig.rewardExp} XP*

🆔 ID da Raid: *${raidId}*

💡 Use *!joinraid ${raidId}* para participar!
💡 Use *!raidataque ${raidId}* para atacar!
⏱️ Expira em 30 minutos!`;
}

export function buildMegaRaidStartMessage(boss, tierConfig, maxHp, raidId) {
  return `🚨 *_\`A LIGA POKÉMON PEDE AJUDA URGENTE!\`_* 🚨

⚡ *_\`UMA MEGARAID APARECEU NO GRUPO!\`_* ⚡

👾 Mega Boss: *${formatPokemonName(boss.name)}* (Nv.${boss.level})
❤️ HP: *${maxHp.toLocaleString()}*
👥 Jogadores Exigidos: *${tierConfig.minPlayers} até ${tierConfig.maxPlayers} Jogadores*

📈 Escala: *+${MEGA_RAID_HP_PER_LEVEL.toLocaleString()} HP* por nível acima do Nv.${MEGA_RAID_BASE_LEVEL}.
🥇 MVP: PokéCoins e XP extras escaláveis + *1x Master Ball garantida*.

⚠️ *ESTA MEGARAID NÃO QUEIMA O SEU TR!*
⏳ *JOGADORES EM TEMPO DE RECARGA (TR) PODEM PARTICIPAR!*

🆔 ID da Raid: *${raidId}*

💡 Use *!joinraid ${raidId}* para participar!
💡 Use *!raidataque ${raidId}* para atacar!
⏱️ Expira em 30 minutos!`;
}

/**
 * Encerra raids abertas do grupo (todas, ou só a informada) sem entregar recompensa.
 * Usa o status 'expired', o mesmo das raids vencidas pelo tempo.
 */
function cancelRaids(groupId, raidId = null) {
  const db = getDB();
  const sql = "UPDATE raids SET status = 'expired' WHERE group_id = ? AND status IN ('waiting', 'active')" + (raidId ? ' AND id = ?' : '');
  return db.prepare(sql).run(...(raidId ? [groupId, raidId] : [groupId])).changes;
}

/**
 * Anuncia a Mega Raid no grupo: primeiro a mensagem da raid (imagem + texto) e,
 * logo em seguida, uma segunda mensagem marcando cada participante. Assim o
 * anúncio fica limpo mesmo em grupos grandes. Devolve false se nada foi enviado
 * para o chamador usar a mensagem comum.
 */
async function announceMegaRaid(sock, groupId, result) {
  let ids = [];
  try {
    const meta = await sock.groupMetadata?.(groupId);
    ids = [...new Set((meta?.participants || []).map(p => p.id).filter(Boolean))];
  } catch (error) {
    console.error('[Mega Raid] Não foi possível listar os participantes:', error.message);
  }
  let sent = false;
  try {
    await sock.sendMessage(groupId, {
      image: { url: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${result.boss.id}.png` },
      caption: result.message,
      mentions: ids
    });
    sent = true;
  } catch (error) {
    console.error('[Mega Raid] Erro ao enviar notificação de Mega Raid:', error.message);
    try {
      await sock.sendMessage(groupId, { text: result.message, mentions: ids });
      sent = true;
    } catch {
      return false;
    }
  }
  if (ids.length) {
    const tags = ids.map(id => '@' + id.split('@')[0].split(':')[0]).join(' ');
    try {
      await sock.sendMessage(groupId, { text: `📢 ${tags}`, mentions: ids });
    } catch (error) {
      console.error('[Mega Raid] Erro ao enviar a marcação dos participantes:', error.message);
    }
  }
  return sent;
}

export {
  announceMegaRaid, cancelRaids,
  RAID_BOSSES, RAID_TIER_CONFIG, createRaid, joinRaid, attackRaidBoss,
  handleRaidVictory, getRaidInfo, getActiveRaids, buildRaidStartMessage, cleanExpiredRaids
};

