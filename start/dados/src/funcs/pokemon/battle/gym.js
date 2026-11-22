/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║          POKÉMON MMORPG - SISTEMA DE GINÁSIOS                  ║
 * ║  Ginásios, Elite Four e Champion com IA                        ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

import { getDB } from '../core/database.js';
import { getLeadPokemon, getOrCreateTrainer, addCoins, addTrainerExp, updateTrainer, parsePokemon, addPokemonExp } from '../core/trainer.js';
import { getPokemon, calculateStats, generateIVs, generateEVs, getRandomNature, formatPokemonName } from '../core/pokeapi.js';
import { calculateDamage, getTypeEffectiveness, checkCrit } from './battle.js';
import { addLog, LOG_TYPES } from '../core/logger.js';
import { checkAchievements, updateQuestProgress } from '../economy/achievements.js';
import { startNpcTeamBattle, buildNpcTeamFromSpecs, claimVictoryReward, getActiveNpcTeamBattle, getUnsettledNpcTeamBattles, applyFinalSnapshotToDatabase } from './npcBattle.js';
import { getGymArenaThemeId, getEliteArenaThemeId, getChampionArenaThemeId } from '../canvas/arenaThemes.js';

// Cooldown curto e localizado (apenas no líder perdido) ao perder um Ginásio.
// Substitui a regra antiga (7 dias + zerar TODAS as insígnias/progresso), que
// era desproporcional ao erro de um único combate. Ver docs/COMBATE_GINASIO_2_0.md
// (seção "Balanceamento") para a justificativa completa desta mudança.
const GYM_RETRY_COOLDOWN_MS = 2 * 60 * 60 * 1000; // 2 horas

// Limite de Pokémon do jogador por etapa (Combate 2.0): mantém ao menos 1
// reserva nos ginásios sem dar ao jogador 2-3x o pool de HP do líder, e deixa
// a Liga em 6 (contra 5-6 do NPC). Ver docs/COMBATE_GINASIO_2_0.md, seção 3.
const GYM_PLAYER_TEAM_LIMIT_EARLY = 3; // ginásios 1-3 (líder com 2 Pokémon)
const GYM_PLAYER_TEAM_LIMIT_LATE = 4;  // ginásios 4-8 (líder com 3-4 Pokémon)
const LEAGUE_PLAYER_TEAM_LIMIT = 6;    // Elite Four e Campeão

function getGymPlayerTeamLimit(difficulty) {
  return Number(difficulty) <= 3 ? GYM_PLAYER_TEAM_LIMIT_EARLY : GYM_PLAYER_TEAM_LIMIT_LATE;
}

// Multiplicador de dificuldade aplicado SOMENTE ao HP máximo/inicial dos Pokémon
// NPC (ataque, defesa, velocidade, nível, precisão e golpes não mudam).
// Ginásios 1-3: 1.15 | 4-6: 1.20 | 7: 1.25 | 8 (Giovanni): 1.50 | Elite Four (incl. Lance): 1.80 | Campeão: 2.00.
const NPC_HP_MULTIPLIER_ELITE = 1.80;
const NPC_HP_MULTIPLIER_CHAMPION = 2.00;

// Nível dos Pokémon NPC por ginásio (sobrescreve o nível gravado em `gyms.leader_pokemon`,
// que só é semeado em bancos novos). Ginásio 8 (Giovanni): todos no Nv. 90.
// Elite Four: nível por treinador direto em ELITE_FOUR (Lorelei 90, Bruno 92, Agatha 94, Lance 96).
const GYM_NPC_LEVEL_OVERRIDES = Object.freeze({ 8: 90 });

function getGymNpcSpecs(gym) {
  const level = GYM_NPC_LEVEL_OVERRIDES[gym.difficulty];
  const specs = JSON.parse(gym.leader_pokemon);
  return level ? specs.map(spec => ({ ...spec, level })) : specs;
}

function getNpcHpMultiplier(kind, difficulty = 1) {
  if (kind === 'champion') return NPC_HP_MULTIPLIER_CHAMPION;
  if (kind === 'elite') return NPC_HP_MULTIPLIER_ELITE;
  const d = Number(difficulty) || 1;
  if (d <= 3) return 1.15;
  if (d <= 6) return 1.20;
  if (d === 7) return 1.25;
  return 1.50;
}

// Elite Four (membros comuns): Pokémon líder >= 70 para iniciar; qualquer Pokémon
// do jogador acima de 90 luta como nível 90 (só no snapshot de combate). O Campeão
// fica fora desta regra por enquanto.
const ELITE_MIN_LEAD_LEVEL = 70;
const ELITE_MIN_TRAINER_LEVEL = 11; // = mínimo do treinador no Ginásio 8 (GYM_MIN_TRAINER_LEVELS)
const ELITE_PLAYER_LEVEL_CAP = 90;

// Nível mínimo do TREINADOR por ginásio (índice = difficulty - 1), compatível
// com a progressão natural pelo XP dos ginásios anteriores. O Pokémon líder
// continua exigindo o nível do líder NPC (GYM_LEADER_MIN_LEVELS). Ver docs/COMBATE_GINASIO_2_0.md, seção 3.2.
const GYM_MIN_TRAINER_LEVELS = Object.freeze([1, 3, 4, 5, 6, 8, 9, 11]);

// Nível mínimo do Pokémon LÍDER do jogador por ginásio (índice = difficulty - 1):
// regra confirmada — o líder do jogador deve ter nível >= ao do Pokémon do líder
// NPC daquele ginásio. Os valores dos ginásios 1-7 são o nível do PRIMEIRO Pokémon
// da equipe de cada líder em `gyms.leader_pokemon` (12, 18, 21, 29, 37, 38, 42;
// teste de coerência garante que não divergem da seed). Ginásio 8 usa o override do
// Giovanni (todos Nv.90) — fonte única com a equipe NPC, sem divergência.
const GYM_LEADER_MIN_LEVELS = Object.freeze([12, 18, 21, 29, 37, 38, 42, GYM_NPC_LEVEL_OVERRIDES[8]]);

function getGymRequirements(difficulty) {
  const d = Math.max(1, Math.min(GYM_MIN_TRAINER_LEVELS.length, Math.floor(Number(difficulty)) || 1));
  return { trainerLevel: GYM_MIN_TRAINER_LEVELS[d - 1], pokemonLevel: GYM_LEADER_MIN_LEVELS[d - 1] };
}

// Elite Four e Campeão
const ELITE_FOUR = [
  {
    name: 'Lorelei', type: 'ice',
    pokemon: [
      { id: 91, name: 'cloyster', level: 90 },
      { id: 80, name: 'slowbro', level: 90 },
      { id: 124, name: 'jynx', level: 90 },
      { id: 473, name: 'mamoswine', level: 90 },
      { id: 131, name: 'lapras', level: 90 }
    ]
  },
  {
    name: 'Bruno', type: 'fighting',
    pokemon: [
      { id: 208, name: 'steelix', level: 92 },
      { id: 107, name: 'hitmonchan', level: 92 },
      { id: 106, name: 'hitmonlee', level: 92 },
      { id: 62, name: 'poliwrath', level: 92 },
      { id: 68, name: 'machamp', level: 92 }
    ]
  },
  {
    name: 'Agatha', type: 'ghost',
    pokemon: [
      { id: 169, name: 'crobat', level: 94 },
      { id: 24, name: 'arbok', level: 94 },
      { id: 94, name: 'gengar', level: 94 },
      { id: 94, name: 'gengar', level: 94 },
      { id: 94, name: 'gengar', level: 94 }
    ]
  },
  {
    name: 'Lance', type: 'dragon',
    pokemon: [
      { id: 130, name: 'gyarados', level: 96 },
      { id: 142, name: 'aerodactyl', level: 96 },
      { id: 230, name: 'kingdra', level: 96 },
      { id: 6, name: 'charizard', level: 96 },
      { id: 149, name: 'dragonite', level: 96 },
      { id: 149, name: 'dragonite', level: 96 }
    ]
  }
];

// Campeão (Blue): o último desafio da Liga, todos os Pokémon no Nv.100 (o máximo) e o time
// mais forte da Liga, ás por último e sem teto de nível para o jogador.
const CHAMPION = {
  name: 'Blue', title: 'Campeão',
  pokemon: [
    { id: 65, name: 'alakazam', level: 100 },
    { id: 248, name: 'tyranitar', level: 100 },
    { id: 376, name: 'metagross', level: 100 },
    { id: 445, name: 'garchomp', level: 100 },
    { id: 149, name: 'dragonite', level: 100 },
    { id: 6, name: 'charizard', level: 100 }
  ]
};

/**
 * Obtém todos os ginásios
 */
function getAllGyms() {
  const db = getDB();
  return db.prepare('SELECT * FROM gyms ORDER BY difficulty ASC').all();
}

/**
 * Obtém o próximo ginásio disponível para o treinador
 */
function getNextGym(trainer) {
  const db = getDB();
  const gymProgress = trainer.gym_progress || 0;
  return db.prepare('SELECT * FROM gyms WHERE difficulty = ? ORDER BY difficulty ASC').get(gymProgress + 1);
}

/**
 * Regras de entrada de ginásio COMPARTILHADAS entre o fluxo atual
 * (startGymChallenge) e o legado (challengeGym), para que os requisitos nunca
 * divirjam. Retornam o resultado de bloqueio ({ success: false, message }) ou
 * null quando liberado. O bypass do dono é decidido por quem chama (isOwner).
 */
function getGymOrderBlock(trainer, gym) {
  const badges = trainer.badges || [];
  const progress = trainer.gym_progress || 0;
  if (badges.includes(gym.badge_name) || gym.difficulty <= progress) {
    return { success: false, message: `🏅 Você já conquistou o *${gym.badge_name}*!` };
  }
  if (gym.difficulty !== progress + 1) {
    const next = getNextGym(trainer);
    return { success: false, message: `🔒 *GINÁSIO BLOQUEADO!*\n\nOs ginásios devem ser enfrentados em ordem.${next ? `\n👉 Seu próximo desafio é *${next.name}* (Líder ${next.leader_name}).` : ''}` };
  }
  return null;
}

function getGymLevelBlock(trainer, gym, leadPokemon) {
  if (!leadPokemon) return { success: false, message: '❌ Você não tem Pokémon no time!' };
  const req = getGymRequirements(gym.difficulty);
  const trainerLevel = Number(trainer.level) || 1;
  if (trainerLevel < req.trainerLevel || leadPokemon.level < req.pokemonLevel) {
    const mark = ok => (ok ? '✅' : '❌');
    return {
      success: false,
      message: `🔒 *REQUISITOS NÃO ATENDIDOS!*\n\n🏟️ ${gym.name} (Líder ${gym.leader_name})\n\n${mark(trainerLevel >= req.trainerLevel)} Treinador: Nv. *${trainerLevel}* (mínimo *${req.trainerLevel}*)\n${mark(leadPokemon.level >= req.pokemonLevel)} Pokémon líder: Nv. *${leadPokemon.level}* (mínimo *${req.pokemonLevel}*)`
    };
  }
  return null;
}

/**
 * Simula uma batalha contra um Líder de Ginásio (IA)
 *
 * LEGADO (resolução automática, ainda exportada em pokemon/index.js e importada
 * pelo handler, mas sem uso no fluxo padrão): valida ordem e níveis com as MESMAS
 * regras do fluxo atual (getGymOrderBlock/getGymLevelBlock). `isOwner` (default
 * false, explícito) ignora cooldown de 7 dias, ordem, insígnia e níveis mínimos.
 */
async function challengeGym(userId, groupId, gymId = null, { isOwner = false } = {}) {
  const db = getDB();
  const trainer = getOrCreateTrainer(userId, groupId);

  // Verificar Cooldown de 7 Dias ao ser derrotado em um Ginásio Comum
  const now = Date.now();
  const lastGymLoss = trainer.last_gym_loss || 0;
  const gymCooldownMs = 7 * 24 * 60 * 60 * 1000; // 7 dias

  if (!isOwner && lastGymLoss > 0 && (now - lastGymLoss < gymCooldownMs)) {
    const remaining = gymCooldownMs - (now - lastGymLoss);
    const days = Math.floor(remaining / (24 * 60 * 60 * 1000));
    const hours = Math.floor((remaining % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
    const minutes = Math.floor((remaining % (60 * 60 * 1000)) / (60 * 1000));

    return {
      success: false,
      message: `⏳ *COOLDOWN DOS GINÁSIOS!*\n\n❌ Você foi derrotado recentemente em um Ginásio.\n⏱️ É necessário aguardar *7 dias* após uma derrota para desafiar os Ginásios novamente.\n\n⏳ *Tempo restante:* ${days} dia(s), ${hours} hora(s) e ${minutes} min`
    };
  }

  // Determinar qual ginásio desafiar
  let gym;
  if (gymId) {
    gym = db.prepare('SELECT * FROM gyms WHERE id = ?').get(gymId);
  } else {
    gym = getNextGym(trainer);
  }

  if (!gym) {
    // Todos os ginásios completados - Elite Four!
    if (trainer.gym_progress >= 8) {
      return challengeEliteFour(userId, groupId, trainer);
    }
    return { success: false, message: '❌ Ginásio não encontrado!' };
  }

  const badges = trainer.badges || [];
  const leadPokemon = getLeadPokemon(userId, groupId);

  if (!isOwner) {
    // Ordem/insígnia + níveis (treinador e Pokémon líder): regras compartilhadas.
    const orderBlock = getGymOrderBlock(trainer, gym);
    if (orderBlock) return orderBlock;
    const levelBlock = getGymLevelBlock(trainer, gym, leadPokemon);
    if (levelBlock) return levelBlock;
  } else if (!leadPokemon) {
    return { success: false, message: '❌ Você não tem Pokémon no time!' };
  }

  // Simular batalha
  const gymPokemon = JSON.parse(gym.leader_pokemon);
  const result = await simulateGymBattle(leadPokemon, gymPokemon, gym.difficulty);

  if (result.won) {
    // Conceder badge
    const newBadges = badges.includes(gym.badge_name) ? badges : [...badges, gym.badge_name];
    const newGymProgress = Math.max(trainer.gym_progress || 0, gym.difficulty);

    db.prepare('UPDATE trainers SET badges = ?, gym_progress = ?, updated_at = ? WHERE id = ?')
      .run(JSON.stringify(newBadges), newGymProgress, Date.now(), userId);

    addCoins(userId, groupId, gym.reward_coins);
    addTrainerExp(userId, groupId, gym.reward_exp);
    let pokeExpInfo = null;
    if (leadPokemon && leadPokemon.id) {
      pokeExpInfo = await addPokemonExp(leadPokemon.id, gym.reward_exp);
    }

    addLog(LOG_TYPES.BATTLE, { type: 'gym', gymId: gym.id, won: true }, groupId, userId);

    return {
      success: true, won: true,
      message: buildGymVictoryMessage(gym, result, leadPokemon, pokeExpInfo)
    };
  } else {
    addLog(LOG_TYPES.BATTLE, { type: 'gym', gymId: gym.id, won: false }, groupId, userId);

    // Resetar progresso dos ginásios para 0, limpar insígnias e definir o cooldown de 7 dias
    db.prepare('UPDATE trainers SET gym_progress = 0, badges = ?, last_gym_loss = ?, updated_at = ? WHERE id = ?')
      .run(JSON.stringify([]), now, now, userId);

    return {
      success: true, won: false,
      message: buildGymDefeatMessage(gym, result, leadPokemon)
    };
  }
}

/**
 * Simula uma batalha de ginásio (cálculo automático)
 */
async function simulateGymBattle(playerPokemon, gymPokemonList, difficulty) {
  let playerHp = playerPokemon.current_hp;
  const battleLog = [];
  let won = false;

  for (const gymPoke of gymPokemonList) {
    const pokeData = await getPokemon(gymPoke.id);
    if (!pokeData) continue;

    const bsNorm = {};
    for (const stat of pokeData.stats) {
      const key = stat.stat.name.replace('-', '_');
      bsNorm[key === 'special_attack' ? 'special_attack' : key === 'special_defense' ? 'special_defense' : key] = stat.base_stat;
    }

    const gymStats = calculateStats(
      { hp: bsNorm.hp || 45, attack: bsNorm.attack || 45, defense: bsNorm.defense || 45, special_attack: bsNorm['special-attack'] || bsNorm.special_attack || 45, special_defense: bsNorm['special-defense'] || bsNorm.special_defense || 45, speed: bsNorm.speed || 45 },
      { hp: 20, atk: 20, def: 20, spa: 20, spd: 20, spe: 20 },
      { hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0 },
      gymPoke.level, 'serious'
    );

    let gymHp = gymStats.hp;

    // Simular turnos
    let turns = 0;
    while (playerHp > 0 && gymHp > 0 && turns < 50) {
      turns++;

      // Ataque do jogador
      const playerDamage = Math.max(1, Math.floor(
        playerPokemon.stat_atk * (playerPokemon.level / gymPoke.level) * (Math.random() * 0.3 + 0.7) * (1 / difficulty * 2)
      ));
      gymHp -= playerDamage;

      if (gymHp <= 0) {
        battleLog.push(`✅ *${formatPokemonName(gymPoke.name)}* foi derrotado!`);
        break;
      }

      // Ataque do ginásio
      const gymDamage = Math.max(1, Math.floor(
        gymStats.atk * (gymPoke.level / playerPokemon.level) * (Math.random() * 0.3 + 0.7) * difficulty * 0.5
      ));
      playerHp -= gymDamage;

      if (playerHp <= 0) {
        battleLog.push(`❌ *${playerPokemon.species_name}* foi derrotado!`);
        break;
      }
    }

    if (playerHp <= 0) break;
  }

  won = playerHp > 0;
  return { won, battleLog, remainingHp: Math.max(0, playerHp) };
}

/**
 * Desafia a Elite Four
 */
async function challengeEliteFour(userId, groupId, trainer) {
  const eliteProgress = trainer.elite_progress || 0;

  if (trainer.is_champion) {
    return { success: false, message: '🏆 Você já é o Campeão Pokémon!' };
  }

  // Verificar Cooldown de 15 Dias ao ser derrotado na Elite Four
  const now = Date.now();
  const lastLoss = trainer.last_elite_loss || 0;
  const cooldownMs = 15 * 24 * 60 * 60 * 1000; // 15 dias

  if (lastLoss > 0 && (now - lastLoss < cooldownMs)) {
    const remaining = cooldownMs - (now - lastLoss);
    const days = Math.floor(remaining / (24 * 60 * 60 * 1000));
    const hours = Math.floor((remaining % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
    const minutes = Math.floor((remaining % (60 * 60 * 1000)) / (60 * 1000));

    return {
      success: false,
      message: `⏳ *COOLDOWN DA ELITE FOUR!*\n\n❌ Você foi derrotado recentemente na Liga Pokémon.\n⏱️ É necessário aguardar *15 dias* após uma derrota para tentar novamente.\n\n⏳ *Tempo restante:* ${days} dia(s), ${hours} hora(s) e ${minutes} min`
    };
  }

  const leadPokemon = getLeadPokemon(userId, groupId);
  if (!leadPokemon) return { success: false, message: '❌ Você não tem Pokémon no time!' };

  if (eliteProgress < 4) {
    const elite = ELITE_FOUR[eliteProgress];
    const result = await simulateGymBattle(leadPokemon, elite.pokemon, 4 + eliteProgress);

    if (result.won) {
      const db = getDB();
      db.prepare('UPDATE trainers SET elite_progress = ?, updated_at = ? WHERE id = ?')
        .run(eliteProgress + 1, Date.now(), userId);

      addCoins(userId, groupId, 5000);
      addTrainerExp(userId, groupId, 3000);
      let pokeExpMsg = '';
      if (leadPokemon && leadPokemon.id) {
        const expRes = await addPokemonExp(leadPokemon.id, 3000);
        if (expRes) {
          const pName = formatPokemonName(leadPokemon.species_name);
          if (expRes.leveledUp) {
            pokeExpMsg = `\n⭐ *${pName}* ganhou +${expRes.expGained} XP e 🆙 SUBIU PARA O NÍVEL ${expRes.newLevel}! (${expRes.isMaxLevel ? 'MAX' : `Faltam ${expRes.remainingExp} XP p/ Nv.${expRes.newLevel + 1}`})`;
          } else {
            pokeExpMsg = `\n⭐ *${pName}* ganhou +${expRes.expGained} XP! (${expRes.isMaxLevel ? 'MAX' : `Faltam ${expRes.remainingExp} XP p/ Nv.${expRes.newLevel + 1}`})`;
          }
        }
      }

      if (eliteProgress + 1 >= 4) {
        return {
          success: true, won: true,
          message: `🌟 Você derrotou *${elite.name}* da Elite Four!${pokeExpMsg}\n\n⚔️ *AGORA ENFRENTE O CAMPEÃO!*\nUse *!ginasio* novamente!`
        };
      }
      return {
        success: true, won: true,
        message: `🌟 Você derrotou *${elite.name}*! (${eliteProgress + 1}/4)\n\n💰 +5000 PokéCoins | +3000 XP (Treinador)${pokeExpMsg}`
      };
    } else {
      const db = getDB();
      db.prepare('UPDATE trainers SET elite_progress = 0, last_elite_loss = ?, updated_at = ? WHERE id = ?')
        .run(now, now, userId);
      return {
        success: true, won: false,
        message: `❌ Você foi derrotado por *${elite.name}*!\n\n💥 Seu progresso na Elite Four foi resetado e você precisará aguardar *15 dias* para desafiar a Liga Pokémon novamente.`
      };
    }
  } else {
    // Desafiar o Campeão
    const result = await simulateGymBattle(leadPokemon, CHAMPION.pokemon, 6);

    if (result.won) {
      const db = getDB();
      db.prepare('UPDATE trainers SET is_champion = 1, elite_progress = 4, updated_at = ? WHERE id = ?')
        .run(Date.now(), userId);

      addCoins(userId, groupId, 20000);
      addTrainerExp(userId, groupId, 10000);
      let pokeExpMsg = '';
      if (leadPokemon && leadPokemon.id) {
        const expRes = await addPokemonExp(leadPokemon.id, 10000);
        if (expRes) {
          const pName = formatPokemonName(leadPokemon.species_name);
          if (expRes.leveledUp) {
            pokeExpMsg = `\n⭐ *${pName}* ganhou +${expRes.expGained} XP e 🆙 SUBIU PARA O NÍVEL ${expRes.newLevel}! (${expRes.isMaxLevel ? 'MAX' : `Faltam ${expRes.remainingExp} XP p/ Nv.${expRes.newLevel + 1}`})`;
          } else {
            pokeExpMsg = `\n⭐ *${pName}* ganhou +${expRes.expGained} XP! (${expRes.isMaxLevel ? 'MAX' : `Faltam ${expRes.remainingExp} XP p/ Nv.${expRes.newLevel + 1}`})`;
          }
        }
      }

      return {
        success: true, won: true, isChampion: true,
        message: `🏆 *PARABÉNS! VOCÊ É O NOVO CAMPEÃO POKÉMON!* 🏆\n\n👑 Você derrotou *${CHAMPION.name}* e se tornou o Campeão!\n\n💰 +20.000 PokéCoins | +10.000 XP (Treinador)${pokeExpMsg}`
      };
    } else {
      const db = getDB();
      db.prepare('UPDATE trainers SET elite_progress = 0, last_elite_loss = ?, updated_at = ? WHERE id = ?')
        .run(now, now, userId);
      return {
        success: true, won: false,
        message: `❌ Você foi derrotado pelo Campeão *${CHAMPION.name}*!\n\n💥 Seu progresso na Elite Four foi resetado e você precisará aguardar *15 dias* para desafiar a Liga Pokémon novamente.`
      };
    }
  }
}

function buildGymVictoryMessage(gym, result, pokemon, pokeExpInfo = null) {
  let xpDetails = `⭐ +${gym.reward_exp} XP para o Treinador`;
  if (pokeExpInfo) {
    const pName = formatPokemonName(pokemon.species_name);
    if (pokeExpInfo.leveledUp) {
      xpDetails += `\n🆙 *${pName}* ganhou +${pokeExpInfo.expGained} XP e SUBIU PARA O NÍVEL ${pokeExpInfo.newLevel}! (${pokeExpInfo.isMaxLevel ? 'Nível Máximo!' : `Faltam ${pokeExpInfo.remainingExp} XP p/ Nv.${pokeExpInfo.newLevel + 1}`})`;
    } else {
      xpDetails += `\n⭐ *${pName}* ganhou +${pokeExpInfo.expGained} XP! (${pokeExpInfo.isMaxLevel ? 'Nível Máximo!' : `Faltam ${pokeExpInfo.remainingExp} XP p/ Nv.${pokeExpInfo.newLevel + 1}`})`;
    }
  }

  return `🏅 *GINÁSIO CONQUISTADO!* 🏅

🏟️ *${gym.name}*
👤 Líder: *${gym.leader_name}*
🏅 Badge: *${gym.badge_name}*

✅ Você venceu com *${formatPokemonName(pokemon.species_name)}*!
❤️ HP restante: ${result.remainingHp}

💰 +${gym.reward_coins} PokéCoins
${xpDetails}

${result.battleLog.join('\n')}`;
}

function buildGymDefeatMessage(gym, result, pokemon) {
  return `❌ *DERROTA NO GINÁSIO!*

🏟️ *${gym.name}*
👤 Líder: *${gym.leader_name}*

Seu *${formatPokemonName(pokemon.species_name)}* foi derrotado por *${gym.leader_name}*!

💥 *Seu progresso nos Ginásios foi resetado para o 1º Ginásio* e suas insígnias foram zeradas.
⏱️ Você precisará aguardar *7 dias* para desafiar os Ginásios novamente.

${result.battleLog.join('\n')}`;
}

// ═══════════════════════════════════════════════════════════════════
// COMBATE 2.0 — BATALHA INTERATIVA DE EQUIPE (Ginásio / Elite Four / Campeão)
//
// As funções acima (challengeGym, simulateGymBattle, challengeEliteFour) são
// mantidas por compatibilidade, mas NÃO são mais usadas pelo fluxo padrão do
// bot (handler.js). O fluxo padrão agora é interativo, com equipe completa,
// PP/tipo/STAB reais e sem os multiplicadores artificiais de dificuldade —
// ver docs/COMBATE_GINASIO_2_0.md.
// ═══════════════════════════════════════════════════════════════════

/**
 * Conquista + missão diária de uma vitória de Ginásio/Liga. Chamado SOMENTE
 * de dentro do `grantFn` de claimVictoryReward: roda na mesma transação da
 * recompensa, então retry/reconexão/recuperação nunca contam a missão duas
 * vezes e uma queda no meio nunca deixa a missão sem contar.
 */
function grantVictoryProgress(userId, groupId) {
  checkAchievements(userId, groupId, 'gym');
  updateQuestProgress(userId, groupId, 'gym_challenge', 1);
}

function getTrainerSettingsSafe(trainer) {
  if (!trainer || !trainer.settings) return {};
  if (typeof trainer.settings === 'object') return trainer.settings;
  try { return JSON.parse(trainer.settings); } catch (e) { return {}; }
}

function getGymCooldownRemainingMs(userId, groupId, gymId) {
  const trainer = getOrCreateTrainer(userId, groupId);
  const settings = getTrainerSettingsSafe(trainer);
  const lastLoss = settings.gym_cooldowns?.[gymId] || 0;
  if (!lastLoss) return 0;
  return Math.max(0, GYM_RETRY_COOLDOWN_MS - (Date.now() - lastLoss));
}

function setGymCooldown(userId, gymId) {
  const db = getDB();
  const row = db.prepare('SELECT settings FROM trainers WHERE id = ?').get(userId);
  let settings = {};
  if (row && row.settings) { try { settings = JSON.parse(row.settings); } catch (e) { settings = {}; } }
  if (!settings.gym_cooldowns) settings.gym_cooldowns = {};
  settings.gym_cooldowns[gymId] = Date.now();
  db.prepare('UPDATE trainers SET settings = ?, updated_at = ? WHERE id = ?').run(JSON.stringify(settings), Date.now(), userId);
}

/** Inicia (ou retoma, se já ativa) a batalha interativa de um Ginásio específico. */
async function startGymChallenge(userId, groupId, gymId = null, { isOwner = false } = {}) {
  const existing = getActiveNpcTeamBattle(userId, groupId);
  if (existing) return { success: false, alreadyActive: true, session: existing, message: '❌ Você já tem uma batalha de Ginásio/Liga em andamento! Use *!atacar*, *!trocar* ou *!fugir*.' };

  const db = getDB();
  const trainer = getOrCreateTrainer(userId, groupId);

  let gym;
  if (gymId) gym = db.prepare('SELECT * FROM gyms WHERE id = ?').get(gymId);
  else gym = getNextGym(trainer);

  if (!gym) {
    if ((trainer.gym_progress || 0) >= 8) return await startEliteFourChallenge(userId, groupId, { isOwner });
    return { success: false, message: '❌ Ginásio não encontrado!' };
  }

  const leadPokemon = getLeadPokemon(userId, groupId);

  // Dono (isOwner explícito, nunca derivado aqui): escolhe/repete qualquer
  // ginásio ignorando ordem, insígnia já obtida, cooldown e níveis mínimos.
  // Ainda precisa de sessão livre (acima) e de time válido (startNpcTeamBattle).
  if (!isOwner) {
    const orderBlock = getGymOrderBlock(trainer, gym);
    if (orderBlock) return orderBlock;

    const remainingCd = getGymCooldownRemainingMs(userId, groupId, gym.id);
    if (remainingCd > 0) {
      const minutes = Math.max(1, Math.ceil(remainingCd / 60000));
      return {
        success: false,
        message: `⏳ *RECARGA DO LÍDER!*\n\nVocê acabou de perder para *${gym.leader_name}*.\n⏱️ Aguarde *${minutes} minuto(s)* para desafiá-lo(a) novamente.\n\n📌 Suas insígnias conquistadas e o progresso nos outros ginásios foram *mantidos*.`
      };
    }

    const levelBlock = getGymLevelBlock(trainer, gym, leadPokemon);
    if (levelBlock) return levelBlock;
  } else if (!leadPokemon) {
    return { success: false, message: '❌ Você não tem Pokémon no time!' };
  }

  const gymPokemonSpecs = getGymNpcSpecs(gym);
  const npcTeam = await buildNpcTeamFromSpecs(gymPokemonSpecs, { hpMultiplier: getNpcHpMultiplier('gym', gym.difficulty) });

  const startResult = await startNpcTeamBattle(userId, groupId, {
    mode: 'gym', contextId: gym.id, arenaTheme: getGymArenaThemeId(gym.difficulty), battleMode: 'gym',
    npcTeam, npcLabel: gym.leader_name, maxPlayerTeam: getGymPlayerTeamLimit(gym.difficulty),
    rewardPayload: { kind: 'gym', gymId: gym.id, badgeName: gym.badge_name, coins: gym.reward_coins, trainerExp: gym.reward_exp }
  });

  if (!startResult.success) return startResult;
  return { success: true, session: startResult.session, gym, playerActive: startResult.playerActive, npcActive: startResult.npcActive, battleTeam: startResult.battleTeam, partySize: startResult.partySize, aliveCount: startResult.aliveCount, teamLimit: startResult.teamLimit };
}

/** Lida com uma batalha de Ginásio já finalizada (vitória/derrota/fuga/expiração). */
function resolveGymBattleOutcome(session) {
  const db = getDB();
  const gym = db.prepare('SELECT * FROM gyms WHERE id = ?').get(session.context_id);
  const userId = session.user_id;
  const groupId = session.group_id;
  if (!gym) return { success: true, won: false, message: '❌ Dados do Ginásio não encontrados (sessão corrompida).' };

  if (session.status === 'victory') {
    // A marcação `reward_granted = 1` e a concessão real da recompensa
    // (badge/progresso/moedas/XP) acontecem dentro da MESMA transação SQLite
    // (ver claimVictoryReward em npcBattle.js) — se o processo cair no meio,
    // nada fica parcialmente aplicado: ou a vitória foi 100% paga, ou segue
    // reivindicável (reward_granted continua 0).
    const trainer = getOrCreateTrainer(userId, groupId);
    const claimed = claimVictoryReward(session.id, () => {
      const badges = trainer.badges || [];
      const newBadges = badges.includes(gym.badge_name) ? badges : [...badges, gym.badge_name];
      const newGymProgress = Math.max(trainer.gym_progress || 0, gym.difficulty);
      db.prepare('UPDATE trainers SET badges = ?, gym_progress = ?, updated_at = ? WHERE id = ?')
        .run(JSON.stringify(newBadges), newGymProgress, Date.now(), userId);

      addCoins(userId, groupId, gym.reward_coins);
      addTrainerExp(userId, groupId, gym.reward_exp);
      grantVictoryProgress(userId, groupId);
    });
    if (!claimed) return { success: true, won: true, alreadyClaimed: true, message: '🏅 Esta vitória já havia sido registrada — nenhuma recompensa duplicada foi concedida.' };

    addLog(LOG_TYPES.BATTLE, { type: 'gym', gymId: gym.id, won: true }, groupId, userId);

    return {
      success: true, won: true,
      message: `🏅 *GINÁSIO CONQUISTADO!* 🏅\n\n🏟️ *${gym.name}*\n👤 Líder: *${gym.leader_name}*\n🏅 Badge: *${gym.badge_name}*\n\n💰 +${gym.reward_coins} PokéCoins\n⭐ +${gym.reward_exp} XP (Treinador)`
    };
  }

  if (session.status === 'defeat') {
    setGymCooldown(userId, gym.id);
    addLog(LOG_TYPES.BATTLE, { type: 'gym', gymId: gym.id, won: false }, groupId, userId);
    const minutes = Math.max(1, Math.ceil(GYM_RETRY_COOLDOWN_MS / 60000));
    return {
      success: true, won: false,
      message: `❌ *DERROTA NO GINÁSIO!*\n\n🏟️ *${gym.name}*\n👤 Líder: *${gym.leader_name}*\n\nToda a sua equipe foi derrotada.\n\n📌 Suas insígnias e o progresso nos outros ginásios foram *mantidos* (nada foi zerado).\n⏱️ Aguarde *${minutes} minuto(s)* para desafiar *${gym.leader_name}* novamente.`
    };
  }

  if (session.status === 'fled') {
    return { success: true, won: false, fled: true, message: '🏃 Você desistiu do desafio de Ginásio. Nenhuma recompensa foi concedida; seu progresso anterior foi mantido.' };
  }

  return { success: true, won: false, expired: true, message: '⏳ O desafio de Ginásio expirou por inatividade. Seu progresso anterior foi mantido.' };
}

const ELITE_FOUR_COOLDOWN_MS = 15 * 24 * 60 * 60 * 1000; // 15 dias (inalterado — ver docs)

/** Inicia (ou retoma) a batalha interativa contra o próximo membro da Elite Four. */
async function startEliteFourChallenge(userId, groupId, { isOwner = false } = {}) {
  const existing = getActiveNpcTeamBattle(userId, groupId);
  if (existing) return { success: false, alreadyActive: true, session: existing, message: '❌ Você já tem uma batalha de Ginásio/Liga em andamento! Use *!atacar*, *!trocar* ou *!fugir*.' };

  const trainer = getOrCreateTrainer(userId, groupId);
  // Dono (isOwner explícito): ignora insígnias, progresso, cooldown e is_champion.
  if (!isOwner && trainer.is_champion) return { success: false, message: '🏆 Você já é o Campeão Pokémon!' };
  if (!isOwner && (trainer.badges || []).length < 8) {
    return { success: false, message: '❌ Você precisa conquistar as 8 insígnias de Ginásio antes de desafiar a Elite Four!' };
  }

  const now = Date.now();
  const lastLoss = trainer.last_elite_loss || 0;
  if (!isOwner && lastLoss > 0 && (now - lastLoss) < ELITE_FOUR_COOLDOWN_MS) {
    const remaining = ELITE_FOUR_COOLDOWN_MS - (now - lastLoss);
    const days = Math.floor(remaining / (24 * 60 * 60 * 1000));
    const hours = Math.floor((remaining % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
    return { success: false, message: `⏳ *COOLDOWN DA ELITE FOUR!*\n\n⏱️ Aguarde ainda *${days}d ${hours}h* para tentar novamente.` };
  }

  let eliteProgress = trainer.elite_progress || 0;
  if (eliteProgress >= 4) {
    if (!isOwner) return await startChampionChallenge(userId, groupId, { isOwner });
    eliteProgress = 3; // dono pediu a Elite Four explicitamente: repete o último membro (Lance)
  }

  const leadPokemon = getLeadPokemon(userId, groupId);
  if (!leadPokemon) return { success: false, message: '❌ Você não tem Pokémon no time!' };
  const trainerLevel = Number(trainer.level) || 1;
  if (!isOwner && (trainerLevel < ELITE_MIN_TRAINER_LEVEL || leadPokemon.level < ELITE_MIN_LEAD_LEVEL)) {
    const mark = ok => (ok ? '✅' : '❌');
    return {
      success: false,
      message: `🔒 *REQUISITOS DA ELITE FOUR!*\n\n${mark(trainerLevel >= ELITE_MIN_TRAINER_LEVEL)} Treinador: Nv. *${trainerLevel}* (mínimo *${ELITE_MIN_TRAINER_LEVEL}*)\n${mark(leadPokemon.level >= ELITE_MIN_LEAD_LEVEL)} Pokémon líder: Nv. *${leadPokemon.level}* (mínimo *${ELITE_MIN_LEAD_LEVEL}*)`
    };
  }

  const elite = ELITE_FOUR[eliteProgress];
  const npcTeam = await buildNpcTeamFromSpecs(elite.pokemon, { hpMultiplier: getNpcHpMultiplier('elite') });

  const startResult = await startNpcTeamBattle(userId, groupId, {
    mode: 'elite', contextId: String(eliteProgress), arenaTheme: getEliteArenaThemeId(eliteProgress), battleMode: 'elite',
    npcTeam, npcLabel: elite.name, maxPlayerTeam: LEAGUE_PLAYER_TEAM_LIMIT, maxPlayerLevel: ELITE_PLAYER_LEVEL_CAP,
    rewardPayload: { kind: 'elite', stage: eliteProgress, coins: 5000, trainerExp: 3000 }
  });

  if (!startResult.success) return startResult;
  return { success: true, session: startResult.session, elite, stage: eliteProgress, levelCap: startResult.levelCap, cappedIds: startResult.cappedIds, battleTeam: startResult.battleTeam, partySize: startResult.partySize, aliveCount: startResult.aliveCount, teamLimit: startResult.teamLimit };
}

function resolveEliteBattleOutcome(session) {
  const db = getDB();
  const userId = session.user_id;
  const groupId = session.group_id;
  const stage = Number(session.context_id);
  const elite = ELITE_FOUR[stage];

  if (session.status === 'victory') {
    // Marcação + concessão da recompensa na MESMA transação (ver claimVictoryReward).
    const claimed = claimVictoryReward(session.id, () => {
      db.prepare('UPDATE trainers SET elite_progress = MAX(COALESCE(elite_progress, 0), ?), updated_at = ? WHERE id = ?').run(stage + 1, Date.now(), userId);
      addCoins(userId, groupId, 5000);
      addTrainerExp(userId, groupId, 3000);
      grantVictoryProgress(userId, groupId);
    });
    if (!claimed) return { success: true, won: true, alreadyClaimed: true, message: 'Vitória já registrada — nenhuma recompensa duplicada foi concedida.' };

    addLog(LOG_TYPES.BATTLE, { type: 'elite', stage, won: true }, groupId, userId);

    if (stage + 1 >= 4) {
      return { success: true, won: true, message: `🌟 Você derrotou *${elite.name}* da Elite Four!\n\n⚔️ *AGORA ENFRENTE O CAMPEÃO!*\nUse *!ginasio* novamente!` };
    }
    return { success: true, won: true, message: `🌟 Você derrotou *${elite.name}*! (${stage + 1}/4)\n\n💰 +5000 PokéCoins | +3000 XP (Treinador)` };
  }

  if (session.status === 'defeat') {
    const now = Date.now();
    db.prepare('UPDATE trainers SET elite_progress = 0, last_elite_loss = ?, updated_at = ? WHERE id = ?').run(now, now, userId);
    addLog(LOG_TYPES.BATTLE, { type: 'elite', stage, won: false }, groupId, userId);
    return {
      success: true, won: false,
      message: `❌ Você foi derrotado por *${elite.name}*!\n\n💥 Seu progresso na Elite Four foi resetado (suas 8 insígnias de Ginásio NÃO foram afetadas).\n⏱️ Aguarde *15 dias* para desafiar a Liga Pokémon novamente.`
    };
  }

  if (session.status === 'fled') {
    return { success: true, won: false, fled: true, message: '🏃 Você desistiu do desafio da Elite Four. Como você não perdeu a luta, sua sequência (membro atual) foi mantida.' };
  }

  return { success: true, won: false, expired: true, message: '⏳ O desafio expirou por inatividade. Sua sequência foi mantida.' };
}

/** Inicia (ou retoma) a batalha interativa contra o Campeão. */
async function startChampionChallenge(userId, groupId, { isOwner = false } = {}) {
  const existing = getActiveNpcTeamBattle(userId, groupId);
  if (existing) return { success: false, alreadyActive: true, session: existing, message: '❌ Você já tem uma batalha de Ginásio/Liga em andamento! Use *!atacar*, *!trocar* ou *!fugir*.' };

  const trainer = getOrCreateTrainer(userId, groupId);
  if (!isOwner) {
    if (trainer.is_champion) return { success: false, message: '🏆 Você já é o Campeão Pokémon!' };
    if ((trainer.elite_progress || 0) < 4) {
      return { success: false, message: '🔒 Você precisa derrotar os 4 membros da Elite Four antes de desafiar o Campeão!' };
    }
  }

  const leadPokemon = getLeadPokemon(userId, groupId);
  if (!leadPokemon) return { success: false, message: '❌ Você não tem Pokémon no time!' };

  const npcTeam = await buildNpcTeamFromSpecs(CHAMPION.pokemon, { hpMultiplier: getNpcHpMultiplier('champion') });
  const startResult = await startNpcTeamBattle(userId, groupId, {
    mode: 'champion', contextId: 'champion', arenaTheme: getChampionArenaThemeId(), battleMode: 'champion',
    npcTeam, npcLabel: CHAMPION.name, maxPlayerTeam: LEAGUE_PLAYER_TEAM_LIMIT,
    rewardPayload: { kind: 'champion', coins: 20000, trainerExp: 10000 }
  });

  if (!startResult.success) return startResult;
  return { success: true, session: startResult.session, battleTeam: startResult.battleTeam, partySize: startResult.partySize, aliveCount: startResult.aliveCount, teamLimit: startResult.teamLimit };
}

function resolveChampionBattleOutcome(session) {
  const db = getDB();
  const userId = session.user_id;
  const groupId = session.group_id;

  if (session.status === 'victory') {
    // Marcação + concessão da recompensa na MESMA transação (ver claimVictoryReward).
    const claimed = claimVictoryReward(session.id, () => {
      db.prepare('UPDATE trainers SET is_champion = 1, elite_progress = 4, updated_at = ? WHERE id = ?').run(Date.now(), userId);
      addCoins(userId, groupId, 20000);
      addTrainerExp(userId, groupId, 10000);
      grantVictoryProgress(userId, groupId);
    });
    if (!claimed) return { success: true, won: true, alreadyClaimed: true, message: 'Vitória já registrada — nenhuma recompensa duplicada foi concedida.' };

    addLog(LOG_TYPES.BATTLE, { type: 'champion', won: true }, groupId, userId);

    return { success: true, won: true, isChampion: true, message: `🏆 *PARABÉNS! VOCÊ É O NOVO CAMPEÃO POKÉMON!* 🏆\n\n👑 Você derrotou *${CHAMPION.name}*!\n\n💰 +20.000 PokéCoins | +10.000 XP (Treinador)` };
  }

  if (session.status === 'defeat') {
    const now = Date.now();
    db.prepare('UPDATE trainers SET elite_progress = 0, last_elite_loss = ?, updated_at = ? WHERE id = ?').run(now, now, userId);
    addLog(LOG_TYPES.BATTLE, { type: 'champion', won: false }, groupId, userId);
    return {
      success: true, won: false,
      message: `❌ Você foi derrotado pelo Campeão *${CHAMPION.name}*!\n\n💥 Seu progresso na Elite Four foi resetado.\n⏱️ Aguarde *15 dias* para desafiar a Liga Pokémon novamente.`
    };
  }

  if (session.status === 'fled') {
    return { success: true, won: false, fled: true, message: '🏃 Você desistiu do desafio contra o Campeão. Sua sequência foi mantida.' };
  }

  return { success: true, won: false, expired: true, message: '⏳ O desafio expirou por inatividade. Sua sequência foi mantida.' };
}

/**
 * Ponto único usado pelo handler para resolver QUALQUER batalha de equipe
 * contra NPC já finalizada (vitória/derrota/fuga/expiração), independente do
 * modo. Mantém o handler agnóstico sobre as regras específicas de cada modo.
 */
function resolveNpcTeamBattleOutcome(session) {
  if (session.mode === 'gym') return resolveGymBattleOutcome(session);
  if (session.mode === 'elite') return resolveEliteBattleOutcome(session);
  if (session.mode === 'champion') return resolveChampionBattleOutcome(session);
  return { success: true, won: false, message: '❌ Modo de batalha desconhecido.' };
}

/**
 * Liquida sessões encerradas que ficaram pela metade por queda/erro: aplica o
 * snapshot final (atômico, idempotente) e, se foi vitória, paga a recompensa
 * (idempotente via `reward_granted`). Falha em applyFinalSnapshotToDatabase
 * PROPAGA: a recompensa só é paga depois do snapshot aplicado e continua
 * pendente para o próximo retry. Retorna só as vitórias pagas agora.
 */
function recoverPendingNpcTeamVictories(userId, groupId) {
  const recovered = [];
  for (const session of getUnsettledNpcTeamBattles(userId, groupId)) {
    applyFinalSnapshotToDatabase(session);
    if (session.status !== 'victory') continue;
    const outcome = resolveNpcTeamBattleOutcome(session);
    if (outcome.won && !outcome.alreadyClaimed) recovered.push(outcome);
  }
  return recovered;
}

/**
 * Reset da Liga (ação do dono): tira o título de Campeão de quem o tem (voltam a
 * enfrentar a Elite Four do zero) e zera o cooldown de 15 dias de TODOS. Não mexe
 * em insígnias, no progresso de quem ainda não venceu a Liga nem em recompensas já pagas.
 * Com `apply` falso só conta quem seria afetado.
 */
function resetPokemonLeague({ apply = false } = {}) {
  const db = getDB();
  const count = sql => db.prepare(sql).get().n;
  const summary = {
    champions: count('SELECT COUNT(*) AS n FROM trainers WHERE COALESCE(is_champion, 0) = 1'),
    cooldowns: count('SELECT COUNT(*) AS n FROM trainers WHERE COALESCE(last_elite_loss, 0) > 0')
  };
  if (!apply) return summary;
  db.transaction(() => {
    db.prepare('UPDATE trainers SET is_champion = 0, elite_progress = 0, updated_at = ? WHERE COALESCE(is_champion, 0) = 1').run(Date.now());
    db.prepare('UPDATE trainers SET last_elite_loss = 0 WHERE COALESCE(last_elite_loss, 0) > 0').run();
  })();
  return summary;
}

// Busca treinadores pelo nome (ignora espaços e maiúsculas) ou pelo começo do ID.
function findTrainersForAdmin(query, limit = 10) {
  const text = String(query || '').trim();
  if (!text) return [];
  const compact = text.replace(/\s+/g, '').toLowerCase();
  const digits = text.replace(/\D/g, '');
  return getDB().prepare(`SELECT id, name, badges, elite_progress, is_champion FROM trainers
    WHERE id = ? OR LOWER(REPLACE(COALESCE(name, ''), ' ', '')) LIKE ? OR (? <> '' AND id LIKE ?)
    ORDER BY updated_at DESC LIMIT ?`)
    .all(text, `%${compact}%`, digits.length >= 8 ? digits : '', `${digits}%`, limit)
    .map(row => ({ ...row, badges: JSON.parse(row.badges || '[]') }));
}

// Reseta só o progresso de ginásio/Liga de um jogador: insígnias, Elite Four,
// título de campeão e cooldowns de derrota. Pokémon, moedas e itens não mudam.
function resetPlayerGymProgress(trainerId) {
  const db = getDB();
  const before = db.prepare('SELECT id, name, badges, gym_progress, elite_progress, is_champion, last_gym_loss, last_elite_loss FROM trainers WHERE id = ?').get(trainerId);
  if (!before) return null;
  db.prepare(`UPDATE trainers SET badges = '[]', gym_progress = 0, elite_progress = 0, is_champion = 0,
    last_gym_loss = 0, last_elite_loss = 0, updated_at = ? WHERE id = ?`).run(Date.now(), trainerId);
  return before;
}

export {
  findTrainersForAdmin, resetPlayerGymProgress,
  resetPokemonLeague,
  ELITE_FOUR, CHAMPION, getAllGyms, getNextGym, challengeGym,
  simulateGymBattle, challengeEliteFour,
  startGymChallenge, resolveGymBattleOutcome,
  startEliteFourChallenge, resolveEliteBattleOutcome,
  startChampionChallenge, resolveChampionBattleOutcome,
  resolveNpcTeamBattleOutcome, recoverPendingNpcTeamVictories,
  getGymPlayerTeamLimit, LEAGUE_PLAYER_TEAM_LIMIT, GYM_MIN_TRAINER_LEVELS, GYM_LEADER_MIN_LEVELS, getGymRequirements, getNpcHpMultiplier, getGymNpcSpecs,
  ELITE_MIN_LEAD_LEVEL, ELITE_MIN_TRAINER_LEVEL, ELITE_PLAYER_LEVEL_CAP
};
