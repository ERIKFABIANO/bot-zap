import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

// Itens do jogador na Liga: só do inventário comprado, 1 por batalha, só Elite/Campeão.
process.env.POKEMON_DB_PATH = join(mkdtempSync(join(tmpdir(), 'gameverse-leagueitems-')), 'pokemon.db');
const { getDB } = await import('../dados/src/funcs/pokemon/core/database.js');
const { startEliteFourChallenge, startChampionChallenge, startGymChallenge } = await import('../dados/src/funcs/pokemon/battle/gym.js');
const { getActiveNpcTeamBattle, useNpcBattleItem, getLeagueItemOptions, PLAYER_LEAGUE_ITEM_LIMIT } = await import('../dados/src/funcs/pokemon/battle/npcBattle.js');

const db = getDB();
let seq = 1;

function newTrainer(medicine = {}, gymProgress = 8) {
  const id = `items-${seq++}@test`;
  db.prepare('INSERT INTO trainers (id, name, pokecoins, badges, gym_progress, level, settings) VALUES (?, ?, 1000, ?, ?, 50, ?)')
    .run(id, id, JSON.stringify(new Array(8).fill('x').map((v, i) => `b${i}`)), gymProgress, JSON.stringify({ medicine }));
  const moves = [{ name: 'tackle', pp: 35, maxPp: 35 }];
  for (let i = 0; i < 3; i++) {
    db.prepare(`INSERT INTO pokemon (owner_id, species_id, species_name, nature, ability, level, stat_hp, stat_atk, stat_def, stat_spa, stat_spd, stat_spe, current_hp, moves, in_party, party_slot, in_box)
      VALUES (?, ?, ?, 'hardy', 'static', 90, 9000, 1, 9000, 1, 9000, 50, 9000, ?, 1, ?, 0)`).run(id, 1 + i, `tank-${i}`, JSON.stringify(moves), i);
  }
  return id;
}
const inventory = id => JSON.parse(db.prepare('SELECT settings FROM trainers WHERE id = ?').get(id).settings).medicine || {};
function hurtActive(owner, groupId, hp) {
  const s = getActiveNpcTeamBattle(owner, groupId);
  const snap = s.playerSnapshot.map(p => String(p.id) === String(s.player_active_id) ? { ...p, current_hp: hp } : p);
  db.prepare('UPDATE npc_battles SET player_snapshot = ? WHERE id = ?').run(JSON.stringify(snap), s.id);
}

test('limite inicial é 1 item por batalha', () => {
  assert.equal(PLAYER_LEAGUE_ITEM_LIMIT, 1);
});

test('Elite Four: usa item do inventário, debita 1 unidade, cura e passa a vez ao NPC', async () => {
  const owner = newTrainer({ hyper_potion: 2 });
  assert.equal((await startEliteFourChallenge(owner, 'g1', { isOwner: true })).success, true);
  hurtActive(owner, 'g1', 100);
  const result = await useNpcBattleItem(owner, 'g1', 'hyper_potion');
  assert.equal(result.success, true, result.message);
  assert.match(result.message, /Hyper Potion.*\+120 HP/);
  assert.match(result.message, /Itens nesta batalha: 1\/1/);
  assert.ok(result.message.split('\n\n').length > 1, 'o NPC age depois do item');
  assert.equal(inventory(owner).hyper_potion, 1, 'debitou do inventário');
  const session = getActiveNpcTeamBattle(owner, 'g1');
  assert.equal(session.rewardPayload.playerItemsUsed, 1);
  assert.equal(session.rewardPayload.kind, 'elite', 'payload de recompensa preservado');
});

test('segundo item na mesma batalha é recusado e não debita nada', async () => {
  const owner = newTrainer({ hyper_potion: 2 });
  await startEliteFourChallenge(owner, 'g2', { isOwner: true });
  hurtActive(owner, 'g2', 100);
  assert.equal((await useNpcBattleItem(owner, 'g2', 'hyper_potion')).success, true);
  hurtActive(owner, 'g2', 100);
  const second = await useNpcBattleItem(owner, 'g2', 'hyper_potion');
  assert.equal(second.success, false);
  assert.match(second.message, /já usou o seu item/);
  assert.equal(inventory(owner).hyper_potion, 1);
});

test('sem o item comprado não usa nada (nada é dado de graça)', async () => {
  const owner = newTrainer({});
  await startChampionChallenge(owner, 'g3', { isOwner: true });
  hurtActive(owner, 'g3', 100);
  const result = await useNpcBattleItem(owner, 'g3', 'full_restore');
  assert.equal(result.success, false);
  assert.match(result.message, /não tem \*Full Restore\* no inventário.*loja/);
  assert.equal(getActiveNpcTeamBattle(owner, 'g3').rewardPayload.playerItemsUsed, undefined);
});

test('item sem efeito não gasta a vez nem o limite; Revive e ginásio comum continuam bloqueados', async () => {
  const owner = newTrainer({ potion: 1, revive: 1 });
  await startEliteFourChallenge(owner, 'g4', { isOwner: true });
  const noEffect = await useNpcBattleItem(owner, 'g4', 'potion');
  assert.equal(noEffect.success, false);
  assert.match(noEffect.message, /não teria efeito/);
  assert.equal(inventory(owner).potion, 1);
  const revive = await useNpcBattleItem(owner, 'g4', 'revive');
  assert.equal(revive.success, false);

  const gymOwner = newTrainer({ potion: 1 }, 0);
  const gym = await startGymChallenge(gymOwner, 'g5', 1, { isOwner: true });
  assert.equal(gym.success, true, gym.message);
  const blocked = await useNpcBattleItem(gymOwner, 'g5', 'potion');
  assert.equal(blocked.success, false);
  assert.match(blocked.message, /Ginásio/);
});

test('botão ITENS lista só itens de cura possuídos e o que ainda pode usar', async () => {
  const owner = newTrainer({ full_restore: 3, revive: 2, poke_ball: 5 });
  await startChampionChallenge(owner, 'g6', { isOwner: true });
  const options = getLeagueItemOptions(getActiveNpcTeamBattle(owner, 'g6'), owner);
  assert.equal(options.allowed, true);
  assert.equal(options.remaining, 1);
  assert.deepEqual(options.items.map(i => [i.key, i.count]), [['full_restore', 3]]);
});

test('compra fica bloqueada durante batalha de Ginásio/Liga (comprar antes de entrar)', () => {
  const handler = readFileSync(new URL('../dados/src/funcs/pokemon/commands/handler.js', import.meta.url), 'utf8');
  const locked = handler.slice(handler.indexOf('const NPC_BATTLE_LOCKED_COMMANDS'), handler.indexOf(']);', handler.indexOf('const NPC_BATTLE_LOCKED_COMMANDS')));
  assert.match(locked, /'comprar', 'buy'/);
});
