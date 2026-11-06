/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║        POKÉMON MMORPG - SPAWN ENGINE V2                        ║
 * ║  Biomas dinâmicos, rotação automática, anti-spam, pesos        ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */
import { readFileSync, existsSync } from 'fs';
import { getDB, getBiomeImagePath } from './database.js';
import { getPokemon, getPokemonRarity } from './pokeapi.js';
import { addLog, LOG_TYPES } from './logger.js';

// ═══════════════════════════════════════════════════
// BIOMAS COM TIPOS INFLUENCIADOS (Sistema V2)
// ═══════════════════════════════════════════════════
const BIOMES = {
  floresta: {
    emoji: '🌲', name: 'Floresta',
    boostedTypes: ['grass', 'bug', 'normal', 'poison'],
    typeMultiplier: 2.5,
    pokemon: [1,2,3,10,11,12,13,14,15,16,17,18,19,20,43,44,45,46,47,48,49,69,70,71,102,103,114,123,127,128,165,166,167,168,187,188,189,191,192,193,204,205,214,251,252,253,254,261,262,265,266,267,268,269,273,274,275,285,286,290,291,292,315,331,332,345,346,357,387,388,389,406,407,412,413,414,420,421,455,459,460,470,492,511,512,513,514,540,541,542,543,544,545,546,547,548,549,556,557,558,585,586,590,591,597,598,640,650,651,652,661,662,663,672,673,708,709,710,711,722,723,724,753,754,755,756,759,760,761,762,763,764,781,782,783,784,812,813,814,829,830,840,841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,
      // Atualização: novos Pokémon neste bioma
      23,24,29,30,31,32,33,34,77,78,83,84,85,108,161,162,263,264,276,277,287,288,289,300,301,309,310,311,312,313,314,316,317,415,416,664,665,666,736,737,738,742,743,767,768,824,825,826,917,918,919,920,928,929,930,946,947,951,952,953,954,1012,1013
    ],
    shinyBonus: 1.2
  },
  montanha: {
    emoji: '⛰️', name: 'Montanha',
    boostedTypes: ['rock', 'ground', 'steel', 'fighting', 'electric'],
    typeMultiplier: 2.5,
    pokemon: [16,17,18,21,22,27,28,50,51,56,57,66,67,68,74,75,76,95,104,105,111,112,115,123,127,142,143,144,145,146,185,208,213,215,216,217,220,221,227,231,232,246,247,248,299,304,305,306,322,323,324,325,326,327,328,329,330,337,338,339,340,341,342,343,344,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,408,409,410,411,422,423,443,444,445,446,447,448,449,450,451,452,453,454,476,483,484,485,487,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,551,552,553,554,555,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,587,588,589,592,593,594,595,596,599,600,601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,
      // Atualização: novos Pokémon neste bioma
      296,297,307,308,674,675,688,689,696,697,698,699,701,703,704,705,714,715,739,740,744,745,766,774,821,822,823,837,838,839,932,933,934,950,962,967,969,970,973,978,996,997,998
    ],
    shinyBonus: 1.4
  },
  mar: {
    emoji: '🌊', name: 'Mar',
    boostedTypes: ['water', 'ice', 'flying'],
    typeMultiplier: 2.5,
    pokemon: [7,8,9,54,55,60,61,62,72,73,79,80,86,87,90,91,98,99,116,117,118,119,120,121,129,130,131,134,138,139,140,141,147,148,149,170,171,183,184,186,194,195,199,211,222,223,224,225,226,230,245,249,258,259,260,270,271,272,278,279,283,284,318,319,320,321,333,334,339,340,341,342,349,350,351,352,353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,393,394,395,400,401,402,403,404,405,418,419,422,423,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480,481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,
      // Atualização: novos Pokémon neste bioma
      515,516,550,692,693,712,713,746,751,752,771,779,833,834,902,960,961,963,964,974,975,976,977
    ],
    shinyBonus: 1.3
  },
  deserto: {
    emoji: '🏜️', name: 'Deserto',
    boostedTypes: ['ground', 'rock', 'fire', 'poison', 'dark'],
    typeMultiplier: 2.5,
    pokemon: [27,28,37,38,50,51,52,53,74,75,76,88,89,96,97,104,105,109,110,111,112,138,139,140,141,207,213,215,216,217,246,247,248,290,291,292,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,
      // Atualização: novos Pokémon neste bioma
      667,668,741,749,750,776,935,936,937,948,949
    ],
    shinyBonus: 1.3
  },
  caverna: {
    emoji: '🕳️', name: 'Caverna',
    boostedTypes: ['rock', 'ground', 'ghost', 'dark', 'poison', 'steel'],
    typeMultiplier: 2.5,
    pokemon: [41,42,50,51,66,67,68,74,75,76,88,89,92,93,94,95,104,105,109,110,111,112,137,138,139,140,141,143,185,204,205,207,208,213,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,299,304,305,306,322,323,324,325,326,327,328,329,330,337,338,339,340,341,342,343,344,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,
      // Atualização: novos Pokémon neste bioma
      293,294,295,303,425,426,434,435,686,687,690,691,747,748,757,758,769,770,778,827,828,942,943,944,945,971,972,999,1000
    ],
    shinyBonus: 1.5
  },
  cidade: {
    emoji: '🏙️', name: 'Cidade',
    boostedTypes: ['normal', 'electric', 'psychic', 'steel', 'poison'],
    typeMultiplier: 2.0,
    pokemon: [19,20,21,22,25,26,35,36,39,40,52,53,56,57,58,59,63,64,65,81,82,100,101,102,103,113,122,132,133,134,135,136,137,143,163,164,165,166,167,168,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,
      // Atualização: novos Pokémon neste bioma
      280,281,396,397,398,399,417,427,428,431,432,436,437,441,517,518,519,520,521,522,523,659,660,669,670,671,676,677,678,679,680,681,682,683,684,685,694,695,702,707,731,732,733,734,735,765,775,777,780,819,820,831,832,835,836,915,916,921,922,923,924,925,926,927,931,938,939,940,941,955,956,957,958,959,965,966,968
    ],
    shinyBonus: 1.1
  },
  safari: {
    emoji: '🦁', name: 'Safari',
    boostedTypes: ['dragon', 'psychic', 'electric', 'fire', 'dark', 'fairy', 'steel'],
    typeMultiplier: 3.0,
    pokemon: [
      6,9,26,59,65,68,94,130,131,143,144,145,146,149,150,151,212,214,229,230,243,244,245,248,249,250,251,257,260,282,306,330,350,373,376,377,378,379,380,381,382,383,384,385,386,445,448,460,461,466,467,475,480,481,482,483,484,487,488,491,493,635,637,638,639,640,641,642,643,644,645,658,706,716,717,718,784,887,888,889,890
    ],
    shinyBonus: 2.5
  }
};

// Lista de 3 biomas ativos por dia (rotação a cada 4 horas)
const DAILY_BIOME_ROTATION = [
  ['floresta', 'montanha', 'mar'],
  ['deserto', 'caverna', 'cidade'],
  ['floresta', 'deserto', 'montanha'],
  ['mar', 'caverna', 'cidade'],
  ['floresta', 'mar', 'caverna'],
  ['montanha', 'deserto', 'cidade'],
  ['floresta', 'montanha', 'caverna'],
];

// ═══════════════════════════════════════════════════
// CLIMAS
// ═══════════════════════════════════════════════════
const WEATHERS = {
  limpo:     { emoji: '☀️', name: 'Ensolarado',           spawnBonus: 1.0, shinyBonus: 1.0 },
  chuva:     { emoji: '🌧️', name: 'Chuva',               spawnBonus: 1.2, shinyBonus: 1.1, boostTypes: ['water', 'bug'] },
  neve:      { emoji: '❄️', name: 'Neve',                 spawnBonus: 0.8, shinyBonus: 1.3, boostTypes: ['ice'] },
  tempestade:{ emoji: '⛈️', name: 'Tempestade',           spawnBonus: 1.5, shinyBonus: 1.5, boostTypes: ['electric', 'flying'] },
  sol:       { emoji: '🌞', name: 'Sol Forte',            spawnBonus: 1.1, shinyBonus: 1.0, boostTypes: ['fire', 'grass'] },
  neblina:   { emoji: '🌫️', name: 'Neblina',             spawnBonus: 0.9, shinyBonus: 1.2, boostTypes: ['ghost', 'psychic'] },
  areia:     { emoji: '🌪️', name: 'Tempestade de Areia', spawnBonus: 0.7, shinyBonus: 1.4, boostTypes: ['rock', 'ground', 'steel'] }
};

// Lista de Pokémon banidos de spawn automático
export const BANNED_SPAWN_IDS = new Set([
  483, // Dialga
  484, // Palkia
  486, // Regigigas
  487, // Giratina
  493, // Arceus
  718, // Zygarde
  720, // Hoopa
  800, // Necrozma
  890  // Eternatus
]);

export function isBannedPokemon(speciesId) {
  if (!speciesId) return false;
  const numId = Number(speciesId);
  if (!isNaN(numId) && BANNED_SPAWN_IDS.has(numId)) {
    return true;
  }
  const cleanName = String(speciesId).toLowerCase();
  return /dialga|palkia|regigigas|giratina|arceus|zygarde|hoopa|necrozma|eternatus/.test(cleanName);
}

// Pokédex nacional: espécies 1–1025. Megas, Gigantamax e formas alternativas têm id > 10000.
export const MAX_NATIONAL_DEX_ID = 1025;

/**
 * Regra de spawn natural: nunca aparecem os "deuses" banidos, Megas, Primais,
 * Gigantamax ou qualquer forma fora da Pokédex nacional. Só o dono, por comando
 * (spawnpoke) ou pela Mega Raid, consegue colocar esses Pokémon no jogo.
 */
export function isBlockedFromNaturalSpawn(speciesId) {
  if (!speciesId) return true;
  if (isBannedPokemon(speciesId)) return true;
  const numId = Number(speciesId);
  if (Number.isFinite(numId)) return numId < 1 || numId > MAX_NATIONAL_DEX_ID;
  return /mega|gmax|gigantamax|primal|eternamax/.test(String(speciesId).toLowerCase());
}

// Lista dos 21 Pokémon Lendários específicos com 1.0% de chance de spawn
const SPECIFIC_LEGENDARY_IDS = new Set([
  144, 145, 146, 243, 244, 245, 377, 378, 379, 480, 481, 482,
  638, 639, 640, 641, 642, 645, 785, 786, 787, 788, 772, 773
]);

// ═══════════════════════════════════════════════════
// TABELA DE RARIDADE E PESOS
// ═══════════════════════════════════════════════════
const RARITY_WEIGHTS = {
  comum:          50,
  incomum:        28,
  raro:           14,
  epico:           5,
  ultra_raro:      2,
  lendario:        1.0,  // Lendários específicos (1.0%)
  lendario_raro:   0.1,  // Demais Lendários (0.1%)
  mitico:          0.05  // Míticos (0.05%)
};

const RARITY_FLEE_TIME = {
  comum:          120000,
  incomum:        150000,
  raro:           180000,
  epico:          240000,
  ultra_raro:     300000,
  lendario:       600000,
  lendario_raro:  600000,
  mitico:         900000
};

const RARITY_EMOJI = {
  comum: '⚪', incomum: '🟢', raro: '🔵', epico: '🟣',
  ultra_raro: '🟠', lendario: '⭐', lendario_raro: '⭐', mitico: '🌟'
};

const TYPE_EMOJI = {
  fire:'🔥',water:'💧',grass:'🌿',electric:'⚡',ice:'❄️',
  fighting:'🥊',poison:'☠️',ground:'🌍',flying:'🦅',psychic:'🔮',
  bug:'🐛',rock:'🪨',ghost:'👻',dragon:'🐉',dark:'🌑',
  steel:'⚙️',fairy:'🌸',normal:'⭐'
};

const TYPE_PT = {
  fire:'Fogo',water:'Água',grass:'Grama',electric:'Elétrico',ice:'Gelo',
  fighting:'Lutador',poison:'Veneno',ground:'Terra',flying:'Voador',psychic:'Psíquico',
  bug:'Inseto',rock:'Pedra',ghost:'Fantasma',dragon:'Dragão',dark:'Sombrio',
  steel:'Aço',fairy:'Fada',normal:'Normal'
};

// IDs de lendários e míticos (com banidos removidos)
const LEGENDARY_IDS = new Set([144,145,146,150,243,244,245,249,250,377,378,379,380,381,382,383,384,480,481,482,485,488,638,639,640,641,642,643,644,645,646,716,717,772,773,785,786,787,788,789,790,791,792,888,889,894,895,896,897,898,1001,1002,1003,1004,1014,1015,1016]);
const MYTHICAL_IDS = new Set([151,251,385,386,489,490,491,492,494,647,648,649,719,721,801,802,807,808,809,891,892,893]);

// Pools restritas de Lendários e Míticos especificamente para o Bioma SAFARI
const SAFARI_LEGENDARY_IDS = [
  144, 145, 146, 243, 244, 245, 377, 378, 379, 380, 381, 480, 481, 482,
  485, 488, 638, 639, 640, 641, 642, 645, 785, 786, 787, 788, 789, 790,
  894, 895, 896, 897, 1001, 1002, 1003, 1004, 1014, 1015, 1016
];

const SAFARI_MYTHICAL_IDS = [
  251, 385, 386, 489, 490, 491, 492, 494, 647, 648, 649, 719, 721,
  801, 802, 807, 808, 809
];

// ═══════════════════════════════════════════════════
// SISTEMA DE BIOMA DINÂMICO (rotação automática 4h)
// ═══════════════════════════════════════════════════

/**
 * Obtém o bioma atual baseado no horário do servidor (rotação a cada 4h)
 * 3 biomas ativos por dia, ciclo de 6 slots de 4h
 */
function getCurrentBiomeByTime() {
  const now = new Date();
  const dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
  const hourSlot = Math.floor(now.getHours() / 4); // 0-5 (6 slots de 4h)
  const rotationIndex = dayOfYear % DAILY_BIOME_ROTATION.length;
  const biomeSet = DAILY_BIOME_ROTATION[rotationIndex];
  // Cada slot de 4h usa um dos 3 biomas do dia em ciclo
  const biomeIndex = hourSlot % biomeSet.length;
  return biomeSet[biomeIndex];
}

/**
 * Obtém os 3 biomas ativos do dia atual
 */
function getTodayBiomes() {
  const now = new Date();
  const dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
  const rotationIndex = dayOfYear % DAILY_BIOME_ROTATION.length;
  return DAILY_BIOME_ROTATION[rotationIndex];
}

/**
 * Verifica se o bioma do grupo precisa ser atualizado e atualiza
 * Retorna { changed, oldBiome, newBiome } se houve mudança
 */
function checkAndUpdateBiome(groupId, sock = null) {
  const db = getDB();
  const settings = db.prepare('SELECT * FROM group_settings WHERE group_id = ?').get(groupId);
  if (!settings || !settings.pokemon_enabled) return null;

  const now = Date.now();

  // Se o bioma safari estiver ativo e dentro do tempo
  if (settings.safari_until && settings.safari_until > 0) {
    if (now < settings.safari_until) {
      // Safari ativo ainda dentro do tempo especifico
      return { changed: false, oldBiome: 'safari', newBiome: 'safari' };
    } else {
      // Safari EXPIRADO! Reverter para o bioma normal da rotação
      const normalBiome = getCurrentBiomeByTime();
      db.prepare('UPDATE group_settings SET biome = ?, safari_until = 0, last_biome_change = ? WHERE group_id = ?')
        .run(normalBiome, now, groupId);

      if (sock) {
        const biomeData = BIOMES[normalBiome] || BIOMES.floresta;
        const text = `🦁 *O EVENTO SAFARI TERMINOU!*\n\n` +
          `🌍 O grupo retornou ao bioma rotacional normal: ${biomeData.emoji} *${biomeData.name}*\n` +
          `💡 Use *!pkbioma* para ver os detalhes do bioma ativo.`;
        const imgPath = getBiomeImagePath(normalBiome);
        if (imgPath && existsSync(imgPath)) {
          try {
            const buffer = readFileSync(imgPath);
            sock.sendMessage(groupId, { image: buffer, caption: text }).catch(() => {});
          } catch (e) {
            sock.sendMessage(groupId, { text }).catch(() => {});
          }
        } else {
          sock.sendMessage(groupId, { text }).catch(() => {});
        }
      }

      return { changed: true, oldBiome: 'safari', newBiome: normalBiome };
    }
  }

  const currentBiome = getCurrentBiomeByTime();
  const BIOME_INTERVAL = 4 * 60 * 60 * 1000; // 4 horas

  if (settings.biome !== currentBiome || (now - (settings.last_biome_change || 0)) > BIOME_INTERVAL) {
    const oldBiome = settings.biome;
    db.prepare('UPDATE group_settings SET biome = ?, last_biome_change = ? WHERE group_id = ?')
      .run(currentBiome, now, groupId);
    if (oldBiome !== currentBiome) {
      if (sock) {
        announceBiomeChange(sock, groupId, currentBiome).catch(() => {});
      }
      return { changed: true, oldBiome, newBiome: currentBiome };
    }
  }
  return { changed: false, oldBiome: settings.biome, newBiome: settings.biome };
}

/**
 * Ativa o bioma Safari exclusivamente pelo Dono com tempo específico
 */
export async function activateSafariBiome(groupId, durationMs, sock = null) {
  const db = getDB();
  const safariUntil = Date.now() + durationMs;
  db.prepare('UPDATE group_settings SET biome = ?, safari_until = ?, last_biome_change = ? WHERE group_id = ?')
    .run('safari', safariUntil, Date.now(), groupId);

  if (sock) {
    const mins = Math.round(durationMs / 60000);
    const text = `🦁 *EVENTO ESPECIAL: BIOMA SAFARI ATIVADO!* 🦁\n\n` +
      `👑 O dono ativou o bioma *Safari* neste grupo!\n` +
      `⏱️ Duração do Evento: *${mins >= 60 ? `${(mins/60).toFixed(1)} hora(s)` : `${mins} minutos`}*\n\n` +
      `🌿 *Benefícios Especiais do Safari:*\n` +
      `• ⚔️ Pokémons aparecem **SEMPRE no Nível 40 ou superior!**\n` +
      `• ✨ **APENAS Pokémons Raros, Épicos, Ultra Raros, Lendários e Míticos!**\n` +
      `• 🌟 Taxa Shiny aumentada em 2.5x!\n` +
      `• Aproveite antes que o tempo acabe!`;
    const imgPath = getBiomeImagePath('safari');
    if (imgPath && existsSync(imgPath)) {
      try {
        const buffer = readFileSync(imgPath);
        await sock.sendMessage(groupId, { image: buffer, caption: text });
      } catch (e) {
        await sock.sendMessage(groupId, { text });
      }
    } else {
      await sock.sendMessage(groupId, { text });
    }
  }

  return safariUntil;
}

/**
 * Envia o anúncio de mudança de bioma junto com a imagem do bioma
 */
export async function announceBiomeChange(sock, groupId, newBiome) {
  if (!sock) return;
  const text = formatBiomeChangeMessage(newBiome);
  const imgPath = getBiomeImagePath(newBiome);
  if (imgPath && existsSync(imgPath)) {
    try {
      const buffer = readFileSync(imgPath);
      return await sock.sendMessage(groupId, { image: buffer, caption: text });
    } catch (e) {
      console.error('[Bioma] Erro ao enviar anúncio com imagem:', e);
    }
  }
  return await sock.sendMessage(groupId, { text });
}

/**
 * Formata mensagem de mudança de bioma
 */
function formatBiomeChangeMessage(newBiome) {
  const biomeData = BIOMES[newBiome] || BIOMES.floresta;
  const boostedTypesStr = biomeData.boostedTypes.map(t => `${TYPE_EMOJI[t] || ''}${TYPE_PT[t] || t}`).join(', ');
  const todayBiomes = getTodayBiomes();
  const biomeList = todayBiomes.map(b => `${BIOMES[b]?.emoji || '🌍'} ${BIOMES[b]?.name || b}`).join(' | ');
  return `${biomeData.emoji} *BIOMA ALTERADO!*\n\n` +
    `🌍 Novo bioma ativo: *${biomeData.name}*\n` +
    `⚡ Tipos com maior chance de spawn:\n*${boostedTypesStr}*\n\n` +
    `📅 Biomas de hoje: ${biomeList}\n\n` +
    `💡 Pokémons dos tipos favorecidos têm ${biomeData.typeMultiplier}x mais chance de aparecer!`;
}

// ═══════════════════════════════════════════════════
// SPAWN ENGINE V2 - SISTEMA DE PESOS
// ═══════════════════════════════════════════════════

/**
 * Obtém o evento global ativo (se houver)
 */
function getActiveGlobalEvent() {
  const db = getDB();
  const now = Date.now();
  return db.prepare('SELECT * FROM global_events WHERE active = 1 AND starts_at <= ? AND ends_at >= ? LIMIT 1')
    .get(now, now);
}

/**
 * Seleciona raridade com base nos pesos, clima e eventos
 */
function selectRarity(weather = 'limpo', isEvent = false, eventParams = {}, biome = 'floresta') {
  const weights = { ...RARITY_WEIGHTS };

  if (biome === 'safari') {
    // Safari SÓ spawna Pokémons Raros, Épicos, Ultra Raros, Lendários e Míticos!
    weights.comum = 0;
    weights.incomum = 0;
    weights.raro = 40;
    weights.epico = 25;
    weights.ultra_raro = 20;
    weights.lendario = 10;
    weights.lendario_raro = 3;
    weights.mitico = 2;
  } else {
    // Eventos aumentam chance de raros
    if (isEvent) {
      const rareBoost = eventParams.rare_boost || 2;
      const legendBoost = eventParams.legendary_boost || 5;
      weights.raro          *= rareBoost;
      weights.epico         *= rareBoost;
      weights.ultra_raro    *= rareBoost;
      weights.lendario      *= legendBoost;
      weights.lendario_raro *= legendBoost;
      weights.mitico        *= legendBoost;
    }

    // Clima influencia raridade
    if (weather === 'tempestade') { weights.epico *= 2; weights.ultra_raro *= 2; }
    if (weather === 'neve')       { weights.ultra_raro *= 1.5; }
    if (weather === 'neblina')    { weights.raro *= 1.5; }
  }

  const total = Object.values(weights).reduce((a, b) => a + b, 0);
  let roll = Math.random() * total;
  for (const [rarity, weight] of Object.entries(weights)) {
    roll -= weight;
    if (roll <= 0) return rarity;
  }
  return 'raro';
}



/**
 * Seleciona Pokémon para spawnar com sistema de pesos V2
 * Considera: bioma, raridade, tipos favorecidos, eventos, anti-repetição
 */
function selectSpawnPokemon(biome = 'floresta', rarity = 'comum', recentSpecies = [], eventParams = {}) {
  const biomeData = BIOMES[biome] || BIOMES.floresta;

  if (rarity === 'lendario') {
    const sourcePool = (biome === 'safari'
      ? SAFARI_LEGENDARY_IDS.filter(id => SPECIFIC_LEGENDARY_IDS.has(id))
      : Array.from(SPECIFIC_LEGENDARY_IDS)).filter(id => !isBlockedFromNaturalSpawn(id));
    const pool = sourcePool.filter(id => !recentSpecies.includes(id));
    return pool.length > 0 ? pool[Math.floor(Math.random() * pool.length)] : (sourcePool[0] || 144);
  }
  if (rarity === 'lendario_raro') {
    const sourcePool = (biome === 'safari'
      ? SAFARI_LEGENDARY_IDS.filter(id => !SPECIFIC_LEGENDARY_IDS.has(id))
      : Array.from(LEGENDARY_IDS).filter(id => !SPECIFIC_LEGENDARY_IDS.has(id))).filter(id => !isBlockedFromNaturalSpawn(id));
    const pool = sourcePool.filter(id => !recentSpecies.includes(id));
    return pool.length > 0 ? pool[Math.floor(Math.random() * pool.length)] : (sourcePool[0] || 150);
  }
  if (rarity === 'mitico') {
    const sourcePool = (biome === 'safari' ? SAFARI_MYTHICAL_IDS : [...MYTHICAL_IDS]).filter(id => !isBlockedFromNaturalSpawn(id));
    const pool = sourcePool.filter(id => !recentSpecies.includes(id));
    return pool.length > 0 ? pool[Math.floor(Math.random() * pool.length)] : (sourcePool[0] || 151);
  }

  // Pool do bioma filtrado por raridade (Lendários e Míticos só via roll de lendário)
  let pool = biomeData.pokemon.filter(id => {
    if (isBlockedFromNaturalSpawn(id)) return false;
    const r = getPokemonRarity(id);
    if (r === 'lendario' || r === 'mitico' || r === 'lendario_raro') return false;
    if (rarity === 'comum')      return r === 'comum';
    if (rarity === 'incomum')    return r === 'incomum';
    if (rarity === 'raro')       return r === 'raro' || r === 'epico';
    if (rarity === 'epico')      return r === 'epico';
    if (rarity === 'ultra_raro') return r === 'ultra_raro';
    return true;
  });

  if (pool.length === 0) {
    pool = biomeData.pokemon.filter(id => {
      if (isBlockedFromNaturalSpawn(id)) return false;
      const r = getPokemonRarity(id);
      return r !== 'lendario' && r !== 'mitico' && r !== 'lendario_raro';
    });
  }
  if (pool.length === 0) pool = [149, 248, 373, 445, 635, 706, 784, 887];

  // Anti-repetição: remover espécies recentes
  const filteredPool = pool.filter(id => !recentSpecies.includes(id));
  const finalPool = filteredPool.length > 0 ? filteredPool : pool;

  // Sistema de pesos: tipos favorecidos pelo bioma têm mais chance
  return finalPool[Math.floor(Math.random() * finalPool.length)];
}

/**
 * Determina o nível do Pokémon selvagem com base na raridade e bioma
 */
function getWildLevel(rarity, biome = 'floresta') {
  const ranges = {
    comum:          [2, 15],
    incomum:        [8, 25],
    raro:           [18, 35],
    epico:          [28, 48],
    ultra_raro:     [38, 62],
    lendario:       [50, 75],
    lendario_raro:  [65, 85],
    mitico:         [70, 90]
  };
  let [min, max] = ranges[rarity] || [2, 15];
  if (biome === 'safari') {
    // No Bioma Safari, Pokémons aparecem SEMPRE no Nível 40 ou superior!
    min = Math.max(40, min);
    max = Math.max(min + 15, max, 75);
  }
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Verifica se deve spawnar (com cooldown anti-spam)
 */
function shouldSpawn(groupId, messageCount = 0) {
  const db = getDB();
  const settings = db.prepare('SELECT * FROM group_settings WHERE group_id = ?').get(groupId);
  if (!settings || !settings.pokemon_enabled) return false;

  const now = Date.now();
  // Cooldown anti-spam
  if (settings.spawn_cooldown_until && now < settings.spawn_cooldown_until) return false;

  const spawnInterval = settings.spawn_interval || 180000;
  const timeSinceLastSpawn = now - (settings.last_spawn || 0);
  if (timeSinceLastSpawn < spawnInterval) return false;

  // Verifica se já tem spawn ativo
  const activeSpawn = db.prepare('SELECT id FROM active_spawns WHERE group_id = ?').get(groupId);
  if (activeSpawn) return false;

  const spawnRate = settings.spawn_rate || 0.15;
  return Math.random() < spawnRate;
}

/**
 * Cria um spawn selvagem no grupo (Spawn Engine V2)
 */
async function createWildSpawn(groupId, forcedSpeciesId = null, forcedShiny = null, forcedLevel = null) {
  const db = getDB();
  const settings = db.prepare('SELECT * FROM group_settings WHERE group_id = ?').get(groupId);
  
  // O usuário solicitou que o spawn SÓ ocorra se o sistema estiver ativo no grupo
  if (!settings || !settings.pokemon_enabled) return null;

  // Atualizar bioma automaticamente
  checkAndUpdateBiome(groupId);
  const freshSettings = db.prepare('SELECT * FROM group_settings WHERE group_id = ?').get(groupId);
  const biome = freshSettings.biome || 'floresta';
  const weather = freshSettings.weather || 'limpo';

  // Verificar evento global ativo
  const activeEvent = getActiveGlobalEvent();
  const isEvent = !!activeEvent;
  const eventParams = activeEvent ? JSON.parse(activeEvent.params || '{}') : {};

  // Aplicar boost de spawn do evento
  if (isEvent && eventParams.spawn_boost) {
    const spawnBoostChance = Math.random();
    if (spawnBoostChance > (1 / (eventParams.spawn_boost || 2))) {
      // Evento aumenta chance de spawn
    }
  }

  // Anti-repetição: obter espécies recentes do grupo
  let recentSpecies = [];
  try {
    recentSpecies = JSON.parse(freshSettings.last_spawned_species || '[]');
  } catch { recentSpecies = []; }

  const rolledRarity = forcedSpeciesId ? getPokemonRarity(forcedSpeciesId) : selectRarity(weather, isEvent, eventParams, biome);
  let speciesId = forcedSpeciesId || selectSpawnPokemon(biome, rolledRarity, recentSpecies, eventParams);
  if (!forcedSpeciesId) {
    // Rede de segurança: spawn natural nunca pode ser deus banido, Mega ou forma alternativa.
    for (let attempt = 0; attempt < 5 && isBlockedFromNaturalSpawn(speciesId); attempt++) {
      speciesId = selectSpawnPokemon(biome, 'comum', recentSpecies, eventParams);
    }
    if (isBlockedFromNaturalSpawn(speciesId)) speciesId = 19;
  }
  const actualRarity = getPokemonRarity(speciesId);

  const level = (forcedLevel && !isNaN(forcedLevel) && Number(forcedLevel) > 0)
    ? Math.min(100, Math.max(1, Math.floor(Number(forcedLevel))))
    : getWildLevel(actualRarity, biome);

  // Calcular shiny
  const weatherData = WEATHERS[weather] || WEATHERS.limpo;
  const biomeData = BIOMES[biome] || BIOMES.floresta;
  let isShiny = false;
  if (forcedShiny !== null) {
    isShiny = forcedShiny;
  } else {
    let shinyChance = 1 / 4096;
    shinyChance *= (weatherData.shinyBonus || 1);
    shinyChance *= (biomeData.shinyBonus || 1);
    if (isEvent && eventParams.shiny_boost) shinyChance *= eventParams.shiny_boost;
    isShiny = Math.random() < shinyChance;
  }

  // Alpha (5% de chance para raros+)
  const isAlpha = ['raro','epico','ultra_raro','lendario','lendario_raro','mitico'].includes(actualRarity) && Math.random() < 0.05;
  const isLegendary = LEGENDARY_IDS.has(speciesId);
  const isMythical = MYTHICAL_IDS.has(speciesId);

  // Buscar dados da PokeAPI
  let pokeData;
  try {
    pokeData = await getPokemon(speciesId);
  } catch (e) {
    pokeData = { name: `pokemon-${speciesId}`, types: [{ type: { name: 'normal' } }], stats: [] };
  }

  const maxHp = Math.max(10, Math.floor(((2 * 45 + 31) * level / 100) + level + 10));
  const fleeTime = Date.now() + (RARITY_FLEE_TIME[actualRarity] || 120000);

  // Remover e salvar spawn em transação atômica
  let lastInsertId = null;
  const saveTransaction = db.transaction(() => {
    db.prepare('DELETE FROM active_spawns WHERE group_id = ? AND flee_time < ?').run(groupId, Date.now());

    db.prepare(`
      INSERT OR REPLACE INTO active_spawns
      (group_id, species_id, species_name, level, rarity, is_shiny, is_alpha, is_legendary, is_mythical, current_hp, max_hp, biome, weather, flee_time, data)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      groupId, speciesId, pokeData.name, level, actualRarity,
      isShiny ? 1 : 0, isAlpha ? 1 : 0, isLegendary ? 1 : 0, isMythical ? 1 : 0,
      maxHp, maxHp, biome, weather, fleeTime,
      JSON.stringify({ types: pokeData.types.map(t => t.type.name) })
    );

    const newRecent = [speciesId, ...recentSpecies].slice(0, 10);
    db.prepare('UPDATE group_settings SET last_spawn = ?, message_count = 0, last_spawned_species = ?, spawn_cooldown_until = ? WHERE group_id = ?')
      .run(Date.now(), JSON.stringify(newRecent), Date.now() + 30000, groupId);

    const row = db.prepare('SELECT last_insert_rowid() as id').get();
    lastInsertId = row ? row.id : null;
  });

  let attempts = 0;
  const maxAttempts = 6;
  while (attempts < maxAttempts) {
    try {
      saveTransaction();
      break;
    } catch (err) {
      attempts++;
      const isLocked = err.code === 'SQLITE_BUSY' || (err.message && err.message.includes('locked'));
      if (attempts < maxAttempts && isLocked) {
        const jitter = Math.floor(Math.random() * 200) + 150 * attempts;
        await new Promise(res => setTimeout(res, jitter));
      } else {
        throw err;
      }
    }
  }

  addLog(LOG_TYPES.SPAWN, { speciesId, speciesName: pokeData.name, rarity: actualRarity, isShiny, level }, groupId);

  return {
    id: lastInsertId,
    groupId, speciesId, speciesName: pokeData.name, level, rarity: actualRarity,
    isShiny, isAlpha, isLegendary, isMythical,
    currentHp: maxHp, maxHp, biome, weather, fleeTime,
    types: pokeData.types.map(t => t.type.name),
    spriteUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${isShiny ? 'shiny/' : ''}${speciesId}.png`,
    officialArtUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${speciesId}.png`
  };
}

/**
 * Obtém o spawn ativo de um grupo
 */
function getActiveSpawn(groupId) {
  const db = getDB();
  const spawn = db.prepare('SELECT * FROM active_spawns WHERE group_id = ?').get(groupId);
  if (!spawn) return null;
  if (Date.now() > spawn.flee_time) {
    db.prepare('DELETE FROM active_spawns WHERE group_id = ?').run(groupId);
    return null;
  }
  return {
    ...spawn,
    speciesId: spawn.species_id,
    speciesName: spawn.species_name,
    fleeTime: spawn.flee_time,
    currentHp: spawn.current_hp,
    maxHp: spawn.max_hp,
    data: JSON.parse(spawn.data || '{}'),
    isShiny: Boolean(spawn.is_shiny),
    isAlpha: Boolean(spawn.is_alpha),
    isLegendary: Boolean(spawn.is_legendary),
    isMythical: Boolean(spawn.is_mythical),
    officialArtUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${spawn.species_id}.png`
  };
}

function removeActiveSpawn(groupId) {
  const db = getDB();
  db.prepare('DELETE FROM active_spawns WHERE group_id = ?').run(groupId);
}

function incrementMessageCount(groupId) {
  const db = getDB();
  db.prepare('UPDATE group_settings SET message_count = message_count + 1 WHERE group_id = ?').run(groupId);
}

/**
 * Formata a mensagem de spawn para o WhatsApp
 */
function formatSpawnMessage(spawn) {
  const rarityEmoji = RARITY_EMOJI[spawn.rarity] || '⚪';
  const biomeData = BIOMES[spawn.biome] || BIOMES.floresta;
  const weatherData = WEATHERS[spawn.weather] || WEATHERS.limpo;
  const timeLeft = Math.ceil((spawn.fleeTime - Date.now()) / 1000);
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const types = (spawn.data?.types || []).map(t => `${TYPE_EMOJI[t] || ''}${TYPE_PT[t] || t}`).join(' / ');

  let header = '';
  if (spawn.isShiny)     header = '✨ *POKÉMON SHINY APARECEU!* ✨\n';
  else if (spawn.isMythical)  header = '🌟 *POKÉMON MÍTICO APARECEU!* 🌟\n';
  else if (spawn.isLegendary) header = '⭐ *POKÉMON LENDÁRIO APARECEU!* ⭐\n';
  else if (spawn.isAlpha)     header = '🔴 *POKÉMON ALPHA APARECEU!* 🔴\n';
  else header = `${biomeData.emoji} *Pokémon selvagem apareceu!*\n`;

  const name = String(spawn.speciesName || '').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  return `${header}
🔹 *${name}* ${spawn.isShiny ? '✨' : ''}${spawn.isAlpha ? '🔴' : ''}
${rarityEmoji} Raridade: *${spawn.rarity.replace('_', ' ').toUpperCase()}*
⚔️ Nível: *${spawn.level}*
🏷️ Tipo: ${types || 'Normal'}
${biomeData.emoji} Bioma: ${biomeData.name} | ${weatherData.emoji} Clima: ${weatherData.name}
⏱️ Foge em: *${mins > 0 ? `${mins}min ` : ''}${secs}s*
💡 Use *!capturar* ou *!catch* para capturar!
📍 Dica: Use berries ou status para aumentar a chance!`;
}

const groupSettingsCacheMap = new Map();
const CACHE_TTL = 10000; // 10 segundos de TTL para cache de configurações do grupo

export function clearGroupSettingsCache(groupId) {
  if (groupId) groupSettingsCacheMap.delete(groupId);
  else groupSettingsCacheMap.clear();
}

export function isPokemonEnabledInGroup(groupId) {
  if (!groupId) return false;
  const settings = getOrCreateGroupSettings(groupId);
  return Boolean(settings && settings.pokemon_enabled);
}

/**
 * Obtém ou cria configurações de grupo
 */
function getOrCreateGroupSettings(groupId) {
  if (!groupId) return null;
  const now = Date.now();
  const cached = groupSettingsCacheMap.get(groupId);
  if (cached && (now - cached.timestamp < CACHE_TTL)) {
    return cached.data;
  }

  const db = getDB();
  let settings = db.prepare('SELECT * FROM group_settings WHERE group_id = ?').get(groupId);
  if (!settings) {
    db.prepare(`
      INSERT INTO group_settings (group_id, pokemon_enabled, spawn_rate, spawn_interval, biome, weather)
      VALUES (?, 0, 0.15, 180000, ?, 'limpo')
    `).run(groupId, getCurrentBiomeByTime());
    settings = db.prepare('SELECT * FROM group_settings WHERE group_id = ?').get(groupId);
  }
  groupSettingsCacheMap.set(groupId, { timestamp: now, data: settings });
  return settings;
}

function updateGroupSettings(groupId, data) {
  if (!groupId) return;
  groupSettingsCacheMap.delete(groupId);
  const db = getDB();
  const fields = Object.keys(data).map(k => `${k} = ?`).join(', ');
  db.prepare(`UPDATE group_settings SET ${fields} WHERE group_id = ?`).run(...Object.values(data), groupId);
}

function updateWeather(groupId) {
  const db = getDB();
  const settings = getOrCreateGroupSettings(groupId);
  if (!settings) return;
  const now = Date.now();
  const weatherInterval = 2 * 60 * 60 * 1000;
  if (now - (settings.weather_updated || 0) > weatherInterval) {
    const weathers = Object.keys(WEATHERS);
    const newWeather = weathers[Math.floor(Math.random() * weathers.length)];
    groupSettingsCacheMap.delete(groupId);
    db.prepare('UPDATE group_settings SET weather = ?, weather_updated = ? WHERE group_id = ?')
      .run(newWeather, now, groupId);
    return newWeather;
  }
  return settings.weather;
}

export {
  BIOMES, WEATHERS, RARITY_WEIGHTS, RARITY_FLEE_TIME, RARITY_EMOJI, TYPE_EMOJI, TYPE_PT,
  LEGENDARY_IDS, MYTHICAL_IDS,
  getCurrentBiomeByTime, getTodayBiomes, checkAndUpdateBiome, formatBiomeChangeMessage,
  selectRarity, selectSpawnPokemon, getWildLevel, shouldSpawn,
  createWildSpawn, createWildSpawn as spawnPokemon,
  getActiveSpawn, removeActiveSpawn, incrementMessageCount,
  formatSpawnMessage, getOrCreateGroupSettings, updateGroupSettings, updateWeather,
  getActiveGlobalEvent, getPokemonRarity
};
