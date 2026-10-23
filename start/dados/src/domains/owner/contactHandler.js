const OWNER_CONTACT_COMMANDS = new Set(['falarcomdono', 'donobot', 'contatodono']);

/**
 * Compatibility handler extracted from the legacy dispatcher. It deliberately
 * keeps aliases and reply text identical while removing a self-contained
 * owner-contact concern from the 34k-line switch.
 */
export async function handleOwnerContactCommand(command, { config, reply }) {
  if (!OWNER_CONTACT_COMMANDS.has(String(command || '').toLowerCase())) return false;

  const ownerNumber = config.numerodono || '5516993563248';
  const ownerName = config.nomedono || 'Dono do Bot';
  const cleanNum = ownerNumber.replace(/[^\d]/g, '');
  const ownerMsg = `📞 *CONTATO DO DONO DO BOT* 📞\n\n` +
    `👤 *Nome:* ${ownerName}\n` +
    `📱 *Número:* +${cleanNum}\n` +
    `💬 *Link Direto WhatsApp:* https://wa.me/${cleanNum}\n\n` +
    `💖 Qualquer dúvida ou suporte para renovação manual, entre em contato pelo link acima!`;

  await reply(ownerMsg);
  return true;
}

export { OWNER_CONTACT_COMMANDS };
