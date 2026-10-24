// Comandos: instagram/igdl/ig/instavideo/igstory — download do Instagram.
// Extraído literalmente de legacyDispatcher.js, sem mudança de comportamento.

export const INSTAGRAM_ALIASES = ['instagram', 'igdl', 'ig', 'instavideo', 'igstory'];

export async function handleInstagramCommand(command, context) {
  if (!INSTAGRAM_ALIASES.includes(command)) return false;

  const { q, prefix, reply, igdl, nazu, from, info } = context;

  try {
    if (!q) {
      reply(`Digite um link do Instagram.\n> Ex: ${prefix}${command} https://www.instagram.com/reel/DFaq_X7uoiT/?igsh=M3Q3N2ZyMWU1M3Bo`);
      return true;
    }

    // Verificar se tem API key


    reply('Aguarde um momentinho... ☀️');
    igdl.dl(q)
      .then(async (datinha) => {
        if (!datinha.ok) return reply(datinha.msg);

        for (const item of datinha.data) {
          await nazu.sendMessage(from, {
            [item.type]: item.buff
          }, {
            quoted: info
          });
        }
      })
      .catch(async (e) => {
        console.error('Erro no comando Instagram (promise):', e);
        reply("❌ Ocorreu um erro ao processar sua solicitação. Por favor, tente novamente mais tarde.");
      });
    return true;
  } catch (e) {
    console.error('Erro no comando Instagram:', e);
    reply("❌ Ocorreu um erro ao processar sua solicitação. Por favor, tente novamente mais tarde.");
  }

  return true;
}
