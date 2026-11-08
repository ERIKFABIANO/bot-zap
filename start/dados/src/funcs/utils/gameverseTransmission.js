// Transmissão GameVerse (!tm / !testemsgg). Lógica portada do bot oficial
// (dados/src/funcs/utils/gameverseTransmission.js, 2026-11-08); a figurinha é
// mídia R2: legacy-media/start/dados/src/funcs/assets/gameverse/transmissao.webp.
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { prepareWAMessageMedia } from 'whaileys';
import { ensureR2Asset } from '../../../../scripts/sync-r2-assets.js';

const STICKER = new URL('../assets/gameverse/transmissao.webp', import.meta.url);
const STICKER_R2_PATH = 'start/dados/src/funcs/assets/gameverse/transmissao.webp';
const REPOSITORY_ROOT = fileURLToPath(new URL('../../../../../', import.meta.url));

// Se o boot ainda não restaurou a figurinha do R2, busca só este arquivo.
// Sem a figurinha a transmissão aborta antes de publicar qualquer aviso.
export async function loadGameverseStickerBuffer({ ensureAsset = ensureR2Asset } = {}) {
  try {
    return await readFile(STICKER);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    await ensureAsset(STICKER_R2_PATH, { repositoryRoot: REPOSITORY_ROOT });
    return readFile(STICKER);
  }
}
export const GAMEVERSE_STICKER_COUNT = 60;
export const GAMEVERSE_TRANSMISSION_HEADER = '╔══════════════════════\n║  📡 *TRANSMISSÃO GAMEVERSE* 📡\n╚══════════════════════\n\n';
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
const activeBroadcasts = new WeakSet();
const activeTests = new WeakMap();
const groupCache = new WeakMap();
const stickerCache = new WeakMap();
const warmers = new WeakMap();
const GROUP_CACHE_MS = 90_000;
const STICKER_CACHE_MS = 10 * 60_000;

function cachedRequest(cache, sock, ttl, request) {
  const cached = cache.get(sock);
  if (cached && (cached.pending || cached.expiresAt > Date.now())) return cached.promise;
  const entry = { pending: true, expiresAt: 0 };
  entry.promise = Promise.resolve().then(request).then(value => {
    entry.pending = false; entry.value = value; entry.expiresAt = Date.now() + ttl;
    return value;
  }, error => {
    if (cache.get(sock) === entry) cache.delete(sock);
    throw error;
  });
  cache.set(sock, entry);
  return entry.promise;
}

export function getGameverseGroups(sock) {
  return cachedRequest(groupCache, sock, GROUP_CACHE_MS, async () => {
    const groups = await sock.groupFetchAllParticipating();
    // Membership invalidation below must not mutate metadata owned by the socket.
    return Object.fromEntries(Object.entries(groups || {}).map(([id, group]) => [id, { ...group }]));
  });
}

export async function warmGameverseBroadcast(sock) {
  // A cold command also reuses these in-flight requests instead of starting
  // another group query/upload while the connection warm-up is still running.
  await Promise.all([getGameverseGroups(sock), prepareGameverseSticker(sock)]);
}

export function startGameverseBroadcastCache(sock, { logger = console } = {}) {
  if (warmers.has(sock)) return warmers.get(sock);
  const warm = () => { void warmGameverseBroadcast(sock).catch(error => {
    logger.warn('[GameVerse] Não foi possível adiantar o preparo da transmissão:', error.message);
  }); };
  const refreshGroups = () => { groupCache.delete(sock); warm(); };
  const invalidateMembers = update => {
    const id = update?.id || update?.jid;
    const entry = groupCache.get(sock);
    if (!id || !entry) return;
    // Never retain an old participant list when membership changes. Keep the
    // roster cached and fetch the affected group's members at delivery time.
    if (entry.pending) groupCache.delete(sock);
    else if (entry.value?.[id]) delete entry.value[id].participants;
  };
  sock.ev?.on('groups.upsert', refreshGroups);
  sock.ev?.on('groups.delete', refreshGroups);
  sock.ev?.on('group-participants.update', invalidateMembers);
  // Refresh before the short roster cache expires; this never sends messages.
  const interval = setInterval(() => { groupCache.delete(sock); warm(); }, 60_000);
  interval.unref?.();
  const stop = () => {
    clearInterval(interval);
    sock.ev?.off?.('groups.upsert', refreshGroups);
    sock.ev?.off?.('groups.delete', refreshGroups);
    sock.ev?.off?.('group-participants.update', invalidateMembers);
    warmers.delete(sock); groupCache.delete(sock); stickerCache.delete(sock);
  };
  warmers.set(sock, stop);
  warm();
  return stop;
}

export function stopGameverseBroadcastCache(sock) { warmers.get(sock)?.(); }

// A single upload is reused for all the sticker annotations in a transmission.
export async function prepareGameverseSticker(sock) {
  return cachedRequest(stickerCache, sock, STICKER_CACHE_MS, async () => {
    const buffer = await loadGameverseStickerBuffer();
    const prepared = await prepareWAMessageMedia({ sticker: buffer }, { upload: sock.waUploadToServer });
    if (!prepared?.stickerMessage) throw new Error('Não foi possível preparar a figurinha da GameVerse.');
    // Keep the same message fields as the working Pokéball annotations.
    // Do not add dimensions or animation flags to the prepared sticker message.
    return prepared.stickerMessage;
  });
}

export async function sendGameverseStickerReactions(sock, chatId, parentMessageKey, stickerMessage,
  { wait = delay, logger = console } = {}) {
  if (!parentMessageKey?.id || parentMessageKey.remoteJid !== chatId || !parentMessageKey.fromMe) {
    throw new Error('A mensagem GameVerse enviada não retornou uma chave válida.');
  }
  let sent = 0; let failed = 0;
  for (let index = 0; index < GAMEVERSE_STICKER_COUNT; index++) {
    try {
      await sock.relayMessage(chatId, {
        messageContextInfo: { messageAssociation: { associationType: 11, parentMessageKey } },
        stickerMessage: { ...stickerMessage }
      }, {});
      sent++;
    } catch (error) {
      failed++;
      logger.error(`[GameVerse] Figurinha ${index + 1}/${GAMEVERSE_STICKER_COUNT} falhou em ${chatId}:`, error.message);
    }
    if (index < GAMEVERSE_STICKER_COUNT - 1) await wait(300);
  }
  return { sent, failed };
}

async function groupMentions(sock, chatId, knownGroup, logger) {
  if (!chatId.endsWith('@g.us')) return [];
  // groupFetchAllParticipating already returns the member list. Reuse that
  // snapshot instead of querying every group a second time during a broadcast.
  let participants = knownGroup?.participants;
  if (!participants?.length) {
    try {
      const metadata = await sock.groupMetadata(chatId);
      participants = metadata?.participants;
    } catch (error) {
      logger.warn(`[GameVerse] Não foi possível carregar os membros de ${chatId}:`, error.message);
    }
  }
  const mentions = [...new Set((participants || []).map(member => member.id).filter(id => typeof id === 'string' && id.includes('@')))];
  // Do not silently publish an untagged group announcement when no member list is available.
  if (!mentions.length) throw new Error('Não foi possível obter os membros do grupo para marcar todos.');
  return mentions;
}

export async function sendGameverseNotice(sock, chatId, payload, stickerMessage, {
  knownGroup, sendReactions = sendGameverseStickerReactions, wait = delay, logger = console
} = {}) {
  const mentions = await groupMentions(sock, chatId, knownGroup, logger);
  const message = { ...payload };
  if (mentions.length) message.mentions = mentions;
  const sentMessage = await sock.sendMessage(chatId, message);
  let stickers;
  try {
    stickers = await sendReactions(sock, chatId, sentMessage?.key, stickerMessage, { wait, logger });
  } catch (error) {
    logger.error(`[GameVerse] Falha nas figurinhas de ${chatId}:`, error.message);
    stickers = { sent: 0, failed: GAMEVERSE_STICKER_COUNT };
  }
  return { mentions: mentions.length, stickers };
}

export async function broadcastGameverse(sock, baseMessage, {
  prepareSticker = prepareGameverseSticker, sendReactions = sendGameverseStickerReactions,
  wait = delay, logger = console
} = {}) {
  if (activeBroadcasts.has(sock)) throw new Error('Já existe uma transmissão GameVerse em andamento.');
  activeBroadcasts.add(sock);
  try {
    // Keep the existing group order. Prepare independently in parallel when
    // the connection cache is cold, instead of waiting for two serial steps.
    const [participating, sticker] = await Promise.all([getGameverseGroups(sock), prepareSticker(sock)]);
    const byId = new Map();
    for (const [id, group] of Object.entries(participating || {})) {
      const groupId = group?.id || id;
      if (groupId.endsWith('@g.us')) byId.set(groupId, { ...group, id: groupId });
    }
    const groups = [...byId.values()];
    const result = { total: groups.length, sent: 0, failed: 0, mentions: 0, stickerSent: 0, stickerFailed: 0 };
    if (!groups.length) return result;
    // Stop before publishing any announcement if the asset cannot be prepared.
    for (let index = 0; index < groups.length; index++) {
      const group = groups[index];
      try {
        const payload = { ...baseMessage };
        const suffix = `\n\n> ID: ${Math.floor(100 + Math.random() * 900)}`;
        if (payload.text) payload.text += suffix;
        if (payload.caption) payload.caption += suffix;
        const delivery = await sendGameverseNotice(sock, group.id, payload, sticker, {
          knownGroup: group, sendReactions, wait, logger
        });
        result.sent++; result.mentions += delivery.mentions;
        result.stickerSent += delivery.stickers.sent; result.stickerFailed += delivery.stickers.failed;
      } catch (error) {
        result.failed++;
        logger.error(`[GameVerse] Falha no aviso para ${group.id}:`, error.message);
      }
      if (index < groups.length - 1) await wait(1200);
    }
    return result;
  } finally { activeBroadcasts.delete(sock); }
}

// The incoming-message queue waits for every handler in its batch. Return a
// job immediately so a long broadcast does not keep that entire batch open.
export function startGameverseBroadcast(sock, baseMessage, {
  onComplete, onError, ...options
} = {}) {
  if (activeBroadcasts.has(sock)) throw new Error('Já existe uma transmissão GameVerse em andamento.');
  const logger = options.logger || console;
  const completion = broadcastGameverse(sock, baseMessage, options).then(async result => {
    if (onComplete) await onComplete(result);
    return result;
  }, async error => {
    if (onError) await onError(error);
    else logger.error('[GameVerse] Falha na transmissão em segundo plano:', error.message);
    return null;
  }).catch(error => {
    // Notification failures must not turn into unhandled rejections or retry
    // announcements that have already been delivered.
    logger.error('[GameVerse] Falha ao notificar o resultado da transmissão:', error.message);
    return null;
  });
  return { completion };
}

export async function handleGameverseTest({ sock, chatId, text, isOwner, reply, prefix = '!' }, {
  prepareSticker = prepareGameverseSticker, sendReactions = sendGameverseStickerReactions,
  wait = delay, logger = console
} = {}) {
  if (!isOwner) return reply('Este comando é apenas para o meu dono 💔');
  const body = String(text || '').trim();
  if (!body) return reply(`Digite o texto do teste! Exemplo: ${prefix}testemsgg Olá, GameVerse!`);
  let chats = activeTests.get(sock);
  if (!chats) { chats = new Set(); activeTests.set(sock, chats); }
  if (chats.has(chatId)) return reply('Já existe um teste GameVerse em andamento neste chat.');
  chats.add(chatId);
  try {
    const sticker = await prepareSticker(sock);
    const result = await sendGameverseNotice(sock, chatId,
      { text: `${GAMEVERSE_TRANSMISSION_HEADER}${body}` }, sticker, { sendReactions, wait, logger });
    return await reply(`✅ *Teste GameVerse concluído!*\n\n👥 Membros marcados: *${result.mentions}*\n🎨 Figurinhas enviadas: *${result.stickers.sent}*\n❌ Falhas nas figurinhas: *${result.stickers.failed}*`);
  } catch (error) {
    logger.error('[Testemsgg] Falha no teste GameVerse:', error.message);
    return await reply('❌ Não foi possível concluir o teste GameVerse. Verifique a figurinha, o acesso aos membros do grupo e a conexão do bot.');
  } finally { chats.delete(chatId); }
}
