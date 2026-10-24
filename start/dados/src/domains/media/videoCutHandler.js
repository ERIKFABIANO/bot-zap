const VIDEO_CUT_ALIASES = new Set(['cortarvideo', 'cortarvid', 'cutvideo']);

export async function handleVideoCutCommand(command, context) {
  if (!VIDEO_CUT_ALIASES.has(command)) return false;
  const { info, reply, args, prefix, __dirname, getFileBuffer, fs, exec, nazu, from, type } = context;
  try {
    const quotedMsgVideoCut = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
    const hasVideoCut = type === 'videoMessage' || quotedMsgVideoCut?.videoMessage;

    if (!hasVideoCut) { await reply("❌ Responda a um vídeo para cortar!"); return true; }

    const inicioVid = args[0];
    const fimVid = args[1];
    if (!inicioVid || !fimVid) {
      await reply(`❌ Informe início e fim!\n\nUso: ${prefix}cortarvideo <inicio> <fim>\nExemplo: ${prefix}cortarvideo 0:10 0:30`);
      return true;
    }

    await reply('🎬 Cortando vídeo... Por favor, aguarde alguns segundos.');

    const encmediaVideoCut = quotedMsgVideoCut?.videoMessage || info.message.videoMessage;
    const raneVideoCut = __dirname + `/../database/tmp/${Math.random()}.mp4`;
    const buffimgVideoCut = await getFileBuffer(encmediaVideoCut, 'video');
    fs.writeFileSync(raneVideoCut, buffimgVideoCut);

    const ranVideoCut = __dirname + `/../database/tmp/${Math.random()}_cut.mp4`;
    // Recodifica o vídeo para garantir que a imagem seja preservada
    const ffmpegCmdCut = `ffmpeg -ss ${inicioVid} -i ${raneVideoCut} -to ${fimVid} -c:v libx264 -preset fast -crf 23 -c:a aac -b:a 128k ${ranVideoCut}`;

    exec(ffmpegCmdCut, async (err) => {
      await fs.unlinkSync(raneVideoCut);
      if (err) {
        console.error('FFMPEG Error (Cortar Vídeo):', err);
        return reply('❌ Erro ao cortar vídeo! Verifique o formato de tempo (HH:MM:SS ou MM:SS).');
      }

      const bufferVideoCut = fs.readFileSync(ranVideoCut);
      await nazu.sendMessage(from, {
        video: bufferVideoCut,
        mimetype: 'video/mp4'
      }, { quoted: info });
      await fs.unlinkSync(ranVideoCut);
    });
  } catch (e) {
    console.error('Erro ao cortar vídeo:', e);
    await reply("❌ Erro ao processar o vídeo!");
  }
  return true;
}

export { VIDEO_CUT_ALIASES };
