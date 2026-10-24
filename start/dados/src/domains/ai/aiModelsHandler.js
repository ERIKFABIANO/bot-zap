// Comandos de consulta direta a modelos de IA simples: gemma, phi/phi3, qwen2.
// Extraído literalmente de legacyDispatcher.js (seção "INTELIGENCIA ARTIFICIAL"), sem mudança de comportamento.

export const AI_MODELS_ALIASES = ['gemma', 'phi', 'phi3', 'qwen2'];

const MODEL_CONFIG = {
  gemma: { model: 'google/gemma-7b', label: 'Gemma' },
  phi: { model: 'microsoft/phi-3-medium-4k-instruct', label: 'Phi' },
  phi3: { model: 'microsoft/phi-3-medium-4k-instruct', label: 'Phi' },
  qwen2: { model: 'qwen/qwen2-7b-instruct', label: 'Qwen2' },
};

export async function handleAiModelsCommand(command, context) {
  if (!AI_MODELS_ALIASES.includes(command)) return false;

  const { q, prefix, reply, ia, formatAIResponse } = context;
  const { model, label } = MODEL_CONFIG[command];

  if (!q) {
    reply(`🤔 Qual sua dúvida para o ${label}? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`);
    return true;
  }

  reply(`⏳ Só um segundinho, estou consultando o ${label}... ✨`).then(() => {
    ia.makeCognimaRequest(model, q, null).then((response) => {
      reply(formatAIResponse(response.data.choices[0].message.content));
    }).catch((e) => {
      console.error(`Erro na API ${label}:`, e);
      if (e.message && e.message.includes('API key inválida')) {
        reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.');
      } else {
        reply(`😓 Poxa, algo deu errado com o ${label}! Tente novamente em alguns instantes, tá? 🌈`);
      }
    });
  });

  return true;
}
