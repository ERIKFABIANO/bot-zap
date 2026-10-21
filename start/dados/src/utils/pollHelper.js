import { generateWAMessageFromContent } from 'whaileys';
import crypto from 'crypto';

/**
 * Envia uma enquete (Poll) de forma universal e resiliente,
 * prevenindo o erro "Invalid media type" do Baileys/Whaileys.
 */
export async function sendPollMessage(sock, jid, pollData, options = {}) {
  const { name, values, selectableCount = 1 } = pollData;

  try {
    // Tenta primeiro o método nativo do socket
    return await sock.sendMessage(jid, {
      poll: {
        name,
        values,
        selectableCount
      }
    }, options);
  } catch (err) {
    const errMsg = String(err?.message || err || '');
    if (errMsg.includes('Invalid media type') || errMsg.includes('poll')) {
      console.log('⚠️ Fallback acionado para envio de enquete via relayMessage...');
      
      const messageSecret = crypto.randomBytes(32);
      const pollCreationMessage = {
        name: name,
        selectableOptionsCount: selectableCount,
        options: (values || []).map(val => ({ optionName: typeof val === 'string' ? val : (val.optionName || String(val)) }))
      };

      const messageContent = {
        pollCreationMessageV3: pollCreationMessage,
        messageContextInfo: {
          messageSecret
        }
      };

      const waMsg = generateWAMessageFromContent(jid, messageContent, {
        userJid: sock.user?.id || sock.user?.jid,
        quoted: options.quoted
      });

      await sock.relayMessage(jid, waMsg.message, { messageId: waMsg.key.id });
      return waMsg;
    }
    throw err;
  }
}
