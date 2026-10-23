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

export async function handleCategoryMenuCommand(command, context) {
  const definition = MENU_DEFINITIONS.find(({ aliases }) => aliases.includes(command));
  if (!definition) return false;

  const { sendMenuWithMedia, reply } = context;
  try {
    await sendMenuWithMedia(definition.key, context[definition.factory]);
  } catch (error) {
    console.error(`Erro ao enviar menu de ${definition.label}:`, error);
    await reply(`❌ Ocorreu um erro ao carregar o menu de ${definition.label}`);
  }
  return true;
}

export { MENU_DEFINITIONS };
