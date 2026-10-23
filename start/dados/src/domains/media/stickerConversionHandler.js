export async function handleStickerConversionCommand(command, context) {
  if (command !== 'toimg') return false;
  const { isQuotedSticker, prefix, reply, getFileBuffer, info, nazu, from } = context;
  if (!isQuotedSticker) {
    await reply(`╭━━━⊱ 🖼️ *CONVERTER* 🖼️ ⊱━━━╮
│
│ ❌ Marque uma figurinha para
│    converter em imagem!
│
│ 💡 Responda uma figurinha com:
│ ${prefix}toimg
│
╰━━━━━━━━━━━━━━━━━━━━━━╯`);
    return true;
  }
  try {
    const buffer = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.stickerMessage, 'sticker');
    await nazu.sendMessage(from, { image: buffer }, { quoted: info });
  } catch {
    await reply('❌ Ocorreu um erro interno. Tente novamente em alguns minutos.');
  }
  return true;
}
