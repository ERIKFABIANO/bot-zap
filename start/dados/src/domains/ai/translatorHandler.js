// Comando: tradutor/translator — traduz texto via IA.
// Extraído literalmente de legacyDispatcher.js (case 'tradutor'/'translator'), sem mudança de comportamento.

export const TRANSLATOR_ALIASES = ['tradutor', 'translator'];

export async function handleTranslatorCommand(command, context) {
  if (!TRANSLATOR_ALIASES.includes(command)) return false;

  const { q, prefix, reply, ia, formatAIResponse } = context;

  if (!q) {
    reply(`🌍 Quer traduzir algo? Me diga o idioma e o texto assim: ${prefix}${command} idioma | texto
Exemplo: ${prefix}tradutor inglês | Bom dia! 😊`);
    return true;
  }

  const partes = q.split('|');
  if (partes.length < 2) {
    reply(`Formato incorreto! 😅 Use: ${prefix}tradutor idioma | texto
Exemplo: ${prefix}tradutor espanhol | Olá mundo! ✨`);
    return true;
  }
  const idioma = partes[0].trim();
  const texto = partes.slice(1).join('|').trim();
  reply('Aguarde um momentinho... ☀️').then(() => {
    const prompt = `Traduza o seguinte texto para ${idioma}:\n\n${texto}\n\nForneça apenas a tradução, sem explicações adicionais.`;
    ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null).then((bahz) => {
      reply(`🌐✨ *Prontinho! Sua tradução para ${idioma.toUpperCase()} está aqui:*\n\n${formatAIResponse(bahz.data.choices[0].message.content)}`);
    }).catch((e) => {
      console.error("Erro ao traduzir texto:", e);
      reply("❌ Não foi possível realizar a tradução no momento. Tente novamente mais tarde.");
    });
  });

  return true;
}
