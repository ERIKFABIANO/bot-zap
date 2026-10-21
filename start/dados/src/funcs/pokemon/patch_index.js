/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║          POKÉMON MMORPG - PATCH DE INTEGRAÇÃO                  ║
 * ║  Código para adicionar ao index.js do bot Gameverse             ║
 * ╚══════════════════════════════════════════════════════════════════╝
 *
 * INSTRUÇÕES:
 * 1. Copie o bloco de importação para o topo do index.js
 * 2. Copie o bloco de inicialização após a conexão do bot
 * 3. Copie o bloco de handler dentro do evento de mensagens
 *
 * ─────────────────────────────────────────────────────────────────
 * BLOCO 1: IMPORTAÇÃO (adicionar no topo do index.js)
 * ─────────────────────────────────────────────────────────────────
 *
 * import { handlePokemonCommand, startAutoSpawn, initPokemon } from './dados/src/funcs/pokemon/index.js';
 *
 * ─────────────────────────────────────────────────────────────────
 * BLOCO 2: INICIALIZAÇÃO (após conectar ao WhatsApp)
 * ─────────────────────────────────────────────────────────────────
 *
 * // Inicializar sistema Pokémon
 * await initPokemon();
 * console.log('[Bot] Sistema Pokémon MMORPG inicializado!');
 *
 * ─────────────────────────────────────────────────────────────────
 * BLOCO 3: HANDLER (dentro do evento de mensagens, ANTES do switch)
 * ─────────────────────────────────────────────────────────────────
 *
 * // ── POKÉMON MMORPG ──────────────────────────────────────────
 * const pokemonCommands = [
 *   'pokemon', 'pk', 'time', 'party', 'box', 'pokedex', 'dex', 'pkinfo',
 *   'catch', 'capturar', 'usar', 'berry',
 *   'batalhar', 'battle', 'aceitar', 'accept', 'atacar', 'attack',
 *   'trocar', 'switch', 'run', 'fugir',
 *   'ginasio', 'gym', 'badges',
 *   'raid', 'joinraid', 'raidataque',
 *   'evoluir', 'evolve',
 *   'daily', 'diario', 'shop', 'loja', 'comprar', 'buy',
 *   'inventario', 'inv', 'lootbox',
 *   'mercado', 'market', 'vender', 'sell', 'comprarpm', 'buypm',
 *   'lance', 'bid', 'cancelar', 'cancel',
 *   'clan', 'conquistas', 'achievements', 'missoes', 'quests',
 *   'ranking', 'top', 'pkhelp', 'pkajuda'
 * ];
 *
 * if (pokemonCommands.includes(command.toLowerCase())) {
 *   await handlePokemonCommand(sock, msg, command, args, userId, groupId, prefix);
 *   return;
 * }
 * // ─────────────────────────────────────────────────────────────
 *
 * ─────────────────────────────────────────────────────────────────
 * BLOCO 4: SPAWN AUTOMÁTICO (ao inicializar grupos ativos)
 * ─────────────────────────────────────────────────────────────────
 *
 * // Para cada grupo onde o bot está ativo:
 * const grupos = await sock.groupFetchAllParticipating();
 * for (const [groupId] of Object.entries(grupos)) {
 *   startAutoSpawn(sock, groupId, 15); // Spawn a cada ~15 minutos
 * }
 *
 */

// Este arquivo é apenas documentação - não precisa ser importado
export {};
