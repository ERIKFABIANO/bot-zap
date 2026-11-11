import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

process.env.POKEMON_DB_PATH = join(mkdtempSync(join(tmpdir(), 'gameverse-adjust-')), 'pokemon.db');
const { getDB } = await import('../dados/src/funcs/pokemon/core/database.js');
const { adminAdjustPokemon, getPokemonById } = await import('../dados/src/funcs/pokemon/core/trainer.js');
const db = getDB();

function snorlax() {
  db.prepare("INSERT OR IGNORE INTO trainers (id, name) VALUES ('adj@test', 'Adj')").run();
  return Number(db.prepare(`INSERT INTO pokemon (owner_id, species_id, species_name, level, exp, nature, ability, iv_hp, iv_atk, iv_def, iv_spa, iv_spd, iv_spe,
    ev_hp, ev_atk, ev_def, ev_spa, ev_spd, ev_spe, stat_hp, stat_atk, stat_def, stat_spa, stat_spd, stat_spe, current_hp, moves)
    VALUES ('adj@test', 143, 'snorlax', 98, 0, 'lonely', 'thick-fat', 4, 6, 12, 15, 14, 10, 0,0,0,0,0,0, 400, 250, 120, 150, 200, 70, 400, '[]')`).run().lastInsertRowid);
}

test('ajuste de dono: nível 100, Atk 31 e HP 28; os outros IVs ficam iguais e os atributos são recalculados', async () => {
  const id = snorlax();
  const result = await adminAdjustPokemon(id, { level: 100, ivs: { atk: 31, hp: 28 } });
  assert.deepEqual(result.before.ivs, [4, 6, 12, 15, 14, 10]);
  assert.deepEqual(result.after.ivs, [28, 31, 12, 15, 14, 10]);
  assert.equal(result.before.ivs.reduce((a, b) => a + b), 61);
  assert.equal(result.after.ivs.reduce((a, b) => a + b), 110);
  const p = getPokemonById(id);
  assert.equal(p.level, 100);
  assert.equal(p.exp, 5 * 99 ** 3, 'XP coerente com o nível 100');
  assert.ok(p.stat_atk > 250 && p.stat_hp > 400, 'atributos recalculados para cima');
  assert.equal(p.current_hp, p.stat_hp);
});

test('IV fora do intervalo é limitado a 0–31 e ID inexistente retorna nulo', async () => {
  const id = snorlax();
  const result = await adminAdjustPokemon(id, { ivs: { atk: 99, def: -5 } });
  assert.equal(result.after.ivs[1], 31);
  assert.equal(result.after.ivs[2], 0);
  assert.equal(result.after.level, 98, 'sem nível informado, o nível não muda');
  assert.equal(await adminAdjustPokemon(999999, { level: 100 }), null);
});

test('comando !pokedono ajustarpoke registra o ajuste no log de administração', () => {
  const src = readFileSync(new URL('../dados/src/funcs/pokemon/commands/pokedono.js', import.meta.url), 'utf8');
  assert.match(src, /case 'ajustarpoke':/);
  assert.match(src, /addLog\(LOG_TYPES\.ADMIN, \{ action: 'adjust_pokemon'/);
});
