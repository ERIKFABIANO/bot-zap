// Comando: setlinkgrupopoke/setgrupopoke — configura o link do grupo oficial do Menu Pokémon.
// Extraído literalmente de legacyDispatcher.js (case 'setlinkgrupopoke'/'setgrupopoke'), sem mudança de comportamento.

export const POKEMON_GROUP_LINK_ALIASES = ['setlinkgrupopoke', 'setgrupopoke'];

export async function handlePokemonGroupLinkCommand(command, context) {
  if (!POKEMON_GROUP_LINK_ALIASES.includes(command)) return false;

  const { isOwner, reply, q, prefix, setSystemSetting, getSystemSetting } = context;

  try {
    if (!isOwner) return reply('🚫 Apenas o dono do bot pode alterar o link do grupo oficial do Menu Pokémon!');

    if (!q) {
      const currentLink = getSystemSetting('pokemon_group_url', 'https://chat.whatsapp.com/ExemploGrupoOficial');
      return reply(
        `💬 *CONFIGURAR LINK DO GRUPO OFICIAL (MENU POKÉMON)*\n\n` +
        `🔗 *Link Atual:* ${currentLink}\n\n` +
        `💡 *Como alterar:*\n` +
        `• *${prefix}${command} https://chat.whatsapp.com/SeuGrupoPoke*`
      );
    }

    const newUrl = q.trim();
    if (!newUrl.startsWith('http://') && !newUrl.startsWith('https://')) {
      return reply('❌ Por favor, envie um link válido (começando com http:// ou https://).');
    }

    setSystemSetting('pokemon_group_url', newUrl);
    await reply(`✅ *Link do Grupo Oficial Pokémon atualizado com sucesso!*\n\n🔗 *Novo Link:* ${newUrl}`);
  } catch (e) {
    console.error('Erro no setlinkgrupopoke:', e);
    await reply('❌ Ocorreu um erro ao atualizar o link do grupo pokémon.');
  }

  return true;
}
