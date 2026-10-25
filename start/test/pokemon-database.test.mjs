import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

// This test must never open the production database. The environment is set
// before the core module is imported, so better-sqlite3 creates an isolated DB.
const sandbox = mkdtempSync(join(tmpdir(), 'gameverse-pokemon-test-'));
process.env.POKEMON_DB_PATH = join(sandbox, 'pokemon.db');

const { getDB, checkpointPokemonDatabase } = await import('../dados/src/funcs/pokemon/core/database.js');
const { changePokemonAffinity, applyCaptureAffinity } = await import('../dados/src/funcs/pokemon/core/affinity.js');
const { createTradeProposal, acceptTrade } = await import('../dados/src/funcs/pokemon/core/trade.js');
const { getBox, countBoxPokemon } = await import('../dados/src/funcs/pokemon/core/trainer.js');

test('Box filtra por tipo, raridade, nível, shiny e favorito e ordena por nível', () => {
  const owner = 'box-filter@test';
  getDB().prepare('INSERT INTO trainers (id, name) VALUES (?, ?)').run(owner, 'Box Filter');
  const insert = getDB().prepare(`INSERT INTO pokemon
    (owner_id, species_id, species_name, level, nature, ability, type1, rarity, is_shiny, is_favorite, stat_hp, current_hp, moves, in_box, in_party, caught_at)
    VALUES (?, ?, ?, ?, 'hardy', 'overgrow', ?, ?, ?, ?, 50, 50, '[]', 1, 0, ?)`);
  insert.run(owner, 4, 'charmander', 25, 'fire', 'comum', 1, 1, 1);
  insert.run(owner, 6, 'charizard', 80, 'fire', 'raro', 1, 1, 2);
  insert.run(owner, 7, 'squirtle', 50, 'water', 'raro', 1, 1, 3);
  insert.run(owner, 37, 'vulpix', 60, 'fire', 'raro', 0, 1, 4);

  const filters = { type: 'fire', rarity: 'raro', minLevel: 40, maxLevel: 100, shiny: true, favorite: true, sort: 'nivel' };
  const result = getBox(owner, null, 1, 20, '', filters);
  assert.deepEqual(result.map(p => p.species_name), ['charizard']);
  assert.equal(countBoxPokemon(owner, null, '', filters), 1);
});

test('pokemon database creates its essential schema in an isolated file', () => {
  const db = getDB();
  const tables = db.prepare(`
    SELECT name FROM sqlite_master
    WHERE type = 'table' AND name IN ('trainers', 'pokemon', 'inventory', 'pokemon_logs')
  `).all().map(row => row.name);

  assert.deepEqual(tables.sort(), ['inventory', 'pokemon', 'pokemon_logs', 'trainers']);
});

test('pokemon data is persisted and WAL can be checkpointed before shutdown', () => {
  const db = getDB();
  db.prepare('INSERT INTO trainers (id, name, pokecoins) VALUES (?, ?, ?)')
    .run('test-trainer', 'Trainer de teste', 700);
  db.prepare(`
    INSERT INTO pokemon (owner_id, species_id, species_name, nature, ability, level, current_hp)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run('test-trainer', 25, 'pikachu', 'hardy', 'static', 10, 30);

  const pokemon = db.prepare('SELECT species_name, level, current_hp FROM pokemon WHERE owner_id = ?')
    .get('test-trainer');
  assert.deepEqual(pokemon, { species_name: 'pikachu', level: 10, current_hp: 30 });
  assert.equal(checkpointPokemonDatabase(), true);
});

test('affinity is capped and a Luxury Ball bonus updates both evolution fields', () => {
  const db = getDB();
  const pokemonId = db.prepare(`
    INSERT INTO pokemon (owner_id, species_id, species_name, nature, ability, happiness, friendship)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run('test-trainer', 133, 'eevee', 'hardy', 'run-away', 254, 254).lastInsertRowid;

  const afterLuxuryBall = applyCaptureAffinity(pokemonId, 2);
  assert.equal(afterLuxuryBall.happiness, 255);
  assert.equal(afterLuxuryBall.friendship, 255);

  const afterPenalty = changePokemonAffinity(pokemonId, { happiness: -999, friendship: -999 });
  assert.equal(afterPenalty.happiness, 0);
  assert.equal(afterPenalty.friendship, 0);
});

test('a valid Pokémon trade atomically changes both owners', () => {
  const db = getDB();
  db.prepare('INSERT INTO trainers (id, name) VALUES (?, ?)').run('trainer-a', 'A');
  db.prepare('INSERT INTO trainers (id, name) VALUES (?, ?)').run('trainer-b', 'B');
  const insertPokemon = db.prepare(`
    INSERT INTO pokemon (owner_id, species_id, species_name, nature, ability)
    VALUES (?, ?, ?, ?, ?)
  `);
  const aPokemon = insertPokemon.run('trainer-a', 1, 'bulbasaur', 'hardy', 'overgrow').lastInsertRowid;
  const bPokemon = insertPokemon.run('trainer-b', 4, 'charmander', 'hardy', 'blaze').lastInsertRowid;

  const proposal = createTradeProposal('trainer-a', 'trainer-b', 'group-test', aPokemon, bPokemon);
  assert.equal(proposal.success, true);

  const accepted = acceptTrade(proposal.trade.id, 'trainer-b', 'group-test');
  assert.equal(accepted.success, true);
  assert.equal(db.prepare('SELECT owner_id FROM pokemon WHERE id = ?').get(aPokemon).owner_id, 'trainer-b');
  assert.equal(db.prepare('SELECT owner_id FROM pokemon WHERE id = ?').get(bPokemon).owner_id, 'trainer-a');
});

test.after(() => {
  // The database handle exits with the test process. Removing this directory is
  // best-effort because Windows can keep the handle open briefly.
  try { rmSync(sandbox, { recursive: true, force: true }); } catch { /* noop */ }
});
