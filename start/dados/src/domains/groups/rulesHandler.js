import fs from 'fs';

const RULE_COMMANDS = new Set(['regras', 'addregra', 'addrule', 'delregra', 'delrule']);

export async function handleGroupRulesCommand(command, context) {
  if (!RULE_COMMANDS.has(command)) return false;
  const { isGroup, isGroupAdmin, groupData, groupName, groupFile, q, prefix, reply } = context;
  try {
    if (!isGroup) return reply('Este comando só funciona em grupos.');
    if (command === 'regras') {
      if (!groupData.rules || groupData.rules.length === 0) return reply('📜 Nenhuma regra definida para este grupo ainda.');
      let rulesMessage = `📜 *Regras do Grupo ${groupName}* 📜\n\n`;
      groupData.rules.forEach((rule, index) => { rulesMessage += `${index + 1}. ${rule}\n`; });
      await reply(rulesMessage);
      return true;
    }
    if (!isGroupAdmin) return reply(command === 'addregra' || command === 'addrule' ? 'Apenas administradores podem adicionar regras.' : 'Apenas administradores podem remover regras.');
    if (command === 'addregra' || command === 'addrule') {
      if (!q) return reply(`📝 Por favor, forneça o texto da regra. Ex: ${prefix}addregra Proibido spam.`);
      groupData.rules = groupData.rules || [];
      groupData.rules.push(q);
      fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
      await reply(`✅ Regra adicionada com sucesso!\n${groupData.rules.length}. ${q}`);
      return true;
    }
    if (!q || isNaN(parseInt(q))) return reply(`🔢 Por favor, forneça o número da regra a ser removida. Ex: ${prefix}delregra 3`);
    groupData.rules = groupData.rules || [];
    const ruleNumber = parseInt(q);
    if (ruleNumber < 1 || ruleNumber > groupData.rules.length) return reply(`❌ Número de regra inválido. Use ${prefix}regras para ver a lista. Atualmente existem ${groupData.rules.length} regras.`);
    const removedRule = groupData.rules.splice(ruleNumber - 1, 1);
    fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
    await reply(`🗑️ Regra "${removedRule}" removida com sucesso!`);
  } catch (error) {
    const labels = { regras: 'buscar as regras', addregra: 'adicionar a regra', addrule: 'adicionar a regra', delregra: 'remover a regra', delrule: 'remover a regra' };
    console.error(`Erro no comando ${command}:`, error);
    await reply(`Ocorreu um erro ao ${labels[command]} 💔`);
  }
  return true;
}

export { RULE_COMMANDS };
