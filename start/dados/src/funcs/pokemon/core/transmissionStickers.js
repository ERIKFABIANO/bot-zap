import { readFile } from 'fs/promises';
import { prepareWAMessageMedia } from 'whaileys';

const POKEBALL_STICKER = new URL('../assets/pokebola-transmissao.webp', import.meta.url);
export const POKEBALL_STICKER_COUNT = 60;
const STICKER_INTERVAL_MS = 300;

// Uma preparação/upload por transmissão, reutilizada em todos os grupos.
export async function preparePokeballSticker(sock) {
  const buffer = await readFile(POKEBALL_STICKER);
  const prepared = await prepareWAMessageMedia(
    { sticker: buffer },
    { upload: sock.waUploadToServer }
  );
  if (!prepared?.stickerMessage) {
    throw new Error('Não foi possível preparar a figurinha da Pokébola.');
  }
  return prepared.stickerMessage;
}

export async function sendPokeballStickerReactions(sock, groupId, parentMessageKey, stickerMessage) {
  if (!parentMessageKey?.id || parentMessageKey.remoteJid !== groupId || !parentMessageKey.fromMe) {
    throw new Error('A mensagem de transmissão enviada não retornou uma chave válida.');
  }

  let sent = 0;
  let failed = 0;
  for (let index = 0; index < POKEBALL_STICKER_COUNT; index++) {
    try {
      await sock.relayMessage(groupId, {
        messageContextInfo: {
          messageAssociation: {
            associationType: 11,
            parentMessageKey
          }
        },
        stickerMessage: { ...stickerMessage }
      }, {});
      sent++;
    } catch (err) {
      failed++;
      console.error(`[Transmissão Poke] Figurinha ${index + 1}/${POKEBALL_STICKER_COUNT} falhou em ${groupId}:`, err.message);
    }

    if (index < POKEBALL_STICKER_COUNT - 1) {
      await new Promise(resolve => setTimeout(resolve, STICKER_INTERVAL_MS));
    }
  }
  return { sent, failed };
}
