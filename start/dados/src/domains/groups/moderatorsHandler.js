import fs from 'fs';

const MODERATOR_COMMANDS = new Set(['addmod', 'delmod', 'listmods', 'modlist', 'grantmodcmd', 'addmodcmd', 'revokemodcmd', 'delmodcmd', 'listmodcmds']);
const normalizeCommand = (value, prefix) => value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replaceAll(prefix, '');

export async function handleModeratorCommand(command, context) {
  if (!MODERATOR_COMMANDS.has(command)) return false;
  const { isGroup, isGroupAdmin, groupData, groupName, groupFile, menc_os2, q, prefix, reply, getUserName } = context;
  try {
    if (!isGroup) return reply('Este comando só funciona em grupos.');
    if (command === 'listmods' || command === 'modlist') {
      if (groupData.moderators.length === 0) return reply('🛡️ Não há moderadores definidos para este grupo.');
      let message = `🛡️ *Moderadores do Grupo ${groupName}* 🛡️\n\n`;
      const mentions = [];
      groupData.moderators.forEach((jid) => { message += `➥ @${getUserName(jid)}\n`; mentions.push(jid); });
      await reply(message, { mentions });
      return true;
    }
    if (command === 'listmodcmds') {
      if (groupData.allowedModCommands.length === 0) return reply('🔧 Nenhum comando específico permitido para moderadores neste grupo.');
      let message = `🔧 *Comandos Permitidos para Moderadores em ${groupName}* 🔧\n\n`;
      groupData.allowedModCommands.forEach((allowed) => { message += `➥ ${prefix}${allowed}\n`; });
      await reply(message);
      return true;
    }
    if (!isGroupAdmin) {
      const action = command === 'addmod' ? 'adicionar moderadores' : command === 'delmod' ? 'remover moderadores' : 'gerenciar permissões de moderador';
      return reply(`Apenas administradores podem ${action}.`);
    }
    if (command === 'addmod' || command === 'delmod') {
      if (!menc_os2) return reply(command === 'addmod' ? `Marque o usuário que deseja promover a moderador. Ex: ${prefix}addmod @usuario` : `Marque o usuário que deseja remover de moderador. Ex: ${prefix}delmod @usuario`);
      const index = groupData.moderators.indexOf(menc_os2);
      if (command === 'addmod') {
        if (index !== -1) return reply(`@${getUserName(menc_os2)} já é um moderador.`, { mentions: [menc_os2] });
        groupData.moderators.push(menc_os2);
        fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
        await reply(`✅ @${getUserName(menc_os2)} foi promovido a moderador do grupo!`, { mentions: [menc_os2] });
      } else {
        if (index === -1) return reply(`@${getUserName(menc_os2)} não é um moderador.`, { mentions: [menc_os2] });
        groupData.moderators.splice(index, 1);
        fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
        await reply(`✅ @${getUserName(menc_os2)} não é mais um moderador do grupo.`, { mentions: [menc_os2] });
      }
      return true;
    }
    const adding = command === 'grantmodcmd' || command === 'addmodcmd';
    if (!q) return reply(adding ? `Por favor, especifique o comando para permitir aos moderadores. Ex: ${prefix}grantmodcmd ban` : `Por favor, especifique o comando para proibir aos moderadores. Ex: ${prefix}revokemodcmd ban`);
    const target = normalizeCommand(q, prefix);
    const index = groupData.allowedModCommands.indexOf(target);
    if (adding) {
      if (index !== -1) return reply(`Comando "${target}" já está permitido para moderadores.`);
      groupData.allowedModCommands.push(target);
      fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
      await reply(`✅ Moderadores agora podem usar o comando: ${prefix}${target}`);
    } else {
      if (index === -1) return reply(`Comando "${target}" não estava permitido para moderadores.`);
      groupData.allowedModCommands.splice(index, 1);
      fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
      await reply(`✅ Moderadores não podem mais usar o comando: ${prefix}${target}`);
    }
  } catch (error) {
    const labels = { addmod: 'adicionar moderador', delmod: 'remover moderador', listmods: 'listar moderadores', modlist: 'listar moderadores', grantmodcmd: 'permitir comando para moderadores', addmodcmd: 'permitir comando para moderadores', revokemodcmd: 'proibir comando para moderadores', delmodcmd: 'proibir comando para moderadores', listmodcmds: 'listar comandos de moderadores' };
    console.error(`Erro no comando ${command}:`, error);
    await reply(`Ocorreu um erro ao ${labels[command]} 💔`);
  }
  return true;
}

export { MODERATOR_COMMANDS };
