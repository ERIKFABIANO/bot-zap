/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║          POKÉMON MMORPG - LOJA E ECONOMIA                      ║
 * ║  Shop, daily, lootbox, missões e conquistas                    ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

import { getDB } from '../core/database.js';
import { getOrCreateTrainer, removeCoins, addCoins, updateTrainer } from '../core/trainer.js';
import { POKEBALLS, BERRIES } from '../core/capture.js';
import { addLog, LOG_TYPES } from '../core/logger.js';

// ═══════════════════════════════════════════════════
// CATÁLOGO DA LOJA
// ═══════════════════════════════════════════════════
const SHOP_ITEMS = {
  // Pokébolas
  pokeball: { ...POKEBALLS.pokeball, category: 'balls', stackable: true },
  greatball: { ...POKEBALLS.greatball, category: 'balls', stackable: true },
  ultraball: { ...POKEBALLS.ultraball, category: 'balls', stackable: true },
  luxuryball: { ...POKEBALLS.luxuryball, category: 'balls', stackable: true },
  premierball: { ...POKEBALLS.premierball, category: 'balls', stackable: true },
  quickball: { ...POKEBALLS.quickball, category: 'balls', stackable: true },
  duskball: { ...POKEBALLS.duskball, category: 'balls', stackable: true },
  repeatball: { ...POKEBALLS.repeatball, category: 'balls', stackable: true },
  timerball: { ...POKEBALLS.timerball, category: 'balls', stackable: true },
  heavyball: { ...POKEBALLS.heavyball, category: 'balls', stackable: true },
  netball: { ...POKEBALLS.netball, category: 'balls', stackable: true },
  diveball: { ...POKEBALLS.diveball, category: 'balls', stackable: true },
  beastball: { ...POKEBALLS.beastball, category: 'balls', stackable: true },

  // Berries
  razz: { ...BERRIES.razz, category: 'berries', stackable: true },
  golden_razz: { ...BERRIES.golden_razz, category: 'berries', stackable: true },
  nanab: { ...BERRIES.nanab, category: 'berries', stackable: true },
  pinap: { ...BERRIES.pinap, category: 'berries', stackable: true },
  silver_pinap: { ...BERRIES.silver_pinap, category: 'berries', stackable: true },

  // Pedras evolutivas
  fire_stone: { name: 'Fire Stone', emoji: '🔥', price: 3000, category: 'stones', description: 'Evolui Pokémon de fogo' },
  water_stone: { name: 'Water Stone', emoji: '💧', price: 3000, category: 'stones', description: 'Evolui Pokémon de água' },
  thunder_stone: { name: 'Thunder Stone', emoji: '⚡', price: 3000, category: 'stones', description: 'Evolui Pokémon elétrico' },
  leaf_stone: { name: 'Leaf Stone', emoji: '🌿', price: 3000, category: 'stones', description: 'Evolui Pokémon de planta' },
  moon_stone: { name: 'Moon Stone', emoji: '🌙', price: 3000, category: 'stones', description: 'Evolui certos Pokémon' },
  sun_stone: { name: 'Sun Stone', emoji: '☀️', price: 3000, category: 'stones', description: 'Evolui certos Pokémon' },
  ice_stone: { name: 'Ice Stone', emoji: '❄️', price: 3000, category: 'stones', description: 'Evolui Pokémon de gelo' },
  dawn_stone: { name: 'Dawn Stone', emoji: '🌅', price: 5000, category: 'stones', description: 'Evolui Pokémon específicos' },
  dusk_stone: { name: 'Dusk Stone', emoji: '🌆', price: 5000, category: 'stones', description: 'Evolui Pokémon específicos' },
  shiny_stone: { name: 'Shiny Stone', emoji: '✨', price: 5000, category: 'stones', description: 'Evolui Pokémon específicos' },

  // Itens de batalha
  potion: { name: 'Potion', emoji: '🧪', price: 300, category: 'medicine', healAmount: 20, description: 'Cura 20 HP' },
  super_potion: { name: 'Super Potion', emoji: '🧪', price: 700, category: 'medicine', healAmount: 60, description: 'Cura 60 HP' },
  hyper_potion: { name: 'Hyper Potion', emoji: '🧪', price: 1200, category: 'medicine', healAmount: 120, description: 'Cura 120 HP' },
  max_potion: { name: 'Max Potion', emoji: '🧪', price: 2500, category: 'medicine', healFull: true, description: 'Cura completamente' },
  full_restore: { name: 'Full Restore', emoji: '💊', price: 3000, category: 'medicine', healFull: true, curesStatus: true, description: 'Cura HP e status' },
  revive: { name: 'Revive', emoji: '💫', price: 1500, category: 'medicine', revive: true, description: 'Revive Pokémon desmaiado com metade do HP' },
  max_revive: { name: 'Max Revive', emoji: '⭐', price: 4000, category: 'medicine', revive: true, fullRevive: true, description: 'Revive com HP cheio' },
  antidote: { name: 'Antidote', emoji: '💚', price: 200, category: 'medicine', cures: 'poison', description: 'Cura envenenamento' },
  burn_heal: { name: 'Burn Heal', emoji: '🧊', price: 200, category: 'medicine', cures: 'burn', description: 'Cura queimadura' },
  ice_heal: { name: 'Ice Heal', emoji: '🔥', price: 200, category: 'medicine', cures: 'freeze', description: 'Cura congelamento' },
  awakening: { name: 'Awakening', emoji: '☕', price: 200, category: 'medicine', cures: 'sleep', description: 'Acorda Pokémon' },
  paralyze_heal: { name: 'Paralyze Heal', emoji: '⚡', price: 200, category: 'medicine', cures: 'paralysis', description: 'Cura paralisia' },

  // Itens especiais
  exp_share: { name: 'Exp. Share', emoji: '📡', price: 5000, category: 'special', description: 'Compartilha XP na batalha' },
  lucky_egg: { name: 'Lucky Egg', emoji: '🥚', price: 8000, category: 'special', description: 'Dobra XP ganho' },

  // Lootbox
  lootbox_common: { name: 'Lootbox Comum', emoji: '📦', price: 500, category: 'lootbox', tier: 'common' },
  lootbox_rare: { name: 'Lootbox Rara', emoji: '💎', price: 2000, category: 'lootbox', tier: 'rare' },
  lootbox_epic: { name: 'Lootbox Épica', emoji: '💜', price: 4000, category: 'lootbox', tier: 'epic' },
  lootbox_legendary: { name: 'Lootbox Lendária', emoji: '🌟', price: 8000, category: 'lootbox', tier: 'legendary' }
};

/**
 * Compra um item da loja
 */
function buyItem(userId, groupId, itemKey, quantity = 1) {
  if (itemKey === 'masterball') {
    return { success: false, message: '❌ A Master Ball é um item especial e não pode ser comprada na loja!' };
  }
  if (itemKey === 'amulet_coin') {
    return { success: false, message: '❌ O Amulet Coin foi removido do jogo!' };
  }

  const item = SHOP_ITEMS[itemKey];
  if (!item) return { success: false, message: '❌ Item não encontrado!' };

  const totalPrice = item.price * quantity;
  if (!removeCoins(userId, groupId, totalPrice)) {
    return { success: false, message: `❌ Você não tem *${totalPrice.toLocaleString()} PokéCoins*!` };
  }

  // Adicionar item ao inventário
  const db = getDB();
  const trainer = db.prepare('SELECT settings FROM trainers WHERE id = ?').get(userId);
  const settings = JSON.parse(trainer?.settings || '{}');

  const category = item.category;
  if (!settings[category]) settings[category] = {};
  settings[category][itemKey] = (settings[category][itemKey] || 0) + quantity;

  db.prepare('UPDATE trainers SET settings = ?, updated_at = ? WHERE id = ?')
    .run(JSON.stringify(settings), Date.now(), userId);

  addLog(LOG_TYPES.ECONOMY, { type: 'buy', itemKey, quantity, price: totalPrice }, groupId, userId);

  return {
    success: true,
    message: `✅ Comprado: *${quantity}x ${item.emoji} ${item.name}* por *${totalPrice.toLocaleString()} PokéCoins*!`
  };
}

/**
 * Recompensa diária
 */
function claimDaily(userId, groupId) {
  const db = getDB();
  const trainer = getOrCreateTrainer(userId, groupId);
  const now = Date.now();
  const lastDaily = trainer.last_daily || 0;
  const cooldown = 20 * 60 * 60 * 1000; // 20 horas

  if (now - lastDaily < cooldown) {
    const remaining = cooldown - (now - lastDaily);
    const hours = Math.floor(remaining / 3600000);
    const mins = Math.floor((remaining % 3600000) / 60000);
    return { success: false, message: `⏱️ Próximo daily em *${hours}h ${mins}min*!` };
  }

  // Calcular streak
  const streakWindow = 30 * 60 * 60 * 1000; // 30 horas para manter streak
  const newStreak = (now - lastDaily < streakWindow && lastDaily > 0) ? (trainer.streak_count || 0) + 1 : 1;
  const streakBonus = Math.min(newStreak, 30); // Max 30x bônus

  const baseCoins = 500;
  const baseExp = 100;
  const coins = Math.floor(baseCoins * (1 + streakBonus * 0.1));
  const exp = Math.floor(baseExp * (1 + streakBonus * 0.05));

  // Pokébolas de bônus
  const settings = JSON.parse(db.prepare('SELECT settings FROM trainers WHERE id = ?').get(userId)?.settings || '{}');
  if (!settings.balls) settings.balls = {};
  settings.balls.pokeball = (settings.balls.pokeball || 0) + 5;
  if (newStreak >= 7) settings.balls.greatball = (settings.balls.greatball || 0) + 2;
  if (newStreak >= 14) settings.balls.ultraball = (settings.balls.ultraball || 0) + 1;

  db.prepare('UPDATE trainers SET last_daily = ?, streak_count = ?, settings = ?, updated_at = ? WHERE id = ?')
    .run(now, newStreak, JSON.stringify(settings), now, userId);

  addCoins(userId, groupId, coins);

  addLog(LOG_TYPES.ECONOMY, { type: 'daily', coins, streak: newStreak }, groupId, userId);

  return {
    success: true,
    coins, exp, streak: newStreak,
    message: `🎁 *RECOMPENSA DIÁRIA!*\n\n💰 +${coins.toLocaleString()} PokéCoins\n⭐ +${exp} XP\n🔴 +5 Poké Balls${newStreak >= 7 ? '\n🔵 +2 Great Balls' : ''}${newStreak >= 14 ? '\n🟡 +1 Ultra Ball' : ''}\n\n🔥 Streak: *${newStreak} dias*${newStreak >= 7 ? ' 🎊' : ''}`
  };
}

/**
 * Abre uma, várias ou TODAS as lootboxes do treinador
 */
async function openLootbox(userId, groupId, tier = 'common', quantityArg = 1) {
  const db = getDB();
  const settings = JSON.parse(db.prepare('SELECT settings FROM trainers WHERE id = ?').get(userId)?.settings || '{}');
  if (!settings.lootbox) settings.lootbox = {};

  const cleanTier = String(tier).toLowerCase().trim();
  const cleanQty = String(quantityArg).toLowerCase().trim();
  const isAllTiers = ['all', 'todos', 'tudo', 'todas'].includes(cleanTier);

  const tierNames = {
    common: 'Comum',
    rare: 'Rara',
    epic: 'Épica',
    legendary: 'Lendária'
  };

  const tierEmojis = {
    common: '📦',
    rare: '💎',
    epic: '💜',
    legendary: '🌟'
  };

  // Se a intenção for abrir TODAS de TODOS os tiers
  if (isAllTiers) {
    let totalBoxesOwned = 0;
    const boxesToOpen = {};

    for (const [key, qty] of Object.entries(settings.lootbox)) {
      if (qty > 0 && key.startsWith('lootbox_')) {
        const t = key.replace('lootbox_', '');
        boxesToOpen[t] = qty;
        totalBoxesOwned += qty;
      }
    }

    if (totalBoxesOwned <= 0) {
      return { success: false, message: '❌ Você não possui nenhuma Lootbox no seu inventário para abrir!' };
    }

    let totalCoins = 0;
    const totalBalls = {};
    const totalItems = {};
    const openedSummary = [];

    for (const [t, qty] of Object.entries(boxesToOpen)) {
      openedSummary.push(`• ${tierEmojis[t] || '📦'} *${qty}x Lootbox ${tierNames[t] || t}*`);
      for (let i = 0; i < qty; i++) {
        const rewards = generateLootboxRewards(t);
        if (rewards.coins) totalCoins += rewards.coins;
        if (rewards.balls) {
          for (const [b, q] of Object.entries(rewards.balls)) {
            totalBalls[b] = (totalBalls[b] || 0) + q;
          }
        }
        if (rewards.items) {
          for (const [it, q] of Object.entries(rewards.items)) {
            totalItems[it] = (totalItems[it] || 0) + q;
          }
        }
      }
      settings.lootbox[`lootbox_${t}`] = 0;
    }

    // Aplicar moedas
    if (totalCoins > 0) addCoins(userId, groupId, totalCoins);

    // Aplicar Pokébolas
    if (Object.keys(totalBalls).length > 0) {
      if (!settings.balls) settings.balls = {};
      for (const [ball, qty] of Object.entries(totalBalls)) {
        settings.balls[ball] = (settings.balls[ball] || 0) + qty;
      }
    }

    // Aplicar Itens Especiais
    if (Object.keys(totalItems).length > 0) {
      for (const [itemKey, qty] of Object.entries(totalItems)) {
        const itemData = SHOP_ITEMS[itemKey];
        const cat = itemData?.category || 'special';
        if (!settings[cat]) settings[cat] = {};
        settings[cat][itemKey] = (settings[cat][itemKey] || 0) + qty;
      }
    }

    db.prepare('UPDATE trainers SET settings = ?, updated_at = ? WHERE id = ?')
      .run(JSON.stringify(settings), Date.now(), userId);

    let msg = `✨ *ABERTURA TOTAL DE LOOTBOXES!* ✨\n\n`;
    msg += `📦 *Lootboxes Abertas (${totalBoxesOwned} no total):*\n`;
    msg += openedSummary.join('\n') + `\n\n`;
    msg += `🎁 *TOTAL DE RECOMPENSAS OBTIDAS:*\n`;
    if (totalCoins > 0) msg += `💰 +${totalCoins.toLocaleString()} PokéCoins\n`;
    for (const [ball, qty] of Object.entries(totalBalls)) {
      const ballData = POKEBALLS[ball];
      if (ballData) msg += `${ballData.emoji} +${qty}x ${ballData.name}\n`;
    }
    for (const [item, qty] of Object.entries(totalItems)) {
      const itemData = SHOP_ITEMS[item];
      if (itemData) msg += `${itemData.emoji} +${qty}x ${itemData.name}\n`;
    }

    return { success: true, message: msg };
  }

  // Se a intenção for abrir caixas de um tier específico
  const lootboxKey = `lootbox_${cleanTier}`;
  const ownedQty = settings.lootbox[lootboxKey] || 0;
  const tierName = tierNames[cleanTier] || cleanTier;

  if (ownedQty <= 0) {
    return { success: false, message: `❌ Você não tem *Lootbox ${tierName}*!` };
  }

  let numToOpen = 1;
  if (['all', 'todos', 'tudo', 'todas'].includes(cleanQty)) {
    numToOpen = ownedQty;
  } else if (!isNaN(parseInt(cleanQty))) {
    numToOpen = Math.min(ownedQty, Math.max(1, parseInt(cleanQty)));
  }

  let totalCoins = 0;
  const totalBalls = {};
  const totalItems = {};

  for (let i = 0; i < numToOpen; i++) {
    const rewards = generateLootboxRewards(cleanTier);
    if (rewards.coins) totalCoins += rewards.coins;
    if (rewards.balls) {
      for (const [b, q] of Object.entries(rewards.balls)) {
        totalBalls[b] = (totalBalls[b] || 0) + q;
      }
    }
    if (rewards.items) {
      for (const [it, q] of Object.entries(rewards.items)) {
        totalItems[it] = (totalItems[it] || 0) + q;
      }
    }
  }

  settings.lootbox[lootboxKey] = ownedQty - numToOpen;

  if (totalCoins > 0) addCoins(userId, groupId, totalCoins);

  if (Object.keys(totalBalls).length > 0) {
    if (!settings.balls) settings.balls = {};
    for (const [ball, qty] of Object.entries(totalBalls)) {
      settings.balls[ball] = (settings.balls[ball] || 0) + qty;
    }
  }

  if (Object.keys(totalItems).length > 0) {
    for (const [itemKey, qty] of Object.entries(totalItems)) {
      const itemData = SHOP_ITEMS[itemKey];
      const cat = itemData?.category || 'special';
      if (!settings[cat]) settings[cat] = {};
      settings[cat][itemKey] = (settings[cat][itemKey] || 0) + qty;
    }
  }

  db.prepare('UPDATE trainers SET settings = ?, updated_at = ? WHERE id = ?')
    .run(JSON.stringify(settings), Date.now(), userId);

  let msg = `📦 *${numToOpen > 1 ? `${numToOpen}x ` : ''}Lootbox ${tierName} aberta${numToOpen > 1 ? 's' : ''}!*\n\n`;
  if (totalCoins > 0) msg += `💰 +${totalCoins.toLocaleString()} PokéCoins\n`;
  for (const [ball, qty] of Object.entries(totalBalls)) {
    const ballData = POKEBALLS[ball];
    if (ballData) msg += `${ballData.emoji} +${qty}x ${ballData.name}\n`;
  }
  for (const [item, qty] of Object.entries(totalItems)) {
    const itemData = SHOP_ITEMS[item];
    if (itemData) msg += `${itemData.emoji} +${qty}x ${itemData.name}\n`;
  }

  return { success: true, message: msg };
}

/**
 * Gera recompensas de lootbox por tier
 * NOTA: O valor retornado em PokéCoins NUNCA excede 50% do valor de compra da caixa no pkshop.
 */
function generateLootboxRewards(tier) {
  const rewards = {};

  const specialBallsList = [
    'luxuryball', 'premierball', 'quickball', 'duskball',
    'repeatball', 'timerball', 'heavyball', 'netball', 'diveball'
  ];

  if (tier === 'common') {
    // Preço no pkshop: 500 PokéCoins
    rewards.coins = Math.floor(Math.random() * 150) + 100; // 100 a 250
    rewards.balls = { pokeball: Math.floor(Math.random() * 4) + 2 };
    if (Math.random() < 0.3) rewards.balls.greatball = 1;

    // 25% de chance de vir 1 bola especial simples
    if (Math.random() < 0.25) {
      const randomBall = ['premierball', 'luxuryball', 'netball', 'diveball', 'heavyball'][Math.floor(Math.random() * 5)];
      rewards.balls[randomBall] = Math.floor(Math.random() * 2) + 1;
    }
  } else if (tier === 'rare') {
    // Preço no pkshop: 2.000 PokéCoins
    rewards.coins = Math.floor(Math.random() * 600) + 400; // 400 a 1.000
    rewards.balls = {
      greatball: Math.floor(Math.random() * 3) + 2
    };
    if (Math.random() < 0.3) rewards.balls.ultraball = 1;
    if (Math.random() < 0.2) rewards.items = { lucky_egg: 1 };

    // 40% de chance de vir 1 a 2 bolas especiais variadas
    if (Math.random() < 0.4) {
      const randomBall = specialBallsList[Math.floor(Math.random() * specialBallsList.length)];
      rewards.balls[randomBall] = Math.floor(Math.random() * 2) + 1;
    }
  } else if (tier === 'epic') {
    // Preço no pkshop: 4.000 PokéCoins
    rewards.coins = Math.floor(Math.random() * 1000) + 1000; // 1.000 a 2.000
    rewards.balls = {
      ultraball: Math.floor(Math.random() * 2) + 1
    };
    if (Math.random() < 0.3) rewards.items = { lucky_egg: 1 };

    // 60% de chance de vir 1 a 3 bolas especiais (incluindo Beast Ball)
    if (Math.random() < 0.6) {
      const epicBallsList = [...specialBallsList, 'beastball'];
      const randomBall = epicBallsList[Math.floor(Math.random() * epicBallsList.length)];
      rewards.balls[randomBall] = Math.floor(Math.random() * 3) + 1;
    }
  } else if (tier === 'legendary') {
    // Preço no pkshop: 8.000 PokéCoins
    rewards.coins = Math.floor(Math.random() * 2000) + 2000; // 2.000 a 4.000
    rewards.balls = {
      ultraball: Math.floor(Math.random() * 2) + 2,
      masterball: Math.random() < 0.025 ? 1 : 0
    };
    if (rewards.balls.masterball === 0) delete rewards.balls.masterball;
    rewards.items = { lucky_egg: 1 };

    // Garantido vir 1 a 3 bolas especiais variadas de qualquer tipo (inclusive Beast Ball)
    const legBallsList = [...specialBallsList, 'beastball'];
    const randomBall = legBallsList[Math.floor(Math.random() * legBallsList.length)];
    rewards.balls[randomBall] = Math.floor(Math.random() * 3) + 1;
  }

  return rewards;
}

/**
 * Obtém o inventário formatado de um jogador
 */
function getInventory(userId, groupId) {
  const db = getDB();
  const trainer = db.prepare('SELECT settings FROM trainers WHERE id = ?').get(userId);
  const settings = JSON.parse(trainer?.settings || '{}');

  const inventory = {};
  const categories = ['balls', 'berries', 'stones', 'medicine', 'special', 'lootbox', 'items'];

  for (const cat of categories) {
    if (settings[cat] && typeof settings[cat] === 'object') {
      for (const [key, qty] of Object.entries(settings[cat])) {
        if (typeof qty === 'number' && qty > 0) {
          const fallbackName = key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
          const item = SHOP_ITEMS[key] || POKEBALLS[key] || BERRIES[key] || { name: fallbackName, emoji: '📦' };
          if (!inventory[cat]) inventory[cat] = [];
          inventory[cat].push({ key, name: item.name, emoji: item.emoji || '📦', quantity: qty });
        }
      }
    }
  }

  return inventory;
}

/**
 * Formata o menu da loja
 */
function formatShopMenu(prefix = '!', coins = null) {
  let text = `🏪 *POKÉMON SHOP* 🏪\n`;
  if (coins !== null) {
    text += `💰 *SEU SALDO ATUAL:* *${coins.toLocaleString()} PokéCoins*\n\n`;
  } else {
    text += `\n`;
  }

  text += `🔴 *POKÉBOLAS*
• ${prefix}pkcomprar pokeball 1 - 200 💰
• ${prefix}pkcomprar greatball 1 - 600 💰
• ${prefix}pkcomprar ultraball 1 - 1.200 💰
• ${prefix}pkcomprar luxuryball 1 - 1.000 💰
• ${prefix}pkcomprar quickball 1 - 1.000 💰
• ${prefix}pkcomprar duskball 1 - 1.000 💰

🍓 *BERRIES*
• ${prefix}pkcomprar razz 1 - 150 💰
• ${prefix}pkcomprar golden_razz 1 - 1.500 💰
• ${prefix}pkcomprar pinap 1 - 200 💰

💊 *MEDICINA*
• ${prefix}pkcomprar potion 1 - 300 💰
• ${prefix}pkcomprar super_potion 1 - 700 💰
• ${prefix}pkcomprar max_potion 1 - 2.500 💰
• ${prefix}pkcomprar full_restore 1 - 3.000 💰
• ${prefix}pkcomprar revive 1 - 1.500 💰

🪨 *PEDRAS EVOLUTIVAS*
• ${prefix}pkcomprar fire_stone 1 - 3.000 💰
• ${prefix}pkcomprar water_stone 1 - 3.000 💰
• ${prefix}pkcomprar thunder_stone 1 - 3.000 💰

📦 *LOOTBOXES*
• ${prefix}pkcomprar lootbox_common 1 - 500 💰
• ${prefix}pkcomprar lootbox_rare 1 - 2.000 💰
• ${prefix}pkcomprar lootbox_legendary 1 - 8.000 💰

💡 Use *${prefix}pkcomprar [item] [qtd]* para comprar!`;

  return text;
}

export {
  SHOP_ITEMS, buyItem, claimDaily, openLootbox, generateLootboxRewards,
  getInventory, formatShopMenu
};
