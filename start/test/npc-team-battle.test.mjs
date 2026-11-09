import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

// Isola completamente o banco de dados de produção, igual ao padrão usado em
// pokemon-database.test.mjs. Nunca abrir o banco real neste teste.
const sandbox = mkdtempSync(join(tmpdir(), 'gameverse-npcbattle-test-'));
process.env.POKEMON_DB_PATH = join(sandbox, 'pokemon.db');

const { getDB } = await import('../dados/src/funcs/pokemon/core/database.js');
const {
  startNpcTeamBattle, getActiveNpcTeamBattle, performPlayerMove, performSwitch,
  fleeNpcTeamBattle, claimVictoryReward, cleanExpiredNpcTeamBattles,
  computeSurvivorCounts, isAwaitingPlayerSwitch
} = await import('../dados/src/funcs/pokemon/battle/npcBattle.js');

const db = getDB();

let nextOwnerSeq = 1;
function freshOwnerId() {
  return `tester-${nextOwnerSeq++}@test`;
}

function insertTrainer(ownerId) {
  db.prepare('INSERT INTO trainers (id, name, pokecoins) VALUES (?, ?, ?)').run(ownerId, ownerId, 1000);
}

function insertPartyPokemon(ownerId, { speciesId = 25, speciesName = 'pikachu', level = 50, hp = 150, atk = 80, def = 70, moves, slot = 0 }) {
  const moveList = moves || [{ name: 'thunderbolt', pp: 15, maxPp: 15 }, { name: 'quick-attack', pp: 30, maxPp: 30 }];
  const result = db.prepare(`
    INSERT INTO pokemon (
      owner_id, species_id, species_name, nature, ability, level,
      stat_hp, stat_atk, stat_def, stat_spa, stat_spd, stat_spe, current_hp,
      moves, in_party, party_slot, in_box
    ) VALUES (?, ?, ?, 'hardy', 'static', ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, 0)
  `).run(ownerId, speciesId, speciesName, level, hp, atk, def, atk, def, 60, hp, JSON.stringify(moveList), slot);
  return result.lastInsertRowid;
}

function makeNpcMon({ speciesId = 1, speciesName = 'test-npc', level = 50, hp = 100, atk = 60, types = ['normal'], moves }) {
  return {
    species_id: speciesId, species_name: speciesName, level,
    stat_hp: hp, stat_atk: atk, stat_def: 60, stat_spa: atk, stat_spd: 60, stat_spe: 60,
    types,
    moves: moves || [{ name: 'tackle', pp: 30, maxPp: 30, power: 40, accuracy: 100, type: 'normal', damageClass: 'physical' }]
  };
}

test('startNpcTeamBattle valida time vazio e time inteiro desmaiado', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId);

  const noPartyResult = await startNpcTeamBattle(ownerId, 'group-1', {
    mode: 'gym', npcTeam: [makeNpcMon({})], npcLabel: 'Teste'
  });
  assert.equal(noPartyResult.success, false);

  const pokeId = insertPartyPokemon(ownerId, { hp: 100 });
  db.prepare('UPDATE pokemon SET current_hp = 0 WHERE id = ?').run(pokeId);

  const faintedResult = await startNpcTeamBattle(ownerId, 'group-1', {
    mode: 'gym', npcTeam: [makeNpcMon({})], npcLabel: 'Teste'
  });
  assert.equal(faintedResult.success, false);
  assert.match(faintedResult.message, /desmaiado/i);
});

test('apenas uma batalha NPC de equipe ativa por jogador/grupo', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId);
  insertPartyPokemon(ownerId, {});

  const first = await startNpcTeamBattle(ownerId, 'group-1', { mode: 'gym', npcTeam: [makeNpcMon({})], npcLabel: 'L1' });
  assert.equal(first.success, true);

  const second = await startNpcTeamBattle(ownerId, 'group-1', { mode: 'gym', npcTeam: [makeNpcMon({})], npcLabel: 'L2' });
  assert.equal(second.success, false);
  assert.equal(second.alreadyActive, true);
});

test('time NPC troca automaticamente para o próximo Pokémon vivo ao desmaiar', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId);
  // Pokémon do jogador extremamente forte para garantir o KO de 1 hit no mon fraco do NPC.
  insertPartyPokemon(ownerId, { level: 100, hp: 400, atk: 300, moves: [{ name: 'thunderbolt', pp: 15, maxPp: 15 }] });

  const weakNpc = makeNpcMon({ speciesId: 1, speciesName: 'weak-1', hp: 1, atk: 5 });
  const secondNpc = makeNpcMon({ speciesId: 2, speciesName: 'weak-2', hp: 200, atk: 5 });

  const start = await startNpcTeamBattle(ownerId, 'group-1', {
    mode: 'gym', npcTeam: [weakNpc, secondNpc], npcLabel: 'Treinador Teste'
  });
  assert.equal(start.success, true);
  assert.equal(start.session.npcTeam.length, 2);

  const result = await performPlayerMove(ownerId, 'group-1', 1);
  assert.equal(result.success, true);
  assert.equal(result.battleEnded, false, 'a batalha não deve acabar: o NPC ainda tem uma segunda carta');
  assert.equal(result.session.npc_active_index, 1, 'o NPC deve ter avançado para o segundo Pokémon');
  assert.match(result.message, /enviou/i);
});

test('jogador precisa escolher substituto após nocaute (mais de uma reserva viva) e troca automática com apenas uma', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId);
  // 3 Pokémon fracos do jogador contra um NPC devastador: o ativo desmaia já no primeiro contra-ataque.
  insertPartyPokemon(ownerId, { level: 20, hp: 10, atk: 10, def: 5, slot: 0, moves: [{ name: 'tackle', pp: 30, maxPp: 30 }] });
  insertPartyPokemon(ownerId, { level: 20, hp: 50, atk: 10, def: 5, slot: 1 });
  insertPartyPokemon(ownerId, { level: 20, hp: 50, atk: 10, def: 5, slot: 2 });

  const strongNpc = makeNpcMon({ hp: 500, atk: 500 });
  const start = await startNpcTeamBattle(ownerId, 'group-2', { mode: 'gym', npcTeam: [strongNpc], npcLabel: 'Forte' });
  assert.equal(start.success, true);

  const afterAttack = await performPlayerMove(ownerId, 'group-2', 1);
  assert.equal(afterAttack.success, true);
  assert.equal(afterAttack.battleEnded, false);
  assert.equal(afterAttack.awaitingSwitch, true, 'com 2 reservas vivas, o jogador deve escolher manualmente');
  assert.equal(isAwaitingPlayerSwitch(afterAttack.session), true);

  // Tentar atacar sem trocar deve ser bloqueado.
  const blocked = await performPlayerMove(ownerId, 'group-2', 1);
  assert.equal(blocked.success, false);
  assert.equal(blocked.awaitingSwitch, true);

  const party = db.prepare('SELECT id FROM pokemon WHERE owner_id = ? ORDER BY party_slot ASC').all(ownerId);
  const switchResult = await performSwitch(ownerId, 'group-2', party[1].id);
  assert.equal(switchResult.success, true);

  // Troca forçada não dá ação extra ao NPC: o substituto entra intacto e a vez é do jogador.
  const incoming = switchResult.session.playerSnapshot.find(p => String(p.id) === String(party[1].id));
  assert.equal(Number(incoming.current_hp), Number(incoming.stat_hp), 'o NPC não pode atacar o substituto na troca forçada');
  assert.equal(switchResult.message, switchResult.message.split('\n\n')[0], 'a troca forçada só mostra a entrada do substituto');
  assert.equal(switchResult.awaitingSwitch, false);
  const next = await performPlayerMove(ownerId, 'group-2', 1);
  assert.equal(next.success, true, 'depois da troca forçada o jogador ataca normalmente');
});

test('troca voluntária continua gastando o turno: o NPC age depois dela', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId);
  insertPartyPokemon(ownerId, { level: 50, hp: 300, atk: 50, def: 50, slot: 0 });
  insertPartyPokemon(ownerId, { level: 50, hp: 300, atk: 50, def: 50, slot: 1 });
  const start = await startNpcTeamBattle(ownerId, 'group-voluntary', { mode: 'gym', npcTeam: [makeNpcMon({ hp: 500, atk: 60 })], npcLabel: 'Rival' });
  assert.equal(start.success, true);
  const party = db.prepare('SELECT id FROM pokemon WHERE owner_id = ? ORDER BY party_slot ASC').all(ownerId);
  const result = await performSwitch(ownerId, 'group-voluntary', party[1].id);
  assert.equal(result.success, true);
  assert.ok(result.message.split('\n\n').length > 1, 'após a troca voluntária o NPC realiza sua ação');
});

test('vitória encerra a sessão e a recompensa só pode ser reivindicada uma vez', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId);
  insertPartyPokemon(ownerId, { level: 100, hp: 400, atk: 400, moves: [{ name: 'thunderbolt', pp: 15, maxPp: 15 }] });

  const tinyNpc = makeNpcMon({ hp: 1, atk: 1 });
  const start = await startNpcTeamBattle(ownerId, 'group-3', { mode: 'gym', npcTeam: [tinyNpc], npcLabel: 'Fraquinho' });
  assert.equal(start.success, true);

  const result = await performPlayerMove(ownerId, 'group-3', 1);
  assert.equal(result.success, true);
  assert.equal(result.battleEnded, true);
  assert.equal(result.won, true);
  assert.equal(result.session.status, 'victory');

  const firstClaim = claimVictoryReward(result.session.id);
  assert.equal(firstClaim, true);
  const secondClaim = claimVictoryReward(result.session.id);
  assert.equal(secondClaim, false, 'uma segunda tentativa de reivindicar a mesma vitória deve falhar (sem recompensa duplicada)');

  // Depois da vitória não há mais sessão ativa para esse jogador/grupo.
  assert.equal(getActiveNpcTeamBattle(ownerId, 'group-3'), null);
});

test('desistir encerra a sessão sem conceder recompensa', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId);
  insertPartyPokemon(ownerId, {});

  await startNpcTeamBattle(ownerId, 'group-4', { mode: 'gym', npcTeam: [makeNpcMon({})], npcLabel: 'X' });
  const fled = fleeNpcTeamBattle(ownerId, 'group-4');
  assert.equal(fled.success, true);

  assert.equal(getActiveNpcTeamBattle(ownerId, 'group-4'), null);
  const row = db.prepare("SELECT status, reward_granted FROM npc_battles WHERE user_id = ? AND group_id = ?").get(ownerId, 'group-4');
  assert.equal(row.status, 'fled');
  assert.equal(claimVictoryReward(row.id ?? -1), false);
});

test('sessão de um jogador é invisível para outro jogador (bloqueio de turno de outra pessoa)', async () => {
  const ownerA = freshOwnerId();
  const ownerB = freshOwnerId();
  insertTrainer(ownerA);
  insertTrainer(ownerB);
  insertPartyPokemon(ownerA, {});
  insertPartyPokemon(ownerB, {});

  await startNpcTeamBattle(ownerA, 'group-5', { mode: 'gym', npcTeam: [makeNpcMon({})], npcLabel: 'A' });

  assert.ok(getActiveNpcTeamBattle(ownerA, 'group-5'));
  assert.equal(getActiveNpcTeamBattle(ownerB, 'group-5'), null);

  const attackFromB = await performPlayerMove(ownerB, 'group-5', 1);
  assert.equal(attackFromB.success, false);
});

test('sessão expirada deixa de contar como ativa e não corrompe o progresso', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId);
  insertPartyPokemon(ownerId, {});

  const start = await startNpcTeamBattle(ownerId, 'group-6', {
    mode: 'gym', npcTeam: [makeNpcMon({})], npcLabel: 'Y', turnTimeoutMs: 5
  });
  assert.equal(start.success, true);

  await new Promise(resolve => setTimeout(resolve, 20));
  cleanExpiredNpcTeamBattles();

  assert.equal(getActiveNpcTeamBattle(ownerId, 'group-6'), null);
  const row = db.prepare('SELECT status FROM npc_battles WHERE id = ?').get(start.session.id);
  assert.equal(row.status, 'expired');
});

test('computeSurvivorCounts reflete corretamente o estado vivo dos dois lados', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId);
  insertPartyPokemon(ownerId, { level: 100, hp: 400, atk: 400, slot: 0, moves: [{ name: 'thunderbolt', pp: 15, maxPp: 15 }] });
  insertPartyPokemon(ownerId, { level: 50, hp: 50, slot: 1 });

  const npcA = makeNpcMon({ speciesId: 1, hp: 1, atk: 1 });
  const npcB = makeNpcMon({ speciesId: 2, hp: 200, atk: 1 });
  const start = await startNpcTeamBattle(ownerId, 'group-7', { mode: 'gym', npcTeam: [npcA, npcB], npcLabel: 'Dupla' });

  let counts = computeSurvivorCounts(start.session);
  assert.deepEqual(counts, { playerAlive: 2, playerTotal: 2, npcAlive: 2, npcTotal: 2 });

  const afterKo = await performPlayerMove(ownerId, 'group-7', 1);
  counts = computeSurvivorCounts(afterKo.session);
  assert.equal(counts.npcAlive, 1);
  assert.equal(counts.npcTotal, 2);
});

test.after(() => {
  try { rmSync(sandbox, { recursive: true, force: true }); } catch { /* best-effort no Windows */ }
});
