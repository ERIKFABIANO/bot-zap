import fs from 'fs';
import path from 'path';

const MENU_AUDIO_COMMANDS = new Set(['audiomenu', 'menuaudio', 'setmenuaudio']);

export async function handleMenuAudioCommand(command, context) {
  if (!MENU_AUDIO_COMMANDS.has(command)) return false;
  const { isOwner, q, info, prefix, reply, getFileBuffer, isMenuAudioEnabled, removeMenuAudio, setMenuAudio, mediaDirectory } = context;

  try {
    if (!isOwner) return reply('Este comando é apenas para o meu dono 💔');
    if (q && ['off', 'del', 'delete', 'remover'].includes(q.toLowerCase())) {
      if (!isMenuAudioEnabled()) return reply('ℹ️ Não há áudio configurado para o menu.');
      removeMenuAudio();
      return reply('✅ Áudio do menu removido com sucesso!\n\nO menu voltará a ser enviado sem áudio.');
    }

    const quoted = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
    const audioMsg = quoted?.audioMessage || info.message?.audioMessage;
    if (!audioMsg) {
      const statusMsg = isMenuAudioEnabled()
        ? `ℹ️ *Áudio do menu está ATIVO*\n\n🎵 Um áudio está configurado para ser enviado com o menu.\n\n📝 *Comandos disponíveis:*\n• ${prefix}${command} - Enviar/marcar áudio para configurar\n• ${prefix}${command} off - Remover o áudio\n• ${prefix}${command} del - Remover o áudio`
        : `❌ *Envie ou marque um áudio* com o comando: ${prefix}${command}\n\n🎵 Este áudio será enviado junto com o menu principal.\n\n💡 Para remover depois, use: ${prefix}${command} off`;
      return reply(statusMsg);
    }

    const audioBuffer = await getFileBuffer(audioMsg, 'audio');
    const audioPath = path.join(mediaDirectory, 'menu_audio.mp3');
    fs.writeFileSync(audioPath, audioBuffer);
    setMenuAudio(audioPath);
    await reply('✅ *Áudio do menu configurado com sucesso!*\n\n🎵 O áudio será enviado junto com o menu principal.\n\n' + `💡 Para remover, use: ${prefix}${command} off`);
  } catch (error) {
    console.error('Erro no comando audiomenu:', error);
    await reply('❌ Ocorreu um erro ao configurar o áudio do menu 💔');
  }
  return true;
}

export { MENU_AUDIO_COMMANDS };
