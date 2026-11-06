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

test('regra de spawn natural: deuses banidos, Megas e formas ficam bloqueados', () => {
  for (const id of BANNED) assert.equal(spawn.isBlockedFromNaturalSpawn(id), true, String(id));
  for (const id of [10033, 10034, 10079, 10195, 99999]) assert.equal(spawn.isBlockedFromNaturalSpawn(id), true, String(id));
  for (const name of ['charizard-mega-x', 'rayquaza-mega', 'venusaur-gmax', 'groudon-primal', 'arceus', 'giratina-origin']) {
    assert.equal(spawn.isBlockedFromNaturalSpawn(name), true, name);
  }
  for (const empty of [0, null, undefined, -3]) assert.equal(spawn.isBlockedFromNaturalSpawn(empty), true, String(empty));
  for (const id of [1, 25, 150, 289, 1025]) assert.equal(spawn.isBlockedFromNaturalSpawn(id), false, String(id));
});

test('nenhum bioma tem Mega, forma alternativa ou espécie fora da Pokédex nacional', () => {
  for (const [biome, data] of Object.entries(spawn.BIOMES)) {
    for (const id of data.pokemon) {
      assert.ok(Number.isInteger(id) && id >= 1 && id <= spawn.MAX_NATIONAL_DEX_ID, `${biome}: ${id}`);
    }
  }
});

test('biomas novos: sem repetição, sem lendário/mítico oficial, sem Ultra Beast e sem deus banido', () => {
  for (const biome of NATURAL_BIOMES) {
    const ids = spawn.BIOMES[biome].pokemon;
    assert.equal(new Set(ids).size, ids.length, `${biome} tem ids repetidos`);
  }
  // Os Pokémon adicionados pela atualização ficam depois do comentário marcador no código.
  const source = readFileSync(join(here, '../dados/src/funcs/pokemon/core/spawn.js'), 'utf8');
  const added = [...source.matchAll(/\/\/ Atualização: novos Pokémon neste bioma\n\s*([\d,]+)/g)]
    .flatMap((m) => m[1].split(',').map(Number).filter(Boolean));
  assert.ok(added.length >= 240, `esperava ~246 novos, achei ${added.length}`);
  for (const id of added) {
    const s = speciesFile(id);
    assert.equal(s.is_legendary || s.is_mythical, false, `${id} ${s.name} é lendário/mítico`);
    assert.equal(BANNED.includes(id), false, `${id} é deus banido`);
    assert.equal((id >= 793 && id <= 799) || (id >= 803 && id <= 806), false, `${id} é Ultra Beast`);
    assert.ok(!['lendario', 'mitico'].includes(spawn.getPokemonRarity(id)), `${id} tem raridade lendária`);
  }
});

test('sorteio natural: milhares de rodadas nunca devolvem deus banido, Mega ou forma', () => {
  for (const biome of [...NATURAL_BIOMES, 'safari']) {
    for (const rarity of RARITIES) {
      for (let i = 0; i < 300; i++) {
        const id = spawn.selectSpawnPokemon(biome, rarity, [], {});
        assert.equal(spawn.isBlockedFromNaturalSpawn(id), false, `${biome}/${rarity}: ${id}`);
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
    assert.equal(spawn.isBlockedFromNaturalSpawn(result.speciesId), false, String(result.speciesId));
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
    assert.equal(spawn.isBlockedFromNaturalSpawn(boss.id), true, boss.name);
  }
});
