const MENU_DEFINITIONS = [
  { aliases: ['alteradores', 'menualterador', 'menualteradores', 'changersmenu', 'changers'], key: 'alteradores', factory: 'menuAlterador', label: 'alteradores' },
  { aliases: ['menuia', 'aimenu', 'menuias'], key: 'ia', factory: 'menuIa', label: 'IA' },
  { aliases: ['menumlbb', 'mlbb', 'mlbbmenu'], key: 'mlbb', factory: 'menumlbb', label: 'mlbb' },
  { aliases: ['menutinder', 'tinder', 'tindermenu'], key: 'tinder', factory: 'menutinder', label: 'tinder' },
  { aliases: ['menudown', 'menudownload', 'menudownloads', 'downmenu', 'downloadmenu'], key: 'downloads', factory: 'menudown', label: 'downloads' },
  { aliases: ['ferramentas', 'menuferramentas', 'menuferramenta', 'toolsmenu', 'tools'], key: 'ferramentas', factory: 'menuFerramentas', label: 'ferramentas' },
  { aliases: ['menupokemon', 'menupoke', 'pokemonmenu', 'menupk', 'pkmenu', 'pokemenu', 'pkhelp', 'pkajuda'], key: 'pokemon', factory: 'menuPokemon', label: 'Pokémon' },
  { aliases: ['menuadm', 'menuadmin', 'menuadmins', 'admmenu'], key: 'admin', factory: 'menuadm', label: 'administração' },
  { aliases: ['menumembros', 'menumemb', 'menugeral', 'membmenu', 'membermenu'], key: 'membros', factory: 'menuMembros', label: 'membros' }
];

const GAME_MENU_ALIASES = new Set(['menubn', 'menubrincadeira', 'menubrincadeiras', 'gamemenu']);
const OWNER_MENU_ALIASES = new Set(['menudono', 'ownermenu']);
const STICKER_MENU_ALIASES = new Set(['stickermenu', 'menusticker', 'menufig']);
const VIP_MENU_ALIASES = new Set(['menuvip', 'vip', 'vipmenu']);
const VIP_INFO_ALIASES = new Set(['infovip', 'vipinfo']);

export async function handleCategoryMenuCommand(command, context) {
  const { sendMenuWithMedia, reply } = context;

  if (GAME_MENU_ALIASES.has(command)) {
    try {
      const customDesign = context.getMenuDesignWithDefaults(context.nomebot, context.pushname);
      const menuContent = await context.menubn(context.prefix, context.nomebot, context.pushname, context.isModoLite, customDesign);
      await sendMenuWithMedia('brincadeiras', async () => menuContent);
    } catch (error) {
      console.error('Erro ao enviar menu de brincadeiras:', error);
      await reply('❌ Ocorreu um erro ao carregar o menu de brincadeiras');
    }
    return true;
  }

  if (OWNER_MENU_ALIASES.has(command)) {
    if (!context.isOwner) {
      await reply('⚠️ Este menu é exclusivo para o dono do bot.');
      return true;
    }
    try {
      await sendMenuWithMedia('dono', context.menuDono);
    } catch (error) {
      console.error('Erro ao enviar menu do dono:', error);
      await reply('❌ Ocorreu um erro ao carregar o menu do dono');
    }
    return true;
  }

  if (STICKER_MENU_ALIASES.has(command)) {
    try {
      await sendMenuWithMedia('stickers', context.menuSticker);
    } catch (error) {
      console.error('Erro ao enviar menu de stickers:', error);
      await reply('❌ Ocorreu um erro ao carregar o menu de stickers');
    }
    return true;
  }

  if (VIP_MENU_ALIASES.has(command)) {
    try {
      await sendMenuWithMedia('vip', async () => {
        const customDesign = context.getMenuDesignWithDefaults(context.nomebot, context.pushname);
        return context.menuVIP(context.prefix, context.nomebot, context.pushname, customDesign);
      });
    } catch (error) {
      console.error('Erro ao enviar menu VIP:', error);
      await reply(`❌ Erro ao carregar menu VIP. Use ${context.prefix}infovip para mais informações.`);
    }
    return true;
  }

  if (VIP_INFO_ALIASES.has(command)) {
    try {
      const customDesign = context.getMenuDesignWithDefaults(context.nomebot, context.pushname);
      const infoText = await context.menuVIP(context.prefix, context.nomebot, context.pushname, customDesign);
      await reply(infoText);
    } catch (error) {
      console.error('Erro ao enviar info VIP:', error);
      await reply('❌ Erro ao carregar informações VIP.');
    }
    return true;
  }

  const definition = MENU_DEFINITIONS.find(({ aliases }) => aliases.includes(command));
  if (!definition) return false;
  try {
    await sendMenuWithMedia(definition.key, context[definition.factory]);
  } catch (error) {
    console.error(`Erro ao enviar menu de ${definition.label}:`, error);
    await reply(`❌ Ocorreu um erro ao carregar o menu de ${definition.label}`);
  }
  return true;
}

export { GAME_MENU_ALIASES, MENU_DEFINITIONS, OWNER_MENU_ALIASES, STICKER_MENU_ALIASES, VIP_INFO_ALIASES, VIP_MENU_ALIASES };
