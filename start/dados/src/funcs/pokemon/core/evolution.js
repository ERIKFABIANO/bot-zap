/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║          POKÉMON MMORPG - SISTEMA DE EVOLUÇÃO                  ║
 * ║  Suporte completo a todas as evoluções dos jogos (Nível, Pedras, Troca) ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

import { getDB } from './database.js';
import { getPokemon, getPokemonSpecies, getEvolutionChain, calculateStats, formatPokemonName, getPokemonRarity } from './pokeapi.js';
import { updatePokemon, getPokemonById, addPokemonExp, generateMovesForPokemon } from './trainer.js';
import { addLog, LOG_TYPES } from './logger.js';

// Mapeamento de pedras e aliases para os itens do inventário
const STONE_MAP = {
  'fire-stone': 'fire_stone',
  'fire': 'fire_stone',
  'fire_stone': 'fire_stone',

  'water-stone': 'water_stone',
  'water': 'water_stone',
  'water_stone': 'water_stone',

  'thunder-stone': 'thunder_stone',
  'thunder': 'thunder_stone',
  'thunder_stone': 'thunder_stone',

  'leaf-stone': 'leaf_stone',
  'leaf': 'leaf_stone',
  'leaf_stone': 'leaf_stone',

  'moon-stone': 'moon_stone',
  'moon': 'moon_stone',
  'moon_stone': 'moon_stone',

  'sun-stone': 'sun_stone',
  'sun': 'sun_stone',
  'sun_stone': 'sun_stone',

  'ice-stone': 'ice_stone',
  'ice': 'ice_stone',
  'ice_stone': 'ice_stone',

  'dawn-stone': 'dawn_stone',
  'dawn': 'dawn_stone',
  'dawn_stone': 'dawn_stone',

  'dusk-stone': 'dusk_stone',
  'dusk': 'dusk_stone',
  'dusk_stone': 'dusk_stone',

  'shiny-stone': 'shiny_stone',
  'shiny': 'shiny_stone',
  'shiny_stone': 'shiny_stone',

  'oval-stone': 'oval_stone',
  'oval': 'oval_stone',
  'oval_stone': 'oval_stone'
};

/**
 * Verifica se um Pokémon pode evoluir e retorna as condições ou motivos detalhados de falha
 */
async function checkEvolutionConditions(pokemon, trainer, options = {}) {
  const speciesData = await getPokemonSpecies(pokemon.species_id || pokemon.species_name);
  const chainIdOrUrl = speciesData?.evolutionChainId || speciesData?.evolution_chain?.url || speciesData?.rawData?.evolution_chain?.url;

  if (!chainIdOrUrl) {
    return { possible: false, reason: 'Dados evolutivos da espécie não foram encontrados.' };
  }

  const chainData = await getEvolutionChain(chainIdOrUrl);
  if (!chainData || !chainData.chain) {
    return { possible: false, reason: 'Dados da cadeia de evolução não foram encontrados.' };
  }

  // Encontrar o Pokémon na cadeia evolutiva
  const evolutions = findEvolutions(chainData.chain, pokemon.species_name);
  if (!evolutions || evolutions.length === 0) {
    return {
      possible: false,
      reason: `*${formatPokemonName(pokemon.species_name)}* já está em sua forma final e não possui mais evoluções!`
    };
  }

  const reasons = [];

  // Verificar cada possível evolução na cadeia
  for (const evo of evolutions) {
    const canEvolve = checkSingleEvolution(pokemon, trainer, evo, options);
    if (canEvolve.possible) {
      return { ...canEvolve, targetSpecies: evo.species.name };
    }
    if (canEvolve.reason) {
      const targetName = formatPokemonName(evo.species.name);
      reasons.push(`• *Evolução para ${targetName}*:\n  ${canEvolve.reason}`);
    }
  }

  return {
    possible: false,
    reasons: reasons.length > 0 ? reasons : ['Requisitos de evolução não atendidos.']
  };
}

/**
 * Encontra as evoluções disponíveis para um Pokémon na cadeia
 */
function findEvolutions(chain, speciesName) {
  if (!chain || !chain.species) return null;

  const currentClean = speciesName.toLowerCase().trim();
  const currentBase = currentClean.split('-')[0];
  const chainName = chain.species.name.toLowerCase().trim();
  const chainBase = chainName.split('-')[0];

  if (chainName === currentClean || chainBase === currentBase) {
    return chain.evolves_to;
  }

  if (chain.evolves_to && Array.isArray(chain.evolves_to)) {
    for (const evo of chain.evolves_to) {
      const found = findEvolutions(evo, speciesName);
      if (found) return found;
    }
  }
  return null;
}

/**
 * Verifica uma única condição de evolução
 */
function checkSingleEvolution(pokemon, trainer, evoChain, options = {}) {
  const details = evoChain.evolution_details?.[0];
  if (!details) return { possible: false, reason: 'Sem detalhes de evolução.' };

  const trigger = details.trigger?.name;
  const hour = new Date().getHours();
  const isDay = hour >= 6 && hour < 20;

  // Normalizar item usado nas opções
  const rawUsedItem = options.usedItem ? String(options.usedItem).toLowerCase().trim() : null;
  const normalizedUsedItem = rawUsedItem ? (STONE_MAP[rawUsedItem] || rawUsedItem.replace(/-/g, '_')) : null;

  // 1. Evolução por nível / condição
  if (trigger === 'level-up') {
    const unmet = [];

    if (details.min_level && pokemon.level < details.min_level) {
      unmet.push(`📈 *Nível insuficiente:* Requer Nível ${details.min_level} (Nível atual: ${pokemon.level})`);
    }

    if (details.time_of_day === 'day' && !isDay) {
      unmet.push('☀️ *Horário:* Evolui apenas durante o DIA (06:00 às 20:00)');
    }
    if (details.time_of_day === 'night' && isDay) {
      unmet.push('🌙 *Horário:* Evolui apenas durante a NOITE (20:00 às 06:00)');
    }

    if (details.min_happiness && (pokemon.happiness || 0) < details.min_happiness) {
      unmet.push(`❤️ *Felicidade insuficiente:* Requer ${details.min_happiness} de felicidade (Felicidade atual: ${pokemon.happiness || 0})`);
    }

    if (details.min_affection && (pokemon.friendship || 0) < details.min_affection) {
      unmet.push(`🤝 *Amizade insuficiente:* Requer ${details.min_affection} de amizade (Amizade atual: ${pokemon.friendship || 0})`);
    }

    if (details.gender) {
      const requiredGender = details.gender === 1 ? 'female' : 'male';
      const requiredGenderText = details.gender === 1 ? 'Fêmea ♀' : 'Macho ♂';
      if (pokemon.gender !== requiredGender) {
        unmet.push(`♀️♂️ *Gênero incompatível:* Requer gênero ${requiredGenderText}`);
      }
    }

    if (details.known_move && !pokemon.moves?.some(m => m.name === details.known_move.name)) {
      const moveName = formatPokemonName(details.known_move.name);
      unmet.push(`⚔️ *Golpe necessário:* Precisa conhecer o movimento *${moveName}*`);
    }

    if (unmet.length > 0) {
      return { possible: false, reason: unmet.join('\n  ') };
    }

    if (normalizedUsedItem && !STONE_MAP[normalizedUsedItem] && normalizedUsedItem !== 'direta') {
      return {
        possible: false,
        reason: `⚠️ Este Pokémon evolui naturalmente por Nível/Condição e não requer pedras!`
      };
    }

    return { possible: true, trigger: 'level', details };
  }

  // 2. Evolução por pedra / item (use-item)
  if (trigger === 'use-item') {
    const rawReqItem = details.item?.name || 'pedra';
    const requiredStoneKey = STONE_MAP[rawReqItem] || rawReqItem.replace(/-/g, '_');
    const requiredStoneName = formatPokemonName(rawReqItem);

    if (!normalizedUsedItem) {
      return { possible: false, reason: `🪨 *Item necessário:* Requer a pedra *${requiredStoneName}*` };
    }

    if (normalizedUsedItem !== requiredStoneKey) {
      return { possible: false, reason: `❌ *Pedra incorreta:* A pedra utilizada não funciona. Ele evolui com *${requiredStoneName}*` };
    }

    if (details.gender) {
      const requiredGender = details.gender === 1 ? 'female' : 'male';
      const requiredGenderText = details.gender === 1 ? 'Fêmea ♀' : 'Macho ♂';
      if (pokemon.gender !== requiredGender) {
        return { possible: false, reason: `♀️♂️ *Gênero incompatível:* Requer gênero ${requiredGenderText}` };
      }
    }

    return { possible: true, trigger: 'stone', stoneKey: requiredStoneKey, details };
  }

  // 3. Evolução por troca (trade) - Suporta troca OU Nível 36+ OU Evolução Direta
  if (trigger === 'trade') {
    if (options.isTrade || normalizedUsedItem === 'direta' || normalizedUsedItem === 'trade' || pokemon.level >= 36) {
      return { possible: true, trigger: 'trade', details };
    }
    if (details.held_item) {
      const itemName = formatPokemonName(details.held_item.name);
      return { possible: false, reason: `🔄 *Troca necessária:* Evolui ao ser trocado segurando *${itemName}* ou ao atingir o Nível 36+!` };
    }
    return { possible: false, reason: `🔄 *Troca necessária:* Evolui por troca ou ao atingir o Nível 36+!` };
  }

  return { possible: false, reason: 'Condição especial de evolução não atendida.' };
}

/**
 * Executa a evolução de um Pokémon
 */
async function evolvePokemon(pokemonId, ownerId, groupId, options = {}) {
  const db = getDB();
  const pokemon = getPokemonById(pokemonId);
  if (!pokemon || pokemon.owner_id !== ownerId) {
    return { success: false, message: '❌ Pokémon não encontrado no seu time ou box!' };
  }

  const trainer = db.prepare('SELECT * FROM trainers WHERE id = ?').get(ownerId);
  const trainerData = {
    ...trainer,
    badges: JSON.parse(trainer?.badges || '[]'),
    settings: JSON.parse(trainer?.settings || '{}')
  };

  const evolutionCondition = await checkEvolutionConditions(pokemon, trainerData, options);
  if (!evolutionCondition || !evolutionCondition.possible) {
    const pokeName = formatPokemonName(pokemon.species_name);
    let msg = `❌ *${pokeName}* (ID: #${pokemon.id}) não pode evoluir no momento!\n\n`;

    if (evolutionCondition?.reason) {
      msg += `📌 *Motivo:* ${evolutionCondition.reason}`;
    } else if (evolutionCondition?.reasons && evolutionCondition.reasons.length > 0) {
      msg += `📌 *Motivos / Requisitos de Evolução:*\n${evolutionCondition.reasons.join('\n\n')}`;
    } else {
      msg += `📌 *Motivo:* Requisitos de evolução não atendidos.`;
    }

    return { success: false, message: msg };
  }

  // Buscar dados da evolução
  const targetPokeData = await getPokemon(evolutionCondition.targetSpecies);
  if (!targetPokeData) {
    return { success: false, message: '❌ Erro ao buscar dados da evolução!' };
  }

  // Remover pedra do inventário se necessário
  if (evolutionCondition.trigger === 'stone') {
    const settings = trainerData.settings || {};
    const stoneKey = evolutionCondition.stoneKey;
    if (!settings.stones || (settings.stones[stoneKey] || 0) <= 0) {
      const stoneName = formatPokemonName(stoneKey);
      return { success: false, message: `❌ Você não possui a pedra *${stoneName}* no seu inventário!` };
    }
    settings.stones[stoneKey]--;
    db.prepare('UPDATE trainers SET settings = ? WHERE id = ?')
      .run(JSON.stringify(settings), ownerId);
  }

  // Calcular novos stats
  const bsNorm = { hp: 0, attack: 0, defense: 0, special_attack: 0, special_defense: 0, speed: 0 };
  for (const stat of targetPokeData.stats) {
    const key = stat.stat.name.replace('-', '_');
    if (key === 'special_attack') bsNorm.special_attack = stat.base_stat;
    else if (key === 'special_defense') bsNorm.special_defense = stat.base_stat;
    else bsNorm[key] = stat.base_stat;
  }

  const ivs = { hp: pokemon.iv_hp, atk: pokemon.iv_atk, def: pokemon.iv_def, spa: pokemon.iv_spa, spd: pokemon.iv_spd, spe: pokemon.iv_spe };
  const evs = { hp: pokemon.ev_hp, atk: pokemon.ev_atk, def: pokemon.ev_def, spa: pokemon.ev_spa, spd: pokemon.ev_spd, spe: pokemon.ev_spe };
  const stats = calculateStats(bsNorm, ivs, evs, pokemon.level, pokemon.nature);

  // Gerar novos golpes apropriados para a nova espécie evoluída
  const newMoves = generateMovesForPokemon(targetPokeData, pokemon.level);

  // Atualizar o Pokémon no banco de dados
  const oldName = pokemon.species_name;
  const newRarity = getPokemonRarity(targetPokeData.id);
  updatePokemon(pokemonId, {
    species_id: targetPokeData.id,
    species_name: targetPokeData.name,
    rarity: newRarity,
    moves: JSON.stringify(newMoves),
    stat_hp: stats.hp,
    stat_atk: stats.atk,
    stat_def: stats.def,
    stat_spa: stats.spa,
    stat_spd: stats.spd,
    stat_spe: stats.spe,
    current_hp: Math.min(pokemon.current_hp + (stats.hp - pokemon.stat_hp), stats.hp)
  });

  addLog(LOG_TYPES.EVOLUTION, {
    pokemonId, oldSpecies: oldName, newSpecies: targetPokeData.name, level: pokemon.level
  }, groupId, ownerId);

  return {
    success: true,
    oldName: formatPokemonName(oldName),
    newName: formatPokemonName(targetPokeData.name),
    newSpeciesId: targetPokeData.id,
    message: buildEvolutionMessage(oldName, targetPokeData.name, pokemon.level)
  };
}

/**
 * Constrói a mensagem de evolução
 */
function buildEvolutionMessage(oldName, newName, level) {
  return `🌟 *EVOLUÇÃO!* 🌟

✨ *${formatPokemonName(oldName)}* está evoluindo...

🔄 ➜ ➜ ➜

🎉 *${formatPokemonName(newName)}* surgiu!

📈 Nível: ${level}
Parabéns! Seu Pokémon evoluiu com sucesso!`;
}

/**
 * Verifica e processa evolução por nível
 */
async function checkLevelUpEvolution(pokemonId, ownerId, groupId) {
  const pokemon = getPokemonById(pokemonId);
  if (!pokemon) return null;

  const result = await checkEvolutionConditions(pokemon, {}, { trigger: 'level' });
  if (result?.possible && (result.trigger === 'level' || result.trigger === 'trade')) {
    return { canEvolve: true, targetSpecies: result.targetSpecies };
  }
  return null;
}

export {
  STONE_MAP, checkEvolutionConditions, findEvolutions, checkSingleEvolution,
  evolvePokemon, buildEvolutionMessage, checkLevelUpEvolution
};
