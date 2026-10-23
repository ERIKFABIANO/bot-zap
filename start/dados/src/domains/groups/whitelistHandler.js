const WHITELIST_COMMANDS = new Set(['wl.add', 'wladd', 'addwhitelist', 'wl.remove', 'wlremove', 'removewhitelist', 'wl.lista', 'wllist', 'listawhitelist', 'whitelistlista']);
const VALID_ANTIS = ['antilink', 'antilinkgp', 'antilinkhard', 'antilinksoft', 'antiporn', 'antistatus', 'antibtn', 'antidoc', 'antiloc', 'antifig'];

export async function handleWhitelistCommand(command, context) {
  if (!WHITELIST_COMMANDS.has(command)) return false;
  const { isGroup, isGroupAdmin, menc_os2, q, prefix, groupData, sender, persistGroupData, getUserName, reply } = context;
  try {
    if (!isGroup) return reply('Este comando só funciona em grupos.');
    const adding = ['wl.add', 'wladd', 'addwhitelist'].includes(command);
    const removing = ['wl.remove', 'wlremove', 'removewhitelist'].includes(command);
    if (adding || removing) {
      if (!isGroupAdmin) return reply(adding ? 'Apenas administradores podem adicionar usuários à whitelist.' : 'Apenas administradores podem remover usuários da whitelist.');
      if (!menc_os2) {
        if (adding) return reply(`📋 *Uso do comando:*\n${prefix}wl.add @usuario | anti1,anti2,anti3\n\n*Antis disponíveis:*\n${VALID_ANTIS.map((anti) => `• ${anti}`).join('\n')}\n\n*Exemplo:*\n${prefix}wl.add @usuario | antilink,antistatus,antiporn`);
        return reply(`⚠️ Marque o usuário que deseja remover da whitelist.\n\nEx: ${prefix}wl.remove @usuario`);
      }
      if (adding) {
        const parts = q.split('|').map((item) => item.trim());
        const antisString = parts.length > 1 ? parts[1] : parts[0];
        if (!antisString || antisString.length === 0) return reply(`⚠️ Especifique os antis após o |\n\n*Exemplo:*\n${prefix}wl.add @usuario | antilink,antistatus`);
        const antis = antisString.split(',').map((anti) => anti.trim().toLowerCase()).filter((anti) => anti.length > 0 && !anti.includes('@'));
        if (antis.length === 0) return reply('⚠️ Nenhum anti válido foi especificado. Use o formato: antilink,antistatus,antiporn');
        const invalidAntis = antis.filter((anti) => !VALID_ANTIS.includes(anti));
        if (invalidAntis.length > 0) return reply(`❌ Antis inválidos: ${invalidAntis.join(', ')}\n\n*Válidos:* ${VALID_ANTIS.join(', ')}`);
        groupData.adminWhitelist[menc_os2] = { antis, addedBy: sender, addedAt: new Date().toISOString() };
        persistGroupData();
        await reply(`✅ @${getUserName(menc_os2)} adicionado à whitelist!\n\n*Antis ignorados:*\n${antis.map((anti) => `• ${anti}`).join('\n')}`, { mentions: [menc_os2] });
      } else {
        if (!groupData.adminWhitelist[menc_os2]) return reply(`@${getUserName(menc_os2)} não está na whitelist.`, { mentions: [menc_os2] });
        delete groupData.adminWhitelist[menc_os2];
        persistGroupData();
        await reply(`✅ @${getUserName(menc_os2)} removido da whitelist!`, { mentions: [menc_os2] });
      }
      return true;
    }
    const entries = Object.entries(groupData.adminWhitelist || {});
    if (entries.length === 0) return reply('📋 Não há usuários na whitelist deste grupo.');
    let message = '📋 *Whitelist do Grupo*\n═══════════════════\n\n';
    const mentions = [];
    entries.forEach(([userId, data], index) => {
      mentions.push(userId);
      message += `${index + 1}. @${getUserName(userId)}\n   *Antis ignorados:*\n`;
      data.antis.forEach((anti) => { message += `   • ${anti}\n`; });
      message += `   *Adicionado em:* ${new Date(data.addedAt).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}\n\n`;
    });
    message += `═══════════════════\nTotal: ${entries.length} usuário(s)`;
    await reply(message, { mentions });
  } catch (error) {
    const label = ['wl.add', 'wladd', 'addwhitelist'].includes(command) ? 'adicionar à whitelist' : ['wl.remove', 'wlremove', 'removewhitelist'].includes(command) ? 'remover da whitelist' : 'listar whitelist';
    console.error(`Erro no comando ${command}:`, error);
    await reply(`❌ Ocorreu um erro ao ${label}.`);
  }
  return true;
}

export { VALID_ANTIS, WHITELIST_COMMANDS };
