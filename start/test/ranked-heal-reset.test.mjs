import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

// Banco isolado antes de importar os módulos Pokémon.
process.env.POKEMON_DB_PATH = join(mkdtempSync(join(tmpdir(), 'gameverse-rankheal-')), 'pokemon.db');
const { getDB } = await import('../dados/src/funcs/pokemon/core/database.js');
const store = await import('../dados/src/funcs/pokemon/ranked/store.js');

const db = store.rankedDB();
const moves = JSON.stringify([{ name: 'tackle', pp: 0, maxPp: 35 }, { name: 'growl', pp: 3, maxPp: 40 }]);

function trainer(id) { db.prepare('INSERT OR IGNORE INTO trainers (id, name) VALUES (?, ?)').run(id, id); }
function mon(owner, species, { hp = 1, status = 'burn' } = {}) {
  return Number(db.prepare(`INSERT INTO pokemon (owner_id, species_id, species_name, level, nature, ability, stat_hp, current_hp, status_condition, moves)
    VALUES (?, ?, ?, 20, 'hardy', 'static', 60, ?, ?, ?)`).run(owner, species, `sp${species}`, hp, status, moves).lastInsertRowid);
}
function preset(owner, cap, ids) { db.prepare('INSERT INTO rank_teams(user_id,cap,ids,updated_at) VALUES(?,?,?,?)').run(owner, cap, JSON.stringify(ids), Date.now()); }

test('reset único apaga todos os times salvos, encerra convites pendentes e registra auditoria', () => {
  trainer('a@test'); trainer('b@test');
  preset('a@test', 30, [mon('a@test', 1), mon('a@test', 4), mon('a@test', 7)]);
  preset('b@test', 50, [mon('b@test', 25)]);
  db.prepare("INSERT INTO rank_challenges(id,season_id,group_id,author_id,status,author_rp,cap,rules,team,fingerprint,created_at,expires_at) VALUES('c1',1,'g@g.us','a@test','pending',0,30,'{}','[]','x',?,?)").run(Date.now(), Date.now() + 60000);
  db.prepare("INSERT INTO rank_locks VALUES('a@test','challenge','c1')").run();
  db.prepare("DELETE FROM rank_meta WHERE key='teams_reset_20261108'").run();

  store.resetRankTeamsOnce(db);
  assert.equal(db.prepare('SELECT COUNT(*) n FROM rank_teams').get().n, 0);
  assert.equal(db.prepare("SELECT status FROM rank_challenges WHERE id='c1'").get().status, 'expired');
  assert.equal(store.lockFor('a@test'), null);
  const event = db.prepare("SELECT data FROM rank_audit WHERE event='rank_teams_reset' ORDER BY id DESC").get();
  assert.deepEqual(JSON.parse(event.data), { teams: 2, pendingChallenges: 1 });

  // Executa uma vez só: times montados depois do reset continuam salvos.
  preset('a@test', 30, [mon('a@test', 10)]);
  store.resetRankTeamsOnce(db);
  assert.equal(db.prepare('SELECT COUNT(*) n FROM rank_teams').get().n, 1);
});

test('cura da ranqueada: sem cooldown, restaura HP/status/PP só dos Pokémon dos times competitivos', () => {
  trainer('h@test');
  const inTeam = [mon('h@test', 1), mon('h@test', 4)];
  const otherCap = mon('h@test', 7);
  const outside = mon('h@test', 25);
  preset('h@test', 30, inTeam);
  preset('h@test', 50, [otherCap]);

  for (let round = 0; round < 3; round++) {
    // Cura seguida, sem tempo de espera.
    const healed = store.healRankTeam('h@test');
    assert.equal(healed.length, 3);
  }
  for (const id of [...inTeam, otherCap]) {
    const p = db.prepare('SELECT current_hp, stat_hp, status_condition, moves FROM pokemon WHERE id=?').get(id);
    assert.equal(p.current_hp, p.stat_hp);
    assert.equal(p.status_condition, 'none');
    assert.deepEqual(JSON.parse(p.moves).map(m => m.pp), [35, 40]);
  }
  const untouched = db.prepare('SELECT current_hp, status_condition FROM pokemon WHERE id=?').get(outside);
  assert.deepEqual(untouched, { current_hp: 1, status_condition: 'burn' }, 'Pokémon fora do time ranqueado não é curado');
});

test('cura da ranqueada exige time montado e é bloqueada durante convite ou partida', () => {
  trainer('n@test');
  assert.throws(() => store.healRankTeam('n@test'), /ainda não montou um time competitivo/);
  trainer('l@test');
  preset('l@test', 30, [mon('l@test', 1)]);
  db.prepare("INSERT INTO rank_locks VALUES('l@test','match','m1')").run();
  assert.throws(() => store.healRankTeam('l@test'), /termine a partida/);
});

test('ranqueada: menu, tela do time e resultado oferecem CURAR TIME; subcomando curar existe', () => {
  const ui = readFileSync(new URL('../dados/src/funcs/pokemon/ranked/ui.js', import.meta.url), 'utf8');
  assert.match(ui, /\['❤️ Curar time competitivo','curar'\]/);
  assert.match(ui, /if\(ids\.length\)buttons\.push\(quick\('❤️ CURAR TIME'/);
  assert.match(ui, /\[quick\('❤️ CURAR TIME',prefix\+'pkrank curar'\),quick\('NOVA PARTIDA'/);
  assert.match(ui, /\['curar','cura','heal'\]\.includes\(cmd\)/);
});

test('grupo ranqueado: !pkcurar / !pk curar / !centropokemon usam a cura da ranqueada (sem cooldown)', () => {
  const handler = readFileSync(new URL('../dados/src/funcs/pokemon/commands/handler.js', import.meta.url), 'utf8');
  assert.match(handler, /const RANK_HEAL_COMMANDS = new Set\(\['curar', 'heal', 'centro', 'centropokemon'\]\);/);
  const route = handler.indexOf("RANK_HEAL_COMMANDS.has(cmd) && groupId?.endsWith('@g.us') && isRankGroupEnabled(groupId)) return await handleRankCommand(sock,msg,userId,groupId,['curar'],prefix);");
  const guard = handler.indexOf('if (await guardRankMutation(sock,msg,userId,cmd,args,prefix)) return;');
  const normalHeal = handler.indexOf('return await cmdCurar(sock, msg, userId, groupId, prefix);');
  assert.ok(route > 0 && route < guard && route < normalHeal, 'a rota da cura ranqueada vem antes do Centro Pokémon comum');
  // Aliases pk* chegam ao handler já normalizados para estes nomes.
  const router = readFileSync(new URL('../dados/src/domains/pokemon/router.js', import.meta.url), 'utf8');
  assert.match(router, /\['pkcurar', 'curar'\], \['pkheal', 'heal'\], \['centropokemon', 'centropokemon'\], \['pkcentro', 'centropokemon'\]/);
});

test('isRankGroupEnabled distingue grupo ranqueado de grupo comum', () => {
  store.setRankGroup('owner@test', 'rank@g.us', true, 'Rank');
  assert.equal(store.isRankGroupEnabled('rank@g.us'), true);
  assert.equal(store.isRankGroupEnabled('comum@g.us'), false);
});

test('Box: filtro de raridade inclui Ultra Raro, Lendário Raro e Mítico na ordem certa', () => {
  const handler = readFileSync(new URL('../dados/src/funcs/pokemon/commands/handler.js', import.meta.url), 'utf8');
  const list = handler.match(/const rarities = (\[\['comum'.*?\]\]);/)[1];
  const keys = [...list.matchAll(/\['(\w+)',/g)].map(m => m[1]);
  assert.deepEqual(keys, ['comum', 'incomum', 'raro', 'epico', 'ultra_raro', 'lendario', 'lendario_raro', 'mitico']);
  assert.match(handler, /BOX_RARITIES = new Set\(\[[^\]]*'ultra_raro'[^\]]*'lendario_raro'/);
});

test('Box: buscar por raridade ultra_raro e lendario_raro filtra no banco', async () => {
  const { getBox } = await import('../dados/src/funcs/pokemon/core/trainer.js');
  trainer('box@test');
  const add = rarity => db.prepare(`INSERT INTO pokemon (owner_id, species_id, species_name, level, nature, ability, rarity, stat_hp, current_hp, moves, in_box, in_party, caught_at)
    VALUES ('box@test', 1, 'x', 10, 'hardy', 'a', ?, 10, 10, '[]', 1, 0, 1)`).run(rarity);
  add('ultra_raro'); add('lendario_raro'); add('lendario'); add('epico');
  assert.equal(getBox('box@test', null, 1, 20, '', { rarity: 'ultra_raro' }).length, 1);
  assert.equal(getBox('box@test', null, 1, 20, '', { rarity: 'lendario_raro' }).length, 1);
});
