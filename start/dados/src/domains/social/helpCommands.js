/** Textos de ajuda históricos do domínio Social/Tinder. */
const HELP_MESSAGES = Object.freeze({
  ajuda_perfilnome: "📝 *COMO ALTERAR SEU NOME NO TINDER:*\n\nPara mudar seu nome de exibição no Tinder do grupo, envie:\n👉 *!perfil editar nome (seu novo nome)*\n\n*Exemplo:*\n!perfil editar nome Lucas Silva",
  ajuda_perfilidade: "🎂 *COMO ALTERAR SUA IDADE NO TINDER (EXCLUSIVO +18):*\n\nPara atualizar sua idade no perfil, envie:\n👉 *!perfil editar idade (sua idade)*\n\n🔞 *Aviso:* O Tinder é exclusivo para maiores de 18 anos! Digite uma idade igual ou superior a 18.\n\n*Exemplo:*\n!perfil editar idade 22",
  ajuda_perfilcidade: "📍 *COMO ALTERAR SUA CIDADE NO TINDER:*\n\nPara informar ou mudar sua cidade, envie:\n👉 *!perfil editar cidade (nome da sua cidade)*\n\n*Exemplo:*\n!perfil editar cidade São Paulo - SP",
  ajuda_perfilbio: "📝 *COMO ALTERAR SUA BIOGRAFIA NO TINDER:*\n\nPara escrever uma descrição sobre você no perfil, envie:\n👉 *!perfil editar bio (seu texto)*\n\n*Exemplo:*\n!perfil editar bio Amante de jogos, música e conversas boas!",
  ajuda_perfilstatus: "💍 *COMO ALTERAR SEU STATUS DE RELACIONAMENTO:*\n\nPara atualizar seu status de relacionamento, envie:\n👉 *!perfil editar status (solteiro/namorando/etc)*\n\n*Exemplo:*\n!perfil editar status Solteiro(a)",
  ajuda_perfilfoto: "🖼️ *COMO ALTERAR A FOTO DO SEU PERFIL:*\n\nEnvie ou responda a uma imagem com a legenda:\n👉 *!perfil editar foto*\n\nA foto será definida como imagem oficial do seu perfil no Tinder!",
  ajuda_seguir: "💘 *COMO DAR CRUSH / SEGUIR ALGUÉM:*\n\nPara dar um Crush ou seguir um membro, você deve marcar a pessoa:\n👉 *!seguir @usuario*\n\n*Exemplo:*\n!seguir @5511999999999\n\n💡 *Dica:* Você também pode responder à mensagem da pessoa digitando apenas *!seguir*",
  ajuda_pararseguir: "💔 *COMO PARAR DE SEGUIR ALGUÉM:*\n\nPara remover um crush ou deixar de seguir alguém, mencione o membro:\n👉 *!pararseguir @usuario*\n\n*Exemplo:*\n!pararseguir @5511999999999",
  ajuda_removerperfil: "🚫 *COMO REMOVER UM PERFIL (DONO/ADMIN):*\n\nPara excluir o perfil de um membro específico, mencione a pessoa:\n👉 *!removerperfil @usuario*\n\n*Exemplo:*\n!removerperfil @5511999999999"
});

export async function handleSocialHelpCommand(command, reply) {
  const message = HELP_MESSAGES[command];
  if (!message) return false;
  await reply(message);
  return true;
}

export const SOCIAL_HELP_COMMANDS = Object.freeze(Object.keys(HELP_MESSAGES));
