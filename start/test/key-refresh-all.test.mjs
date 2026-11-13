import assert from 'node:assert/strict';
import test from 'node:test';
import { handleKeyRefreshAllCommand, KEY_REFRESH_TEXT } from '../dados/src/domains/admin/keyRefreshHandler.js';

function harness({ groups, failOn = [] }) {
  const replies = [];
  const sent = [];
  const waits = [];
  const oldSock = { ws: { readyState: 1 }, sendMessage: async () => {} };
  const newSock = {
    ws: { readyState: 1 },
    groupFetchAllParticipating: async () => Object.fromEntries(groups.map(id => [id, {}])),
    sendMessage: async (jid, msg) => { if (failOn.includes(jid)) throw new Error('falhou'); sent.push([jid, msg.text]); }
  };
  let current = oldSock;
  let cleaned = 0;
  let job;
  const ctx = { isOwner: true, q: 'todos', from: 'dono@s.whatsapp.net', nazu: oldSock, reply: async t => replies.push(t),
    executarLimpezaChaves: () => { cleaned++; current = newSock; } };
  const deps = { wait: async ms => waits.push(ms), getSocket: () => current, intervalMs: 4000, onJob: j => { job = j; } };
  return { ctx, deps, replies, sent, waits, get cleaned() { return cleaned; }, get job() { return job; } };
}

test('limpa uma vez, avisa cada grupo com intervalo e reporta enviados/falhas ao dono', async () => {
  const h = harness({ groups: ['a@g.us', 'b@g.us', 'c@g.us'], failOn: ['b@g.us'] });
  assert.equal(await handleKeyRefreshAllCommand('limparchaves', h.ctx, h.deps), true);
  const result = await h.job;
  assert.equal(h.cleaned, 1);
  assert.deepEqual(result, { sent: 2, failed: 1, total: 3 });
  assert.deepEqual(h.sent.slice(0, 2), [['a@g.us', KEY_REFRESH_TEXT], ['c@g.us', KEY_REFRESH_TEXT]]);
  assert.equal(h.sent[2][0], 'dono@s.whatsapp.net');
  assert.match(h.sent[2][1], /2\/3/);
  assert.equal(h.waits.filter(ms => ms === 4000).length, 2, 'intervalo entre grupos, não depois do último');
});

test('sem "todos" segue para o comando legado; não dono é recusado sem limpar', async () => {
  const h = harness({ groups: [] });
  assert.equal(await handleKeyRefreshAllCommand('limparchaves', { ...h.ctx, q: '' }, h.deps), false);
  assert.equal(await handleKeyRefreshAllCommand('menu', h.ctx, h.deps), false);
  assert.equal(await handleKeyRefreshAllCommand('limparchaves', { ...h.ctx, isOwner: false }, h.deps), true);
  assert.equal(h.cleaned, 0);
});

test('se o bot não reconectar, avisa o erro e libera nova execução', async () => {
  const h = harness({ groups: ['a@g.us'] });
  h.ctx.executarLimpezaChaves = () => {};
  const msgs = [];
  h.ctx.nazu.sendMessage = async (jid, m) => msgs.push(m.text);
  await handleKeyRefreshAllCommand('limparchaves', h.ctx, { ...h.deps, timeoutMs: 0 });
  const result = await h.job;
  assert.match(result.error, /não reconectou/);
  assert.match(msgs[0], /Não foi possível/);
  assert.equal(await handleKeyRefreshAllCommand('limparchaves', { ...h.ctx, q: 'TODOS' }, { ...h.deps, timeoutMs: 0 }), true);
  await h.job;
});

test('comando vindo de um sub-bot é recusado sem limpar as chaves do principal', async () => {
  const h = harness({ groups: ['a@g.us'] });
  const subBot = { ws: { readyState: 1 } };
  assert.equal(await handleKeyRefreshAllCommand('limparchaves', { ...h.ctx, nazu: subBot }, h.deps), true);
  assert.equal(h.cleaned, 0);
  assert.match(h.replies[0], /bot principal/);
});
