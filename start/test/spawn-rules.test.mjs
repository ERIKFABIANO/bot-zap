import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

// Banco isolado: nunca abre o banco de produção, sem rede nem WhatsApp.
const sandbox = mkdtempSync(join(tmpdir(), 'gameverse-spawn-test-'));
process.env.POKEMON_DB_PATH = join(sandbox, 'pokemon.db');

const here = dirname(fileURLToPath(import.meta.url));
const speciesFile = (id) => JSON.parse(readFileSync(join(here, `../dadospokeapi/species/${id}.json`), 'utf8'));

const { getDB } = await import('../dados/src/funcs/pokemon/core/database.js');
const spawn = await import('../dados/src/funcs/pokemon/core/spawn.js');
const { getPokedexCount } = await import('../dados/src/funcs/pokemon/core/trainer.js');
const raid = await import('../dados/src/funcs/pokemon/battle/raid.js');

const BANNED = [483, 484, 486, 487, 493, 718, 720, 800, 890];
const NATURAL_BIOMES = ['floresta', 'montanha', 'mar', 'deserto', 'caverna', 'cidade'];
const RARITIES = ['comum', 'incomum', 'raro', 'epico', 'ultra_raro', 'lendario', 'lendario_raro', 'mitico'];

test('nenhum bioma tem Mega, forma alternativa ou espécie fora da Pokédex nacional', () => {
  for (const [biome, data] of Object.entries(spawn.BIOMES)) {
    for (const id of data.pokemon) {
      assert.ok(Number.isInteger(id) && id >= 1 && id <= 1025, `${biome}: ${id}`);
    }
  }
});

test('sorteio natural: milhares de rodadas nunca devolvem deus banido ou forma', () => {
  for (const biome of [...NATURAL_BIOMES, 'safari']) {
    for (const rarity of RARITIES) {
      for (let i = 0; i < 300; i++) {
        const id = spawn.selectSpawnPokemon(biome, rarity, [], {});
        assert.equal(spawn.isBannedPokemon(id), false, `${biome}/${rarity}: ${id}`);
        assert.ok(id <= 1025, `${biome}/${rarity}: forma ${id}`);
      }
    }
  }
});

test('spawn natural completo nunca entrega Mega/deus; o dono ainda consegue forçar uma Mega', async () => {
  const db = getDB();
  const groupId = 'spawn-test@g.us';
  spawn.getOrCreateGroupSettings(groupId);
  db.prepare('UPDATE group_settings SET pokemon_enabled = 1 WHERE group_id = ?').run(groupId);
  for (let i = 0; i < 40; i++) {
    db.prepare('DELETE FROM active_spawns WHERE group_id = ?').run(groupId);
    const result = await spawn.createWildSpawn(groupId);
    assert.ok(result, 'spawn deveria acontecer com o grupo ativo');
    assert.equal(spawn.isBannedPokemon(result.speciesId), false, String(result.speciesId));
    assert.ok(result.speciesId <= 1025, `forma/Mega em spawn natural: ${result.speciesId}`);
  }
  // O dono (spawnpoke) passa o ID e ignora a regra natural: Mega X do Charizard.
  db.prepare('DELETE FROM active_spawns WHERE group_id = ?').run(groupId);
  const forced = await spawn.createWildSpawn(groupId, 10034, false, 50);
  assert.equal(forced.speciesId, 10034);
  assert.match(forced.speciesName, /mega/);
});

test('Pokédex não conta Mega nem forma enviada pelo dono acima do total nacional', () => {
  const db = getDB();
  const trainerId = 'dex-test@s.whatsapp.net';
  const insert = db.prepare('INSERT INTO pokedex (trainer_id, species_id, species_name) VALUES (?, ?, ?)');
  insert.run(trainerId, 25, 'pikachu');
  insert.run(trainerId, 10034, 'charizard-mega-x');
  insert.run(trainerId, 10079, 'rayquaza-mega');
  assert.equal(getPokedexCount(trainerId), 1);
});

test('todos os bosses da Mega Raid são formas Mega fora do spawn natural', () => {
  assert.equal(raid.RAID_BOSSES.length > 0, true);
  for (const boss of raid.MEGA_RAID_BOSSES) {
    assert.ok(boss.id > 10000 && /mega/.test(boss.name), boss.name);
    assert.ok(boss.id > 1025, boss.name);
  }
});
