/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║                  POKÉMON MMORPG - PKFAZENDA                      ║
 * ║  Sistema completo de cultivo, produção e insumos por tipo       ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

import { getDB } from './database.js';
import { addCoins, removeCoins } from './trainer.js';

// Definição de produtos da fazenda e compatibilidade
export const FARM_PRODUCTS = {
  // Cultivos de Canteiro
  berries: { id: 'berries', name: 'Berries Variadas', emoji: '🍓', category: 'berries', growthTime: 10 * 60 * 1000, price: 5 },
  sementes: { id: 'sementes', name: 'Sementes & Flores', emoji: '🌻', category: 'planta_voador', growthTime: 10 * 60 * 1000, price: 5 },
  vegetais: { id: 'vegetais', name: 'Vegetais & Folhas', emoji: '🥦', category: 'vegetais', growthTime: 15 * 60 * 1000, price: 7 },
  frutas_citricas: { id: 'frutas_citricas', name: 'Frutas Cítricas', emoji: '🍊', category: 'eletrico', growthTime: 15 * 60 * 1000, price: 8 },
  pimentas: { id: 'pimentas', name: 'Pimentas Picantes', emoji: '🌶️', category: 'fogo', growthTime: 20 * 60 * 1000, price: 9 },
  raizes: { id: 'raizes', name: 'Raízes & Argila', emoji: '🥔', category: 'terra', growthTime: 20 * 60 * 1000, price: 9 },
  frutas_geladas: { id: 'frutas_geladas', name: 'Frutas Geladas', emoji: '🧊', category: 'gelo', growthTime: 20 * 60 * 1000, price: 11 },
  cogumelos: { id: 'cogumelos', name: 'Cogumelos Místicos', emoji: '🍄', category: 'cogumelo', growthTime: 25 * 60 * 1000, price: 14 },
  frutas_exoticas: { id: 'frutas_exoticas', name: 'Frutas Exóticas', emoji: '🐉', category: 'dragao', growthTime: 30 * 60 * 1000, price: 17 },

  // Produtos de Colmeia
  nectar: { id: 'nectar', name: 'Néctar de Flores', emoji: '🌸', category: 'inseto_fada', price: 8 },
  mel: { id: 'mel', name: 'Mel Puro', emoji: '🍯', category: 'inseto_fada', price: 10 },
  polen: { id: 'polen', name: 'Pólen Dourado', emoji: '🌼', category: 'inseto', price: 11 },

  // Produtos da Pescaria
  algas: { id: 'algas', name: 'Algas Marinhas', emoji: '🌿', category: 'agua', price: 7 },
  peixe: { id: 'peixe', name: 'Peixe Fresco', emoji: '🐟', category: 'agua_gelo', price: 8 },
  crustaceos: { id: 'crustaceos', name: 'Crustáceos', emoji: '🦀', category: 'agua', price: 10 },
  peixe_grande: { id: 'peixe_grande', name: 'Peixe Grande', emoji: '🦈', category: 'dragao_agua', price: 15 },

  // Produtos da Mineração
  sucata: { id: 'sucata', name: 'Sucata Metálica', emoji: '🔩', category: 'aco', price: 7 },
  minerais: { id: 'minerais', name: 'Minerais Raros', emoji: '🪨', category: 'pedra', price: 8 },
  ferro: { id: 'ferro', name: 'Minério de Ferro', emoji: '⚙️', category: 'aco', price: 10 },
  pedras_nutritivas: { id: 'pedras_nutritivas', name: 'Pedras Nutritivas', emoji: '🧱', category: 'pedra', price: 11 },
  cristais: { id: 'cristais', name: 'Cristais Nutritivos', emoji: '💎', category: 'pedra_psiquico', price: 14 },

  // Produtos do Gerador Elétrico
  eletricidade: { id: 'eletricidade', name: 'Carga Elétrica', emoji: '⚡', category: 'eletrico', price: 9 },
  baterias: { id: 'baterias', name: 'Bateria de Energia', emoji: '🔋', category: 'eletrico', price: 14 },
  cristais_energia: { id: 'cristais_energia', name: 'Cristal Energizado', emoji: '🔮', category: 'eletrico_psiquico', price: 17 },

  // Produtos do Coletor Espiritual
  energia_espiritual: { id: 'energia_espiritual', name: 'Energia Espiritual', emoji: '👻', category: 'fantasma', price: 11 },
  essencia_sombria: { id: 'essencia_sombria', name: 'Essência Sombria', emoji: '🌑', category: 'sombrio_fantasma', price: 15 },

  // Produtos da Pecuária
  racao_comum: { id: 'racao_comum', name: 'Ração Nutritiva', emoji: '🫘', category: 'normal', price: 5 },
  ovos: { id: 'ovos', name: 'Ovos Proteicos', emoji: '🥚', category: 'lutador_normal', price: 7 },
  carne_comum: { id: 'carne_comum', name: 'Carne Comum', emoji: '🥩', category: 'fogo_lutador', price: 8 },
  carne_premium: { id: 'carne_premium', name: 'Carne Premium', emoji: '🍖', category: 'dragao_lutador', price: 17 }
};

/**
 * Retorna o custo em PokéCoins para comprar o próximo canteiro da fazenda
 * - 1ª compra (2º canteiro): 20.000 PokéCoins
 * - 2ª compra (3º canteiro): 40.000 PokéCoins
 * - 3ª compra em diante (4º ao 10º canteiro): 60.000 PokéCoins
 */
export function getPlotCost(currentPlotCount) {
  if (currentPlotCount <= 1) return 20000;
  if (currentPlotCount === 2) return 40000;
  return 60000;
}

/**
 * Obtém ou cria a fazenda do treinador no SQLite
 */
export function getOrCreateFarm(trainerId) {
  const db = getDB();
  let farm = db.prepare('SELECT * FROM pokemon_farms WHERE trainer_id = ?').get(trainerId);

  if (!farm) {
    const defaultPlots = [
      { id: 1, crop: null, plantedAt: null, readyAt: null },
      { id: 2, crop: null, plantedAt: null, readyAt: null },
      { id: 3, crop: null, plantedAt: null, readyAt: null },
      { id: 4, crop: null, plantedAt: null, readyAt: null }
    ];

    const defaultInventory = {
      berries: 5,
      vegetais: 3,
      racao_comum: 5,
      peixe: 2
    };

    db.prepare(`
      INSERT INTO pokemon_farms (trainer_id, level, plots, inventory, updated_at)
      VALUES (?, 1, ?, ?, ?)
    `).run(trainerId, JSON.stringify(defaultPlots), JSON.stringify(defaultInventory), Date.now());

    farm = db.prepare('SELECT * FROM pokemon_farms WHERE trainer_id = ?').get(trainerId);
  }

  const plots = JSON.parse(farm.plots || '[]');
  if (plots.length < 4) {
    while (plots.length < 4) {
      plots.push({ id: plots.length + 1, crop: null, plantedAt: null, readyAt: null });
    }
    db.prepare('UPDATE pokemon_farms SET plots = ? WHERE trainer_id = ?').run(JSON.stringify(plots), trainerId);
  }

  return {
    ...farm,
    plots,
    inventory: JSON.parse(farm.inventory || '{}')
  };
}

/**
 * Salva as alterações da fazenda no SQLite
 */
export function saveFarm(trainerId, plots, inventory, extraFields = {}) {
  const db = getDB();
  const updates = ['plots = ?', 'inventory = ?', 'updated_at = ?'];
  const values = [JSON.stringify(plots), JSON.stringify(inventory), Date.now()];

  for (const [key, val] of Object.entries(extraFields)) {
    updates.push(`${key} = ?`);
    values.push(val);
  }

  values.push(trainerId);

  db.prepare(`UPDATE pokemon_farms SET ${updates.join(', ')} WHERE trainer_id = ?`).run(...values);
}

/**
 * Planta um cultivo em um canteiro da fazenda
 */
export function plantCrop(trainerId, plotIndex, cropKey) {
  const product = FARM_PRODUCTS[cropKey];
  if (!product || !product.growthTime) {
    return { success: false, message: '❌ Semente/cultivo inválido!' };
  }

  const farm = getOrCreateFarm(trainerId);
  if (plotIndex < 0 || plotIndex >= farm.plots.length) {
    return { success: false, message: `❌ Canteiro inválido! Seu terreno possui ${farm.plots.length} canteiros.` };
  }

  const plot = farm.plots[plotIndex];
  if (plot.crop) {
    return { success: false, message: `❌ O canteiro #${plotIndex + 1} já possui um cultivo!` };
  }

  const now = Date.now();
  plot.crop = cropKey;
  plot.plantedAt = now;
  plot.readyAt = now + product.growthTime;

  saveFarm(trainerId, farm.plots, farm.inventory);

  const mins = Math.round(product.growthTime / 60000);
  return {
    success: true,
    message: `🌱 Você plantou *${product.name}* (${product.emoji}) no canteiro #${plotIndex + 1}!\n⏱️ Estará pronto para colher em *${mins} minutos*.`
  };
}

/**
 * Colhe todos os cultivos prontos da fazenda
 */
export function harvestCrops(trainerId) {
  const farm = getOrCreateFarm(trainerId);
  const now = Date.now();
  let harvestedCount = 0;
  const harvestedItems = {};

  for (const plot of farm.plots) {
    if (plot.crop && plot.readyAt && now >= plot.readyAt) {
      const product = FARM_PRODUCTS[plot.crop];
      if (product) {
        const yieldAmount = Math.floor(Math.random() * 3) + 2; // 2 a 4 unidades
        farm.inventory[plot.crop] = (farm.inventory[plot.crop] || 0) + yieldAmount;
        harvestedItems[product.name] = (harvestedItems[product.name] || 0) + yieldAmount;
        harvestedCount++;
      }
      plot.crop = null;
      plot.plantedAt = null;
      plot.readyAt = null;
    }
  }

  if (harvestedCount === 0) {
    return { success: false, message: '🌾 Não há nenhum cultivo pronto para colheita no momento!' };
  }

  saveFarm(trainerId, farm.plots, farm.inventory);

  const itemDetails = Object.entries(harvestedItems)
    .map(([name, qty]) => `• +${qty}x ${name}`)
    .join('\n');

  return {
    success: true,
    message: `🧺 *COLHEITA REALIZADA COM SUCESSO!*\n\nVocê colheu ${harvestedCount} canteiro(s):\n${itemDetails}`
  };
}

/**
 * Realiza uma atividade da fazenda (Colmeia, Pescaria, Mineração, Gerador, Coletor Espiritual, Pecuária)
 */
export function harvestActivity(trainerId, activityType) {
  const farm = getOrCreateFarm(trainerId);
  const now = Date.now();

  const configs = {
    colmeia: {
      field: 'beehive_last_harvest',
      cooldown: 30 * 60 * 1000,
      title: '🍯 Colmeia da Fazenda',
      rewards: [
        { item: 'mel', min: 2, max: 4 },
        { item: 'nectar', min: 2, max: 5 },
        { item: 'polen', min: 3, max: 6 }
      ]
    },
    pescar: {
      field: 'fishing_last_harvest',
      cooldown: 20 * 60 * 1000,
      title: '🎣 Lago de Pesca',
      rewards: [
        { item: 'peixe', min: 2, max: 5 },
        { item: 'algas', min: 2, max: 4 },
        { item: 'crustaceos', min: 1, max: 3 }
      ]
    },
    minerar: {
      field: 'mining_last_harvest',
      cooldown: 25 * 60 * 1000,
      title: '⛏️ Mina da Fazenda',
      rewards: [
        { item: 'minerais', min: 3, max: 6 },
        { item: 'ferro', min: 2, max: 4 },
        { item: 'pedras_nutritivas', min: 1, max: 3 }
      ]
    },
    gerador: {
      field: 'generator_last_harvest',
      cooldown: 30 * 60 * 1000,
      title: '⚡ Gerador Elétrico',
      rewards: [
        { item: 'eletricidade', min: 2, max: 5 },
        { item: 'baterias', min: 1, max: 3 },
        { item: 'cristais_energia', min: 1, max: 2 }
      ]
    },
    coletar: {
      field: 'spirit_last_harvest',
      cooldown: 30 * 60 * 1000,
      title: '👻 Coletor Espiritual',
      rewards: [
        { item: 'energia_espiritual', min: 2, max: 4 },
        { item: 'essencia_sombria', min: 1, max: 3 }
      ]
    },
    pecuaria: {
      field: 'livestock_last_harvest',
      cooldown: 30 * 60 * 1000,
      title: '🥩 Pecuária & Proteínas',
      rewards: [
        { item: 'carne_comum', min: 2, max: 5 },
        { item: 'ovos', min: 3, max: 6 },
        { item: 'racao_comum', min: 3, max: 5 }
      ]
    }
  };

  const config = configs[activityType];
  if (!config) return { success: false, message: '❌ Atividade de fazenda desconhecida!' };

  const lastHarvest = farm[config.field] || 0;
  const elapsed = now - lastHarvest;

  if (elapsed < config.cooldown) {
    const remainingMs = config.cooldown - elapsed;
    const mins = Math.ceil(remainingMs / 60000);
    return {
      success: false,
      message: `⏱️ *${config.title}* está em cooldown!\nAguarde mais *${mins} minuto(s)* para produzir novamente.`
    };
  }

  // Conceder recompensas
  const gainedDetails = [];
  for (const reward of config.rewards) {
    const amount = Math.floor(Math.random() * (reward.max - reward.min + 1)) + reward.min;
    farm.inventory[reward.item] = (farm.inventory[reward.item] || 0) + amount;
    const prod = FARM_PRODUCTS[reward.item];
    if (prod) {
      gainedDetails.push(`• +${amount}x ${prod.name} ${prod.emoji}`);
    }
  }

  saveFarm(trainerId, farm.plots, farm.inventory, { [config.field]: now });

  return {
    success: true,
    message: `🎉 *${config.title} Produziu com Sucesso!*\n\nVocê obteve:\n${gainedDetails.join('\n')}`
  };
}

/**
 * Expande os canteiros da fazenda do treinador
 */
export function expandFarm(trainerId) {
  const farm = getOrCreateFarm(trainerId);
  if (farm.plots.length >= 10) {
    return { success: false, message: '❌ Sua fazenda já atingiu o tamanho máximo de 10 canteiros!' };
  }

  const cost = getPlotCost(farm.plots.length);
  const db = getDB();
  const trainer = db.prepare('SELECT pokecoins FROM trainers WHERE id = ?').get(trainerId);

  if ((trainer?.pokecoins || 0) < cost) {
    return { success: false, message: `❌ Você precisa de *${cost.toLocaleString()} PokéCoins* para comprar o canteiro #${farm.plots.length + 1}!` };
  }

  removeCoins(trainerId, null, cost);
  farm.plots.push({ id: farm.plots.length + 1, crop: null, plantedAt: null, readyAt: null });

  saveFarm(trainerId, farm.plots, farm.inventory, { level: farm.level + 1 });

  const nextCost = farm.plots.length < 10 ? getPlotCost(farm.plots.length) : null;
  const nextMsg = nextCost ? `\n💡 Próximo canteiro: *${nextCost.toLocaleString()} PokéCoins*` : '';

  return {
    success: true,
    message: `🏡 *CANTEIRO ADQUIRIDO COM SUCESSO!*\n\nVocê comprou o canteiro #${farm.plots.length} por *${cost.toLocaleString()} PokéCoins*!${nextMsg}`
  };
}

/**
 * Formata e gera o status completo da Fazenda em Markdown
 */
export function formatFarmStatus(trainerId) {
  const farm = getOrCreateFarm(trainerId);
  const now = Date.now();

  let msg = `👨‍🌾 *FAZENDA POKÉMON - NIVEL ${farm.level}*\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━━\n\n`;

  msg += `🌾 *CANTEIROS (${farm.plots.length} Terrenos):*\n`;
  farm.plots.forEach((p, idx) => {
    if (!p.crop) {
      msg += `  [#${idx + 1}] 🟫 Vazio (Pronto para plantar)\n`;
    } else {
      const prod = FARM_PRODUCTS[p.crop];
      if (now >= p.readyAt) {
        msg += `  [#${idx + 1}] ${prod.emoji} *${prod.name}* (✅ PRONTO PARA COLHER!)\n`;
      } else {
        const mins = Math.ceil((p.readyAt - now) / 60000);
        msg += `  [#${idx + 1}] ${prod.emoji} *${prod.name}* (⏳ Crescendo... ${mins}m restantes)\n`;
      }
    }
  });

  msg += `\n📦 *INVENTÁRIO DA FAZENDA:*\n`;
  const items = Object.entries(farm.inventory).filter(([_, qty]) => qty > 0);
  if (items.length === 0) {
    msg += `  _Nenhum produto armazenado._\n`;
  } else {
    items.forEach(([itemKey, qty]) => {
      const prod = FARM_PRODUCTS[itemKey];
      if (prod) msg += `  • ${prod.emoji} ${prod.name}: *${qty}*\n`;
    });
  }

  msg += `\n🛠️ *ATIVIDADES DISPONÍVEIS:*\n`;
  const activities = [
    { key: 'colmeia', name: 'Colmeia', emoji: '🍯', field: 'beehive_last_harvest', cd: 30 },
    { key: 'pescar', name: 'Pescaria', emoji: '🎣', field: 'fishing_last_harvest', cd: 20 },
    { key: 'minerar', name: 'Mineração', emoji: '⛏️', field: 'mining_last_harvest', cd: 25 },
    { key: 'gerador', name: 'Gerador Elétrico', emoji: '⚡', field: 'generator_last_harvest', cd: 30 },
    { key: 'coletar', name: 'Coletor Espiritual', emoji: '👻', field: 'spirit_last_harvest', cd: 30 },
    { key: 'pecuaria', name: 'Pecuária', emoji: '🥩', field: 'livestock_last_harvest', cd: 30 }
  ];

  activities.forEach(act => {
    const last = farm[act.field] || 0;
    const elapsed = now - last;
    const totalCdMs = act.cd * 60 * 1000;
    if (elapsed >= totalCdMs) {
      msg += `  • ${act.emoji} *${act.name}*: ✅ Pronto!\n`;
    } else {
      const mins = Math.ceil((totalCdMs - elapsed) / 60000);
      msg += `  • ${act.emoji} *${act.name}*: ⏳ em ${mins}m\n`;
    }
  });

  msg += `\n💡 *Comandos:* !pkfazenda plantar [n] [cultivo] | !pkfazenda colher | !pkfazenda vender`;

  return msg;
}

/**
 * Vende um produto específico da mochila da fazenda por PokéCoins
 */
export function sellFarmProduct(trainerId, groupId, itemKey, quantityArg = 'tudo') {
  const farm = getOrCreateFarm(trainerId);
  const product = FARM_PRODUCTS[itemKey];

  if (!product) {
    return { success: false, message: '❌ Produto da fazenda não encontrado!' };
  }

  const ownedQty = farm.inventory[itemKey] || 0;
  if (ownedQty <= 0) {
    return { success: false, message: `❌ Você não possui *${product.name}* na sua mochila para vender!` };
  }

  let qtyToSell = ownedQty;
  if (quantityArg !== 'tudo' && quantityArg !== 'all' && !isNaN(parseInt(quantityArg))) {
    qtyToSell = Math.min(ownedQty, Math.max(1, parseInt(quantityArg)));
  }

  const unitPrice = product.price || 100;
  const totalGain = unitPrice * qtyToSell;

  farm.inventory[itemKey] = ownedQty - qtyToSell;
  if (farm.inventory[itemKey] <= 0) {
    delete farm.inventory[itemKey];
  }

  saveFarm(trainerId, farm.plots, farm.inventory);
  addCoins(trainerId, groupId, totalGain);

  return {
    success: true,
    product,
    qtySold: qtyToSell,
    totalGain,
    message: `💰 *VENDA CONCLUÍDA!*\n\n` +
             `• Vendido: *${qtyToSell}x ${product.name}* (${product.emoji})\n` +
             `• Preço unitário: *${unitPrice} PokéCoins*\n` +
             `🎉 Você recebeu: *+${totalGain.toLocaleString()} PokéCoins*!`
  };
}

/**
 * Vende TODOS os produtos da mochila da fazenda por PokéCoins
 */
export function sellAllFarmProducts(trainerId, groupId) {
  const farm = getOrCreateFarm(trainerId);
  let totalCoins = 0;
  let totalItemsCount = 0;
  const soldSummary = [];

  for (const [key, qty] of Object.entries(farm.inventory)) {
    if (qty > 0 && FARM_PRODUCTS[key]) {
      const prod = FARM_PRODUCTS[key];
      const unitPrice = prod.price || 100;
      const gain = unitPrice * qty;

      totalCoins += gain;
      totalItemsCount += qty;
      soldSummary.push(`• ${prod.emoji} ${qty}x *${prod.name}* = +${gain.toLocaleString()} 🪙`);

      delete farm.inventory[key];
    }
  }

  if (totalItemsCount === 0) {
    return { success: false, message: '❌ Sua mochila da fazenda está vazia! Não há produtos para vender.' };
  }

  saveFarm(trainerId, farm.plots, farm.inventory);
  addCoins(trainerId, groupId, totalCoins);

  return {
    success: true,
    totalCoins,
    totalItemsCount,
    message: `💰 *VENDA TOTAL CONCLUÍDA!*\n\n` +
             `📦 *Produtos Vendidos (${totalItemsCount} itens):*\n` +
             soldSummary.join('\n') + `\n\n` +
             `🎉 *Lucro Total:* +${totalCoins.toLocaleString()} PokéCoins adicionados ao seu saldo!`
  };
}

/**
 * Planta um cultivo em TODOS os canteiros vazios da fazenda de uma só vez
 */
export function plantAllCrops(trainerId, cropKey = 'berries') {
  const product = FARM_PRODUCTS[cropKey];
  if (!product || !product.growthTime) {
    return { success: false, message: '❌ Semente/cultivo inválido!' };
  }

  const farm = getOrCreateFarm(trainerId);
  const now = Date.now();
  let plantedCount = 0;

  for (let i = 0; i < farm.plots.length; i++) {
    const plot = farm.plots[i];
    if (!plot.crop) {
      plot.crop = cropKey;
      plot.plantedAt = now;
      plot.readyAt = now + product.growthTime;
      plantedCount++;
    }
  }

  if (plantedCount === 0) {
    return { success: false, message: '🌾 Todos os canteiros da sua fazenda já possuem cultivos em andamento!' };
  }

  saveFarm(trainerId, farm.plots, farm.inventory);

  const mins = Math.round(product.growthTime / 60000);
  return {
    success: true,
    plantedCount,
    message: `🌱 *PLANTIO EM MASSA CONCLUÍDO!*\n\nVocê plantou *${product.name}* (${product.emoji}) em **${plantedCount} canteiro(s)** de uma só vez!\n⏱️ Estarão prontos para colher em *${mins} minutos*.`
  };
}

/**
 * Colhe TODOS os canteiros prontos E TODAS as instalações/atividades prontas de uma vez só
 */
export function harvestAll(trainerId) {
  const farm = getOrCreateFarm(trainerId);
  const now = Date.now();
  const harvestedItems = {};
  let totalPlotsHarvested = 0;

  // 1. Colher Canteiros
  for (const plot of farm.plots) {
    if (plot.crop && plot.readyAt && now >= plot.readyAt) {
      const product = FARM_PRODUCTS[plot.crop];
      if (product) {
        const yieldAmount = Math.floor(Math.random() * 3) + 2; // 2 a 4 unidades
        farm.inventory[plot.crop] = (farm.inventory[plot.crop] || 0) + yieldAmount;
        harvestedItems[product.name] = (harvestedItems[product.name] || 0) + yieldAmount;
        totalPlotsHarvested++;
      }
      plot.crop = null;
      plot.plantedAt = null;
      plot.readyAt = null;
    }
  }

  // 2. Colher Atividades & Instalações
  const activities = [
    { key: 'colmeia', field: 'beehive_last_harvest', cd: 30 * 60 * 1000, title: 'Colmeia 🍯', rewards: [{ item: 'mel', min: 2, max: 4 }, { item: 'nectar', min: 2, max: 5 }, { item: 'polen', min: 3, max: 6 }] },
    { key: 'pescar', field: 'fishing_last_harvest', cd: 20 * 60 * 1000, title: 'Pescaria 🎣', rewards: [{ item: 'peixe', min: 2, max: 5 }, { item: 'algas', min: 2, max: 4 }, { item: 'crustaceos', min: 1, max: 3 }] },
    { key: 'minerar', field: 'mining_last_harvest', cd: 25 * 60 * 1000, title: 'Mineração ⛏️', rewards: [{ item: 'minerais', min: 3, max: 6 }, { item: 'ferro', min: 2, max: 4 }, { item: 'pedras_nutritivas', min: 1, max: 3 }] },
    { key: 'gerador', field: 'generator_last_harvest', cd: 30 * 60 * 1000, title: 'Gerador ⚡', rewards: [{ item: 'eletricidade', min: 2, max: 5 }, { item: 'baterias', min: 1, max: 3 }, { item: 'cristais_energia', min: 1, max: 2 }] },
    { key: 'coletar', field: 'spirit_last_harvest', cd: 30 * 60 * 1000, title: 'Coletor Espiritual 👻', rewards: [{ item: 'energia_espiritual', min: 2, max: 4 }, { item: 'essencia_sombria', min: 1, max: 3 }] },
    { key: 'pecuaria', field: 'livestock_last_harvest', cd: 30 * 60 * 1000, title: 'Pecuária 🥩', rewards: [{ item: 'carne_comum', min: 2, max: 5 }, { item: 'ovos', min: 3, max: 6 }, { item: 'racao_comum', min: 3, max: 5 }] }
  ];

  const extraFieldsUpdates = {};
  const activitiesCollected = [];

  for (const act of activities) {
    const lastHarvest = farm[act.field] || 0;
    if (now - lastHarvest >= act.cd) {
      activitiesCollected.push(act.title);
      extraFieldsUpdates[act.field] = now;
      for (const reward of act.rewards) {
        const amount = Math.floor(Math.random() * (reward.max - reward.min + 1)) + reward.min;
        farm.inventory[reward.item] = (farm.inventory[reward.item] || 0) + amount;
        const prod = FARM_PRODUCTS[reward.item];
        if (prod) {
          harvestedItems[prod.name] = (harvestedItems[prod.name] || 0) + amount;
        }
      }
    }
  }

  if (totalPlotsHarvested === 0 && activitiesCollected.length === 0) {
    return { success: false, message: '🌾 Nenhuma colheita de canteiro nem instalação está pronta no momento!' };
  }

  saveFarm(trainerId, farm.plots, farm.inventory, extraFieldsUpdates);

  const itemDetails = Object.entries(harvestedItems)
    .map(([name, qty]) => `• +${qty}x ${name}`)
    .join('\n');

  let msg = `✨ *COLHEITA TOTAL DA FAZENDA!* ✨\n\n`;
  if (totalPlotsHarvested > 0) {
    msg += `🌾 *Canteiros Colhidos:* ${totalPlotsHarvested} terreno(s)\n`;
  }
  if (activitiesCollected.length > 0) {
    msg += `🛠️ *Instalações Coletadas:* ${activitiesCollected.join(', ')}\n`;
  }
  msg += `\n📦 *TOTAL DE PRODUTOS OBTIDOS:*\n${itemDetails}`;

  return { success: true, message: msg };
}
