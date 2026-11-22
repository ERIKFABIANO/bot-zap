/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║          POKÉMON MMORPG - GERENCIADOR DE TREINADORES V2         ║
 * ║  Conta GLOBAL (id único por usuário, sem group_id nos trainers) ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */
import { getDB } from './database.js';
import {profileIdentityIds,profileJid} from './profileIdentity.js';
import {
  getPokemon, getPokemonSpecies, calculateStats, generateIVs, generateEVs,
  getRandomNature, getPokemonRarity, formatPokemonName, getMovePpSync
} from './pokeapi.js';
import { addLog } from './logger.js';

const PARTY_LIMIT = 6;
const BOX_LIMIT = 300;

// ═══════════════════════════════════════════════════
// GERENCIAMENTO DE TREINADORES (CONTA GLOBAL)
// ═══════════════════════════════════════════════════

/**
 * Obtém ou cria um treinador (conta global - sem group_id)
 * groupId é mantido como parâmetro para compatibilidade, mas não é usado no trainer
 */
function getOrCreateTrainer(userId, groupId = null, name = null) {
  const db = getDB();
  let trainer = db.prepare('SELECT * FROM trainers WHERE id = ?').get(userId);
  if (!trainer) {
    const defaultSettings = JSON.stringify({
      balls: { pokeball: 15, greatball: 3 }
    });
    const initialName = (name && typeof name === 'string' && !name.includes('@')) ? name : userId.split('@')[0];
    db.prepare(`
      INSERT INTO trainers (id, name, settings, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?)
    `).run(userId, initialName, defaultSettings, Date.now(), Date.now());
    trainer = db.prepare('SELECT * FROM trainers WHERE id = ?').get(userId);
  } else if (name && typeof name === 'string' && !name.includes('@') && trainer.name !== name) {
    db.prepare('UPDATE trainers SET name = ?, updated_at = ? WHERE id = ?').run(name, Date.now(), userId);
    trainer.name = name;
  }
  return parseTrainer(trainer);
}

/**
 * Atualiza dados de um treinador
 */
function updateTrainer(userId, groupId, data) {
  const db = getDB();
  const fields = Object.keys(data).map(k => `${k} = ?`).join(', ');
  const values = Object.values(data);
  db.prepare(`UPDATE trainers SET ${fields}, updated_at = ? WHERE id = ?`)
    .run(...values, Date.now(), userId);
}

/**
 * Adiciona PokéCoins a um treinador
 */
function addCoins(userId, groupId, amount) {
  const db = getDB();
  const trainer = getOrCreateTrainer(userId);
  let finalAmount = Math.floor(amount);
  db.prepare('UPDATE trainers SET pokecoins = pokecoins + ?, updated_at = ? WHERE id = ?')
    .run(finalAmount, Date.now(), userId);
}

/**
 * Remove PokéCoins de um treinador (retorna false se insuficiente)
 */
function removeCoins(userId, groupId, amount) {
  const db = getDB();
  const trainer = getOrCreateTrainer(userId);
  if ((trainer.pokecoins || 0) < amount) return false;
  db.prepare('UPDATE trainers SET pokecoins = pokecoins - ?, updated_at = ? WHERE id = ?')
    .run(Math.floor(amount), Date.now(), userId);
  return true;
}

/**
 * Adiciona XP ao treinador e verifica level up (com bônus de Lucky Egg 2x)
 */
function addTrainerExp(userId, groupId, amount) {
  const db = getDB();
  const trainer = getOrCreateTrainer(userId);
  let finalExpGain = amount;
  // Se o treinador possui Lucky Egg no inventário especial, dobra o XP ganho!
  if (trainer.settings?.special?.lucky_egg > 0) {
    finalExpGain *= 2;
  }
  const newExp = (trainer.exp || 0) + finalExpGain;
  const newLevel = calculateTrainerLevel(newExp);
  const leveledUp = newLevel > (trainer.level || 1);
  db.prepare('UPDATE trainers SET exp = ?, level = ?, updated_at = ? WHERE id = ?')
    .run(newExp, newLevel, Date.now(), userId);
  return { leveledUp, oldLevel: trainer.level, newLevel, exp: newExp };
}

/**
 * Calcula o nível do treinador com base no XP
 */
function calculateTrainerLevel(exp) {
  return Math.min(1000, Math.floor(1 + Math.sqrt((exp || 0) / 50)));
}

/**
 * Parseia o treinador do banco de dados
 */
function parseTrainer(trainer) {
  if (!trainer) return null;
  return {
    ...trainer,
    badges: safeJSON(trainer.badges, []),
    friend_list: safeJSON(trainer.friend_list, []),
    active_party: safeJSON(trainer.active_party, []),
    achievements: safeJSON(trainer.achievements, {}),
    quests: safeJSON(trainer.quests, {}),
    settings: safeJSON(trainer.settings, {}),
    titles_unlocked: safeJSON(trainer.titles_unlocked, []),
    is_champion: Boolean(trainer.is_champion),
  };
}

function safeJSON(val, fallback) {
  if (!val) return fallback;
  try { return JSON.parse(val); } catch { return fallback; }
}

// ═══════════════════════════════════════════════════
// GERENCIAMENTO DE POKÉMON
// ═══════════════════════════════════════════════════

/**
 * Cria um novo Pokémon no banco de dados a partir de dados da PokeAPI
 */
async function createPokemon(ownerId, groupId, speciesId, options = {}) {
  const insert = await preparePokemonCreation(ownerId, groupId, speciesId, options);
  return insert();
}

/** Prepara os dados antes da transação; o retorno insere sincronicamente no banco atual. */
async function preparePokemonCreation(ownerId, groupId, speciesId, options = {}) {
  const pokeData = await getPokemon(speciesId);
  if (!pokeData) throw new Error(`Pokémon #${speciesId} não encontrado na PokeAPI`);
  return () => {
  const db = getDB();
  const level = options.level || Math.floor(Math.random() * 20) + 1;
  const isShiny = options.isShiny !== undefined ? options.isShiny : (Math.random() < 0.00122);
  const isAlpha = options.isAlpha !== undefined ? options.isAlpha : (Math.random() < 0.005);
  const rarity = options.rarity || getPokemonRarity(speciesId);
  const nature = options.nature || getRandomNature();
  const ivs = options.ivs || generateIVs(isAlpha);
  const evs = generateEVs();

  const genderRate = pokeData.gender_rate;
  let gender = 'unknown';
  if (genderRate === -1) gender = 'genderless';
  else if (genderRate === 0) gender = 'male';
  else if (genderRate === 8) gender = 'female';
  else gender = Math.random() < (genderRate / 8) ? 'female' : 'male';

  const abilities = pokeData.abilities || [];
  const nonHiddenAbilities = abilities.filter(a => a && a.ability);
  const hiddenAbilities = abilities.filter(a => a && a.is_hidden && a.ability);
  let ability = 'overgrow';
  let hasHiddenAbility = false;

  if (options.forceHiddenAbility && hiddenAbilities.length > 0 && hiddenAbilities[0]?.ability?.name) {
    ability = hiddenAbilities[0].ability.name;
    hasHiddenAbility = true;
  } else if (nonHiddenAbilities.length > 0) {
    const chosenAbility = nonHiddenAbilities[Math.floor(Math.random() * nonHiddenAbilities.length)];
    if (chosenAbility && chosenAbility.ability && chosenAbility.ability.name) {
      ability = chosenAbility.ability.name;
    }
    if (hiddenAbilities.length > 0 && hiddenAbilities[0]?.ability?.name && Math.random() < 0.1) {
      ability = hiddenAbilities[0].ability.name;
      hasHiddenAbility = true;
    }
  }

  const bsNorm = { hp: 45, attack: 45, defense: 45, special_attack: 45, special_defense: 45, speed: 45 };
  for (const stat of pokeData.stats) {
    const key = stat.stat.name;
    if (key === 'hp') bsNorm.hp = stat.base_stat;
    else if (key === 'attack') bsNorm.attack = stat.base_stat;
    else if (key === 'defense') bsNorm.defense = stat.base_stat;
    else if (key === 'special-attack') bsNorm.special_attack = stat.base_stat;
    else if (key === 'special-defense') bsNorm.special_defense = stat.base_stat;
    else if (key === 'speed') bsNorm.speed = stat.base_stat;
  }

  const stats = calculateStats(bsNorm, ivs, evs, level, nature);
  const learnedMoves = generateMovesForPokemon(pokeData, level);
  const pokemonTypes = (pokeData.types || []).map(t => typeof t === 'string' ? t : t?.type?.name).filter(Boolean);

  // Verificar party
  const party = options.forceBox ? [] : getParty(ownerId);
  const inParty = !options.forceBox && party.length < PARTY_LIMIT ? 1 : 0;
  const partySlot = inParty ? party.length : -1;

  const initialExp = Math.floor(5 * Math.pow(Math.max(1, level) - 1, 3));

  const result = db.prepare(`
    INSERT INTO pokemon (
      owner_id, species_id, species_name, level, exp, gender, nature, ability,
      hidden_ability, is_shiny, is_alpha, rarity, form, type1, type2,
      iv_hp, iv_atk, iv_def, iv_spa, iv_spd, iv_spe,
      ev_hp, ev_atk, ev_def, ev_spa, ev_spd, ev_spe,
      stat_hp, stat_atk, stat_def, stat_spa, stat_spd, stat_spe,
      current_hp, happiness, friendship, moves, caught_at,
      caught_in, caught_biome, caught_weather, caught_group, original_trainer,
      in_party, party_slot, in_box
    ) VALUES (
      ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?,
      ?, ?, ?
    )
  `).run(
    ownerId, speciesId, pokeData.name, level, initialExp, gender, nature, ability,
    hasHiddenAbility ? 1 : 0, isShiny ? 1 : 0, isAlpha ? 1 : 0, rarity, options.form || 'default', pokemonTypes[0] || 'normal', pokemonTypes[1] || null,
    ivs.hp, ivs.atk, ivs.def, ivs.spa, ivs.spd, ivs.spe,
    evs.hp, evs.atk, evs.def, evs.spa, evs.spd, evs.spe,
    stats.hp, stats.atk, stats.def, stats.spa, stats.spd, stats.spe,
    stats.hp, 70, 70, JSON.stringify(learnedMoves), Date.now(),
    options.caughtIn || 'pokeball', options.caughtBiome || 'floresta',
    options.caughtWeather || 'limpo', groupId || null, ownerId,
    inParty, partySlot, inParty ? 0 : 1
  );

  const newPokemon = db.prepare('SELECT * FROM pokemon WHERE id = ?').get(result.lastInsertRowid);

  // Registrar na Pokédex (global)
  try {
    db.prepare(`
      INSERT INTO pokedex (trainer_id, species_id, species_name)
      VALUES (?, ?, ?)
      ON CONFLICT(trainer_id, species_id) DO UPDATE SET times_caught = times_caught + 1
    `).run(ownerId, speciesId, pokeData.name);
  } catch (e) { /* ignore */ }

  // Atualizar contadores
  db.prepare(`UPDATE trainers SET
    total_catches = total_catches + 1,
    total_shinies = total_shinies + ?,
    total_legendaries = total_legendaries + ?,
    updated_at = ?
    WHERE id = ?`).run(
    isShiny ? 1 : 0,
    ['lendario', 'mitico'].includes(rarity) ? 1 : 0,
    Date.now(), ownerId
  );

  return parsePokemon(newPokemon);
  };
}

/**
 * Obtém todos os Pokémon de um treinador
 */
function getTrainerPokemon(ownerId, groupId = null, filter = {}) {
  const db = getDB();
  let query = 'SELECT * FROM pokemon WHERE owner_id = ?';
  const params = [ownerId];

  if (filter.inParty) { query += ' AND in_party = 1'; }
  if (filter.inBox) { query += ' AND in_box = 1'; }
  if (filter.isShiny) { query += ' AND is_shiny = 1'; }
  if (filter.speciesId) { query += ' AND species_id = ?'; params.push(filter.speciesId); }

  query += ' ORDER BY caught_at DESC';
  if (filter.limit) { query += ` LIMIT ${filter.limit}`; }

  return db.prepare(query).all(...params).map(parsePokemon);
}

/**
 * Obtém um Pokémon específico pelo ID
 */
function getPokemonById(pokemonId) {
  try {
    const db = getDB();
    const p = db.prepare('SELECT * FROM pokemon WHERE id = ?').get(pokemonId);
    return p ? parsePokemon(p) : null;
  } catch (e) {
    console.error('Erro em getPokemonById:', e.message);
    return null;
  }
}

/**
 * Obtém o time ativo de um treinador (conta global)
 */
function getParty(ownerId, groupId = null) {
  try {
    const db = getDB();
    return db.prepare('SELECT * FROM pokemon WHERE owner_id = ? AND in_party = 1 ORDER BY party_slot ASC')
      .all(ownerId).map(parsePokemon);
  } catch (e) {
    console.error('Erro em getParty:', e.message);
    return [];
  }
}

/**
 * Obtém os Pokémon armazenados no box do treinador
 */
function getBox(ownerId, groupId = null, page = 1, limit = 20, search = '', filters = {}) {
  try {
    const db = getDB();
    const safePage = Math.max(1, Number(page) || 1);
    const safeLimit = Math.max(1, Math.min(50, Number(limit) || 20));
    const offset = (safePage - 1) * safeLimit;
    const normalizedSearch = String(search || '').trim().toLowerCase();
    const clauses = ['owner_id = ?', 'in_box = 1'];
    const params = [ownerId];
    if (normalizedSearch) {
      clauses.push('(LOWER(species_name) LIKE ? OR CAST(id AS TEXT) = ?)');
      params.push(`%${normalizedSearch}%`, normalizedSearch);
    }
    if (filters.type) {
      clauses.push('(LOWER(type1) = ? OR LOWER(type2) = ?)');
      params.push(String(filters.type).toLowerCase(), String(filters.type).toLowerCase());
    }
    if (filters.rarity) {
      clauses.push('LOWER(rarity) = ?');
      params.push(String(filters.rarity).toLowerCase());
    }
    if (filters.shiny) clauses.push('is_shiny = 1');
    if (filters.alpha) clauses.push('COALESCE(is_alpha, 0) = 1');
    if (filters.favorite) clauses.push('is_favorite = 1');
    if (Number.isFinite(filters.minLevel)) { clauses.push('level >= ?'); params.push(filters.minLevel); }
    if (Number.isFinite(filters.maxLevel)) { clauses.push('level <= ?'); params.push(filters.maxLevel); }

    const sortMap = {
      recente: 'caught_at DESC', antigo: 'caught_at ASC',
      nivel: 'level DESC, species_name ASC', nivel_asc: 'level ASC, species_name ASC',
      nome: 'species_name COLLATE NOCASE ASC', id: 'id ASC', raridade: 'rarity DESC, level DESC'
    };
    const orderBy = sortMap[filters.sort] || sortMap.recente;
    params.push(safeLimit, offset);
    return db.prepare(`SELECT * FROM pokemon WHERE ${clauses.join(' AND ')} ORDER BY ${orderBy} LIMIT ? OFFSET ?`)
      .all(...params).map(parsePokemon);
  } catch (e) {
    console.error('Erro em getBox:', e.message);
    return [];
  }
}

/**
 * Obtém o Pokémon líder (slot 0 da party, priorizando o primeiro vivo HP > 0)
 */
function getLeadPokemon(ownerId, groupId = null) {
  try {
    const db = getDB();
    const party = db.prepare('SELECT * FROM pokemon WHERE owner_id = ? AND in_party = 1 ORDER BY party_slot ASC')
      .all(ownerId).map(parsePokemon);
    if (!party || party.length === 0) return null;
    const aliveLead = party.find(p => p && p.current_hp > 0);
    return aliveLead || party[0];
  } catch (e) {
    console.error('Erro em getLeadPokemon:', e.message);
    return null;
  }
}

/**
 * Adiciona um Pokémon à party
 */
function addToParty(pokemonId, ownerId, groupId = null) {
  const db = getDB();
  const party = getParty(ownerId);
  if (party.length >= PARTY_LIMIT) return { success: false, reason: 'party_full' };
  const slot = party.length;
  db.prepare('UPDATE pokemon SET in_party = 1, in_box = 0, party_slot = ? WHERE id = ? AND owner_id = ?')
    .run(slot, pokemonId, ownerId);
  return { success: true, slot };
}

/**
 * Remove um Pokémon da party e manda para o box
 */
function removeFromParty(pokemonId, ownerId, groupId = null) {
  const db = getDB();
  db.prepare('UPDATE pokemon SET in_party = 0, in_box = 1, party_slot = -1 WHERE id = ? AND owner_id = ?')
    .run(pokemonId, ownerId);
  const party = getParty(ownerId);
  party.forEach((p, idx) => {
    db.prepare('UPDATE pokemon SET party_slot = ? WHERE id = ?').run(idx, p.id);
  });
}

/**
 * Define o Pokémon líder
 */
function setLeadPokemon(pokemonId, ownerId, groupId = null) {
  const db = getDB();
  const party = getParty(ownerId);
  const target = party.find(p => p.id === pokemonId);
  if (!target) return false;
  const newOrder = [target, ...party.filter(p => p.id !== pokemonId)];
  newOrder.forEach((p, idx) => {
    db.prepare('UPDATE pokemon SET party_slot = ? WHERE id = ?').run(idx, p.id);
  });
  return true;
}

/**
 * Solta um Pokémon (remove permanentemente)
 */
function releasePokemon(pokemonId, ownerId) {
  const db = getDB();
  const p = getPokemonById(pokemonId);
  if (!p || p.owner_id !== ownerId) return false;
  db.prepare('DELETE FROM pokemon WHERE id = ? AND owner_id = ?').run(pokemonId, ownerId);
  return true;
}

/**
 * Atualiza dados de um Pokémon
 */
function updatePokemon(pokemonId, data) {
  const db = getDB();
  const fields = Object.keys(data).map(k => `${k} = ?`).join(', ');
  const values = Object.values(data);
  db.prepare(`UPDATE pokemon SET ${fields} WHERE id = ?`).run(...values, pokemonId);
}

/**
 * Cura um Pokémon (restaura HP e status)
 */
function healPokemon(pokemonId) {
  const db = getDB();
  const p = getPokemonById(pokemonId);
  if (!p) return false;
  db.prepare("UPDATE pokemon SET current_hp = stat_hp, status_condition = 'none' WHERE id = ?").run(pokemonId);
  const moves = p.moves.map(m => ({ ...m, pp: m.maxPp }));
  db.prepare('UPDATE pokemon SET moves = ? WHERE id = ?').run(JSON.stringify(moves), pokemonId);
  return true;
}

/**
 * Ajuste administrativo (dono): define nível e/ou IVs (por atributo, 0–31) e
 * recalcula os atributos pelas regras do jogo. Quem chama deve registrar o
 * ajuste no log (ver `!pokedono ajustarpoke`). Retorna o antes e o depois.
 */
async function adminAdjustPokemon(pokemonId, { level, ivs: ivChanges = {} } = {}) {
  const db = getDB();
  const p = getPokemonById(pokemonId);
  if (!p) return null;
  const newLevel = Number.isInteger(level) ? Math.max(1, Math.min(100, level)) : p.level;
  const pokeData = await getPokemon(p.species_id).catch(() => null);
  if (!pokeData) throw new Error('Não foi possível carregar os dados da espécie.');
  const keyMap = { hp: 'hp', attack: 'attack', defense: 'defense', 'special-attack': 'special_attack', 'special-defense': 'special_defense', speed: 'speed' };
  const bsNorm = { hp: 45, attack: 45, defense: 45, special_attack: 45, special_defense: 45, speed: 45 };
  for (const stat of pokeData.stats) if (keyMap[stat.stat.name]) bsNorm[keyMap[stat.stat.name]] = stat.base_stat;
  const ivs = { hp: p.iv_hp, atk: p.iv_atk, def: p.iv_def, spa: p.iv_spa, spd: p.iv_spd, spe: p.iv_spe };
  for (const [stat, value] of Object.entries(ivChanges)) {
    if (stat in ivs && Number.isInteger(value)) ivs[stat] = Math.max(0, Math.min(31, value));
  }
  const evs = { hp: p.ev_hp, atk: p.ev_atk, def: p.ev_def, spa: p.ev_spa, spd: p.ev_spd, spe: p.ev_spe };
  const stats = calculateStats(bsNorm, ivs, evs, newLevel, p.nature);
  // Mesma curva do jogo: exp acumulado do nível L = 5 * (L - 1)^3.
  const exp = newLevel === p.level ? (Number(p.exp) || 0) : 5 * Math.pow(newLevel - 1, 3);
  db.prepare(`UPDATE pokemon SET level = ?, exp = ?, iv_hp = ?, iv_atk = ?, iv_def = ?, iv_spa = ?, iv_spd = ?, iv_spe = ?,
    stat_hp = ?, stat_atk = ?, stat_def = ?, stat_spa = ?, stat_spd = ?, stat_spe = ?, current_hp = ? WHERE id = ?`)
    .run(newLevel, exp, ivs.hp, ivs.atk, ivs.def, ivs.spa, ivs.spd, ivs.spe,
      stats.hp, stats.atk, stats.def, stats.spa, stats.spd, stats.spe, stats.hp, pokemonId);
  const pick = x => ({ level: x.level, ivs: [x.iv_hp, x.iv_atk, x.iv_def, x.iv_spa, x.iv_spd, x.iv_spe], stats: [x.stat_hp, x.stat_atk, x.stat_def, x.stat_spa, x.stat_spd, x.stat_spe] });
  return { pokemon: p, before: pick(p), after: pick(getPokemonById(pokemonId)) };
}

/**
 * Retorna dados detalhados de XP e próximo nível do Pokémon
 * Fórmula do jogo: level = Math.floor(1 + Math.cbrt(exp / 5))
 * Logo, exp acumulado para o nível L é: 5 * (L - 1)^3
 */
function getPokemonXpInfo(level, exp = 0) {
  const currentLvl = Math.max(1, Math.min(100, Number(level) || 1));
  const currentExp = Math.max(0, Number(exp) || 0);

  if (currentLvl >= 100) {
    const maxExp = 5 * Math.pow(99, 3);
    return {
      currentLevel: 100,
      currentExp,
      nextLevelExp: maxExp,
      expNeededForNextLevel: 0,
      remainingExp: 0,
      isMaxLevel: true,
      formattedText: `${currentExp}/${maxExp} (Nível Máximo)`
    };
  }

  const nextLevelTotalExp = 5 * Math.pow(currentLvl, 3);
  const remainingExp = Math.max(0, nextLevelTotalExp - currentExp);

  return {
    currentLevel: currentLvl,
    currentExp,
    nextLevelExp: nextLevelTotalExp,
    remainingExp,
    isMaxLevel: false,
    formattedText: `${currentExp}/${nextLevelTotalExp} (Faltam ${remainingExp} XP p/ Nv.${currentLvl + 1})`
  };
}

/**
 * Adiciona XP a um Pokémon e verifica level up
 */
async function addPokemonExp(pokemonId, expAmount) {
  const db = getDB();
  const p = getPokemonById(pokemonId);
  if (!p) return null;

  const trainer = db.prepare('SELECT settings FROM trainers WHERE id = ?').get(p.owner_id);
  const settings = JSON.parse(trainer?.settings || '{}');
  let finalExpGain = expAmount;

  // Se o treinador possui Lucky Egg no inventário especial, dobra o XP do Pokémon!
  if (settings.special?.lucky_egg > 0) {
    finalExpGain *= 2;
  }

  const newExp = (p.exp || 0) + finalExpGain;
  const newLevel = Math.min(100, Math.floor(1 + Math.cbrt(newExp / 5)));
  const leveledUp = newLevel > p.level;

  if (leveledUp) {
    const pokeData = await getPokemon(p.species_id).catch(() => null);
    if (pokeData) {
      const bsNorm = { hp: 45, attack: 45, defense: 45, special_attack: 45, special_defense: 45, speed: 45 };
      for (const stat of pokeData.stats) {
        const key = stat.stat.name;
        if (key === 'hp') bsNorm.hp = stat.base_stat;
        else if (key === 'attack') bsNorm.attack = stat.base_stat;
        else if (key === 'defense') bsNorm.defense = stat.base_stat;
        else if (key === 'special-attack') bsNorm.special_attack = stat.base_stat;
        else if (key === 'special-defense') bsNorm.special_defense = stat.base_stat;
        else if (key === 'speed') bsNorm.speed = stat.base_stat;
      }
      const ivs = { hp: p.iv_hp, atk: p.iv_atk, def: p.iv_def, spa: p.iv_spa, spd: p.iv_spd, spe: p.iv_spe };
      const evs = { hp: p.ev_hp, atk: p.ev_atk, def: p.ev_def, spa: p.ev_spa, spd: p.ev_spd, spe: p.ev_spe };
      const stats = calculateStats(bsNorm, ivs, evs, newLevel, p.nature);
      const hpDiff = stats.hp - p.stat_hp;
      db.prepare(`UPDATE pokemon SET level = ?, exp = ?, stat_hp = ?, stat_atk = ?, stat_def = ?,
        stat_spa = ?, stat_spd = ?, stat_spe = ?, current_hp = current_hp + ? WHERE id = ?`)
        .run(newLevel, newExp, stats.hp, stats.atk, stats.def, stats.spa, stats.spd, stats.spe, hpDiff, pokemonId);
    }
  } else {
    db.prepare('UPDATE pokemon SET exp = ? WHERE id = ?').run(newExp, pokemonId);
  }

  const xpInfo = getPokemonXpInfo(newLevel, newExp);

  return {
    leveledUp,
    oldLevel: p.level,
    newLevel,
    exp: newExp,
    expGained: finalExpGain,
    nextLevelExp: xpInfo.nextLevelExp,
    remainingExp: xpInfo.remainingExp,
    isMaxLevel: xpInfo.isMaxLevel
  };
}

/**
 * Parseia um Pokémon do banco de dados
 */
function parsePokemon(p) {
  if (!p) return null;
  let moves = safeJSON(p.moves, []);

  if (!Array.isArray(moves) || moves.length <= 1) {
    moves = generateMovesForPokemon({ species_name: p.species_name, species_id: p.species_id, types: [p.type1, p.type2].filter(Boolean) }, p.level || 1);
    try {
      const db = getDB();
      db.prepare('UPDATE pokemon SET moves = ? WHERE id = ?').run(JSON.stringify(moves), p.id);
    } catch (e) {}
  }

  // Auto-reparar Pokémon que não estão na party nem na box (se não estiverem no mercado, pets ou trocas)
  if (!p.in_party && !p.in_box) {
    try {
      const db = getDB();
      let isBusy = false;

      // 1. Checar mercado
      const isListed = db.prepare('SELECT COUNT(*) as c FROM market_listings WHERE pokemon_id = ? AND status = ?')
        .get(p.id, 'active')?.c > 0;
      if (isListed) isBusy = true;

      // 2. Checar se é Pet
      if (!isBusy) {
        try {
          const isPet = db.prepare('SELECT COUNT(*) as c FROM pokemon_pets WHERE pokemon_id = ?')
            .get(p.id)?.c > 0;
          if (isPet) isBusy = true;
        } catch (e) {}
      }

      // 3. Checar trocas ativas
      if (!isBusy) {
        try {
          const isTrading = db.prepare('SELECT COUNT(*) as c FROM trade_sessions WHERE (p1_pokemon_id = ? OR p2_pokemon_id = ?) AND status = ?')
            .get(p.id, p.id, 'active')?.c > 0;
          if (isTrading) isBusy = true;
        } catch (e) {}
      }

      if (!isBusy) {
        db.prepare('UPDATE pokemon SET in_box = 1 WHERE id = ?').run(p.id);
        p.in_box = 1;
      }
    } catch (e) {}
  }

  // Auto-reparar e garantir raridade verdadeira do Pokémon
  const computedRarity = getPokemonRarity(p.species_id);
  const rarity = (!p.rarity || (p.rarity === 'comum' && computedRarity !== 'comum')) ? computedRarity : p.rarity;

  return {
    ...p,
    rarity,
    moves,
    is_shiny: Boolean(p.is_shiny),
    is_alpha: Boolean(p.is_alpha),
    is_mega: Boolean(p.is_mega),
    is_gigantamax: Boolean(p.is_gigantamax),
    is_tera: Boolean(p.is_tera),
    hidden_ability: Boolean(p.hidden_ability),
    in_party: Boolean(p.in_party),
    in_box: Boolean(p.in_box),
    is_favorite: Boolean(p.is_favorite)
  };
}

/**
 * Conta o total de Pokémon de um treinador
 */
function countPokemon(ownerId, groupId = null) {
  const db = getDB();
  return db.prepare('SELECT COUNT(*) as c FROM pokemon WHERE owner_id = ?').get(ownerId).c;
}

/**
 * Conta o total de Pokémon no box de um treinador
 */
function countBoxPokemon(ownerId, groupId = null, search = '', filters = {}) {
  const db = getDB();
  const normalizedSearch = String(search || '').trim().toLowerCase();
  const clauses = ['owner_id = ?', 'in_box = 1'];
  const params = [ownerId];
  if (normalizedSearch) { clauses.push('(LOWER(species_name) LIKE ? OR CAST(id AS TEXT) = ?)'); params.push(`%${normalizedSearch}%`, normalizedSearch); }
  if (filters.type) { clauses.push('(LOWER(type1) = ? OR LOWER(type2) = ?)'); params.push(String(filters.type).toLowerCase(), String(filters.type).toLowerCase()); }
  if (filters.rarity) { clauses.push('LOWER(rarity) = ?'); params.push(String(filters.rarity).toLowerCase()); }
  if (filters.shiny) clauses.push('is_shiny = 1');
  if (filters.alpha) clauses.push('COALESCE(is_alpha, 0) = 1');
  if (filters.favorite) clauses.push('is_favorite = 1');
  if (Number.isFinite(filters.minLevel)) { clauses.push('level >= ?'); params.push(filters.minLevel); }
  if (Number.isFinite(filters.maxLevel)) { clauses.push('level <= ?'); params.push(filters.maxLevel); }
  return db.prepare(`SELECT COUNT(*) as c FROM pokemon WHERE ${clauses.join(' AND ')}`).get(...params).c;
}

/**
 * Verifica se o treinador já capturou uma espécie
 */
function hasCaughtSpecies(ownerId, groupId, speciesId) {
  const db = getDB();
  return db.prepare('SELECT COUNT(*) as c FROM pokemon WHERE owner_id = ? AND species_id = ?')
    .get(ownerId, speciesId).c > 0;
}

/**
 * Obtém a Pokédex de um treinador (espécies únicas)
 */
function getPokedex(ownerId, groupId = null) {
  const db = getDB();
  return db.prepare('SELECT DISTINCT species_id, species_name FROM pokedex WHERE trainer_id = ? ORDER BY species_id ASC')
    .all(ownerId);
}

/**
 * Ranking de treinadores (global)
 */
function getLeaderboard(groupId, type = 'catches', limit = 10) {
  const db = getDB();
  const orderMap = {
    catches: 'total_catches',
    level: 'level',
    shinies: 'total_shinies',
    pvp: 'pvp_rating',
    coins: 'pokecoins',
    elo: 'elo'
  };
  const orderBy = orderMap[type] || 'total_catches';
  return db.prepare(`SELECT * FROM trainers ORDER BY ${orderBy} DESC LIMIT ?`)
    .all(limit).map(parseTrainer);
}

const TYPE_MOVES_POOL = {
  fire: ['flamethrower', 'fire-blast', 'ember', 'fire-spin', 'fire-punch', 'flare-blitz', 'overheat', 'flame-charge'],
  water: ['surf', 'hydro-pump', 'water-gun', 'water-pulse', 'waterfall', 'aqua-tail', 'bubble-beam', 'scald'],
  electric: ['thunderbolt', 'thunder', 'thunder-shock', 'spark', 'wild-charge', 'discharge', 'thunder-punch', 'volt-tackle'],
  grass: ['energy-ball', 'solar-beam', 'razor-leaf', 'vine-whip', 'seed-bomb', 'giga-drain', 'leaf-blade', 'leaf-storm'],
  ice: ['ice-beam', 'blizzard', 'ice-punch', 'ice-shard', 'icicle-crash', 'aurora-beam', 'freeze-dry', 'powder-snow'],
  fighting: ['close-combat', 'karate-chop', 'brick-break', 'aura-sphere', 'mach-punch', 'drain-punch', 'superpower', 'focus-blast'],
  poison: ['sludge-bomb', 'poison-jab', 'gunk-shot', 'sludge-wave', 'acid', 'poison-sting', 'toxic', 'venoshock'],
  ground: ['earthquake', 'earth-power', 'bulldoze', 'dig', 'mud-slap', 'scorch-sands', 'drill-run'],
  flying: ['air-slash', 'brave-bird', 'fly', 'hurricane', 'wing-attack', 'aerial-ace', 'gust', 'roost'],
  psychic: ['psychic', 'psyshock', 'confusion', 'psybeam', 'future-sight', 'zen-headbutt', 'extrasensory'],
  bug: ['bug-buzz', 'x-scissor', 'megahorn', 'signal-beam', 'leech-life', 'struggle-bug', 'bug-bite'],
  rock: ['rock-slide', 'stone-edge', 'rock-throw', 'power-gem', 'ancient-power', 'rock-tomb', 'head-smash'],
  ghost: ['shadow-ball', 'shadow-claw', 'shadow-sneak', 'hex', 'phantom-force', 'night-shade', 'ominous-wind'],
  dragon: ['dragon-claw', 'dragon-pulse', 'outrage', 'draco-meteor', 'dragon-breath', 'dragon-rage', 'dragon-tail'],
  dark: ['crunch', 'dark-pulse', 'bite', 'foul-play', 'night-slash', 'sucker-punch', 'payback', 'knock-off'],
  steel: ['iron-head', 'flash-cannon', 'steel-wing', 'meteor-mash', 'iron-tail', 'metal-claw', 'smart-strike'],
  fairy: ['moonblast', 'dazzling-gleam', 'play-rough', 'disarming-voice', 'draining-kiss', 'spirit-break'],
  normal: ['tackle', 'quick-attack', 'body-slam', 'slash', 'hyper-beam', 'double-edge', 'take-down', 'headbutt', 'scratch', 'swift']
};

/**
 * Gera 4 movimentos autênticos e variados para um Pokémon com base nos seus tipos, moves aprendidos e nível
 */
function generateMovesForPokemon(pokeData, level = 1) {
  let types = [];
  if (pokeData?.types) {
    types = pokeData.types.map(t => typeof t === 'string' ? t.toLowerCase() : (t.type?.name || 'normal').toLowerCase());
  }
  if (types.length === 0) types = ['normal'];

  const primaryType = types[0] || 'normal';
  const secondaryType = types[1] || null;

  let availableMoves = [];
  if (Array.isArray(pokeData?.moves)) {
    availableMoves = pokeData.moves.map(m => typeof m === 'string' ? m : (m.move?.name || m.name)).filter(Boolean);
  }

  const selectedMoves = [];
  const addMove = (moveName) => {
    if (!moveName) return false;
    const clean = String(moveName).toLowerCase().trim();
    if (!selectedMoves.some(m => m.name === clean)) {
      const pp = getMovePpSync(clean);
      selectedMoves.push({ name: clean, pp, maxPp: pp });
      return true;
    }
    return false;
  };

  // 1. Filtrar ataques STAB do tipo primário presentes no movepool do Pokémon
  const primaryPool = TYPE_MOVES_POOL[primaryType] || TYPE_MOVES_POOL.normal;
  const availPrimary = primaryPool.filter(m => availableMoves.includes(m));
  for (const m of availPrimary) {
    if (selectedMoves.length >= 2) break;
    addMove(m);
  }
  for (const m of primaryPool) {
    if (selectedMoves.length >= 2) break;
    addMove(m);
  }

  // 2. Filtrar ataques STAB do tipo secundário
  if (secondaryType && TYPE_MOVES_POOL[secondaryType]) {
    const secondaryPool = TYPE_MOVES_POOL[secondaryType];
    const availSecondary = secondaryPool.filter(m => availableMoves.includes(m));
    for (const m of availSecondary) {
      if (selectedMoves.length >= 3) break;
      addMove(m);
    }
    for (const m of secondaryPool) {
      if (selectedMoves.length >= 3) break;
      addMove(m);
    }
  }

  // 3. Outros movimentos disponíveis do Pokémon
  for (const m of availableMoves) {
    if (selectedMoves.length >= 4) break;
    for (const poolKey in TYPE_MOVES_POOL) {
      if (TYPE_MOVES_POOL[poolKey].includes(m)) {
        addMove(m);
        break;
      }
    }
  }

  // 4. Preencher com pool fallback até ter 4 movimentos
  const fallbackPool = [
    ...primaryPool,
    ...(secondaryType && TYPE_MOVES_POOL[secondaryType] ? TYPE_MOVES_POOL[secondaryType] : []),
    ...TYPE_MOVES_POOL.normal
  ];
  for (const m of fallbackPool) {
    if (selectedMoves.length >= 4) break;
    addMove(m);
  }

  return selectedMoves.slice(0, 4);
}

/**
 * Registra uma curtida em um perfil de treinador
 */
function likeProfile(targetId, likerId) {
  targetId=profileJid(targetId);likerId=profileJid(likerId);
  if(!targetId||!likerId)return {success:false,message:'❌ Identificador do treinador inválido.'};
  const targets=profileIdentityIds(targetId),likers=profileIdentityIds(likerId);
  if(targets.some(id=>likers.includes(id)))return {success:false,message:'❌ Você não pode curtir seu próprio perfil!'};
  const db=getDB();
  try{
    return db.transaction(()=>{
      if(hasLikedProfile(targetId,likerId))return {success:false,count:getProfileLikesCount(targetId),message:'⚠️ Você já curtiu o perfil deste treinador!'};
      db.prepare('INSERT INTO profile_likes(target_id,liker_id,created_at) VALUES(?,?,?)').run(targetId,likerId,Date.now());
      return {success:true,count:getProfileLikesCount(targetId),message:'❤️ Você curtiu o perfil do treinador com sucesso!'};
    }).immediate();
  }catch(error){
    console.error('[Profile Likes] Não foi possível gravar a curtida:',error.code||error.name);
    return {success:false,message:'⚠️ Não foi possível registrar a curtida agora. Tente novamente.'};
  }
}
function getProfileLikesCount(targetId) {
  const ids=profileIdentityIds(targetId);if(!ids.length)return 0;
  const placeholders=ids.map(()=>'?').join(',');
  const row=getDB().prepare('SELECT COUNT(DISTINCT CASE WHEN a.peer_id<l.liker_id THEN a.peer_id ELSE l.liker_id END) c FROM profile_likes l LEFT JOIN profile_jid_aliases a ON a.jid=l.liker_id WHERE l.target_id IN ('+placeholders+') AND l.liker_id NOT IN ('+placeholders+')').get(...ids,...ids);
  return row?.c||0;
}
function hasLikedProfile(targetId, likerId) {
  const targets=profileIdentityIds(targetId),likers=profileIdentityIds(likerId);
  if(!targets.length||!likers.length)return false;
  return Boolean(getDB().prepare('SELECT 1 FROM profile_likes WHERE target_id IN ('+targets.map(()=>'?').join(',')+') AND liker_id IN ('+likers.map(()=>'?').join(',')+') LIMIT 1').get(...targets,...likers));
}


/**
 * Obtém a quantidade total de espécies registradas na Pokédex do treinador
 */
function getPokedexCount(ownerId) {
  try {
    const db = getDB();
    // Só conta espécies da Pokédex nacional (1–1025): Megas e formas (id > 10000), enviadas
    // pelo dono, não podem inflar o progresso acima do total.
    const dexRow = db.prepare('SELECT COUNT(DISTINCT species_id) as c FROM pokedex WHERE trainer_id = ? AND species_id <= 1025').get(ownerId);
    let count = dexRow ? dexRow.c : 0;
    const pokeRow = db.prepare('SELECT COUNT(DISTINCT species_id) as c FROM pokemon WHERE owner_id = ? AND species_id <= 1025').get(ownerId);
    if (pokeRow && pokeRow.c > count) {
      count = pokeRow.c;
    }
    return count;
  } catch {
    return 0;
  }
}

export {
  getOrCreateTrainer, updateTrainer, addCoins, removeCoins, addTrainerExp,
  calculateTrainerLevel, parseTrainer, parsePokemon, safeJSON,
  createPokemon, preparePokemonCreation, getTrainerPokemon, generateMovesForPokemon,
  getPokemonById, getParty, getBox, getLeadPokemon,
  addToParty, removeFromParty, setLeadPokemon, releasePokemon,
  updatePokemon, healPokemon, addPokemonExp, getPokemonXpInfo, adminAdjustPokemon,
  countPokemon, countBoxPokemon, hasCaughtSpecies, getPokedex, getPokedexCount, getLeaderboard,
  likeProfile, getProfileLikesCount, hasLikedProfile,
  PARTY_LIMIT, BOX_LIMIT
};
