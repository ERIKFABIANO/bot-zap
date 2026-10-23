import fs from 'fs';

export async function handleMinimumCaptionCommand(command, context) {
  if (command !== 'minmessage') return false;
  const { isGroup, isGroupAdmin, args, prefix, groupData, groupFile, reply } = context;
  try {
    if (!isGroup) return reply('Este comando só funciona em grupos.');
    if (!isGroupAdmin) return reply('Apenas administradores podem configurar isso.');
    if (!args[0]) return reply(`Uso: ${prefix}minmessage <mínimo de dígitos> <ban/adv> ou ${prefix}minmessage off`);
    if (args[0].toLowerCase() === 'off') {
      delete groupData.minMessage;
      fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
      await reply('✅ Sistema de legenda mínima desativado.');
    } else {
      const minDigits = parseInt(args[0]);
      const action = args[1]?.toLowerCase();
      if (isNaN(minDigits) || minDigits < 1 || !['ban', 'adv'].includes(action)) return reply(`Formato inválido. Use: ${prefix}minmessage <número positivo> <ban/adv>`);
      groupData.minMessage = { minDigits, action };
      fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
      await reply(`✅ Configurado: Mínimo de ${minDigits} caracteres em legendas de fotos/vídeos. Ação em violação: ${action === 'ban' ? 'banir' : 'advertir'}.`);
    }
  } catch (error) {
    console.error('Erro no comando minmessage:', error);
    await reply('Ocorreu um erro ao configurar 💔');
  }
  return true;
}
