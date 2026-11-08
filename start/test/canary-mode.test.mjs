import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { parseCanaryChats, isCanaryAllowed, applyCanaryGuard } from '../dados/src/utils/canaryMode.js';

const quiet = { log() {}, warn() {} };
const T1 = '120363415078596727@g.us', T2 = '120363430268605172@g.us', OTHER = '120363000000000000@g.us';

test('canário: sem variável o modo fica desligado e tudo é permitido', () => {
  assert.equal(parseCanaryChats(''), null);
  assert.equal(parseCanaryChats(undefined), null);
  assert.equal(isCanaryAllowed(OTHER, null), true);
});

test('canário: lista aceita vírgula/espaço e libera o dono automaticamente', () => {
  const allowed = parseCanaryChats(`${T1}, ${T2}`, { ownerNumbers: ['55 16 99356-3248', '123456789@lid', undefined] });
  assert.ok(allowed.has(T1) && allowed.has(T2));
  assert.ok(allowed.has('5516993563248@s.whatsapp.net'));
  assert.ok(allowed.has('123456789@lid'));
  assert.equal(isCanaryAllowed('5516993563248:12@s.whatsapp.net', allowed), true, 'ignora sufixo de dispositivo');
  assert.equal(isCanaryAllowed(OTHER, allowed), false);
  assert.equal(isCanaryAllowed(undefined, allowed), false);
});

test('canário: envios para fora da lista são descartados sem rejeitar; para a lista passam', async () => {
  const calls = [];
  const sock = {
    async sendMessage(jid, msg) { calls.push(['send', jid]); return { key: { id: 'real', remoteJid: jid } }; },
    async relayMessage(jid) { calls.push(['relay', jid]); return 'real'; },
    async groupParticipantsUpdate(jid) { calls.push(['participants', jid]); },
    async readMessages(keys) { calls.push(['read', keys[0].remoteJid]); },
    async groupFetchAllParticipating() { return { [T1]: { id: T1 }, [OTHER]: { id: OTHER }, [T2]: { id: T2 } }; }
  };
  applyCanaryGuard(sock, parseCanaryChats(`${T1},${T2}`), { logger: quiet });
  assert.equal((await sock.sendMessage(T1, { text: 'ok' })).key.id, 'real');
  const blocked = await sock.sendMessage(OTHER, { text: 'não' });
  assert.equal(blocked.key.id, 'CANARY-BLOCKED');
  assert.equal(await sock.relayMessage(OTHER, {}), 'CANARY-BLOCKED');
  assert.equal(await sock.groupParticipantsUpdate(OTHER, [], 'remove'), undefined);
  await sock.readMessages([{ remoteJid: OTHER }]);
  await sock.readMessages([{ remoteJid: T2 }]);
  assert.deepEqual(calls, [['send', T1], ['read', T2]]);
  assert.deepEqual(Object.keys(await sock.groupFetchAllParticipating()).sort(), [T1, T2].sort());
});

test('canário: aplicar duas vezes não empilha e sem lista não altera o socket', () => {
  const sock = { async sendMessage() {} };
  const original = sock.sendMessage;
  applyCanaryGuard(sock, null, { logger: quiet });
  assert.equal(sock.sendMessage, original);
  const allowed = parseCanaryChats(T1);
  applyCanaryGuard(sock, allowed, { logger: quiet });
  const wrapped = sock.sendMessage;
  applyCanaryGuard(sock, allowed, { logger: quiet });
  assert.equal(sock.sendMessage, wrapped);
});

test('canário: connect.js aplica o guard logo após criar o socket e filtra mensagens recebidas', () => {
  const connect = readFileSync(new URL('../dados/src/connect.js', import.meta.url), 'utf8');
  const created = connect.indexOf('const GameverseSock = makeWASocket(');
  const guard = connect.indexOf('applyCanaryGuard(GameverseSock, canaryChats);');
  const firstUse = connect.indexOf('startGameverseBroadcastCache(GameverseSock);');
  assert.ok(created > 0 && guard > created && firstUse > guard);
  assert.match(connect, /if \(!isCanaryAllowed\(jid, canaryChats\)\) return false;/);
  assert.match(connect, /parseCanaryChats\(process\.env\.GAMEVERSE_CANARY_CHATS/);
});
