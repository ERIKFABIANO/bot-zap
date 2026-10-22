/** Textos de ajuda históricos do domínio Mobile Legends. */
const HELP_MESSAGES = Object.freeze({
  ajuda_mlbbheroi: "🦸 *COMO VER INFORMAÇÕES DE UM HERÓI MLBB:*\n\nPara consultar atributos e habilidades de um herói de Mobile Legends, envie:\n👉 *!mlbbheroi (nome do herói)*\n\n*Exemplo:*\n!mlbbheroi Alucard\n!mlbbheroi Fanny",
  ajuda_mlbbbuild: "⚔️ *COMO VER BUILDS RECOMENDADAS NO MLBB:*\n\nPara ver a melhor build de itens para um herói, envie:\n👉 *!mlbbbuild (nome do herói)*\n\n*Exemplo:*\n!mlbbbuild Chou\n!mlbbbuild Ling",
  ajuda_mlbbemblema: "🛡️ *COMO VER EMBLEMAS DE UM HERÓI:*\n\nPara consultar os emblemas e talentos ideais de um herói, envie:\n👉 *!mlbbemblema (nome do herói)*\n\n*Exemplo:*\n!mlbbemblema Gusion",
  ajuda_mlbbcounter: "💥 *COMO CONSULTAR COUNTERS NO MLBB:*\n\nPara saber quais heróis são fortes contra outro, envie:\n👉 *!mlbbcounter (nome do herói)*\n\n*Exemplo:*\n!mlbbcounter Wanwan",
  ajuda_mlbbdicas: "💡 *COMO CONSULTAR DICAS DE JOGO NO MLBB:*\n\nPara receber estratégias de rotação e posicionamento, envie:\n👉 *!mlbbdicas (nome do herói ou rota)*\n\n*Exemplo:*\n!mlbbdicas Hayabusa",
  ajuda_mlbbcombo: "⚡ *COMO CONSULTAR COMBOS DE HABILIDADES:*\n\nPara ver a sequência correta de combos de um herói, envie:\n👉 *!mlbbcombo (nome do herói)*\n\n*Exemplo:*\n!mlbbcombo Kagura",
  ajuda_draftfacil: "🤖 *COMO USAR O DRAFT FÁCIL IA NO MLBB:*\n\nPara analisar partidas e counters 1v1 com Inteligência Artificial, envie:\n👉 *!draftfacil (herói inimigo vs seu herói)*\n\n*Exemplo:*\n!draftfacil Fanny vs Khufra",
  ajuda_drafttime: "🤖 *COMO ANALISAR DRAFT DE TIME COMPLETO:*\n\nPara analisar a composição de 5 heróis do seu time, envie:\n👉 *!drafttime (herói1, herói2, herói3, herói4, herói5)*\n\n*Exemplo:*\n!drafttime Tigreal, Granger, Chou, Pharsa, Paquito",
  ajuda_mlbbrecrutar: "📢 *COMO ANUNCIAR VAGAS / RECRUTAR SQUAD:*\n\nPara divulgar uma vaga de squad no grupo, envie:\n👉 *!mlbbrecrutar (rota desejada + requisitos)*\n\n*Exemplo:*\n!mlbbrecrutar Precisa-se de Jungler Mythic para Squad!",
  ajuda_mlbbrank: "🎖️ *COMO ATUALIZAR SEU ELO NO MLBB:*\n\nPara atualizar seu elo atual no sistema, envie:\n👉 *!mlbbrank (seu elo atual)*\n\n*Exemplo:*\n!mlbbrank Mítico Glória 50 estrelas",
  ajuda_mlbbwinrate: "📈 *COMO ATUALIZAR SEU WIN RATE (%):*\n\nPara registrar sua taxa de vitórias no perfil, envie:\n👉 *!mlbbwinrate (sua %)*\n\n*Exemplo:*\n!mlbbwinrate 65%"
});

export async function handleMlbbHelpCommand(command, reply) {
  const message = HELP_MESSAGES[command];
  if (!message) return false;
  await reply(message);
  return true;
}
