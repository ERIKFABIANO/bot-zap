import fs from 'fs';
import path from 'path';

const RPG_MENU_COMMANDS = new Set(['menurpg', 'rpg']);

/** Keeps the legacy RPG menu response intact while moving its dispatch out of legacyDispatcher. */
export async function handleRpgMenuCommand(command, context) {
  if (!RPG_MENU_COMMANDS.has(command)) return false;

  const { rootDir, nazu, from, info, reply, menuRPG, prefix, nomebot, pushname } = context;
  try {
    const menuImagePath = path.join(rootDir, '..', 'midias', 'menurpg.jpg');
    const menuVideoPath = path.join(rootDir, '..', 'midias', 'menurpg.mp4');
    const useVideo = fs.existsSync(menuVideoPath);
    const mediaPath = useVideo ? menuVideoPath : menuImagePath;

    if (!fs.existsSync(mediaPath)) {
      await reply('❌ Arquivo de mídia do menu RPG não encontrado em /midias/');
      return true;
    }

    const mediaBuffer = fs.readFileSync(mediaPath);
    const menuText = await menuRPG(prefix, nomebot, pushname);
    await nazu.sendMessage(from, {
      [useVideo ? 'video' : 'image']: mediaBuffer,
      caption: menuText,
      gifPlayback: useVideo,
      mimetype: useVideo ? 'video/mp4' : undefined
    }, { quoted: info });
  } catch (error) {
    console.error('Erro no menuRPG:', error);
    await reply('❌ Erro ao carregar o menu RPG.');
  }
  return true;
}

export { RPG_MENU_COMMANDS };
