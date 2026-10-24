// Comandos: horoscopo/signo, signos — previsão por signo via IA.
// Extraído literalmente de legacyDispatcher.js (case 'horoscopo'/'signo'/'signos'), sem mudança de comportamento.
//
// ATENÇÃO (bug pré-existente, preservado deliberadamente): o código original referencia uma
// variável `KeyCog` que NUNCA é declarada em nenhum lugar do projeto (confirmado via grep).
// Quando `ia` é truthy, `!KeyCog` lança ReferenceError (variável não declarada), interrompendo
// o comando com erro não tratado. Isso já acontecia antes desta extração — não foi corrigido,
// apenas preservado byte-a-byte (a referência livre a `KeyCog` abaixo é intencional).

export const HOROSCOPE_ALIASES = ['horoscopo', 'signo', 'signos'];

export async function handleHoroscopeCommand(command, context) {
  if (!HOROSCOPE_ALIASES.includes(command)) return false;

  const { iaExpanded, ia, args, prefix, reply } = context;

  if (command === 'horoscopo' || command === 'signo') {
    if (!iaExpanded) { reply("Sistema de horóscopo temporariamente indisponível."); return true; }
    if (!ia || !KeyCog) { reply("❌ Sistema de IA não disponível no momento."); return true; }

    const signoHoroscopo = args[0]?.toLowerCase();
    if (!signoHoroscopo) {
      reply(`🔮 *Horóscopo - Signos*

${prefix}horoscopo <signo>

*Signos disponíveis:*
♈ Áries | ♉ Touro | ♊ Gêmeos
♋ Câncer | ♌ Leão | ♍ Virgem
♎ Libra | ♏ Escorpião | ♐ Sagitário
♑ Capricórnio | ♒ Aquário | ♓ Peixes`);
      return true;
    }

    reply("🔮 Consultando as estrelas...");

    // Função wrapper para a IA
    const aiFunctionHoroscope = (prompt) => {
      return ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null)
        .then(response => response?.data?.choices?.[0]?.message?.content || '');
    };

    iaExpanded.generateHoroscope(signoHoroscopo, aiFunctionHoroscope, prefix).then(resultHoroscope => {
      reply(resultHoroscope.message);
    }).catch(err => {
      reply('❌ Erro ao gerar horóscopo. Tente novamente!');
    });
    return true;
  }

  // command === 'signos'
  reply(`🔮 *Signos do Zodíaco*

♈ *Áries* (21/03 - 19/04)
♉ *Touro* (20/04 - 20/05)
♊ *Gêmeos* (21/05 - 20/06)
♋ *Câncer* (21/06 - 22/07)
♌ *Leão* (23/07 - 22/08)
♍ *Virgem* (23/08 - 22/09)
♎ *Libra* (23/09 - 22/10)
♏ *Escorpião* (23/10 - 21/11)
♐ *Sagitário* (22/11 - 21/12)
♑ *Capricórnio* (22/12 - 19/01)
♒ *Aquário* (20/01 - 18/02)
♓ *Peixes* (19/02 - 20/03)

Use ${prefix}horoscopo <signo> para ver a previsão!`);
  return true;
}
