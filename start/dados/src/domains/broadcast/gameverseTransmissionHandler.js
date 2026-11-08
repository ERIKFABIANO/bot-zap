import {
  GAMEVERSE_TRANSMISSION_HEADER,
  handleGameverseTest,
  startGameverseBroadcast
} from '../../funcs/utils/gameverseTransmission.js';

const GAMEVERSE_TRANSMISSION_COMMANDS = new Set(['tm', 'testemsgg']);

/**
 * Transmissão GameVerse em grupos (!tm) e teste no chat atual (!testemsgg).
 * Portado do case `tm`/`testemsgg` do index.js do bot oficial (2026-11-08):
 * mesmas respostas, permissão de dono, cabeçalho e formatos de mídia.
 */
export async function handleGameverseTransmissionCommand(command, context, deps = {}) {
  const name = String(command || '').toLowerCase();
  if (!GAMEVERSE_TRANSMISSION_COMMANDS.has(name)) return false;
  const { nazu, from, info, q, prefix, reply, isOwner, isImage, isVideo, isQuotedImage, isQuotedVideo, getFileBuffer } = context;
  const start = deps.startBroadcast || startGameverseBroadcast;

  if (name === 'testemsgg') {
    await (deps.handleTest || handleGameverseTest)({ sock: nazu, chatId: from, text: q, isOwner, reply, prefix });
    return true;
  }

  try {
    if (!isOwner) { await reply("Este comando é apenas para o meu dono 💔"); return true; }
    if (!q && !isImage && !isVideo && !isQuotedImage && !isQuotedVideo) {
      await reply('Digite uma mensagem ou marque uma imagem/vídeo! Exemplo: ' + prefix + 'tm Olá a todos!');
      return true;
    }

    const cabecalho = GAMEVERSE_TRANSMISSION_HEADER;
    let baseMessage;
    if (isImage) {
      const image = await getFileBuffer(info.message.imageMessage, 'image');
      const textoFinal = q || info.message.imageMessage?.caption || '';
      baseMessage = { image, caption: textoFinal ? `${cabecalho}${textoFinal}` : cabecalho.trim() };
    } else if (isVideo) {
      const video = await getFileBuffer(info.message.videoMessage, 'video');
      const textoFinal = q || info.message.videoMessage?.caption || '';
      baseMessage = { video, caption: textoFinal ? `${cabecalho}${textoFinal}` : cabecalho.trim() };
    } else if (isQuotedImage) {
      const image = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.imageMessage, 'image');
      baseMessage = { image, caption: q ? `${cabecalho}${q}` : cabecalho.trim() };
    } else if (isQuotedVideo) {
      const video = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.videoMessage, 'video');
      baseMessage = { video, caption: q ? `${cabecalho}${q}` : cabecalho.trim() };
    } else {
      baseMessage = { text: `${cabecalho}${q}` };
    }

    start(nazu, baseMessage, {
      onComplete: async result => {
        if (!result.total) return reply('❌ Nenhum grupo disponível para a transmissão GameVerse.');
        await reply(`✅ *TRANSMISSÃO GAMEVERSE CONCLUÍDA!*\n\n👥 Grupos alcançados: *${result.sent}/${result.total}*\n❌ Falhas no aviso: *${result.failed}*\n📣 Membros marcados: *${result.mentions}*\n🎨 Figurinhas enviadas: *${result.stickerSent}*\n❌ Falhas nas figurinhas: *${result.stickerFailed}*`);
      },
      onError: async error => {
        console.error('[GameVerse] Erro na transmissão:', error);
        await reply(`❌ Não foi possível concluir a transmissão GameVerse: ${error.message}`);
      }
    });
    await reply('📡 *Transmissão GameVerse iniciada!* Aviso aqui quando terminar.');
  } catch (e) {
    console.error(e);
    await reply(`❌ Não foi possível concluir a transmissão GameVerse: ${e.message}`);
  }
  return true;
}

export { GAMEVERSE_TRANSMISSION_COMMANDS };
