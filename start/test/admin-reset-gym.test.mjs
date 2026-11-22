import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

process.env.POKEMON_DB_PATH = join(mkdtempSync(join(tmpdir(), 'gameverse-resetgym-')), 'pokemon.db');
const { getDB } = await import('../dados/src/funcs/pokemon/core/database.js');
const { findTrainersForAdmin, resetPlayerGymProgress } = await import('../dados/src/funcs/pokemon/battle/gym.js');
const db = getDB();
db.prepare(`INSERT INTO trainers (id, name, pokecoins, badges, gym_progress, elite_progress, is_champion, last_gym_loss, last_elite_loss)
  VALUES ('123456789@lid', 'Y A N G 7 7 7 ❤️🖤', 9999, '["a","b","c","d","e","f","g","h"]', 8, 4, 1, 5, 6)`).run();
db.prepare("INSERT INTO trainers (id, name, badges) VALUES ('555@lid', 'Outro', '[\"a\"]')").run();

test('acha o jogador pelo nome sem espaços, sem diferenciar maiúsculas, e pelo ID', () => {
  assert.deepEqual(findTrainersForAdmin('yang777').map(t => t.id), ['123456789@lid']);
  assert.deepEqual(findTrainersForAdmin('123456789@lid').map(t => t.id), ['123456789@lid']);
  assert.equal(findTrainersForAdmin('123456789@lid')[0].badges.length, 8);
  assert.deepEqual(findTrainersForAdmin('ninguem'), []);
});

test('reseta só o progresso de ginásio e Liga desse jogador', () => {
  const before = resetPlayerGymProgress('123456789@lid');
  assert.equal(before.is_champion, 1);
  const after = db.prepare('SELECT * FROM trainers WHERE id = ?').get('123456789@lid');
  assert.equal(after.badges, '[]');
  assert.deepEqual([after.gym_progress, after.elite_progress, after.is_champion, after.last_gym_loss, after.last_elite_loss], [0, 0, 0, 0, 0]);
  assert.equal(after.pokecoins, 9999, 'moedas não mudam');
  assert.equal(db.prepare('SELECT badges FROM trainers WHERE id = ?').get('555@lid').badges, '["a"]', 'outros jogadores não mudam');
  assert.equal(resetPlayerGymProgress('nao-existe'), null);
});

test('filtro alpha da box mostra só Pokémon Alpha', async () => {
  const { getBox, countBoxPokemon } = await import('../dados/src/funcs/pokemon/core/trainer.js');
  db.prepare("INSERT OR IGNORE INTO trainers (id, name) VALUES ('box@test', 'Box')").run();
  const add = alpha => db.prepare(`INSERT INTO pokemon (owner_id, species_id, species_name, level, nature, ability, is_alpha, in_box, moves) VALUES ('box@test', 25, 'pikachu', 10, 'hardy', 'static', ?, 1, '[]')`).run(alpha);
  add(1); add(0); add(0);
  assert.equal(countBoxPokemon('box@test', null, '', {}), 3);
  assert.equal(countBoxPokemon('box@test', null, '', { alpha: true }), 1);
  assert.equal(getBox('box@test', null, 1, 15, '', { alpha: true }).length, 1);
});
