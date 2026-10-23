import { getDB } from './database.js';

export const AFFINITY_MIN = 0;
export const AFFINITY_MAX = 255;

function clamp(value) {
  return Math.max(AFFINITY_MIN, Math.min(AFFINITY_MAX, Math.trunc(Number(value) || 0)));
}

/**
 * Applies bounded happiness/friendship changes to one Pokémon. Keeping this in
 * one service avoids each game feature using a different cap or SQL update.
 */
export function changePokemonAffinity(pokemonId, { happiness = 0, friendship = 0 } = {}) {
  const db = getDB();
  const current = db.prepare('SELECT id, happiness, friendship FROM pokemon WHERE id = ?').get(pokemonId);
  if (!current) return null;

  const nextHappiness = clamp(Number(current.happiness) + Number(happiness));
  const nextFriendship = clamp(Number(current.friendship) + Number(friendship));
  db.prepare('UPDATE pokemon SET happiness = ?, friendship = ? WHERE id = ?')
    .run(nextHappiness, nextFriendship, pokemonId);

  return {
    pokemonId,
    happiness: nextHappiness,
    friendship: nextFriendship,
    happinessChange: nextHappiness - Number(current.happiness),
    friendshipChange: nextFriendship - Number(current.friendship)
  };
}

export function applyCaptureAffinity(pokemonId, friendshipBonus = 0) {
  const bonus = Math.max(0, Math.trunc(Number(friendshipBonus) || 0));
  if (!bonus) return changePokemonAffinity(pokemonId);
  // The legacy model stores both fields. Raise both so official evolution
  // requirements based on happiness and affection progress consistently.
  return changePokemonAffinity(pokemonId, { happiness: bonus, friendship: bonus });
}

export function applyBattleVictoryAffinity(pokemonId) {
  return changePokemonAffinity(pokemonId, { happiness: 1, friendship: 1 });
}
