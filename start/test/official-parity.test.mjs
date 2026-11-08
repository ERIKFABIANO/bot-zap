import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

// Funcionalidades portadas do bot oficial em 2026-11-08 (Transmissão GameVerse,
// Perfumes, retomada do relógio dos PokéPets, pausa de streak/degradação,
// reindicação após cancelamento, ia.js). Tudo offline: sockets e R2 são falsos.
const sandbox = mkdtempSync(join(tmpdir(), 'gameverse-parity-test-'));
process.env.POKEMON_DB_PATH = join(sandbox, 'pokemon.db');

const SRC = new URL('../dados/src/', import.meta.url);
const source = path => readFileSync(new URL(path, SRC), 'utf8');

const transmission = await import('../dados/src/funcs/utils/gameverseTransmission.js');
const { handleGameverseTransmissionCommand, GAMEVERSE_TRANSMISSION_COMMANDS } = await import('../dados/src/domains/broadcast/gameverseTransmissionHandler.js');
const { handlePerfumeDomainCommand } = await import('../dados/src/domains/utility/perfumeHandler.js');
const { ensureR2Asset } = await import('../scripts/sync-r2-assets.js');

const noWait = async () => {};
const quiet = { log() {}, warn() {}, error() {} };

function fakeSock({ groups = {}, metadata = {}, failSendTo = new Set() } = {}) {
  const sent = [], relayed = [];
  let seq = 0;
  return {
    sent, relayed,
    ev: { on() {}, off() {} },
    async groupFetchAllParticipating() { return groups; },
    async groupMetadata(id) { if (!metadata[id]) throw new Error('sem metadata'); return metadata[id]; },
    async sendMessage(chatId, message) {
      if (failSendTo.has(chatId)) throw new Error('falha de envio');
      sent.push({ chatId, message });
      return { key: { id: `m${++seq}`, remoteJid: chatId, fromMe: true } };
    },
    async relayMessage(chatId, content) { relayed.push({ chatId, content }); }
  };
}

const group = (id, members) => ({ id, subject: id, participants: members.map(m => ({ id: m })) });

// ── Transmissão GameVerse: handler de comando ─────────────────────────────

test('Transmissão: reconhece só !tm e !testemsgg', async () => {
  assert.deepEqual([...GAMEVERSE_TRANSMISSION_COMMANDS].sort(), ['testemsgg', 'tm']);
  assert.equal(await handleGameverseTransmissionCommand('tm2', {}), false);
  assert.equal(await handleGameverseTransmissionCommand('transmissao', {}), false);
});

test('Transmissão: !tm exige dono e conteúdo, com as respostas do oficial', async () => {
  const replies = [];
  const base = { prefix: '!', reply: async t => replies.push(t) };
  let started = 0;
  const deps = { startBroadcast: () => { started++; } };
  assert.equal(await handleGameverseTransmissionCommand('TM', { ...base, isOwner: false, q: 'oi' }, deps), true);
  assert.equal(replies.pop(), 'Este comando é apenas para o meu dono 💔');
  await handleGameverseTransmissionCommand('tm', { ...base, isOwner: true, q: '' }, deps);
  assert.equal(replies.pop(), 'Digite uma mensagem ou marque uma imagem/vídeo! Exemplo: !tm Olá a todos!');
  assert.equal(started, 0);
});

test('Transmissão: !tm texto monta cabeçalho GameVerse e responde início/conclusão', async () => {
  const replies = [];
  let call;
  await handleGameverseTransmissionCommand('tm', { prefix: '!', isOwner: true, q: 'Novidades!', reply: async t => replies.push(t), nazu: 'SOCK' },
    { startBroadcast: (sock, message, options) => { call = { sock, message, options }; } });
  assert.equal(call.sock, 'SOCK');
  assert.equal(call.message.text, `${transmission.GAMEVERSE_TRANSMISSION_HEADER}Novidades!`);
  assert.match(call.message.text, /TRANSMISSÃO GAMEVERSE/);
  assert.equal(replies.pop(), '📡 *Transmissão GameVerse iniciada!* Aviso aqui quando terminar.');
  await call.options.onComplete({ total: 3, sent: 2, failed: 1, mentions: 40, stickerSent: 120, stickerFailed: 0 });
  assert.equal(replies.pop(), '✅ *TRANSMISSÃO GAMEVERSE CONCLUÍDA!*\n\n👥 Grupos alcançados: *2/3*\n❌ Falhas no aviso: *1*\n📣 Membros marcados: *40*\n🎨 Figurinhas enviadas: *120*\n❌ Falhas nas figurinhas: *0*');
  await call.options.onComplete({ total: 0 });
  assert.equal(replies.pop(), '❌ Nenhum grupo disponível para a transmissão GameVerse.');
  const err = console.error; console.error = () => {};
  try { await call.options.onError(new Error('caiu')); } finally { console.error = err; }
  assert.equal(replies.pop(), '❌ Não foi possível concluir a transmissão GameVerse: caiu');
});

test('Transmissão: !tm com imagem usa a legenda original quando não há texto', async () => {
  let call;
  const info = { message: { imageMessage: { caption: 'legenda' } } };
  await handleGameverseTransmissionCommand('tm', { prefix: '!', isOwner: true, q: '', isImage: true, info, reply: async () => {},
    getFileBuffer: async (media, type) => { assert.equal(type, 'image'); return Buffer.from('img'); } },
  { startBroadcast: (sock, message) => { call = message; } });
  assert.equal(call.image.toString(), 'img');
  assert.equal(call.caption, `${transmission.GAMEVERSE_TRANSMISSION_HEADER}legenda`);
});

test('Transmissão: !testemsgg delega ao teste do módulo com os dados do chat', async () => {
  let args;
  await handleGameverseTransmissionCommand('testemsgg', { nazu: 'S', from: 'g@g.us', q: 'oi', isOwner: true, prefix: '#', reply: 'R' },
    { handleTest: a => { args = a; } });
  assert.deepEqual(args, { sock: 'S', chatId: 'g@g.us', text: 'oi', isOwner: true, reply: 'R', prefix: '#' });
});

// ── Transmissão GameVerse: módulo ─────────────────────────────────────────

test('Transmissão: envia a todos os grupos, marca membros e associa 60 figurinhas', async () => {
  const sock = fakeSock({ groups: {
    'a@g.us': group('a@g.us', ['1@s.whatsapp.net', '2@s.whatsapp.net']),
    'b@g.us': group('b@g.us', ['3@s.whatsapp.net']),
    'contato@s.whatsapp.net': group('contato@s.whatsapp.net', ['9@s.whatsapp.net'])
  } });
  const result = await transmission.broadcastGameverse(sock, { text: 'aviso' }, { prepareSticker: async () => ({ url: 'x' }), wait: noWait, logger: quiet });
  assert.deepEqual(result, { total: 2, sent: 2, failed: 0, mentions: 3, stickerSent: 120, stickerFailed: 0 });
  assert.deepEqual(sock.sent.map(s => s.chatId), ['a@g.us', 'b@g.us']);
  assert.match(sock.sent[0].message.text, /^aviso\n\n> ID: \d{3}$/);
  assert.deepEqual(sock.sent[0].message.mentions, ['1@s.whatsapp.net', '2@s.whatsapp.net']);
  assert.equal(sock.relayed.length, 2 * transmission.GAMEVERSE_STICKER_COUNT);
  assert.equal(sock.relayed[0].content.messageContextInfo.messageAssociation.parentMessageKey.id, 'm1');
});

test('Transmissão: falha em um grupo não interrompe os demais', async () => {
  const sock = fakeSock({ groups: { 'a@g.us': group('a@g.us', ['1@s.whatsapp.net']), 'b@g.us': group('b@g.us', ['2@s.whatsapp.net']) }, failSendTo: new Set(['a@g.us']) });
  const result = await transmission.broadcastGameverse(sock, { text: 'x' }, { prepareSticker: async () => ({}), wait: noWait, logger: quiet });
  assert.equal(result.sent, 1); assert.equal(result.failed, 1);
  assert.deepEqual(sock.sent.map(s => s.chatId), ['b@g.us']);
});

test('Transmissão: sem figurinha (R2 indisponível) não publica nenhum aviso', async () => {
  const sock = fakeSock({ groups: { 'a@g.us': group('a@g.us', ['1@s.whatsapp.net']) } });
  await assert.rejects(transmission.broadcastGameverse(sock, { text: 'x' }, { prepareSticker: async () => { throw new Error('R2 fora'); }, wait: noWait, logger: quiet }), /R2 fora/);
  assert.equal(sock.sent.length, 0);
});

test('Transmissão: não roda duas transmissões ao mesmo tempo no mesmo socket', async () => {
  const sock = fakeSock({ groups: { 'a@g.us': group('a@g.us', ['1@s.whatsapp.net']) } });
  let release;
  const gate = new Promise(r => { release = r; });
  const first = transmission.broadcastGameverse(sock, { text: 'x' }, { prepareSticker: async () => { await gate; return {}; }, wait: noWait, logger: quiet });
  assert.throws(() => transmission.startGameverseBroadcast(sock, { text: 'y' }), /Já existe uma transmissão GameVerse/);
  release(); await first;
});

test('Transmissão: grupo sem lista de membros busca metadata e não publica sem marcar', async () => {
  const sock = fakeSock({ groups: { 'a@g.us': { id: 'a@g.us' }, 'b@g.us': { id: 'b@g.us' } }, metadata: { 'a@g.us': { participants: [{ id: '5@s.whatsapp.net' }] } } });
  const result = await transmission.broadcastGameverse(sock, { text: 'x' }, { prepareSticker: async () => ({}), wait: noWait, logger: quiet });
  assert.equal(result.sent, 1); assert.equal(result.failed, 1);
  assert.deepEqual(sock.sent[0].message.mentions, ['5@s.whatsapp.net']);
});

test('Transmissão: !testemsgg só para dono, exige texto e publica no chat atual', async () => {
  const replies = [];
  const reply = async t => replies.push(t);
  const sock = fakeSock({ metadata: { 'g@g.us': { participants: [{ id: '1@s.whatsapp.net' }] } } });
  const opts = { prepareSticker: async () => ({}), wait: noWait, logger: quiet };
  await transmission.handleGameverseTest({ sock, chatId: 'g@g.us', text: 'oi', isOwner: false, reply }, opts);
  assert.equal(replies.pop(), 'Este comando é apenas para o meu dono 💔');
  await transmission.handleGameverseTest({ sock, chatId: 'g@g.us', text: ' ', isOwner: true, reply, prefix: '!' }, opts);
  assert.equal(replies.pop(), 'Digite o texto do teste! Exemplo: !testemsgg Olá, GameVerse!');
  await transmission.handleGameverseTest({ sock, chatId: 'g@g.us', text: 'oi', isOwner: true, reply }, opts);
  assert.equal(replies.pop(), `✅ *Teste GameVerse concluído!*\n\n👥 Membros marcados: *1*\n🎨 Figurinhas enviadas: *${transmission.GAMEVERSE_STICKER_COUNT}*\n❌ Falhas nas figurinhas: *0*`);
  assert.equal(sock.sent[0].message.text, `${transmission.GAMEVERSE_TRANSMISSION_HEADER}oi`);
});

// ── R2: restauração sob demanda de um único asset ─────────────────────────

function fakeR2(objects) {
  const calls = [];
  return { calls, makeR2: () => ({ bucket: 'b', client: { async send(command) {
    const key = command.input.Key; calls.push(`${command.constructor.name}:${key}`);
    if (!(key in objects)) { const e = new Error('NotFound'); e.name = 'NotFound'; e.$metadata = { httpStatusCode: 404 }; throw e; }
    if (command.constructor.name === 'HeadObjectCommand') return { ContentLength: objects[key].length };
    const { Readable } = await import('node:stream');
    return { Body: Readable.from([Buffer.from(objects[key])]) };
  } } }) };
}

test('R2: arquivo já presente não consulta o bucket', async () => {
  const root = mkdtempSync(join(tmpdir(), 'gv-r2-'));
  mkdirSync(join(root, 'start'), { recursive: true }); writeFileSync(join(root, 'start/a.bin'), 'ok');
  const r2 = fakeR2({});
  await ensureR2Asset('start/a.bin', { repositoryRoot: root, makeR2: r2.makeR2 });
  assert.deepEqual(r2.calls, []);
});

test('R2: ausente é baixado de legacy-media/ e, se não houver, de legacy-data/', async () => {
  const root = mkdtempSync(join(tmpdir(), 'gv-r2-'));
  const r2 = fakeR2({ 'legacy-data/start/x/catalog.gz': 'dados' });
  const file = await ensureR2Asset('start/x/catalog.gz', { repositoryRoot: root, makeR2: r2.makeR2 });
  assert.equal(readFileSync(file, 'utf8'), 'dados');
  assert.deepEqual(r2.calls.slice(0, 2), ['HeadObjectCommand:legacy-media/start/x/catalog.gz', 'HeadObjectCommand:legacy-data/start/x/catalog.gz']);
});

test('R2: sem credenciais, objeto inexistente ou caminho fora da raiz falham com erro claro', async () => {
  const root = mkdtempSync(join(tmpdir(), 'gv-r2-'));
  await assert.rejects(ensureR2Asset('start/y.bin', { repositoryRoot: root, makeR2: () => null }), /R2 não configurado/);
  await assert.rejects(ensureR2Asset('start/y.bin', { repositoryRoot: root, makeR2: fakeR2({}).makeR2 }), /não encontrado no R2/);
  await assert.rejects(ensureR2Asset('../fora.bin', { repositoryRoot: root, makeR2: fakeR2({}).makeR2 }), /Caminho R2 invalido/);
});

// ── Perfumes: roteamento ──────────────────────────────────────────────────

test('Perfume: !perfume roteia para funcs/perfume com o contexto do chat', async () => {
  let got;
  const ctx = { nazu: 'S', from: 'c', info: 'I', q: 'Sauvage', prefix: '!', reply: 'R' };
  assert.equal(await handlePerfumeDomainCommand('perfume', ctx, { handlePerfumeCommand: a => { got = a; } }), true);
  assert.deepEqual(got, ctx);
  assert.equal(await handlePerfumeDomainCommand('perfumes', ctx, { handlePerfumeCommand: () => assert.fail() }), false);
});

// ── PokéPets: período offline não conta ───────────────────────────────────

test('PokéPets: retomada move só o relógio, preserva status e é estável no mesmo instante', async () => {
  const { getDB, pausePetTimersAfterOfflinePeriod } = await import('../dados/src/funcs/pokemon/core/database.js');
  const db = getDB();
  db.prepare("INSERT INTO trainers (id, name) VALUES ('pet@test', 'Pet')").run();
  const pokemonId = db.prepare(`INSERT INTO pokemon (owner_id, species_id, species_name, level, nature, ability, stat_hp, current_hp, moves)
    VALUES ('pet@test', 25, 'pikachu', 10, 'hardy', 'static', 30, 30, '[]')`).run().lastInsertRowid;
  db.prepare('INSERT INTO pokemon_pets (trainer_id, pokemon_id, health, hunger, last_tick) VALUES (?, ?, 61, 42, ?)').run('pet@test', pokemonId, 1000);
  const log = console.log; console.log = () => {};
  try {
    assert.ok(pausePetTimersAfterOfflinePeriod(5_000_000) >= 1);
    assert.equal(pausePetTimersAfterOfflinePeriod(5_000_000), 0);
  } finally { console.log = log; }
  const pet = db.prepare("SELECT health, hunger, last_tick FROM pokemon_pets WHERE trainer_id = 'pet@test'").get();
  assert.deepEqual(pet, { health: 61, hunger: 42, last_tick: 5_000_000 });
});

// ── Indicações: reindicação depois de cancelada ───────────────────────────

test('Indicações: cancelada não bloqueia novo código; pendente continua bloqueando', async () => {
  const { ReferralManager } = await import('../dados/src/utils/referralManager.js');
  const dir = mkdtempSync(join(tmpdir(), 'gv-ref-'));
  let now = 10_000_000;
  const m = new ReferralManager({ directory: dir, now: () => now });
  const gid = '123@g.us', A = '5511000000001@s.whatsapp.net', B = '5511000000002@s.whatsapp.net', C = '5511000000003@s.whatsapp.net';
  const sock = { async groupMetadata() { return { participants: [A, B, C].map(id => ({ id })) }; } };
  m.syncGroup(gid, true, new Set([m.person(A), m.person(B)]));
  m.logMemberJoin(gid, C); // C é membro novo, elegível
  const codeA = m.getUserReferralCode(A), codeB = m.getUserReferralCode(B);
  assert.equal((await m.registerReferral(gid, C, codeA, sock)).success, true);
  assert.equal((await m.registerReferral(gid, C, codeB, sock)).reason, 'already_referred');
  m.handleParticipantLeave(gid, A); // indicação de C fica cancelada (referrer_left)
  now += 1000;
  const again = await m.registerReferral(gid, C, codeB, sock);
  assert.equal(again.success, true, JSON.stringify(again));
  m.close();
});

// ── Fiação estática: dispatcher, connect, menus, ia.js ────────────────────

test('dispatcher: !tm saiu do monólito e os domínios novos estão ligados', () => {
  const dispatcher = source('legacyDispatcher.js');
  assert.doesNotMatch(dispatcher, /case 'tm':/);
  assert.doesNotMatch(dispatcher, /TRANSMISSÃO DA BOT/);
  assert.match(dispatcher, /await handleGameverseTransmissionCommand\(command, \{[^}]*isOwner[^}]*getFileBuffer/);
  assert.match(dispatcher, /await handlePerfumeDomainCommand\(command,/);
  assert.match(dispatcher, /case 'tm2':/, 'transmissão privada continua no lugar');
});

test('dispatcher: pausas do oficial (degradação de pets e reset de streak) estão ativas', () => {
  const dispatcher = source('legacyDispatcher.js');
  assert.match(dispatcher, /function applyPetDegradation\(pets\) \{\s*\/\/ PAUSADO[\s\S]{0,300}?return \{ changed: false \};\s*if \(!Array/);
  assert.match(dispatcher, /const STREAK_RESET_PAUSED = true;/);
  assert.match(dispatcher, /if \(STREAK_RESET_PAUSED \|\| \(timeSinceLastClaim/);
});

test('connect.js: cache da transmissão inicia ao abrir e para ao fechar', () => {
  const connect = source('connect.js');
  const open = connect.indexOf('startGameverseBroadcastCache(GameverseSock);');
  const listener = connect.indexOf('attachMessagesListener();', open);
  assert.ok(open > 0 && listener > open);
  assert.match(connect, /if \(connection === 'close'\) \{\s*stopGameverseBroadcastCache\(GameverseSock\);/);
});

test('menus: Transmissão GameVerse no menu do dono e !perfume em Downloads/Ferramentas', async () => {
  const dono = await (await import('../dados/src/menus/menudono.js')).default('!');
  assert.match(dono, /Transmissão GameVerse em Grupos:/);
  assert.match(dono, /!tm <texto ou mídia>/);
  assert.match(dono, /!testemsgg <texto>/);
  for (const menu of ['menudown.js', 'ferramentas.js']) {
    const text = await (await import(`../dados/src/menus/${menu}`)).default('!');
    assert.match(text, /!perfume <nome e marca>/, menu);
  }
});

test('ia.js: segue o oficial sem chave OpenCode no código', () => {
  const ia = source('funcs/private/ia.js');
  assert.match(ia, /const OPENCODE_API_KEY = process\.env\.OPENCODE_API_KEY \|\| '';/);
  assert.match(ia, /const GROQ_MODEL = process\.env\.GROQ_MODEL \|\| 'openai\/gpt-oss-120b';/);
  assert.match(ia, /'x-opencode-session': crypto\.createHash\('sha256'\)/);
  for (const file of ['funcs/private/ia.js', 'funcs/private/astra.js', 'funcs/mlbb_draft.js']) {
    assert.doesNotMatch(source(file), /const OPENCODE_API_KEY = ['"`]/, file);
  }
});

test('binários R2 da Transmissão e do Perfume não são versionados', () => {
  const ignore = readFileSync(new URL('../../.gitignore', import.meta.url), 'utf8');
  for (const entry of ['start/dados/src/funcs/assets/gameverse/', 'start/dados/src/funcs/perfume/assets/', 'start/dados/src/funcs/perfume/data/catalog.json.gz']) {
    assert.ok(ignore.includes(entry), entry);
  }
  assert.ok(existsSync(new URL('../dados/src/funcs/perfume/data/custom.json', import.meta.url)));
});
