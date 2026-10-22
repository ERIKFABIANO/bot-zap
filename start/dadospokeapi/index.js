/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║                  DADOS POKEAPI v2 LOCAL CLIENT                   ║
 * ║  Acesso 100% offline a dados, estatísticas e imagens locais      ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

import path from 'path';
import fs from 'fs';
import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_PATH = path.join(__dirname, 'database', 'pokeapi.db');
const IMAGES_DIR = path.join(__dirname, 'images');

let dbInstance = null;
let cachedAllRows = null;
const pokemonCache = new Map();

function getDB() {
  if (!dbInstance) {
    if (!fs.existsSync(DB_PATH)) {
      throw new Error(`Banco de dados PokeAPI não encontrado em ${DB_PATH}. Execute 'node scripts/build_db.js' primeiro.`);
    }
    dbInstance = new Database(DB_PATH, { readonly: true });
    dbInstance.pragma('journal_mode = WAL');
  }
  return dbInstance;
}

function getAllRows() {
  if (!cachedAllRows) {
    cachedAllRows = getDB().prepare('SELECT id, name FROM pokemon').all();
  }
  return cachedAllRows;
}

/**
 * Tradução de tipos para PT-BR
 */
export const TYPE_TRANSLATIONS = {
  normal: 'Normal', fire: 'Fogo', water: 'Água', electric: 'Elétrico',
  grass: 'Planta', ice: 'Gelo', fighting: 'Lutador', poison: 'Veneno',
  ground: 'Terra', flying: 'Voador', psychic: 'Psíquico', bug: 'Inseto',
  rock: 'Pedra', ghost: 'Fantasma', dragon: 'Dragão', dark: 'Sombrio',
  steel: 'Metálico', fairy: 'Fada', stellar: 'Estelar', unknown: '???'
};

/**
 * Emojis de tipos
 */
export const TYPE_EMOJIS = {
  normal: '⬜', fire: '🔥', water: '💧', electric: '⚡',
  grass: '🌿', ice: '❄️', fighting: '🥊', poison: '☠️',
  ground: '🌍', flying: '🌬️', psychic: '🔮', bug: '🐛',
  rock: '🪨', ghost: '👻', dragon: '🐉', dark: '🌑',
  steel: '⚙️', fairy: '🌸', stellar: '⭐', unknown: '❓'
};

/**
 * Calcula a distância de Levenshtein entre duas strings
 */
function levenshteinDistance(a, b) {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[m][n];
}

/**
 * Calcula pontuação de similaridade entre duas strings
 */
function calculateSimilarity(query, target) {
  const q = query.toLowerCase().trim();
  const t = target.toLowerCase().trim();
  if (q === t) return 1.0;

  const maxLen = Math.max(q.length, t.length);
  if (maxLen === 0) return 1.0;

  const dist = levenshteinDistance(q, t);
  let score = 1 - (dist / maxLen);

  if (t.startsWith(q) || q.startsWith(t)) {
    score += 0.2;
  } else if (t.includes(q) || q.includes(t)) {
    score += 0.1;
  }

  return score;
}

/**
 * Busca Pokémon por ID ou nome (com suporte a busca por aproximação/fuzzy)
 */
export function getPokemon(idOrName) {
  const db = getDB();
  let row;
  let isFuzzyMatch = false;
  let originalQuery = null;

  if (typeof idOrName === 'number' || !isNaN(Number(idOrName))) {
    row = db.prepare('SELECT * FROM pokemon WHERE id = ?').get(Number(idOrName));
  } else {
    const rawInput = String(idOrName).trim();
    originalQuery = rawInput;
    const cleanName = rawInput.toLowerCase().replace(/_/g, '-');

    // Normalização de formas regionais e termos como "alola ninetales", "ninetales alola", "alolan ninetales"
    let candidateNames = [cleanName, cleanName.replace(/\s+/g, '-')];

    if (cleanName.includes('alola')) {
      const base = cleanName.replace(/\s*alolan?\s*/g, '').trim();
      candidateNames.unshift(`${base}-alola`);
    } else if (cleanName.includes('galar')) {
      const base = cleanName.replace(/\s*galarian?\s*/g, '').trim();
      candidateNames.unshift(`${base}-galar`);
    } else if (cleanName.includes('hisui')) {
      const base = cleanName.replace(/\s*hisuian?\s*/g, '').trim();
      candidateNames.unshift(`${base}-hisui`);
    } else if (cleanName.includes('paldea')) {
      const base = cleanName.replace(/\s*paldean?\s*/g, '').trim();
      candidateNames.unshift(`${base}-paldea`);
    } else if (cleanName.includes('mega')) {
      const base = cleanName.replace(/\s*mega\s*/g, '').trim();
      candidateNames.unshift(`${base}-mega`);
    }

    // 1. Busca exata pelas variantes candidatas
    for (const cName of candidateNames) {
      row = db.prepare('SELECT * FROM pokemon WHERE lower(name) = lower(?)').get(cName);
      if (row) break;
    }

    // 2. Busca por prefixo
    if (!row) {
      for (const cName of candidateNames) {
        row = db.prepare('SELECT * FROM pokemon WHERE lower(name) LIKE lower(?) ORDER BY length(name) ASC LIMIT 1').get(`${cName}%`);
        if (row) {
          isFuzzyMatch = true;
          break;
        }
      }
    }

    // 3. Busca por substring
    if (!row) {
      for (const cName of candidateNames) {
        row = db.prepare('SELECT * FROM pokemon WHERE lower(name) LIKE lower(?) ORDER BY length(name) ASC LIMIT 1').get(`%${cName}%`);
        if (row) {
          isFuzzyMatch = true;
          break;
        }
      }
    }

    // 4. Busca por aproximação/similaridade Levenshtein
    if (!row) {
      const allRows = getAllRows();
      let bestMatch = null;
      let highestScore = -1;

      for (const p of allRows) {
        const score = calculateSimilarity(cleanName, p.name);
        if (score > highestScore) {
          highestScore = score;
          bestMatch = p;
        }
      }

      if (bestMatch) {
        row = db.prepare('SELECT * FROM pokemon WHERE id = ?').get(bestMatch.id);
        isFuzzyMatch = true;
      }
    }
  }

  if (!row) return null;

  const data = JSON.parse(row.json_data);
  const types = JSON.parse(row.types);
  const stats = JSON.parse(row.stats);
  const abilities = JSON.parse(row.abilities);
  const moves = row.moves ? JSON.parse(row.moves) : [];

  return {
    id: row.id,
    name: row.name,
    height: row.height,
    weight: row.weight,
    baseExperience: row.base_experience,
    types,
    typesTranslated: types.map(t => TYPE_TRANSLATIONS[t] || t),
    stats,
    abilities,
    moves,
    speciesId: row.species_id,
    sprites: {
      default: path.join(__dirname, row.sprite_default),
      shiny: path.join(__dirname, row.sprite_shiny),
      artworkDefault: path.join(__dirname, row.artwork_default),
      artworkShiny: path.join(__dirname, row.artwork_shiny)
    },
    isFuzzyMatch,
    originalQuery,
    rawData: data
  };
}

/**
 * Busca espécie de Pokémon por ID ou nome
 */
export function getSpecies(idOrName) {
  const db = getDB();
  let row;
  if (typeof idOrName === 'number' || !isNaN(Number(idOrName))) {
    row = db.prepare('SELECT * FROM species WHERE id = ?').get(Number(idOrName));
  } else {
    row = db.prepare('SELECT * FROM species WHERE lower(name) = lower(?)').get(String(idOrName).trim());
  }

  if (!row) {
    const poke = getPokemon(idOrName);
    if (poke && poke.speciesId) {
      row = db.prepare('SELECT * FROM species WHERE id = ?').get(poke.speciesId);
    }
  }

  if (!row) return null;

  return {
    id: row.id,
    name: row.name,
    genus: row.genus,
    flavorText: row.flavor_text,
    evolutionChainId: row.evolution_chain_id,
    habitat: row.habitat,
    generation: row.generation,
    isLegendary: Boolean(row.is_legendary),
    isMythical: Boolean(row.is_mythical),
    captureRate: row.capture_rate,
    rawData: JSON.parse(row.json_data)
  };
}

/**
 * Busca cadeia evolutiva pelo ID
 */
export function getEvolutionChain(id) {
  const db = getDB();
  const row = db.prepare('SELECT * FROM evolution_chains WHERE id = ?').get(Number(id));
  if (!row) return null;
  return JSON.parse(row.json_data);
}

/**
 * Busca tipo pelo ID ou Nome
 */
export function getType(idOrName) {
  const db = getDB();
  let row;
  if (typeof idOrName === 'number' || !isNaN(Number(idOrName))) {
    row = db.prepare('SELECT * FROM types WHERE id = ?').get(Number(idOrName));
  } else {
    row = db.prepare('SELECT * FROM types WHERE lower(name) = lower(?)').get(String(idOrName).trim());
  }
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    translatedName: TYPE_TRANSLATIONS[row.name] || row.name,
    emoji: TYPE_EMOJIS[row.name] || '',
    damageRelations: JSON.parse(row.damage_relations),
    rawData: JSON.parse(row.json_data)
  };
}

/**
 * Pesquisa Pokémon por termo parcial de busca
 */
export function searchPokemon(query, limit = 10) {
  const db = getDB();
  const rows = db.prepare(`
    SELECT id, name, types, sprite_default, artwork_default 
    FROM pokemon 
    WHERE lower(name) LIKE lower(?) OR CAST(id AS TEXT) LIKE ?
    ORDER BY id ASC
    LIMIT ?
  `).all(`%${query}%`, `%${query}%`, limit);

  return rows.map(r => ({
    id: r.id,
    name: r.name,
    types: JSON.parse(r.types),
    spritePath: path.join(__dirname, r.sprite_default),
    artworkPath: path.join(__dirname, r.artwork_default)
  }));
}

/**
 * Retorna um Pokémon aleatório
 */
export function getRandomPokemon() {
  const db = getDB();
  const countRow = db.prepare('SELECT COUNT(*) as total FROM pokemon').get();
  const randomOffset = Math.floor(Math.random() * countRow.total);
  const row = db.prepare('SELECT id FROM pokemon LIMIT 1 OFFSET ?').get(randomOffset);
  return getPokemon(row.id);
}

/**
 * Retorna o caminho absoluto do arquivo de imagem do Pokémon
 */
export function getSpritePath(id, options = { shiny: false, artwork: false }) {
  const isShiny = options.shiny || false;
  const isArtwork = options.artwork || false;

  let subFolder;
  if (isArtwork) {
    subFolder = isShiny ? path.join('official_artwork', 'shiny') : path.join('official_artwork', 'default');
  } else {
    subFolder = isShiny ? path.join('sprites', 'shiny') : path.join('sprites', 'default');
  }

  const imgPath = path.join(IMAGES_DIR, subFolder, `${id}.png`);
  return fs.existsSync(imgPath) ? imgPath : null;
}

/**
 * Retorna estatísticas gerais do banco de dados
 */
export function getDatabaseStats() {
  const db = getDB();
  const totalPokemon = db.prepare('SELECT COUNT(*) as c FROM pokemon').get().c;
  const totalSpecies = db.prepare('SELECT COUNT(*) as c FROM species').get().c;
  const totalEvoChains = db.prepare('SELECT COUNT(*) as c FROM evolution_chains').get().c;
  const totalTypes = db.prepare('SELECT COUNT(*) as c FROM types').get().c;

  return {
    totalPokemon,
    totalSpecies,
    totalEvolutionChains: totalEvoChains,
    totalTypes,
    dbPath: DB_PATH,
    imagesDir: IMAGES_DIR
  };
}

export default {
  getPokemon,
  getSpecies,
  getEvolutionChain,
  getType,
  searchPokemon,
  getRandomPokemon,
  getSpritePath,
  getDatabaseStats,
  TYPE_TRANSLATIONS,
  TYPE_EMOJIS
};
