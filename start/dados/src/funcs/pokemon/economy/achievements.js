/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║          POKÉMON MMORPG - CONQUISTAS, MISSÕES E EVENTOS        ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

import { getDB } from '../core/database.js';
import { getOrCreateTrainer, addCoins, addTrainerExp } from '../core/trainer.js';
import { addLog, LOG_TYPES } from '../core/logger.js';

// ═══════════════════════════════════════════════════
// DEFINIÇÃO DE CONQUISTAS
// ═══════════════════════════════════════════════════
const ACHIEVEMENTS = {
  // Captura
  first_catch: { name: 'Primeira Captura!', emoji: '🎉', description: 'Capture seu primeiro Pokémon', category: 'capture', reward: { coins: 500, exp: 100 } },
  catch_10: { name: 'Caçador Iniciante', emoji: '🎯', description: 'Capture 10 Pokémon', category: 'capture', reward: { coins: 1000, exp: 300 } },
  catch_50: { name: 'Caçador Experiente', emoji: '🏹', description: 'Capture 50 Pokémon', category: 'capture', reward: { coins: 3000, exp: 1000 } },
  catch_100: { name: 'Mestre Caçador', emoji: '🏆', description: 'Capture 100 Pokémon', category: 'capture', reward: { coins: 8000, exp: 3000 } },
  first_shiny: { name: 'Brilho Especial!', emoji: '✨', description: 'Capture seu primeiro Pokémon Shiny', category: 'capture', reward: { coins: 5000, exp: 2000 } },
  shiny_5: { name: 'Colecionador de Brilhos', emoji: '💎', description: 'Capture 5 Pokémon Shiny', category: 'capture', reward: { coins: 15000, exp: 8000 } },
  first_legendary: { name: 'Lendário!', emoji: '⭐', description: 'Capture seu primeiro Pokémon Lendário', category: 'capture', reward: { coins: 10000, exp: 5000 } },
  first_alpha: { name: 'Alpha Dominado!', emoji: '🔴', description: 'Capture seu primeiro Pokémon Alpha', category: 'capture', reward: { coins: 3000, exp: 1500 } },

  // Pokédex
  pokedex_10: { name: 'Explorador Pokémon', emoji: '📖', description: 'Registre 10 espécies na Pokédex', category: 'pokedex', reward: { coins: 1000, exp: 500 } },
  pokedex_50: { name: 'Pesquisador Pokémon', emoji: '🔬', description: 'Registre 50 espécies na Pokédex', category: 'pokedex', reward: { coins: 5000, exp: 2000 } },
  pokedex_151: { name: 'Mestre de Kanto!', emoji: '🌍', description: 'Complete a Pokédex de Kanto', category: 'pokedex', reward: { coins: 50000, exp: 20000 } },

  // Batalhas
  first_battle: { name: 'Primeiro Combate!', emoji: '⚔️', description: 'Vença sua primeira batalha', category: 'battle', reward: { coins: 300, exp: 100 } },
  battle_10: { name: 'Guerreiro', emoji: '🗡️', description: 'Vença 10 batalhas', category: 'battle', reward: { coins: 2000, exp: 800 } },
  battle_50: { name: 'Veterano de Batalha', emoji: '🛡️', description: 'Vença 50 batalhas', category: 'battle', reward: { coins: 8000, exp: 4000 } },
  gym_badge_1: { name: 'Primeiro Badge!', emoji: '🏅', description: 'Conquiste seu primeiro badge de ginásio', category: 'battle', reward: { coins: 2000, exp: 1000 } },
  all_badges: { name: 'Mestre de Ginásios!', emoji: '🏆', description: 'Conquiste todos os 8 badges', category: 'battle', reward: { coins: 20000, exp: 10000 } },
  champion: { name: 'Campeão Pokémon!', emoji: '👑', description: 'Torne-se o Campeão', category: 'battle', reward: { coins: 50000, exp: 30000 } },

  // Economia
  coins_1000: { name: 'Economista Iniciante', emoji: '💰', description: 'Acumule 1.000 PokéCoins', category: 'economy', reward: { coins: 200, exp: 100 } },
  coins_10000: { name: 'Rico!', emoji: '💎', description: 'Acumule 10.000 PokéCoins', category: 'economy', reward: { coins: 1000, exp: 500 } },
  coins_100000: { name: 'Milionário Pokémon!', emoji: '🤑', description: 'Acumule 100.000 PokéCoins', category: 'economy', reward: { coins: 5000, exp: 2000 } },
  first_trade: { name: 'Comerciante!', emoji: '🤝', description: 'Realize sua primeira troca no mercado', category: 'economy', reward: { coins: 500, exp: 200 } },

  // Social
  join_clan: { name: 'Membro de Clã!', emoji: '🏰', description: 'Entre em um clã', category: 'social', reward: { coins: 500, exp: 200 } },
  raid_complete: { name: 'Raider!', emoji: '⚔️', description: 'Complete sua primeira raid', category: 'social', reward: { coins: 2000, exp: 1000 } },
  streak_7: { name: 'Dedicado!', emoji: '🔥', description: 'Mantenha um streak de 7 dias', category: 'social', reward: { coins: 3000, exp: 1500 } },
  streak_30: { name: 'Fanático!', emoji: '💥', description: 'Mantenha um streak de 30 dias', category: 'social', reward: { coins: 15000, exp: 8000 } },

  // Evolução
  first_evolution: { name: 'Evolução!', emoji: '🌟', description: 'Evolua seu primeiro Pokémon', category: 'evolution', reward: { coins: 500, exp: 300 } },
  evolution_10: { name: 'Evolucionista', emoji: '🔄', description: 'Evolua 10 Pokémon', category: 'evolution', reward: { coins: 3000, exp: 1500 } }
};

// ═══════════════════════════════════════════════════
// MISSÕES DIÁRIAS
// ═══════════════════════════════════════════════════
const DAILY_QUESTS = [
  { id: 'catch_3', name: 'Capturar 3 Pokémon', type: 'catch', target: 3, reward: { coins: 500, exp: 200 } },
  { id: 'catch_shiny', name: 'Capturar 1 Pokémon Shiny', type: 'catch_shiny', target: 1, reward: { coins: 3000, exp: 1000 } },
  { id: 'win_battle_2', name: 'Vencer 2 batalhas', type: 'battle_win', target: 2, reward: { coins: 600, exp: 300 } },
  { id: 'use_pokeball_5', name: 'Usar 5 Pokébolas', type: 'use_ball', target: 5, reward: { coins: 300, exp: 100 } },
  { id: 'visit_gym', name: 'Desafiar um ginásio', type: 'gym_challenge', target: 1, reward: { coins: 800, exp: 400 } },
  { id: 'join_raid', name: 'Participar de uma raid', type: 'raid_join', target: 1, reward: { coins: 1000, exp: 500 } },
  { id: 'claim_daily', name: 'Coletar recompensa diária', type: 'daily', target: 1, reward: { coins: 200, exp: 50 } },
  { id: 'catch_rare', name: 'Capturar Pokémon Raro+', type: 'catch_rare', target: 1, reward: { coins: 1500, exp: 600 } }
];

// ═══════════════════════════════════════════════════
// EVENTOS GLOBAIS
// ═══════════════════════════════════════════════════
const GLOBAL_EVENTS = {
  halloween: {
    name: '🎃 Halloween', active: false,
    spawnBoost: ['ghost', 'dark', 'poison'],
    shinyMultiplier: 3,
    specialSpawns: [92, 93, 94, 302, 354, 355, 356, 442, 477, 487]
  },
  christmas: {
    name: '🎄 Natal', active: false,
    spawnBoost: ['ice', 'fairy'],
    shinyMultiplier: 2,
    specialSpawns: [124, 131, 144, 225, 238, 361, 362, 478, 613, 614]
  },
  legendary_invasion: {
    name: '⭐ Invasão Lendária', active: false,
    legendaryRateMultiplier: 10,
    shinyMultiplier: 2
  },
  community_day: {
    name: '🌍 Community Day', active: false,
    spawnRateMultiplier: 5,
    shinyMultiplier: 25,
    featuredPokemon: null
  },
  double_xp: {
    name: '⭐ Double XP', active: false,
    xpMultiplier: 2
  },
  shiny_festival: {
    name: '✨ Festival Shiny', active: false,
    shinyMultiplier: 10
  }
};

/**
 * Verifica e concede conquistas
 */
function checkAchievements(userId, groupId, eventType, data = {}) {
  const db = getDB();
  const trainer = getOrCreateTrainer(userId, groupId);
  const achievements = trainer.achievements || {};
  const newAchievements = [];

  const check = (key, condition) => {
    if (!achievements[key] && condition) {
      achievements[key] = { unlockedAt: Date.now() };
      newAchievements.push(key);
      const achievement = ACHIEVEMENTS[key];
      if (achievement?.reward) {
        if (achievement.reward.coins) addCoins(userId, groupId, achievement.reward.coins);
        if (achievement.reward.exp) addTrainerExp(userId, groupId, achievement.reward.exp);
      }
    }
  };

  // Verificar conquistas baseadas no evento
  switch (eventType) {
    case 'catch':
      check('first_catch', trainer.total_catches >= 1);
      check('catch_10', trainer.total_catches >= 10);
      check('catch_50', trainer.total_catches >= 50);
      check('catch_100', trainer.total_catches >= 100);
      if (data.isShiny) {
        check('first_shiny', trainer.total_shinies >= 1);
        check('shiny_5', trainer.total_shinies >= 5);
      }
      if (data.isLegendary) check('first_legendary', trainer.total_legendaries >= 1);
      if (data.isAlpha) check('first_alpha', true);
      break;

    case 'battle_win':
      check('first_battle', trainer.battles_won >= 1);
      check('battle_10', trainer.battles_won >= 10);
      check('battle_50', trainer.battles_won >= 50);
      break;

    case 'gym':
      const badgeCount = (trainer.badges || []).length;
      check('gym_badge_1', badgeCount >= 1);
      check('all_badges', badgeCount >= 8);
      break;

    case 'champion':
      check('champion', trainer.is_champion);
      break;

    case 'economy':
      const totalCoins = trainer.pokecoins;
      check('coins_1000', totalCoins >= 1000);
      check('coins_10000', totalCoins >= 10000);
      check('coins_100000', totalCoins >= 100000);
      break;

    case 'trade':
      check('first_trade', true);
      break;

    case 'clan':
      check('join_clan', trainer.clan_id != null);
      break;

    case 'raid':
      check('raid_complete', true);
      break;

    case 'daily':
      check('streak_7', trainer.streak_count >= 7);
      check('streak_30', trainer.streak_count >= 30);
      break;

    case 'evolution':
      check('first_evolution', true);
      break;
  }

  if (newAchievements.length > 0) {
    db.prepare('UPDATE trainers SET achievements = ?, updated_at = ? WHERE id = ?')
      .run(JSON.stringify(achievements), Date.now(), userId);
  }

  return newAchievements.map(key => ACHIEVEMENTS[key]);
}

/**
 * Obtém missões diárias de um jogador
 */
function getDailyQuests(userId, groupId) {
  const db = getDB();
  const trainer = getOrCreateTrainer(userId, groupId);
  const quests = trainer.quests || {};
  const today = new Date().toDateString();

  // Resetar missões se for um novo dia
  if (quests.lastReset !== today) {
    // Selecionar 3 missões aleatórias
    const shuffled = [...DAILY_QUESTS].sort(() => Math.random() - 0.5).slice(0, 3);
    quests.daily = shuffled.map(q => ({ ...q, progress: 0, completed: false }));
    quests.lastReset = today;
    db.prepare('UPDATE trainers SET quests = ?, updated_at = ? WHERE id = ?')
      .run(JSON.stringify(quests), Date.now(), userId);
  }

  return quests.daily || [];
}

/**
 * Atualiza progresso de missão
 */
function updateQuestProgress(userId, groupId, questType, increment = 1) {
  const db = getDB();
  const trainer = getOrCreateTrainer(userId, groupId);
  const quests = trainer.quests || {};
  const today = new Date().toDateString();

  if (quests.lastReset !== today) {
    getDailyQuests(userId, groupId);
    return;
  }

  const completedQuests = [];
  if (quests.daily) {
    quests.daily = quests.daily.map(q => {
      if (q.type === questType && !q.completed) {
        const newProgress = Math.min(q.target, (q.progress || 0) + increment);
        const completed = newProgress >= q.target;
        if (completed && !q.completed) {
          completedQuests.push(q);
          if (q.reward?.coins) addCoins(userId, groupId, q.reward.coins);
          if (q.reward?.exp) addTrainerExp(userId, groupId, q.reward.exp);
        }
        return { ...q, progress: newProgress, completed };
      }
      return q;
    });

    db.prepare('UPDATE trainers SET quests = ?, updated_at = ? WHERE id = ?')
      .run(JSON.stringify(quests), Date.now(), userId);
  }

  return completedQuests;
}

/**
 * Conquistas desbloqueadas / total do catálogo (aceita JSON salvo ou objeto).
 */
function countAchievements(trainer) {
  let stored = trainer?.achievements;
  if (typeof stored === 'string') { try { stored = JSON.parse(stored); } catch { stored = {}; } }
  const unlocked = stored && typeof stored === 'object'
    ? Object.keys(stored).filter(key => ACHIEVEMENTS[key]).length : 0;
  return { unlocked, total: Object.keys(ACHIEVEMENTS).length };
}

/**
 * Formata a lista de conquistas
 */
function formatAchievements(trainer) {
  const achievements = trainer.achievements || {};
  const unlocked = Object.keys(achievements).length;
  const total = Object.keys(ACHIEVEMENTS).length;

  let text = `🏆 *CONQUISTAS* (${unlocked}/${total})\n\n`;

  const categories = ['capture', 'pokedex', 'battle', 'economy', 'social', 'evolution'];
  for (const cat of categories) {
    const catAchievements = Object.entries(ACHIEVEMENTS).filter(([, a]) => a.category === cat);
    const catUnlocked = catAchievements.filter(([key]) => achievements[key]).length;
    text += `${getCategoryEmoji(cat)} *${cat.toUpperCase()}* (${catUnlocked}/${catAchievements.length})\n`;
    for (const [key, achievement] of catAchievements) {
      const isUnlocked = !!achievements[key];
      text += `${isUnlocked ? '✅' : '🔒'} ${achievement.emoji} ${achievement.name}\n`;
    }
    text += '\n';
  }

  return text;
}

function getCategoryEmoji(cat) {
  const emojis = { capture: '🎯', pokedex: '📖', battle: '⚔️', economy: '💰', social: '👥', evolution: '🌟' };
  return emojis[cat] || '🏆';
}

/**
 * Obtém o evento ativo atual
 */
function getActiveEvent() {
  return Object.entries(GLOBAL_EVENTS).find(([, e]) => e.active)?.[1] || null;
}

/**
 * Ativa um evento global
 */
function activateEvent(eventKey, groupId = null) {
  const event = GLOBAL_EVENTS[eventKey];
  if (!event) return false;

  event.active = true;

  if (groupId) {
    const db = getDB();
    db.prepare('UPDATE group_settings SET active_event = ?, event_data = ? WHERE group_id = ?')
      .run(eventKey, JSON.stringify(event), groupId);
  }

  return event;
}

export {
  ACHIEVEMENTS, DAILY_QUESTS, GLOBAL_EVENTS,
  checkAchievements, getDailyQuests, updateQuestProgress,
  formatAchievements, countAchievements, getActiveEvent, activateEvent
};
