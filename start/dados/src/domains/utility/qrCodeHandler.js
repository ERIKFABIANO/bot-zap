const QR_CODE_ALIASES = new Set(['qrcode', 'qrcodebn', 'gerarqrbn', 'lerqr', 'readqr', 'scanqr']);

export async function handleQrCodeCommand(command, context) {
  if (!QR_CODE_ALIASES.has(command)) return false;
  const { q, reply, prefix, nazu, from, info, qrcode, type, downloadContentFromMessage } = context;

  if (command === 'qrcode') {
    if (!q) {
      await reply(`📲 *Gerador de QR Code*\n\n💡 *Como usar:*\n• Envie o texto ou link após o comando\n• Ex: ${prefix}qrcode https://exemplo.com\n• Ex: ${prefix}qrcode Seu texto aqui\n\n✨ O QR Code será gerado instantaneamente!`);
      return true;
    }
    reply('Aguarde um momentinho... ☀️').then(() => {
      const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${encodeURIComponent(q)}`;
      return nazu.sendMessage(from, {
        image: { url: qrUrl },
        caption: `📱✨ *Seu QR Code super fofo está pronto!*\n\nConteúdo: ${q.substring(0, 100)}${q.length > 100 ? '...' : ''}`
      }, { quoted: info });
    }).catch((e) => {
      console.error("Erro ao gerar QR Code:", e);
      reply("❌ Erro ao gerar QR Code. Tente novamente mais tarde.");
    });
    return true;
  }

  if (command === 'qrcodebn' || command === 'gerarqrbn') {
    if (!qrcode) { await reply("Sistema de QR Code temporariamente indisponível."); return true; }
    if (!q) { await reply(`❌ Digite o texto/link para gerar o QR Code!\n\nUso: ${prefix}qrcode <texto ou link>`); return true; }

    const resultQRCode = await qrcode.generateQRCode(q, 300, prefix);
    if (resultQRCode.success) {
      await nazu.sendMessage(from, {
        image: { url: resultQRCode.url },
        caption: `📱 *QR Code gerado!*\n\nConteúdo: ${q}`
      }, { quoted: info });
    } else {
      await reply(resultQRCode.message);
    }
    return true;
  }

  // lerqr / readqr / scanqr
  if (!qrcode) { await reply("Sistema de QR Code temporariamente indisponível."); return true; }

  const quotedMsgQR = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
  const hasImageQR = type === 'imageMessage' || quotedMsgQR?.imageMessage;

  if (!hasImageQR) { await reply("❌ Responda a uma imagem com QR Code para ler!"); return true; }

  try {
    const mediaMsgQR = quotedMsgQR?.imageMessage || info.message?.imageMessage;
    const bufferQR = await downloadContentFromMessage(mediaMsgQR, 'image');
    const chunksQR = [];
    for await (const chunk of bufferQR) chunksQR.push(chunk);
    const imageBufferQR = Buffer.concat(chunksQR);

    const resultQR = await qrcode.readQRCode(imageBufferQR);
    await reply(resultQR.message);
  } catch (e) {
    console.error('Erro ao ler QR:', e);
    await reply("❌ Erro ao processar a imagem!");
  }
  return true;
}

export { QR_CODE_ALIASES };
