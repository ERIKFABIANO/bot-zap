import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

const sandbox = mkdtempSync(join(tmpdir(), 'gameverse-gymbalance-test-'));
process.env.POKEMON_DB_PATH = join(sandbox, 'pokemon.db');

const { getDB } = await import('../dados/src/funcs/pokemon/core/database.js');
const {
  ELITE_FOUR, startGymChallenge, resolveGymBattleOutcome, startEliteFourChallenge, resolveEliteBattleOutcome,
  recoverPendingNpcTeamVictories, startChampionChallenge, getGymPlayerTeamLimit, LEAGUE_PLAYER_TEAM_LIMIT,
  GYM_MIN_TRAINER_LEVELS, GYM_LEADER_MIN_LEVELS, getGymRequirements, getNpcHpMultiplier, getGymNpcSpecs, CHAMPION, ELITE_MIN_LEAD_LEVEL, ELITE_MIN_TRAINER_LEVEL, ELITE_PLAYER_LEVEL_CAP, challengeGym
} = await import('../dados/src/funcs/pokemon/battle/gym.js');
const { getActiveNpcTeamBattle, performPlayerMove, performSwitch, buildNpcTeamFromSpecs, startNpcTeamBattle, applyFinalSnapshotToDatabase, selectBattleTeam, applyBattleLevelCap, isAwaitingPlayerSwitch } = await import('../dados/src/funcs/pokemon/battle/npcBattle.js');
const { getGymArenaThemeId, getEliteArenaThemeId, resolveArenaTheme } = await import('../dados/src/funcs/pokemon/canvas/arenaThemes.js');

const db = getDB();
let seq = 1;
function freshOwnerId() { return `gymtester-${seq++}@test`; }
function insertTrainer(ownerId, extra = {}) {
  db.prepare('INSERT INTO trainers (id, name, pokecoins, badges, gym_progress, level) VALUES (?, ?, ?, ?, ?, ?)')
    .run(ownerId, ownerId, 1000, JSON.stringify(extra.badges || []), extra.gym_progress || 0, extra.level ?? 50);
}
function insertStrongTeam(ownerId, count = 6, level = 100) {
  const moves = [
    { name: 'thunderbolt', pp: 15, maxPp: 15 },
    { name: 'earthquake', pp: 10, maxPp: 10 },
    { name: 'ice-beam', pp: 10, maxPp: 10 },
    { name: 'flamethrower', pp: 15, maxPp: 15 }
  ];
  for (let i = 0; i < count; i++) {
    db.prepare(`
      INSERT INTO pokemon (
        owner_id, species_id, species_name, nature, ability, level,
        stat_hp, stat_atk, stat_def, stat_spa, stat_spd, stat_spe, current_hp,
        moves, in_party, party_slot, in_box
      ) VALUES (?, ?, ?, 'hardy', 'static', ?, 500, 400, 300, 400, 300, 300, 500, ?, 1, ?, 0)
    `).run(ownerId, 1 + i, `species-${i}`, level, JSON.stringify(moves), i);
  }
}

test('arenaThemes: ginásios e Elite Four/Lance resolvem para temas distintos e válidos', () => {
  const themeIds = new Set();
  for (let difficulty = 1; difficulty <= 8; difficulty++) {
    const themeId = getGymArenaThemeId(difficulty);
    themeIds.add(themeId);
    const theme = resolveArenaTheme(themeId);
    assert.ok(theme, `tema deveria existir para dificuldade ${difficulty}`);
    assert.ok(theme.battleModes.includes('gym'));
  }
  assert.equal(themeIds.size, 8, 'os 8 ginásios devem ter 8 temas visuais distintos');

  assert.equal(getEliteArenaThemeId(3), 'lance_dragon');
  assert.equal(getEliteArenaThemeId(0), 'elite_four');
  assert.notEqual(resolveArenaTheme('lance_dragon').id, resolveArenaTheme('elite_four').id);

  // Tema inexistente cai no default (fallback seguro, nunca undefined).
  assert.equal(resolveArenaTheme('nao-existe').id, 'default');
});

test('derrota em um Ginásio NÃO zera badges nem gym_progress (apenas cooldown curto no líder)', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId, { badges: ['Boulder Badge', 'Cascade Badge'], gym_progress: 2 });

  // Time do jogador fraquíssimo (mas no nível mínimo exigido) contra o
  // Ginásio 3 (Vermilion/Lt. Surge) real — tem que perder de verdade.
  db.prepare(`
    INSERT INTO pokemon (owner_id, species_id, species_name, nature, ability, level, stat_hp, stat_atk, stat_def, stat_spa, stat_spd, stat_spe, current_hp, moves, in_party, party_slot, in_box)
    VALUES (?, 10, 'weak-mon', 'hardy', 'static', 30, 10, 5, 5, 5, 5, 5, 10, ?, 1, 0, 0)
  `).run(ownerId, JSON.stringify([{ name: 'tackle', pp: 30, maxPp: 30 }]));

  const gym = db.prepare('SELECT * FROM gyms WHERE difficulty = 3').get();
  const start = await startGymChallenge(ownerId, 'group-gym', gym.id);
  assert.equal(start.success, true);

  // Ataca até a sessão terminar (deve terminar em derrota: o time é propositalmente fraco).
  let session = start.session;
  let result;
  for (let i = 0; i < 50; i++) {
    result = await performPlayerMove(ownerId, 'group-gym', 1);
    if (!result.success) break;
    session = result.session;
    if (result.battleEnded) break;
  }

  assert.equal(session.status, 'defeat');

  const outcome = resolveGymBattleOutcome(session);
  assert.equal(outcome.won, false);

  const trainerAfter = db.prepare('SELECT badges, gym_progress FROM trainers WHERE id = ?').get(ownerId);
  const badgesAfter = JSON.parse(trainerAfter.badges);
  assert.deepEqual(badgesAfter, ['Boulder Badge', 'Cascade Badge'], 'badges conquistadas não podem ser removidas por uma derrota');
  assert.equal(trainerAfter.gym_progress, 2, 'progresso nos outros ginásios não pode ser resetado');

  // Tentar desafiar o MESMO ginásio de novo deve ser bloqueado pelo cooldown curto.
  const retry = await startGymChallenge(ownerId, 'group-gym', gym.id);
  assert.equal(retry.success, false);
  assert.match(retry.message, /RECARGA/i);
});

test('vitória concede a recompensa exatamente uma vez mesmo com ataque duplicado (reconexão)', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId, { badges: [], gym_progress: 0 });
  insertStrongTeam(ownerId, 1);

  const gym = db.prepare('SELECT * FROM gyms WHERE difficulty = 1').get();
  const start = await startGymChallenge(ownerId, 'group-gym2', gym.id);
  assert.equal(start.success, true);

  // Slot 2 = 'earthquake' (Terra): super eficaz contra o time Pedra/Terra do
  // Brock (geodude/onix), evitando a imunidade elétrica de um golpe Terra.
  let session = start.session;
  let result;
  for (let i = 0; i < 20 && session.status === 'active'; i++) {
    result = await performPlayerMove(ownerId, 'group-gym2', 2);
    if (!result.success) break;
    session = result.session;
  }
  assert.equal(session.status, 'victory');

  const coinsBefore = db.prepare('SELECT pokecoins FROM trainers WHERE id = ?').get(ownerId).pokecoins;
  const firstResolve = resolveGymBattleOutcome(session);
  assert.equal(firstResolve.won, true);
  const coinsAfterFirst = db.prepare('SELECT pokecoins FROM trainers WHERE id = ?').get(ownerId).pokecoins;
  assert.ok(coinsAfterFirst > coinsBefore, 'a primeira resolução deve conceder PokéCoins');

  // Simula clique duplicado / reconexão processando a MESMA sessão já finalizada outra vez.
  const secondResolve = resolveGymBattleOutcome(session);
  assert.equal(secondResolve.alreadyClaimed, true);
  const coinsAfterSecond = db.prepare('SELECT pokecoins FROM trainers WHERE id = ?').get(ownerId).pokecoins;
  assert.equal(coinsAfterSecond, coinsAfterFirst, 'a segunda resolução não pode conceder PokéCoins de novo');
});

// Joga a sessão até o fim com a estratégia ingênua do teste (golpe 1, depois 2-4 se sem PP).
// Troca forçada: quando o ativo desmaia, entra o primeiro vivo. Com o Lance Nv.80 o time do
// teste passa a perder Pokémon ao longo da luta; sem tratar a troca forçada o loop antigo
// travava ("Escolha um substituto") — limitação do teste, não do NPC.
async function playToEnd(ownerId, groupId, session) {
  for (let i = 0; i < 800 && session.status === 'active'; i++) {
    if (isAwaitingPlayerSwitch(session)) {
      const next = session.playerSnapshot.find(m => Number(m.current_hp) > 0 && String(m.id) !== String(session.player_active_id));
      session = (await performSwitch(ownerId, groupId, next.id)).session;
      continue;
    }
    let result = null;
    for (const slot of [1, 2, 3, 4]) {
      result = await performPlayerMove(ownerId, groupId, slot);
      if (result.success) break;
    }
    if (!result.success) break;
    session = result.session;
  }
  return session;
}

function insertCustomTeam(ownerId, { level, hp, atk, def }) {
  const moves = [
    { name: 'thunderbolt', pp: 15, maxPp: 15 }, { name: 'earthquake', pp: 10, maxPp: 10 },
    { name: 'ice-beam', pp: 10, maxPp: 10 }, { name: 'flamethrower', pp: 15, maxPp: 15 }
  ];
  for (let i = 0; i < 6; i++) {
    db.prepare(`INSERT INTO pokemon (owner_id, species_id, species_name, nature, ability, level, stat_hp, stat_atk, stat_def, stat_spa, stat_spd, stat_spe, current_hp, moves, in_party, party_slot, in_box)
      VALUES (?, ?, ?, 'hardy', 'static', ?, ?, ?, ?, ?, ?, 300, ?, ?, 1, ?, 0)`).run(ownerId, 1 + i, `species-${i}`, level, hp, atk, def, atk, def, hp, JSON.stringify(moves), i);
  }
}

async function runLance(teamStats) {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId, { badges: new Array(8).fill('x'), gym_progress: 8 });
  db.prepare('UPDATE trainers SET elite_progress = 3 WHERE id = ?').run(ownerId);
  insertCustomTeam(ownerId, teamStats);
  const original = Math.random;
  Math.random = () => 0.42; // determinístico: sem variância de dano/precisão/crítico/IV/nature do NPC
  try {
    const start = await startEliteFourChallenge(ownerId, `group-lance-${teamStats.hp}`);
    assert.equal(start.success, true);
    return await playToEnd(ownerId, `group-lance-${teamStats.hp}`, start.session);
  } finally {
    Math.random = original;
  }
}

test('Lance (Nv.96, HP x1.8): equipe forte vence por pouco e equipe ~18% mais fraca perde (dificuldade caracterizada, determinístico)', async () => {
  // Estratégia ingênua (sempre o 1º golpe, sem escolher tipo), Math.random fixo.
  // 440/350/280 (HP/Atk/Def, Nv.90): o mínimo para vencer. Antes da Liga mais difícil, 300/250/200 já bastava.
  const realistic = await runLance({ level: 90, hp: 440, atk: 350, def: 280 });
  assert.equal(realistic.status, 'victory');
  assert.ok(realistic.playerSnapshot.filter(m => Number(m.current_hp) > 0).length <= 2, 'vitória apertada: Lance continua difícil');
  // 360/300/240: ~18% abaixo, perde.
  const weaker = await runLance({ level: 90, hp: 360, atk: 300, def: 240 });
  assert.equal(weaker.status, 'defeat');
});

test('Lance (Elite Four) é vencível por uma equipe de 6 Pokémon bem preparada (cenário determinístico)', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId, { badges: new Array(8).fill('x'), gym_progress: 8 });
  // elite_progress = 3 -> próximo desafio é exatamente o Lance (índice 3 do array ELITE_FOUR).
  db.prepare('UPDATE trainers SET elite_progress = 3 WHERE id = ?').run(ownerId);
  // Nível 90 = exatamente o teto da Elite Four: stats do banco usados como estão (sem recálculo).
  insertStrongTeam(ownerId, 6, 90);

  assert.equal(ELITE_FOUR[3].name, 'Lance');

  // Fixa Math.random() para eliminar toda variância de dano/precisão/crítico/IVs
  // nesta corrida específica, tornando o resultado 100% reprodutível.
  const originalRandom = Math.random;
  Math.random = () => 0.42;
  let session;
  try {
    const start = await startEliteFourChallenge(ownerId, 'group-elite');
    assert.equal(start.success, true);
    session = start.session;
    assert.equal(session.playerSnapshot.length, 6, 'a Liga (Lance incluído) libera a equipe completa de 6');

    session = await playToEnd(ownerId, 'group-elite', session);
  } finally {
    Math.random = originalRandom;
  }

  assert.equal(session.status, 'victory', 'uma equipe de 6 Pokémon Nv.100 bem equipada deve conseguir vencer o Lance');

  const outcome = resolveEliteBattleOutcome(session);
  assert.equal(outcome.won, true);
  assert.match(outcome.message, /Lance/);
});

async function winGymWithoutResolving(ownerId, groupId) {
  const gym = db.prepare('SELECT * FROM gyms WHERE difficulty = 1').get();
  const start = await startGymChallenge(ownerId, groupId, gym.id);
  assert.equal(start.success, true);
  let session = start.session;
  for (let i = 0; i < 20 && session.status === 'active'; i++) {
    const result = await performPlayerMove(ownerId, groupId, 2);
    if (!result.success) break;
    session = result.session;
  }
  assert.equal(session.status, 'victory');
  return { gym, session };
}

function setGymQuest(ownerId, target) {
  const quests = {
    lastReset: new Date().toDateString(),
    daily: [{ id: 'visit_gym', name: 'Desafiar ginásio', type: 'gym_challenge', target, progress: 0, completed: false, reward: { coins: 0, exp: 0 } }]
  };
  db.prepare('UPDATE trainers SET quests = ? WHERE id = ?').run(JSON.stringify(quests), ownerId);
}

function readGymQuestProgress(ownerId) {
  const quests = JSON.parse(db.prepare('SELECT quests FROM trainers WHERE id = ?').get(ownerId).quests || '{}');
  return quests.daily.find(q => q.type === 'gym_challenge').progress;
}

test('vitória pendente após queda (status victory, recompensa não paga) é recuperada uma única vez', async () => {
  const ownerId = freshOwnerId();
  const groupId = 'group-gym-recover';
  insertTrainer(ownerId, { badges: [], gym_progress: 0 });
  insertStrongTeam(ownerId, 1);
  setGymQuest(ownerId, 3);

  // Simula a queda: a sessão chegou a `victory`, mas resolveGymBattleOutcome
  // (claimVictoryReward) nunca rodou.
  const { gym, session } = await winGymWithoutResolving(ownerId, groupId);
  const coinsBefore = db.prepare('SELECT pokecoins FROM trainers WHERE id = ?').get(ownerId).pokecoins;
  assert.equal(db.prepare('SELECT reward_granted FROM npc_battles WHERE id = ?').get(session.id).reward_granted, 0);

  const recovered = recoverPendingNpcTeamVictories(ownerId, groupId);
  assert.equal(recovered.length, 1);
  assert.equal(recovered[0].won, true);

  const trainerRow = db.prepare('SELECT pokecoins, badges, gym_progress, achievements FROM trainers WHERE id = ?').get(ownerId);
  assert.ok(JSON.parse(trainerRow.badges).includes(gym.badge_name), 'badge deve ser concedido na recuperação');
  assert.equal(trainerRow.gym_progress, gym.difficulty);
  assert.ok(trainerRow.pokecoins > coinsBefore);
  assert.ok(JSON.parse(trainerRow.achievements || '{}').gym_badge_1, 'conquista de badge deve ser concedida');
  assert.equal(readGymQuestProgress(ownerId), 1);
  assert.equal(db.prepare('SELECT reward_granted FROM npc_battles WHERE id = ?').get(session.id).reward_granted, 1);

  // Segunda recuperação (novo comando / outra queda) não paga nada de novo.
  assert.equal(recoverPendingNpcTeamVictories(ownerId, groupId).length, 0);
  assert.equal(db.prepare('SELECT pokecoins FROM trainers WHERE id = ?').get(ownerId).pokecoins, trainerRow.pokecoins);
  assert.equal(readGymQuestProgress(ownerId), 1);
});

test('retry da resolução de vitória não duplica progresso de missão nem conquista', async () => {
  const ownerId = freshOwnerId();
  const groupId = 'group-gym-quest';
  insertTrainer(ownerId, { badges: [], gym_progress: 0 });
  insertStrongTeam(ownerId, 1);
  setGymQuest(ownerId, 3);

  const { session } = await winGymWithoutResolving(ownerId, groupId);
  assert.equal(resolveGymBattleOutcome(session).won, true);
  const coinsAfterFirst = db.prepare('SELECT pokecoins FROM trainers WHERE id = ?').get(ownerId).pokecoins;
  assert.equal(readGymQuestProgress(ownerId), 1);

  const retry = resolveGymBattleOutcome(session);
  assert.equal(retry.alreadyClaimed, true);
  assert.equal(readGymQuestProgress(ownerId), 1, 'retry não pode incrementar a missão de novo');
  assert.equal(db.prepare('SELECT pokecoins FROM trainers WHERE id = ?').get(ownerId).pokecoins, coinsAfterFirst);
});

test('applyFinalSnapshotToDatabase é atômico: falha em um UPDATE reverte tudo e permite retry único', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId);
  insertStrongTeam(ownerId, 2);

  const npcMon = {
    species_id: 1, species_name: 'test-npc', level: 50,
    stat_hp: 500, stat_atk: 1, stat_def: 60, stat_spa: 1, stat_spd: 60, stat_spe: 60,
    types: ['normal'],
    moves: [{ name: 'tackle', pp: 30, maxPp: 30, power: 40, accuracy: 100, type: 'normal', damageClass: 'physical' }]
  };
  const start = await startNpcTeamBattle(ownerId, 'group-snap-atomic', { mode: 'gym', npcTeam: [npcMon], npcLabel: 'Teste' });
  assert.equal(start.success, true);
  const session = start.session;
  assert.equal(session.playerSnapshot.length, 2);

  // Estado final simulado: todos os Pokémon do snapshot terminam com 7 de HP.
  for (const mon of session.playerSnapshot) mon.current_hp = 7;
  const ids = session.playerSnapshot.map(m => m.id);
  const hpOf = id => db.prepare('SELECT current_hp FROM pokemon WHERE id = ?').get(id).current_hp;
  const applied = () => db.prepare('SELECT snapshot_applied FROM npc_battles WHERE id = ?').get(session.id).snapshot_applied;

  // Falha forçada no UPDATE do ÚLTIMO Pokémon do snapshot (o primeiro já teria sido gravado sem transação).
  db.exec(`CREATE TRIGGER fail_snapshot_update BEFORE UPDATE ON pokemon WHEN NEW.id = ${ids[ids.length - 1]} BEGIN SELECT RAISE(ABORT, 'falha forçada'); END`);
  assert.throws(() => applyFinalSnapshotToDatabase(session), /falha forçada/);
  for (const id of ids) assert.equal(hpOf(id), 500, 'rollback total: nenhum Pokémon pode ter sido alterado');
  assert.equal(applied(), 0, 'snapshot_applied deve continuar 0 para permitir retry');

  db.exec('DROP TRIGGER fail_snapshot_update');
  assert.equal(applyFinalSnapshotToDatabase(session), true);
  for (const id of ids) assert.equal(hpOf(id), 7);
  assert.equal(applied(), 1);

  // Nova chamada: já aplicado, não regrava nada.
  db.prepare('UPDATE pokemon SET current_hp = 123 WHERE id = ?').run(ids[0]);
  assert.equal(applyFinalSnapshotToDatabase(session), false);
  assert.equal(hpOf(ids[0]), 123);
});

test('recoverPendingNpcTeamVictories: falha ao aplicar snapshot NÃO paga a recompensa e mantém tudo pendente', async () => {
  const ownerId = freshOwnerId();
  const groupId = 'group-gym-recover-fail';
  insertTrainer(ownerId, { badges: [], gym_progress: 0 });
  insertStrongTeam(ownerId, 1);

  const gym = db.prepare('SELECT * FROM gyms WHERE difficulty = 1').get();
  const start = await startGymChallenge(ownerId, groupId, gym.id);
  // Estado deixado por uma queda: vitória gravada, nada liquidado.
  db.prepare("UPDATE npc_battles SET status = 'victory' WHERE id = ?").run(start.session.id);
  const pokemonId = db.prepare('SELECT id FROM pokemon WHERE owner_id = ?').get(ownerId).id;

  db.exec(`CREATE TRIGGER fail_recover_update BEFORE UPDATE ON pokemon WHEN NEW.id = ${pokemonId} BEGIN SELECT RAISE(ABORT, 'falha forçada'); END`);
  assert.throws(() => recoverPendingNpcTeamVictories(ownerId, groupId), /falha forçada/);
  const row = db.prepare('SELECT reward_granted, snapshot_applied FROM npc_battles WHERE id = ?').get(start.session.id);
  assert.equal(row.reward_granted, 0, 'recompensa não pode ser marcada como paga');
  assert.equal(row.snapshot_applied, 0);
  assert.deepEqual(JSON.parse(db.prepare('SELECT badges FROM trainers WHERE id = ?').get(ownerId).badges), []);

  db.exec('DROP TRIGGER fail_recover_update');
  const recovered = recoverPendingNpcTeamVictories(ownerId, groupId);
  assert.equal(recovered.length, 1);
  assert.equal(db.prepare('SELECT reward_granted FROM npc_battles WHERE id = ?').get(start.session.id).reward_granted, 1);
  assert.equal(recoverPendingNpcTeamVictories(ownerId, groupId).length, 0);
});

test('selectBattleTeam: primeiros N vivos por slot; desmaiados não ocupam vaga; time menor entra inteiro', () => {
  const party = [
    { id: 1, current_hp: 0 }, { id: 2, current_hp: 10 }, { id: 3, current_hp: 10 },
    { id: 4, current_hp: 0 }, { id: 5, current_hp: 10 }, { id: 6, current_hp: 10 }
  ];
  assert.deepEqual(selectBattleTeam(party, 3).map(p => p.id), [2, 3, 5]);
  assert.deepEqual(selectBattleTeam(party, 4).map(p => p.id), [2, 3, 5, 6]);
  assert.deepEqual(selectBattleTeam(party, 6).map(p => p.id), [2, 3, 5, 6]);
  assert.deepEqual(selectBattleTeam(party.slice(1, 3), 3).map(p => p.id), [2, 3]);
  assert.deepEqual(selectBattleTeam([], 3), []);
});

test('limite progressivo: ginásios 1-3 = 3, 4-8 = 4, Liga = 6', () => {
  assert.deepEqual([1, 2, 3, 4, 5, 6, 7, 8].map(getGymPlayerTeamLimit), [3, 3, 3, 4, 4, 4, 4, 4]);
  assert.equal(LEAGUE_PLAYER_TEAM_LIMIT, 6);
});

test('startGymChallenge/Elite/Champion aplicam o limite com os primeiros vivos por slot; reservas ficam fora da sessão', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId, { badges: [], gym_progress: 0 });
  insertStrongTeam(ownerId, 6);
  const ids = db.prepare('SELECT id FROM pokemon WHERE owner_id = ? ORDER BY party_slot ASC').all(ownerId).map(r => r.id);
  // Slot 0 desmaiado: não ocupa vaga; entram os slots 1, 2 e 3.
  db.prepare('UPDATE pokemon SET current_hp = 0 WHERE id = ?').run(ids[0]);

  const g1 = db.prepare('SELECT * FROM gyms WHERE difficulty = 1').get();
  const gymStart = await startGymChallenge(ownerId, 'group-limit-gym', g1.id);
  assert.equal(gymStart.success, true);
  assert.deepEqual(gymStart.session.playerSnapshot.map(m => m.id), [ids[1], ids[2], ids[3]]);
  assert.deepEqual(gymStart.session.playerPartyIds, [ids[1], ids[2], ids[3]]);
  assert.equal(gymStart.session.player_active_id, ids[1]);
  assert.equal(gymStart.battleTeam.length, 3);
  assert.equal(gymStart.partySize, 6);

  // Reserva fora da sessão: troca recusada e HP real intocado pela finalização.
  const benched = ids[5];
  const swap = await performSwitch(ownerId, 'group-limit-gym', benched);
  assert.equal(swap.success, false);
  db.prepare('UPDATE pokemon SET current_hp = 77 WHERE id = ?').run(benched);
  applyFinalSnapshotToDatabase(gymStart.session);
  assert.equal(db.prepare('SELECT current_hp FROM pokemon WHERE id = ?').get(benched).current_hp, 77);

  // Ginásio 4-8 usa 4: encerra a sessão anterior e reinicia no difficulty 4.
  db.prepare("UPDATE npc_battles SET status = 'fled' WHERE id = ?").run(gymStart.session.id);
  const g4 = db.prepare('SELECT * FROM gyms WHERE difficulty = 4').get();
  db.prepare('UPDATE trainers SET gym_progress = 3, badges = ? WHERE id = ?').run(JSON.stringify(['a', 'b', 'c']), ownerId);
  const gym4 = await startGymChallenge(ownerId, 'group-limit-gym4', g4.id);
  assert.equal(gym4.success, true);
  assert.equal(gym4.session.playerSnapshot.length, 4);

  // Liga: 6 (os 5 vivos, pois o slot 0 segue desmaiado).
  db.prepare("UPDATE npc_battles SET status = 'fled' WHERE id = ?").run(gym4.session.id);
  db.prepare('UPDATE trainers SET badges = ?, gym_progress = 8 WHERE id = ?').run(JSON.stringify(new Array(8).fill('x')), ownerId);
  const elite = await startEliteFourChallenge(ownerId, 'group-limit-elite');
  assert.equal(elite.success, true);
  assert.equal(elite.session.playerSnapshot.length, 5);
  db.prepare("UPDATE npc_battles SET status = 'fled' WHERE id = ?").run(elite.session.id);
  db.prepare('UPDATE pokemon SET current_hp = 500 WHERE id = ?').run(ids[0]);
  db.prepare('UPDATE trainers SET elite_progress = 4 WHERE id = ?').run(ownerId);
  const champ = await startChampionChallenge(ownerId, 'group-limit-champ');
  assert.equal(champ.success, true);
  assert.equal(champ.session.playerSnapshot.length, 6);
});

test('ginásio 3 continua vencível usando só 3 Pokémon de uma equipe de 6', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId, { badges: ['a', 'b'], gym_progress: 2 });
  insertStrongTeam(ownerId, 6);

  const gym = db.prepare('SELECT * FROM gyms WHERE difficulty = 3').get();
  const start = await startGymChallenge(ownerId, 'group-limit-win', gym.id);
  assert.equal(start.success, true);
  assert.equal(start.session.playerSnapshot.length, 3);

  let session = start.session;
  for (let i = 0; i < 40 && session.status === 'active'; i++) {
    // earthquake (slot 2) é super eficaz contra o time elétrico do Lt. Surge.
    const result = await performPlayerMove(ownerId, 'group-limit-win', 2);
    if (!result.success) break;
    session = result.session;
  }
  assert.equal(session.status, 'victory');
});

// ─── Progressão obrigatória + bypass exclusivo do dono ────────────────────────
function insertLeadPokemon(ownerId, level) {
  db.prepare(`
    INSERT INTO pokemon (owner_id, species_id, species_name, nature, ability, level, stat_hp, stat_atk, stat_def, stat_spa, stat_spd, stat_spe, current_hp, moves, in_party, party_slot, in_box)
    VALUES (?, 25, 'pikachu', 'hardy', 'static', ?, 300, 200, 150, 200, 150, 100, 300, ?, 1, 0, 0)
  `).run(ownerId, level, JSON.stringify([{ name: 'thunderbolt', pp: 15, maxPp: 15 }]));
}
const gymByDifficulty = d => db.prepare('SELECT * FROM gyms WHERE difficulty = ?').get(d);

test('tabela de requisitos: treinador [1,3,4,5,6,8,9,11]; Pokémon líder = nível do 1º Pokémon do líder NPC [12,18,21,29,37,38,42,90]', () => {
  assert.deepEqual([...GYM_MIN_TRAINER_LEVELS], [1, 3, 4, 5, 6, 8, 9, 11]);
  assert.deepEqual([...GYM_LEADER_MIN_LEVELS], [12, 18, 21, 29, 37, 38, 42, 90]);
  for (let d = 1; d <= 8; d++) {
    assert.deepEqual(getGymRequirements(d), { trainerLevel: GYM_MIN_TRAINER_LEVELS[d - 1], pokemonLevel: GYM_LEADER_MIN_LEVELS[d - 1] });
  }
});

test('coerência: requisito do líder do jogador == nível do PRIMEIRO Pokémon NPC de cada ginásio (seed + override do Giovanni)', () => {
  for (let d = 1; d <= 8; d++) {
    const firstNpc = getGymNpcSpecs(gymByDifficulty(d))[0].level;
    assert.equal(getGymRequirements(d).pokemonLevel, firstNpc, `ginásio ${d}`);
  }
  // Níveis NPC dos ginásios 1-7 inalterados.
  assert.deepEqual([1, 2, 3, 4, 5, 6, 7].map(d => JSON.parse(gymByDifficulty(d).leader_pokemon).map(p => p.level)),
    [[12, 14], [18, 21], [21, 24], [29, 24, 29], [37, 39, 43], [38, 37, 43], [42, 40, 42, 47]]);
});

test('Ginásios 4/6/7: líder do jogador precisa igualar o 1º Pokémon NPC (29/38/42): um nível abaixo bloqueia, igual libera', async () => {
  for (const [difficulty, first] of [[4, 29], [6, 38], [7, 42]]) {
    const req = getGymRequirements(difficulty);
    assert.equal(req.pokemonLevel, first);
    const mk = lead => {
      const id = freshOwnerId();
      insertTrainer(id, { badges: new Array(difficulty - 1).fill('x').map((v, i) => `b${i}`), gym_progress: difficulty - 1, level: req.trainerLevel });
      insertLeadPokemon(id, lead);
      return id;
    };
    const gym = gymByDifficulty(difficulty);
    const low = mk(first - 1);
    const blocked = await startGymChallenge(low, `g-first-${difficulty}-low`, gym.id);
    assert.equal(blocked.success, false, `ginásio ${difficulty} com líder Nv.${first - 1}`);
    assert.ok(blocked.message.includes(`Pokémon líder: Nv. *${first - 1}* (mínimo *${first}*)`));
    assert.equal(db.prepare('SELECT COUNT(*) AS n FROM npc_battles WHERE user_id = ?').get(low).n, 0);
    assert.equal((await startGymChallenge(mk(first), `g-first-${difficulty}-ok`, gym.id)).success, true, `ginásio ${difficulty} com líder Nv.${first}`);
  }
});

test('challengeGym legado usa os mesmos requisitos: ordem, treinador e Pokémon líder (1º NPC); dono ignora', async () => {
  const gym1 = gymByDifficulty(1);
  const gym3 = gymByDifficulty(3);
  const mk = ({ trainerLevel, lead, progress = 0 }) => {
    const id = freshOwnerId();
    insertTrainer(id, { badges: new Array(progress).fill('x').map((v, i) => `b${i}`), gym_progress: progress, level: trainerLevel });
    insertLeadPokemon(id, lead);
    return id;
  };

  // Pokémon líder abaixo do 1º NPC (12): bloqueado com a mesma mensagem do fluxo atual.
  const weakLead = await challengeGym(mk({ trainerLevel: 5, lead: 11 }), 'g-legacy-1', gym1.id);
  assert.equal(weakLead.success, false);
  assert.ok(weakLead.message.includes('Pokémon líder: Nv. *11* (mínimo *12*)'));

  // Treinador abaixo do mínimo (gym 2 exige 3): bloqueado mesmo com líder forte.
  const gym2 = gymByDifficulty(2);
  const weakTrainer = await challengeGym(mk({ trainerLevel: 2, lead: 90, progress: 1 }), 'g-legacy-2', gym2.id);
  assert.equal(weakTrainer.success, false);
  assert.ok(weakTrainer.message.includes('Treinador: Nv. *2* (mínimo *3*)'));

  // Pular ginásio: bloqueado pela ordem.
  const skip = await challengeGym(mk({ trainerLevel: 50, lead: 90 }), 'g-legacy-3', gym3.id);
  assert.equal(skip.success, false);
  assert.match(skip.message, /em ordem/);

  // Idêntico ao fluxo atual para a mesma situação (mensagens iguais).
  const current = await startGymChallenge(mk({ trainerLevel: 5, lead: 11 }), 'g-legacy-4', gym1.id);
  assert.equal(current.message, weakLead.message);

  // Dono: ignora tudo (treinador Nv.1, líder Nv.5, ginásio fora de ordem) e a batalha automática roda.
  const ownerId = mk({ trainerLevel: 1, lead: 5 });
  const ownerResult = await challengeGym(ownerId, 'g-legacy-o', gym3.id, { isOwner: true });
  assert.equal(ownerResult.success, true);
  assert.equal(typeof ownerResult.won, 'boolean');
});

test('auditoria estática: nenhum requisito de nível de ginásio via "difficulty * 10" em gym.js/handler.js', () => {
  for (const file of ['battle/gym.js', 'commands/handler.js']) {
    const source = readFileSync(new URL(`../dados/src/funcs/pokemon/${file}`, import.meta.url), 'utf8');
    const code = source.split('\n').filter(line => !line.trim().startsWith('//') && !line.trim().startsWith('*')).join('\n');
    assert.ok(!/difficulty\s*\*\s*10/.test(code), `${file} ainda calcula nível mínimo por difficulty * 10`);
  }
});

test('Ginásio 1: jogador Nv.10 bloqueado (zero sessão); Nv.11 bloqueado; Nv.12 permitido; dono ignora', async () => {
  const mk = lead => { const id = freshOwnerId(); insertTrainer(id, { level: 1 }); insertLeadPokemon(id, lead); return id; };
  const gym1 = gymByDifficulty(1);
  const low = mk(10);
  const blocked = await startGymChallenge(low, 'g-gym1-10', gym1.id);
  assert.equal(blocked.success, false);
  assert.ok(blocked.message.includes('Pokémon líder: Nv. *10* (mínimo *12*)'));
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM npc_battles WHERE user_id = ?').get(low).n, 0);
  assert.equal((await startGymChallenge(mk(11), 'g-gym1-11', gym1.id)).success, false);
  assert.equal((await startGymChallenge(mk(12), 'g-gym1-12', gym1.id)).success, true);
  assert.equal((await startGymChallenge(mk(5), 'g-gym1-o', gym1.id, { isOwner: true })).success, true);
});

test('Giovanni: membro comum com treinador elegível e líder Nv.89 é bloqueado (zero sessão); Nv.90 entra; dono ignora', async () => {
  const gym8 = gymByDifficulty(8);
  const req = getGymRequirements(8);
  assert.equal(req.pokemonLevel, 90);
  const eligible = lead => {
    const id = freshOwnerId();
    insertTrainer(id, { badges: new Array(7).fill('x').map((v, i) => `b${i}`), gym_progress: 7, level: req.trainerLevel });
    insertLeadPokemon(id, lead);
    return id;
  };

  const low = eligible(89);
  const blocked = await startGymChallenge(low, 'g-giovanni-89', gym8.id);
  assert.equal(blocked.success, false);
  assert.ok(blocked.message.includes('Pokémon líder: Nv. *89* (mínimo *90*)'));
  assert.ok(blocked.message.includes(`Treinador: Nv. *${req.trainerLevel}* (mínimo *${req.trainerLevel}*)`));
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM npc_battles WHERE user_id = ?').get(low).n, 0, 'bloqueio não cria sessão');

  const ok = eligible(90);
  const started = await startGymChallenge(ok, 'g-giovanni-90', gym8.id);
  assert.equal(started.success, true);
  assert.ok(started.session.npcTeam.every(m => m.level === 90));

  // Dono: Treinador Nv.1 + líder Nv.5 também entra.
  const ownerId = freshOwnerId();
  insertTrainer(ownerId, { level: 1 });
  insertLeadPokemon(ownerId, 5);
  assert.equal((await startGymChallenge(ownerId, 'g-giovanni-owner', gym8.id, { isOwner: true })).success, true);
});

test('membro comum sem nível de treinador é bloqueado mesmo com Pokémon forte (mensagem mostra ambos os requisitos)', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId, { badges: ['a'], gym_progress: 1, level: 2 }); // gym 2 exige treinador Nv.3
  insertLeadPokemon(ownerId, 90);
  const res = await startGymChallenge(ownerId, 'g-prog-1', gymByDifficulty(2).id);
  assert.equal(res.success, false);
  assert.match(res.message, /Treinador: Nv\. \*2\* \(mínimo \*3\*\)/);
  assert.match(res.message, /Pokémon líder: Nv\. \*90\* \(mínimo \*18\*\)/);
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM npc_battles WHERE user_id = ?').get(ownerId).n, 0);
});

test('membro com nível de treinador mas Pokémon líder fraco é bloqueado', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId, { badges: ['a'], gym_progress: 1, level: 20 });
  insertLeadPokemon(ownerId, 17);
  const res = await startGymChallenge(ownerId, 'g-prog-2', gymByDifficulty(2).id);
  assert.equal(res.success, false);
  assert.match(res.message, /Pokémon líder: Nv\. \*17\* \(mínimo \*18\*\)/);
  assert.match(res.message, /Treinador: Nv\. \*20\* \(mínimo \*3\*\)/);
});

test('membro com ambos os níveis mas tentando pular ginásio (ou repetir um concluído) é bloqueado', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId, { badges: [], gym_progress: 0, level: 50 });
  insertLeadPokemon(ownerId, 90);
  const skip = await startGymChallenge(ownerId, 'g-prog-3', gymByDifficulty(3).id);
  assert.equal(skip.success, false);
  assert.match(skip.message, /em ordem/);
  assert.match(skip.message, new RegExp(gymByDifficulty(1).leader_name));

  db.prepare("UPDATE trainers SET badges = ?, gym_progress = 2 WHERE id = ?").run(JSON.stringify([gymByDifficulty(1).badge_name, gymByDifficulty(2).badge_name]), ownerId);
  const repeat = await startGymChallenge(ownerId, 'g-prog-3', gymByDifficulty(1).id);
  assert.equal(repeat.success, false);
  assert.match(repeat.message, /já conquistou/);
});

test('progressão correta (próximo ginásio com ambos os níveis) é permitida', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId, { badges: ['a'], gym_progress: 1, level: 3 });
  insertLeadPokemon(ownerId, 20);
  const res = await startGymChallenge(ownerId, 'g-prog-4', gymByDifficulty(2).id);
  assert.equal(res.success, true);
  assert.equal(res.session.context_id, String(gymByDifficulty(2).id));
});

test('dono (isOwner) com treinador Nv.1 e Pokémon fraco escolhe, pula e repete qualquer ginásio', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId, { badges: [gymByDifficulty(8).badge_name], gym_progress: 8, level: 1 });
  insertLeadPokemon(ownerId, 5);

  for (const d of [8, 5, 1]) { // 8 = já conquistado; 5 = fora de ordem (nível baixo); 1 = repetir
    const res = await startGymChallenge(ownerId, `g-owner-${d}`, gymByDifficulty(d).id, { isOwner: true });
    assert.equal(res.success, true, `dono deveria iniciar o ginásio ${d}`);
    assert.equal(res.session.context_id, String(gymByDifficulty(d).id));
    db.prepare("UPDATE npc_battles SET status = 'fled', snapshot_applied = 1 WHERE id = ?").run(res.session.id);
  }

  // Ignora cooldown de derrota do líder.
  db.prepare('UPDATE trainers SET settings = ? WHERE id = ?').run(JSON.stringify({ gym_cooldowns: { [gymByDifficulty(2).id]: Date.now() } }), ownerId);
  const cd = await startGymChallenge(ownerId, 'g-owner-cd', gymByDifficulty(2).id, { isOwner: true });
  assert.equal(cd.success, true);
  db.prepare("UPDATE npc_battles SET status = 'fled', snapshot_applied = 1 WHERE id = ?").run(cd.session.id);
  // O mesmo cenário sem isOwner é bloqueado (cooldown/ordem).
  assert.equal((await startGymChallenge(ownerId, 'g-owner-cd2', gymByDifficulty(2).id)).success, false);
});

test('dono entra direto na Elite Four e no Campeão ignorando insígnias/progresso/cooldown/is_champion; comum nunca', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId, { badges: [], gym_progress: 0, level: 1 });
  insertLeadPokemon(ownerId, 5);
  db.prepare('UPDATE trainers SET last_elite_loss = ?, is_champion = 1 WHERE id = ?').run(Date.now(), ownerId);

  assert.equal((await startEliteFourChallenge(ownerId, 'g-league-n')).success, false);
  assert.equal((await startChampionChallenge(ownerId, 'g-league-n')).success, false);
  assert.equal((await startEliteFourChallenge(ownerId, 'g-league-n', { isOwner: false })).success, false);

  const elite = await startEliteFourChallenge(ownerId, 'g-league-o', { isOwner: true });
  assert.equal(elite.success, true);
  assert.equal(elite.session.mode, 'elite');
  db.prepare("UPDATE npc_battles SET status = 'fled', snapshot_applied = 1 WHERE id = ?").run(elite.session.id);

  const champ = await startChampionChallenge(ownerId, 'g-league-o', { isOwner: true });
  assert.equal(champ.success, true);
  assert.equal(champ.session.mode, 'champion');
});

test('dono ainda precisa de Pokémon vivo e de sessão livre', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId, { level: 1 });
  assert.equal((await startEliteFourChallenge(ownerId, 'g-owner-req', { isOwner: true })).success, false); // sem Pokémon
  insertLeadPokemon(ownerId, 5);
  const first = await startGymChallenge(ownerId, 'g-owner-req', gymByDifficulty(1).id, { isOwner: true });
  assert.equal(first.success, true);
  const second = await startChampionChallenge(ownerId, 'g-owner-req', { isOwner: true });
  assert.equal(second.success, false);
  assert.equal(second.alreadyActive, true);
});

test('Campeão para membro comum exige elite_progress >= 4', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId, { badges: new Array(8).fill('x'), gym_progress: 8, level: 50 });
  insertLeadPokemon(ownerId, 90);
  db.prepare('UPDATE trainers SET elite_progress = 3 WHERE id = ?').run(ownerId);
  assert.equal((await startChampionChallenge(ownerId, 'g-champ-req')).success, false);
  db.prepare('UPDATE trainers SET elite_progress = 4 WHERE id = ?').run(ownerId);
  assert.equal((await startChampionChallenge(ownerId, 'g-champ-req')).success, true);
});

// ─── Multiplicador de HP dos NPCs (só HP; demais stats iguais) ─────────────────
test('getNpcHpMultiplier: ginásios 1-3 = 1.15, 4-6 = 1.20, 7 = 1.25, 8 = 1.50, Elite Four = 1.80, Campeão = 2.00', () => {
  assert.deepEqual([1, 2, 3, 4, 5, 6, 7, 8].map(d => getNpcHpMultiplier('gym', d)), [1.15, 1.15, 1.15, 1.2, 1.2, 1.2, 1.25, 1.5]);
  assert.equal(getNpcHpMultiplier('elite'), 1.8);
  assert.equal(getNpcHpMultiplier('champion'), 2);
});

async function withFixedRandom(fn) {
  const original = Math.random;
  Math.random = () => 0.42;
  try { return await fn(); } finally { Math.random = original; }
}

test('buildNpcTeamFromSpecs: hpMultiplier muda só stat_hp/current_hp (inteiro, mínimo 1); demais campos idênticos', async () => {
  const specs = [{ id: 148, name: 'dragonair', level: 56 }, { id: 149, name: 'dragonite', level: 62 }];
  await withFixedRandom(async () => {
    const base = await buildNpcTeamFromSpecs(specs, { hpMultiplier: 1 });
    const scaled = await buildNpcTeamFromSpecs(specs, { hpMultiplier: 1.25 });
    assert.equal(scaled.length, base.length);
    for (let i = 0; i < base.length; i++) {
      const expectedHp = Math.max(1, Math.round(base[i].stat_hp * 1.25));
      assert.equal(scaled[i].stat_hp, expectedHp);
      assert.equal(scaled[i].current_hp, expectedHp, 'current_hp = stat_hp após multiplicar');
      assert.ok(Number.isInteger(scaled[i].stat_hp));
      const { stat_hp: _a, current_hp: _b, ...restBase } = base[i];
      const { stat_hp: _c, current_hp: _d, ...restScaled } = scaled[i];
      assert.deepEqual(restScaled, restBase, 'ataque, defesa, velocidade, nível, tipos e golpes não podem mudar');
    }
    // Mínimo 1 mesmo com multiplicador minúsculo.
    const tiny = await buildNpcTeamFromSpecs(specs, { hpMultiplier: 0.0001 });
    assert.ok(tiny.every(m => m.stat_hp === 1 && m.current_hp === 1));
  });
});

test('Ginásio/Elite/Campeão montam o time NPC com o multiplicador da etapa (HP exato, sem acúmulo na retomada)', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId, { level: 1 });
  insertLeadPokemon(ownerId, 100);

  await withFixedRandom(async () => {
    const check = async (session, specs, multiplier) => {
      const base = await buildNpcTeamFromSpecs(specs, { hpMultiplier: 1 });
      assert.equal(session.npcTeam.length, base.length);
      session.npcTeam.forEach((mon, i) => {
        const expectedHp = Math.max(1, Math.round(base[i].stat_hp * multiplier));
        assert.equal(mon.stat_hp, expectedHp);
        assert.equal(mon.current_hp, expectedHp);
        assert.equal(mon.stat_atk, base[i].stat_atk);
        assert.equal(mon.stat_def, base[i].stat_def);
        assert.equal(mon.stat_spe, base[i].stat_spe);
        assert.equal(mon.level, base[i].level);
      });
    };
    const end = session => db.prepare("UPDATE npc_battles SET status = 'fled', snapshot_applied = 1 WHERE id = ?").run(session.id);

    for (const d of [1, 4, 7, 8]) {
      const gym = gymByDifficulty(d);
      const res = await startGymChallenge(ownerId, `g-hp-${d}`, gym.id, { isOwner: true });
      assert.equal(res.success, true);
      await check(res.session, getGymNpcSpecs(gym), getNpcHpMultiplier('gym', d));
      end(res.session);
    }

    const elite = await startEliteFourChallenge(ownerId, 'g-hp-elite', { isOwner: true });
    await check(elite.session, ELITE_FOUR[0].pokemon, 1.8);
    end(elite.session);

    db.prepare('UPDATE trainers SET elite_progress = 3 WHERE id = ?').run(ownerId);
    const lance = await startEliteFourChallenge(ownerId, 'g-hp-lance', { isOwner: true });
    assert.equal(lance.session.npc_label, 'Lance');
    await check(lance.session, ELITE_FOUR[3].pokemon, 1.8);

    // Retomada/ataque não reaplica o multiplicador: o HP máximo de todo o time NPC segue o mesmo.
    const maxHpBefore = lance.session.npcTeam.map(m => m.stat_hp);
    await performPlayerMove(ownerId, 'g-hp-lance', 1);
    const resumed = getActiveNpcTeamBattle(ownerId, 'g-hp-lance');
    assert.deepEqual(resumed.npcTeam.map(m => m.stat_hp), maxHpBefore);
    end(lance.session);

    const champ = await startChampionChallenge(ownerId, 'g-hp-champ', { isOwner: true });
    await check(champ.session, CHAMPION.pokemon, 2);
  });
});

// ─── Elite Four: líder >= 70 (membro comum) e teto de nível 90 na batalha ──────
function insertEliteMember(level) {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId, { badges: new Array(8).fill('x').map((v, i) => `b${i}`), gym_progress: 8, level: 50 });
  insertLeadPokemon(ownerId, level);
  return ownerId;
}

test('Elite Four: membro comum com líder Nv.69 é bloqueado (mostra nível atual e mínimo 70); Nv.70 entra', async () => {
  assert.equal(ELITE_MIN_LEAD_LEVEL, 70);
  const low = insertEliteMember(69);
  const blocked = await startEliteFourChallenge(low, 'g-elite-69');
  assert.equal(blocked.success, false);
  assert.match(blocked.message, /Nv\. \*69\* \(mínimo \*70\*\)/);
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM npc_battles WHERE user_id = ?').get(low).n, 0);

  const ok = insertEliteMember(70);
  const started = await startEliteFourChallenge(ok, 'g-elite-70');
  assert.equal(started.success, true);
  assert.equal(started.session.mode, 'elite');
});

test('Elite Four: nível do treinador — Nv.10 + líder 70 bloqueado (sem sessão); Nv.11 + líder 70 permitido; dono ignora ambos', async () => {
  assert.equal(ELITE_MIN_TRAINER_LEVEL, 11);
  assert.equal(ELITE_MIN_TRAINER_LEVEL, GYM_MIN_TRAINER_LEVELS[7], 'mesmo mínimo do Ginásio 8');

  const low = insertEliteMember(70);
  db.prepare('UPDATE trainers SET level = 10 WHERE id = ?').run(low);
  const blocked = await startEliteFourChallenge(low, 'g-elite-t10');
  assert.equal(blocked.success, false);
  assert.match(blocked.message, /Treinador: Nv\. \*10\* \(mínimo \*11\*\)/);
  assert.match(blocked.message, /Pokémon líder: Nv\. \*70\* \(mínimo \*70\*\)/);
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM npc_battles WHERE user_id = ?').get(low).n, 0, 'bloqueio não cria sessão');

  const ok = insertEliteMember(70);
  db.prepare('UPDATE trainers SET level = 11 WHERE id = ?').run(ok);
  const started = await startEliteFourChallenge(ok, 'g-elite-t11');
  assert.equal(started.success, true);
  assert.equal(started.session.mode, 'elite');

  // Ambos abaixo: a mensagem mostra os dois requisitos; dono (treinador Nv.1, líder Nv.5) ignora ambos.
  const both = insertEliteMember(69);
  db.prepare('UPDATE trainers SET level = 5 WHERE id = ?').run(both);
  const bothBlocked = await startEliteFourChallenge(both, 'g-elite-both');
  assert.match(bothBlocked.message, /Treinador: Nv\. \*5\* \(mínimo \*11\*\)/);
  assert.match(bothBlocked.message, /Pokémon líder: Nv\. \*69\* \(mínimo \*70\*\)/);

  const ownerId = freshOwnerId();
  insertTrainer(ownerId, { level: 1 });
  insertLeadPokemon(ownerId, 5);
  assert.equal((await startEliteFourChallenge(ownerId, 'g-elite-t-owner', { isOwner: true })).success, true);
});

test('Elite Four: dono com líder abaixo de 70 continua podendo entrar', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId, { level: 1 });
  insertLeadPokemon(ownerId, 5);
  const res = await startEliteFourChallenge(ownerId, 'g-elite-owner-low', { isOwner: true });
  assert.equal(res.success, true);
});

test('Elite Four: Pokémon Nv.100 luta como 90 (stats recalculados no snapshot); Pokémon real não muda após a finalização', async () => {
  const { getPokemon, calculateStats } = await import('../dados/src/funcs/pokemon/core/pokeapi.js');
  const ownerId = insertEliteMember(100);
  const pokemonId = db.prepare('SELECT id FROM pokemon WHERE owner_id = ?').get(ownerId).id;

  // Pokémon real: stats de Nv.100 com IV/EV/nature gravados, metade do HP.
  const poke = await getPokemon(25);
  const base = { hp: 45, attack: 45, defense: 45, special_attack: 45, special_defense: 45, speed: 45 };
  for (const s of poke.stats) { const key = s.stat.name.replace('-', '_'); if (key in base) base[key] = s.base_stat; }
  const ivs = { hp: 31, atk: 20, def: 10, spa: 25, spd: 5, spe: 15 };
  const evs = { hp: 100, atk: 80, def: 60, spa: 40, spd: 20, spe: 0 };
  const real = calculateStats(base, ivs, evs, 100, 'modest');
  const halfHp = Math.floor(real.hp / 2);
  // 4 golpes gravados (parsePokemon regenera listas com <= 1 golpe ao ler o Pokémon).
  const fourMoves = ['thunderbolt', 'quick-attack', 'iron-tail', 'surf'].map(name => ({ name, pp: 15, maxPp: 15 }));
  db.prepare('UPDATE pokemon SET moves = ? WHERE id = ?').run(JSON.stringify(fourMoves), pokemonId);
  db.prepare(`UPDATE pokemon SET nature = 'modest', exp = 5000000, stat_hp = ?, stat_atk = ?, stat_def = ?, stat_spa = ?, stat_spd = ?, stat_spe = ?, current_hp = ?,
    iv_hp = 31, iv_atk = 20, iv_def = 10, iv_spa = 25, iv_spd = 5, iv_spe = 15, ev_hp = 100, ev_atk = 80, ev_def = 60, ev_spa = 40, ev_spd = 20, ev_spe = 0 WHERE id = ?`)
    .run(real.hp, real.atk, real.def, real.spa, real.spd, real.spe, halfHp, pokemonId);
  const before = db.prepare('SELECT * FROM pokemon WHERE id = ?').get(pokemonId);

  const start = await startEliteFourChallenge(ownerId, 'g-cap');
  assert.equal(start.success, true);
  assert.equal(start.levelCap, 90);
  assert.deepEqual(start.cappedIds, [pokemonId]);

  const snap = start.session.playerSnapshot[0];
  const capped = calculateStats(base, ivs, evs, 90, 'modest');
  assert.equal(snap.level, 90);
  assert.equal(snap.real_level, 100);
  assert.deepEqual([snap.stat_hp, snap.stat_atk, snap.stat_def, snap.stat_spa, snap.stat_spd, snap.stat_spe], [capped.hp, capped.atk, capped.def, capped.spa, capped.spd, capped.spe]);
  assert.equal(snap.current_hp, Math.max(1, Math.round(halfHp * capped.hp / real.hp)), 'HP proporcional ao máximo anterior, arredondado');

  // Banco real intocado durante a sessão.
  assert.deepEqual(db.prepare('SELECT * FROM pokemon WHERE id = ?').get(pokemonId), before);

  // Finalização (desistir): só HP/status/PP; nível, exp, stats, nature, espécie e golpes reais permanecem.
  const { fleeNpcTeamBattle } = await import('../dados/src/funcs/pokemon/battle/npcBattle.js');
  assert.equal(fleeNpcTeamBattle(ownerId, 'g-cap').success, true);
  const after = db.prepare('SELECT * FROM pokemon WHERE id = ?').get(pokemonId);
  const { current_hp: hpAfter, moves: movesAfter, ...restAfter } = after;
  const { current_hp: _hpBefore, moves: movesBefore, ...restBefore } = before;
  assert.deepEqual(restAfter, restBefore, 'nível/exp/stats/IV/EV/nature/espécie/dono reais não podem mudar');
  assert.equal(after.level, 100);
  assert.equal(after.exp, 5000000);
  assert.deepEqual(JSON.parse(movesAfter).map(m => m.name), JSON.parse(movesBefore).map(m => m.name));
  assert.equal(hpAfter, Math.max(1, Math.round(snap.current_hp * real.hp / capped.hp)), 'HP reconvertido para o máximo real');
  assert.ok(Math.abs(hpAfter - halfHp) <= Math.ceil(real.hp / capped.hp), 'HP percentual preservado (arredondamento documentado)');
});

test('applyBattleLevelCap: HP 0 continua 0, vivo nunca cai abaixo de 1, abaixo do teto não altera nada', async () => {
  const mon = { species_id: 25, level: 100, nature: 'hardy', stat_hp: 300, stat_atk: 200, stat_def: 150, stat_spa: 200, stat_spd: 150, stat_spe: 100 };
  const entry = { id: 1, level: 100, stat_hp: 300, current_hp: 0, moves: [] };

  const fainted = await applyBattleLevelCap({ ...entry }, { ...mon, current_hp: 0 }, 90);
  assert.equal(fainted.current_hp, 0);
  assert.equal(fainted.level, 90);

  const lastBreath = await applyBattleLevelCap({ ...entry, current_hp: 1 }, { ...mon, current_hp: 1 }, 90);
  assert.equal(lastBreath.current_hp, 1);

  for (const level of [90, 85, 50]) {
    const untouched = { id: 2, level, stat_hp: 111, stat_atk: 55, current_hp: 80 };
    const result = await applyBattleLevelCap(untouched, { ...mon, level, stat_hp: 111, current_hp: 80 }, 90);
    assert.deepEqual(result, untouched, `Nv.${level} (<= 90) não deve ser alterado`);
    assert.equal(result.real_level, undefined);
  }
});

test('Campeão não recebe teto de nível: Pokémon Nv.100 luta como 100 com os stats do banco', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId, { level: 1 });
  insertStrongTeam(ownerId, 6, 100);
  const res = await startChampionChallenge(ownerId, 'g-champ-nocap', { isOwner: true });
  assert.equal(res.success, true);
  assert.equal(res.session.playerSnapshot.length, 6);
  for (const mon of res.session.playerSnapshot) {
    assert.equal(mon.level, 100);
    assert.equal(mon.stat_hp, 500);
    assert.equal(mon.real_level, undefined);
  }
  assert.ok(!res.levelCap, 'Campeão não tem teto de nível');
});

test('níveis dos NPCs: Giovanni (ginásio 8) todos Nv.90; Elite 90/92/94/96; Campeão Nv.100; demais ginásios inalterados', async () => {
  const gym8 = gymByDifficulty(8);
  assert.ok(getGymNpcSpecs(gym8).every(spec => spec.level === 90), 'todos os Pokémon do Giovanni no Nv.90');
  assert.equal(getGymNpcSpecs(gym8).length, JSON.parse(gym8.leader_pokemon).length);
  for (let d = 1; d <= 7; d++) {
    assert.deepEqual(getGymNpcSpecs(gymByDifficulty(d)), JSON.parse(gymByDifficulty(d).leader_pokemon), `ginásio ${d} inalterado`);
  }
  const eliteLevels = ELITE_FOUR.map(member => [...new Set(member.pokemon.map(p => p.level))]);
  assert.deepEqual(eliteLevels, [[90], [92], [94], [96]]);
  assert.deepEqual(ELITE_FOUR.map(m => m.name), ['Lorelei', 'Bruno', 'Agatha', 'Lance']);
  assert.deepEqual(CHAMPION.pokemon.map(p => p.level), [100, 100, 100, 100, 100, 100]);
  assert.equal(getNpcHpMultiplier('champion'), 2);

  // Na batalha: o time montado realmente usa esses níveis.
  const ownerId = freshOwnerId();
  insertTrainer(ownerId, { level: 1 });
  insertLeadPokemon(ownerId, 100);
  const giovanni = await startGymChallenge(ownerId, 'g-lvl-8', gym8.id, { isOwner: true });
  assert.ok(giovanni.session.npcTeam.every(m => m.level === 90));
  db.prepare("UPDATE npc_battles SET status = 'fled', snapshot_applied = 1 WHERE id = ?").run(giovanni.session.id);
  const lorelei = await startEliteFourChallenge(ownerId, 'g-lvl-e', { isOwner: true });
  assert.ok(lorelei.session.npcTeam.every(m => m.level === 90));
});

test.after(() => {
  try { rmSync(sandbox, { recursive: true, force: true }); } catch { /* best-effort no Windows */ }
});
