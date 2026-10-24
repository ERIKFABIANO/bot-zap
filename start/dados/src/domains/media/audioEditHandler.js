const AUDIO_EDIT_ALIASES = new Set([
  'cortaraudio', 'cutaudio',
  'velocidade', 'speed',
  'reversobn', 'reversebn',
  'bassbn', 'bassboostbn',
  'normalizar', 'normalize'
]);

export async function handleAudioEditCommand(command, context) {
  if (!AUDIO_EDIT_ALIASES.has(command)) return false;
  const { audioEdit, reply, info, type, args, prefix, downloadContentFromMessage, nazu, from } = context;
  if (!audioEdit) return reply("Sistema de edição de áudio temporariamente indisponível.");

  if (command === 'cortaraudio' || command === 'cutaudio') {
    const quotedMsgCut = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
    const hasAudioCut = type === 'audioMessage' || quotedMsgCut?.audioMessage;

    if (!hasAudioCut) return reply("❌ Responda a um áudio para cortar!");

    const inicioCut = args[0];
    const fimCut = args[1];
    if (!inicioCut || !fimCut) return reply(`❌ Informe início e fim!\n\nUso: ${prefix}cortaraudio <inicio> <fim>\nExemplo: ${prefix}cortaraudio 0:10 0:30`);

    try {
      const mediaMsgCut = quotedMsgCut?.audioMessage || info.message?.audioMessage;
      const bufferCut = await downloadContentFromMessage(mediaMsgCut, 'audio');
      const chunksCut = [];
      for await (const chunk of bufferCut) chunksCut.push(chunk);
      const audioBufferCut = Buffer.concat(chunksCut);

      const resultCut = await audioEdit.cutAudio(audioBufferCut, inicioCut, fimCut, prefix);
      if (resultCut.success) {
        await nazu.sendMessage(from, {
          audio: resultCut.buffer,
          mimetype: 'audio/mpeg',
          ptt: false
        }, { quoted: info });
      } else {
        return reply(resultCut.message);
      }
    } catch (e) {
      console.error('Erro ao cortar áudio:', e);
      return reply("❌ Erro ao processar o áudio!");
    }
    return true;
  }

  if (command === 'velocidade' || command === 'speed') {
    const quotedMsgSpeed = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
    const hasAudioSpeed = type === 'audioMessage' || quotedMsgSpeed?.audioMessage;

    if (!hasAudioSpeed) return reply("❌ Responda a um áudio para alterar velocidade!");

    const vel = parseFloat(args[0]);
    if (isNaN(vel) || vel < 0.5 || vel > 3) return reply(`❌ Velocidade inválida!\n\nUso: ${prefix}velocidade <0.5-3.0>\nExemplo: ${prefix}velocidade 1.5`);

    try {
      const mediaMsgSpeed = quotedMsgSpeed?.audioMessage || info.message?.audioMessage;
      const bufferSpeed = await downloadContentFromMessage(mediaMsgSpeed, 'audio');
      const chunksSpeed = [];
      for await (const chunk of bufferSpeed) chunksSpeed.push(chunk);
      const audioBufferSpeed = Buffer.concat(chunksSpeed);

      const resultSpeed = await audioEdit.changeSpeed(audioBufferSpeed, vel);
      if (resultSpeed.success) {
        await nazu.sendMessage(from, {
          audio: resultSpeed.buffer,
          mimetype: 'audio/mpeg',
          ptt: false
        }, { quoted: info });
      } else {
        return reply(resultSpeed.message);
      }
    } catch (e) {
      console.error('Erro ao alterar velocidade:', e);
      return reply("❌ Erro ao processar o áudio!");
    }
    return true;
  }

  if (command === 'reversobn' || command === 'reversebn') {
    const quotedMsgReverse = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
    const hasAudioReverse = type === 'audioMessage' || quotedMsgReverse?.audioMessage;

    if (!hasAudioReverse) return reply("❌ Responda a um áudio para reverter!");

    try {
      const mediaMsgReverse = quotedMsgReverse?.audioMessage || info.message?.audioMessage;
      const bufferReverse = await downloadContentFromMessage(mediaMsgReverse, 'audio');
      const chunksReverse = [];
      for await (const chunk of bufferReverse) chunksReverse.push(chunk);
      const audioBufferReverse = Buffer.concat(chunksReverse);

      const resultReverse = await audioEdit.reverseAudio(audioBufferReverse);
      if (resultReverse.success) {
        await nazu.sendMessage(from, {
          audio: resultReverse.buffer,
          mimetype: 'audio/mpeg',
          ptt: false
        }, { quoted: info });
      } else {
        return reply(resultReverse.message);
      }
    } catch (e) {
      console.error('Erro ao reverter áudio:', e);
      return reply("❌ Erro ao processar o áudio!");
    }
    return true;
  }

  if (command === 'bassbn' || command === 'bassboostbn') {
    const quotedMsgBass = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
    const hasAudioBass = type === 'audioMessage' || quotedMsgBass?.audioMessage;

    if (!hasAudioBass) return reply("❌ Responda a um áudio para adicionar bass!");

    const levelBass = parseInt(args[0]) || 10;
    if (levelBass < 1 || levelBass > 20) return reply(`❌ Nível de bass inválido!\n\nUso: ${prefix}bass <1-20>\nExemplo: ${prefix}bass 15`);

    try {
      const mediaMsgBass = quotedMsgBass?.audioMessage || info.message?.audioMessage;
      const bufferBass = await downloadContentFromMessage(mediaMsgBass, 'audio');
      const chunksBass = [];
      for await (const chunk of bufferBass) chunksBass.push(chunk);
      const audioBufferBass = Buffer.concat(chunksBass);

      const resultBass = await audioEdit.bassBoost(audioBufferBass, levelBass);
      if (resultBass.success) {
        await nazu.sendMessage(from, {
          audio: resultBass.buffer,
          mimetype: 'audio/mpeg',
          ptt: false
        }, { quoted: info });
      } else {
        return reply(resultBass.message);
      }
    } catch (e) {
      console.error('Erro ao adicionar bass:', e);
      return reply("❌ Erro ao processar o áudio!");
    }
    return true;
  }

  // normalizar / normalize
  const quotedMsgNorm = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
  const hasAudioNorm = type === 'audioMessage' || quotedMsgNorm?.audioMessage;

  if (!hasAudioNorm) return reply("❌ Responda a um áudio para normalizar!");

  try {
    const mediaMsgNorm = quotedMsgNorm?.audioMessage || info.message?.audioMessage;
    const bufferNorm = await downloadContentFromMessage(mediaMsgNorm, 'audio');
    const chunksNorm = [];
    for await (const chunk of bufferNorm) chunksNorm.push(chunk);
    const audioBufferNorm = Buffer.concat(chunksNorm);

    const resultNorm = await audioEdit.normalizeAudio(audioBufferNorm);
    if (resultNorm.success) {
      await nazu.sendMessage(from, {
        audio: resultNorm.buffer,
        mimetype: 'audio/mpeg',
        ptt: false
      }, { quoted: info });
    } else {
      return reply(resultNorm.message);
    }
  } catch (e) {
    console.error('Erro ao normalizar áudio:', e);
    return reply("❌ Erro ao processar o áudio!");
  }
  return true;
}

export { AUDIO_EDIT_ALIASES };
