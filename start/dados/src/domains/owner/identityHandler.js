const OWNER_IDENTITY_COMMANDS = new Set(['dono', 'criador']);

export async function handleOwnerIdentityCommand(command, { numerodono, nomedono, reply }) {
  if (!OWNER_IDENTITY_COMMANDS.has(command)) return false;
  try {
    if (command === 'dono') {
      const number = numerodono ? String(numerodono).replace(/\D/g, '') : 'Não configurado';
      await reply(`╭━━━⊱ 👑 *DONO DO BOT* 👑 ⊱━━━╮\n│\n│ 👤 *Nome:* ${nomedono}\n│ 📱 *Contato:* wa.me/${number}\n│\n╰━━━━━━━━━━━━━━━━━━━━━━━━╯`);
    } else {
      await reply('╭━━━⊱ 👨‍💻 *CRIADOR* 👨‍💻 ⊱━━━╮\n│\n│ 💎 *Nome:* Kim\n│ 📱 *WhatsApp:* wa.me/553391967445\n│ 🌐 *GitHub:* github.com/Kimy\n│ 📸 *Instagram:* instagram.com/Kimyy_\n│\n╰━━━━━━━━━━━━━━━━━━━━━━━━╯');
    }
  } catch (error) {
    console.error(error);
    await reply('❌ Ocorreu um erro interno. Tente novamente em alguns minutos.');
  }
  return true;
}

export { OWNER_IDENTITY_COMMANDS };
