import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

// Banco isolado antes de importar os módulos Pokémon.
process.env.POKEMON_DB_PATH = join(mkdtempSync(join(tmpdir(), 'gameverse-petlock-')), 'pokemon.db');
const { getDB, setSystemSetting } = await import('../dados/src/funcs/pokemon/core/database.js');
const { updatePetState, isPetDecayPaused } = await import('../dados/src/funcs/pokemon/core/pet.js');

const DAY = 24 * 60 * 60 * 1000;

function petWithoutCareFor(trainerId, ms) {
  const db = getDB();
  db.prepare('INSERT INTO trainers (id, name) VALUES (?, ?)').run(trainerId, trainerId);
  const pokemonId = db.prepare(`INSERT INTO pokemon (owner_id, species_id, species_name, level, nature, ability, stat_hp, current_hp, moves)
    VALUES (?, 25, 'pikachu', 10, 'hardy', 'static', 30, 30, '[]')`).run(trainerId).lastInsertRowid;
  db.prepare('INSERT INTO pokemon_pets (trainer_id, pokemon_id, health, hunger, thirst, happiness, last_tick) VALUES (?, ?, 40, 40, 40, 40, ?)')
    .run(trainerId, pokemonId, Date.now() - ms);
  return pokemonId;
}

test('trava geral vem ligada: pet sem cuidado por 2 dias não morre nem perde status', async () => {
  assert.equal(isPetDecayPaused(), true);
  const pokemonId = petWithoutCareFor('lock-on@test', 2 * DAY);
  const state = await updatePetState('lock-on@test');
  assert.equal(state.dead, false);
  assert.equal(state.paused, true);
  const pet = getDB().prepare("SELECT health, hunger, thirst, happiness, last_tick FROM pokemon_pets WHERE trainer_id = 'lock-on@test'").get();
  assert.deepEqual([pet.health, pet.hunger, pet.thirst, pet.happiness], [40, 40, 40, 40]);
  assert.ok(Date.now() - pet.last_tick < 5000, 'relógio avança para agora');
  assert.ok(getDB().prepare('SELECT 1 FROM pokemon WHERE id = ?').get(pokemonId), 'Pokémon continua existindo');
});

test('com a trava desligada (pet_decay_paused = 0) a regra original de morte volta', async () => {
  setSystemSetting('pet_decay_paused', '0');
  try {
    assert.equal(isPetDecayPaused(), false);
    const pokemonId = petWithoutCareFor('lock-off@test', 2 * DAY);
    const state = await updatePetState('lock-off@test');
    assert.equal(state.dead, true);
    assert.equal(getDB().prepare('SELECT 1 FROM pokemon WHERE id = ?').get(pokemonId), undefined);
  } finally {
    setSystemSetting('pet_decay_paused', '1');
  }
});
