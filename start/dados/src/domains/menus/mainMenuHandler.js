const MAIN_MENU_COMMANDS = new Set(['menu', 'help', 'comandos', 'commands']);

export async function handleMainMenuCommand(command, context) {
  if (!MAIN_MENU_COMMANDS.has(command)) return false;

  const {
    fs, isGroup, from, isGroupCustomizationEnabled, getGroupCustomization,
    getCachedMenuMediaBuffer, getMenuDesignWithDefaults, menuPrincipal,
    getMenuLerMaisText, prepareCachedMenuMedia, nazu, info,
    sendInteractiveWithRetry, menuPreparedMediaCache, isMenuAudioEnabled,
    getMenuAudioPath, prefix, nomebot, pushname, menu, reply, __dirname
  } = context;

  try {
    // Verifica se o grupo tem personalização
    let customBotName = nomebot;
    let customMediaPath = null;

    if (isGroup && isGroupCustomizationEnabled()) {
      const groupCustom = getGroupCustomization(from);
      if (groupCustom) {
        if (groupCustom.customName) {
          customBotName = groupCustom.customName;
        }
        if (groupCustom.customPhoto && fs.existsSync(groupCustom.customPhoto)) {
          customMediaPath = groupCustom.customPhoto;
        }
      }
    }

    // Define a mídia a ser usada sem bloquear o event loop e com cache por arquivo
    let mediaPath, useVideo, mediaBuffer, mediaCacheKey;

    if (customMediaPath) {
      // Usa a foto personalizada do grupo
      mediaPath = customMediaPath;
      useVideo = false;
    } else {
      // Mantém a mídia padrão e o design atual; se houver versão otimizada, usa automaticamente
      const menuVideoOptimizedPath = __dirname + '/../midias/menu_optimized.mp4';
      const menuVideoPath = fs.existsSync(menuVideoOptimizedPath)
        ? menuVideoOptimizedPath
        : __dirname + '/../midias/menu.mp4';
      const menuImagePath = __dirname + '/../midias/menu.jpg';
      useVideo = fs.existsSync(menuVideoPath);
      mediaPath = useVideo ? menuVideoPath : menuImagePath;
    }
    const cachedMenuMedia = await getCachedMenuMediaBuffer(mediaPath);
    mediaBuffer = cachedMenuMedia.buffer;
    mediaCacheKey = cachedMenuMedia.cacheKey;

    const customDesign = getMenuDesignWithDefaults(customBotName, pushname);
    const menuData = await menuPrincipal(prefix, customBotName, pushname, customDesign);
    const lerMaisPrefix = getMenuLerMaisText();

    const sendInteractiveMenu = async () => {
      // Faz upload da mídia com cache para manter botões/design e acelerar respostas seguintes
      let mediaMessageObj;
      try {
        mediaMessageObj = await prepareCachedMenuMedia(nazu, mediaPath, useVideo, mediaBuffer, mediaCacheKey);
      } catch (uploadErr) {
        console.error('Erro ao fazer upload da mídia para o menu interativo:', uploadErr);
        // Fallback: envia só o texto do menu
        await nazu.sendMessage(from, {
          text: lerMaisPrefix + menuData.text
        }, { quoted: info });
        return;
      }

      // Monta o interactiveMessage com a mídia já processada no header
      const mediaKey = useVideo ? 'videoMessage' : 'imageMessage';
      const processedMediaMsg = mediaMessageObj[mediaKey] || {};

      const interactiveMsg = {
        interactiveMessage: {
          header: {
            hasMediaAttachment: true,
            [mediaKey]: processedMediaMsg
          },
          body: { text: lerMaisPrefix + menuData.text },
          footer: { text: menuData.footer },
          nativeFlowMessage: {
            buttons: menuData.interactiveButtons
          }
        }
      };

      await sendInteractiveWithRetry(nazu, from, interactiveMsg, { quoted: info }, () => menuPreparedMediaCache.clear());
    };

    // Envia o áudio primeiro se configurado
    if (isMenuAudioEnabled()) {
      const audioPath = getMenuAudioPath();
      if (audioPath && fs.existsSync(audioPath)) {
        const audioBuffer = fs.readFileSync(audioPath);
        await nazu.sendMessage(from, {
          audio: audioBuffer,
          mimetype: 'audio/mpeg',
          ptt: false
        }, {
          quoted: info
        }).then(async () => {
          // Depois envia o menu
          await sendInteractiveMenu();
        });
      } else {
        // Se não tem áudio válido, envia só o menu
        await sendInteractiveMenu();
      }
    } else {
      // Se áudio não está ativo, envia só o menu
      await sendInteractiveMenu();
    }
  } catch (error) {
    console.error('Erro ao enviar menu:', error);
    const customDesign = getMenuDesignWithDefaults(nomebot, pushname);
    const menuText = await menu(prefix, nomebot, pushname, customDesign);
    await reply(`${menuText}\n\n⚠️ *Nota*: Ocorreu um erro ao carregar a mídia do menu.`);
  }

  return true;
}

export { MAIN_MENU_COMMANDS };
