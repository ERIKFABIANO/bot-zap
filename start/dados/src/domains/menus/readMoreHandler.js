const READ_MORE_COMMANDS = new Set(['lermais', 'lermaismenus', 'menulermais']);

export async function handleReadMoreMenuCommand(command, context) {
  if (!READ_MORE_COMMANDS.has(command)) return false;
  const { isOwner, reply, isMenuLerMaisEnabled, setMenuLerMais } = context;
  try {
    if (!isOwner) {
      await reply('Este comando é apenas para o meu dono 💔');
      return true;
    }
    const newState = setMenuLerMais(!isMenuLerMaisEnabled());
    const statusMsg = newState
      ? '✅ *"Ler Mais" ATIVADO nos menus!*\n\n📱 Os menus agora exibem caracteres invisíveis no início, fazendo o WhatsApp mostrar "Ler mais".\n\n💡 Isso deixa os menus mais limpos na prévia da conversa.'
      : '❌ *"Ler Mais" DESATIVADO nos menus!*\n\n📱 Os menus não terão mais os caracteres invisíveis.\n\n💡 O conteúdo completo aparecerá direto sem precisar expandir.';
    await reply(statusMsg);
  } catch (error) {
    console.error('Erro no comando lermais:', error);
    await reply('❌ Ocorreu um erro ao alterar a configuração 💔');
  }
  return true;
}

export { READ_MORE_COMMANDS };
