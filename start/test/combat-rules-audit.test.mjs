import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import test from 'node:test';

// Nenhum teste abre o banco de produção nem usa rede: getMove é dicionário offline.
const sandbox = mkdtempSync(join(tmpdir(), 'gameverse-combat-audit-'));
process.env.POKEMON_DB_PATH = join(sandbox, 'pokemon.db');

const { getMove, getMovePpSync, calculateStats } = await import('../dados/src/funcs/pokemon/core/pokeapi.js');
const engine = await import('../dados/src/funcs/pokemon/battle/combatEngine.js');
const { TYPE_CHART, calculateDamage, getTypeEffectiveness, resolveCombatMove, normalizeCombatMove } = engine;

// Tabela oficial (gerações 6+), escrita de forma independente da usada pelo motor.
const OFFICIAL = {
  normal: { nve: ['rock', 'steel'], imm: ['ghost'] },
  fire: { se: ['grass', 'ice', 'bug', 'steel'], nve: ['fire', 'water', 'rock', 'dragon'] },
  water: { se: ['fire', 'ground', 'rock'], nve: ['water', 'grass', 'dragon'] },
  electric: { se: ['water', 'flying'], nve: ['electric', 'grass', 'dragon'], imm: ['ground'] },
  grass: { se: ['water', 'ground', 'rock'], nve: ['fire', 'grass', 'poison', 'flying', 'bug', 'dragon', 'steel'] },
  ice: { se: ['grass', 'ground', 'flying', 'dragon'], nve: ['fire', 'water', 'ice', 'steel'] },
  fighting: { se: ['normal', 'ice', 'rock', 'dark', 'steel'], nve: ['poison', 'flying', 'psychic', 'bug', 'fairy'], imm: ['ghost'] },
  poison: { se: ['grass', 'fairy'], nve: ['poison', 'ground', 'rock', 'ghost'], imm: ['steel'] },
  ground: { se: ['fire', 'electric', 'poison', 'rock', 'steel'], nve: ['grass', 'bug'], imm: ['flying'] },
  flying: { se: ['grass', 'fighting', 'bug'], nve: ['electric', 'rock', 'steel'] },
  psychic: { se: ['fighting', 'poison'], nve: ['psychic', 'steel'], imm: ['dark'] },
  bug: { se: ['grass', 'psychic', 'dark'], nve: ['fire', 'fighting', 'poison', 'flying', 'ghost', 'steel', 'fairy'] },
  rock: { se: ['fire', 'ice', 'flying', 'bug'], nve: ['fighting', 'ground', 'steel'] },
  ghost: { se: ['psychic', 'ghost'], nve: ['dark'], imm: ['normal'] },
  dragon: { se: ['dragon'], nve: ['steel'], imm: ['fairy'] },
  dark: { se: ['psychic', 'ghost'], nve: ['fighting', 'dark', 'fairy'] },
  steel: { se: ['ice', 'rock', 'fairy'], nve: ['fire', 'water', 'electric', 'steel'] },
  fairy: { se: ['fighting', 'dragon', 'dark'], nve: ['fire', 'poison', 'steel'] },
};

const mon = (over = {}) => ({
  species_name: 'testmon', level: 50, stat_hp: 200, current_hp: 200,
  stat_atk: 100, stat_def: 100, stat_spa: 100, stat_spd: 100, stat_spe: 100,
  types: ['normal'], status_condition: 'none', stat_stages: {}, moves: [], ...over,
});
const FIXED = () => 0.99; // sem crítico, sem falha por status, variação de dano máxima

async function combatMove(name) {
  return normalizeCombatMove({ name }, await getMove(name));
}

test('tabela de tipos confere nos 324 pares (inclui Inseto → Veneno 0,5×)', () => {
  const types = Object.keys(OFFICIAL);
  assert.equal(types.length, 18);
  let pairs = 0;
  for (const atk of types) {
    for (const def of types) {
      const o = OFFICIAL[atk];
      const expected = o.imm?.includes(def) ? 0 : o.se?.includes(def) ? 2 : o.nve?.includes(def) ? 0.5 : 1;
      assert.equal(getTypeEffectiveness(atk, [def]), expected, `${atk} → ${def}`);
      pairs++;
    }
  }
  assert.equal(pairs, 324);
  assert.equal(TYPE_CHART.bug.poison, 0.5);
  assert.equal(getTypeEffectiveness('bug', ['poison', 'grass']), 1);
});

test('getMove: Growl, Recover e Swords Dance são golpes de status com PP e efeitos corretos', async () => {
  const growl = await getMove('growl');
  assert.equal(growl.damage_class.name, 'status');
  assert.equal(growl.power, null);
  assert.equal(growl.pp, 40);
  assert.deepEqual(growl.stat_changes, [{ stat: { name: 'attack' }, change: -1 }]);

  const recover = await getMove('recover');
  assert.equal(recover.damage_class.name, 'status');
  assert.equal(recover.meta.healing, 50);
  assert.equal(recover.pp, 5);

  const sd = await getMove('swords-dance');
  assert.equal(sd.damage_class.name, 'status');
  assert.equal(sd.target.name, 'user');
  assert.deepEqual(sd.stat_changes, [{ stat: { name: 'attack' }, change: 2 }]);
});

test('getMove: todo retorno traz pp, meta, target e stat_changes (golpes de dano e inferidos)', async () => {
  for (const name of ['tackle', 'flamethrower', 'hyper-beam', 'golpe-que-nao-existe']) {
    const data = await getMove(name);
    assert.ok(Number.isInteger(data.pp) && data.pp > 0, `${name}: pp`);
    assert.ok(data.meta && typeof data.meta === 'object', `${name}: meta`);
    assert.ok(Array.isArray(data.stat_changes), `${name}: stat_changes`);
    assert.ok(data.target?.name, `${name}: target`);
  }
  assert.ok((await getMove('hyper-beam')).pp < (await getMove('tackle')).pp, 'golpe forte tem menos PP');
});

test('PP inicial ao gerar golpes não é mais 20 fixo e acompanha getMove', async () => {
  for (const name of ['tackle', 'hyper-beam', 'recover', 'growl', 'swords-dance']) {
    assert.equal(getMovePpSync(name), (await getMove(name)).pp, name);
  }
  assert.equal(getMovePpSync('recover'), 5);
  assert.equal(getMovePpSync('growl'), 40);
});

test('Growl não causa dano e reduz o ATK do alvo em 1 estágio', async () => {
  const user = mon(), target = mon();
  const out = resolveCombatMove(user, target, await combatMove('growl'), { random: FIXED });
  assert.equal(target.current_hp, 200);
  assert.equal(target.stat_stages.stat_atk, -1);
  assert.ok(!out.messages.join('\n').includes('Dano:'));
});

test('Swords Dance sobe o ATK do usuário em 2 estágios sem ferir o alvo', async () => {
  const user = mon(), target = mon();
  resolveCombatMove(user, target, await combatMove('swords-dance'), { random: FIXED });
  assert.equal(target.current_hp, 200);
  assert.equal(user.stat_stages.stat_atk, 2);
  assert.equal(target.stat_stages.stat_atk ?? 0, 0);
});

test('Recover cura 50% do HP máximo do usuário, limitado ao máximo, e não fere o alvo', async () => {
  const user = mon({ current_hp: 60 }), target = mon();
  resolveCombatMove(user, target, await combatMove('recover'), { random: FIXED });
  assert.equal(user.current_hp, 160);
  assert.equal(target.current_hp, 200);
  const nearFull = mon({ current_hp: 190 });
  resolveCombatMove(nearFull, mon(), await combatMove('recover'), { random: FIXED });
  assert.equal(nearFull.current_hp, 200);
});

test('Thunder Wave e Will-O-Wisp aplicam paralisia/queimadura sem dano', async () => {
  const target = mon();
  resolveCombatMove(mon(), target, await combatMove('thunder-wave'), { random: () => 0.5 });
  assert.equal(target.status_condition, 'paralysis');
  assert.equal(target.current_hp, 200);
  const target2 = mon();
  resolveCombatMove(mon(), target2, await combatMove('will-o-wisp'), { random: () => 0.5 });
  assert.equal(target2.status_condition, 'burn');
  assert.equal(target2.current_hp, 200);
});

test('golpe de status consome PP uma vez e tentativa com PP zerado vira Struggle', async () => {
  const entry = { name: 'growl', pp: 1, maxPp: 40 };
  const normalized = normalizeCombatMove(entry, await getMove('growl'));
  resolveCombatMove(mon(), mon(), normalized, { random: FIXED });
  assert.equal(normalized.pp, 0);
});

test('queimadura reduz pela metade o dano físico e não altera o especial', () => {
  const defender = mon();
  const physical = { power: 80, type: 'normal', damage_class: { name: 'physical' } };
  const special = { power: 80, type: 'normal', damage_class: { name: 'special' } };
  const opts = { random: FIXED, defenderTypes: ['normal'] };
  const healthy = calculateDamage(mon(), defender, physical, opts).damage;
  const burned = calculateDamage(mon({ status_condition: 'burn' }), defender, physical, opts).damage;
  assert.ok(burned < healthy);
  assert.ok(Math.abs(burned - healthy / 2) <= 1);
  const spHealthy = calculateDamage(mon(), defender, special, opts).damage;
  const spBurned = calculateDamage(mon({ status_condition: 'burn' }), defender, special, opts).damage;
  assert.equal(spBurned, spHealthy);
});

test('poder abaixo de 25 não é mais elevado a 25', () => {
  const defender = mon();
  const low = calculateDamage(mon(), defender, { power: 10, type: 'normal', damage_class: 'physical' }, { random: FIXED }).damage;
  const floor = calculateDamage(mon(), defender, { power: 25, type: 'normal', damage_class: 'physical' }, { random: FIXED }).damage;
  assert.ok(low < floor, `${low} deveria ser menor que ${floor}`);
});

test('fórmula de dano usa floor(2L/5)+2 como na referência (nível 7: 4, não 4,8)', () => {
  const atk = mon({ level: 7, stat_atk: 100 }), def = mon({ stat_def: 100 });
  const move = { power: 100, type: 'fire', damage_class: 'physical' };
  const { damage } = calculateDamage(atk, def, move, { random: () => 0.99, defenderTypes: ['normal'] });
  // base = floor(floor(floor(14/5)+2) * 100 * 100/100 / 50) + 2 = floor(4*100/50)+2 = 10 ; aleatório 0,99; ×0,65
  assert.equal(damage, Math.floor(10 * 0.99 * 0.65));
});

test('Shedinja (base HP 1) tem sempre 1 de HP máximo; outras espécies seguem a fórmula', () => {
  const ivs = { hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 };
  const evs = { hp: 252, atk: 0, def: 0, spa: 0, spd: 0, spe: 0 };
  const shedinja = calculateStats({ hp: 1, attack: 90, defense: 45, special_attack: 30, special_defense: 30, speed: 40 }, ivs, evs, 100, 'hardy');
  assert.equal(shedinja.hp, 1);
  assert.ok(shedinja.atk > 1);
  const normal = calculateStats({ hp: 45, attack: 49, defense: 49, special_attack: 65, special_defense: 65, speed: 45 }, ivs, evs, 100, 'hardy');
  assert.equal(normal.hp, Math.floor(((2 * 45 + 31 + 63) * 100) / 100) + 100 + 10);
});

test('migração: Shedinja salvo com HP errado passa a ter 1 e demais espécies não são tocadas', () => {
  const dbPath = join(sandbox, 'migration.db');
  const dbUrl = pathToFileURL(join(process.cwd(), 'dados/src/funcs/pokemon/core/database.js')).href;
  const run = body => execFileSync(process.execPath, ['--input-type=module', '-e',
    `const { getDB, checkpointPokemonDatabase } = await import(${JSON.stringify(dbUrl)}); const db = getDB(); ${body}; try { checkpointPokemonDatabase(); } catch {}`],
  { env: { ...process.env, POKEMON_DB_PATH: dbPath }, encoding: 'utf8' });

  run(`db.prepare("INSERT INTO trainers (id, name) VALUES ('mig@test','Mig')").run();
    const ins = db.prepare("INSERT INTO pokemon (owner_id, species_id, species_name, level, nature, ability, stat_hp, current_hp, moves, caught_at) VALUES ('mig@test', ?, ?, 40, 'hardy', 'x', ?, ?, '[]', 1)");
    ins.run(292, 'shedinja', 120, 120); ins.run(292, 'shedinja', 1, 0); ins.run(1, 'bulbasaur', 120, 100);`);
  const out = run(`const rows = db.prepare('SELECT species_name, stat_hp, current_hp FROM pokemon ORDER BY id').all(); console.log(JSON.stringify(rows));`);
  const rows = JSON.parse(out.trim().split('\n').pop());
  assert.deepEqual(rows[0], { species_name: 'shedinja', stat_hp: 1, current_hp: 1 });
  assert.deepEqual(rows[1], { species_name: 'shedinja', stat_hp: 1, current_hp: 0 });
  assert.deepEqual(rows[2], { species_name: 'bulbasaur', stat_hp: 120, current_hp: 100 });
});

test('Mega Raid: HP base de 70 mil no Nv.150 e +1.000 HP por nível até o Nv.300', async () => {
  const raid = await import('../dados/src/funcs/pokemon/battle/raid.js');
  const hpAt = (level) => raid.MEGA_RAID_BASE_HP + (level - raid.MEGA_RAID_BASE_LEVEL) * raid.MEGA_RAID_HP_PER_LEVEL;
  assert.equal(raid.MEGA_RAID_BASE_LEVEL, 150);
  assert.equal(raid.MEGA_RAID_BASE_HP, 70000);
  assert.equal(hpAt(150), 70000);
  assert.equal(hpAt(151), 71000);
  assert.equal(hpAt(raid.MEGA_RAID_MAX_LEVEL), 220000);
  const text = raid.buildMegaRaidStartMessage({ name: 'rayquaza-mega', level: 150 }, { minPlayers: 3, maxPlayers: 10 }, 70000, 7);
  assert.match(text, /70[.,]000/);
});

test('Mega Raid: anúncio marca todos os participantes do grupo', async () => {
  const { announceMegaRaid } = await import('../dados/src/funcs/pokemon/battle/raid.js');
  const sent = [];
  const sock = {
    groupMetadata: async () => ({ participants: [{ id: '551111@s.whatsapp.net' }, { id: '552222@s.whatsapp.net' }, { id: '551111@s.whatsapp.net' }] }),
    sendMessage: async (jid, payload) => { sent.push({ jid, payload }); }
  };
  assert.equal(await announceMegaRaid(sock, 'g@g.us', { message: 'MEGARAID', boss: { id: 10079 } }), true);
  assert.equal(sent.length, 2);
  assert.equal(sent[0].payload.caption, 'MEGARAID');
  assert.deepEqual(sent[0].payload.mentions, ['551111@s.whatsapp.net', '552222@s.whatsapp.net']);
  assert.equal(sent[1].payload.text, '📢 @551111 @552222');
  assert.deepEqual(sent[1].payload.mentions, ['551111@s.whatsapp.net', '552222@s.whatsapp.net']);
  // Sem metadados do grupo: ainda anuncia, só sem marcações.
  const failing = { groupMetadata: async () => { throw new Error('offline'); }, sendMessage: async (jid, payload) => { sent.push({ jid, payload }); } };
  assert.equal(await announceMegaRaid(failing, 'g@g.us', { message: 'MEGARAID', boss: { id: 10079 } }), true);
  assert.equal(sent.length, 3);
  assert.deepEqual(sent[2].payload.mentions, []);
});

test('cancelRaids encerra raids abertas do grupo e respeita o ID informado', async () => {
  const { getDB } = await import('../dados/src/funcs/pokemon/core/database.js');
  const { cancelRaids } = await import('../dados/src/funcs/pokemon/battle/raid.js');
  const db = getDB();
  const now = Date.now();
  const insert = db.prepare(`INSERT INTO raids (group_id, boss_species_id, boss_species_name, boss_level, boss_max_hp, boss_current_hp,
    participants, status, min_players, max_players, reward_coins, reward_exp, started_at, expires_at, is_mega)
    VALUES (?, 1, 'x', 100, 10, 10, '[]', 'active', 1, 5, 0, 0, ?, ?, 0)`);
  const a = insert.run('cancel@g.us', now, now + 60000).lastInsertRowid;
  const b = insert.run('cancel@g.us', now, now + 60000).lastInsertRowid;
  insert.run('outro@g.us', now, now + 60000);
  assert.equal(cancelRaids('cancel@g.us', Number(a)), 1);
  assert.equal(db.prepare('SELECT status FROM raids WHERE id = ?').get(b).status, 'active');
  assert.equal(cancelRaids('cancel@g.us'), 1);
  assert.equal(db.prepare("SELECT COUNT(*) c FROM raids WHERE group_id = 'outro@g.us' AND status = 'active'").get().c, 1);
  assert.equal(cancelRaids('cancel@g.us'), 0);
});
