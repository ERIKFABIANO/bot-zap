// Comando: wikipedia — busca resumo na Wikipédia (PT, fallback EN).
// Extraído literalmente de legacyDispatcher.js (case 'wikipedia'), sem mudança de comportamento.

export const WIKIPEDIA_ALIASES = ['wikipedia'];

export async function handleWikipediaCommand(command, context) {
  if (!WIKIPEDIA_ALIASES.includes(command)) return false;

  const { q, prefix, reply, axios, nazu, from, info } = context;

  if (!q) {
    reply(`📚 O que você quer pesquisar na Wikipédia? Me diga o termo após o comando ${prefix}wikipedia! 😊`);
    return true;
  }
  reply("📚 Consultando a Wikipédia... Só um instante! ⏳");
  try {
    let found = false;
    try {
      const respPT = await axios.get(`https://pt.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(q)}`);
      if (respPT.data && respPT.data.extract) {
        const {
          title,
          extract,
          content_urls,
          thumbnail
        } = respPT.data;
        const link = content_urls?.desktop?.page || '';
        const thumbUrl = thumbnail?.source || '';
        let mensagem = `📖✨ *Encontrei isso na Wikipédia (PT):*\n\n*${title || q}*\n\n${extract}\n\n`;
        if (link) {

          mensagem += `🔗 *Saiba mais:* ${link}\n`;
        }
        if (thumbUrl) {
          await nazu.sendMessage(from, {
            image: {
              url: thumbUrl
            },
            caption: mensagem
          }, {
            quoted: info
          });
        } else {
          await reply(mensagem);
        }

        found = true;
      }
    } catch (err) {
      console.log("Busca PT falhou, tentando EN...");
    }
    if (!found) {
      try {
        const respEN = await axios.get(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(q)}`);
        if (respEN.data && respEN.data.extract) {
          const {
            title,
            extract,
            content_urls,
            thumbnail
          } = respEN.data;
          const link = content_urls?.desktop?.page || '';
          const thumbUrl = thumbnail?.source || '';
          let mensagem = `📖✨ *Encontrei isso na Wikipédia (EN):*\n\n*${title || q}*\n\n${extract}\n\n`;
          if (link) {

            mensagem += `🔗 *Saiba mais:* ${link}\n`;
          }
          if (thumbUrl) {
            await nazu.sendMessage(from, {
              image: {
                url: thumbUrl
              },
              caption: mensagem
            }, {
              quoted: info
            });
          } else {
            await reply(mensagem);
          }

          found = true;
        }
      } catch (err) {
        console.log("Busca EN também falhou.");
      }
    }
    if (!found) {
      await reply("Awnn... 🥺 Não consegui encontrar nada sobre isso na Wikipédia... Tente uma palavra diferente, talvez? 💔");
    }
  } catch (e) {
    console.error("Erro ao buscar na Wikipédia:", e);
    await reply("📚 Erro ao acessar a Wikipédia no momento. Tente novamente mais tarde.");
  }

  return true;
}
