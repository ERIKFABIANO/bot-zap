const BOT_MAINTENANCE_ALIASES = new Set(['reiniciar', 'restart', 'reboot']);

export async function handleBotMaintenanceCommand(command, context) {
  if (!BOT_MAINTENANCE_ALIASES.has(command)) return false;
  const { isOwner, reply } = context;

  if (!isOwner) return reply("🚫 Apenas o Dono principal pode reiniciar o bot!");

  reply(`🔄 *REINICIANDO O BOT...*

⏸️ Pausando processamento de mensagens...
🔄 O bot voltará online em alguns segundos!`).then(() => {
    // Pausa o processamento de mensagens
    return import('../../connect.js');
  }).then((messageQueueModule) => {
    if (messageQueueModule.messageQueue && typeof messageQueueModule.messageQueue.pause === 'function') {
      messageQueueModule.messageQueue.pause();
    }

    // Aguarda 2 segundos para garantir que a mensagem foi enviada
    setTimeout(() => {
      console.log('[RESTART] Reiniciando bot via comando...');
      process.exit(0); // Exit code 0 indica reinício intencional
    }, 2000);
  }).catch((e) => {
    console.error("Erro no comando reiniciar:", e);
    reply(`❌ Erro ao tentar reiniciar: ${e.message}`);
  });

  return true;
}

export { BOT_MAINTENANCE_ALIASES };
