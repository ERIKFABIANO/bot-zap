import fs from 'fs';

const WELCOME_COMMANDS = new Set([
  'bemvindo', 'bv', 'boasvindas', 'welcome',
  'fotobv', 'welcomeimg',
  'fotosaida', 'fotosaiu', 'imgsaiu', 'exitimg',
  'antibanmarcar', 'protecaomarcar',
  'configsaida', 'textsaiu', 'legendasaiu', 'exitmsg',
  'saida', 'exit',
  'legendabv', 'textbv', 'welcomemsg'
]);

export async function handleWelcomeCommand(command, context) {
  if (!WELCOME_COMMANDS.has(command)) return false;
  const {
    isGroup, isGroupAdmin, isOwner, from, reply, buildGroupFilePath, writeJsonFile,
    groupData, q, prefix, prefixo, isQuotedImage, isImage, isImage: _isImage, info,
    getFileBuffer, pathz, __dirname,
    loadMassMentionConfig, saveMassMentionConfig, loadMassMentionLimit,
    MASS_MENTION_MAX_USES, MASS_MENTION_THRESHOLD, OWNER_ONLY_MESSAGE, AllgroupMembers,
    command: fullCommand
  } = context;

  if (command === 'bemvindo' || command === 'bv' || command === 'boasvindas' || command === 'welcome') {
    try {
      if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
      if (!isGroupAdmin) return reply("você precisa ser adm 💔");
      const groupFilePath = buildGroupFilePath(from);
      if (!groupData.bemvindo || groupData.bemvindo === undefined) {

        groupData.bemvindo = true;
      } else {

        groupData.bemvindo = !groupData.bemvindo;
      }
      writeJsonFile(groupFilePath, groupData);
      if (groupData.bemvindo) {
        await reply(`✅ *Boas-vindas ativadas!* Agora, novos membros serão recebidos com uma mensagem personalizada.\n📝 Para configurar a mensagem, use: *${prefixo}legendabv*`);
      } else {
        await reply('⚠️ *Boas-vindas desativadas!* O grupo não enviará mais mensagens para novos membros.');
      }
    } catch (e) {
      console.error(e);
      await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
    }
    return true;
  }

  if (command === 'fotobv' || command === 'welcomeimg') {
    {
      if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
      if (!isGroupAdmin) return reply("você precisa ser adm 💔");
      const modoPerfil = q.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
      const modosPerfil = ['banner', 'perfil', 'profile', 'avatar', 'foto', 'fotoperfil', 'pp'];
      try {
        if (!groupData.welcome) groupData.welcome = {};

        if (modosPerfil.includes(modoPerfil)) {
          groupData.welcome.image = 'perfil';
          writeJsonFile(buildGroupFilePath(from), groupData);
          await reply('✅ Boas-vindas configuradas para enviar a foto de perfil da pessoa que entrou.');
        } else if (isQuotedImage || isImage) {
          const imgMessage = isQuotedImage ? info.message.extendedTextMessage.contextInfo.quotedMessage.imageMessage : info.message.imageMessage;
          const media = await getFileBuffer(imgMessage, 'image');

          const localPath = pathz.join(__dirname, '..', 'midias', 'bemvindo', `${from}.jpg`);
          fs.mkdirSync(pathz.dirname(localPath), { recursive: true });
          fs.writeFileSync(localPath, media);

          groupData.welcome.image = 'local';
          writeJsonFile(buildGroupFilePath(from), groupData);
          await reply('✅ Foto fixa de boas-vindas salva localmente com sucesso!');
        } else {
          await reply(`❌ Envie/marque uma imagem ou use *${prefix}fotobv perfil* para enviar a foto da pessoa que entrar.`);
        }
      } catch (error) {
        console.error(error);
        reply("ocorreu um erro ao salvar a imagem localmente 💔");
      }
    }
    return true;
  }

  if (command === 'fotosaida' || command === 'fotosaiu' || command === 'imgsaiu' || command === 'exitimg') {
    {
      if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
      if (!isGroupAdmin) return reply("você precisa ser adm 💔");
      const modoPerfil = q.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
      const modosPerfil = ['banner', 'perfil', 'profile', 'avatar', 'foto', 'fotoperfil', 'pp'];
      try {
        if (!groupData.exit) groupData.exit = {};

        if (modosPerfil.includes(modoPerfil)) {
          groupData.exit.image = 'perfil';
          groupData.exit.enabled = true;
          writeJsonFile(buildGroupFilePath(from), groupData);
          await reply('✅ Saída configurada para enviar a foto de perfil da pessoa que saiu.');
        } else if (isQuotedImage || isImage) {
          const media = await getFileBuffer(isQuotedImage ? info.message.extendedTextMessage.contextInfo.quotedMessage.imageMessage : info.message.imageMessage, 'image');

          const localPath = pathz.join(__dirname, '..', 'midias', 'saiu', `${from}.jpg`);
          fs.mkdirSync(pathz.dirname(localPath), { recursive: true });
          fs.writeFileSync(localPath, media);

          groupData.exit.image = 'local';
          groupData.exit.enabled = true;
          writeJsonFile(buildGroupFilePath(from), groupData);
          await reply('✅ Foto fixa de saída salva localmente com sucesso!');
        } else {
          await reply(`❌ Envie/marque uma imagem ou use *${prefix}fotosaiu perfil* para enviar a foto da pessoa que saiu.`);
        }
      } catch (error) {
        console.error(error);
        reply("ocorreu um erro ao salvar a imagem localmente 💔");
      }
    }
    return true;
  }

  if (command === 'antibanmarcar' || command === 'protecaomarcar') {
    try {
      if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
      if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");

      const config = loadMassMentionConfig();
      const args = q.split(' ');
      const action = args[0]?.toLowerCase();

      if (action === 'on' || action === 'ativar' || action === '1') {
        if (!config[from]) config[from] = {};
        config[from].enabled = true;
        saveMassMentionConfig(config);
        reply(`✅ *Proteção Anti-Ban ativada!*\n\nComandos de marcação em massa (marcar, hidetag, etc) agora terão limite de ${MASS_MENTION_MAX_USES} usos a cada 5 horas neste grupo.\n\n💡 Isso ajuda a evitar banimento do número pela Meta em grupos com 150+ membros.`);
      } else if (action === 'off' || action === 'desativar' || action === '0') {
        if (config[from]) {
          config[from].enabled = false;
          saveMassMentionConfig(config);
          reply('✅ *Proteção Anti-Ban desativada!*\n\nComandos de marcação em massa voltaram ao normal.');
        } else {
          reply('❌ A proteção já está desativada.');
        }
      } else if (action === 'status' || action === 'ver') {
        const isEnabled = config[from]?.enabled || false;
        const memberCount = AllgroupMembers?.length || 0;
        let statusMsg = `📊 *Status da Proteção Anti-Ban*\n\n`;
        statusMsg += `🔒 Status: ${isEnabled ? '✅ Ativa' : '❌ Desativada'}\n`;
        statusMsg += `👥 Membros no grupo: ${memberCount}\n`;
        statusMsg += `⚠️ Limite aplicado: ${memberCount >= MASS_MENTION_THRESHOLD ? 'Sim (150+ membros)' : 'Não (menos de 150)'}\n\n`;

        if (isEnabled && memberCount >= MASS_MENTION_THRESHOLD) {
          const limitData = loadMassMentionLimit();
          if (limitData[from]?.uses?.length > 0) {
            const usesLeft = MASS_MENTION_MAX_USES - limitData[from].uses.length;
            statusMsg += `📝 Usos restantes: ${usesLeft}/${MASS_MENTION_MAX_USES}\n`;
          } else {
            statusMsg += `📝 Usos restantes: ${MASS_MENTION_MAX_USES}/${MASS_MENTION_MAX_USES}\n`;
          }
        }

        statusMsg += `\n💡 Comandos afetados: marcar, hidetag, divulgar, etc.`;
        reply(statusMsg);
      } else {
        reply(`❌ Uso incorreto!\n\n*Opções:*\n• ${prefix}antibanmarcar on - Ativar proteção\n• ${prefix}antibanmarcar off - Desativar proteção\n• ${prefix}antibanmarcar status - Ver status`);
      }
    } catch (e) {
      console.error(e);
      reply("Ocorreu um erro 💔");
    }
    return true;
  }

  if (command === 'configsaida' || command === 'textsaiu' || command === 'legendasaiu' || command === 'exitmsg') {
    {
      if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
      if (!isGroupAdmin) return reply("você precisa ser adm 💔");
      if (!q) return reply(`📝 Para configurar a mensagem de saída, use:\n${prefix}${fullCommand} <mensagem>\n\nVocê pode usar:\n#numerodele# - Menciona quem saiu\n#nomedogp# - Nome do grupo\n#membros# - Total de membros\n#desc# - Descrição do grupo`);
      try {
        if (!groupData.exit) {

          groupData.exit = {};
        }

        groupData.exit.enabled = true;

        groupData.exit.text = q;
        fs.writeFileSync(buildGroupFilePath(from), JSON.stringify(groupData, null, 2));
        await reply('✅ Mensagem de saída configurada com sucesso!\n\n📝 Mensagem definida como:\n' + q);
      } catch (error) {
        console.error(error);
        await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
      }
    }
    return true;
  }

  if (command === 'saida' || command === 'exit') {
    {
      if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
      if (!isGroupAdmin) return reply("você precisa ser adm 💔");
      try {
        if (!groupData.exit) {

          groupData.exit = {};
        }

        groupData.exit.enabled = !groupData.exit.enabled;
        fs.writeFileSync(buildGroupFilePath(from), JSON.stringify(groupData, null, 2));
        await reply(groupData.exit.enabled ? '✅ Mensagens de saída ativadas!' : '❌ Mensagens de saída desativadas!');
      } catch (error) {
        console.error(error);
        await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
      }
    }
    return true;
  }

  if (command === 'legendabv' || command === 'textbv' || command === 'welcomemsg') {
    try {
      if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
      if (!isGroupAdmin) return reply("você precisa ser adm 💔");
      const groupFilePath = buildGroupFilePath(from);

      if (!groupData.welcome) groupData.welcome = {};
      groupData.textbv = q;
      groupData.welcome.text = q;

      writeJsonFile(groupFilePath, groupData);
      reply(`✅ *Mensagem de boas-vindas configurada com sucesso!*

📌 Nova mensagem:
"${q}"`);
      reply(`✅ *Mensagem de boas-vindas configurada com sucesso!*\n\n📌 Nova mensagem:\n"${groupData.textbv}"`);
    } catch (e) {
      console.error(e);
      await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
    }
    return true;
  }

  return false;
}

export { WELCOME_COMMANDS };
