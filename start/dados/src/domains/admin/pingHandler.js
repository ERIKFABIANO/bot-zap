export async function handlePingCommand(command, { info, nazu, from, reply, formatUptime, generatePingImageBuffer }) {
  if (command !== 'ping') return false;
  try {
    const timestamp = Date.now();
    const msgTimestampMs = info.messageTimestamp ? info.messageTimestamp * 1000 : timestamp;
    const pingMs = Math.max(1, Math.round(timestamp - msgTimestampMs));
    const speedConverted = (pingMs / 1000).toFixed(3);
    const uptimeBot = formatUptime(process.uptime());
    let statusEmoji = '🟢'; let statusTexto = 'Excelente'; let statusCor = '🟩';
    if (pingMs > 1000) { statusEmoji = '🟡'; statusTexto = 'Bom'; statusCor = '🟨'; }
    if (pingMs > 3000) { statusEmoji = '🟠'; statusTexto = 'Médio'; statusCor = '🟧'; }
    if (pingMs > 5000) { statusEmoji = '🔴'; statusTexto = 'Ruim'; statusCor = '🟥'; }
    const imageBuffer = await generatePingImageBuffer(`${pingMs}ms`);
    const captionText = `╭━━━⊱ ⚡ *STATUS DA CONEXÃO* ⚡ ━━━╮
│
│ 📡 *Informações de Latência*
│ ├─ ${statusEmoji} Velocidade: *${pingMs}ms* (${speedConverted}s)
│ ├─ ${statusCor} Qualidade: *${statusTexto}*
│ └─ 📊 Status: *${pingMs <= 1000 ? 'Ótima' : pingMs <= 3000 ? 'Boa' : pingMs <= 5000 ? 'Regular' : 'Precisa Melhorar'}*
│
│ ⏱️ *Informações do Sistema*
│ ├─ 🟢 Tempo Online: *${uptimeBot}*
│ ├─ 📈 Resposta: *${pingMs <= 500 ? 'Instantânea' : pingMs <= 2000 ? 'Rápida' : 'Lenta'}*
│ └─ 🌐 Servidor: *Online*
│
╰━━━━━━━━━━━━━━━━━━━━━━━━╯`;
    if (imageBuffer) await nazu.sendMessage(from, { image: imageBuffer, mimetype: 'image/png', caption: captionText }, { quoted: info });
    else await reply(captionText);
  } catch (error) {
    console.error('Erro no comando ping:', error);
    await reply('❌ Ocorreu um erro ao processar o comando ping');
  }
  return true;
}
