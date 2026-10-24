// Comandos: debater/debate — gerador de argumentos via IA.
// Extraído literalmente de legacyDispatcher.js (case 'debater'/'debate'), sem mudança de comportamento.
//
// ATENÇÃO (bug pré-existente, preservado deliberadamente): assim como em horoscopeHandler.js,
// o código original referencia `KeyCog`, que nunca é declarada em nenhum lugar do projeto.
// Quando `ia` é truthy, `!KeyCog` lança ReferenceError. Não corrigido, apenas preservado.

export const DEBATE_ALIASES = ['debater', 'debate'];

export async function handleDebateCommand(command, context) {
  if (!DEBATE_ALIASES.includes(command)) return false;

  const { iaExpanded, ia, q, prefix, reply } = context;

  if (!iaExpanded) { reply("Sistema de debate temporariamente indisponível."); return true; }
  if (!ia || !KeyCog) { reply("❌ Sistema de IA não disponível no momento."); return true; }
  if (!q) { reply(`💬 *Debater*\n\nUso: ${prefix}debater <tema>\n\nExemplo: ${prefix}debater redes sociais fazem bem ou mal`); return true; }

  reply("💬 Analisando argumentos...");

  // Função wrapper para a IA
  const aiFunctionDebate = (prompt) => {
    return ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null)
      .then(response => response?.data?.choices?.[0]?.message?.content || '');
  };

  iaExpanded.generateDebate(q, aiFunctionDebate, prefix).then(resultDebate => {
    reply(resultDebate.message);
  }).catch(err => {
    reply('❌ Erro ao gerar debate. Tente novamente!');
  });

  return true;
}
