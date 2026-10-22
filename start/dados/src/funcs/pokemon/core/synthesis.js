/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║        POKÉMON MMORPG - SISTEMA DE SÍNTESE (FUSÃO)              ║
 * ║  Fundição de Pokémon excedentes com proteção de espécie e level ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

import { getDB } from './database.js';
import {
  getPokemonRarity, getPokemon, formatPokemonName, RARITY_EMOJI,
  UNCOMMON_IDS, RARE_IDS, EPIC_IDS, ULTRA_RARE_IDS
} from './pokeapi.js';
import { createPokemon, parsePokemon } from './trainer.js';
import { addLog, LOG_TYPES } from './logger.js';

// Quantidades necessárias de entrada por raridade
const SYNTHESIS_REQUIREMENTS = {
  comum: 10,
  incomum: 5,
  raro: 5,
  epico: 5
};

// Pool restrita de 18 Lendários específicos (Se cair no 1% da síntese Épica)
const RESTRICTED_LEGENDARY_IDS = [
  144, // Articuno 🐦
  145, // Zapdos ⚡
  146, // Moltres 🔥
  243, // Raikou ⚡
  244, // Entei 🔥
  245, // Suicune 💧
  480, // Uxie 🧠
  481, // Mesprit 🧠
  482, // Azelf 🧠
  638, // Cobalion 🌙
  639, // Terrakion ⚔️
  640, // Virizion 🌿
  894, // Regieleki ⚡
  378, // Regice 🧊
  377, // Regirock 🪨
  379, // Registeel ⚙️
  380, // Latias 🐉
  381  // Latios 🐉
];

/**
 * Obtém todos os Pokémon excedentes (duplicados) de um treinador por raridade.
 * REGRAS DE PROTEÇÃO:
 * 1. Mantém pelo menos 1 cópia de cada espécie (species_id).
 * 2. Protege a cópia de MAIOR NÍVEL (e mais XP/Shiny) de cada espécie.
 * 3. Ignora Pokémon favoritados (is_favorite = 1) ou à venda no mercado.
 */
function getSurplusPokemonByRarity(ownerId, targetRarity) {
  const db = getDB();

  // Buscar todos os Pokémon do treinador
  const allPokemons = db.prepare('SELECT * FROM pokemon WHERE owner_id = ?').all(ownerId).map(parsePokemon);

  // Buscar IDs que estão anunciados no mercado ativo
  const activeMarketIds = new Set(
    db.prepare('SELECT pokemon_id FROM market_listings WHERE status = ?')
      .all('active')
      .map(row => row.pokemon_id)
  );

  // Filtrar apenas elegíveis (não favoritados e não anunciados no mercado)
  const eligible = allPokemons.filter(p => !p.is_favorite && !activeMarketIds.has(p.id));

  // Agrupar por espécie (species_id)
  const speciesGroup = new Map();
  for (const p of eligible) {
    if (!speciesGroup.has(p.species_id)) {
      speciesGroup.set(p.species_id, []);
    }
    speciesGroup.get(p.species_id).push(p);
  }

  const surplusPool = [];

  // Para cada espécie, ordenar e manter a melhor cópia protegida
  for (const [speciesId, pList] of speciesGroup.entries()) {
    // Se só tem 1 cópia dessa espécie, NÃO pode usar (proteção ativada)
    if (pList.length <= 1) continue;

    // Ordenar do maior para o menor nível (e maior XP / Shiny)
    pList.sort((a, b) => {
      if (b.level !== a.level) return b.level - a.level;
      if (b.is_shiny !== a.is_shiny) return (b.is_shiny ? 1 : 0) - (a.is_shiny ? 1 : 0);
      return (b.exp || 0) - (a.exp || 0);
    });

    // O elemento no índice 0 é o de MAIOR NÍVEL (PROTEGIDO)
    // Os elementos no índice 1 em diante são EXCEDENTES/DUPLICADOS
    const duplicates = pList.slice(1);

    for (const dup of duplicates) {
      if (dup.rarity === targetRarity) {
        surplusPool.push(dup);
      }
    }
  }

  // Ordenar o pool excedente por nível crescente (para consumir primeiro os de nível mais baixo)
  surplusPool.sort((a, b) => a.level - b.level);

  return surplusPool;
}

/**
 * Retorna o resumo de Pokémon excedentes do treinador para o menu !sintese
 */
function getSurplusSummary(ownerId) {
  const rarities = ['comum', 'incomum', 'raro', 'epico'];
  const summary = {};

  for (const r of rarities) {
    const surplus = getSurplusPokemonByRarity(ownerId, r);
    summary[r] = {
      available: surplus.length,
      required: SYNTHESIS_REQUIREMENTS[r],
      canSynthesize: surplus.length >= SYNTHESIS_REQUIREMENTS[r]
    };
  }

  return summary;
}

/**
 * Executa a síntese de Pokémon para a raridade especificada
 */
async function performSynthesis(ownerId, groupId, inputRarity, selectedIds = null) {
  const normRarity = String(inputRarity).toLowerCase();
  const requiredCount = SYNTHESIS_REQUIREMENTS[normRarity];

  if (!requiredCount) {
    return { success: false, message: '❌ Raridade de síntese inválida! Use: *comum*, *incomum*, *raro* ou *epico*.' };
  }

  const surplusList = getSurplusPokemonByRarity(ownerId, normRarity);

  if (surplusList.length < requiredCount) {
    return {
      success: false,
      message: `❌ *Pokémon Excedentes Insuficientes!*\n\n` +
               `Você precisa de *${requiredCount} Pokémon ${normRarity.toUpperCase()}s excedentes* (duplicados).\n` +
               `Você possui apenas *${surplusList.length}* elegíveis no momento.\n\n` +
               `💡 *Nota de Proteção*: O sistema sempre preserva o Pokémon de maior nível de cada espécie e os favoritados!`
    };
  }

  let consumedPokemons;
  if (selectedIds !== null) {
    const normalizedIds = [...new Set(
      (Array.isArray(selectedIds) ? selectedIds : [selectedIds])
        .map(id => Number.parseInt(id, 10))
        .filter(Number.isInteger)
    )];

    if (normalizedIds.length !== requiredCount) {
      return {
        success: false,
        message: `❌ Selecione exatamente *${requiredCount}* Pokémon ${normRarity.toUpperCase()}s para a síntese.`
      };
    }

    const eligibleById = new Map(surplusList.map(pokemon => [pokemon.id, pokemon]));
    consumedPokemons = normalizedIds.map(id => eligibleById.get(id));
    if (consumedPokemons.some(pokemon => !pokemon)) {
      return {
        success: false,
        message: '⚠️ Um dos Pokémon escolhidos não está mais elegível para síntese. Ele pode ter sido favoritado, colocado no mercado ou deixado de ser excedente. Escolha novamente.'
      };
    }
  } else {
    // Compatibilidade para chamadas internas antigas sem seleção explícita.
    consumedPokemons = surplusList.slice(0, requiredCount);
  }

  const consumedIds = consumedPokemons.map(p => p.id);

  // Calcular a média de nível dos Pokémon consumidos + bônus de síntese (+1 a +5)
  const totalLevel = consumedPokemons.reduce((acc, p) => acc + p.level, 0);
  const avgLevel = Math.round(totalLevel / requiredCount);
  const bonusLevel = Math.floor(Math.random() * 5) + 1;
  const finalLevel = Math.min(100, Math.max(1, avgLevel + bonusLevel));

  // Tabela de probabilidades e resultado de sorteio
  const roll = Math.random(); // 0.00000 a 0.99999
  let outcomeRarity = 'incomum';
  let isUpgrade = false;
  let isSuperUpgrade = false;

  if (normRarity === 'comum') {
    // 10 Comuns -> 94.5% Incomum | 5.0% Raro | 0.5% Épico
    if (roll < 0.005) {
      outcomeRarity = 'epico';
      isSuperUpgrade = true;
    } else if (roll < 0.055) {
      outcomeRarity = 'raro';
      isUpgrade = true;
    } else {
      outcomeRarity = 'incomum';
    }
  } else if (normRarity === 'incomum') {
    // 5 Incomuns -> 92.0% Raro | 7.0% Épico | 1.0% Ultra Raro
    if (roll < 0.01) {
      outcomeRarity = 'ultra_raro';
      isSuperUpgrade = true;
    } else if (roll < 0.08) {
      outcomeRarity = 'epico';
      isUpgrade = true;
    } else {
      outcomeRarity = 'raro';
    }
  } else if (normRarity === 'raro') {
    // 5 Raros -> 90.0% Épico | 10.0% Ultra Raro
    if (roll < 0.10) {
      outcomeRarity = 'ultra_raro';
      isUpgrade = true;
    } else {
      outcomeRarity = 'epico';
    }
  } else if (normRarity === 'epico') {
    // 5 Épicos -> 99.0% Ultra Raro | 1.0% Lendário
    if (roll < 0.01) {
      outcomeRarity = 'lendario';
      isSuperUpgrade = true;
    } else {
      outcomeRarity = 'ultra_raro';
    }
  }

  // Sorteio da espécie do novo Pokémon gerado
  let outcomeSpeciesId;
  if (outcomeRarity === 'lendario') {
    // Sorteio restrito APENAS entre os 18 Lendários autorizados
    outcomeSpeciesId = RESTRICTED_LEGENDARY_IDS[Math.floor(Math.random() * RESTRICTED_LEGENDARY_IDS.length)];
  } else if (outcomeRarity === 'ultra_raro') {
    const pool = Array.from(ULTRA_RARE_IDS);
    outcomeSpeciesId = pool[Math.floor(Math.random() * pool.length)];
  } else if (outcomeRarity === 'epico') {
    const pool = Array.from(EPIC_IDS);
    outcomeSpeciesId = pool[Math.floor(Math.random() * pool.length)];
  } else if (outcomeRarity === 'raro') {
    const pool = Array.from(RARE_IDS);
    outcomeSpeciesId = pool[Math.floor(Math.random() * pool.length)];
  } else {
    const pool = Array.from(UNCOMMON_IDS);
    outcomeSpeciesId = pool[Math.floor(Math.random() * pool.length)];
  }

  // Cria primeiro a recompensa. O código anterior removia os Pokémon de
  // entrada antes de qualquer operação assíncrona (dados da PokéAPI/SQLite),
  // o que podia fazer o jogador perder o time se a criação falhasse.
  const newPokemon = await createPokemon(ownerId, groupId, outcomeSpeciesId, {
    level: finalLevel,
    rarity: outcomeRarity
  });

  // Consome exatamente os excedentes que foram exibidos ao jogador. Se houver
  // uma corrida (mercado, pet ou outra síntese), desfaz a recompensa criada.
  const db = getDB();
  try {
    const deleted = db.transaction(() => {
      const placeholders = consumedIds.map(() => '?').join(',');
      return db.prepare(`DELETE FROM pokemon WHERE owner_id = ? AND id IN (${placeholders})`)
        .run(ownerId, ...consumedIds);
    })();
    if (deleted.changes !== consumedIds.length) {
      throw new Error('Os Pokémon selecionados foram alterados antes da síntese ser concluída.');
    }
  } catch (error) {
    db.transaction(() => {
      db.prepare('DELETE FROM pokemon WHERE id = ? AND owner_id = ?').run(newPokemon.id, ownerId);
      db.prepare(`UPDATE trainers SET
        total_catches = MAX(0, total_catches - 1),
        total_shinies = MAX(0, total_shinies - ?),
        total_legendaries = MAX(0, total_legendaries - ?),
        updated_at = ?
        WHERE id = ?`).run(
        newPokemon.is_shiny ? 1 : 0,
        ['lendario', 'mitico'].includes(newPokemon.rarity) ? 1 : 0,
        Date.now(),
        ownerId
      );
      db.prepare(`UPDATE pokedex
        SET times_caught = MAX(0, times_caught - 1)
        WHERE trainer_id = ? AND species_id = ?`).run(ownerId, outcomeSpeciesId);
      db.prepare('DELETE FROM pokedex WHERE trainer_id = ? AND species_id = ? AND times_caught <= 0')
        .run(ownerId, outcomeSpeciesId);
    })();
    return {
      success: false,
      message: '⚠️ A síntese foi cancelada porque seu inventário mudou. Nenhum Pokémon foi consumido.'
    };
  }

  // Log de auditoria
  addLog(LOG_TYPES.POKEMON, {
    type: 'synthesis',
    inputRarity: normRarity,
    outcomeRarity,
    outcomeSpeciesId,
    consumedCount: requiredCount,
    newPokemonId: newPokemon.id
  }, groupId, ownerId);

  return {
    success: true,
    newPokemon,
    consumedPokemons,
    inputRarity: normRarity,
    outcomeRarity,
    isUpgrade,
    isSuperUpgrade
  };
}

export {
  SYNTHESIS_REQUIREMENTS, RESTRICTED_LEGENDARY_IDS,
  getSurplusPokemonByRarity, getSurplusSummary, performSynthesis
};
