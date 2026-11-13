// !limparchaves todos: limpa as chaves E2EE (como o !limparchaves) e depois
// manda uma mensagem curta em cada grupo. Apagar as chaves não conserta os
// grupos sozinho: cada grupo só recebe a chave nova do bot quando o bot fala
// nele. Sem "todos", o comando legado continua igual (limpa e reconecta).
const KEY_COMMANDS = new Set(['resetchaves', 'limparchaves', 'resetsessao', 'limparsessao', 'recuperarchaves', 'recuperarsessao']);
export const KEY_REFRESH_TEXT = '🔄 Conexão do bot atualizada. Se aparecer "Aguardando mensagem", vai normalizar agora.';
const INTERVAL_MS = 4000;
let running = false;

const isOpen = sock => Boolean(sock && (sock.ws?.readyState === 1 || sock.ws?.isOpen === true));
const log = msg => console.log(`🧹 [LimpezaChaves] ${msg}`);

/** Espera o socket novo do bot principal (a limpeza fecha o atual e o bot reconecta). */
async function waitForNewSocket(oldSock, getSocket, wait, timeoutMs) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    await wait(2000);
    const sock = getSocket();
    if (sock && sock !== oldSock && isOpen(sock)) return sock;
  }
  throw new Error('o bot não reconectou a tempo; tente de novo em instantes.');
}

export async function handleKeyRefreshAllCommand(command, ctx, deps = {}) {
  if (!KEY_COMMANDS.has(String(command || '').toLowerCase())) return false;
  if (String(ctx.q || '').trim().toLowerCase() !== 'todos') return false;
  const { isOwner, reply, nazu, from, executarLimpezaChaves } = ctx;
  if (!isOwner) { await reply('Apenas o dono pode executar o comando de limpeza de chaves.'); return true; }
  // global.globalSocket também recebe sockets de sub-bots; o principal tem referência própria.
  const getSocket = deps.getSocket || (() => global.gameverseMainSocket);
  const mainSock = getSocket();
  if (!mainSock || mainSock !== nazu) { await reply('⚠️ Use este comando no bot principal.'); return true; }
  if (running) { await reply('⏳ Já existe uma atualização de chaves em todos os grupos em andamento. Aguarde o aviso de conclusão.'); return true; }
  running = true;

  const wait = deps.wait || (ms => new Promise(resolve => setTimeout(resolve, ms)));
  const intervalMs = deps.intervalMs ?? INTERVAL_MS;
  await reply('🧹 *LIMPEZA DE CHAVES EM TODOS OS GRUPOS*\n\n' +
    '1️⃣ Limpando as chaves de criptografia (o login continua preservado).\n' +
    '2️⃣ Depois da reconexão, o bot manda um aviso curto em cada grupo. É esse aviso que faz o WhatsApp entregar a chave nova.\n\n' +
    `⏳ São alguns segundos por grupo. Aviso aqui quando terminar.`);

  const job = (async () => {
    try {
      log('todos: iniciando limpeza.');
      executarLimpezaChaves(mainSock, false);
      const sock = await waitForNewSocket(mainSock, getSocket, wait, deps.timeoutMs ?? 120000);
      log('todos: reconectado, buscando grupos.');
      const groups = Object.keys((await sock.groupFetchAllParticipating()) || {}).filter(id => id.endsWith('@g.us'));
      log(`todos: ${groups.length} grupo(s) para avisar.`);
      let sent = 0, failed = 0;
      for (let i = 0; i < groups.length; i++) {
        // Se o bot reconectar de novo no meio do envio, segue pelo socket atual.
        const current = getSocket();
        const target = isOpen(current) ? current : sock;
        try { await target.sendMessage(groups[i], { text: KEY_REFRESH_TEXT }); sent++; }
        catch (error) { failed++; console.error(`[LimpezaChaves] Falha ao avisar ${groups[i]}:`, error.message); }
        if ((i + 1) % 20 === 0) log(`todos: ${i + 1}/${groups.length} (${failed} falha(s)).`);
        if (i < groups.length - 1) await wait(intervalMs);
      }
      log(`todos: ${sent}/${groups.length} avisados, ${failed} falha(s).`);
      await (getSocket() || sock).sendMessage(from, { text: `✅ *CHAVES ATUALIZADAS EM TODOS OS GRUPOS*\n\n👥 Grupos avisados: *${sent}/${groups.length}*\n❌ Falhas: *${failed}*\n\nCada grupo volta ao normal conforme os membros recebem a chave nova.` });
      return { sent, failed, total: groups.length };
    } catch (error) {
      console.error('[LimpezaChaves] todos:', error.message);
      try { await (getSocket() || nazu).sendMessage(from, { text: `❌ Não foi possível concluir a atualização em todos os grupos: ${error.message}` }); } catch {}
      return { error: error.message };
    } finally {
      running = false;
    }
  })();
  if (deps.onJob) deps.onJob(job);
  return true;
}
