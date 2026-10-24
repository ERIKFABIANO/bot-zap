import fs from 'fs';

const SELF_CONTAINED_ANTI_COMMANDS = new Set(['antilinkgp', 'antilinkcanal', 'antilinkch', 'antilinksoft', 'antiporn', 'antigore']);

export async function handleGroupSelfContainedAntiCommand(command, context) {
  if (!SELF_CONTAINED_ANTI_COMMANDS.has(command)) return false;
  const { isGroup, isGroupAdmin, isBotAdmin, from, reply, buildGroupFilePath } = context;

  if (command === 'antilinkgp') {
    try {
      if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
      if (!isGroupAdmin) return reply("você precisa ser adm 💔");
      if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
      const groupFilePath = buildGroupFilePath(from);
      let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
        antilinkgp: false
      };

      groupData.antilinkgp = !groupData.antilinkgp;
      fs.writeFileSync(groupFilePath, JSON.stringify(groupData));
      const message = groupData.antilinkgp ? `✅ *Antilinkgp foi ativado com sucesso!*\n\nAgora, se alguém enviar links de outros grupos, será banido automaticamente. Mantenha o grupo seguro! 🛡️` : `✅ *Antilinkgp foi desativado.*\n\nLinks de outros grupos não serão mais bloqueados. Use com cuidado! ⚠️`;
      reply(`${message}`);
    } catch (e) {
      console.error(e);
      reply("ocorreu um erro 💔");
    }
    return true;
  }

  if (command === 'antilinkcanal' || command === 'antilinkch') {
    try {
      if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
      if (!isGroupAdmin) return reply("você precisa ser adm 💔");
      if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
      const groupFilePath = buildGroupFilePath(from);
      let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
        antilinkcanal: false
      };

      groupData.antilinkcanal = !groupData.antilinkcanal;
      fs.writeFileSync(groupFilePath, JSON.stringify(groupData));
      const message = groupData.antilinkcanal ? `✅ *Antilinkcanal foi ativado com sucesso!*\n\nAgora, se alguém enviar links de canais do WhatsApp, será banido automaticamente. Mantenha o grupo seguro! 🛡️` : `✅ *Antilinkcanal foi desativado.*\n\nLinks de canais não serão mais bloqueados. Use com cuidado! ⚠️`;
      reply(`${message}`);
    } catch (e) {
      console.error(e);
      reply("ocorreu um erro 💔");
    }
    return true;
  }

  if (command === 'antilinksoft') {
    try {
      if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
      if (!isGroupAdmin) return reply("você precisa ser adm 💔");
      const groupFilePath = buildGroupFilePath(from);
      let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
        antilinksoft: false
      };

      groupData.antilinksoft = !groupData.antilinksoft;
      fs.writeFileSync(groupFilePath, JSON.stringify(groupData));
      const message = groupData.antilinksoft ? `✅ *Antilinksoft foi ativado com sucesso!*\n\nAgora, se alguém enviar links, a mensagem será apagada automaticamente (sem banir o usuário).` : `✅ *Antilinksoft foi desativado.*\n\nLinks não serão mais bloqueados.`;
      reply(`${message}`);
    } catch (e) {
      console.error(e);
      reply("ocorreu um erro 💔");
    }
    return true;
  }

  if (command === 'antiporn') {
    try {
      if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
      if (!isGroupAdmin) return reply("você precisa ser adm 💔");
      if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
      const groupFilePath = buildGroupFilePath(from);
      let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
        antiporn: false
      };

      groupData.antiporn = !groupData.antiporn;
      fs.writeFileSync(groupFilePath, JSON.stringify(groupData));
      const message = groupData.antiporn ? `✅ *Antiporn foi ativado com sucesso!*\n\nAgora, se alguém enviar conteúdo adulto (NSFW), será banido automaticamente. Mantenha o grupo seguro e adequado! 🛡️` : `✅ *Antiporn foi desativado.*\n\nConteúdo adulto não será mais bloqueado. Use com responsabilidade! ⚠️`;
      reply(`${message}`);
    } catch (e) {
      console.error(e);
      reply("ocorreu um erro 💔");
    }
    return true;
  }

  if (command === 'antigore') {
    try {
      if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
      if (!isGroupAdmin) return reply("você precisa ser adm 💔");
      if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
      const groupFilePath = buildGroupFilePath(from);
      let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
        antigore: false
      };

      groupData.antigore = !groupData.antigore;
      fs.writeFileSync(groupFilePath, JSON.stringify(groupData));
      const message = groupData.antigore ? `✅ *Antigore foi ativado com sucesso!*\n\nAgora, se alguém enviar conteúdo gore, será banido automaticamente. Mantenha o grupo seguro e saudável! 🛡️` : `✅ *Antigore foi desativado.*\n\nConteúdo gore não será mais bloqueado. Use com cuidado! ⚠️`;
      reply(`${message}`);
    } catch (e) {
      console.error(e);
      reply("ocorreu um erro 💔");
    }
    return true;
  }

  return false;
}

export { SELF_CONTAINED_ANTI_COMMANDS };
