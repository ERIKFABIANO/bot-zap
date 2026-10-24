const TOOLS_ALIASES = new Set([
  'encurtalink', 'tinyurl',
  'nick', 'gerarnick', 'nickgenerator',
  'printsite', 'ssweb'
]);

export async function handleToolsCommand(command, context) {
  if (!TOOLS_ALIASES.has(command)) return false;
  const { q, reply, prefix, axios, styleText, nazu, from, info } = context;

  if (command === 'encurtalink' || command === 'tinyurl') {
    try {
      if (!q) return reply(`❌️ *Forma incorreta, use está como exemplo:* ${prefix + command} https://instagram.com/Kimyy_`);
      const shortResponse = await axios.post("https://spoo.me/api/v1/shorten", {
        long_url: q,
        alias: `gameverse_${Math.floor(10000 + Math.random() * 90000)}`
      });
      reply(`✅ *Link encurtado com sucesso!*\n\n🔗 *Link curto:* ${shortResponse.data.short_url}\n📎 *Link original:* ${shortResponse.data.long_url}`);
    } catch (e) {
      console.error(e);
      await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
    }
    return true;
  }

  if (command === 'nick' || command === 'gerarnick' || command === 'nickgenerator') {
    try {
      if (!q) return reply(`🎮 *GERADOR DE NICK*\n\n📝 *Como usar:*\n• Digite o nick após o comando\n• Ex: ${prefix}nick gameverse`);
      var datzn;
      datzn = await styleText(q);
      await reply(datzn.join('\n'));
    } catch (e) {
      console.error(e);
      await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
    }
    return true;
  }

  // printsite / ssweb
  try {
    if (!q) return reply(`Cade o link?`);
    await nazu.sendMessage(from, {
      image: {
        url: `https://image.thum.io/get/fullpage/${q}`
      }
    }, {
      quoted: info
    });
  } catch (e) {
    console.error(e);
    await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
  }
  return true;
}

export { TOOLS_ALIASES };
