import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

// Isola completamente o banco de dados de produção, igual ao padrão usado em
// npc-team-battle.test.mjs. Nunca abrir o banco real neste teste.
//
// IMPORTANTE: este teste chama diretamente as funções exportadas por
// commands/handler.js (cmdAttack, cmdSwitch, cmdCurar, blockIfNpcBattleActive,
// resolveBattleActionArgs) em vez de handlePokemonCommand — handlePokemonCommand
// chama initPokemon(), que registra um setInterval permanente e trava
// `node --test` (confirmado manualmente). As funções exportadas aqui não
// disparam esse setInterval.
const sandbox = mkdtempSync(join(tmpdir(), 'gameverse-npcbattle-guards-'));
process.env.POKEMON_DB_PATH = join(sandbox, 'pokemon.db');

const { getDB } = await import('../dados/src/funcs/pokemon/core/database.js');
const { getPokemonById } = await import('../dados/src/funcs/pokemon/core/trainer.js');
const { startNpcTeamBattle, getActiveNpcTeamBattle, fleeNpcTeamBattle } = await import('../dados/src/funcs/pokemon/battle/npcBattle.js');
const {
  blockIfNpcBattleActive, buildBattleActionToken, extractBattleActionToken,
  resolveBattleActionArgs, cmdAttack, cmdSwitch, cmdCurar, cmdBattle, cmdGym,
  guardNpcBattleCommand, normalizePokemonCommand, parseBoxArgs, buildBoxArgs,
  buildNpcBattleStatusText, handlePokemonCommand
} = await import('../dados/src/funcs/pokemon/commands/handler.js');

const db = getDB();

test('Box: parser combina busca, tipo, nível, shiny, favoritos e ordenação sem perder paginação', () => {
  const parsed = parseBoxArgs(['3', 'tipo:fogo', 'nivel:80-40', 'shiny', 'favoritos', 'ordem:nivel', 'buscar', 'char']);
  assert.deepEqual(parsed, {
    page: 3,
    search: 'char',
    filters: { type: 'fire', minLevel: 40, maxLevel: 80, shiny: true, favorite: true, sort: 'nivel' }
  });
  assert.equal(buildBoxArgs(parsed.page, parsed.search, parsed.filters), '3 tipo:fire nivel:40-80 shiny favoritos ordem:nivel buscar char');
  assert.equal(parseBoxArgs(['tipo:eletrico']).filters.type, 'electric');
});

test('status de batalha resume HP, condição, PP, equipes e histórico recente', () => {
  const session = {
    turn: 4, player_active_id: 7, npc_active_index: 0, npc_label: 'Misty',
    playerSnapshot: [{ id: 7, slot: 0, species_name: 'pikachu', level: 30, current_hp: 42, stat_hp: 70, status_condition: 'paralysis', moves: [{ name: 'thunderbolt', pp: 8, maxPp: 15 }] }],
    npcTeam: [{ species_name: 'starmie', level: 32, current_hp: 55, stat_hp: 100, status_condition: 'none' }],
    battleLog: ['ação antiga', 'Pikachu atacou', 'Starmie respondeu']
  };
  const text = buildNpcBattleStatusText(session, { includeHistory: true, historyLimit: 2 });
  assert.match(text, /Turno 4/);
  assert.match(text, /42\/70/);
  assert.match(text, /paralisado/);
  assert.match(text, /PP 8\/15/);
  assert.doesNotMatch(text, /ação antiga/);
  assert.match(text, /Pikachu atacou/);
});

let nextOwnerSeq = 1;
function freshOwnerId() {
  return `guardtester-${nextOwnerSeq++}@test`;
}

function insertTrainer(ownerId) {
  db.prepare('INSERT INTO trainers (id, name, pokecoins) VALUES (?, ?, ?)').run(ownerId, ownerId, 1000);
}

function insertPartyPokemon(ownerId, { speciesId = 25, speciesName = 'pikachu', level = 50, hp = 150, atk = 80, def = 70, moves, slot = 0 }) {
  const moveList = moves || [{ name: 'thunderbolt', pp: 15, maxPp: 15 }];
  const result = db.prepare(`
    INSERT INTO pokemon (
      owner_id, species_id, species_name, nature, ability, level,
      stat_hp, stat_atk, stat_def, stat_spa, stat_spd, stat_spe, current_hp,
      moves, in_party, party_slot, in_box
    ) VALUES (?, ?, ?, 'hardy', 'static', ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, 0)
  `).run(ownerId, speciesId, speciesName, level, hp, atk, def, atk, def, 60, hp, JSON.stringify(moveList), slot);
  return result.lastInsertRowid;
}

function makeNpcMon({ speciesId = 1, speciesName = 'test-npc', level = 50, hp = 500, atk = 1 }) {
  return {
    species_id: speciesId, species_name: speciesName, level,
    stat_hp: hp, stat_atk: atk, stat_def: 60, stat_spa: atk, stat_spd: 60, stat_spe: 60,
    types: ['normal'],
    moves: [{ name: 'tackle', pp: 30, maxPp: 30, power: 40, accuracy: 100, type: 'normal', damageClass: 'physical' }]
  };
}

function makeMockSock() {
  const sent = [];
  return {
    sent,
    sendMessage: async (jid, payload) => { sent.push({ jid, payload }); }
  };
}

function makeMsg(groupId) {
  return { key: { remoteJid: groupId } };
}

function allText(sent) {
  return sent.map(s => {
    const p = s.payload || {};
    return p.text || p.body?.text || p.interactiveMessage?.body?.text || p.caption || '';
  }).join('\n---\n');
}

test('comando que altera o time (!curar) é bloqueado enquanto há batalha de Ginásio/Liga ativa', async () => {
  const ownerId = freshOwnerId();
  const groupId = 'group-guard-1';
  insertTrainer(ownerId);
  const pokeId = insertPartyPokemon(ownerId, { hp: 100 });
  db.prepare('UPDATE pokemon SET current_hp = 10 WHERE id = ?').run(pokeId);

  await startNpcTeamBattle(ownerId, groupId, { mode: 'gym', npcTeam: [makeNpcMon({})], npcLabel: 'Teste' });

  const sock = makeMockSock();
  const msg = makeMsg(groupId);
  const blocked = await blockIfNpcBattleActive(sock, msg, ownerId, groupId);
  assert.equal(blocked, true);
  assert.match(allText(sock.sent), /Você possui uma batalha de Ginásio\/Liga ativa; conclua ou desista antes de alterar o time\./);

  // cmdCurar de verdade também deve respeitar o bloqueio e NUNCA curar o
  // Pokémon enquanto a sessão está ativa.
  const sock2 = makeMockSock();
  await cmdCurar(sock2, makeMsg(groupId), ownerId, groupId, '!');
  assert.match(allText(sock2.sent), /conclua ou desista antes de alterar o time/);
  const pokeAfter = getPokemonById(pokeId);
  assert.equal(pokeAfter.current_hp, 10, 'o !curar bloqueado não pode ter curado o Pokémon');
});

test('blockIfNpcBattleActive não bloqueia quando não há batalha ativa', async () => {
  const ownerId = freshOwnerId();
  const groupId = 'group-guard-2';
  insertTrainer(ownerId);
  insertPartyPokemon(ownerId, {});

  const sock = makeMockSock();
  const blocked = await blockIfNpcBattleActive(sock, makeMsg(groupId), ownerId, groupId);
  assert.equal(blocked, false);
  assert.equal(sock.sent.length, 0);
});

test('extractBattleActionToken reconhece o token @S<sessão>T<turno> e separa o resto dos argumentos', () => {
  assert.equal(extractBattleActionToken([]), null);
  assert.equal(extractBattleActionToken(['1']), null, 'um comando digitado manualmente (sem token) não deve ser tratado como clique de botão');

  const token = extractBattleActionToken([buildBattleActionToken(42, 3), '2']);
  assert.deepEqual(token, { sessionId: '42', turn: 3, rest: ['2'] });
});

test('botão de !atacar com turno velho é recusado: reenvia a tela atual e NÃO aplica novo turno', async () => {
  const ownerId = freshOwnerId();
  const groupId = 'group-guard-3';
  insertTrainer(ownerId);
  insertPartyPokemon(ownerId, { level: 100, hp: 400, atk: 400 });

  const start = await startNpcTeamBattle(ownerId, groupId, { mode: 'gym', npcTeam: [makeNpcMon({ hp: 500, atk: 1 })], npcLabel: 'Teste' });
  const turnBeforeClick = start.session.turn;

  // Token de uma tela ANTIGA: turno errado (diferente do turno atual da sessão).
  const staleToken = buildBattleActionToken(start.session.id, 999);
  const sock = makeMockSock();
  await cmdAttack(sock, makeMsg(groupId), ownerId, groupId, [staleToken, '1'], '!');

  assert.match(allText(sock.sent), /expirou/i, 'deve avisar que a tela/clique expirou');

  const sessionAfter = getActiveNpcTeamBattle(ownerId, groupId);
  assert.equal(sessionAfter.turn, turnBeforeClick, 'o turno NÃO pode ter avançado com um clique de botão antigo');
});

test('botão de !atacar com sessão/turno corretos aplica o turno normalmente', async () => {
  const ownerId = freshOwnerId();
  const groupId = 'group-guard-4';
  insertTrainer(ownerId);
  insertPartyPokemon(ownerId, { level: 100, hp: 400, atk: 400 });

  const start = await startNpcTeamBattle(ownerId, groupId, { mode: 'gym', npcTeam: [makeNpcMon({ hp: 500, atk: 1 })], npcLabel: 'Teste' });
  const turnBeforeClick = start.session.turn;

  const validToken = buildBattleActionToken(start.session.id, turnBeforeClick);
  const sock = makeMockSock();
  await cmdAttack(sock, makeMsg(groupId), ownerId, groupId, [validToken, '1'], '!');

  const sessionAfter = getActiveNpcTeamBattle(ownerId, groupId);
  assert.ok(sessionAfter.turn > turnBeforeClick, 'um clique válido (sessão/turno corretos) deve aplicar o turno normalmente');
});

test('botão de !trocar com turno velho também é recusado sem aplicar a troca', async () => {
  const ownerId = freshOwnerId();
  const groupId = 'group-guard-5';
  insertTrainer(ownerId);
  insertPartyPokemon(ownerId, { level: 20, hp: 10, atk: 10, slot: 0 });
  insertPartyPokemon(ownerId, { level: 20, hp: 50, atk: 10, slot: 1, speciesName: 'bulbasaur', speciesId: 1 });

  const start = await startNpcTeamBattle(ownerId, groupId, { mode: 'gym', npcTeam: [makeNpcMon({ hp: 500, atk: 500 })], npcLabel: 'Forte' });
  const turnBeforeClick = start.session.turn;
  const activeBefore = start.session.player_active_id;

  const staleToken = buildBattleActionToken(start.session.id, 999);
  const sock = makeMockSock();
  await cmdSwitch(sock, makeMsg(groupId), ownerId, groupId, [staleToken, '2'], '!');

  assert.match(allText(sock.sent), /expirou/i);
  const sessionAfter = getActiveNpcTeamBattle(ownerId, groupId);
  assert.equal(sessionAfter.turn, turnBeforeClick, 'turno não pode avançar com clique de troca antigo');
  assert.equal(sessionAfter.player_active_id, activeBefore, 'o Pokémon ativo não pode ter mudado com um clique de troca antigo');
});

test('!atacar após queda paga a vitória pendente uma vez e avisa o jogador (sem cair no PvP)', async () => {
  const ownerId = freshOwnerId();
  const groupId = 'group-guard-6';
  insertTrainer(ownerId);
  insertPartyPokemon(ownerId, { level: 100, hp: 400, atk: 400 });

  const gym = db.prepare('SELECT * FROM gyms WHERE difficulty = 1').get();
  const start = await startNpcTeamBattle(ownerId, groupId, {
    mode: 'gym', contextId: gym.id, npcTeam: [makeNpcMon({ hp: 1, atk: 1 })], npcLabel: gym.leader_name
  });
  // Estado deixado por uma queda: sessão vencida, recompensa nunca paga.
  db.prepare(`UPDATE npc_battles SET status = 'victory' WHERE id = ?`).run(start.session.id);

  const sock = makeMockSock();
  await cmdAttack(sock, makeMsg(groupId), ownerId, groupId, ['1'], '!');
  assert.match(allText(sock.sent), /VITÓRIA PENDENTE RECUPERADA/);
  assert.match(allText(sock.sent), /GINÁSIO CONQUISTADO/);
  assert.equal(db.prepare('SELECT reward_granted FROM npc_battles WHERE id = ?').get(start.session.id).reward_granted, 1);
  const badges = JSON.parse(db.prepare('SELECT badges FROM trainers WHERE id = ?').get(ownerId).badges || '[]');
  assert.deepEqual(badges, [gym.badge_name]);

  // Novo comando: nada pendente, nenhuma nova recuperação.
  const sock2 = makeMockSock();
  await cmdAttack(sock2, makeMsg(groupId), ownerId, groupId, ['1'], '!');
  assert.doesNotMatch(allText(sock2.sent), /VITÓRIA PENDENTE RECUPERADA/);
});

test('!batalhar após queda paga a vitória pendente uma vez e NÃO inicia PvP na mesma chamada', async () => {
  const ownerId = freshOwnerId();
  const groupId = 'group-guard-7';
  insertTrainer(ownerId);
  insertPartyPokemon(ownerId, { level: 100, hp: 400, atk: 400 });

  const gym = db.prepare('SELECT * FROM gyms WHERE difficulty = 1').get();
  const start = await startNpcTeamBattle(ownerId, groupId, {
    mode: 'gym', contextId: gym.id, npcTeam: [makeNpcMon({ hp: 1, atk: 1 })], npcLabel: gym.leader_name
  });
  db.prepare("UPDATE npc_battles SET status = 'victory' WHERE id = ?").run(start.session.id);

  const battlesBefore = db.prepare('SELECT COUNT(*) AS n FROM battles').get().n;
  const coinsBefore = db.prepare('SELECT pokecoins FROM trainers WHERE id = ?').get(ownerId).pokecoins;
  const sock = makeMockSock();
  await cmdBattle(sock, makeMsg(groupId), ownerId, groupId, ['@5511999999999'], '!');
  assert.match(allText(sock.sent), /VITÓRIA PENDENTE RECUPERADA/);
  assert.equal(sock.sent.length, 1, 'só a mensagem de recuperação: nenhum desafio PvP enviado');
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM battles').get().n, battlesBefore, 'PvP não pode ter sido criado');
  const coinsAfter = db.prepare('SELECT pokecoins FROM trainers WHERE id = ?').get(ownerId).pokecoins;
  assert.ok(coinsAfter > coinsBefore);

  const sock2 = makeMockSock();
  await cmdBattle(sock2, makeMsg(groupId), ownerId, groupId, [], '!');
  assert.doesNotMatch(allText(sock2.sent), /VITÓRIA PENDENTE RECUPERADA/);
  assert.equal(db.prepare('SELECT pokecoins FROM trainers WHERE id = ?').get(ownerId).pokecoins, coinsAfter);
});

test('bloqueio central: !pk equipar (e aliases) é barrado durante batalha de Ginásio/Liga ativa', async () => {
  const ownerId = freshOwnerId();
  const groupId = 'group-guard-8';
  insertTrainer(ownerId);
  insertPartyPokemon(ownerId, { level: 50, hp: 150, slot: 0 });
  const boxedId = db.prepare(`
    INSERT INTO pokemon (owner_id, species_id, species_name, nature, ability, level, stat_hp, stat_atk, stat_def, stat_spa, stat_spd, stat_spe, current_hp, moves, in_party, party_slot, in_box)
    VALUES (?, 1, 'bulbasaur', 'hardy', 'overgrow', 10, 30, 10, 10, 10, 10, 10, 30, '[]', 0, NULL, 1)
  `).run(ownerId).lastInsertRowid;

  await startNpcTeamBattle(ownerId, groupId, { mode: 'gym', npcTeam: [makeNpcMon({})], npcLabel: 'Teste' });

  const blocked = [
    ['pk', ['equipar', String(boxedId)]],
    ['pkequipar', [String(boxedId)]],
    ['pk', ['pkcurar']],
    ['pokemon', ['guardar', '1']],
    ['pk', ['lider', '1']],
    ['pk', ['vender', '1']],
    ['pk', ['evoluir', '1']],
    ['pknpc', []],
    ['pk', ['raid']]
  ];
  for (const [command, args] of blocked) {
    const { cmd } = normalizePokemonCommand(command, args);
    const sock = makeMockSock();
    const stopped = await guardNpcBattleCommand(sock, makeMsg(groupId), cmd, ownerId, groupId);
    assert.equal(stopped, true, `${command} ${args.join(' ')} (-> ${cmd}) deveria ser bloqueado`);
    assert.match(allText(sock.sent), /batalha de Ginásio\/Liga ativa/);
  }

  const inBox = db.prepare('SELECT in_party, in_box FROM pokemon WHERE id = ?').get(boxedId);
  assert.equal(inBox.in_box, 1);

  // Liberados: operam/reabrem a tela de batalha ou são consultas.
  for (const [command, args] of [['pk', ['atacar', '1']], ['pk', ['trocar', '2']], ['pk', ['fugir']], ['pk', ['ginasio']], ['pk', ['batalhar']], ['pk', ['time']], ['pk', ['box']]]) {
    const { cmd } = normalizePokemonCommand(command, args);
    const sock = makeMockSock();
    assert.equal(await guardNpcBattleCommand(sock, makeMsg(groupId), cmd, ownerId, groupId), false, `${cmd} deve passar`);
  }
});

for (const terminal of ['fled', 'expired']) {
  test(`sessão ${terminal} com snapshot não aplicado: comando mutador é bloqueado até a liquidação; consultas seguem livres`, async () => {
    const ownerId = freshOwnerId();
    const groupId = `group-guard-settle-${terminal}`;
    insertTrainer(ownerId);
    const pokemonId = insertPartyPokemon(ownerId, { level: 50, hp: 150, slot: 0 });

    const start = await startNpcTeamBattle(ownerId, groupId, { mode: 'gym', npcTeam: [makeNpcMon({})], npcLabel: 'Teste' });
    const sessionId = start.session.id;
    const row = () => db.prepare('SELECT status, snapshot_applied FROM npc_battles WHERE id = ?').get(sessionId);
    const hp = () => db.prepare('SELECT current_hp FROM pokemon WHERE id = ?').get(pokemonId).current_hp;

    // Estado do snapshot diferente do vivo: se a liquidação tardia rodasse DEPOIS
    // de uma cura, sobrescreveria o HP curado.
    const snap = JSON.parse(db.prepare('SELECT player_snapshot FROM npc_battles WHERE id = ?').get(sessionId).player_snapshot);
    snap[0].current_hp = 5;
    db.prepare('UPDATE npc_battles SET player_snapshot = ? WHERE id = ?').run(JSON.stringify(snap), sessionId);

    db.exec(`CREATE TRIGGER fail_settle BEFORE UPDATE ON pokemon WHEN NEW.id = ${pokemonId} BEGIN SELECT RAISE(ABORT, 'falha forçada'); END`);
    if (terminal === 'fled') {
      assert.throws(() => fleeNpcTeamBattle(ownerId, groupId), /falha forçada/);
    } else {
      db.prepare('UPDATE npc_battles SET expires_at = 1 WHERE id = ?').run(sessionId);
      assert.equal(getActiveNpcTeamBattle(ownerId, groupId), null); // expira; apply falha e é engolido
    }
    assert.deepEqual(row(), { status: terminal, snapshot_applied: 0 });

    // Mutador central: bloqueado, avisa, nada muda.
    const sock = makeMockSock();
    assert.equal(await guardNpcBattleCommand(sock, makeMsg(groupId), 'curar', ownerId, groupId), true);
    assert.match(allText(sock.sent), /Não consegui finalizar sua batalha anterior/);
    assert.equal(hp(), 150);
    assert.deepEqual(row(), { status: terminal, snapshot_applied: 0 });

    // Consultas visuais continuam livres, mesmo com sessão pendente.
    const sockQuery = makeMockSock();
    assert.equal(await guardNpcBattleCommand(sockQuery, makeMsg(groupId), 'time', ownerId, groupId), false);
    assert.equal(sockQuery.sent.length, 0);

    // Retry sem falha: liquida o snapshot e só então a mutação segue (sem sessão ativa).
    db.exec('DROP TRIGGER fail_settle');
    const sockRetry = makeMockSock();
    assert.equal(await guardNpcBattleCommand(sockRetry, makeMsg(groupId), 'curar', ownerId, groupId), false);
    assert.equal(sockRetry.sent.length, 0);
    assert.deepEqual(row(), { status: terminal, snapshot_applied: 1 });
    assert.equal(hp(), 5, 'snapshot final aplicado ANTES da mutação');
  });
}

test('!ginasio com 6 Pokémon mostra a prévia da equipe (3 primeiros vivos) e avisa dos que ficaram de fora', async () => {
  const ownerId = freshOwnerId();
  const groupId = 'group-guard-preview';
  insertTrainer(ownerId);
  const names = ['pikachu', 'bulbasaur', 'charmander', 'squirtle', 'eevee', 'snorlax'];
  names.forEach((name, slot) => insertPartyPokemon(ownerId, { speciesName: name, speciesId: slot + 1, level: 50, hp: 150, slot }));

  const gym = db.prepare('SELECT * FROM gyms WHERE difficulty = 1').get();
  const sock = makeMockSock();
  await cmdGym(sock, makeMsg(groupId), ownerId, groupId, [String(gym.id)], '!');

  const text = allText(sock.sent);
  assert.match(text, /Sua equipe \(3\)/);
  assert.match(text, /1\. Pikachu/);
  assert.match(text, /3\. Charmander/);
  assert.doesNotMatch(text, /Squirtle \(Nv/);
  assert.match(text, /no máximo \*3\* Pokémon/);
  assert.match(text, /\*3\* ficaram de fora/);

  const session = getActiveNpcTeamBattle(ownerId, groupId);
  assert.equal(session.playerSnapshot.length, 3);
});

test('!ginasio com time menor que o limite não mostra aviso de Pokémon de fora', async () => {
  const ownerId = freshOwnerId();
  const groupId = 'group-guard-preview-small';
  insertTrainer(ownerId);
  insertPartyPokemon(ownerId, { level: 50, hp: 150, slot: 0 });
  insertPartyPokemon(ownerId, { speciesName: 'bulbasaur', speciesId: 1, level: 50, hp: 150, slot: 1 });

  const gym = db.prepare('SELECT * FROM gyms WHERE difficulty = 1').get();
  const sock = makeMockSock();
  await cmdGym(sock, makeMsg(groupId), ownerId, groupId, [String(gym.id)], '!');
  const text = allText(sock.sent);
  assert.match(text, /Sua equipe \(2\)/);
  assert.doesNotMatch(text, /ficaram de fora/);
});

test('prévia com desmaiados: o limite exibido é o da etapa e desmaiados não contam como "de fora" pelo limite', async () => {
  const gym = db.prepare('SELECT * FROM gyms WHERE difficulty = 1').get();
  const makeParty = (ownerId, count, faintedSlots) => {
    for (let slot = 0; slot < count; slot++) {
      const id = insertPartyPokemon(ownerId, { speciesName: `mon${slot}`, speciesId: slot + 1, level: 50, hp: 150, slot });
      if (faintedSlots.includes(slot)) db.prepare('UPDATE pokemon SET current_hp = 0 WHERE id = ?').run(id);
    }
  };

  // Limite 3, só 2 vivos (4 no time): equipe de 2, sem texto de corte por limite, 2 desmaiados.
  const ownerA = freshOwnerId();
  insertTrainer(ownerA);
  makeParty(ownerA, 4, [0, 1]);
  const sockA = makeMockSock();
  await cmdGym(sockA, makeMsg('group-guard-faint-a'), ownerA, 'group-guard-faint-a', [String(gym.id)], '!');
  const textA = allText(sockA.sent);
  assert.match(textA, /Sua equipe \(2\)/);
  assert.doesNotMatch(textA, /no máximo/);
  assert.doesNotMatch(textA, /ficaram de fora/);
  assert.match(textA, /\*2\* Pokémon desmaiado\(s\)/);

  // Limite 3, 4 vivos + 1 desmaiado (5 no time): máximo 3, 1 vivo cortado, 1 desmaiado.
  const ownerB = freshOwnerId();
  insertTrainer(ownerB);
  makeParty(ownerB, 5, [0]);
  const sockB = makeMockSock();
  await cmdGym(sockB, makeMsg('group-guard-faint-b'), ownerB, 'group-guard-faint-b', [String(gym.id)], '!');
  const textB = allText(sockB.sent);
  assert.match(textB, /Sua equipe \(3\)/);
  assert.match(textB, /no máximo \*3\* Pokémon/);
  assert.match(textB, /\*1\* ficaram de fora/);
  assert.match(textB, /\*1\* Pokémon desmaiado\(s\)/);
});

// ─── isOwner propagado por handlePokemonCommand -> cmdGym -> start* ───────────
// (o timer de initPokemon agora é unref(), então handlePokemonCommand pode ser testado.)
const GYM_COMMAND_FORMS = [
  ['ginasio', ['8']],
  ['gym', ['8']],
  ['pkginasio', ['8']],
  ['pk', ['ginasio', '8']],
  ['pokemon', ['gym', '8']]
];

for (const [command, args] of GYM_COMMAND_FORMS) {
  test(`isOwner: "!${command} ${args.join(' ')}" — dono nível 1 entra no ginásio 8; membro comum é bloqueado`, async () => {
    const gym8 = db.prepare('SELECT * FROM gyms WHERE difficulty = 8').get();

    const ownerId = freshOwnerId();
    insertTrainer(ownerId);
    insertPartyPokemon(ownerId, { level: 5, hp: 100, slot: 0 });
    const ownerGroup = `group-owner-${command}-${args.length}`;
    const ownerSock = makeMockSock();
    await handlePokemonCommand(ownerSock, makeMsg(ownerGroup), command, [...args], ownerId, ownerGroup, '!', true, false);
    const ownerSession = getActiveNpcTeamBattle(ownerId, ownerGroup);
    assert.ok(ownerSession, 'dono deve ter sessão ativa');
    assert.equal(ownerSession.context_id, String(gym8.id));

    const memberId = freshOwnerId();
    insertTrainer(memberId);
    insertPartyPokemon(memberId, { level: 5, hp: 100, slot: 0 });
    const memberGroup = `group-member-${command}-${args.length}`;
    const memberSock = makeMockSock();
    await handlePokemonCommand(memberSock, makeMsg(memberGroup), command, [...args], memberId, memberGroup, '!', false, false);
    assert.equal(getActiveNpcTeamBattle(memberId, memberGroup), null, 'membro comum nunca recebe bypass');
    assert.match(allText(memberSock.sent), /em ordem|GINÁSIO BLOQUEADO/);
  });
}

test('menu de ginásios: membro comum só tem botão do próximo; dono vê todos; texto traz requisitos', async () => {
  const rowsOf = sock => sock.sent.flatMap(s => {
    const buttons = s.payload?.interactiveMessage?.nativeFlowMessage?.buttons || [];
    return buttons.flatMap(b => {
      try { return (JSON.parse(b.buttonParamsJson).sections || []).flatMap(sec => sec.rows || []); } catch { return []; }
    });
  });

  const memberId = freshOwnerId();
  insertTrainer(memberId);
  db.prepare('UPDATE trainers SET gym_progress = 2, level = 10 WHERE id = ?').run(memberId);
  insertPartyPokemon(memberId, { level: 50, hp: 100, slot: 0 });
  const memberSock = makeMockSock();
  await handlePokemonCommand(memberSock, makeMsg('group-menu-m'), 'ginasio', [], memberId, 'group-menu-m', '!', false, false);
  const memberRows = rowsOf(memberSock);
  assert.equal(memberRows.length, 1);
  assert.match(memberRows[0].id, /pk ginasio \d+$/);
  const gym3 = db.prepare('SELECT * FROM gyms WHERE difficulty = 3').get();
  assert.match(memberRows[0].id, new RegExp(`ginasio ${gym3.id}$`));
  const memberText = allText(memberSock.sent);
  assert.match(memberText, /Treinador Nv\. \*10\*/);
  assert.match(memberText, /próximo/);
  assert.match(memberText, /bloqueado/);
  assert.match(memberText, /concluído/);

  const ownerId = freshOwnerId();
  insertTrainer(ownerId);
  const ownerSock = makeMockSock();
  insertPartyPokemon(ownerId, { level: 5, hp: 100, slot: 0 });
  await handlePokemonCommand(ownerSock, makeMsg('group-menu-o'), 'ginasio', [], ownerId, 'group-menu-o', '!', true, false);
  assert.equal(rowsOf(ownerSock).length, 8);
});

test('botão DESAFIAR ELITE FOUR: membro só com 8 insígnias; dono sempre; clique antigo/manual segue validado no backend', async () => {
  const buttonLabels = sock => sock.sent.flatMap(s => {
    const buttons = s.payload?.interactiveMessage?.nativeFlowMessage?.buttons || [];
    return buttons.map(b => { try { return JSON.parse(b.buttonParamsJson).display_text; } catch { return undefined; } }).filter(Boolean);
  });
  const hasEliteButton = sock => buttonLabels(sock).some(label => /ELITE FOUR/.test(label));
  const setup = (badgeCount) => {
    const id = freshOwnerId();
    insertTrainer(id);
    db.prepare('UPDATE trainers SET badges = ?, gym_progress = ?, level = 50 WHERE id = ?')
      .run(JSON.stringify(new Array(badgeCount).fill('x').map((v, i) => `badge-${i}`)), badgeCount, id);
    insertPartyPokemon(id, { level: 90, hp: 300, slot: 0 });
    return id;
  };

  // Membro com 7 insígnias: sem botão.
  const m7 = setup(7);
  const sock7 = makeMockSock();
  await handlePokemonCommand(sock7, makeMsg('g-elite-7'), 'ginasio', [], m7, 'g-elite-7', '!', false, false);
  assert.equal(hasEliteButton(sock7), false);

  // Membro com 8 insígnias: botão aparece.
  const m8 = setup(8);
  const sock8 = makeMockSock();
  await handlePokemonCommand(sock8, makeMsg('g-elite-8'), 'ginasio', [], m8, 'g-elite-8', '!', false, false);
  assert.equal(hasEliteButton(sock8), true);

  // Dono sem insígnia nenhuma: botão sempre disponível (atalho de teste).
  const owner = setup(0);
  const sockO = makeMockSock();
  await handlePokemonCommand(sockO, makeMsg('g-elite-o'), 'ginasio', [], owner, 'g-elite-o', '!', true, false);
  assert.equal(hasEliteButton(sockO), true);

  // Clique antigo/manual de membro com 7 insígnias (outro usuário: o rate limit é por usuário): backend recusa e nada é criado.
  const stale = setup(7);
  const sockStale = makeMockSock();
  await handlePokemonCommand(sockStale, makeMsg('g-elite-s'), 'pk', ['ginasio', 'elite'], stale, 'g-elite-s', '!', false, false);
  assert.match(allText(sockStale.sent), /8 insígnias/);
  assert.equal(getActiveNpcTeamBattle(stale, 'g-elite-s'), null);
});

test('tela da Elite Four informa o teto de nível 90; líder abaixo de 70 mostra nível atual e mínimo', async () => {
  const makeMember = (level, badges = 8) => {
    const id = freshOwnerId();
    insertTrainer(id);
    db.prepare('UPDATE trainers SET badges = ?, gym_progress = 8, level = 50 WHERE id = ?')
      .run(JSON.stringify(new Array(badges).fill('x').map((v, i) => `badge-${i}`)), id);
    insertPartyPokemon(id, { level, hp: 300, slot: 0 });
    return id;
  };

  const strong = makeMember(100);
  const sockStrong = makeMockSock();
  await handlePokemonCommand(sockStrong, makeMsg('g-cap-ui'), 'pk', ['ginasio', 'elite'], strong, 'g-cap-ui', '!', false, false);
  const textStrong = allText(sockStrong.sent);
  assert.match(textStrong, /Nv\. 100 → 90/);
  assert.match(textStrong, /acima do nível \*90\* são ajustados para o nível \*90\*/);

  const weak = makeMember(69);
  const sockWeak = makeMockSock();
  await handlePokemonCommand(sockWeak, makeMsg('g-cap-ui-w'), 'pk', ['ginasio', 'elite'], weak, 'g-cap-ui-w', '!', false, false);
  assert.match(allText(sockWeak.sent), /Nv\. \*69\* \(mínimo \*70\*\)/);
  assert.equal(getActiveNpcTeamBattle(weak, 'g-cap-ui-w'), null);
});

test('bloqueio central não atua sem batalha de Ginásio/Liga ativa', async () => {
  const ownerId = freshOwnerId();
  insertTrainer(ownerId);
  const sock = makeMockSock();
  assert.equal(await guardNpcBattleCommand(sock, makeMsg('group-guard-9'), 'equipar', ownerId, 'group-guard-9'), false);
  assert.equal(sock.sent.length, 0);
});

test.after(() => {
  try { rmSync(sandbox, { recursive: true, force: true }); } catch { /* best-effort no Windows */ }
});
