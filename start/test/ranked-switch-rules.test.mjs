import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

// Ranqueada igual à Liga: escolha manual após desmaio e no máximo 5 trocas voluntárias.
process.env.POKEMON_DB_PATH = join(mkdtempSync(join(tmpdir(), 'gameverse-rankswitch-')), 'pokemon.db');
const { resolveCombatTurn } = await import('../dados/src/funcs/pokemon/battle/combatEngine.js');
const store = await import('../dados/src/funcs/pokemon/ranked/store.js');
const { performRankAction } = await import('../dados/src/funcs/pokemon/ranked/battle.js');
const { RANK_MAX_SWITCHES, DEFAULT_RULES } = await import('../dados/src/funcs/pokemon/ranked/rules.js');

const FIXED = () => 0.99;
const KO = { name: 'tackle', power: 999, type: 'normal', damage_class: 'physical', accuracy: 100, pp: 10, maxPp: 10 };
const mon = (id, over = {}) => ({
  id, owner_id: over.owner_id || 'x', species_name: `mon${id}`, level: 50, stat_hp: 100, current_hp: 100,
  stat_atk: 300, stat_def: 50, stat_spa: 50, stat_spd: 50, stat_spe: 50,
  types: ['normal'], status_condition: 'none', stat_stages: {}, moves: [{ ...KO }], ...over
});

test('motor: sem troca automática, com 2+ reservas o Pokémon desmaiado fica em campo e a vez é do dono dele', () => {
  const own = [mon(1)], enemy = [mon(2, { current_hp: 1 }), mon(3), mon(4)];
  const out = resolveCombatTurn(own, enemy, 0, 0, own[0].moves[0], { random: FIXED, autoSwitch: false });
  assert.equal(out.winner, null);
  assert.equal(out.enemyIndex, 0, 'continua no desmaiado até o dono escolher');
  assert.equal(out.nextActor, 'enemy');
  assert.ok(out.messages.some(m => /desmaiou! Escolha o próximo/.test(m)));
  assert.ok(!out.messages.some(m => /TROCA AUTOMÁTICA/.test(m)));
});

test('motor: sem troca automática, com só 1 reserva ela entra sozinha (como na Liga)', () => {
  const own = [mon(1)], enemy = [mon(2, { current_hp: 1 }), mon(3, { current_hp: 0 }), mon(4)];
  const out = resolveCombatTurn(own, enemy, 0, 0, own[0].moves[0], { random: FIXED, autoSwitch: false });
  assert.equal(out.enemyIndex, 2);
  assert.ok(out.messages.some(m => /TROCA AUTOMÁTICA/.test(m)));
});

test('motor: PvP continua com troca automática (padrão)', () => {
  const own = [mon(1)], enemy = [mon(2, { current_hp: 1 }), mon(3), mon(4)];
  const out = resolveCombatTurn(own, enemy, 0, 0, own[0].moves[0], { random: FIXED });
  assert.equal(out.enemyIndex, 1);
  assert.ok(out.messages.some(m => /TROCA AUTOMÁTICA/.test(m)));
});

function createMatch(id, teamA, teamB, turnUser = 'a@test') {
  const db = store.rankedDB();
  const now = Date.now();
  db.prepare(`INSERT INTO rank_matches(id,challenge_id,season_id,group_id,author_id,acceptor_id,status,rules,terms,team_a,team_b,turn_user,expires_at,started_at)
    VALUES(?,?,1,'g@g.us','a@test','b@test','active',?,?,?,?,?,?,?)`)
    .run(id, 'c-' + id, JSON.stringify(DEFAULT_RULES), JSON.stringify({ cap: 50 }), JSON.stringify(teamA), JSON.stringify(teamB), turnUser, now + 60000, now);
  return store.matchById(id);
}

test('ranqueada: no máximo 5 trocas voluntárias por jogador; a contagem fica salva na partida', () => {
  const teamA = [mon(11, { owner_id: 'a@test' }), mon(12, { owner_id: 'a@test' }), mon(13, { owner_id: 'a@test' })];
  const teamB = [mon(21, { owner_id: 'b@test' }), mon(22, { owner_id: 'b@test' }), mon(23, { owner_id: 'b@test' })];
  let m = createMatch('sw1', teamA, teamB);
  const targets = ['12', '11', '13', '11', '12'];
  for (let i = 0; i < RANK_MAX_SWITCHES; i++) {
    // O turno alterna: B também troca para devolver a vez a A (B tem seu próprio limite).
    m = performRankAction('a@test', 'g@g.us', m.id, m.version, 'trocar', targets[i]);
    assert.equal(m.switches_a, i + 1);
    if (m.turn_user === 'b@test') m = performRankAction('b@test', 'g@g.us', m.id, m.version, 'trocar', i % 2 ? '21' : '22');
  }
  assert.equal(m.switches_b, RANK_MAX_SWITCHES);
  assert.throws(() => performRankAction('a@test', 'g@g.us', m.id, m.version, 'trocar', '13'), /já usou as 5 trocas/);
});

test('ranqueada: troca depois de desmaio é obrigatória, não conta no limite e mantém a vez', () => {
  const teamA = [mon(31, { owner_id: 'a@test', current_hp: 0 }), mon(32, { owner_id: 'a@test' }), mon(33, { owner_id: 'a@test' })];
  const teamB = [mon(41, { owner_id: 'b@test' }), mon(42, { owner_id: 'b@test' }), mon(43, { owner_id: 'b@test' })];
  store.rankedDB().prepare("UPDATE rank_matches SET status='finished' WHERE status='active'").run();
  let m = createMatch('sw2', teamA, teamB);
  // Mesmo com o limite já usado, a troca forçada é permitida.
  store.rankedDB().prepare("UPDATE rank_matches SET switches_a=? WHERE id='sw2'").run(RANK_MAX_SWITCHES);
  m = store.matchById('sw2');
  assert.throws(() => performRankAction('a@test', 'g@g.us', m.id, m.version, 'atacar', '1'), /desmaiou/);
  m = performRankAction('a@test', 'g@g.us', m.id, m.version, 'trocar', '32');
  assert.equal(m.switches_a, RANK_MAX_SWITCHES, 'troca forçada não soma');
  assert.equal(m.active_a, 1);
  assert.equal(m.turn_user, 'a@test', 'depois da troca forçada quem age é o mesmo jogador');
});

test('ranqueada: o ataque usa o motor sem troca automática e a tela mostra as trocas restantes', () => {
  const battle = readFileSync(new URL('../dados/src/funcs/pokemon/ranked/battle.js', import.meta.url), 'utf8');
  assert.match(battle, /resolveCombatTurn\(own,enemy,m\[ownKey\],m\[enemyKey\],move,\{autoSwitch:false\}\)/);
  const ui = readFileSync(new URL('../dados/src/funcs/pokemon/ranked/ui.js', import.meta.url), 'utf8');
  assert.match(ui, /Trocas restantes: \$\{switchesLeft\}\/\$\{RANK_MAX_SWITCHES\}/);
  assert.match(ui, /canSwitch:fainted\|\|switchesLeft>0/);
});
