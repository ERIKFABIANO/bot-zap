import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

// Banco isolado: nunca abre o banco de produção, sem rede nem WhatsApp.
const sandbox = mkdtempSync(join(tmpdir(), 'gameverse-bossai-test-'));
process.env.POKEMON_DB_PATH = join(sandbox, 'pokemon.db');

const { getDB } = await import('../dados/src/funcs/pokemon/core/database.js');
const { startEliteFourChallenge, startChampionChallenge, startGymChallenge, resetPokemonLeague } = await import('../dados/src/funcs/pokemon/battle/gym.js');
const { getActiveNpcTeamBattle, performPlayerMove, performSwitch } = await import('../dados/src/funcs/pokemon/battle/npcBattle.js');

const db = getDB();
let seq = 1;

function newTrainer(extra = {}) {
  const id = `bossai-${seq++}@test`;
  db.prepare('INSERT INTO trainers (id, name, pokecoins, badges, gym_progress, level) VALUES (?, ?, 1000, ?, ?, 50)')
    .run(id, id, JSON.stringify(new Array(8).fill('x').map((v, i) => `b${i}`)), extra.gym_progress ?? 8);
  return id;
}

// Time do jogador fraco no ataque e muito resistente: o chefe nunca é derrubado por acidente.
function insertTanks(ownerId, count = 3) {
  const moves = [{ name: 'flamethrower', pp: 15, maxPp: 15 }, { name: 'tackle', pp: 35, maxPp: 35 }];
  for (let i = 0; i < count; i++) {
    db.prepare(`INSERT INTO pokemon (owner_id, species_id, species_name, nature, ability, level, stat_hp, stat_atk, stat_def, stat_spa, stat_spd, stat_spe, current_hp, moves, in_party, party_slot, in_box)
      VALUES (?, ?, ?, 'hardy', 'static', 90, 9000, 1, 9000, 1, 9000, 50, 9000, ?, 1, ?, 0)`).run(ownerId, 1 + i, `tank-${i}`, JSON.stringify(moves), i);
  }
}

function rewriteSession(session, { npcTeam, playerSnapshot }) {
  if (npcTeam) db.prepare('UPDATE npc_battles SET npc_team = ? WHERE id = ?').run(JSON.stringify(npcTeam), session.id);
  if (playerSnapshot) db.prepare('UPDATE npc_battles SET player_snapshot = ? WHERE id = ?').run(JSON.stringify(playerSnapshot), session.id);
}

const npcMove = (name, type, power = 80) => ({ name, pp: 20, maxPp: 20, power, accuracy: 100, type, damageClass: 'special', ailment: null, ailmentChance: 0, critRate: 0 });
const npcMon = (id, name, types, hp, extra = {}) => ({
  id: `npc_${id}`, species_id: id, species_name: name, level: 100,
  stat_hp: hp, current_hp: hp, stat_atk: 100, stat_def: 100, stat_spa: 100, stat_spd: 100, stat_spe: 100,
  types, moves: [npcMove('x-move', types[0])], status_condition: 'none', ...extra
});

test('Elite Four usa item de cura quando o Pokémon fica com HP baixo, e o contador persiste', async () => {
  const owner = newTrainer();
  insertTanks(owner);
  const started = await startEliteFourChallenge(owner, 'g-heal', { isOwner: true });
  assert.equal(started.success, true);
  const hp = 1000;
  rewriteSession(started.session, { npcTeam: [npcMon(1, 'aaa', ['normal'], hp, { current_hp: 200 }), npcMon(2, 'bbb', ['normal'], hp)] });

  const result = await performPlayerMove(owner, 'g-heal', 2); // tackle: dano mínimo
  assert.equal(result.success, true);
  assert.match(result.message, /Hyper Potion/);
  const after = getActiveNpcTeamBattle(owner, 'g-heal');
  assert.ok(after.npcTeam[0].current_hp > 200 + 400, 'curou cerca de 50% do HP máximo');
  assert.equal(after.rewardPayload.ai.healsLeft, 1, 'um dos 2 itens foi gasto');
  assert.equal(after.rewardPayload.kind, 'elite', 'payload de recompensa continua intacto');
});

test('Elite Four não cura sem item restante', async () => {
  const owner = newTrainer();
  insertTanks(owner);
  const started = await startEliteFourChallenge(owner, 'g-noheal', { isOwner: true });
  db.prepare('UPDATE npc_battles SET reward_payload = ? WHERE id = ?').run(JSON.stringify({ ...started.session.rewardPayload, ai: { healsLeft: 0, switches: 0, lastSwitchTurn: -99 } }), started.session.id);
  rewriteSession(started.session, { npcTeam: [npcMon(1, 'aaa', ['normal'], 1000, { current_hp: 200 }), npcMon(2, 'bbb', ['normal'], 1000)] });

  const result = await performPlayerMove(owner, 'g-noheal', 2);
  assert.doesNotMatch(result.message, /Hyper Potion/);
  assert.equal(getActiveNpcTeamBattle(owner, 'g-noheal').rewardPayload.ai.healsLeft, 0);
});

test('Campeão troca de Pokémon quando está em desvantagem de tipo e recolhe o que apanha', async () => {
  const owner = newTrainer();
  insertTanks(owner);
  const started = await startChampionChallenge(owner, 'g-switch', { isOwner: true });
  assert.equal(started.success, true);
  // Ativo: planta (fraco a fogo). Reserva: água (resiste a fogo). O jogador usa fogo.
  rewriteSession(started.session, { npcTeam: [npcMon(1, 'grassy', ['grass'], 5000), npcMon(2, 'watery', ['water'], 5000)] });
  const snap = started.session.playerSnapshot.map(m => ({ ...m, types: ['normal'], moves: [{ ...npcMove('flamethrower', 'fire', 90), pp: 15 }, { ...npcMove('tackle', 'normal', 40), pp: 35 }] }));
  rewriteSession(started.session, { playerSnapshot: snap });

  const result = await performPlayerMove(owner, 'g-switch', 1); // fogo no Pokémon de planta
  assert.equal(result.success, true);
  assert.match(result.message, /recolheu/i);
  const after = getActiveNpcTeamBattle(owner, 'g-switch');
  assert.equal(after.npc_active_index, 1, 'o Pokémon de água entrou');
  assert.equal(after.rewardPayload.ai.switches, 1);
});

test('chefe não fica trocando sem parar: respeita o intervalo entre trocas e o limite de trocas', async () => {
  const setup = async (group, ai) => {
    const owner = newTrainer();
    insertTanks(owner);
    const started = await startChampionChallenge(owner, group, { isOwner: true });
    rewriteSession(started.session, { npcTeam: [npcMon(1, 'grassy', ['grass'], 9000), npcMon(2, 'watery', ['water'], 9000)] });
    const snap = started.session.playerSnapshot.map(m => ({ ...m, types: ['normal'], moves: [{ ...npcMove('flamethrower', 'fire', 90), pp: 15 }] }));
    rewriteSession(started.session, { playerSnapshot: snap });
    db.prepare('UPDATE npc_battles SET reward_payload = ? WHERE id = ?').run(JSON.stringify({ ...started.session.rewardPayload, ai }), started.session.id);
    return owner;
  };

  // Acabou de trocar neste turno: em intervalo, fica em campo mesmo em desvantagem.
  const cooling = await setup('g-cool', { healsLeft: 3, switches: 1, lastSwitchTurn: 1 });
  const r1 = await performPlayerMove(cooling, 'g-cool', 1);
  assert.doesNotMatch(r1.message, /recolheu/i);
  assert.equal(getActiveNpcTeamBattle(cooling, 'g-cool').npc_active_index, 0);

  // Já usou todas as trocas permitidas (5 no Campeão): não troca mais.
  const spent = await setup('g-spent', { healsLeft: 3, switches: 5, lastSwitchTurn: -99 });
  const r2 = await performPlayerMove(spent, 'g-spent', 1);
  assert.doesNotMatch(r2.message, /recolheu/i);
  assert.equal(getActiveNpcTeamBattle(spent, 'g-spent').npc_active_index, 0);
});

test('quando o Pokémon do chefe desmaia, entra o de melhor confronto (não o primeiro da fila)', async () => {
  const owner = newTrainer();
  insertTanks(owner);
  const started = await startChampionChallenge(owner, 'g-next', { isOwner: true });
  // Ativo quase morto; reserva 1 é fraca a fogo, reserva 2 resiste a fogo.
  rewriteSession(started.session, { npcTeam: [npcMon(1, 'dying', ['normal'], 1000, { current_hp: 1 }), npcMon(2, 'grassy', ['grass'], 5000), npcMon(3, 'watery', ['water'], 5000)] });
  db.prepare('UPDATE npc_battles SET reward_payload = ? WHERE id = ?').run(JSON.stringify({ ...started.session.rewardPayload, ai: { healsLeft: 0, switches: 0, lastSwitchTurn: -99 } }), started.session.id);
  const snap = started.session.playerSnapshot.map(m => ({ ...m, types: ['normal'], stat_atk: 9000, stat_spa: 9000, moves: [{ ...npcMove('flamethrower', 'fire', 90), pp: 15 }] }));
  rewriteSession(started.session, { playerSnapshot: snap });

  const result = await performPlayerMove(owner, 'g-next', 1);
  assert.equal(result.success, true);
  assert.equal(getActiveNpcTeamBattle(owner, 'g-next').npc_active_index, 2, 'escolheu o Pokémon de água contra um jogador de fogo');
});

test('ginásio comum continua com a IA simples (sem cura, sem troca, sem estado de IA)', async () => {
  const owner = newTrainer({ gym_progress: 0 });
  insertTanks(owner);
  const gym = db.prepare('SELECT * FROM gyms WHERE difficulty = 1').get();
  const started = await startGymChallenge(owner, 'g-gym', gym.id, { isOwner: true });
  assert.equal(started.success, true);
  await performPlayerMove(owner, 'g-gym', 2);
  const session = getActiveNpcTeamBattle(owner, 'g-gym');
  assert.equal(session?.rewardPayload?.ai, undefined);
});

test('trocar o próprio Pokémon também aciona a IA do chefe (ele pode curar no turno da troca)', async () => {
  const owner = newTrainer();
  insertTanks(owner, 3);
  const started = await startEliteFourChallenge(owner, 'g-sw-heal', { isOwner: true });
  rewriteSession(started.session, { npcTeam: [npcMon(1, 'aaa', ['normal'], 1000, { current_hp: 100 }), npcMon(2, 'bbb', ['normal'], 1000)] });
  const other = started.session.playerSnapshot.find(m => String(m.id) !== String(started.session.player_active_id));
  const result = await performSwitch(owner, 'g-sw-heal', other.id);
  assert.equal(result.success, true);
  assert.match(result.message, /Hyper Potion/);
});

test('reset da Liga: tira o título dos campeões, libera todos os cooldowns e preserva insígnias', () => {
  const mk = (id, extra) => db.prepare('INSERT INTO trainers (id, name, pokecoins, badges, gym_progress, level, is_champion, elite_progress, last_elite_loss) VALUES (?, ?, 0, ?, 8, 50, ?, ?, ?)')
    .run(id, id, JSON.stringify(['b1', 'b2']), extra.champ, extra.progress, extra.loss);
  mk('liga-campeao@test', { champ: 1, progress: 4, loss: 0 });
  mk('liga-cooldown@test', { champ: 0, progress: 0, loss: Date.now() - 1000 });
  mk('liga-meio@test', { champ: 0, progress: 2, loss: 0 });
  const read = id => db.prepare('SELECT is_champion, elite_progress, last_elite_loss, badges FROM trainers WHERE id = ?').get(id);

  const preview = resetPokemonLeague();
  assert.ok(preview.champions >= 1 && preview.cooldowns >= 1);
  assert.equal(read('liga-campeao@test').is_champion, 1, 'sem confirmar nada muda');

  resetPokemonLeague({ apply: true });
  assert.deepEqual([read('liga-campeao@test').is_champion, read('liga-campeao@test').elite_progress], [0, 0]);
  assert.equal(read('liga-cooldown@test').last_elite_loss, 0);
  assert.equal(read('liga-meio@test').elite_progress, 2, 'progresso de quem não venceu a Liga continua');
  assert.equal(read('liga-campeao@test').badges, JSON.stringify(['b1', 'b2']));
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM trainers WHERE is_champion = 1 OR last_elite_loss > 0').get().n, 0);
});

test.after(() => {
  try { rmSync(sandbox, { recursive: true, force: true }); } catch { /* best-effort no Windows */ }
});
