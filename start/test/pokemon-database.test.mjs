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

test.after(() => {
  // The database handle exits with the test process. Removing this directory is
  // best-effort because Windows can keep the handle open briefly.
  try { rmSync(sandbox, { recursive: true, force: true }); } catch { /* noop */ }
});
