import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

// Isola completamente o banco de dados de produção, igual ao padrão usado em
// npc-team-battle.test.mjs. Nunca abrir o banco real neste teste.
const sandbox = mkdtempSync(join(tmpdir(), 'gameverse-npcbattle-isolation-'));
process.env.POKEMON_DB_PATH = join(sandbox, 'pokemon.db');

const { getDB } = await import('../dados/src/funcs/pokemon/core/database.js');
const { healPokemon, removeFromParty, getPokemonById, getParty } = await import('../dados/src/funcs/pokemon/core/trainer.js');
const {
  startNpcTeamBattle, getActiveNpcTeamBattle, performPlayerMove, performSwitch,
  claimVictoryReward, getSnapshotPokemon, applyFinalSnapshotToDatabase
} = await import('../dados/src/funcs/pokemon/battle/npcBattle.js');

const db = getDB();

let nextOwnerSeq = 1;
function freshOwnerId() {
  return `isotester-${nextOwnerSeq++}@test`;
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

test('!curar (healPokemon) durante uma batalha ativa NÃO altera o snapshot da sessão', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId);
  // Precisa de pelo menos 2 golpes: parsePokemon() regenera o moveset quando
  // ele tem 1 elemento ou menos (auto-reparo de dados antigos/corrompidos),
  // o que sobrescreveria o PP customizado abaixo e invalidaria o teste.
  const pokeId = insertPartyPokemon(ownerId, { hp: 100, moves: [{ name: 'thunderbolt', pp: 15, maxPp: 15 }, { name: 'quick-attack', pp: 30, maxPp: 30 }] });
  // Já entra na batalha com dano prévio e PP gasto, simulando um time que
  // chegou machucado do mapa.
  db.prepare('UPDATE pokemon SET current_hp = 40 WHERE id = ?').run(pokeId);

  const weakNpc = makeNpcMon({ hp: 500, atk: 1 }); // nunca mata o jogador nesta partida
  const start = await startNpcTeamBattle(ownerId, 'group-iso-1', { mode: 'gym', npcTeam: [weakNpc], npcLabel: 'Teste' });
  assert.equal(start.success, true);

  const snapshotBefore = getSnapshotPokemon(start.session, pokeId);
  assert.equal(snapshotBefore.current_hp, 40, 'o snapshot deve ter travado o HP machucado (40) no início da sessão');

  // Simula exatamente o bug relatado: o jogador usa !curar (ou qualquer outro
  // caminho externo) ENQUANTO a sessão de Ginásio/Liga está ativa.
  healPokemon(pokeId);

  const liveAfterHeal = getPokemonById(pokeId);
  assert.equal(liveAfterHeal.current_hp, liveAfterHeal.stat_hp, 'a cura externa deve mesmo curar o Pokémon no banco (comportamento normal fora de batalha)');
  assert.equal(liveAfterHeal.moves[0].pp, liveAfterHeal.moves[0].maxPp, 'a cura externa também restaura o PP no banco');

  // A sessão ativa, no entanto, NUNCA deve ver essa cura: ela só lê o snapshot.
  const sessionAfterHeal = getActiveNpcTeamBattle(ownerId, 'group-iso-1');
  const snapshotAfterHeal = getSnapshotPokemon(sessionAfterHeal, pokeId);
  assert.equal(snapshotAfterHeal.current_hp, 40, 'o snapshot da batalha deve permanecer com o HP machucado, ignorando a cura externa');
  assert.equal(snapshotAfterHeal.moves[0].pp, 15, 'o snapshot da batalha deve manter o PP original, ignorando a restauração externa');

  // E a resolução de turno usa esse HP machucado (40), não o HP curado (DB).
  const afterMove = await performPlayerMove(ownerId, 'group-iso-1', 1);
  assert.equal(afterMove.success, true);
  const activeSnapshot = getSnapshotPokemon(afterMove.session, pokeId);
  assert.ok(activeSnapshot.current_hp <= 40, 'o turno deve continuar operando sobre o HP do snapshot (<=40), nunca sobre o HP curado do banco');
});

test('alteração do time no banco (guardar/remover da party) NÃO muda os participantes da sessão já travada', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId);
  const firstId = insertPartyPokemon(ownerId, { level: 60, hp: 300, atk: 200, slot: 0, moves: [{ name: 'thunderbolt', pp: 15, maxPp: 15 }] });
  const secondId = insertPartyPokemon(ownerId, { level: 60, hp: 300, atk: 50, slot: 1, speciesName: 'bulbasaur', speciesId: 1 });

  const npcMon = makeNpcMon({ hp: 10000, atk: 1 });
  const start = await startNpcTeamBattle(ownerId, 'group-iso-2', { mode: 'gym', npcTeam: [npcMon], npcLabel: 'Teste' });
  assert.equal(start.success, true);
  assert.equal(start.session.playerSnapshot.length, 2);

  // Simula !guardar (remover da party, caminho externo) enquanto a sessão
  // está ativa — a equipe da sessão deve permanecer travada com os 2
  // membros originais.
  removeFromParty(secondId, ownerId);
  const liveParty = getParty(ownerId);
  assert.equal(liveParty.length, 1, 'o time vivo no banco agora tem só 1 Pokémon');

  const sessionAfterRemoval = getActiveNpcTeamBattle(ownerId, 'group-iso-2');
  assert.equal(sessionAfterRemoval.playerSnapshot.length, 2, 'a sessão deve continuar com os 2 participantes travados no início do combate');
  assert.ok(getSnapshotPokemon(sessionAfterRemoval, secondId), 'o Pokémon removido do time vivo ainda deve existir no snapshot da sessão');

  // E a troca para esse Pokémon (que já não está mais na party real) deve
  // continuar funcionando dentro da sessão, porque ela nunca lê a party viva.
  const afterMove = await performPlayerMove(ownerId, 'group-iso-2', 1);
  assert.equal(afterMove.success, true);
  assert.equal(afterMove.battleEnded, false);
});

test('estado final (HP/status/PP) é aplicado ao Pokémon real exatamente UMA vez ao fim da batalha', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId);
  const pokeId = insertPartyPokemon(ownerId, { level: 100, hp: 400, atk: 400, moves: [{ name: 'thunderbolt', pp: 15, maxPp: 15 }, { name: 'quick-attack', pp: 30, maxPp: 30 }] });

  const tinyNpc = makeNpcMon({ hp: 1, atk: 1 });
  const start = await startNpcTeamBattle(ownerId, 'group-iso-3', { mode: 'gym', npcTeam: [tinyNpc], npcLabel: 'Fraquinho' });
  assert.equal(start.success, true);

  const result = await performPlayerMove(ownerId, 'group-iso-3', 1);
  assert.equal(result.success, true);
  assert.equal(result.battleEnded, true);
  assert.equal(result.won, true);

  const pokeAfterVictory = getPokemonById(pokeId);
  const expectedHp = getSnapshotPokemon(result.session, pokeId).current_hp;
  assert.equal(pokeAfterVictory.current_hp, expectedHp, 'o HP final do snapshot deve ter sido aplicado ao Pokémon real ao fim da batalha');
  assert.equal(pokeAfterVictory.moves[0].pp, 14, 'o PP final do snapshot (um golpe usado) deve ter sido aplicado ao Pokémon real');

  // Simula um retry/reconexão chamando a aplicação final de novo, depois de
  // alguém (ou um bug) ter mudado o HP do Pokémon no banco manualmente.
  db.prepare('UPDATE pokemon SET current_hp = 1 WHERE id = ?').run(pokeId);
  const reapplied = applyFinalSnapshotToDatabase(result.session);
  assert.equal(reapplied, false, 'uma segunda aplicação da mesma sessão já finalizada deve ser recusada (idempotência via snapshot_applied)');

  const pokeAfterRetry = getPokemonById(pokeId);
  assert.equal(pokeAfterRetry.current_hp, 1, 'a tentativa de reaplicar não pode sobrescrever o valor atual — ela deve simplesmente não fazer nada');
});

test('recompensa de vitória não se perde nem duplica numa falha simulada no meio da concessão (retry)', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId);
  insertPartyPokemon(ownerId, { level: 100, hp: 400, atk: 400, moves: [{ name: 'thunderbolt', pp: 15, maxPp: 15 }] });

  const tinyNpc = makeNpcMon({ hp: 1, atk: 1 });
  const start = await startNpcTeamBattle(ownerId, 'group-iso-4', { mode: 'gym', npcTeam: [tinyNpc], npcLabel: 'Fraquinho' });
  const result = await performPlayerMove(ownerId, 'group-iso-4', 1);
  assert.equal(result.won, true);

  const coinsBefore = db.prepare('SELECT pokecoins FROM trainers WHERE id = ?').get(ownerId).pokecoins;

  // 1ª tentativa: a "concessão da recompensa" falha no meio (processo caiu).
  // A transação inteira deve ser revertida — nunca pode ficar
  // reward_granted = 1 sem a recompensa ter sido de fato entregue.
  assert.throws(() => {
    claimVictoryReward(result.session.id, () => {
      db.prepare('UPDATE trainers SET pokecoins = pokecoins + 999 WHERE id = ?').run(ownerId);
      throw new Error('processo caiu no meio da concessão');
    });
  });

  const rowAfterCrash = db.prepare('SELECT reward_granted FROM npc_battles WHERE id = ?').get(result.session.id);
  assert.equal(rowAfterCrash.reward_granted, 0, 'reward_granted deve continuar 0 — a transação da tentativa que falhou foi revertida');
  const coinsAfterCrash = db.prepare('SELECT pokecoins FROM trainers WHERE id = ?').get(ownerId).pokecoins;
  assert.equal(coinsAfterCrash, coinsBefore, 'as moedas da tentativa que falhou no meio não podem ter ficado aplicadas (rollback da transação)');

  // 2ª tentativa (retry): agora a concessão funciona de verdade.
  const claimed = claimVictoryReward(result.session.id, () => {
    db.prepare('UPDATE trainers SET pokecoins = pokecoins + 999 WHERE id = ?').run(ownerId);
  });
  assert.equal(claimed, true);
  const coinsAfterRetry = db.prepare('SELECT pokecoins FROM trainers WHERE id = ?').get(ownerId).pokecoins;
  assert.equal(coinsAfterRetry, coinsBefore + 999, 'o retry deve conceder a recompensa exatamente uma vez');

  // 3ª tentativa (clique duplicado depois do sucesso): nunca duplica.
  const duplicated = claimVictoryReward(result.session.id, () => {
    db.prepare('UPDATE trainers SET pokecoins = pokecoins + 999 WHERE id = ?').run(ownerId);
  });
  assert.equal(duplicated, false);
  const coinsAfterDuplicateAttempt = db.prepare('SELECT pokecoins FROM trainers WHERE id = ?').get(ownerId).pokecoins;
  assert.equal(coinsAfterDuplicateAttempt, coinsBefore + 999, 'um clique duplicado depois do sucesso não pode conceder a recompensa de novo');
});

test.after(() => {
  try { rmSync(sandbox, { recursive: true, force: true }); } catch { /* best-effort no Windows */ }
});
