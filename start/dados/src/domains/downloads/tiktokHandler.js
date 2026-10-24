// Comandos: tiktok/tiktokaudio/tiktokvideo/tiktoks/tiktoksearch/ttk/tkk — download/busca no TikTok.
// Extraído literalmente de legacyDispatcher.js, sem mudança de comportamento.

export const TIKTOK_ALIASES = ['tiktok', 'tiktokaudio', 'tiktokvideo', 'tiktoks', 'tiktoksearch', 'ttk', 'tkk'];

export async function handleTiktokCommand(command, context) {
  if (!TIKTOK_ALIASES.includes(command)) return false;

  const { q, prefix, reply, tiktok, nazu, from, info } = context;

  try {
    if (!q) {
      reply(`Digite um nome ou o link de um vídeo.\n> Ex: ${prefix}${command} Gato`);
      return true;
    }

    // Verificar se tem API key


    reply('Aguarde um momentinho... ☀️');
    let isTikTokUrl = q.includes('tiktok');
    const tiktokPromise = isTikTokUrl ? tiktok.dl(q) : tiktok.search(q);

    tiktokPromise
      .then(async (datinha) => {
        if (!datinha.ok) return reply(datinha.msg);

        for (const urlz of datinha.urls) {
          await nazu.sendMessage(from, {
            [datinha.type]: {
              url: urlz
            }
          }, {
            quoted: info
          });
        }

        if (datinha.audio) await nazu.sendMessage(from, {
          audio: {
            url: datinha.audio
          },
          mimetype: 'audio/mp4'
        }, {
          quoted: info
        });
      })
      .catch(async (e) => {
        console.error('Erro no comando TikTok (promise):', e);
        reply("❌ Ocorreu um erro ao processar sua solicitação. Por favor, tente novamente mais tarde.");
      });

    return true;
  } catch (e) {
    console.error('Erro no comando TikTok:', e);

    reply("❌ Ocorreu um erro ao processar sua solicitação. Por favor, tente novamente mais tarde.");
  }

  return true;
}
