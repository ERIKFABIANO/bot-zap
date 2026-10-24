const VIDEO_EFFECTS_ALIASES = new Set([
  'videorapido', 'fastvid', 'videoslow', 'slowvid', 'reversevid', 'videolento',
  'videoreverso', 'videoloop', 'videomudo', 'videobw', 'pretoebranco', 'tomp3',
  'sepia', 'espelhar', 'rotacionar', 'mirror', 'rotate'
]);

export async function handleVideoEffectsCommand(command, context) {
  if (!VIDEO_EFFECTS_ALIASES.has(command)) return false;
  const { isMedia, info, isQuotedVideo, reply, __dirname, getFileBuffer, fs, exec, nazu, from } = context;
  try {
    if (isMedia && info.message.videoMessage || isQuotedVideo) {
      const encmedia = isQuotedVideo ? info.message.extendedTextMessage.contextInfo.quotedMessage.videoMessage : info.message.videoMessage;
      await reply('🎬 Processando vídeo... Por favor, aguarde alguns segundos.');
      const videoEffects = {
        videorapido: '[0:v]setpts=0.5*PTS[v];[0:a]atempo=2[a]',
        fastvid: '[0:v]setpts=0.5*PTS[v];[0:a]atempo=2[a]',
        videoslow: '[0:v]setpts=2*PTS[v];[0:a]atempo=0.5[a]',
        videolento: '[0:v]setpts=2*PTS[v];[0:a]atempo=0.5[a]',
        videoreverso: 'reverse,areverse',
        reversevid: 'reverse,areverse',
        videoloop: 'loop=2',
        videomudo: 'an',
        videobw: 'hue=s=0',
        pretoebranco: 'hue=s=0',
        tomp3: 'q:a=0 -map a',
        sepia: 'colorchannelmixer=.393:.769:.189:.349:.686:.168:.272:.534:.131',
        mirror: 'hflip',
        espelhar: 'hflip',
        rotacionar: 'rotate=90*PI/180',
        rotate: 'rotate=90*PI/180'
      };
      const rane = __dirname + `/../database/tmp/${Math.random()}.mp4`;
      const buffimg = await getFileBuffer(encmedia, 'video');
      fs.writeFileSync(rane, buffimg);
      const media = rane;
      const outputExt = command === 'tomp3' ? '.mp3' : '.mp4';
      const ran = __dirname + `/../database/tmp/${Math.random()}${outputExt}`;
      let ffmpegCmd;
      if (command === 'tomp3') {

        ffmpegCmd = `ffmpeg -i ${media} -q:a 0 -map a ${ran}`;
      } else if (command === 'videoloop') {

        ffmpegCmd = `ffmpeg -stream_loop 2 -i ${media} -c copy ${ran}`;
      } else if (command === 'videomudo') {

        ffmpegCmd = `ffmpeg -i ${media} -an ${ran}`;
      } else {
        const effect = videoEffects[command];
        if (['sepia', 'espelhar', 'rotacionar', 'zoom', 'glitch', 'videobw', 'pretoebranco'].includes(command)) {

          ffmpegCmd = `ffmpeg -i ${media} -vf "${effect}" ${ran}`;
        } else {

          ffmpegCmd = `ffmpeg -i ${media} -filter_complex "${effect}" -map "[v]" -map "[a]" ${ran}`;
        }
      }
      exec(ffmpegCmd, async err => {
        await fs.unlinkSync(media);
        if (err) {
          console.error(`FFMPEG Error (Video Effect ${command}):`, err);
          return reply(`❌ Erro ao aplicar o efeito *${command}* no vídeo. Verifique se o arquivo está válido e tente novamente.`);
        }
        const buffer453 = fs.readFileSync(ran);
        const messageType = command === 'tomp3' ? {
          audio: buffer453,
          mimetype: 'audio/mpeg'
        } : {
          video: buffer453,
          mimetype: 'video/mp4'
        };
        await nazu.sendMessage(from, messageType, {
          quoted: info
        });
        await fs.unlinkSync(ran);
      });
    } else {
      reply(command === 'tomp3' ? "🎬 Para converter vídeo para áudio, responda a uma mensagem que contenha um vídeo." : "🎬 Para aplicar este efeito de vídeo, responda a uma mensagem que contenha um vídeo.");
    }
  } catch (e) {
    console.error(e);
    await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
  }
  return true;
}

export { VIDEO_EFFECTS_ALIASES };
