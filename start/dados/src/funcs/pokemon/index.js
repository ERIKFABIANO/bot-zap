/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║          POKÉMON MMORPG - PONTO DE ENTRADA DO MÓDULO           ║
 * ║  Integração com o bot Gameverse (Baileys WhatsApp)              ║
 * ╚══════════════════════════════════════════════════════════════════╝
 *
 * COMO INTEGRAR AO BOT:
 *
 * No seu index.js principal, adicione:
 *
 *   import { handlePokemonCommand, startAutoSpawn, initPokemon } from './dados/src/funcs/pokemon/index.js';
 *
 *   // No evento de mensagem, antes do switch de comandos:
 *   const pokemonResult = await handlePokemonCommand(sock, msg, command, args, userId, groupId, prefix);
 *   if (pokemonResult !== null) return; // Comando foi tratado pelo módulo Pokémon
 *
 *   // Ao entrar em um grupo:
 *   startAutoSpawn(sock, groupId, 15); // Spawn a cada ~15 minutos
 */

export { handlePokemonCommand, initPokemon, startAutoSpawn, initAllGroupSpawns, setPokemonSocket, getPokemonSocket } from './commands/handler.js';
export { initDatabase as initPokemonDB, getDB } from './core/database.js';
export { getOrCreateTrainer, getLeadPokemon, getParty, getBox } from './core/trainer.js';
export { spawnPokemon, getActiveSpawn, removeActiveSpawn } from './core/spawn.js';
export { attemptCapture, POKEBALLS, BERRIES } from './core/capture.js';
export { startPvPBattle, executeAttack, getActiveBattle } from './battle/battle.js';
export { createRaid, joinRaid, attackRaidBoss } from './battle/raid.js';
export { challengeGym } from './battle/gym.js';
export { createClan, joinClan, getUserClan } from './social/clan.js';
export { listPokemon, buyPokemon, getMarketListings } from './economy/market.js';
export { buyItem, claimDaily, openLootbox } from './economy/shop.js';
export { checkAchievements, getDailyQuests, updateQuestProgress } from './economy/achievements.js';
export { evolvePokemon } from './core/evolution.js';
export { generatePokemonCard, generateTrainerProfile } from './canvas/pokemonCard.js';
