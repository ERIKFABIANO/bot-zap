/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║                  POKÉMON MMORPG - POKÉPET                        ║
 * ║  Sistema de acompanhante com cuidados, dieta por tipo,           ║
 * ║  XP passivo (400 XP/h com saúde >= 60%) e Perma-death a 0%      ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

import { getDB, getSystemSetting } from './database.js';
import { getOrCreateFarm, FARM_PRODUCTS } from './farm.js';
import localPokeApi from '../../../../../dadospokeapi/index.js';
import { formatPokemonName } from './pokeapi.js';
import { addPokemonExp, getPokemonXpInfo } from './trainer.js';

// Tabela de Alimentos Aceitos por Tipo de Pokémon
export const TYPE_DIET_MAP = {
  normal: ['racao_comum', 'vegetais', 'berries', 'carne_comum', 'ovos'],
  fire: ['carne_comum', 'carne_premium', 'pimentas', 'berries'],
  water: ['peixe', 'algas', 'crustaceos', 'berries', 'peixe_grande'],
  electric: ['frutas_citricas', 'eletricidade', 'baterias', 'cristais_energia', 'berries'],
  ice: ['peixe', 'frutas_geladas', 'peixe_grande', 'berries'],
  flying: ['sementes', 'frutas_citricas', 'peixe', 'berries'],
  bug: ['nectar', 'mel', 'polen', 'vegetais', 'sementes'],
  rock: ['minerais', 'cristais', 'pedras_nutritivas'],
  ground: ['raizes', 'minerais', 'vegetais'],
  steel: ['ferro', 'sucata', 'minerais'],
  poison: ['cogumelos', 'berries', 'algas'],
  ghost: ['energia_espiritual', 'essencia_sombria', 'cogumelos'],
  psychic: ['frutas_citricas', 'cristais', 'cogumelos', 'cristais_energia'],
  dragon: ['carne_premium', 'peixe_grande', 'frutas_exoticas', 'carne_comum'],
  fairy: ['nectar', 'mel', 'frutas_citricas', 'polen', 'berries'],
  fighting: ['carne_comum', 'ovos', 'carne_premium', 'racao_comum'],
  dark: ['carne_comum', 'essencia_sombria', 'cogumelos', 'carne_premium']
};

/**
 * Calcula o valor do atributo (0-100) após o tempo decorrido (em minutos).
 * Regra: 15% a cada 30m (0.5%/min) até atingir 60%.
 * Abaixo de 60%: decaimento proporcional (60% em 1360 min) para o pet falecer exatamente após 24h (1440 min totais) sem cuidados.
 */
function computeStatDecay(currentVal, elapsedMinutes) {
  if (elapsedMinutes <= 0) return currentVal;
  let val = currentVal;

  if (val > 60) {
    const minutesTo60 = (val - 60) / 0.5;

    if (elapsedMinutes <= minutesTo60) {
      val = val - (elapsedMinutes * 0.5);
    } else {
      val = 60;
      const remainingMinutes = elapsedMinutes - minutesTo60;
      val = val - (remainingMinutes * (60 / 1360));
    }
  } else {
    val = val - (elapsedMinutes * (60 / 1360));
  }

  return Math.max(0, val);
}

/** Trava geral de decaimento/morte dos PokéPets; ligada por padrão. */
export function isPetDecayPaused() {
  return String(getSystemSetting('pet_decay_paused', '1')) !== '0';
}

/**
 * Atualiza dinamicamente o estado do PokéPet (Decaimento, XP Passivo e Morte Permanente)
 */
export async function updatePetState(trainerId) {
  const db = getDB();
  const pet = db.prepare('SELECT * FROM pokemon_pets WHERE trainer_id = ?').get(trainerId);
  if (!pet) return { active: false };

  const pokemon = db.prepare('SELECT * FROM pokemon WHERE id = ? AND owner_id = ?').get(pet.pokemon_id, trainerId);
  if (!pokemon) {
    // Pokémon não existe mais, remover pet
    db.prepare('DELETE FROM pokemon_pets WHERE trainer_id = ?').run(trainerId);
    return { active: false };
  }

  const now = Date.now();
  const lastTick = Number(pet.last_tick);
  // Um registro antigo/corrompido não pode provocar morte instantânea nem
  // XP indevido. A próxima interação passa a ser a nova referência de tempo.
  const elapsedMinutes = Number.isFinite(lastTick) && lastTick > 0
    ? Math.max(0, (now - lastTick) / 60000)
    : 0;

  if (elapsedMinutes < 1) {
    return { active: true, pet, pokemon, dead: false };
  }

  // TRAVA GERAL (2026-11-08): com os restarts da migração, muitos pets ficaram
  // sem cuidado. Enquanto a trava estiver ligada, nenhum PokéPet perde status,
  // gera XP passivo ou morre; o relógio só avança. Alimentar/brincar continua
  // funcionando. Para destravar: system_settings pet_decay_paused = '0'.
  if (isPetDecayPaused()) {
    db.prepare('UPDATE pokemon_pets SET last_tick = ? WHERE trainer_id = ?').run(now, trainerId);
    return { active: true, pet: { ...pet, last_tick: now }, pokemon, dead: false, xpGenerated: 0, paused: true };
  }

  // Decaimento em 2 Fases (15% a cada 30 min até 60%, depois proporcional para falecer em 24h)
  const sanitizeStat = (value) => Math.max(0, Math.min(100, Number.isFinite(Number(value)) ? Number(value) : 100));
  let newHunger = Math.floor(computeStatDecay(sanitizeStat(pet.hunger), elapsedMinutes));
  let newThirst = Math.floor(computeStatDecay(sanitizeStat(pet.thirst), elapsedMinutes));
  let newHappiness = Math.floor(computeStatDecay(sanitizeStat(pet.happiness), elapsedMinutes));

  // REGRA DO USUÁRIO: A saúde é baseada na média dos 3 fatores (Fome, Sede e Felicidade)
  let newHealth = Math.floor((newHunger + newThirst + newHappiness) / 3);

  // 💀 REGRA DE PERMA-DEATH: Se a saúde chegar a 0%, o Pokémon MORRE permanentemente!
  if (newHealth <= 0) {
    // Excluir o Pokémon definitivamente do jogo
    db.prepare('DELETE FROM pokemon WHERE id = ? AND owner_id = ?').run(pet.pokemon_id, trainerId);
    db.prepare('DELETE FROM pokemon_pets WHERE trainer_id = ?').run(trainerId);

    return {
      active: true,
      dead: true,
      pokemonName: pokemon.nickname || formatPokemonName(pokemon.species_name),
      speciesId: pokemon.species_id
    };
  }

  // Taxa de XP Passivo (Configurada pelo Pokedono, padrão 5000 XP/h)
  // Gera XP apenas durante o período em que a saúde esteve >= 60%
  const petXpRate = parseInt(getSystemSetting('pet_xp_rate', 5000)) || 5000;
  let xpGenerated = 0;

  if (pet.health >= 60) {
    const minutesAbove60 = (pet.health - 60) / 0.5;
    const timeForXp = Math.min(elapsedMinutes, minutesAbove60);
    if (timeForXp > 0) {
      const hoursForXp = timeForXp / 60;
      xpGenerated = Math.floor(hoursForXp * petXpRate);

      if (xpGenerated > 0) {
        await addPokemonExp(pet.pokemon_id, xpGenerated);
      }
    }
  }

  db.prepare(`
    UPDATE pokemon_pets 
    SET health = ?, hunger = ?, thirst = ?, happiness = ?, last_tick = ?, total_xp_generated = total_xp_generated + ?
    WHERE trainer_id = ?
  `).run(newHealth, newHunger, newThirst, newHappiness, now, xpGenerated, trainerId);

  const updatedPet = db.prepare('SELECT * FROM pokemon_pets WHERE trainer_id = ?').get(trainerId);
  return { active: true, pet: updatedPet, pokemon, dead: false, xpGenerated };
}

/**
 * Equipa um Pokémon como PokéPet ativo do treinador
 */
export async function equipPet(trainerId, pokemonId) {
  const db = getDB();
  const pokemon = db.prepare('SELECT * FROM pokemon WHERE id = ? AND owner_id = ?').get(pokemonId, trainerId);

  if (!pokemon) {
    return { success: false, message: '❌ Você não possui nenhum Pokémon com este ID!' };
  }

  // Atualizar estado de pet anterior se existir
  const currentState = await updatePetState(trainerId);
  if (currentState.active && currentState.dead) {
    return { success: false, message: `💀 Seu PokéPet anterior (*${currentState.pokemonName}*) faleceu por falta de cuidados e foi removido.` };
  }

  // Remover pet atual se houver
  db.prepare('DELETE FROM pokemon_pets WHERE trainer_id = ?').run(trainerId);

  const now = Date.now();
  db.prepare(`
    INSERT INTO pokemon_pets (trainer_id, pokemon_id, health, hunger, thirst, happiness, last_interaction, last_tick, total_xp_generated, created_at)
    VALUES (?, ?, 100, 100, 100, 100, ?, ?, 0, ?)
  `).run(trainerId, pokemon.id, now, now, now);

  const name = pokemon.nickname || formatPokemonName(pokemon.species_name);
  const petXpRate = parseInt(getSystemSetting('pet_xp_rate', 5000)) || 5000;
  return {
    success: true,
    message: `🐾 *${name}* agora é o seu PokéPet ativo! Cuide bem dele para ganhar XP passivo (+${petXpRate} XP/h quando saúde >= 60%).`
  };
}

/**
 * Desequipa o PokéPet ativo com segurança
 */
export async function unequipPet(trainerId) {
  const state = await updatePetState(trainerId);
  if (!state.active) {
    return { success: false, message: '❌ Você não tem nenhum PokéPet equipado no momento!' };
  }

  if (state.dead) {
    return { success: false, message: `💀 Seu PokéPet (*${state.pokemonName}*) infelizmente faleceu devido à falta de cuidados.` };
  }

  const db = getDB();
  db.prepare('DELETE FROM pokemon_pets WHERE trainer_id = ?').run(trainerId);

  const name = state.pokemon.nickname || formatPokemonName(state.pokemon.species_name);
  return {
    success: true,
    message: `✅ *${name}* foi desequipado do PokéPet e guardado em segurança!`
  };
}

/**
 * Dar água ao PokéPet
 */
export async function giveWater(trainerId) {
  const state = await updatePetState(trainerId);
  if (!state.active) return { success: false, message: '❌ Você não tem nenhum PokéPet equipado!' };
  if (state.dead) return { success: false, message: `💀 Seu PokéPet (*${state.pokemonName}*) faleceu...` };

  const db = getDB();
  const newThirst = 100;
  const newHealth = Math.floor((state.pet.hunger + newThirst + state.pet.happiness) / 3);
  const now = Date.now();

  db.prepare('UPDATE pokemon_pets SET thirst = ?, health = ?, last_interaction = ? WHERE trainer_id = ?')
    .run(newThirst, newHealth, now, trainerId);

  const name = state.pokemon.nickname || formatPokemonName(state.pokemon.species_name);
  return {
    success: true,
    message: `💧 Você deu água fresca para *${name}*!\n🥤 Sede: 100% | ❤️ Saúde (Média): ${newHealth}%`
  };
}

/**
 * Brincar com o PokéPet
 */
export async function playWithPet(trainerId) {
  const state = await updatePetState(trainerId);
  if (!state.active) return { success: false, message: '❌ Você não tem nenhum PokéPet equipado!' };
  if (state.dead) return { success: false, message: `💀 Seu PokéPet (*${state.pokemonName}*) faleceu...` };

  const db = getDB();
  const newHappiness = 100;
  const newHealth = Math.floor((state.pet.hunger + state.pet.thirst + newHappiness) / 3);
  const now = Date.now();

  db.prepare('UPDATE pokemon_pets SET happiness = ?, health = ?, last_interaction = ? WHERE trainer_id = ?')
    .run(newHappiness, newHealth, now, trainerId);

  const name = state.pokemon.nickname || formatPokemonName(state.pokemon.species_name);
  return {
    success: true,
    message: `⚽ Você brincou bastante com *${name}*!\n😊 Felicidade: 100% | ❤️ Saúde (Média): ${newHealth}%`
  };
}

/**
 * Alimentar o PokéPet com um item da Fazenda
 */
export async function feedPet(trainerId, foodKey) {
  const state = await updatePetState(trainerId);
  if (!state.active) return { success: false, message: '❌ Você não tem nenhum PokéPet equipado!' };
  if (state.dead) return { success: false, message: `💀 Seu PokéPet (*${state.pokemonName}*) faleceu...` };

  const product = FARM_PRODUCTS[foodKey];
  if (!product) {
    return { success: false, message: '❌ Alimento inválido! Use um item produzido na sua fazenda (*!pkfazenda*).' };
  }

  // Verificar estoque na fazenda
  const farm = getOrCreateFarm(trainerId);
  if ((farm.inventory[foodKey] || 0) <= 0) {
    return { success: false, message: `❌ Você não possui *${product.name}* (${product.emoji}) na sua fazenda!` };
  }

  // Obter tipos do Pokémon para verificar dieta
  let pokemonTypes = ['normal'];
  try {
    const localData = localPokeApi.getPokemon(state.pokemon.species_name || state.pokemon.species_id);
    if (localData?.types) pokemonTypes = localData.types;
  } catch (e) {}

  // Verificar se o alimento bate com pelo menos um tipo do Pokémon
  let isAllowed = false;
  for (const type of pokemonTypes) {
    const allowedItems = TYPE_DIET_MAP[type.toLowerCase()] || TYPE_DIET_MAP.normal;
    if (allowedItems.includes(foodKey)) {
      isAllowed = true;
      break;
    }
  }

  const name = state.pokemon.nickname || formatPokemonName(state.pokemon.species_name);

  if (!isAllowed) {
    const allowedList = pokemonTypes
      .map(t => (TYPE_DIET_MAP[t.toLowerCase()] || TYPE_DIET_MAP.normal).map(k => FARM_PRODUCTS[k]?.name || k).join(', '))
      .join(' / ');
    return {
      success: false,
      message: `🤢 *${name}* (Tipo: ${pokemonTypes.join('/')}) recusa-se a comer *${product.name}*!\n\n💡 Alimentos aceitos para o tipo dele:\n${allowedList}`
    };
  }

  // Consumir 1 alimento da fazenda
  const db = getDB();
  const newHunger = 100;
  const newHealth = Math.floor((newHunger + state.pet.thirst + state.pet.happiness) / 3);
  const now = Date.now();

  // A comida e o cuidado pertencem ao mesmo banco SQLite. Atualizá-los na
  // mesma transação evita perder item sem alimentar o pet (ou o contrário).
  const updatedInventory = { ...farm.inventory, [foodKey]: farm.inventory[foodKey] - 1 };
  db.transaction(() => {
    db.prepare('UPDATE pokemon_pets SET hunger = ?, health = ?, last_interaction = ? WHERE trainer_id = ?')
      .run(newHunger, newHealth, now, trainerId);
    db.prepare('UPDATE pokemon_farms SET inventory = ?, updated_at = ? WHERE trainer_id = ?')
      .run(JSON.stringify(updatedInventory), now, trainerId);
  })();

  return {
    success: true,
    message: `😋 *${name}* adorou comer *${product.name}* (${product.emoji})!\n🍖 Fome: 100% | ❤️ Saúde (Média): ${newHealth}%`
  };
}

/**
 * Formata o card de status completo do PokéPet
 */
export async function formatPetStatus(trainerId) {
  const state = await updatePetState(trainerId);

  if (!state.active) {
    return `🐾 *POKÉPET - NENHUM PET EQUIPADO*\n\nVocê não possui nenhum Pokémon equipado como pet no momento.\n\n💡 Use *!pkpet equipar [ID_DO_POKEMON]* para equipar um acompanhante!`;
  }

  if (state.dead) {
    return `💀 *POKÉPET FALECIDO*\n\nSeu PokéPet (*${state.pokemonName}*) faleceu devido ao desnutrição e falta de cuidados (0% de saúde).\n\n⚠️ O Pokémon foi excluído permanentemente. Lembre-se de cuidar do seu novo pet!`;
  }

  const pet = state.pet;
  const pokemon = state.pokemon;
  const name = pokemon.nickname || formatPokemonName(pokemon.species_name);

  let pokemonTypes = ['normal'];
  try {
    const localData = localPokeApi.getPokemon(pokemon.species_name || pokemon.species_id);
    if (localData?.types) pokemonTypes = localData.types;
  } catch (e) {}

  const getBar = (val) => {
    const filled = Math.round(val / 10);
    return '🟩'.repeat(filled) + '⬜'.repeat(10 - filled);
  };

  const xpInfo = getPokemonXpInfo(pokemon.level, pokemon.exp || 0);

  let msg = `🐾 *POKÉPET - COMPANHEIRO POKÉMON*\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━━\n\n`;

  msg += `🔹 *${name}* (Nv. ${pokemon.level})\n`;
  msg += `🏷️ Tipo: *${pokemonTypes.join(' / ').toUpperCase()}*\n`;
  if (xpInfo.isMaxLevel) {
    msg += `📈 *Progresso de Nível*: ${pokemon.exp ? pokemon.exp.toLocaleString() : 0} XP (Nível Máximo)\n\n`;
  } else {
    msg += `📈 *Progresso de Nível*: ${pokemon.exp ? pokemon.exp.toLocaleString() : 0} / ${xpInfo.nextLevelExp.toLocaleString()} XP (Faltam ${xpInfo.remainingExp.toLocaleString()} XP p/ Nv.${pokemon.level + 1})\n\n`;
  }

  msg += `❤️ *Saúde*: ${pet.health}%\n${getBar(pet.health)}\n`;
  msg += `🍖 *Fome*: ${pet.hunger}%\n${getBar(pet.hunger)}\n`;
  msg += `💧 *Sede*: ${pet.thirst}%\n${getBar(pet.thirst)}\n`;
  msg += `😊 *Felicidade*: ${pet.happiness}%\n${getBar(pet.happiness)}\n\n`;

  const petXpRate = parseInt(getSystemSetting('pet_xp_rate', 5000)) || 5000;
  msg += `⭐ *XP Passivo*: +${petXpRate} XP/hora ${pet.health >= 60 ? '🟢 (ATIVO)' : '🔴 (Inativo - Saúde < 60%)'}\n`;
  msg += `📊 *Total de XP Gerado*: +${pet.total_xp_generated} XP\n\n`;

  msg += `⚠️ *Aviso de Sobrevivência:*\n`;
  msg += `• Mantenha a saúde acima de 60% para gerar XP.\n`;
  msg += `• *Se a saúde chegar a 0%, o Pokémon MORRE permanentemente!*\n\n`;

  msg += `💡 *Ações:* !pkpet agua | !pkpet brincar | !pkpet alimentar [item] | !pkpet desequipar`;

  return msg;
}
