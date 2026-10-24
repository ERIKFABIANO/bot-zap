import fs from 'fs';

const TOGGLE_ANTI_COMMANDS = new Set(['antilinkhard', 'antibotao', 'antibtn', 'antistatus', 'antidelete', 'antidoc', 'antiloc', 'antifig']);

export async function handleGroupToggleAntiCommand(command, context) {
  if (!TOGGLE_ANTI_COMMANDS.has(command)) return false;
  const { isGroup, isGroupAdmin, isBotAdmin, groupData, groupFile, reply, writeJsonFile, optimizer, from } = context;

  if (command === 'antilinkhard') {
    try {
      if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
      if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
      if (!isBotAdmin) return reply("Eu preciso ser adm para isso 💔");
      groupData.antilinkhard = !groupData.antilinkhard;
      fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
      await reply(`✅ Antilinkhard ${groupData.antilinkhard ? 'ativado' : 'desativado'}! Qualquer link enviado resultará em banimento.`);
    } catch (e) {
      console.error(e);
      await reply("Ocorreu um erro 💔");
    }
    return true;
  }

  if (command === 'antibotao' || command === 'antibtn') {
    try {
      if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
      if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
      if (!isBotAdmin) return reply("Eu preciso ser adm para isso 💔");
      groupData.antibtn = !groupData.antibtn;
      fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
      await reply(`✅ Anti Botão ${groupData.antibtn ? 'ativado' : 'desativado'}!`);
    } catch (e) {
      console.error(e);
      await reply("Ocorreu um erro 💔");
    }
    return true;
  }

  if (command === 'antistatus') {
    try {
      if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
      if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
      if (!isBotAdmin) return reply("Eu preciso ser adm para isso 💔");

      groupData.antistatus = !groupData.antistatus;
      fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
      await reply(`✅ Anti Status ${groupData.antistatus ? 'ativado' : 'desativado'}!`);
    } catch (e) {
      console.error(e);
      await reply("Ocorreu um erro 💔");
    }
    return true;
  }

  if (command === 'antidelete') {
    try {
      if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
      if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
      if (!isBotAdmin) return reply("Eu preciso ser adm para isso 💔");

      groupData.antidel = !groupData.antidel;
      fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
      await reply(`✅ Antidelete ${groupData.antidel ? 'ativado' : 'desativado'}!`);
    } catch (e) {
      console.error(e);
      await reply("Ocorreu um erro 💔");
    }
    return true;
  }

  if (command === 'antidoc') {
    try {
      if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
      if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
      if (!isBotAdmin) return reply("Eu preciso ser adm para isso 💔");

      groupData.antidoc = !groupData.antidoc;
      fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
      await reply(`✅ Antidoc ${groupData.antidoc ? 'ativado' : 'desativado'}! Documentos enviados resultarão em banimento.`);
    } catch (e) {
      console.error(e);
      await reply("Ocorreu um erro 💔");
    }
    return true;
  }

  if (command === 'antiloc') {
    try {
      if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
      if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
      if (!isBotAdmin) return reply("Eu preciso ser adm para isso 💔");

      groupData.antiloc = !groupData.antiloc;
      writeJsonFile(groupFile, groupData);
      // Otimização: Invalida cache quando groupData é salvo
      if (isGroup) {
        optimizer.invalidateGroup(from);
      }
      await reply(`✅ Antiloc ${groupData.antiloc ? 'ativado' : 'desativado'}! Localizações enviadas resultarão em banimento.`);
    } catch (e) {
      console.error(e);
      await reply("Ocorreu um erro 💔");
    }
    return true;
  }

  if (command === 'antifig') {
    try {
      if (!isGroup) return reply("Este comando só funciona em grupos.");
      if (!isGroupAdmin) return reply("Apenas administradores podem gerenciar o antifig.");

      groupData.antifig = groupData.antifig || {};

      groupData.antifig.enabled = !groupData.antifig.enabled;
      fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
      const status = groupData.antifig.enabled ? "ativado" : "desativado";
      await reply(`✅ Antifig ${status}! Figurinhas ${groupData.antifig.enabled ? "serão apagadas e o remetente receberá advertências" : "agora são permitidas"}.`);
    } catch (e) {
      console.error('Erro no comando antifig:', e);
      await reply("Ocorreu um erro ao gerenciar o antifig 💔");
    }
    return true;
  }

  return false;
}

export { TOGGLE_ANTI_COMMANDS };
