/**
 * Modo canário: liga o bot real (mesma sessão e mesmo banco) mas restringe
 * o tráfego a uma lista de chats de teste.
 *
 *   GAMEVERSE_CANARY_CHATS=1203630000000@g.us,5511999999999@s.whatsapp.net
 *
 * Com a variável definida:
 *  - mensagens recebidas de qualquer outro chat são ignoradas (nenhum comando roda);
 *  - qualquer envio/ação para outro chat é descartado no socket — isso cobre
 *    também crons, spawns, avisos de aluguel e transmissões automáticas;
 *  - groupFetchAllParticipating só devolve os grupos de teste.
 * O número do dono (config) é liberado automaticamente para os relatórios.
 * Sem a variável, o bot funciona normalmente.
 */

// Métodos do socket cujo primeiro argumento é o chat de destino.
const GUARDED_METHODS = [
  'sendMessage', 'relayMessage', 'sendPresenceUpdate', 'readMessages',
  'groupParticipantsUpdate', 'groupSettingUpdate', 'groupUpdateSubject', 'groupUpdateDescription',
  'groupLeave', 'groupRevokeInvite', 'groupToggleEphemeral', 'groupRequestParticipantsUpdate',
  'updateBlockStatus', 'chatModify', 'sendReceipt'
];

export function parseCanaryChats(raw, { ownerNumbers = [] } = {}) {
  const items = String(raw || '').split(/[\s,;]+/).map(s => s.trim()).filter(Boolean);
  if (!items.length) return null;
  const allowed = new Set(items);
  for (const number of ownerNumbers) {
    const value = String(number || '').trim();
    if (!value) continue;
    allowed.add(value.includes('@') ? value : `${value.replace(/\D/g, '')}@s.whatsapp.net`);
  }
  return allowed;
}

export function isCanaryAllowed(jid, allowed) {
  if (!allowed) return true;
  if (typeof jid !== 'string') return false;
  // Ignora o sufixo de dispositivo (5511...:12@s.whatsapp.net).
  const normalized = jid.replace(/:\d+(?=@)/, '');
  return allowed.has(normalized) || allowed.has(jid);
}

/** Envolve o socket; retorna o mesmo objeto para encadear. */
export function applyCanaryGuard(sock, allowed, { logger = console } = {}) {
  if (!allowed || !sock || sock.__gameverseCanary) return sock;
  const warned = new Set();
  for (const name of GUARDED_METHODS) {
    const original = sock[name];
    if (typeof original !== 'function') continue;
    sock[name] = function guarded(target, ...rest) {
      // readMessages/sendReceipt recebem chaves; usa o remoteJid delas.
      const jid = Array.isArray(target) ? target[0]?.remoteJid : target;
      if (!isCanaryAllowed(jid, allowed)) {
        if (!warned.has(`${name}:${jid}`)) {
          warned.add(`${name}:${jid}`);
          logger.warn(`[CANÁRIO] ${name} bloqueado para ${jid} (fora de GAMEVERSE_CANARY_CHATS).`);
        }
        // Resolve em vez de rejeitar: uma rejeição sem catch acionaria o autoRestarter.
        // O resultado neutro imita um envio para o código chamador seguir normalmente.
        if (name === 'sendMessage') return Promise.resolve({ key: { id: 'CANARY-BLOCKED', remoteJid: jid, fromMe: true }, message: {}, messageTimestamp: Math.floor(Date.now() / 1000) });
        if (name === 'relayMessage') return Promise.resolve('CANARY-BLOCKED');
        return Promise.resolve(undefined);
      }
      return original.call(this, target, ...rest);
    };
  }
  // Listas de grupos (transmissões, crons) passam a conter só os grupos de teste.
  if (typeof sock.groupFetchAllParticipating === 'function') {
    const fetchAll = sock.groupFetchAllParticipating;
    sock.groupFetchAllParticipating = async function guardedFetchAll(...args) {
      const groups = await fetchAll.apply(this, args);
      return Object.fromEntries(Object.entries(groups || {}).filter(([id, group]) => isCanaryAllowed(group?.id || id, allowed)));
    };
  }
  Object.defineProperty(sock, '__gameverseCanary', { value: allowed });
  logger.log(`🐤 [CANÁRIO] Ativo: tráfego restrito a ${allowed.size} chat(s) de teste.`);
  return sock;
}
