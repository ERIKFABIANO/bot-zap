const ENTRETENIMENTO_MENU_COMMANDS = new Set([
  'menuentretenimento', 'menugv', 'gv', 'gvstream', 'gvcinema', 'gvflix',
  'superflix', 'entretenimento', 'menuflix', 'menuentreter', 'streaming',
  'cinema', 'flix'
]);

export async function handleEntretenimentoMenuCommand(command, context) {
  if (!ENTRETENIMENTO_MENU_COMMANDS.has(command)) return false;

  const { menuEntretenimento, prefix, nomebot, pushname, sendInteractiveWithRetry, nazu, from, info, reply } = context;

  try {
    const menuData = await menuEntretenimento(prefix, nomebot, pushname);
    await sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: menuData.text },
        footer: { text: menuData.footer },
        header: { title: '🍿 GAMEVERSE STREAMING', hasMediaAttachment: false },
        nativeFlowMessage: {
          messageVersion: 1,
          buttons: menuData.interactiveButtons
        }
      }
    }, { quoted: info });
  } catch (e) {
    console.error('Erro no menuentretenimento:', e);
    await reply('❌ Ocorreu um erro ao carregar o Menu de Entretenimento Gameverse.');
  }

  return true;
}

export { ENTRETENIMENTO_MENU_COMMANDS };
