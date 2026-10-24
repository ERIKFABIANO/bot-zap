const MENU_MEDIA_COMMANDS = new Set(['fotomenu', 'videomenu', 'mediamenu', 'midiamenu']);
const MENU_GROUP_PHOTO_COMMANDS = new Set(['fotomenugrupo', 'setmenupic']);
const MENU_GROUP_PHOTO_RESET_COMMANDS = new Set(['removerfotomenu', 'resetfotomenu']);
const MENU_TOP_BORDER_COMMANDS = new Set(['setborda', 'setbordatopo', 'settopborder']);
const MENU_BOTTOM_BORDER_COMMANDS = new Set(['setbordafim', 'setbottomborder', 'setbordabaixo']);
const MENU_MIDDLE_BORDER_COMMANDS = new Set(['setbordameio', 'setmiddleborder', 'setbordamiddle']);
const MENU_ITEM_ICON_COMMANDS = new Set(['setitemicon', 'seticoneitem', 'setitem']);
const MENU_SEPARATOR_ICON_COMMANDS = new Set(['setseparador', 'setseparatoricon', 'seticoneseparador']);
const MENU_TITLE_ICON_COMMANDS = new Set(['settitleicon', 'seticonetitulo', 'settitulo']);
const MENU_HEADER_COMMANDS = new Set(['setheader', 'setcabecalho', 'setheadermenu']);
const MENU_RESET_DESIGN_COMMANDS = new Set(['resetdesign', 'resetarmenu', 'resetdesignmenu']);
const MENU_VIEW_DESIGN_COMMANDS = new Set(['designmenu', 'verdesign', 'configmenu']);

const MENU_VISUAL_CONFIG_COMMANDS = new Set([
  ...MENU_MEDIA_COMMANDS,
  ...MENU_GROUP_PHOTO_COMMANDS,
  ...MENU_GROUP_PHOTO_RESET_COMMANDS,
  ...MENU_TOP_BORDER_COMMANDS,
  ...MENU_BOTTOM_BORDER_COMMANDS,
  ...MENU_MIDDLE_BORDER_COMMANDS,
  ...MENU_ITEM_ICON_COMMANDS,
  ...MENU_SEPARATOR_ICON_COMMANDS,
  ...MENU_TITLE_ICON_COMMANDS,
  ...MENU_HEADER_COMMANDS,
  ...MENU_RESET_DESIGN_COMMANDS,
  ...MENU_VIEW_DESIGN_COMMANDS
]);

export async function handleMenuVisualConfigCommand(command, context) {
  if (!MENU_VISUAL_CONFIG_COMMANDS.has(command)) return false;

  const {
    fs, __dirname, isOwner, info, prefix, getFileBuffer, reply,
    isGroup, isGroupAdmin, isGroupCustomizationEnabled, isQuotedImage, isImage,
    quotedMessageContent, getMediaInfo, setGroupCustomPhoto, from,
    getGroupCustomization, removeGroupCustomPhoto, q, loadMenuDesign,
    saveMenuDesign, nomebot, pushname
  } = context;

  if (MENU_MEDIA_COMMANDS.has(command)) {
    try {
      if (!isOwner) return reply("Este comando é apenas para o meu dono");
      if (fs.existsSync(__dirname + '/../midias/menu.jpg')) fs.unlinkSync(__dirname + '/../midias/menu.jpg');
      if (fs.existsSync(__dirname + '/../midias/menu.mp4')) fs.unlinkSync(__dirname + '/../midias/menu.mp4');
      var RSM = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
      var boij2 = RSM?.imageMessage || info.message?.imageMessage || RSM?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessage?.message?.imageMessage || RSM?.viewOnceMessage?.message?.imageMessage;
      var boij = RSM?.videoMessage || info.message?.videoMessage || RSM?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessage?.message?.videoMessage || RSM?.viewOnceMessage?.message?.videoMessage;
      if (!boij && !boij2) return reply(`Marque uma imagem ou um vídeo, com o comando: ${prefix + command} (mencionando a mídia)`);
      var isVideo2 = !!boij;
      var buffer = await getFileBuffer(isVideo2 ? boij : boij2, isVideo2 ? 'video' : 'image');
      fs.writeFileSync(__dirname + '/../midias/menu.' + (isVideo2 ? 'mp4' : 'jpg'), buffer);
      await reply('✅ Mídia do menu atualizada com sucesso.');
    } catch (e) {
      console.error(e);
      reply("ocorreu um erro 💔");
    }
    return true;
  }

  if (MENU_GROUP_PHOTO_COMMANDS.has(command)) {
    try {
      if (!isGroup) return reply("Este comando só funciona em grupos 💔");
      if (!isGroupAdmin) return reply("Você precisa ser admin do grupo 💔");

      if (!isGroupCustomizationEnabled()) {
        return reply("⚠️ O sistema de personalização está desativado. Peça ao dono do bot para ativar com o comando: " + prefix + "personalizargrupo");
      }

      if (!isQuotedImage && !isImage) {
        return reply(`❌ Envie ou marque uma imagem para definir como foto do menu deste grupo.\n\n` +
          `📝 *Uso:* Envie uma imagem com o comando ou responda uma imagem com ${prefix}fotomenugrupo\n\n` +
          `💡 Para remover a personalização, use: ${prefix}removerfotomenu`);
      }

      const messageToUse = isQuotedImage ? quotedMessageContent : info.message;
      const mediaInfo = getMediaInfo(messageToUse);
      if (!mediaInfo || mediaInfo.type !== 'image') return reply('❌ Mídia inválida. Envie uma imagem.');

      const imageBuffer = await getFileBuffer(mediaInfo.media, 'image');

      // Salva a imagem no diretório de grupos
      const customPhotoPath = __dirname + `/../database/grupos/${from}_menu.jpg`;
      fs.writeFileSync(customPhotoPath, imageBuffer);

      setGroupCustomPhoto(from, customPhotoPath);

      await reply(`✅ *Foto do menu personalizada com sucesso!*\n\n` +
        `🎨 Esta foto será exibida apenas neste grupo quando alguém usar o comando ${prefix}menu`);
    } catch (e) {
      console.error('Erro no comando fotomenugrupo:', e);
      await reply("❌ Ocorreu um erro ao personalizar a foto do menu 💔");
    }
    return true;
  }

  if (MENU_GROUP_PHOTO_RESET_COMMANDS.has(command)) {
    try {
      if (!isGroup) return reply("Este comando só funciona em grupos 💔");
      if (!isGroupAdmin) return reply("Você precisa ser admin do grupo 💔");

      if (!isGroupCustomizationEnabled()) {
        return reply("⚠️ O sistema de personalização está desativado.");
      }

      const customization = getGroupCustomization(from);
      if (!customization || !customization.customPhoto) {
        return reply("ℹ️ Este grupo não possui foto personalizada.");
      }

      removeGroupCustomPhoto(from);
      await reply("✅ Foto personalizada removida! O menu voltará a usar a foto padrão.");
    } catch (e) {
      console.error(e);
      await reply("❌ Ocorreu um erro 💔");
    }
    return true;
  }

  if (MENU_TOP_BORDER_COMMANDS.has(command)) {
    try {
      if (!isOwner) return reply("Este comando é apenas para o meu dono");
      if (!q) return reply(`Uso: ${prefix + command} <emoji/texto>\n\nExemplo: ${prefix + command} ╭─⊰`);

      const currentDesign = loadMenuDesign();
      currentDesign.menuTopBorder = q;

      if (saveMenuDesign(currentDesign)) {
        await reply(`✅ Borda superior do menu definida como: ${q}`);
      } else {
        await reply("❌ Erro ao salvar configurações do design do menu.");
      }
    } catch (e) {
      console.error(e);
      await reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes! 🥺");
    }
    return true;
  }

  if (MENU_BOTTOM_BORDER_COMMANDS.has(command)) {
    try {
      if (!isOwner) return reply("Este comando é apenas para o meu dono");
      if (!q) return reply(`Uso: ${prefix + command} <emoji/texto>\n\nExemplo: ${prefix + command} ╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯`);

      const currentDesign = loadMenuDesign();
      currentDesign.bottomBorder = q;

      if (saveMenuDesign(currentDesign)) {
        await reply(`✅ Borda inferior do menu definida como: ${q}`);
      } else {
        await reply("❌ Erro ao salvar configurações do design do menu.");
      }
    } catch (e) {
      console.error(e);
      await reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes! 🥺");
    }
    return true;
  }

  if (MENU_MIDDLE_BORDER_COMMANDS.has(command)) {
    try {
      if (!isOwner) return reply("Este comando é apenas para o meu dono");
      if (!q) return reply(`Uso: ${prefix + command} <emoji/texto>\n\nExemplo: ${prefix + command} ┊`);

      const currentDesign = loadMenuDesign();
      currentDesign.middleBorder = q;

      if (saveMenuDesign(currentDesign)) {
        await reply(`✅ Borda do meio do menu definida como: ${q}`);
      } else {
        await reply("❌ Erro ao salvar configurações do design do menu.");
      }
    } catch (e) {
      console.error(e);
      await reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes! 🥺");
    }
    return true;
  }

  if (MENU_ITEM_ICON_COMMANDS.has(command)) {
    try {
      if (!isOwner) return reply("Este comando é apenas para o meu dono");
      if (!q) return reply(`Uso: ${prefix + command} <emoji/texto>\n\nExemplo: ${prefix + command} •.̇𖥨֗🍓⭟`);

      const currentDesign = loadMenuDesign();
      currentDesign.menuItemIcon = q;

      if (saveMenuDesign(currentDesign)) {
        await reply(`✅ Ícone dos itens do menu definido como: ${q}`);
      } else {
        await reply("❌ Erro ao salvar configurações do design do menu.");
      }
    } catch (e) {
      console.error(e);
      await reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes! 🥺");
    }
    return true;
  }

  if (MENU_SEPARATOR_ICON_COMMANDS.has(command)) {
    try {
      if (!isOwner) return reply("Este comando é apenas para o meu dono");
      if (!q) return reply(`Uso: ${prefix + command} <emoji/texto>\n\nExemplo: ${prefix + command} ❁`);

      const currentDesign = loadMenuDesign();
      currentDesign.separatorIcon = q;

      if (saveMenuDesign(currentDesign)) {
        await reply(`✅ Ícone separador do menu definido como: ${q}`);
      } else {
        await reply("❌ Erro ao salvar configurações do design do menu.");
      }
    } catch (e) {
      console.error(e);
      await reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes! 🥺");
    }
    return true;
  }

  if (MENU_TITLE_ICON_COMMANDS.has(command)) {
    try {
      if (!isOwner) return reply("Este comando é apenas para o meu dono");
      if (!q) return reply(`Uso: ${prefix + command} <emoji/texto>\n\nExemplo: ${prefix + command} 🍧ฺꕸ▸`);

      const currentDesign = loadMenuDesign();
      currentDesign.menuTitleIcon = q;

      if (saveMenuDesign(currentDesign)) {
        await reply(`✅ Ícone do título do menu definido como: ${q}`);
      } else {
        await reply("❌ Erro ao salvar configurações do design do menu.");
      }
    } catch (e) {
      console.error(e);
      await reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes! 🥺");
    }
    return true;
  }

  if (MENU_HEADER_COMMANDS.has(command)) {
    try {
      if (!isOwner) return reply("Este comando é apenas para o meu dono");
      if (!q) return reply(`Uso: ${prefix + command} <texto>\n\nExemplo: ${prefix + command} ╭┈⊰ 🌸 『 *{botName}* 』\\n┊Olá, {userName}!\\n╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯\n\n*Placeholders disponíveis:*\n{botName} - Nome do bot\n{userName} - Nome do usuário`);

      const currentDesign = loadMenuDesign();
      // Processa quebras de linha explícitas
      currentDesign.header = q.replace(/\\n/g, '\n');

      if (saveMenuDesign(currentDesign)) {
        await reply(`✅ Cabeçalho do menu definido com sucesso!\n\n*Preview:*\n${currentDesign.header.replace(/{botName}/g, nomebot).replace(/{userName}/g, pushname)}`);
      } else {
        await reply("❌ Erro ao salvar configurações do design do menu.");
      }
    } catch (e) {
      console.error(e);
      await reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes! 🥺");
    }
    return true;
  }

  if (MENU_RESET_DESIGN_COMMANDS.has(command)) {
    try {
      if (!isOwner) return reply("Este comando é apenas para o meu dono");

      const defaultDesign = {
        header: `╭┈⊰ 🌸 『 *{botName}* 』\n┊Olá, {userName}!\n╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯`,
        menuTopBorder: "╭┈",
        bottomBorder: "╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯",
        menuTitleIcon: "🍧ฺꕸ▸",
        menuItemIcon: "•.̇𖥨֗🍓⭟",
        separatorIcon: "❁",
        middleBorder: "┊"
      };

      if (saveMenuDesign(defaultDesign)) {
        await reply("✅ Design do menu resetado para o padrão com sucesso!");
      } else {
        await reply("❌ Erro ao resetar o design do menu.");
      }
    } catch (e) {
      console.error(e);
      await reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes! 🥺");
    }
    return true;
  }

  if (MENU_VIEW_DESIGN_COMMANDS.has(command)) {
    try {
      if (!isOwner) return reply("Este comando é apenas para o meu dono");

      const currentDesign = loadMenuDesign();
      const designText = `╭─⊰ 🎨 *CONFIGURAÇÕES DO DESIGN* 🎨 ⊱─╮
┊
┊ 🔸 *Cabeçalho:*
┊ ${currentDesign.header.replace(/{botName}/g, nomebot).replace(/{userName}/g, pushname)}
┊
┊ 🔸 *Borda Superior:* ${currentDesign.menuTopBorder}
┊ 🔸 *Borda Inferior:* ${currentDesign.bottomBorder}
┊ 🔸 *Borda do Meio:* ${currentDesign.middleBorder}
┊ 🔸 *Ícone do Item:* ${currentDesign.menuItemIcon}
┊ 🔸 *Ícone Separador:* ${currentDesign.separatorIcon}
┊ 🔸 *Ícone do Título:* ${currentDesign.menuTitleIcon}
┊
┊ 📝 *Comandos disponíveis:*
┊ ${prefix}setborda - Alterar borda superior
┊ ${prefix}setbordafim - Alterar borda inferior
┊ ${prefix}setbordameio - Alterar borda do meio
┊ ${prefix}setitem - Alterar ícone dos itens
┊ ${prefix}setseparador - Alterar ícone separador
┊ ${prefix}settitulo - Alterar ícone do título
┊ ${prefix}setheader - Alterar cabeçalho
┊ ${prefix}resetdesign - Resetar para padrão
┊
╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯`;

      await reply(designText);
    } catch (e) {
      console.error(e);
      await reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes! 🥺");
    }
    return true;
  }

  return false;
}

export {
  MENU_VISUAL_CONFIG_COMMANDS,
  MENU_MEDIA_COMMANDS,
  MENU_GROUP_PHOTO_COMMANDS,
  MENU_GROUP_PHOTO_RESET_COMMANDS,
  MENU_TOP_BORDER_COMMANDS,
  MENU_BOTTOM_BORDER_COMMANDS,
  MENU_MIDDLE_BORDER_COMMANDS,
  MENU_ITEM_ICON_COMMANDS,
  MENU_SEPARATOR_ICON_COMMANDS,
  MENU_TITLE_ICON_COMMANDS,
  MENU_HEADER_COMMANDS,
  MENU_RESET_DESIGN_COMMANDS,
  MENU_VIEW_DESIGN_COMMANDS
};
