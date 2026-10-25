import { prepareWAMessageMedia, generateWAMessageFromContent, downloadContentFromMessage } from 'whaileys';
import { existsSync, mkdirSync, writeFileSync, readFileSync } from 'fs';
import { join } from 'path';
import { initPokemonDB, getDB, getSystemSetting, getBiomeImagePath, getGroupChampionshipSettings } from '../core/database.js';
import { performDatabaseBackup } from '../core/backup.js';
import { getOrCreateTrainer, updateTrainer, getLeadPokemon, getParty, getBox, getPokemonById, addCoins, updatePokemon, parsePokemon, setLeadPokemon, countPokemon, countBoxPokemon, healPokemon, addToParty, removeFromParty, getPokemonXpInfo, likeProfile, getProfileLikesCount, hasLikedProfile, getPokedexCount } from '../core/trainer.js';
import { getPokemon, getPokemonSpecies, formatPokemonName, RARITY_EMOJI, TYPE_PT, TYPE_EMOJI, getMove } from '../core/pokeapi.js';
import { spawnPokemon, getActiveSpawn, formatSpawnMessage } from '../core/spawn.js';
import { attemptCapture, POKEBALLS, BERRIES, useBerry } from '../core/capture.js';
import { startPvPBattle, acceptBattle, executeAttack, fleeBattle, getActiveBattle, switchPokemon, useBattleItem, parseBattle } from '../battle/battle.js';
import { challengeGym, getAllGyms, getGymRequirements, startGymChallenge, startEliteFourChallenge, startChampionChallenge, resolveNpcTeamBattleOutcome, recoverPendingNpcTeamVictories } from '../battle/gym.js';
import { getActiveNpcTeamBattle, performPlayerMove as performNpcTeamAttack, performSwitch as performNpcTeamSwitch, fleeNpcTeamBattle, computeSurvivorCounts, isAwaitingPlayerSwitch, getSnapshotPokemon } from '../battle/npcBattle.js';
import { createRaid, joinRaid, attackRaidBoss, getActiveRaids, checkRaidCooldown } from '../battle/raid.js';
import { startNpcBattle, buildNpcPanelMessage, getNpcBattleCooldownStatus } from '../battle/npc.js';
import { createClan, joinClan, leaveClan, getUserClan, getClanRanking, formatClanInfo } from '../social/clan.js';
import { listPokemon, buyPokemon, placeBid, cancelListing, getMarketListings, formatMarketListing, getMinPrice } from '../economy/market.js';
import { buyItem, claimDaily, openLootbox, getInventory, formatShopMenu, SHOP_ITEMS } from '../economy/shop.js';
import { checkAchievements, getDailyQuests, updateQuestProgress, formatAchievements } from '../economy/achievements.js';
import { evolvePokemon, checkLevelUpEvolution } from '../core/evolution.js';
import { generatePokemonCard, generatePokedexCard, generatePokedexOverviewCard, generateTrainerProfile, generateBattleScreen, generateGlobalRankingCard, generateTeamCard, generateBoxCard, generateFarmCard, generatePetCard, generateInventoryCard, generateSpawnCard } from '../canvas/pokemonCard.js';
import { getLogs } from '../core/logger.js';
import { processExpiredAuctions } from '../economy/market.js';
import { cleanExpiredBattles } from '../battle/battle.js';
import { formatGlobalRanking, getEloDivision, updateEloAfterBattle } from '../core/elo.js';
import { setActiveTitle, getTrainerTitles, checkAndGrantTitles, addTrainerXp, XP_REWARDS } from '../core/titles.js';
import { handlePokedono } from './pokedono.js';
import { checkAndUpdateBiome, formatBiomeChangeMessage, getTodayBiomes, BIOMES, getOrCreateGroupSettings, updateGroupSettings } from '../core/spawn.js';
import menuPokemon from '../../../menus/menuPokemon.js';
import { getOrCreateFarm, plantCrop, plantAllCrops, harvestCrops, harvestAll, harvestActivity, expandFarm, getPlotCost, formatFarmStatus, FARM_PRODUCTS, sellFarmProduct, sellAllFarmProducts } from '../core/farm.js';
import { equipPet, unequipPet, giveWater, playWithPet, feedPet, formatPetStatus, updatePetState } from '../core/pet.js';
import { getCosmeticRegistry, getCosmetic, getTrainerCosmetics, giveCosmetic, equipCosmetic, unequipCosmetic, getEquippedCosmetics } from '../core/cosmetics.js';
import { SYNTHESIS_REQUIREMENTS, getSurplusPokemonByRarity, getSurplusSummary, performSynthesis } from '../core/synthesis.js';
import { generateSynthesisCard } from '../canvas/synthesisCard.js';
import { createTradeProposal, acceptTrade, cancelTrade } from '../core/trade.js';

// ═══════════════════════════════════════════════════
// ANTI-ABUSO E RATE LIMITING
// ═══════════════════════════════════════════════════
const rateLimits = new Map();
const RATE_LIMIT_MS = 2000; // 2 segundos entre comandos

function checkRateLimit(userId) {
  const now = Date.now();
  const last = rateLimits.get(userId) || 0;
  if (now - last < RATE_LIMIT_MS) return false;
  rateLimits.set(userId, now);
  return true;
}

// ═══════════════════════════════════════════════════
// INTEGRIDADE DA BATALHA DE GINÁSIO/LIGA (Combate 2.0)
// ═══════════════════════════════════════════════════

/**
 * Enquanto o jogador tiver uma batalha de Ginásio/Elite Four/Campeão ativa
 * (tabela própria `npc_battles`), nenhum comando que altere HP/equipe/
 * Pokémon pode executar — a equipe e o estado de combate são congelados no
 * snapshot da sessão (ver battle/npcBattle.js) e só podem mudar através de
 * !atacar/!trocar (dentro da sessão) ou !fugir. Retorna true (e já responde
 * ao usuário) quando o comando deve ser bloqueado.
 */
async function blockIfNpcBattleActive(sock, msg, userId, groupId) {
  const activeBattle = getActiveNpcTeamBattle(userId, groupId);
  if (!activeBattle) return false;
  await reply(sock, msg, '❌ Você possui uma batalha de Ginásio/Liga ativa; conclua ou desista antes de alterar o time.');
  return true;
}

/**
 * Paga vitórias de Ginásio/Liga que ficaram pendentes por queda do processo
 * (ver recoverPendingNpcTeamVictories em battle/gym.js) e avisa o jogador.
 * Retorna true quando algo foi recuperado e a resposta já foi enviada.
 */
async function deliverPendingNpcVictories(sock, msg, userId, groupId) {
  let recovered;
  try {
    recovered = recoverPendingNpcTeamVictories(userId, groupId);
  } catch (err) {
    // Snapshot não aplicado => nada foi pago e tudo segue pendente para o
    // próximo retry. Bloqueia o comando (não inicia nada novo em cima de um
    // estado inconsistente).
    console.error('[Ginásio 2.0] Falha ao liquidar batalha pendente:', err?.message || err);
    await reply(sock, msg, '⚠️ Não consegui finalizar sua batalha anterior agora. Nada foi perdido — tente o comando novamente em instantes.');
    return true;
  }
  if (recovered.length === 0) return false;
  const body = recovered.map(outcome => outcome.message).join('\n\n');
  await reply(sock, msg, `♻️ *VITÓRIA PENDENTE RECUPERADA!*\nSua última batalha foi vencida antes de uma instabilidade do bot.\n\n${body}`);
  return true;
}

/**
 * Comandos (já normalizados: sem prefixo "pk", subcomando de "!pk ...")
 * que alteram Pokémon/time/HP/PP/posse e portanto NÃO podem rodar enquanto
 * há batalha de Ginásio/Liga ativa. Bloqueio central em handlePokemonCommand;
 * os guards dentro de cada cmd* ficam como defesa em profundidade. Liberados
 * durante a batalha: atacar/trocar/fugir/ginasio/batalhar (reabrem ou operam
 * a tela) e consultas visuais.
 */
const NPC_BATTLE_LOCKED_COMMANDS = new Set([
  'curar', 'heal', 'centro', 'centropokemon',
  'equipar', 'colocar', 'addtime', 'desequipar',
  'guardar', 'remover', 'remtime',
  'lider', 'lead',
  'vender', 'sell', 'mercado', 'market', 'comprarpm', 'buypm', 'lance', 'bid', 'cancelar', 'cancel',
  'doar', 'evoluir', 'evolve', 'sintese', 'sintesepokemon', 'fusao', 'fuse',
  'berry', 'berries', 'fruta', 'frutas', 'usar',
  'pet', 'pokepet', 'fazenda', 'farm',
  'aceitar', 'accept', 'raid', 'joinraid', 'raidataque', 'ranked', 'ranqueado',
  'npc', 'npcpk', 'npcepico', 'npclendario', 'batalhanpc', 'npcbattle'
]);
// "trocar"/"trade" é troca de Pokémon em batalha (sem menção) ou troca entre jogadores (com menção).
const NPC_BATTLE_TRADE_ALIASES = new Set(['trocar', 'trade']);

async function guardNpcBattleCommand(sock, msg, cmd, userId, groupId) {
  const hasMention = Boolean(msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.length > 0);
  const locked = NPC_BATTLE_LOCKED_COMMANDS.has(cmd) || (NPC_BATTLE_TRADE_ALIASES.has(cmd) && hasMention);
  if (!locked) return false;
  // Antes de qualquer mutação: liquida sessões encerradas pela metade (snapshot
  // não aplicado). Sem isso, uma recuperação tardia sobrescreveria com o
  // snapshot antigo o HP/PP alterado por este comando. Falha => avisa e bloqueia;
  // vitória recuperada => avisa e consome o comando.
  if (await deliverPendingNpcVictories(sock, msg, userId, groupId)) return true;
  return await blockIfNpcBattleActive(sock, msg, userId, groupId);
}

// Marcador usado nos IDs dos botões de !atacar/!trocar da tela de batalha de
// Ginásio/Liga para amarrar o clique a uma sessão/turno específicos (ver
// sendNpcTeamBattleScreen e extractBattleActionToken). Protege contra "clique
// antigo": um botão de uma tela anterior (sessão encerrada ou turno já
// avançado) nunca aplica um novo turno — só reenvia a tela atual avisando
// que expirou.
const BATTLE_ACTION_TOKEN_RE = /^@S(\d+)T(\d+)$/;

function buildBattleActionToken(sessionId, turn) {
  return `@S${sessionId}T${turn}`;
}

/**
 * Extrai {sessionId, turn} de um token `@S<id>T<turn>` colocado como o
 * PRIMEIRO argumento de um clique de botão de !atacar/!trocar. Comandos
 * digitados manualmente (sem o token) continuam funcionando exatamente como
 * antes — a validação de sessão/turno só se aplica a cliques de botões desta
 * tela específica.
 */
function extractBattleActionToken(args) {
  if (!args || args.length === 0) return null;
  const match = BATTLE_ACTION_TOKEN_RE.exec(String(args[0]));
  if (!match) return null;
  return { sessionId: match[1], turn: Number(match[2]), rest: args.slice(1) };
}

/**
 * Valida um clique de botão da tela de batalha de Ginásio/Liga contra a
 * sessão/turno atuais. Quando o botão é de uma tela antiga (sessão diferente
 * ou turno já avançado), reenvia a tela ATUAL com um aviso de expiração e
 * sinaliza para o chamador NUNCA aplicar a ação (sem novo turno).
 */
async function resolveBattleActionArgs(sock, msg, userId, groupId, session, args, prefix) {
  const token = extractBattleActionToken(args);
  if (!token) return { args, stale: false };

  if (String(token.sessionId) !== String(session.id) || Number(token.turn) !== Number(session.turn)) {
    await sendNpcTeamBattleScreen(sock, msg, userId, groupId, session, '⚠️ *Essa tela de batalha expirou!* Aqui está a tela atual — escolha novamente:', prefix);
    return { args: token.rest, stale: true };
  }

  return { args: token.rest, stale: false };
}

// ═══════════════════════════════════════════════════
// INICIALIZAÇÃO
// ═══════════════════════════════════════════════════
let initialized = false;

async function initPokemon() {
  if (initialized) return;
  try {
    initPokemonDB();
    initialized = true;
    console.log('[Pokémon MMORPG] Sistema inicializado com sucesso!');

    // Limpeza periódica e verificação de turnos expirados (a cada 5s)
    setInterval(async () => {
      try {
        const switchedBattles = cleanExpiredBattles();
        processExpiredAuctions('all');

        const sock = getPokemonSocket();
        if (sock && Array.isArray(switchedBattles) && switchedBattles.length > 0) {
          for (const item of switchedBattles) {
            const idleTrainer = item.idleUser ? getOrCreateTrainer(item.idleUser, item.groupId) : null;
            const nextTrainer = item.nextTurn ? getOrCreateTrainer(item.nextTurn, item.groupId) : null;
            const idleNick = idleTrainer?.name || (item.idleUser ? item.idleUser.split('@')[0] : 'Jogador');
            const nextNick = nextTrainer?.name || (item.nextTurn ? item.nextTurn.split('@')[0] : 'Oponente');
            const timeoutText = `⏰ *TEMPO DE TURNO ESGOTADO!*\n\n` +
              `⏳ *@${idleNick}* excedeu o tempo de *${item.turnTimeSec}s* para jogar.\n` +
              `👉 Turno passado automaticamente para *@${nextNick}*!`;

            // Envia a tela de batalha completa com imagem e botões para o próximo jogador
            try {
              await sendBattleTurnByGroupId(sock, item.groupId, item.battleId, timeoutText, item.nextTurn, '!');
            } catch (e) {
              // Fallback: envia apenas texto se a tela de batalha falhar
              sock.sendMessage(item.groupId, {
                text: timeoutText,
                mentions: [item.idleUser, item.nextTurn].filter(Boolean)
              }).catch(() => {});
            }
          }
        }
      } catch (e) { /* ignore */ }
    }, 5 * 1000).unref(); // unref: o timer não deve manter o processo vivo (permite testar handlePokemonCommand)
  } catch (err) {
    console.error('[Pokémon MMORPG] Erro na inicialização:', err);
  }
}

// ═══════════════════════════════════════════════════
// HANDLER PRINCIPAL
// ═══════════════════════════════════════════════════

/**
 * Processa um comando Pokémon
 * @param {object} sock - Instância do Baileys
 * @param {object} msg - Mensagem recebida
 * @param {string} command - Comando sem prefixo
 * @param {string[]} args - Argumentos do comando
 * @param {string} userId - ID do usuário
 * @param {string} groupId - ID do grupo
 * @param {string} prefix - Prefixo do bot
 */
/** Normaliza o comando: remove prefixo "pk" embutido e resolve subcomando de "!pk <sub>" / "!pokemon <sub>". */
function normalizePokemonCommand(command, args) {
  let cmd = command.toLowerCase();

  // Tratamento de prefixo pk embutido no comando (ex: "!pkcurar", "!pkshop", "!pkevoluir")
  if (cmd.startsWith('pk') && cmd !== 'pk' && cmd !== 'pokedex' && cmd !== 'pkinfo') {
    const stripped = cmd.slice(2);
    if (stripped) cmd = stripped;
  }

  // Suporte a subcomandos via argumento (ex: "!pk curar", "!pokemon time", "!pk shop")
  if ((cmd === 'pk' || cmd === 'pokemon') && args && args.length > 0) {
    let possibleSub = args[0].toLowerCase();
    if (possibleSub.startsWith('pk') && possibleSub !== 'pokedex' && possibleSub !== 'pkinfo') {
      possibleSub = possibleSub.slice(2);
    }
    cmd = possibleSub;
    args = args.slice(1);
  }

  return { cmd, args };
}

const BOX_TYPE_ALIASES = { fogo: 'fire', agua: 'water', água: 'water', grama: 'grass', eletrico: 'electric', elétrico: 'electric', gelo: 'ice', lutador: 'fighting', veneno: 'poison', terra: 'ground', voador: 'flying', psiquico: 'psychic', psíquico: 'psychic', inseto: 'bug', pedra: 'rock', fantasma: 'ghost', dragao: 'dragon', dragão: 'dragon', sombrio: 'dark', aco: 'steel', aço: 'steel', fada: 'fairy', normal: 'normal' };
const BOX_RARITIES = new Set(['comum', 'incomum', 'raro', 'epico', 'épico', 'lendario', 'lendário', 'mitico', 'mítico']);

function parseBoxArgs(args = []) {
  const options = { search: '', filters: {}, page: 1 };
  const searchParts = [];
  for (let i = 0; i < args.length; i++) {
    const raw = String(args[i] || '').trim();
    const token = raw.toLowerCase();
    const [key, value = ''] = token.split(':', 2);
    if (/^\d+$/.test(token) && i === 0) options.page = Math.max(1, Number(token));
    else if (['buscar', 'pesquisar', 'search'].includes(token)) { searchParts.push(...args.slice(i + 1)); break; }
    else if (key === 'tipo' && value) options.filters.type = BOX_TYPE_ALIASES[value] || value;
    else if (key === 'raridade' && BOX_RARITIES.has(value)) options.filters.rarity = value.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    else if (key === 'nivel' && /^\d+-\d+$/.test(value)) {
      const [min, max] = value.split('-').map(Number);
      options.filters.minLevel = Math.min(min, max);
      options.filters.maxLevel = Math.max(min, max);
    } else if (key === 'ordem' && value) options.filters.sort = value;
    else if (['shiny', 'brilhante'].includes(token)) options.filters.shiny = true;
    else if (['favorito', 'favoritos', 'fav'].includes(token)) options.filters.favorite = true;
    else if (!['buscar', 'pesquisar', 'search'].includes(key)) searchParts.push(raw);
  }
  options.search = searchParts.join(' ').trim();
  return options;
}

function buildBoxArgs(page, search, filters = {}) {
  const parts = [String(page)];
  if (filters.type) parts.push(`tipo:${filters.type}`);
  if (filters.rarity) parts.push(`raridade:${filters.rarity}`);
  if (Number.isFinite(filters.minLevel) && Number.isFinite(filters.maxLevel)) parts.push(`nivel:${filters.minLevel}-${filters.maxLevel}`);
  if (filters.shiny) parts.push('shiny');
  if (filters.favorite) parts.push('favoritos');
  if (filters.sort) parts.push(`ordem:${filters.sort}`);
  if (search) parts.push('buscar', search);
  return parts.join(' ');
}

async function handlePokemonCommand(sock, msg, command, args, userId, groupId, prefix, isOwner, isAdmin) {
  if (sock) setPokemonSocket(sock);
  await initPokemon();

  // Salvar/Atualizar nome de perfil do usuário a partir do WhatsApp (pushName)
  if (msg.pushName && typeof msg.pushName === 'string' && !msg.pushName.includes('@')) {
    try { getOrCreateTrainer(userId, groupId, msg.pushName); } catch (e) {}
  }

  // Rate limiting
  if (!checkRateLimit(userId)) {
    return await reply(sock, msg, '⏱️ Aguarde um momento antes de usar outro comando!');
  }

  let cmd;
  ({ cmd, args } = normalizePokemonCommand(command, args));

  try {
    if (await guardNpcBattleCommand(sock, msg, cmd, userId, groupId)) return;
    switch (cmd) {
      // ─── PERFIL E TREINADOR ───────────────────────────
      case 'pokemon':
      case 'pk':
      case 'perfil':
      case 'pkperfil':
      case 'perfilpk':
        return await cmdProfile(sock, msg, userId, groupId, args, prefix);

      case 'pkeditar':
      case 'editar':
      case 'edit':
        if (args[0] === 'nick' || args[0] === 'name') {
          return await cmdEditNick(sock, msg, userId, groupId, args.slice(1), prefix);
        }
        if (args[0] === 'foto' || args[0] === 'avatar') {
          return await cmdEditPhoto(sock, msg, userId, groupId, args, prefix);
        }
        return await cmdProfile(sock, msg, userId, groupId, ['editar', ...args], prefix);

      case 'curtir':
      case 'pkcurtir':
      case 'like':
      case 'curtida':
        return await cmdLikeProfile(sock, msg, userId, groupId, args, prefix);

      case 'time':
      case 'party':
        return await cmdParty(sock, msg, userId, groupId, prefix);

      case 'curar':
      case 'heal':
      case 'centro':
      case 'centropokemon':
        return await cmdCurar(sock, msg, userId, groupId, prefix);

      case 'box':
        return await cmdBox(sock, msg, userId, groupId, args, prefix);

      case 'comparar':
      case 'compare':
        return await cmdComparePokemon(sock, msg, userId, groupId, args, prefix);

      case 'favoritar':
      case 'pkfavoritar':
      case 'fav':
        return await cmdFavoritePokemon(sock, msg, userId, groupId, args, prefix, true);

      case 'desfavoritar':
      case 'pkdesfavoritar':
      case 'unfav':
        return await cmdFavoritePokemon(sock, msg, userId, groupId, args, prefix, false);

      case 'equipar':
      case 'colocar':
      case 'addtime':
      case 'pkequipar':
      case 'pkcolocar':
        return await cmdEquipar(sock, msg, userId, groupId, args, prefix);

      case 'fundo':
      case 'fundos':
      case 'pkfundo':
      case 'pkfundos':
        return await cmdFundo(sock, msg, userId, groupId, args, prefix);

      case 'borda':
      case 'bordas':
      case 'pkborda':
      case 'pkbordas':
        return await cmdBorda(sock, msg, userId, groupId, args, prefix);

      case 'desequipar':
      case 'pkdesequipar':
        return await cmdDesequipar(sock, msg, userId, groupId, args, prefix);

      case 'guardar':
      case 'remover':
      case 'remtime':
      case 'pkguardar':
      case 'pkremover':
        return await cmdGuardar(sock, msg, userId, groupId, args, prefix);

      case 'lider':
      case 'lead':
      case 'pklider':
      case 'pklead':
        return await cmdLider(sock, msg, userId, groupId, args, prefix);

      case 'pokedex':
      case 'dex':
        return await cmdPokedex(sock, msg, userId, groupId, args);

      case 'pkinfo':
      case 'info':
        return await cmdPokemonInfo(sock, msg, userId, groupId, args);

      // ─── CAPTURA E ITENS ──────────────────────────────
      case 'catch':
      case 'capturar':
        return await cmdCatch(sock, msg, userId, groupId, args, prefix);

      case 'usaritem':
      case 'item':
        return await cmdUseItemInBattle(sock, msg, userId, groupId, args, prefix);

      case 'usar':
        if (args[0] && (SHOP_ITEMS[args[0].toLowerCase()]?.category === 'medicine' || getActiveBattle(userId, groupId))) {
          return await cmdUseItemInBattle(sock, msg, userId, groupId, args, prefix);
        }
        return await cmdUseBerry(sock, msg, userId, groupId, args, prefix);

      case 'berry':
      case 'berries':
      case 'fruta':
      case 'frutas':
        return await cmdUseBerry(sock, msg, userId, groupId, args, prefix);

      // ─── PKFAZENDA & POKÉPET ─────────────────────────────
      case 'pkfazenda':
      case 'fazenda':
      case 'farm':
      case 'pkfarm':
        return await cmdFarm(sock, msg, userId, groupId, args, prefix);

      case 'pokepet':
      case 'pkpet':
      case 'pet':
        return await cmdPet(sock, msg, userId, groupId, args, prefix);

      // ─── SÍNTESE DE POKÉMON ───────────────────────────
      case 'sintese':
      case 'sintesepokemon':
      case 'pksintese':
      case 'fusao':
      case 'fuse':
        return await cmdSintese(sock, msg, userId, groupId, args, prefix);

      // ─── BATALHA ──────────────────────────────────────
      case 'batalhar':
      case 'battle':
      case 'desafiar':
      case 'pvp':
        return await cmdBattle(sock, msg, userId, groupId, args, prefix);

      case 'aceitar':
      case 'accept':
        return await cmdAcceptBattle(sock, msg, userId, groupId, prefix);

      case 'atacar':
      case 'attack':
        return await cmdAttack(sock, msg, userId, groupId, args, prefix);

      case 'statusbatalha':
      case 'battleinfo':
        return await cmdNpcBattleStatus(sock, msg, userId, groupId, false, prefix);

      case 'historicobatalha':
      case 'battlelog':
        return await cmdNpcBattleStatus(sock, msg, userId, groupId, true, prefix);

      case 'trocar':
      case 'trade':
      case 'pktrocar':
      case 'switch':
      case 'pkswitch': {
        const hasMention = Boolean(msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.length > 0);
        const inBattle = Boolean(getActiveBattle(userId, groupId)) || Boolean(getActiveNpcTeamBattle(userId, groupId));
        if (!hasMention && inBattle) {
          return await cmdSwitch(sock, msg, userId, groupId, args, prefix);
        }
        if (cmd === 'switch' || cmd === 'pkswitch') {
          return await cmdSwitch(sock, msg, userId, groupId, args, prefix);
        }
        return await cmdTrade(sock, msg, userId, groupId, args, prefix);
      }

      case 'doar':
      case 'pkdoar':
      case 'doarcoins':
        return await cmdDonate(sock, msg, userId, groupId, args, prefix);

      case 'run':
      case 'fugir':
        return await cmdFlee(sock, msg, userId, groupId);

      // ─── GINÁSIO ──────────────────────────────────────
      case 'ginasio':
      case 'gym':
        return await cmdGym(sock, msg, userId, groupId, args, prefix, isOwner);

      case 'badges':
        return await cmdBadges(sock, msg, userId, groupId, prefix);

      // ─── RAIDS ────────────────────────────────────────
      case 'raid':
      case 'pkraid':
        return await cmdRaid(sock, msg, userId, groupId, args, prefix);

      case 'joinraid':
      case 'pkjoinraid':
        return await cmdJoinRaid(sock, msg, userId, groupId, args);

      case 'raidataque':
      case 'pkraidataque':
        return await cmdRaidAttack(sock, msg, userId, groupId, args);

      // ─── BATALHA CONTRA NPC ─────────────────────────────
      case 'npc':
      case 'pknpc':
      case 'npcpk':
      case 'pknpcepico':
      case 'pknpclendario':
      case 'batalhanpc':
      case 'npcbattle':
        return await cmdNpc(sock, msg, userId, groupId, args, cmd, prefix);

      // ─── EVOLUÇÃO ─────────────────────────────────────
      case 'evoluir':
      case 'evolve':
      case 'pkevoluir':
      case 'pkevolve':
        return await cmdEvolve(sock, msg, userId, groupId, args, prefix);

      // ─── ECONOMIA ─────────────────────────────────────
      case 'daily':
      case 'diario':
        return await cmdDaily(sock, msg, userId, groupId, prefix);

      case 'shop':
      case 'loja':
        return await cmdShop(sock, msg, userId, groupId, prefix);

      case 'comprar':
      case 'buy':
      case 'pkcomprar':
      case 'pkbuy':
        return await cmdBuy(sock, msg, userId, groupId, args, prefix);

      case 'inventario':
      case 'inv':
        return await cmdInventory(sock, msg, userId, groupId, prefix);

      case 'lootbox':
        return await cmdLootbox(sock, msg, userId, groupId, args, prefix);

      // ─── MERCADO ──────────────────────────────────────
      case 'mercado':
      case 'market':
        return await cmdMarket(sock, msg, userId, groupId, args, prefix);

      case 'vender':
      case 'sell':
      case 'pkvender':
      case 'pksell':
        return await cmdSell(sock, msg, userId, groupId, args, prefix);

      case 'comprarpm':
      case 'buypm':
      case 'pkcomprarpm':
      case 'pkbuypm':
        return await cmdBuyMarket(sock, msg, userId, groupId, args, prefix);

      case 'lance':
      case 'bid':
      case 'pklance':
      case 'pkbid':
        return await cmdBid(sock, msg, userId, groupId, args, prefix);

      case 'cancelar':
      case 'cancel':
      case 'pkcancelar':
      case 'pkcancel':
        return await cmdCancelListing(sock, msg, userId, groupId, args, prefix);

      // ─── CLÃS ─────────────────────────────────────────
      case 'clan':
        return await cmdClan(sock, msg, userId, groupId, args, prefix);

      // ─── CONQUISTAS E MISSÕES ─────────────────────────
      case 'conquistas':
      case 'achievements':
        return await cmdAchievements(sock, msg, userId, groupId, prefix);

      case 'missoes':
      case 'quests':
        return await cmdQuests(sock, msg, userId, groupId, prefix);

      // ─── RANKING ──────────────────────────────────────
      case 'ranking':
      case 'top':
        return await cmdRanking(sock, msg, userId, groupId, args, prefix);
      // ─── RANKING GLOBAL ───────────────────────────────
      case 'rankglobal':
      case 'topglobal':
      case 'pkrankglobal':
      case 'pktopglobal':
        return await cmdRankGlobal(sock, msg, userId, groupId, args, prefix);
      // ─── MODOPOKE ─────────────────────────────────────
      case 'modopoke':
      case 'pokeon':
      case 'pokeoff':
        return await cmdModoPoke(sock, msg, userId, groupId, args, cmd, isOwner, isAdmin);

      case 'pksafari':
      case 'biomasafari':
      case 'setsafari':
        return await handlePokedono(sock, msg, ['safari', ...args], userId, isOwner, prefix);
      // ─── BATALHA RANQUEADA ────────────────────────────
      case 'ranked':
      case 'ranqueado':
        return await cmdRankedBattle(sock, msg, userId, groupId, args, prefix);
      // ─── TÍTULOS ──────────────────────────────────────
      case 'titulo':
      case 'titulos':
      case 'title':
        return await cmdTitulos(sock, msg, userId, groupId, args);
      // ─── BIOMA ────────────────────────────────────────
      case 'bioma':
      case 'biome':
        return await cmdBioma(sock, msg, userId, groupId, args);
      // ─── PAINEL ADMIN (POKEDONO) ──────────────────────
      case 'pokedono':
        return await handlePokedono(sock, msg, args, userId, isOwner, prefix);

      case 'menucampeonato':
      case 'campeonato':
      case 'pkcampeonato':
        return await handlePokedono(sock, msg, ['menucampeonato', ...args], userId, isOwner, prefix);

      case 'spawnpoke':
      case 'spawnpokegp':
      case 'spawngp':
      case 'spawngrupo':
        return await handlePokedono(sock, msg, [cmd, ...args], userId, isOwner, prefix);

      case 'transmissao':
      case 'broadcast':
      case 'bcpoke':
      case 'avisopoke':
      case 'pkgrupos':
      case 'gruposon':
      case 'listagrupos':
      case 'adicionarfundo':
      case 'addfundo':
      case 'adicionafundo':
      case 'pkadicionarfundo':
      case 'adicionarborda':
      case 'addborda':
      case 'adicionaborda':
      case 'pkadicionarborda':
      case 'tempospawn':
      case 'settempospawn':
      case 'spawntempo':
      case 'setspawntempo':
        return await handlePokedono(sock, msg, [cmd, ...args], userId, isOwner, prefix);

      case 'daritem':
      case 'enviaritem':
      case 'doaritem':
      case 'darball':
      case 'enviarball':
        return await handlePokedono(sock, msg, ['enviaritem', ...args], userId, isOwner, prefix);

      case 'darpokemon':
      case 'enviarpokemon':
      case 'doarpokemon':
      case 'givepokemon':
      case 'sendpokemon':
        return await handlePokedono(sock, msg, ['enviarpokemon', ...args], userId, isOwner, prefix);

      case 'darcoins':
      case 'enviarcoins':
      case 'doarcoins':
        return await handlePokedono(sock, msg, ['enviarcoins', ...args], userId, isOwner, prefix);

      case 'darxp':
      case 'enviarxp':
      case 'doarxp':
        return await handlePokedono(sock, msg, ['enviarxp', ...args], userId, isOwner, prefix);

      case 'setraidcooldown':
      case 'raidcooldown':
      case 'cooldownraid':
      case 'setraidcootdown':
      case 'setraidcd':
      case 'raidcd':
        return await handlePokedono(sock, msg, ['setraidcooldown', ...args], userId, isOwner, prefix);

      case 'curajoy':
      case 'pkcurajoy':
      case 'setcurajoy':
      case 'curacd':
      case 'setcuracd':
      case 'sethealcooldown':
      case 'healcooldown':
      case 'curacooldown':
      case 'setcuracooldown':
      case 'joycooldown':
      case 'setjoycooldown':
      case 'tempojoy':
        return await handlePokedono(sock, msg, ['curajoy', ...args], userId, isOwner, prefix);

      case 'pkvencedor1':
      case 'pkvencedor2':
      case 'pkvencedor3':
      case 'vencedor1':
      case 'vencedor2':
      case 'vencedor3':
        return await handlePokedono(sock, msg, [cmd.replace('pk', ''), ...args], userId, isOwner, prefix);

      case 'backup':
      case 'pkbackup':
      case 'backupdb':
        return await cmdBackup(sock, msg, userId, groupId, args, prefix, isOwner);

      // ─── AJUDA E TUTORIAL ─────────────────────────────
      case 'pktutorial':
      case 'tutorialpoke':
      case 'poketutorial':
      case 'tutorial':
        return await cmdTutorial(sock, msg, prefix);

      case 'pkhelp':
      case 'pkajuda':
      case 'menupoke':
      case 'menupokemon':
      case 'menupk':
      case 'pkmenu':
      case 'pokemenu':
      case 'pokemonmenu':
        return null; // Retorna null para que index.js envie o menu com mídia via sendMenuWithMedia

      default:
        return null; // Comando não reconhecido
    }
  } catch (err) {
    console.error(`[Pokémon MMORPG] Erro no comando ${cmd}:`, err);
    return await reply(sock, msg, `❌ Ocorreu um erro ao processar o comando. Tente novamente.`);
  }
}

// ═══════════════════════════════════════════════════
// IMPLEMENTAÇÃO DOS COMANDOS
// ═══════════════════════════════════════════════════

async function downloadImageFromMsg(msg) {
  let imageMsg = msg.message?.imageMessage;
  if (!imageMsg) {
    const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
    if (quoted?.imageMessage) {
      imageMsg = quoted.imageMessage;
    } else if (quoted?.viewOnceMessageV2?.message?.imageMessage) {
      imageMsg = quoted.viewOnceMessageV2.message.imageMessage;
    } else if (quoted?.viewOnceMessage?.message?.imageMessage) {
      imageMsg = quoted.viewOnceMessage.message.imageMessage;
    }
  }

  if (!imageMsg) return null;

  try {
    const stream = await downloadContentFromMessage(imageMsg, 'image');
    let buffer = Buffer.from([]);
    for await (const chunk of stream) {
      buffer = Buffer.concat([buffer, chunk]);
    }
    return buffer;
  } catch (err) {
    console.error('[Pokémon MMORPG] Erro ao baixar imagem de perfil:', err);
    return null;
  }
}

async function cmdEditNick(sock, msg, userId, groupId, args, prefix = '!') {
  const newNick = args.join(' ').trim();
  if (!newNick) {
    const buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🖼️ EDITAR FOTO', id: `${prefix}pk editar foto` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 VER PERFIL', id: `${prefix}pk perfil` }) }
    ];
    return await sendInteractiveMessage(
      sock, msg.key.remoteJid,
      '✏️ EDITAR NICKNAME',
      `❌ Por favor, digite o novo nickname desejado!\n\n💡 *Exemplo:*\n• *${prefix}pk editar nick AshKetchum*\n• *perfilpk editar nick Red*`,
      'Perfil do Treinador',
      buttons, msg
    );
  }

  if (newNick.length < 2 || newNick.length > 25) {
    return await reply(sock, msg, '❌ O nickname deve ter entre 2 e 25 caracteres!');
  }

  const cleanNick = newNick.replace(/[\r\n\t]/g, '').trim();
  updateTrainer(userId, groupId, { name: cleanNick });

  const trainer = getOrCreateTrainer(userId, groupId);
  const party = getParty(userId, groupId);

  const buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 VER PERFIL', id: `${prefix}pk perfil` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🖼️ EDITAR FOTO', id: `${prefix}pk editar foto` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) }
  ];

  try {
    const imgBuffer = await generateTrainerProfile(trainer, party);
    await sendInteractiveMessage(sock, msg.key.remoteJid, null, `🎉 *_\`NICKNAME ATUALIZADO\`_*\n\n*Nickname alterado com sucesso para:* *${cleanNick}*!`, 'MMORPG Pokémon', buttons, msg, imgBuffer);
  } catch (e) {
    await sendInteractiveMessage(
      sock, msg.key.remoteJid,
      null,
      `🎉 *_\`NICKNAME ATUALIZADO\`_*\n\nSeu nickname de Treinador foi alterado para: *${cleanNick}*!`,
      'Perfil de Treinador',
      buttons, msg
    );
  }
}

async function cmdEditPhoto(sock, msg, userId, groupId, args, prefix = '!') {
  const imageBuffer = await downloadImageFromMsg(msg);

  if (!imageBuffer || imageBuffer.length === 0) {
    const buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '✏️ EDITAR NICK', id: `${prefix}pk editar nick` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 VER PERFIL', id: `${prefix}pk perfil` }) }
    ];
    return await sendInteractiveMessage(
      sock, msg.key.remoteJid,
      null,
      `🖼️ *_\`EDITAR FOTO DE PERFIL\`_*\n\n` +
      `📸 *Como alterar sua foto de perfil do Treinador:*\n\n` +
      `1️⃣ Envie uma imagem no chat com a legenda:\n*${prefix}pk editar foto* (ou *perfilpk editar foto*)\n\n` +
      `2️⃣ Ou *responda (marque)* qualquer imagem no chat enviando:\n*${prefix}pk editar foto* (ou *perfilpk editar foto*)`,
      'Perfil de Treinador',
      buttons, msg
    );
  }

  try {
    const avatarDir = join(process.cwd(), 'dados/database/pokemon/avatars');
    if (!existsSync(avatarDir)) mkdirSync(avatarDir, { recursive: true });

    const cleanUserId = userId.replace(/[^a-zA-Z0-9_-]/g, '_');
    const avatarPath = join(avatarDir, `${cleanUserId}.jpg`);

    writeFileSync(avatarPath, imageBuffer);
    updateTrainer(userId, groupId, { avatar_url: avatarPath });

    const trainer = getOrCreateTrainer(userId, groupId);
    const party = getParty(userId, groupId);

    const buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 VER PERFIL', id: `${prefix}pk perfil` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '✏️ EDITAR NICK', id: `${prefix}pk editar nick` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) }
    ];

    try {
      const imgBuffer = await generateTrainerProfile(trainer, party);
      await sendInteractiveMessage(sock, msg.key.remoteJid, null, `🎉 *_\`FOTO ATUALIZADA\`_*\n\n*Foto de perfil do Treinador atualizada com sucesso, ${trainer.name}!*`, 'MMORPG Pokémon', buttons, msg, imgBuffer);
    } catch (e) {
      await sendInteractiveMessage(
        sock, msg.key.remoteJid,
        null,
        `🎉 *_\`FOTO ATUALIZADA\`_*\n\nSua foto de perfil de Treinador foi atualizada com sucesso!`,
        'Perfil de Treinador',
        buttons, msg
      );
    }
  } catch (err) {
    console.error('[Pokémon MMORPG] Erro ao alterar foto de perfil:', err);
    await reply(sock, msg, `❌ Ocorreu um erro ao salvar a foto de perfil: ${err.message}`);
  }
}

async function cmdProfile(sock, msg, userId, groupId, args = [], prefix = '!') {
  const sub = args[0]?.toLowerCase();

  if (sub === 'editar' || sub === 'edit') {
    const sub2 = args[1]?.toLowerCase();
    if (sub2 === 'nick' || sub2 === 'name') {
      return await cmdEditNick(sock, msg, userId, groupId, args.slice(2), prefix);
    }
    if (sub2 === 'foto' || sub2 === 'avatar') {
      return await cmdEditPhoto(sock, msg, userId, groupId, args, prefix);
    }

    const editRows = [
      { title: '✏️ Alterar Nickname', description: 'Definir um novo nome de treinador', id: `${prefix}pk editar nick` },
      { title: '🖼️ Alterar Foto de Perfil', description: 'Definir foto de perfil (marcando imagem)', id: `${prefix}pk editar foto` }
    ];
    const buttons = [
      {
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '⚙️ EDITAR PERFIL DO TREINADOR',
          sections: [{ title: 'Opções de Personalização', rows: editRows }]
        })
      },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '✏️ EDITAR NICK', id: `${prefix}pk editar nick` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🖼️ EDITAR FOTO', id: `${prefix}pk editar foto` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 VER PERFIL', id: `${prefix}pk perfil` }) }
    ];
    return await sendInteractiveMessage(
      sock, msg.key.remoteJid,
      '⚙️ EDITAR PERFIL',
      `Escolha o que deseja alterar no seu perfil de treinador nos botões abaixo:\n\n• *Nick:* ${prefix}pk editar nick [novo_nick]\n• *Foto:* Marque uma imagem e envie ${prefix}pk editar foto`,
      'Perfil de Treinador',
      buttons, msg
    );
  }

  if (sub === 'nick' || sub === 'name') {
    return await cmdEditNick(sock, msg, userId, groupId, args.slice(1), prefix);
  }
  if (sub === 'foto' || sub === 'avatar') {
    return await cmdEditPhoto(sock, msg, userId, groupId, args, prefix);
  }
  if (sub === 'fundo' || sub === 'fundos') {
    return await cmdFundo(sock, msg, userId, groupId, args.slice(1), prefix);
  }
  if (sub === 'borda' || sub === 'bordas') {
    return await cmdBorda(sock, msg, userId, groupId, args.slice(1), prefix);
  }
  if (sub === 'curtir' || sub === 'like') {
    return await cmdLikeProfile(sock, msg, userId, groupId, args.slice(1), prefix);
  }

  const mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0] ||
                    msg.message?.extendedTextMessage?.contextInfo?.participant;
  
  const targetId = (mentioned && mentioned.includes('@')) ? mentioned : userId;
  const isSelf = targetId === userId;

  const trainer = getOrCreateTrainer(targetId, groupId);
  const party = getParty(targetId, groupId);
  const leadPokemon = party[0];
  const trainerName = trainer?.name || targetId.split('@')[0];
  const likesCount = getProfileLikesCount(targetId);
  const pokedexCount = getPokedexCount(targetId);

  let text = isSelf ? `🎮 *_\`PERFIL DO TREINADOR\`_* 🎮\n\n` : `🎮 *_\`PERFIL DE ${trainerName.toUpperCase()}\`_* 🎮\n\n`;
  text += `👤 *${trainerName}*\n`;
  if (trainer.is_champion) text += `👑 *CAMPEÃO POKÉMON*\n`;
  text += `⭐ Nível: *${trainer.level}* | XP: ${trainer.exp}\n`;
  text += `💰 PokéCoins: *${(trainer.pokecoins || 0).toLocaleString()}*\n`;
  text += `🔥 Streak: *${trainer.streak_count || 0} dias*\n`;
  text += `❤️ Curtidas: *${likesCount}*\n\n`;

  text += `📊 *Estatísticas:*\n`;
  text += `• 🎯 Capturas: ${trainer.total_catches || 0}\n`;
  text += `• ✨ Shinies: ${trainer.total_shinies || 0}\n`;
  text += `• ⭐ Lendários: ${trainer.total_legendaries || 0}\n`;
  text += `• ⚔️ Batalhas: ${trainer.total_battles || 0} (${trainer.battles_won || 0}V)\n`;
  text += `• 🏅 Badges: ${(trainer.badges || []).length}/8\n`;
  text += `• 📖 Pokédex: ${pokedexCount} espécies\n\n`;

  if (leadPokemon) {
    text += `🏆 *Pokémon Principal:*\n`;
    text += `${RARITY_EMOJI[leadPokemon.rarity] || '⚪'} *${formatPokemonName(leadPokemon.species_name)}* ${leadPokemon.is_shiny ? '✨' : ''}\n`;
    text += `Nv.${leadPokemon.level} | HP: ${leadPokemon.current_hp}/${leadPokemon.stat_hp}\n\n`;
  }

  const profileRows = [
    { title: '✏️ Alterar Nickname', description: 'Definir novo nome de treinador', id: `${prefix}pk editar nick` },
    { title: '🖼️ Alterar Foto de Perfil', description: 'Alterar foto de perfil marcando imagem', id: `${prefix}pk editar foto` },
    { title: '❤️ Curtir Perfil', description: 'Curtir este perfil de treinador', id: `${prefix}pk curtir @${targetId.split('@')[0]}` },
    { title: '⚡ Ver Seu Time', description: 'Ver e gerenciar seu time ativo (6 slots)', id: `${prefix}pk time` },
    { title: '🎒 Abrir Inventário', description: 'Ver Pokébolas, Poções e itens', id: `${prefix}pk inv` },
    { title: '🖼️ Gerenciar Fundo', description: 'Ver e equipar fundos de perfil', id: `${prefix}pk fundo` },
    { title: '🔲 Gerenciar Borda', description: 'Ver e equipar bordas de perfil', id: `${prefix}pk borda` }
  ];

  const buttons = isSelf ? [
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '⚙️ GERENCIAR PERFIL DO TREINADOR',
        sections: [{ title: 'Ações de Perfil', rows: profileRows }]
      })
    },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '✏️ EDITAR NICK', id: `${prefix}pk editar nick` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🖼️ EDITAR FOTO', id: `${prefix}pk editar foto` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🖼️ FUNDO', id: `${prefix}pk fundo` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🔲 BORDA', id: `${prefix}pk borda` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '❤️ CURTIR', id: `${prefix}pk curtir @${targetId.split('@')[0]}` }) }
  ] : [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚔️ DESAFIAR', id: `${prefix}pk batalhar @${targetId.split('@')[0]}` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🤝 TROCAR', id: `${prefix}pk trocar @${targetId.split('@')[0]}` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '❤️ CURTIR', id: `${prefix}pk curtir @${targetId.split('@')[0]}` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ MEU TIME', id: `${prefix}pk time` }) }
  ];

  try {
    const imgBuffer = await generateTrainerProfile(trainer, party);
    await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'MMORPG Pokémon', buttons, msg, imgBuffer);
  } catch (e) {
    await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'MMORPG Pokémon', buttons, msg);
  }
}

async function cmdLikeProfile(sock, msg, userId, groupId, args = [], prefix = '!') {
  const mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0] ||
                    msg.message?.extendedTextMessage?.contextInfo?.participant;
  
  let targetId = (mentioned && mentioned.includes('@')) ? mentioned : null;
  if (!targetId && args[0]) {
    const cleanArg = args[0].replace('@', '').trim();
    if (cleanArg) targetId = `${cleanArg}@s.whatsapp.net`;
  }

  if (!targetId) {
    return await reply(sock, msg, '❌ Marque ou especifique o treinador que deseja curtir! Ex: *!pk curtir @user*');
  }

  const result = likeProfile(targetId, userId);
  if (!result.success) {
    const buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 VER PERFIL', id: `${prefix}pk perfil @${targetId.split('@')[0]}` }) }
    ];
    return await sendInteractiveMessage(sock, msg.key.remoteJid, null, `${result.message}`, 'Sistema de Curtidas', buttons, msg);
  }

  const targetTrainer = getOrCreateTrainer(targetId, groupId);
  const likesCount = getProfileLikesCount(targetId);

  const buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 VER PERFIL', id: `${prefix}pk perfil @${targetId.split('@')[0]}` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚔️ DESAFIAR', id: `${prefix}pk batalhar @${targetId.split('@')[0]}` }) }
  ];

  return await sendInteractiveMessage(
    sock, msg.key.remoteJid, null,
    `❤️ *_\`CURTIDA REGISTRADA!\`_*\n\n` +
    `🎉 Você curtiu o perfil do treinador *${targetTrainer.name}*!\n` +
    `❤️ Total de curtidas de *${targetTrainer.name}*: *${likesCount}*`,
    'Sistema de Curtidas',
    buttons, msg
  );
}

async function cmdParty(sock, msg, userId, groupId, prefix = '!') {
  const mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0] ||
                    msg.message?.extendedTextMessage?.contextInfo?.participant;
  
  const targetId = (mentioned && mentioned.includes('@')) ? mentioned : userId;
  const isSelf = targetId === userId;

  const targetTrainer = getOrCreateTrainer(targetId, groupId);
  const targetName = targetTrainer?.name || targetId.split('@')[0];
  const party = getParty(targetId, groupId);
  if (party.length === 0) {
    return await reply(sock, msg, isSelf ? `❌ Seu time está vazio! Capture Pokémon para começar.` : `❌ O time de *@${targetName}* está vazio!`);
  }

  let text = isSelf ? `⚡ *_\`SEU TIME POKÉMON\`_* ⚡ (${party.length}/6)\n\n` : `⚡ *_\`TIME DE TREINADOR\`_* ⚡ (@${targetName})\n\n`;
  for (let i = 0; i < party.length; i++) {
    const p = party[i];
    const hpBar = generateHPBar(p.current_hp, p.stat_hp);
    const statusEmoji = p.status_condition && p.status_condition !== 'none' ? '⚠️' : '✅';
    const xpInfo = getPokemonXpInfo(p.level, p.exp);
    text += `${i + 1}. ${statusEmoji} ${RARITY_EMOJI[p.rarity] || '⚪'} *${formatPokemonName(p.species_name)}* ${p.is_shiny ? '✨' : ''}${p.is_alpha ? '🔴' : ''} (ID: #${p.id})\n`;
    text += `   Nv.${p.level} | ${hpBar} ${p.current_hp}/${p.stat_hp} HP\n`;
    text += `   ⭐ XP: ${xpInfo.formattedText}\n`;
    text += `   🌿 ${p.nature} | ✨ ${p.ability}\n\n`;
  }

  const partyRows = [];
  for (const p of party) {
    const pName = formatPokemonName(p.species_name);
    partyRows.push({
      header: `⭐ ${pName} (#${p.id})`,
      title: `👑 Definir ${pName} como Líder`,
      description: `Colocar #${p.id} Nv.${p.level} na 1ª posição do time`,
      id: `${prefix}pk lider ${p.id}`
    });
    if (party.length > 1) {
      partyRows.push({
        header: `📦 ${pName} (#${p.id})`,
        title: `📥 Guardar ${pName} no Box`,
        description: `Mover #${p.id} Nv.${p.level} para o Box reserva`,
        id: `${prefix}pk guardar ${p.id}`
      });
    }
  }

  const buttons = isSelf ? [
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '⚙️ GERENCIAR TIME',
        sections: [{ title: 'Ações dos Pokémon do Time', rows: partyRows }]
      })
    },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏥 CURAR TIME', id: `${prefix}pk curar` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 VER BOX', id: `${prefix}pk box` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎒 INVENTÁRIO', id: `${prefix}pk inv` }) }
  ] : [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚔️ DESAFIAR', id: `${prefix}pk batalhar @${targetId.split('@')[0]}` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🤝 TROCAR', id: `${prefix}pk trocar @${targetId.split('@')[0]}` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏥 MEU TIME', id: `${prefix}pk time` }) }
  ];

  const trainer = getOrCreateTrainer(targetId, groupId);

  let imgBuffer = null;
  try {
    imgBuffer = await generateTeamCard(trainer, party);
  } catch (err) {
    console.error('[Pokémon] Erro ao gerar card de time:', err);
  }

  await sendInteractiveMessage(
    sock,
    msg.key.remoteJid,
    null,
    text,
    'Clique no botão acima para gerenciar ou nos botões rápidos',
    buttons,
    msg,
    imgBuffer
  );
}

async function cmdCurar(sock, msg, userId, groupId, prefix = '!') {
  if (await blockIfNpcBattleActive(sock, msg, userId, groupId)) return;
  const party = getParty(userId, groupId);
  if (!party || party.length === 0) {
    return await reply(sock, msg, '❌ Você não tem nenhum Pokémon no seu time!');
  }

  // Verificar se algum Pokémon do time realmente precisa de cura
  const needsHeal = party.some(p => {
    const curHp = Number(p.current_hp);
    const maxHp = Number(p.stat_hp);
    if (isNaN(curHp) || isNaN(maxHp) || p.current_hp === null || p.stat_hp === null || curHp < maxHp) return true;
    if (p.status_condition && p.status_condition !== 'none') return true;
    if (p.moves && p.moves.some(m => (m.pp || 0) < (m.maxPp || 20))) return true;
    return false;
  });

  if (!needsHeal) {
    const buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏟️ GINÁSIO', id: `${prefix}pk ginasio` }) }
    ];
    return await sendInteractiveMessage(
      sock, msg.key.remoteJid,
      '🏥 CENTRO POKÉMON',
      `💚 Todos os Pokémon do seu time já estão com **100% de HP e PP**!\n\nNenhuma cura é necessária no momento.`,
      'Time 100% saudável',
      buttons, msg
    );
  }

  // Verificar Cooldown configurável da Enfermeira Joy (padrão 60 min ou definido pelo Dono)
  const trainer = getOrCreateTrainer(userId, groupId);
  const now = Date.now();
  const lastHeal = trainer.last_heal || 0;
  const joyCooldownMin = parseInt(getSystemSetting('pokemon_joy_cooldown_min', '60'));
  const cooldownMinutes = isNaN(joyCooldownMin) ? 60 : joyCooldownMin;
  const cooldown = cooldownMinutes * 60 * 1000;

  if (cooldown > 0 && (now - lastHeal < cooldown)) {
    const remaining = cooldown - (now - lastHeal);
    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);

    const timeStr = minutes > 0 ? `${minutes} min e ${seconds} s` : `${seconds} s`;

    const buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎒 INVENTÁRIO', id: `${prefix}pk inv` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🛒 SHOP', id: `${prefix}pk shop` }) }
    ];

    return await sendInteractiveMessage(
      sock,
      msg.key.remoteJid,
      '🏥 CENTRO POKÉMON',
      `⏱️ *CENTRO POKÉMON EM RECUPERAÇÃO*\n\nA Enfermeira Joy está atendendo outros Pokémon no momento.\n\n` +
      `⏳ Por favor, aguarde *${timeStr}* para poder curar seu time novamente no Centro Pokémon!\n\n` +
      `💡 _Dica: Você pode comprar e usar Poções do seu inventário a qualquer momento na loja com ${prefix}pk shop!_`,
      'Aguarde o tempo de recarga de 1 hora',
      buttons,
      msg
    );
  }

  // Curar Pokémon do time
  let healedCount = 0;
  for (const poke of party) {
    healPokemon(poke.id);
    healedCount++;
  }

  // Atualizar timestamp da última cura
  updateTrainer(userId, groupId, { last_heal: now });

  const text = `🏥 *CENTRO POKÉMON* 🏥\n\nA Enfermeira Joy curou a vida e restaurou os movimentos de todos os *${healedCount} Pokémon* do seu time! ✨\n\n⏱️ *Próxima cura gratuita no Centro Pokémon em 1 hora.*`;

  const buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎒 INVENTÁRIO', id: `${prefix}pk inv` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏟️ GINÁSIO', id: `${prefix}pk ginasio` }) }
  ];

  await sendInteractiveMessage(sock, msg.key.remoteJid, '🏥 CENTRO POKÉMON', text, 'Time 100% restaurado!', buttons, msg);
}

async function ensurePokemonTypesForOwner(userId) {
  const db = getDB();
  const missing = db.prepare('SELECT DISTINCT species_id FROM pokemon WHERE owner_id = ? AND in_box = 1 AND type1 IS NULL').all(userId);
  for (const { species_id: speciesId } of missing) {
    try {
      const data = await getPokemon(speciesId);
      const types = (data?.types || []).map(t => typeof t === 'string' ? t : t?.type?.name).filter(Boolean);
      if (types.length) db.prepare('UPDATE pokemon SET type1 = ?, type2 = ? WHERE owner_id = ? AND species_id = ?').run(types[0], types[1] || null, userId, speciesId);
    } catch (error) {
      console.warn(`[Pokémon Box] Não foi possível identificar o tipo da espécie #${speciesId}:`, error?.message || error);
    }
  }
}

async function cmdBox(sock, msg, userId, groupId, args, prefix = '!') {
  if (['ajuda', 'help', 'filtros'].includes(String(args[0] || '').toLowerCase())) {
    return await reply(sock, msg, `🔎 *FILTROS DA POKÉMON BOX*

Combine quantos filtros quiser:
• *tipo:fogo* — tipo do Pokémon
• *raridade:raro* — comum, incomum, raro, épico, lendário ou mítico
• *nivel:30-60* — intervalo de nível
• *shiny* — somente brilhantes
• *favoritos* — somente protegidos
• *ordem:nivel* — recente, antigo, nível, nivel_asc, nome ou id
• *buscar pikachu* — nome ou ID

Exemplo: *${prefix}pk box tipo:fogo nivel:40-100 shiny ordem:nivel*`);
  }
  const { page, search: requestedSearch, filters } = parseBoxArgs(args);
  if (filters.type) await ensurePokemonTypesForOwner(userId);
  const perPage = 15;
  const box = getBox(userId, groupId, page, perPage, requestedSearch, filters);
  const totalCount = countBoxPokemon(userId, groupId, requestedSearch, filters);

  if (totalCount === 0) {
    const party = getParty(userId, groupId);
    if (party.length > 0) {
      return await reply(sock, msg, `📦 Seu Box está vazio! (Todos os seus ${party.length} Pokémon estão no seu time. Use *${prefix}pk time* para ver sua equipe).`);
    }
    const searchHint = requestedSearch ? ` para a busca *${requestedSearch}*` : ' com esses filtros';
    return await reply(sock, msg, `📦 Nenhum Pokémon encontrado${searchHint}.

Use *${prefix}pk box* para limpar a busca ou confira os filtros informados.`);
  }

  const totalPages = Math.max(1, Math.ceil(totalCount / perPage));

  const activeFilters = [
    requestedSearch && `busca=${requestedSearch}`, filters.type && `tipo=${filters.type}`,
    filters.rarity && `raridade=${filters.rarity}`,
    filters.shiny && 'shiny', filters.favorite && 'favoritos',
    Number.isFinite(filters.minLevel) && `nível=${filters.minLevel}-${filters.maxLevel}`,
    filters.sort && `ordem=${filters.sort}`
  ].filter(Boolean);
  let text = `📦 *POKÉMON BOX* • ${totalCount} resultado(s) • pág. ${page}/${totalPages}\n`;
  if (activeFilters.length) text += `🔎 ${activeFilters.join(' • ')}\n`;
  text += '\n';
  for (const p of box) {
    const xpInfo = getPokemonXpInfo(p.level, p.exp);
    text += `#${p.id} ${RARITY_EMOJI[p.rarity] || '⚪'} *${formatPokemonName(p.species_name)}* ${p.is_shiny ? '✨' : ''}${p.is_alpha ? '🔴' : ''}${p.is_favorite ? ' ⭐' : ''} Nv.${p.level} | ⭐ XP: ${xpInfo.formattedText}\n`;
  }

  const boxRows = box.map(p => {
    const pName = formatPokemonName(p.species_name);
    return {
      header: `#${p.id} ${pName} Nv.${p.level}`,
      title: `⚡ Equipar ${pName} no Time`,
      description: `Mover #${p.id} do Box para sua equipe ativa`,
      id: `${prefix}pk equipar ${p.id}`
    };
  });

  const buttons = [];
  if (boxRows.length > 0) {
    buttons.push({
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '⚡ EQUIPAR POKÉMON DA BOX',
        sections: [{ title: `Pokémon no Box (Pág ${page})`, rows: boxRows }]
      })
    });
  }

  if (page > 1) {
    buttons.push({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: `⬅️ PÁG ${page - 1}`, id: `${prefix}pk box ${buildBoxArgs(page - 1, requestedSearch, filters)}` }) });
  }
  if (page < totalPages) {
    buttons.push({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: `➡️ PÁG ${page + 1}`, id: `${prefix}pk box ${buildBoxArgs(page + 1, requestedSearch, filters)}` }) });
  }
  buttons.push({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🔎 FILTROS', id: `${prefix}pk box ajuda` }) });
  const trainer = getOrCreateTrainer(userId, groupId);

  let imgBuffer = null;
  try {
    imgBuffer = await generateBoxCard(trainer, box, page, totalPages, requestedSearch);
  } catch (err) {
    console.error('[Pokémon] Erro ao gerar card de box:', err);
  }

  await sendInteractiveMessage(
    sock,
    msg.key.remoteJid,
    null,
    text,
    'Selecione no menu acima para equipar no time ou use a navegação',
    buttons,
    msg,
    imgBuffer
  );
}

function statComparisonLine(label, a, b) {
  const av = Number(a) || 0;
  const bv = Number(b) || 0;
  const markerA = av > bv ? ' ◀' : '';
  const markerB = bv > av ? ' ▶' : '';
  return `${label.padEnd(4)} ${String(av).padStart(3)}${markerA} | ${String(bv).padStart(3)}${markerB}`;
}

async function cmdComparePokemon(sock, msg, userId, groupId, args, prefix = '!') {
  const terms = args.slice(0, 2).map(value => String(value || '').trim().toLowerCase()).filter(Boolean);
  if (terms.length < 2) return await reply(sock, msg, `⚖️ Use: *${prefix}pk comparar <ID ou espécie> <ID ou espécie>*\nExemplos: *${prefix}pk comparar 15 42* ou *${prefix}pk comparar raichu pikachu*`);

  const db = getDB();
  const resolveTerm = (term, excludedId = null) => {
    const numericId = Number.parseInt(term, 10);
    if (/^\d+$/.test(term) && numericId > 0) {
      const pokemon = getPokemonById(numericId);
      return pokemon?.owner_id === userId && String(pokemon.id) !== String(excludedId) ? pokemon : null;
    }
    const row = db.prepare(`SELECT * FROM pokemon
      WHERE owner_id = ? AND LOWER(species_name) = ? AND (? IS NULL OR id <> ?)
      ORDER BY is_favorite DESC, level DESC, id ASC LIMIT 1`).get(userId, term.replace(/\s+/g, '-'), excludedId, excludedId);
    return row ? parsePokemon(row) : null;
  };
  const a = resolveTerm(terms[0]);
  const b = resolveTerm(terms[1], a?.id ?? null);
  if (!a || !b) {
    const sameSpeciesHint = terms[0] === terms[1] ? ' Para comparar a mesma espécie, você precisa possuir pelo menos dois exemplares.' : '';
    return await reply(sock, msg, `❌ Não encontrei dois Pokémon correspondentes na sua coleção.${sameSpeciesHint}\n\nUse os IDs exibidos em *${prefix}pk box* ou informe dois nomes de espécie.`);
  }
  const ivTotal = p => ['iv_hp', 'iv_atk', 'iv_def', 'iv_spa', 'iv_spd', 'iv_spe'].reduce((sum, key) => sum + (Number(p[key]) || 0), 0);
  const aName = formatPokemonName(a.species_name);
  const bName = formatPokemonName(b.species_name);
  const lines = [
    statComparisonLine('HP', a.stat_hp, b.stat_hp), statComparisonLine('ATK', a.stat_atk, b.stat_atk),
    statComparisonLine('DEF', a.stat_def, b.stat_def), statComparisonLine('SPA', a.stat_spa, b.stat_spa),
    statComparisonLine('SPD', a.stat_spd, b.stat_spd), statComparisonLine('SPE', a.stat_spe, b.stat_spe),
    statComparisonLine('IV', ivTotal(a), ivTotal(b))
  ];
  return await reply(sock, msg, `⚖️ *COMPARAÇÃO DE POKÉMON*

*#${a.id} ${aName}* (Nv.${a.level})
versus
*#${b.id} ${bName}* (Nv.${b.level})

\`ATR   ${aName.slice(0, 8)} | ${bName.slice(0, 8)}\`
\`${lines.join('\n')}\`

◀/▶ indica o maior valor. IV mostra a soma dos 6 atributos (máx. 186).`);
}

async function cmdFavoritePokemon(sock, msg, userId, groupId, args, prefix = '!', shouldFavorite) {
  const pokemonId = Number.parseInt(args[0], 10);
  if (!Number.isInteger(pokemonId) || pokemonId <= 0) {
    return await reply(sock, msg, `❌ Use: *${prefix}pk ${shouldFavorite ? 'favoritar' : 'desfavoritar'} <ID do Pokémon>*`);
  }
  const pokemon = getPokemonById(pokemonId);
  if (!pokemon || pokemon.owner_id !== userId) return await reply(sock, msg, '❌ Pokémon não encontrado!');
  if (Boolean(pokemon.is_favorite) === shouldFavorite) {
    return await reply(sock, msg, shouldFavorite
      ? `⭐ *${formatPokemonName(pokemon.species_name)}* já está favoritado e protegido.`
      : `ℹ️ *${formatPokemonName(pokemon.species_name)}* não está marcado como favorito.`);
  }
  updatePokemon(pokemonId, { is_favorite: shouldFavorite ? 1 : 0 });
  return await reply(sock, msg, shouldFavorite
    ? `⭐ *${formatPokemonName(pokemon.species_name)}* foi favoritado! Ele fica protegido de síntese e venda até você usar *${prefix}pk desfavoritar ${pokemonId}*.`
    : `✅ Favorito removido de *${formatPokemonName(pokemon.species_name)}*.`);
}

async function cmdFundo(sock, msg, userId, groupId, args = [], prefix = '!') {
  const trainer = getOrCreateTrainer(userId, groupId);
  const trainerName = trainer?.name || userId.split('@')[0];
  const cosmeticsData = getTrainerCosmetics(userId);

  const fundosOwned = [];
  for (const [itemId, qty] of Object.entries(cosmeticsData.inventory || {})) {
    if (qty > 0) {
      const cos = getCosmetic(itemId);
      if (cos && cos.type === 'fundo') {
        fundosOwned.push({ ...cos, quantity: qty });
      }
    }
  }

  const currentFundo = getCosmetic(cosmeticsData.equipped_fundo);

  let text = `🖼️ *_\`GERENCIADOR DE FUNDOS DE PERFIL\`_* 🖼️\n\n`;
  text += `👤 Treinador: *${trainerName}*\n`;
  text += `🎨 Fundo Equipado: ${currentFundo ? `${currentFundo.emoji} *${currentFundo.name}*` : '❌ _Nenhum (Padrão)_'}\n\n`;

  if (fundosOwned.length === 0) {
    text += `📦 *Seus Fundos Possuídos: (0)*\n`;
    text += `_Você ainda não possui nenhum fundo no seu inventário._`;
  } else {
    text += `📦 *Seus Fundos Disponíveis (${fundosOwned.length}):*\n`;
    for (const f of fundosOwned) {
      const isEquipped = cosmeticsData.equipped_fundo === f.id;
      text += `• ${f.emoji} *${f.name}* (\`${f.id}\`) ${isEquipped ? '🟢 *(Equipado)*' : ''}\n`;
    }
    text += `\n💡 Use *${prefix}pk equipar [id_do_fundo]* para equipar ou selecione abaixo:`;
  }

  const fundoRows = fundosOwned.map(f => ({
    header: `${f.emoji} ${f.name}`,
    title: cosmeticsData.equipped_fundo === f.id ? `🟢 ${f.name} (Equipado)` : `🖼️ Equipar ${f.name}`,
    description: `Definir ${f.name} como fundo de perfil`,
    id: `${prefix}pk equipar ${f.id}`
  }));

  const buttons = [];
  if (fundoRows.length > 0) {
    buttons.push({
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '🖼️ EQUIPAR FUNDO',
        sections: [{ title: 'Fundos Possuídos', rows: fundoRows }]
      })
    });
  }

  if (cosmeticsData.equipped_fundo) {
    buttons.push({
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({ display_text: '❌ DESEQUIPAR FUNDO', id: `${prefix}pk desequipar fundo` })
    });
  }

  buttons.push({
    name: 'quick_reply',
    buttonParamsJson: JSON.stringify({ display_text: '🔲 GERENCIAR BORDAS', id: `${prefix}pk borda` })
  });
  buttons.push({
    name: 'quick_reply',
    buttonParamsJson: JSON.stringify({ display_text: '🎮 PERFIL', id: `${prefix}pk` })
  });

  await sendInteractiveMessage(
    sock, msg.key.remoteJid,
    null,
    text,
    'Cosméticos visuais do Treinador',
    buttons, msg
  );
}

async function cmdBorda(sock, msg, userId, groupId, args = [], prefix = '!') {
  const trainer = getOrCreateTrainer(userId, groupId);
  const trainerName = trainer?.name || userId.split('@')[0];
  const cosmeticsData = getTrainerCosmetics(userId);

  const bordasOwned = [];
  for (const [itemId, qty] of Object.entries(cosmeticsData.inventory || {})) {
    if (qty > 0) {
      const cos = getCosmetic(itemId);
      if (cos && cos.type === 'borda') {
        bordasOwned.push({ ...cos, quantity: qty });
      }
    }
  }

  const currentBorda = getCosmetic(cosmeticsData.equipped_borda);

  let text = `🔲 *_\`GERENCIADOR DE BORDAS DE PERFIL\`_* 🔲\n\n`;
  text += `👤 Treinador: *${trainerName}*\n`;
  text += `🎨 Borda Equipada: ${currentBorda ? `${currentBorda.emoji} *${currentBorda.name}*` : '❌ _Nenhuma (Padrão)_'}\n\n`;

  if (bordasOwned.length === 0) {
    text += `📦 *Suas Bordas Possuídas: (0)*\n`;
    text += `_Você ainda não possui nenhuma borda no seu inventário._`;
  } else {
    text += `📦 *Suas Bordas Disponíveis (${bordasOwned.length}):*\n`;
    for (const b of bordasOwned) {
      const isEquipped = cosmeticsData.equipped_borda === b.id;
      text += `• ${b.emoji} *${b.name}* (\`${b.id}\`) ${isEquipped ? '🟢 *(Equipada)*' : ''}\n`;
    }
    text += `\n💡 Use *${prefix}pk equipar [id_da_borda]* para equipar ou selecione abaixo:`;
  }

  const bordaRows = bordasOwned.map(b => ({
    header: `${b.emoji} ${b.name}`,
    title: cosmeticsData.equipped_borda === b.id ? `🟢 ${b.name} (Equipada)` : `🔲 Equipar ${b.name}`,
    description: `Definir ${b.name} como moldura de perfil`,
    id: `${prefix}pk equipar ${b.id}`
  }));

  const buttons = [];
  if (bordaRows.length > 0) {
    buttons.push({
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '🔲 EQUIPAR BORDA',
        sections: [{ title: 'Bordas Possuídas', rows: bordaRows }]
      })
    });
  }

  if (cosmeticsData.equipped_borda) {
    buttons.push({
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({ display_text: '❌ DESEQUIPAR BORDA', id: `${prefix}pk desequipar borda` })
    });
  }

  buttons.push({
    name: 'quick_reply',
    buttonParamsJson: JSON.stringify({ display_text: '🖼️ GERENCIAR FUNDOS', id: `${prefix}pk fundo` })
  });
  buttons.push({
    name: 'quick_reply',
    buttonParamsJson: JSON.stringify({ display_text: '🎮 PERFIL', id: `${prefix}pk` })
  });

  await sendInteractiveMessage(
    sock, msg.key.remoteJid,
    null,
    text,
    'Cosméticos visuais do Treinador',
    buttons, msg
  );
}

async function cmdEquipar(sock, msg, userId, groupId, args = [], prefix = '!') {
  if (!args || args.length === 0) {
    return await reply(sock, msg, `❌ Informe o ID do Pokémon ou do Cosmético que deseja equipar!\nExemplo: *${prefix}pk equipar 15* ou *${prefix}pk equipar bordadourada*`);
  }

  const arg0 = String(args[0]).toLowerCase().trim();

  // 1. Verificar se é um subcomando de fundo/borda
  if (arg0 === 'fundo' || arg0 === 'fundos') {
    if (args[1]) {
      const res = equipCosmetic(userId, args[1]);
      return await reply(sock, msg, res.message);
    }
    return await cmdFundo(sock, msg, userId, groupId, args.slice(1), prefix);
  }

  if (arg0 === 'borda' || arg0 === 'bordas') {
    if (args[1]) {
      const res = equipCosmetic(userId, args[1]);
      return await reply(sock, msg, res.message);
    }
    return await cmdBorda(sock, msg, userId, groupId, args.slice(1), prefix);
  }

  // 2. Verificar se é o ID de um cosmético cadastrado (ex: bordadourada, fundosafaridourado)
  const cosmetic = getCosmetic(arg0);
  if (cosmetic) {
    const res = equipCosmetic(userId, arg0);
    return await reply(sock, msg, res.message);
  }

  // 3. Caso contrário, tratar como ID de Pokémon (numérico)
  const pokemonId = parseInt(arg0);
  if (isNaN(pokemonId)) {
    return await reply(sock, msg, `❌ Cosmético ou Pokémon com ID "${arg0}" não foi encontrado!\nUse *${prefix}pk fundo*, *${prefix}pk borda* ou *${prefix}pk box* para ver seus itens/Pokémon.`);
  }

  const pokemon = getPokemonById(pokemonId);
  if (!pokemon || pokemon.owner_id !== userId) {
    return await reply(sock, msg, '❌ Pokémon não encontrado ou não pertence a você!');
  }

  if (pokemon.in_party) {
    return await reply(sock, msg, `❌ *${formatPokemonName(pokemon.species_name)}* já está no seu time!`);
  }

  const res = addToParty(pokemonId, userId);
  if (!res.success) {
    if (res.reason === 'party_full') {
      return await reply(sock, msg, `❌ Seu time já está cheio (máximo 6 Pokémon)!\nGuarde um Pokémon no Box primeiro com *${prefix}guardar [ID]*`);
    }
    return await reply(sock, msg, '❌ Não foi possível adicionar o Pokémon ao time.');
  }

  const buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 POKÉMON BOX', id: `${prefix}pk box` }) }
  ];

  await sendInteractiveMessage(sock, msg.key.remoteJid, '⚡ TIME ATUALIZADO', `✅ *${formatPokemonName(pokemon.species_name)}* (#${pokemon.id}) Nv.${pokemon.level} foi equipado no seu time!`, 'MMORPG Pokémon', buttons, msg);
}

async function cmdDesequipar(sock, msg, userId, groupId, args = [], prefix = '!') {
  if (!args || args.length === 0) {
    const buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🖼️ DESEQUIPAR FUNDO', id: `${prefix}pk desequipar fundo` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🔲 DESEQUIPAR BORDA', id: `${prefix}pk desequipar borda` }) }
    ];
    return await sendInteractiveMessage(
      sock, msg.key.remoteJid,
      '🎨 DESEQUIPAR COSMÉTICO',
      'Escolha nos botões abaixo qual cosmético deseja desequipar:',
      'Fundos e Bordas de Perfil',
      buttons, msg
    );
  }

  const type = String(args[0]).toLowerCase().trim();
  const res = unequipCosmetic(userId, type);
  await reply(sock, msg, res.message);
}

async function cmdGuardar(sock, msg, userId, groupId, args, prefix = '!') {
  if (await blockIfNpcBattleActive(sock, msg, userId, groupId)) return;
  const pokemonId = parseInt(args[0]);
  if (!pokemonId) {
    return await reply(sock, msg, `❌ Use: *${prefix}guardar [ID do Pokémon]*\n\n💡 Exemplo: *${prefix}guardar 15*\n(Veja os IDs dos Pokémon do seu time com *${prefix}time*)`);
  }

  const pokemon = getPokemonById(pokemonId);
  if (!pokemon || pokemon.owner_id !== userId) {
    return await reply(sock, msg, '❌ Pokémon não encontrado ou não pertence a você!');
  }

  if (!pokemon.in_party) {
    return await reply(sock, msg, `❌ *${formatPokemonName(pokemon.species_name)}* já está guardado no Box!`);
  }

  const party = getParty(userId);
  if (party.length <= 1) {
    return await reply(sock, msg, '❌ Você não pode guardar seu único Pokémon do time! Você precisa manter pelo menos 1 Pokémon.');
  }

  removeFromParty(pokemonId, userId);

  const buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 POKÉMON BOX', id: `${prefix}pk box` }) }
  ];

  await sendInteractiveMessage(sock, msg.key.remoteJid, '📦 POKÉMON GUARDADO', `✅ *${formatPokemonName(pokemon.species_name)}* (#${pokemon.id}) foi movido para o seu Box com sucesso!`, 'MMORPG Pokémon', buttons, msg);
}

async function cmdLider(sock, msg, userId, groupId, args, prefix = '!') {
  if (await blockIfNpcBattleActive(sock, msg, userId, groupId)) return;
  const pokemonId = parseInt(args[0]);
  if (!pokemonId) {
    return await reply(sock, msg, `❌ Use: *${prefix}lider [ID do Pokémon]*\n\n💡 Exemplo: *${prefix}lider 15*`);
  }

  const pokemon = getPokemonById(pokemonId);
  if (!pokemon || pokemon.owner_id !== userId) {
    return await reply(sock, msg, '❌ Pokémon não encontrado ou não pertence a você!');
  }

  if (!pokemon.in_party) {
    return await reply(sock, msg, `❌ *${formatPokemonName(pokemon.species_name)}* precisa estar no seu time para se tornar líder!\nEquipe-o primeiro com *${prefix}equipar ${pokemonId}*`);
  }

  setLeadPokemon(pokemonId, userId);

  const buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) }
  ];

  await sendInteractiveMessage(sock, msg.key.remoteJid, '👑 NOVO LÍDER DE TIME', `⭐ *${formatPokemonName(pokemon.species_name)}* (#${pokemon.id}) agora é o líder (slot 1) do seu time!`, 'MMORPG Pokémon', buttons, msg);
}

async function cmdPokedex(sock, msg, userId, groupId, args) {
  const db = getDB();
  const trainer = getOrCreateTrainer(userId, groupId);

  // Buscar Pokémon capturados pelo treinador
  const pokedexRows = db.prepare('SELECT species_id FROM pokedex WHERE trainer_id = ?').all(userId);
  const caughtSpeciesIds = new Set(pokedexRows.map(r => r.species_id));
  const count = caughtSpeciesIds.size;
  const total = 1025;
  const percent = ((count / total) * 100).toFixed(2);

  const regionRanges = {
    kanto: [1, 151], johto: [152, 251], hoenn: [252, 386], sinnoh: [387, 493],
    unova: [494, 649], kalos: [650, 721], alola: [722, 809], galar: [810, 905], paldea: [906, 1025]
  };
  if (['regiao', 'região', 'region'].includes(String(args[0] || '').toLowerCase())) {
    const region = String(args[1] || '').toLowerCase();
    const range = regionRanges[region];
    if (!range) return await reply(sock, msg, '🌍 Escolha uma região: Kanto, Johto, Hoenn, Sinnoh, Unova, Kalos, Alola, Galar ou Paldea.');
    const [min, max] = range;
    const captured = [];
    const missing = [];
    for (let id = min; id <= max; id++) (caughtSpeciesIds.has(id) ? captured : missing).push(id);
    const regionTotal = max - min + 1;
    const regionPercent = ((captured.length / regionTotal) * 100).toFixed(1);
    const sample = values => values.slice(0, 25).map(id => `#${String(id).padStart(4, '0')}`).join(', ') || 'nenhum';
    return await reply(sock, msg, `🌍 *POKÉDEX DE ${region.toUpperCase()}*

✅ Registrados: *${captured.length}/${regionTotal}* (${regionPercent}%)
🔒 Faltam: *${missing.length}*

*Capturados (primeiros 25):*
${sample(captured)}

*Ainda não registrados (primeiros 25):*
${sample(missing)}

💡 Consulte uma espécie com *!dex <nome ou número>*.`);
  }

  if (args[0]) {
    // Buscar Pokémon específico
    const query = args.join(' ').toLowerCase();
    const pokeData = await getPokemon(isNaN(query) ? query : parseInt(query));
    if (!pokeData) return await reply(sock, msg, `❌ Pokémon *${query}* não encontrado!`);

    const speciesData = await getPokemonSpecies(pokeData.id);
    const isCaught = db.prepare('SELECT id FROM pokedex WHERE trainer_id = ? AND species_id = ?')
      .get(userId, pokeData.id);

    try {
      const imgBuffer = await generatePokedexCard(pokeData, speciesData);
      const types = pokeData.types.map(t => `${TYPE_EMOJI[t.type.name] || ''} ${TYPE_PT[t.type.name] || t.type.name}`).join(' | ');
      let caption = `${isCaught ? '✅' : '🔒'} *#${String(pokeData.id).padStart(4, '0')} ${formatPokemonName(pokeData.name)}*\n${types}\n${isCaught ? 'Status: CAPTURADO!' : 'Status: NÃO CAPTURADO'}\n\n📖 *Sua Pokédex:* ${count}/${total} (${percent}%)`;
      if (pokeData.isFuzzyMatch && pokeData.originalQuery && pokeData.originalQuery.toLowerCase() !== pokeData.name.toLowerCase()) {
        caption += `\n\n🔍 *Busca:* "${pokeData.originalQuery}" → *${formatPokemonName(pokeData.name)}*`;
      }
      await sendImage(sock, msg, imgBuffer, caption);
    } catch (e) {
      console.error('[Pokédex] Erro ao gerar/enviar card:', e);
      const types = pokeData.types.map(t => TYPE_PT[t.type.name] || t.type.name).join('/');
      let caption = `${isCaught ? '✅' : '🔒'} *#${String(pokeData.id).padStart(4, '0')} ${formatPokemonName(pokeData.name)}*\nTipo: ${types}\n${isCaught ? 'Status: CAPTURADO!' : 'Status: NÃO CAPTURADO'}\n\n📖 *Sua Pokédex:* ${count}/${total} (${percent}%)`;
      if (pokeData.isFuzzyMatch && pokeData.originalQuery && pokeData.originalQuery.toLowerCase() !== pokeData.name.toLowerCase()) {
        caption += `\n\n🔍 *Busca:* "${pokeData.originalQuery}" → *${formatPokemonName(pokeData.name)}*`;
      }
      await reply(sock, msg, caption);
    }
  } else {
    // Progresso por Geração
    const genRanges = [
      { name: 'Gen 1 (Kanto)', min: 1, max: 151 },
      { name: 'Gen 2 (Johto)', min: 152, max: 251 },
      { name: 'Gen 3 (Hoenn)', min: 252, max: 386 },
      { name: 'Gen 4 (Sinnoh)', min: 387, max: 493 },
      { name: 'Gen 5 (Unova)', min: 494, max: 649 },
      { name: 'Gen 6 (Kalos)', min: 650, max: 721 },
      { name: 'Gen 7 (Alola)', min: 722, max: 809 },
      { name: 'Gen 8 (Galar)', min: 810, max: 905 },
      { name: 'Gen 9 (Paldea)', min: 906, max: 1025 },
    ];

    const genStats = genRanges.map(g => {
      let c = 0;
      const t = g.max - g.min + 1;
      for (let id = g.min; id <= g.max; id++) {
        if (caughtSpeciesIds.has(id)) c++;
      }
      const pct = ((c / t) * 100).toFixed(1);
      return { ...g, count: c, total: t, pct };
    });

    const lead = getLeadPokemon(userId, groupId);

    let rankTitle = '🌱 Novato Pokédex';
    const percentNum = Number(percent);
    if (percentNum >= 95) rankTitle = '🌟 Mestre Supremo';
    else if (percentNum >= 75) rankTitle = '👑 Lenda da Pokédex';
    else if (percentNum >= 50) rankTitle = '🏆 Mestre Pokédex';
    else if (percentNum >= 30) rankTitle = '⭐ Especialista Regional';
    else if (percentNum >= 15) rankTitle = '🎒 Colecionador Experiente';
    else if (percentNum >= 5) rankTitle = '🔍 Pesquisador Pokémon';

    let text = `📖 *POKÉDEX NACIONAL DE ${trainer.name || 'TREINADOR'}*\n\n`;
    text += `📊 *Progresso Geral:*\n`;
    text += `✅ *Capturados:* ${count}/${total}\n`;
    text += `📈 *Conclusão:* *${percent}%*\n`;
    text += `🏆 *Ranque Pokédex:* ${rankTitle}\n\n`;
    text += `🌍 *Progresso por Geração:*\n`;
    for (const g of genStats) {
      text += `• *${g.name}:* ${g.count}/${g.total} (${g.pct}%)\n`;
    }
    text += `\n💡 Use *!dex [nome/número]* para ver detalhes ou *!dex regiao kanto* para abrir uma região.`;

    try {
      const imgBuffer = await generatePokedexOverviewCard(trainer, count, total, genStats, lead);
      return await sendImage(sock, msg, imgBuffer, text);
    } catch (e) {
      console.error('[Pokédex] Erro ao gerar card de visão geral:', e);
      await reply(sock, msg, text);
    }
  }
}

async function cmdPokemonInfo(sock, msg, userId, groupId, args) {
  const pokemonId = parseInt(args[0]);
  if (!pokemonId) return await reply(sock, msg, '❌ Use: !pkinfo [ID do Pokémon]');

  const pokemon = getPokemonById(pokemonId);
  if (!pokemon || pokemon.owner_id !== userId) {
    return await reply(sock, msg, '❌ Pokémon não encontrado!');
  }

  try {
    const trainer = getOrCreateTrainer(userId, groupId);
    const imgBuffer = await generatePokemonCard(pokemon, trainer.name || userId.split('@')[0]);
    const xpInfo = getPokemonXpInfo(pokemon.level, pokemon.exp);
    const text = `${RARITY_EMOJI[pokemon.rarity] || '⚪'} *${formatPokemonName(pokemon.species_name)}* ${pokemon.is_shiny ? '✨' : ''}${pokemon.is_alpha ? '🔴' : ''}\nNv.${pokemon.level} | ID: ${pokemon.id}\n⭐ XP: ${xpInfo.formattedText}`;
    await sendImage(sock, msg, imgBuffer, text);
  } catch (e) {
    const p = pokemon;
    const xpInfo = getPokemonXpInfo(p.level, p.exp);
    let text = `${RARITY_EMOJI[p.rarity] || '⚪'} *${formatPokemonName(p.species_name)}* ${p.is_shiny ? '✨' : ''}\n\n`;
    text += `⚔️ Nível: ${p.level} | 🌿 ${p.nature}\n`;
    text += `⭐ XP: ${xpInfo.formattedText}\n`;
    text += `✨ Habilidade: ${p.ability}\n`;
    text += `❤️ HP: ${p.current_hp}/${p.stat_hp}\n`;
    text += `⚔️ ATK: ${p.stat_atk} | 🛡️ DEF: ${p.stat_def}\n`;
    text += `💫 SPA: ${p.stat_spa} | 💎 SPD: ${p.stat_spd}\n`;
    text += `⚡ SPE: ${p.stat_spe}\n`;
    text += `🎯 IVs: HP${p.iv_hp}/ATK${p.iv_atk}/DEF${p.iv_def}/SPA${p.iv_spa}/SPD${p.iv_spd}/SPE${p.iv_spe}`;
    await reply(sock, msg, text);
  }
}

async function sendInteractiveCaptureMenu(sock, msg, userId, groupId, prefix = '!') {
  const spawn = getActiveSpawn(groupId);
  if (!spawn) {
    return await reply(sock, msg, '❌ Não há nenhum Pokémon selvagem aqui agora!\n\nPokémon aparecem automaticamente no grupo.');
  }

  const db = getDB();
  const trainerRow = db.prepare('SELECT settings FROM trainers WHERE id = ?').get(userId);
  const settings = JSON.parse(trainerRow?.settings || '{}');
  const userBalls = settings.balls || {};
  const userBerries = settings.berries || {};

  const ballRows = Object.entries(POKEBALLS).map(([key, ball]) => {
    const qty = userBalls[key] || 0;
    return {
      header: `${ball.emoji} Qtd: ${qty}x`,
      title: ball.name,
      description: `${ball.description} | Taxa: ${ball.catchRate}x`,
      id: `${prefix}pk capturar ${key}`
    };
  });

  const berryRows = Object.entries(BERRIES).map(([key, berry]) => {
    const qty = userBerries[key] || 0;
    return {
      header: `${berry.emoji} Qtd: ${qty}x`,
      title: berry.name,
      description: `Bônus: ${berry.catchBonus}x na taxa de captura`,
      id: `${prefix}pk berry ${key}`
    };
  });

  const buttons = [
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '🔴 ESCOLHER POKÉBOLA',
        sections: [{ title: '🎒 Suas Pokébolas', rows: ballRows }]
      })
    },
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '🍓 USAR BERRY',
        sections: [{ title: '🎒 Suas Berries', rows: berryRows }]
      })
    },
    {
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({
        display_text: '🔴 POKÉ BALL',
        id: `${prefix}pk capturar pokeball`
      })
    },
    {
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({
        display_text: '🔵 GREAT BALL',
        id: `${prefix}pk capturar greatball`
      })
    },
    {
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({
        display_text: '🟡 ULTRA BALL',
        id: `${prefix}pk capturar ultraball`
      })
    }
  ];

  const spawnText = formatSpawnMessage(spawn);
  const text = `${spawnText}\n\n🎯 *MENU DE CAPTURA POKÉMON*\n\nSelecione a Pokébola ou Berry desejada nos botões abaixo:`;

  const interactiveMessage = {
    header: {
      title: '🎯 CAPTURA POKÉMON',
      hasMediaAttachment: false
    },
    body: { text },
    footer: { text: 'Escolha seu item de captura' },
    nativeFlowMessage: {
      buttons,
      messageVersion: 1
    }
  };

  try {
    await sock.sendMessage(msg.key.remoteJid, { interactiveMessage }, { quoted: msg });
  } catch (e) {
    console.error('[Pokémon] Erro ao enviar menu interativo de captura:', e);
    let fallbackText = `${text}\n\n💡 Use *${prefix}capturar [bola]* (ex: ${prefix}capturar ultraball)`;
    await reply(sock, msg, fallbackText);
  }
}

async function cmdCatch(sock, msg, userId, groupId, args, prefix = '!') {
  const spawn = getActiveSpawn(groupId);

  if (!spawn) {
    return await reply(sock, msg, '❌ Não há nenhum Pokémon selvagem aqui agora!\n\nPokémon aparecem automaticamente no grupo.');
  }

  // Se nenhum argumento for fornecido (ou se for 'menu'), exibe o menu interativo de seleção de Pokébolas
  if (!args || args.length === 0 || args[0].toLowerCase() === 'menu') {
    return await sendInteractiveCaptureMenu(sock, msg, userId, groupId, prefix);
  }

  const ballType = args[0].toLowerCase();

  // Se o tipo da bola digitada não for reconhecido como uma Pokébola válida, exibe o menu interativo
  if (!POKEBALLS[ballType]) {
    return await sendInteractiveCaptureMenu(sock, msg, userId, groupId, prefix);
  }

  const result = await attemptCapture(userId, groupId, ballType);

  if (result.success) {
    // Verificar conquistas
    const trainer = getOrCreateTrainer(userId, groupId);
    const newAchievements = checkAchievements(userId, groupId, 'catch', {
      isShiny: spawn.isShiny, isLegendary: spawn.isLegendary, isAlpha: spawn.isAlpha
    });

    // Atualizar missões
    updateQuestProgress(userId, groupId, 'catch', 1);
    if (spawn.isShiny) updateQuestProgress(userId, groupId, 'catch_shiny', 1);
    if (['raro', 'epico', 'ultra_raro', 'lendario', 'mitico'].includes(spawn.rarity)) {
      updateQuestProgress(userId, groupId, 'catch_rare', 1);
    }

    // A captura é um evento público do grupo. Inclui uma menção real (não só o
    // número em texto) para que fique claro quem ganhou o Pokémon no histórico.
    const capturerMention = `@${userId.split('@')[0]}`;
    let finalMsg = `🏆 *CAPTURA REGISTRADA!*\n👤 Capturado por: ${capturerMention}\n\n${result.message}`;
    if (newAchievements.length > 0) {
      finalMsg += `\n\n🏆 *CONQUISTA DESBLOQUEADA!*\n`;
      for (const ach of newAchievements) {
        finalMsg += `${ach.emoji} *${ach.name}*\n`;
      }
    }

    // Verificar evolução por nível
    const evoCheck = await checkLevelUpEvolution(result.pokemon.id, userId, groupId);
    if (evoCheck?.canEvolve) {
      finalMsg += `\n\n✨ *${formatPokemonName(result.pokemon.species_name)}* pode evoluir! Use *${prefix}evoluir ${result.pokemon.id}*`;
    }

    try {
      const card = await generatePokemonCard(result.pokemon, trainer.name || userId.split('@')[0], trainer);
      await sendImage(sock, msg, card, finalMsg, [userId]);
    } catch (cardError) {
      console.error('[Pokémon] Erro ao gerar card de captura:', cardError);
      await reply(sock, msg, finalMsg, [userId]);
    }
  } else {
    await reply(sock, msg, result.message);
  }
}

async function cmdUseBerry(sock, msg, userId, groupId, args, prefix = '!') {
  const berryType = args[0]?.toLowerCase();
  if (!berryType) return await reply(sock, msg, `❌ Use: *${prefix}berry [tipo]*\nExemplo: *${prefix}berry razz*\n\nTipos disponíveis: razz, golden_razz, nanab, pinap, silver_pinap`);

  const result = useBerry(userId, groupId, berryType);
  if (!result.success) {
    return await reply(sock, msg, result.message);
  }

  const buttons = [
    {
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({
        display_text: '🔴 POKÉ BALL',
        id: `${prefix}pk capturar pokeball`
      })
    },
    {
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({
        display_text: '🔵 GREAT BALL',
        id: `${prefix}pk capturar greatball`
      })
    },
    {
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({
        display_text: '🟡 ULTRA BALL',
        id: `${prefix}pk capturar ultraball`
      })
    }
  ];

  const interactiveMessage = {
    header: {
      title: '🍓 BERRY APLICADA',
      hasMediaAttachment: false
    },
    body: { text: result.message },
    footer: { text: 'MMORPG Pokémon - Arremesse sua bola' },
    nativeFlowMessage: {
      buttons,
      messageVersion: 1
    }
  };

  try {
    await sock.sendMessage(msg.key.remoteJid, { interactiveMessage }, { quoted: msg });
  } catch (e) {
    await reply(sock, msg, `${result.message}\n\n💡 Use *${prefix}pk capturar [bola]* para jogar!`);
  }
}

async function resendCurrentBattleScreen(sock, msg, userId, groupId, prefix = '!', customNotice = '') {
  const battle = getActiveBattle(userId, groupId);
  if (!battle) return false;

  const isChallenger = battle.challenger_id === userId;
  const myPokemon = isChallenger ? battle.challengerPokemon : battle.defenderPokemon;
  const oppPokemon = isChallenger ? battle.defenderPokemon : battle.challengerPokemon;

  const challengerTrainer = getOrCreateTrainer(battle.challenger_id, groupId);
  const defenderTrainer = getOrCreateTrainer(battle.defender_id, groupId);
  const challengerNick = challengerTrainer?.name || battle.challenger_id.split('@')[0];
  const defenderNick = defenderTrainer?.name || battle.defender_id.split('@')[0];
  const currentTurnTrainer = getOrCreateTrainer(battle.current_turn, groupId);
  const currentTurnNick = currentTurnTrainer?.name || battle.current_turn.split('@')[0];

  if (battle.status === 'pending') {
    const isDefender = battle.defender_id === userId;
    let pendingMsg = `⚠️ *VOCÊ JÁ POSSUI UM DESAFIO PENDENTE!*\n\n`;
    pendingMsg += `⚔️ *DUELO:* @${challengerNick} 🆚 @${defenderNick}\n\n`;
    if (isDefender) {
      pendingMsg += `👉 *@${defenderNick}*, toque em *⚔️ ACEITAR DESAFIO* ou digite *${prefix}aceitar* para iniciar!`;
    } else {
      pendingMsg += `⏳ Aguardando *@${defenderNick}* aceitar o desafio (*${prefix}aceitar*)!`;
    }

    const buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚔️ ACEITAR DESAFIO', id: `${prefix}pk aceitar` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏥 CURAR TIME', id: `${prefix}pk curar` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER MEU TIME', id: `${prefix}pk time` }) }
    ];

    await sendInteractiveMessage(sock, msg.key.remoteJid, '⚔️ BATALHA PENDENTE', pendingMsg, `⚔️ ${challengerNick} VS ${defenderNick}`, buttons, msg);
    return true;
  }

  const isMyTurn = battle.current_turn === userId;
  const turnNotice = customNotice
    ? `${customNotice}\n\n⚔️ *COMBATE:* @${challengerNick} 🆚 @${defenderNick}`
    : `⚠️ *VOCÊ JÁ ESTÁ EM UMA BATALHA ATIVA!*\n\n⚔️ *COMBATE:* *@${challengerNick}* 🆚 *@${defenderNick}*\n${isMyTurn ? '👉 *É o seu turno de jogar!*' : `⏳ Turno do oponente (*@${currentTurnNick}*)`}`;

  await sendBattleTurn(sock, msg, battle.id, myPokemon, oppPokemon, battle.weather, turnNotice, battle.current_turn, prefix, challengerNick, defenderNick);
  return true;
}

async function cmdBattle(sock, msg, userId, groupId, args, prefix = '!') {
  if (await deliverPendingNpcVictories(sock, msg, userId, groupId)) return;
  // Se o usuário está em uma batalha de Ginásio/Elite Four/Campeão (Combate
  // 2.0), resgata essa tela antes de considerar um novo desafio PvP.
  const npcTeamBattle = getActiveNpcTeamBattle(userId, groupId);
  if (npcTeamBattle) {
    return await sendNpcTeamBattleScreen(sock, msg, userId, groupId, npcTeamBattle, '⚠️ *VOCÊ ESTÁ EM UMA BATALHA DE GINÁSIO/LIGA!*', prefix);
  }

  // Se o usuário já está em batalha (ativa ou pendente), resgata e envia a tela da batalha atual!
  const hasActive = await resendCurrentBattleScreen(sock, msg, userId, groupId, prefix);
  if (hasActive) return;

  const mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0] ||
                    msg.message?.extendedTextMessage?.contextInfo?.participant;
  
  if (!mentioned) {
    const guideText = `⚔️ *DESAFIAR UM TREINADOR PARA BATALHA PVP* ⚔️\n\n` +
      `Para desafiar outro jogador no grupo, use o comando marcando o usuário!\n\n` +
      `📌 *Exemplo:* *${prefix}pkbatalhar @usuário*\n` +
      `📌 *Exemplo:* *${prefix}desafiar @usuário*\n\n` +
      `💡 *Como funciona a batalha:*\n` +
      `• O jogador desafiado recebe um botão interativo para aceitar.\n` +
      `• A batalha ocorre em tempo real com tela gráfica e botões de ataques!`;

    const buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏟️ GINÁSIOS DE KANTO', id: `${prefix}pk ginasio` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🚨 RAIDS ATIVAS', id: `${prefix}pk raid` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏥 CURAR TIME', id: `${prefix}pk curar` }) }
    ];

    return await sendInteractiveMessage(sock, msg.key.remoteJid, '⚔️ DESAFIAR JOGADOR', guideText, 'Batalhas PvP Interativas', buttons, msg);
  }

  if (mentioned === userId) {
    return await reply(sock, msg, '❌ Você não pode desafiar você mesmo!');
  }

  // Se o mencionado já está em batalha, avisa
  const oppBattle = getActiveBattle(mentioned, groupId);
  if (oppBattle) {
    const oppNick = getOrCreateTrainer(mentioned, groupId).name || mentioned.split('@')[0];
    return await reply(sock, msg, `❌ O treinador *@${oppNick}* já está em uma batalha no momento!`);
  }

  const result = await startPvPBattle(userId, mentioned, groupId);
  if (result.success) {
    const myPokemon = result.challengerPokemon;
    const oppPokemon = result.defenderPokemon;
    const challengerNick = getOrCreateTrainer(userId, groupId).name || userId.split('@')[0];
    const defenderNick = getOrCreateTrainer(mentioned, groupId).name || mentioned.split('@')[0];

    let challengeText = `⚔️ *DESAFIO DE BATALHA POKÉMON!* ⚔️\n\n`;
    challengeText += `🥊 *DUELO:* @${challengerNick} 🆚 @${defenderNick}\n\n`;
    challengeText += `🔴 *${formatPokemonName(myPokemon.species_name)}* (Nv.${myPokemon.level}) - @${challengerNick}\n`;
    challengeText += `🆚\n`;
    challengeText += `🔵 *${formatPokemonName(oppPokemon.species_name)}* (Nv.${oppPokemon.level}) - @${defenderNick}\n\n`;
    challengeText += `👉 *@${defenderNick}*, toque no botão *⚔️ ACEITAR DESAFIO* ou digite *${prefix}aceitar* para iniciar o combate!`;

    const buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚔️ ACEITAR DESAFIO', id: `${prefix}pk aceitar` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏥 CURAR TIME', id: `${prefix}pk curar` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER MEU TIME', id: `${prefix}pk time` }) }
    ];

    await sendInteractiveMessage(sock, msg.key.remoteJid, '⚔️ DESAFIO DE BATALHA', challengeText, `⚔️ ${challengerNick} VS ${defenderNick}`, buttons, msg);
  } else {
    await reply(sock, msg, result.message);
  }
}

async function cmdTrade(sock, msg, userId, groupId, args, prefix = '!') {
  if (await blockIfNpcBattleActive(sock, msg, userId, groupId)) return;
  const mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0] ||
                    msg.message?.extendedTextMessage?.contextInfo?.participant;
  const action = String(args[0] || '').toLowerCase();
  const tradeId = Number(args.find(arg => /^\d+$/.test(arg)));

  if (action === 'aceitar' || action === 'accept') {
    if (!Number.isInteger(tradeId) || tradeId <= 0) {
      return await reply(sock, msg, `❌ Informe o número da proposta. Exemplo: *${prefix}pk trocar aceitar 12*`);
    }
    const result = acceptTrade(tradeId, userId, groupId);
    if (!result.success) return await reply(sock, msg, result.message);
    const offeredName = formatPokemonName(result.proposerPokemon.species_name);
    const requestedName = formatPokemonName(result.recipientPokemon.species_name);
    return await reply(sock, msg,
      `✅ *TROCA CONCLUÍDA!* 🤝\n\n` +
      `@${result.trade.proposer_id.split('@')[0]} recebeu *${requestedName}* (ID: #${result.recipientPokemon.id}).\n` +
      `@${result.trade.recipient_id.split('@')[0]} recebeu *${offeredName}* (ID: #${result.proposerPokemon.id}).\n\n` +
      `📦 Os dois Pokémon foram enviados para a Box com segurança.`,
      [result.trade.proposer_id, result.trade.recipient_id]
    );
  }

  if (action === 'cancelar' || action === 'cancel') {
    if (!Number.isInteger(tradeId) || tradeId <= 0) {
      return await reply(sock, msg, `❌ Informe o número da proposta. Exemplo: *${prefix}pk trocar cancelar 12*`);
    }
    const result = cancelTrade(tradeId, userId, groupId);
    return await reply(sock, msg, result.success ? `✅ Proposta de troca #${tradeId} cancelada.` : result.message);
  }

  if (!mentioned) {
    const guideText = `🤝 *TROCAR POKÉMON COM OUTRO TREINADOR* 🤝\n\n` +
      `Para propor uma troca, marque a pessoa e informe os dois IDs:\n\n` +
      `📌 *Exemplo:* *${prefix}pk trocar @usuário 123 456*\n` +
      `• 123 = seu Pokémon\n• 456 = Pokémon do outro treinador\n\n` +
      `A outra pessoa confirma com *${prefix}pk trocar aceitar [proposta]*.\n` +
      `A proposta expira em 10 minutos e pode ser cancelada pelos participantes.`;

    const buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 MERCADO POKÉMON', id: `${prefix}pk mercado` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 POKÉMON BOX', id: `${prefix}pk box` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🛒 POKÉSHOP', id: `${prefix}pk shop` }) }
    ];

    return await sendInteractiveMessage(sock, msg.key.remoteJid, '🤝 TROCA DE POKÉMON', guideText, 'Sistema de Trocas Interativas', buttons, msg);
  }

  if (mentioned === userId) {
    return await reply(sock, msg, '❌ Você não pode trocar com você mesmo!');
  }

  const ids = args.filter(arg => /^\d+$/.test(arg)).map(Number);
  if (ids.length < 2) {
    return await reply(sock, msg,
      `❌ Informe o ID do seu Pokémon e o ID de @${mentioned.split('@')[0]}.\n\n` +
      `Exemplo: *${prefix}pk trocar @${mentioned.split('@')[0]} 123 456*`
    );
  }

  const result = createTradeProposal(userId, mentioned, groupId, ids[0], ids[1]);
  if (!result.success) return await reply(sock, msg, result.message);

  const text = `🤝 *PROPOSTA DE TROCA #${result.trade.id}* 🤝\n\n` +
    `@${userId.split('@')[0]} oferece *${formatPokemonName(result.proposerPokemon.species_name)}* (ID: #${result.proposerPokemon.id})\n` +
    `em troca de *${formatPokemonName(result.recipientPokemon.species_name)}* (ID: #${result.recipientPokemon.id}) de @${mentioned.split('@')[0]}.\n\n` +
    `⏳ Válida por 10 minutos. Apenas @${mentioned.split('@')[0]} pode aceitar.`;

  const buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '✅ ACEITAR TROCA', id: `${prefix}pk trocar aceitar ${result.trade.id}` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '❌ CANCELAR', id: `${prefix}pk trocar cancelar ${result.trade.id}` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 MINHA BOX', id: `${prefix}pk box` }) }
  ];

  return await sendInteractiveMessage(sock, msg.key.remoteJid, '🤝 SOLICITAÇÃO DE TROCA', text, 'Trocas entre Treinadores', buttons, msg);
}

async function cmdDonate(sock, msg, userId, groupId, args, prefix = '!') {
  if (await blockIfNpcBattleActive(sock, msg, userId, groupId)) return;
  const mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0] ||
                    msg.message?.extendedTextMessage?.contextInfo?.participant;

  const amount = parseInt(args.find(a => /^\d+$/.test(a))) || 0;

  if (!mentioned || amount <= 0) {
    const guideText = `🎁 *DOAR POKÉCOINS PARA UM TREINADOR* 🎁\n\n` +
      `Transfira PokéCoins do seu saldo para qualquer treinador do grupo!\n\n` +
      `📌 *Exemplo:* *${prefix}pkdoar @usuário 500*\n` +
      `📌 *Exemplo:* *${prefix}doar @usuário 1000*\n\n` +
      `💡 As moedas são creditadas instantaneamente na conta do destinatário.`;

    const buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎒 MEU INVENTÁRIO', id: `${prefix}pk inv` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎁 DAILY GIFT', id: `${prefix}pk daily` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🛒 POKÉSHOP', id: `${prefix}pk shop` }) }
    ];

    return await sendInteractiveMessage(sock, msg.key.remoteJid, '🎁 DOAR POKÉCOINS', guideText, 'Economia Pokémon Interativa', buttons, msg);
  }

  if (mentioned === userId) {
    return await reply(sock, msg, '❌ Você não pode doar PokéCoins para você mesmo!');
  }

  const senderTrainer = getOrCreateTrainer(userId, groupId);
  if ((senderTrainer.pokecoins || 0) < amount) {
    return await reply(sock, msg, `❌ Saldo insuficiente! Você possui *${(senderTrainer.pokecoins || 0).toLocaleString()} 💰 PokéCoins*.`);
  }

  const db = getDB();
  // Cria o destinatário antes da transferência e move as moedas em uma única
  // transação. Assim duas doações simultâneas não conseguem gastar o mesmo saldo.
  getOrCreateTrainer(mentioned, groupId);
  const transfer = db.transaction(() => {
    const debit = db.prepare('UPDATE trainers SET pokecoins = pokecoins - ? WHERE id = ? AND pokecoins >= ?')
      .run(amount, userId, amount);
    if (debit.changes !== 1) return false;
    db.prepare('UPDATE trainers SET pokecoins = pokecoins + ? WHERE id = ?').run(amount, mentioned);
    return true;
  })();

  if (!transfer) {
    return await reply(sock, msg, '❌ Seu saldo foi alterado antes da doação ser concluída. Confira o inventário e tente novamente.');
  }

  const text = `🎉 *DOAÇÃO REALIZADA COM SUCESSO!* 🎁\n\n` +
    `@${userId.split('@')[0]} presenteou @${mentioned.split('@')[0]} com *${amount.toLocaleString()} 💰 PokéCoins*!\n\n` +
    `💰 Seu novo saldo: *${((senderTrainer.pokecoins || 0) - amount).toLocaleString()} PokéCoins*`;

  const buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎒 INVENTÁRIO', id: `${prefix}pk inv` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🛒 POKÉSHOP', id: `${prefix}pk shop` }) }
  ];

  return await sendInteractiveMessage(sock, msg.key.remoteJid, '🎁 DOAÇÃO CONCLUÍDA', text, 'Economia Pokémon', buttons, msg);
}

async function cmdAcceptBattle(sock, msg, userId, groupId, prefix) {
  if (await deliverPendingNpcVictories(sock, msg, userId, groupId)) return;
  const result = acceptBattle(userId, groupId);
  if (result.success) {
    const b = result.battle;
    const isChallenger = b.current_turn === b.challenger_id;
    const myPokemon = isChallenger ? b.challengerPokemon : b.defenderPokemon;
    const oppPokemon = isChallenger ? b.defenderPokemon : b.challengerPokemon;
    
    await sendBattleTurn(sock, msg, b.id, myPokemon, oppPokemon, b.weather, `✅ Batalha aceita! Que comece o combate!`, b.current_turn, prefix);
  } else {
    await reply(sock, msg, result.message);
  }
}

async function cmdAttack(sock, msg, userId, groupId, args, prefix) {
  // Combate 2.0: se o jogador está numa batalha interativa de Ginásio/Elite
  // Four/Campeão (tabela própria `npc_battles`), resolve por lá e nunca cai
  // no fluxo antigo de PvP/NPC de 1 Pokémon abaixo.
  if (await deliverPendingNpcVictories(sock, msg, userId, groupId)) return;
  const npcTeamBattle = getActiveNpcTeamBattle(userId, groupId);
  if (npcTeamBattle) {
    // Anti-clique antigo: se o botão trouxer um token @S<sessão>T<turno> de
    // uma tela anterior, valida contra a sessão/turno atuais ANTES de
    // interpretar o resto dos argumentos como golpe. Veja
    // resolveBattleActionArgs — uma tela antiga nunca aplica um novo turno.
    const { args: battleArgs, stale } = await resolveBattleActionArgs(sock, msg, userId, groupId, npcTeamBattle, args, prefix);
    if (stale) return;

    const moveName = battleArgs.join(' ');
    if (!moveName) {
      return await sendNpcTeamBattleScreen(sock, msg, userId, groupId, npcTeamBattle, '', prefix);
    }
    const result = await performNpcTeamAttack(userId, groupId, moveName);
    if (!result.success) {
      return await reply(sock, msg, result.message);
    }
    if (result.battleEnded) {
      // Conquista/missão são concedidas dentro de claimVictoryReward (gym.js),
      // nunca aqui — senão um retry com `alreadyClaimed` contaria de novo.
      const outcome = resolveNpcTeamBattleOutcome(result.session);
      return await reply(sock, msg, `${result.message}\n\n${outcome.message}`);
    }
    return await sendNpcTeamBattleScreen(sock, msg, userId, groupId, result.session, result.message, prefix);
  }

  const moveName = args.join(' ');
  if (!moveName) {
    const battle = getActiveBattle(userId, groupId);
    let activePokemon = null;
    if (battle && battle.status === 'active') {
      const isChallenger = battle.challenger_id === userId;
      activePokemon = isChallenger ? battle.challengerPokemon : battle.defenderPokemon;
    } else {
      activePokemon = getLeadPokemon(userId, groupId);
    }

    if (!activePokemon) return await reply(sock, msg, '❌ Você não tem Pokémon no time!');

    const moves = activePokemon.moves || [];
    let text = `⚔️ *Movimentos de ${formatPokemonName(activePokemon.species_name)}* (Nv.${activePokemon.level}):\n\n`;
    moves.forEach((m, idx) => {
      text += `${idx + 1}. *${formatPokemonName(m.name)}* (PP: ${m.pp}/${m.maxPp || m.pp})\n`;
    });
    text += `\n💡 Use *${prefix}atacar [1-${moves.length}]* ou *${prefix}atacar [nome]*`;
    return await reply(sock, msg, text);
  }

  const result = await executeAttack(userId, groupId, moveName);
  
  if (result.battleEnded) {
    await reply(sock, msg, result.message);
    const newAchievements = checkAchievements(userId, groupId, 'battle_win');
    updateQuestProgress(userId, groupId, 'battle_win', 1);
    return;
  }

  if (result.success && result.battle) {
    const b = result.battle;
    const isNextChallenger = b.current_turn === b.challenger_id;
    const activePokemon = isNextChallenger ? b.challengerPokemon : b.defenderPokemon;
    const oppPokemon = isNextChallenger ? b.defenderPokemon : b.challengerPokemon;

    await sendBattleTurn(sock, msg, b.id, activePokemon, oppPokemon, b.weather, result.message, b.current_turn, prefix);
  } else {
    await reply(sock, msg, result.message);
  }
}

async function cmdSwitch(sock, msg, userId, groupId, args, prefix) {
  if (await deliverPendingNpcVictories(sock, msg, userId, groupId)) return;
  const npcTeamBattle = getActiveNpcTeamBattle(userId, groupId);
  if (npcTeamBattle) {
    // Anti-clique antigo (ver cmdAttack): valida o token da tela antes de
    // interpretar o slot.
    const { args: battleArgs, stale } = await resolveBattleActionArgs(sock, msg, userId, groupId, npcTeamBattle, args, prefix);
    if (stale) return;

    // Interface de troca usa EXCLUSIVAMENTE o snapshot congelado da sessão
    // (nunca o time vivo do banco) — ver docs/COMBATE_GINASIO_2_0.md.
    const snapshotTeam = [...(npcTeamBattle.playerSnapshot || [])].sort((a, b) => (a.slot ?? 0) - (b.slot ?? 0));
    let slotForNpc = parseInt(battleArgs[0]);
    if ((isNaN(slotForNpc) || slotForNpc < 1) && battleArgs.length > 0) {
      const searchName = battleArgs.join(' ').toLowerCase();
      const foundIdx = snapshotTeam.findIndex(p => p.species_name.toLowerCase() === searchName || formatPokemonName(p.species_name).toLowerCase() === searchName);
      if (foundIdx !== -1) slotForNpc = foundIdx + 1;
    }
    if (!slotForNpc || slotForNpc < 1 || slotForNpc > snapshotTeam.length) {
      return await reply(sock, msg, `❌ Use: *${prefix}trocar [1-${snapshotTeam.length}]* para escolher o substituto na batalha de Ginásio/Liga.`);
    }
    const targetPokemon = snapshotTeam[slotForNpc - 1];
    const result = await performNpcTeamSwitch(userId, groupId, targetPokemon.id);
    if (!result.success) {
      return await reply(sock, msg, result.message);
    }
    if (result.battleEnded) {
      const outcome = resolveNpcTeamBattleOutcome(result.session);
      return await reply(sock, msg, `${result.message}\n\n${outcome.message}`);
    }
    return await sendNpcTeamBattleScreen(sock, msg, userId, groupId, result.session, result.message, prefix);
  }

  let slot = parseInt(args[0]);
  const party = getParty(userId, groupId);

  if ((isNaN(slot) || slot < 1 || slot > 6) && args.length > 0) {
    const searchName = args.join(' ').toLowerCase();
    const foundIdx = party.findIndex(p => p.species_name.toLowerCase() === searchName || formatPokemonName(p.species_name).toLowerCase() === searchName);
    if (foundIdx !== -1) {
      slot = foundIdx + 1;
    }
  }

  if (!slot || slot < 1 || slot > 6) {
    return await reply(sock, msg, `❌ Use: *${prefix}trocar [1-6]* ou *${prefix}trocar <nome>* (ex: *${prefix}trocar 2*)`);
  }

  // Verificar se está em batalha ativa
  const battle = getActiveBattle(userId, groupId);
  if (battle && battle.status === 'active') {
    const result = await switchPokemon(userId, groupId, slot);
    if (result.battleEnded) {
      return await reply(sock, msg, result.message);
    }
    if (result.success && result.battle) {
      const b = result.battle;
      const isNextChallenger = b.current_turn === b.challenger_id;
      const activePokemon = isNextChallenger ? b.challengerPokemon : b.defenderPokemon;
      const otherPokemon = isNextChallenger ? b.defenderPokemon : b.challengerPokemon;

      await sendBattleTurn(sock, msg, b.id, activePokemon, otherPokemon, b.weather, result.message, b.current_turn, prefix);
    } else {
      await reply(sock, msg, result.message);
    }
    return;
  }

  if (slot > party.length) return await reply(sock, msg, `❌ Você só tem ${party.length} Pokémon no time!`);

  const db = getDB();
  const targetPokemon = party[slot - 1];
  if (targetPokemon.current_hp <= 0) return await reply(sock, msg, '❌ Este Pokémon está desmaiado!');

  setLeadPokemon(targetPokemon.id, userId);
  await reply(sock, msg, `✅ *${formatPokemonName(targetPokemon.species_name)}* está em campo!`);
}

async function cmdFlee(sock, msg, userId, groupId) {
  const npcTeamBattle = getActiveNpcTeamBattle(userId, groupId);
  if (npcTeamBattle) {
    const result = fleeNpcTeamBattle(userId, groupId);
    if (result.success) {
      const outcome = resolveNpcTeamBattleOutcome({ ...npcTeamBattle, status: 'fled' });
      return await reply(sock, msg, outcome.message || result.message);
    }
    return await reply(sock, msg, result.message);
  }

  const result = fleeBattle(userId, groupId);
  await reply(sock, msg, result.message);
}

async function cmdUseItemInBattle(sock, msg, userId, groupId, args, prefix) {
  const npcTeamBattle = getActiveNpcTeamBattle(userId, groupId);
  if (npcTeamBattle) {
    // Decisão documentada (docs/COMBATE_GINASIO_2_0.md): itens — incluindo
    // revives — ficam desabilitados DENTRO de batalhas de Ginásio/Elite
    // Four/Campeão nesta versão, para não trivializar a derrota em um modo
    // PvE sem permadeath. Cure/revive seu time com !curar entre batalhas.
    return await reply(sock, msg, '❌ Itens ainda não podem ser usados durante batalhas de Ginásio/Elite Four/Campeão nesta versão. Use *!curar* antes de desafiar novamente.');
  }

  const itemKey = args[0]?.toLowerCase();
  if (!itemKey) {
    return await reply(sock, msg, `❌ Use: ${prefix}usaritem [item]\nExemplo: ${prefix}usaritem potion`);
  }

  const result = await useBattleItem(userId, groupId, itemKey);
  if (result.success && result.battle) {
    const b = result.battle;
    const isNextChallenger = b.current_turn === b.challenger_id;
    const activePokemon = isNextChallenger ? b.challengerPokemon : b.defenderPokemon;
    const oppPokemon = isNextChallenger ? b.defenderPokemon : b.challengerPokemon;

    await sendBattleTurn(sock, msg, b.id, activePokemon, oppPokemon, b.weather, result.message, b.current_turn, prefix);
  } else {
    await reply(sock, msg, result.message);
  }
}

/**
 * Tela interativa de batalha de Ginásio/Elite Four/Campeão (Combate 2.0).
 * Reaproveita o mesmo gerador de imagem da batalha PvP (generateBattleScreen),
 * agora parametrizado por arenaTheme/battleMode, e cai em um fallback de
 * texto puro se a imagem falhar por qualquer motivo (nunca trava a batalha).
 */
function formatBattleCondition(condition) {
  const value = String(condition || 'none').toLowerCase();
  const labels = { none: 'normal', burn: 'queimado', burned: 'queimado', poison: 'envenenado', poisoned: 'envenenado', paralysis: 'paralisado', paralyzed: 'paralisado', sleep: 'dormindo', asleep: 'dormindo', freeze: 'congelado', frozen: 'congelado' };
  return labels[value] || value;
}

function buildNpcBattleStatusText(session, { includeHistory = false, historyLimit = 6 } = {}) {
  const playerMon = getSnapshotPokemon(session, session.player_active_id);
  const npcMon = session.npcTeam?.[session.npc_active_index] || session.npcTeam?.[0];
  const counts = computeSurvivorCounts(session);
  const team = [...(session.playerSnapshot || [])].sort((a, b) => (a.slot ?? 0) - (b.slot ?? 0));
  let text = `⚔️ *STATUS DA BATALHA* • Turno ${session.turn || 1}\n`;
  text += `👥 Você: ${counts.playerAlive}/${counts.playerTotal} vivos • ${session.npc_label || 'NPC'}: ${counts.npcAlive}/${counts.npcTotal} vivos\n\n`;
  if (playerMon) {
    text += `▶️ *${formatPokemonName(playerMon.species_name)}* • Nv.${playerMon.level}\n`;
    text += `❤️ HP ${playerMon.current_hp}/${playerMon.stat_hp} • Estado: ${formatBattleCondition(playerMon.status_condition)}\n`;
    text += (playerMon.moves || []).map((move, index) => `${index + 1}. ${formatPokemonName(move.name)} — PP ${move.pp}/${move.maxPp}`).join('\n');
  }
  if (npcMon) {
    text += `\n\n🎯 *${formatPokemonName(npcMon.species_name)}* • Nv.${npcMon.level}\n`;
    text += `❤️ HP ${npcMon.current_hp}/${npcMon.stat_hp} • Estado: ${formatBattleCondition(npcMon.status_condition)}`;
  }
  text += '\n\n👥 *Sua equipe*\n';
  text += team.map(mon => `${String(mon.id) === String(session.player_active_id) ? '▶️' : Number(mon.current_hp) > 0 ? '✅' : '💤'} ${formatPokemonName(mon.species_name)} — ${mon.current_hp}/${mon.stat_hp} HP`).join('\n');
  if (includeHistory) {
    const recent = (session.battleLog || []).slice(-historyLimit);
    text += `\n\n📜 *ÚLTIMOS ACONTECIMENTOS*\n${recent.length ? recent.join('\n\n') : '_Nenhuma ação registrada ainda._'}`;
  }
  return text;
}

async function cmdNpcBattleStatus(sock, msg, userId, groupId, includeHistory = false, prefix = '!') {
  const session = getActiveNpcTeamBattle(userId, groupId);
  if (!session) return await reply(sock, msg, `ℹ️ Você não está em uma batalha de Ginásio/Liga ativa. Use *${prefix}pk ginasio* para ver os desafios.`);
  const buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: includeHistory ? '📊 VER STATUS' : '📜 VER HISTÓRICO', id: `${prefix}pk ${includeHistory ? 'statusbatalha' : 'historicobatalha'}` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚔️ VOLTAR À BATALHA', id: `${prefix}pk ginasio` }) }
  ];
  return await sendInteractiveMessage(sock, msg.key.remoteJid, includeHistory ? '📜 HISTÓRICO DA BATALHA' : '📊 STATUS DA BATALHA', buildNpcBattleStatusText(session, { includeHistory }), `Turno ${session.turn || 1}`, buttons, msg);
}

async function sendNpcTeamBattleScreen(sock, msg, userId, groupId, session, customNotice = '', prefix = '!') {
  try {
    // Tudo nesta tela vem EXCLUSIVAMENTE do snapshot congelado da sessão
    // (nunca de getParty/getPokemonById) — ver battle/npcBattle.js e
    // docs/COMBATE_GINASIO_2_0.md, seção "Isolamento da Sessão".
    const playerMon = getSnapshotPokemon(session, session.player_active_id);
    const npcMon = session.npcTeam[session.npc_active_index] || session.npcTeam[0];
    const counts = computeSurvivorCounts(session);
    const trainer = getOrCreateTrainer(userId, groupId);
    const trainerNick = trainer?.name || userId.split('@')[0];
    const npcLabel = session.npc_label || 'Treinador NPC';
    const awaitingSwitch = isAwaitingPlayerSwitch(session);
    const actionToken = buildBattleActionToken(session.id, session.turn);

    let fullText = customNotice ? `${customNotice}\n\n` : '';
    fullText += `⚔️ *COMBATE:* @${trainerNick} 🆚 ${npcLabel}\n`;
    fullText += `🧬 Seus vivos: *${counts.playerAlive}/${counts.playerTotal}* • Adversário vivos: *${counts.npcAlive}/${counts.npcTotal}*\n`;
    fullText += `⏱️ Turno *${session.turn || 1}* • ${formatPokemonName(playerMon?.species_name || '—')} ${playerMon?.current_hp ?? 0}/${playerMon?.stat_hp ?? 0} HP • ${formatBattleCondition(playerMon?.status_condition)}`;
    if (awaitingSwitch && playerMon) {
      fullText += `\n\n💥 *${formatPokemonName(playerMon.species_name)} desmaiou!* Escolha um substituto no botão 🔄 TROCAR.`;
    }

    const safePlayerMon = playerMon || { species_id: 0, species_name: 'unknown', current_hp: 0, stat_hp: 1, level: 1 };

    let imgBuffer = null;
    try {
      imgBuffer = await generateBattleScreen(safePlayerMon, npcMon, 'none', true, trainerNick, npcLabel, {
        arenaTheme: session.arena_theme, battleMode: session.battle_mode, teamCounts: counts
      });
    } catch (renderErr) {
      console.error('[Ginásio 2.0] Falha ao renderizar tela de batalha, usando fallback textual:', renderErr?.message || renderErr);
    }

    const snapshotTeam = [...(session.playerSnapshot || [])].sort((a, b) => (a.slot ?? 0) - (b.slot ?? 0));
    const movesForActive = playerMon?.moves || [];
    const attackRows = awaitingSwitch ? [] : movesForActive.map((m, idx) => ({
      header: `PP: ${m.pp}/${m.maxPp}`,
      title: `${formatPokemonName(m.name)} (${(m.type || 'normal').toUpperCase()})`,
      description: `Poder: ${m.power} | Precisão: ${m.accuracy}%`,
      id: `${prefix}pk atacar ${actionToken} ${idx + 1}`
    }));

    const switchRows = snapshotTeam
      .filter(p => Number(p.current_hp) > 0 && String(p.id) !== String(session.player_active_id))
      .map(p => {
        const slotNum = snapshotTeam.findIndex(item => String(item.id) === String(p.id)) + 1;
        return {
          header: `❤️ HP: ${p.current_hp}/${p.stat_hp}`,
          title: formatPokemonName(p.species_name),
          description: `Nv. ${p.level} (Slot ${slotNum})`,
          id: `${prefix}pk trocar ${actionToken} ${slotNum}`
        };
      });

    const buttons = [];
    if (attackRows.length > 0) {
      buttons.push({ name: 'single_select', buttonParamsJson: JSON.stringify({ title: '⚔️ ATACAR', sections: [{ title: 'Seus Movimentos', rows: attackRows }] }) });
    }
    if (switchRows.length > 0) {
      buttons.push({ name: 'single_select', buttonParamsJson: JSON.stringify({ title: '🔄 TROCAR', sections: [{ title: 'Seu Time', rows: switchRows }] }) });
    }
    buttons.push({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📊 STATUS', id: `${prefix}pk statusbatalha` }) });
    buttons.push({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📜 HISTÓRICO', id: `${prefix}pk historicobatalha` }) });
    buttons.push({
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '🎒 ITENS',
        sections: [{
          title: 'Itens em combate',
          rows: [{
            header: 'Indisponível nesta versão',
            title: 'Use !curar antes da próxima batalha',
            description: 'Itens durante Ginásio/Elite Four/Campeão ainda não foram liberados (decisão documentada em docs/COMBATE_GINASIO_2_0.md)',
            id: `${prefix}pk curar`
          }]
        }]
      })
    });
    buttons.push({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏃 DESISTIR', id: `${prefix}pk fugir` }) });

    if (!imgBuffer || !sock.waUploadToServer) {
      return await sendInteractiveMessage(sock, msg.key.remoteJid, '⚔️ BATALHA DE GINÁSIO/LIGA', fullText, `${trainerNick} VS ${npcLabel}`, buttons, msg);
    }

    const media = await prepareWAMessageMedia({ image: imgBuffer, mimetype: 'image/jpeg' }, { upload: sock.waUploadToServer, mediaCache: undefined, logger: undefined });
    if (!media || !media.imageMessage) {
      return await sendInteractiveMessage(sock, msg.key.remoteJid, '⚔️ BATALHA DE GINÁSIO/LIGA', fullText, `${trainerNick} VS ${npcLabel}`, buttons, msg);
    }

    const interactiveMessage = {
      header: { title: '⚔️ BATALHA DE GINÁSIO/LIGA', hasMediaAttachment: true, imageMessage: media.imageMessage },
      body: { text: fullText },
      footer: { text: `⚔️ ${trainerNick} VS ${npcLabel}` },
      nativeFlowMessage: { buttons, messageVersion: 1 }
    };
    await sock.sendMessage(msg.key.remoteJid, { interactiveMessage }, { quoted: msg });
  } catch (err) {
    console.error('[Ginásio 2.0] Erro fatal ao enviar tela de batalha:', err);
    await reply(sock, msg, `${customNotice || ''}\n\n⚠️ Erro visual, mas a batalha continua! Use *!atacar [1-4]* para prosseguir.`);
  }
}

async function sendInteractiveGymMenu(sock, msg, userId, groupId, prefix = '!', isOwner = false) {
  const allGyms = getAllGyms();
  const trainer = getOrCreateTrainer(userId, groupId);
  const userBadges = trainer.badges || [];
  const progress = trainer.gym_progress || 0;
  const trainerLevel = Number(trainer.level) || 1;
  const leadLevel = getLeadPokemon(userId, groupId)?.level;

  // Membro comum: só o PRÓXIMO ginásio é acionável (anteriores = concluídos,
  // posteriores = bloqueados, ambos só no texto). Dono: botão para todos.
  const actionableGyms = allGyms.filter(gym => isOwner || gym.difficulty === progress + 1);
  const gymRows = actionableGyms.map(gym => {
    const hasBadge = userBadges.includes(gym.badge_name);
    const req = getGymRequirements(gym.difficulty);
    return {
      header: `${hasBadge ? '✅' : '▶️'} ${gym.badge_name} (Treinador Nv. ${req.trainerLevel}+ | Pokémon Nv. ${req.pokemonLevel}+)`,
      title: `${gym.name} - Líder ${gym.leader_name}`,
      description: `Recompensa: $${gym.reward_coins} PokéCoins | ${gym.reward_exp} XP`,
      id: `${prefix}pk ginasio ${gym.id}`
    };
  });

  const statusLines = allGyms.map(gym => {
    const req = getGymRequirements(gym.difficulty);
    const status = gym.difficulty <= progress ? '✅ concluído' : gym.difficulty === progress + 1 ? '▶️ próximo' : '🔒 bloqueado';
    return `${gym.difficulty}. ${gym.leader_name} — ${status} (Treinador Nv. ${req.trainerLevel}+, Pokémon Nv. ${req.pokemonLevel}+)`;
  }).join('\n');

  const buttons = [];
  if (gymRows.length > 0) {
    buttons.push({
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: isOwner ? '🏟️ SELECIONAR GINÁSIO (DONO)' : '🏟️ DESAFIAR PRÓXIMO GINÁSIO',
        sections: [{ title: 'Ginásios da Liga Kanto', rows: gymRows }]
      })
    });
  }
  buttons.push(...[
    {
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({
        display_text: '🎖️ MINHAS INSÍGNIAS',
        id: `${prefix}pk badges`
      })
    },
    {
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({
        display_text: '🏥 CURAR TIME',
        id: `${prefix}pk curar`
      })
    }
  ]);

  // Dono: Elite Four e Campeão sempre disponíveis (teste). Membro comum: Elite
  // Four com 8 insígnias; Campeão só depois dos 4 membros (elite_progress >= 4).
  const canElite = isOwner || userBadges.length >= 8;
  const canChampion = isOwner || ((trainer.elite_progress || 0) >= 4 && !trainer.is_champion);
  if (canChampion) {
    buttons.unshift({
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({ display_text: '👑 DESAFIAR CAMPEÃO', id: `${prefix}pk ginasio campeao` })
    });
  }
  if (canElite) {
    buttons.unshift({
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({ display_text: '⚔️ DESAFIAR ELITE FOUR', id: `${prefix}pk ginasio elite` })
    });
  }

  const nextGym = allGyms.find(gym => gym.difficulty === progress + 1);
  let text = `🏟️ *LIGA POKÉMON - DESAFIO DE GINÁSIOS*\n\nVocê possui *${userBadges.length}/8 Insígnias* da Liga Kanto.\n👤 Treinador Nv. *${trainerLevel}* | 🐾 Pokémon líder Nv. *${leadLevel ?? '—'}*\n\n${statusLines}`;
  if (isOwner) text += '\n\n🛠️ *Modo dono:* todos os ginásios, Elite Four e Campeão liberados, sem requisitos.';
  else if (nextGym) text += `\n\nOs ginásios devem ser enfrentados em ordem. Próximo: *${nextGym.leader_name}*.`;
  else text += '\n\n🌟 *Todas as insígnias conquistadas! Você pode desafiar a Elite Four!*';

  await sendInteractiveMessage(sock, msg.key.remoteJid, '🏟️ GINÁSIOS DE KANTO', text, 'Desafie os Líderes de Ginásio', buttons, msg);
}

/**
 * Combate 2.0: Ginásio/Elite Four/Campeão agora é uma batalha interativa de
 * equipe com limite progressivo (ver battle/npcBattle.js), não mais a resolução automática
 * instantânea de `challengeGym`/`simulateGymBattle` (mantidas só por
 * compatibilidade, sem uso neste fluxo).
 */
/**
 * Prévia da equipe escolhida (primeiros vivos por slot) mostrada ao iniciar
 * Ginásio/Liga. Avisa quando o limite da etapa deixou Pokémon de fora.
 */
function buildTeamPreviewNotice(startResult, prefix = '!') {
  const team = startResult.battleTeam || [];
  const capped = new Set((startResult.cappedIds || []).map(String));
  const names = team.map((p, i) => {
    const levelText = capped.has(String(p.id)) ? `Nv. ${p.level} → ${startResult.levelCap}` : `Nv. ${p.level}`;
    return `${i + 1}. ${formatPokemonName(p.species_name)} (${levelText})`;
  }).join('\n');
  let notice = `⚔️ *DESAFIO INICIADO!*

👥 *Sua equipe (${team.length}):*
${names}`;
  // Cortados pelo limite da etapa (vivos que não couberam) vs. desmaiados (nunca entram).
  const cutByLimit = Math.max(0, (startResult.aliveCount ?? team.length) - team.length);
  const fainted = Math.max(0, (startResult.partySize || 0) - (startResult.aliveCount ?? team.length));
  if (cutByLimit > 0) {
    notice += `

📌 Esta etapa leva no máximo *${startResult.teamLimit}* Pokémon (os primeiros vivos do seu time); *${cutByLimit}* ficaram de fora. Para escolher outros: *${prefix}fugir* (sem penalidade), reordene com *${prefix}lider* / *${prefix}equipar* e desafie de novo.`;
  }
  if (fainted > 0) {
    notice += `

💤 *${fainted}* Pokémon desmaiado(s) não entram na batalha (use *${prefix}curar* antes de desafiar).`;
  }
  if (startResult.levelCap) {
    notice += `

📐 Na Elite Four, Pokémon acima do nível *${startResult.levelCap}* são ajustados para o nível *${startResult.levelCap}* durante a luta (seu Pokémon real não muda).`;
  }
  return notice;
}

async function cmdGym(sock, msg, userId, groupId, args, prefix = '!', isOwner = false) {
  // Antes de qualquer novo desafio: uma vitória não paga (queda do processo)
  // deixaria elite_progress/gym_progress atrasados e o jogador repetiria a luta.
  if (await deliverPendingNpcVictories(sock, msg, userId, groupId)) return;
  const activeNpcBattle = getActiveNpcTeamBattle(userId, groupId);
  if (activeNpcBattle) {
    return await sendNpcTeamBattleScreen(sock, msg, userId, groupId, activeNpcBattle, '⚠️ *VOCÊ JÁ ESTÁ EM UMA BATALHA DE GINÁSIO/LIGA ATIVA!*', prefix);
  }

  if (!args || !args[0]) {
    return await sendInteractiveGymMenu(sock, msg, userId, groupId, prefix, isOwner);
  }

  // isOwner é propagado como opção explícita (default false na camada de batalha).
  let startResult;
  const subArg = String(args[0]).toLowerCase();
  if (subArg === 'elite') {
    startResult = await startEliteFourChallenge(userId, groupId, { isOwner });
  } else if (subArg === 'champion' || subArg === 'campeao') {
    startResult = await startChampionChallenge(userId, groupId, { isOwner });
  } else {
    const gymId = parseInt(args[0]);
    startResult = await startGymChallenge(userId, groupId, gymId, { isOwner });
  }

  if (!startResult.success) {
    return await reply(sock, msg, startResult.message);
  }

  await sendNpcTeamBattleScreen(sock, msg, userId, groupId, startResult.session, buildTeamPreviewNotice(startResult, prefix), prefix);
}

async function cmdBadges(sock, msg, userId, groupId, prefix = '!') {
  const trainer = getOrCreateTrainer(userId, groupId);
  const badges = trainer.badges || [];
  const allGyms = getAllGyms();

  let text = `🏅 *SEUS BADGES* (${badges.length}/8)\n\n`;
  for (const gym of allGyms) {
    const hasBadge = badges.includes(gym.badge_name);
    text += `${hasBadge ? '✅' : '🔒'} ${gym.badge_name} - ${gym.name}\n`;
  }

  if (badges.length >= 8) {
    text += `\n🌟 *Você pode desafiar a Elite Four!* Use *${prefix}ginasio*`;
  }

  const buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏟️ DESAFIAR GINÁSIO', id: `${prefix}pk ginasio` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) }
  ];

  await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Coleção de Insígnias', buttons, msg);
}

async function cmdRaid(sock, msg, userId, groupId, args, prefix = '!') {
  if (await deliverPendingNpcVictories(sock, msg, userId, groupId)) return;
  if (args[0] === 'criar') {
    const result = await createRaid(groupId, userId);
    if (result.success) updateQuestProgress(userId, groupId, 'raid_join', 1);

    if (result.success && result.isMega) {
      let mentions = [];
      try {
        if (sock.groupMetadata) {
          const meta = await sock.groupMetadata(groupId);
          if (meta?.participants) mentions = meta.participants.map(p => p.id);
        }
      } catch (e) {}

      const megaArtUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${result.boss.id}.png`;

      try {
        const payload = {
          image: { url: megaArtUrl },
          caption: result.message,
          mentions: mentions
        };
        await sock.sendMessage(msg.key.remoteJid, payload);
        return;
      } catch (errSend) {
        console.error('[Mega Raid] Erro ao enviar notificação de Mega Raid:', errSend);
      }
    }

    const buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🚨 VER RAIDS ATIVAS', id: `${prefix}pk raid` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏥 CURAR TIME', id: `${prefix}pk curar` }) }
    ];
    return await sendInteractiveMessage(sock, msg.key.remoteJid, null, result.message || result.error || '✅ Raid criada com sucesso!', 'Raid Boss System', buttons, msg);
  }

  const cdCheck = checkRaidCooldown(userId, groupId);
  let statusHeader = '';
  if (cdCheck.canParticipate) {
    statusHeader = `🟢 *STATUS DE RAID:* Você está **LIBERADO** para participar ou criar uma Raid!\n───────────────────────────────\n\n`;
  } else {
    statusHeader = `⏳ *SEU TEMPO RESTANTE (TR):* **${cdCheck.hours}h ${cdCheck.minutes}m ${cdCheck.seconds}s**\n└ *Aguarde o cooldown zerar para entrar ou criar novas Raids.*\n───────────────────────────────\n\n`;
  }

  const raids = getActiveRaids(groupId);
  if (raids.length === 0) {
    const text = `🚨 *_\`PAINEL DE RAIDS POKÉMON\`_* 🚨\n\n${statusHeader}❌ *Nenhuma raid ativa no momento!*\n\n💡 Use o botão abaixo ou *${prefix}pk raid criar* para iniciar uma nova batalha de Raid!`;
    const buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '➕ CRIAR RAID', id: `${prefix}pk raid criar` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏥 CURAR TIME', id: `${prefix}pk curar` }) }
    ];
    return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Sistema de Raid Boss', buttons, msg);
  }

  let text = `🚨 *_\`PAINEL DE RAIDS POKÉMON\`_* 🚨\n\n${statusHeader}⚔️ *RAIDS EM ANDAMENTO:* \n\n`;
  const raidRows = [];
  const buttons = [];

  for (const raid of raids) {
    text += `⭐ Tier ${raid.tier || 3} | *${formatPokemonName(raid.boss_species_name)}* (Nv.${raid.boss_level})\n`;
    text += `❤️ HP: ${raid.boss_current_hp}/${raid.boss_max_hp}\n`;
    text += `👥 ${raid.participants.length}/${raid.max_players} jogadores\n`;
    text += `🆔 ID: #${raid.id}\n\n`;

    raidRows.push({
      header: `Raid #${raid.id} • Tier ${raid.tier || 3}`,
      title: `Entrar em ${formatPokemonName(raid.boss_species_name)}`,
      description: `HP: ${raid.boss_current_hp}/${raid.boss_max_hp} | ${raid.participants.length}/${raid.max_players} Jogadores`,
      id: `${prefix}pk joinraid ${raid.id}`
    });
  }

  buttons.push({
    name: 'single_select',
    buttonParamsJson: JSON.stringify({
      title: '⚔️ ENTRAR EM UMA RAID',
      sections: [{ title: 'Raids em Andamento', rows: raidRows }]
    })
  });

  if (raids[0]) {
    buttons.push({
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({
        display_text: `💥 ATACAR RAID #${raids[0].id}`,
        id: `${prefix}pk raidataque ${raids[0].id}`
      })
    });
  }

  buttons.push({
    name: 'quick_reply',
    buttonParamsJson: JSON.stringify({
      display_text: '➕ CRIAR NOVA RAID',
      id: `${prefix}pk raid criar`
    })
  });

  await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Batalhas de Raid Boss', buttons, msg);
}

async function cmdJoinRaid(sock, msg, userId, groupId, args) {
  if (await deliverPendingNpcVictories(sock, msg, userId, groupId)) return;
  let raidId = parseInt(args[0]);
  if (!raidId) {
    const raids = getActiveRaids(groupId);
    if (raids.length > 0) {
      raidId = raids[0].id;
    }
  }
  if (!raidId) return await reply(sock, msg, '❌ Nenhuma raid ativa encontrada neste grupo para você entrar! Use *!pk raid criar* para iniciar uma raid.');

  const result = joinRaid(userId, groupId, raidId);
  await reply(sock, msg, result.message);
  if (result.success) updateQuestProgress(userId, groupId, 'raid_join', 1);
}

async function cmdRaidAttack(sock, msg, userId, groupId, args) {
  if (await deliverPendingNpcVictories(sock, msg, userId, groupId)) return;
  let raidId = parseInt(args[0]);
  if (!raidId) {
    const raids = getActiveRaids(groupId);
    if (raids.length > 0) {
      raidId = raids[0].id;
    }
  }
  if (!raidId) return await reply(sock, msg, '❌ Nenhuma raid ativa encontrada para atacar! Use *!pk raid criar* para iniciar uma raid.');

  const result = await attackRaidBoss(userId, groupId, raidId);
  await reply(sock, msg, result.message);

  if (result.raidEnded && result.victory) {
    checkAchievements(userId, groupId, 'raid');
  }
}

async function sendEvolutionPokemonMenu(sock, msg, userId, groupId, prefix = '!') {
  const party = getParty(userId, groupId);
  const box = getBox(userId, groupId, 1, 15);

  if ((!party || party.length === 0) && (!box || box.length === 0)) {
    return await reply(sock, msg, '❌ Você não possui nenhum Pokémon para evoluir!');
  }

  const partyRows = (party || []).map((p, idx) => ({
    header: `Slot ${idx + 1} • Nv. ${p.level}`,
    title: `${RARITY_EMOJI[p.rarity] || '⚪'} ${formatPokemonName(p.species_name)} (ID: ${p.id})`,
    description: `HP: ${p.current_hp}/${p.stat_hp} | Nature: ${p.nature}`,
    id: `${prefix}pk evoluir ${p.id}`
  }));

  const partyIds = new Set((party || []).map(p => p.id));
  const boxRows = (box || [])
    .filter(p => !partyIds.has(p.id))
    .map(p => ({
      header: `ID #${p.id} • Nv. ${p.level}`,
      title: `${RARITY_EMOJI[p.rarity] || '⚪'} ${formatPokemonName(p.species_name)}`,
      description: `Nature: ${p.nature}`,
      id: `${prefix}pk evoluir ${p.id}`
    }));

  const sections = [];
  if (partyRows.length > 0) {
    sections.push({ title: '👥 Seu Time', rows: partyRows });
  }
  if (boxRows.length > 0) {
    sections.push({ title: '📦 Seu Box', rows: boxRows });
  }

  const buttons = [
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '✨ ESCOLHER POKÉMON',
        sections
      })
    }
  ];

  const interactiveMessage = {
    header: {
      title: '🌟 EVOLUÇÃO POKÉMON',
      hasMediaAttachment: false
    },
    body: {
      text: `🧬 *SISTEMA DE EVOLUÇÃO POKÉMON*\n\nSelecione no botão abaixo o Pokémon que você deseja evoluir:`
    },
    footer: {
      text: 'Selecione um Pokémon para ver as pedras e opções'
    },
    nativeFlowMessage: {
      buttons,
      messageVersion: 1
    }
  };

  try {
    await sock.sendMessage(msg.key.remoteJid, { interactiveMessage }, { quoted: msg });
  } catch (e) {
    console.error('[Pokémon] Erro ao enviar menu de evolução:', e);
    let text = `🧬 *SEUS POKÉMON PARA EVOLUIR*\n\n`;
    party.forEach(p => text += `• ID ${p.id}: *${formatPokemonName(p.species_name)}* (Nv.${p.level})\n`);
    text += `\n💡 Use *${prefix}pkevoluir [ID]* para escolher`;
    await reply(sock, msg, text);
  }
}

async function sendEvolutionStoneMenu(sock, msg, pokemon, userId, groupId, prefix = '!') {
  const inventory = getInventory(userId, groupId);
  const stones = inventory.stones || [];

  const stoneRows = stones.map(item => ({
    header: `${item.emoji} Qtd: ${item.quantity}x`,
    title: item.name,
    description: SHOP_ITEMS[item.key]?.description || 'Usar pedra de evolução',
    id: `${prefix}pk evoluir ${pokemon.id} ${item.key}`
  }));

  const buttons = [];

  if (stoneRows.length > 0) {
    buttons.push({
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '🪨 PEDRAS DE EVOLUÇÃO',
        sections: [{ title: 'Pedras no seu Inventário', rows: stoneRows }]
      })
    });
  }

  buttons.push({
    name: 'quick_reply',
    buttonParamsJson: JSON.stringify({
      display_text: '⚡ EVOLUÇÃO POR NÍVEL',
      id: `${prefix}pk evoluir ${pokemon.id} direta`
    })
  });

  buttons.push({
    name: 'quick_reply',
    buttonParamsJson: JSON.stringify({
      display_text: '🛒 IR PARA A LOJA',
      id: `${prefix}pk shop`
    })
  });

  const pokeName = formatPokemonName(pokemon.species_name);
  let text = `🌟 *EVOLUÇÃO DE ${pokeName.toUpperCase()}* 🌟\n\n`;
  text += `📌 *Pokémon:* ${RARITY_EMOJI[pokemon.rarity] || '⚪'} ${pokeName} ${pokemon.is_shiny ? '✨' : ''}\n`;
  text += `🆔 *ID:* ${pokemon.id} | ⚔️ *Nível:* ${pokemon.level}\n`;
  text += `❤️ *HP:* ${pokemon.current_hp}/${pokemon.stat_hp} | 🌿 *Nature:* ${pokemon.nature}\n\n`;

  if (stones.length > 0) {
    text += `🪨 Selecione no botão abaixo qual pedra de evolução deseja usar, ou tente a *Evolução por Nível*:`;
  } else {
    text += `⚠️ Você não possui pedras de evolução no inventário.\nVocê pode tentar a *Evolução por Nível* ou comprar pedras na loja (*${prefix}pkshop*)!`;
  }

  const interactiveMessage = {
    header: {
      title: '🌟 OPÇÕES DE EVOLUÇÃO',
      hasMediaAttachment: false
    },
    body: { text },
    footer: { text: `Pokémon ID: #${pokemon.id}` },
    nativeFlowMessage: {
      buttons,
      messageVersion: 1
    }
  };

  try {
    await sock.sendMessage(msg.key.remoteJid, { interactiveMessage }, { quoted: msg });
  } catch (e) {
    console.error('[Pokémon] Erro ao enviar menu de pedras:', e);
    let textFallback = `${text}\n\n💡 Use *${prefix}pkevoluir ${pokemon.id} [pedra]*`;
    await reply(sock, msg, textFallback);
  }
}

async function cmdEvolve(sock, msg, userId, groupId, args, prefix = '!') {
  if (await blockIfNpcBattleActive(sock, msg, userId, groupId)) return;
  if (!args || args.length === 0 || !args[0]) {
    return await sendEvolutionPokemonMenu(sock, msg, userId, groupId, prefix);
  }

  const pokemonId = parseInt(args[0]);
  if (isNaN(pokemonId)) {
    return await sendEvolutionPokemonMenu(sock, msg, userId, groupId, prefix);
  }

  const pokemon = getPokemonById(pokemonId);
  if (!pokemon || pokemon.owner_id !== userId) {
    return await reply(sock, msg, '❌ Pokémon não encontrado no seu time ou box!');
  }

  const stoneOrDirectArg = args[1]?.toLowerCase();

  if (!stoneOrDirectArg) {
    return await sendEvolutionStoneMenu(sock, msg, pokemon, userId, groupId, prefix);
  }

  const usedItem = stoneOrDirectArg === 'direta' ? undefined : stoneOrDirectArg;

  const result = await evolvePokemon(pokemonId, userId, groupId, { usedItem });

  if (result.success) {
    checkAchievements(userId, groupId, 'evolution');
    updateQuestProgress(userId, groupId, 'evolution', 1);
    await reply(sock, msg, result.message);
  } else {
    if (stoneOrDirectArg === 'direta') {
      await reply(sock, msg, `${result.message}\n\nEscolha uma pedra de evolução no menu abaixo:`);
      return await sendEvolutionStoneMenu(sock, msg, pokemon, userId, groupId, prefix);
    }
    await reply(sock, msg, result.message);
  }
}

async function cmdDaily(sock, msg, userId, groupId, prefix = '!') {
  const result = claimDaily(userId, groupId);

  if (result.success) {
    checkAchievements(userId, groupId, 'daily');
    updateQuestProgress(userId, groupId, 'daily', 1);
  }

  const buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎒 INVENTÁRIO', id: `${prefix}pk inv` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🛒 POKÉSHOP', id: `${prefix}pk shop` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) }
  ];

  await sendInteractiveMessage(sock, msg.key.remoteJid, '🎁 RECOMPENSA DIÁRIA', result.message, 'Diário de Recompensas', buttons, msg);
}

async function sendInteractiveShopMenu(sock, msg, userId, groupId, prefix = '!') {
  const trainer = getOrCreateTrainer(userId, groupId);
  const coins = (trainer.pokecoins || 0).toLocaleString();

  const ballRows = [
    { title: '🔴 Poké Ball', description: 'Preço: 200 💰 | Taxa 1.0x', id: `${prefix}pkcomprar pokeball 1` },
    { title: '🔵 Great Ball', description: 'Preço: 600 💰 | Taxa 1.5x', id: `${prefix}pkcomprar greatball 1` },
    { title: '🟡 Ultra Ball', description: 'Preço: 1.200 💰 | Taxa 2.0x', id: `${prefix}pkcomprar ultraball 1` },
    { title: '⚡ Quick Ball', description: 'Preço: 1.000 💰 | Taxa 5.0x 1º turno', id: `${prefix}pkcomprar quickball 1` },
    { title: '🌙 Dusk Ball', description: 'Preço: 1.000 💰 | Taxa 3.5x à noite', id: `${prefix}pkcomprar duskball 1` },
    { title: '✨ Luxury Ball', description: 'Preço: 1.000 💰 | +Amizade ao capturar', id: `${prefix}pkcomprar luxuryball 1` }
  ];

  const berryRows = [
    { title: '🍓 Razz Berry', description: 'Preço: 150 💰 | +20% taxa de captura', id: `${prefix}pkcomprar razz 1` },
    { title: '🌟 Golden Razz', description: 'Preço: 1.500 💰 | +50% taxa de captura', id: `${prefix}pkcomprar golden_razz 1` },
    { title: '🍌 Nanab Berry', description: 'Preço: 100 💰 | Acalma o Pokémon', id: `${prefix}pkcomprar nanab 1` },
    { title: '🍍 Pinap Berry', description: 'Preço: 200 💰 | Dobra XP de captura', id: `${prefix}pkcomprar pinap 1` },
    { title: '🥈 Silver Pinap', description: 'Preço: 1.000 💰 | Captura + XP triplo', id: `${prefix}pkcomprar silver_pinap 1` }
  ];

  const stoneRows = [
    { title: '🔥 Fire Stone', description: 'Preço: 3.000 💰 | Evolui Pokémon de Fogo', id: `${prefix}pkcomprar fire_stone 1` },
    { title: '💧 Water Stone', description: 'Preço: 3.000 💰 | Evolui Pokémon de Água', id: `${prefix}pkcomprar water_stone 1` },
    { title: '⚡ Thunder Stone', description: 'Preço: 3.000 💰 | Evolui Pokémon Elétrico', id: `${prefix}pkcomprar thunder_stone 1` },
    { title: '🌿 Leaf Stone', description: 'Preço: 3.000 💰 | Evolui Pokémon de Planta', id: `${prefix}pkcomprar leaf_stone 1` },
    { title: '🌙 Moon Stone', description: 'Preço: 3.000 💰 | Evolui certos Pokémon', id: `${prefix}pkcomprar moon_stone 1` },
    { title: '☀️ Sun Stone', description: 'Preço: 3.000 💰 | Evolui certos Pokémon', id: `${prefix}pkcomprar sun_stone 1` },
    { title: '❄️ Ice Stone', description: 'Preço: 3.000 💰 | Evolui Pokémon de Gelo', id: `${prefix}pkcomprar ice_stone 1` },
    { title: '🌅 Dawn Stone', description: 'Preço: 5.000 💰 | Evolui Pokémon específicos', id: `${prefix}pkcomprar dawn_stone 1` },
    { title: '🌆 Dusk Stone', description: 'Preço: 5.000 💰 | Evolui Pokémon específicos', id: `${prefix}pkcomprar dusk_stone 1` },
    { title: '✨ Shiny Stone', description: 'Preço: 5.000 💰 | Evolui Pokémon específicos', id: `${prefix}pkcomprar shiny_stone 1` }
  ];

  const medicineRows = [
    { title: '🧪 Potion', description: 'Preço: 300 💰 | Cura 20 HP', id: `${prefix}pkcomprar potion 1` },
    { title: '🧪 Super Potion', description: 'Preço: 700 💰 | Cura 60 HP', id: `${prefix}pkcomprar super_potion 1` },
    { title: '🧪 Hyper Potion', description: 'Preço: 1.200 💰 | Cura 120 HP', id: `${prefix}pkcomprar hyper_potion 1` },
    { title: '🧪 Max Potion', description: 'Preço: 2.500 💰 | Cura HP total', id: `${prefix}pkcomprar max_potion 1` },
    { title: '💊 Full Restore', description: 'Preço: 3.000 💰 | Cura HP total e status', id: `${prefix}pkcomprar full_restore 1` },
    { title: '💫 Revive', description: 'Preço: 1.500 💰 | Revive com 50% HP', id: `${prefix}pkcomprar revive 1` },
    { title: '⭐ Max Revive', description: 'Preço: 4.000 💰 | Revive com 100% HP', id: `${prefix}pkcomprar max_revive 1` }
  ];

  const specialRows = [
    { title: '📦 Lootbox Comum', description: 'Preço: 500 💰 | Moedas e Pokébolas', id: `${prefix}pkcomprar lootbox_common 1` },
    { title: '💎 Lootbox Rara', description: 'Preço: 2.000 💰 | Prêmios valiosos', id: `${prefix}pkcomprar lootbox_rare 1` },
    { title: '🌟 Lootbox Lendária', description: 'Preço: 8.000 💰 | Prêmios épicos e raros', id: `${prefix}pkcomprar lootbox_legendary 1` },
    { title: '🥚 Lucky Egg', description: 'Preço: 8.000 💰 | Dobra XP ganho', id: `${prefix}pkcomprar lucky_egg 1` }
  ];

  const sections = [
    { title: '🔴 POKÉBOLAS', rows: ballRows },
    { title: '🍓 BERRIES', rows: berryRows },
    { title: '🪨 PEDRAS EVOLUTIVAS', rows: stoneRows },
    { title: '💊 MEDICINA & CURA', rows: medicineRows },
    { title: '📦 LOOTBOXES & ESPECIAIS', rows: specialRows }
  ];

  const buttons = [
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '🛒 ABRIR CATÁLOGO DA LOJA',
        sections
      })
    }
  ];

  const text = `🏪 *_\`POKÉMON SHOP MMORPG\`_* 🏪\n\n` +
    `💰 *SEU SALDO ATUAL:* *${coins} PokéCoins*\n\n` +
    `🛒 Selecione no botão abaixo o item que você deseja comprar:`;

  const interactiveMessage = {
    header: {
      title: null,
      hasMediaAttachment: false
    },
    body: { text },
    footer: { text: `Seu saldo atualiza a cada compra | ${coins} 💰` },
    nativeFlowMessage: {
      buttons,
      messageVersion: 1
    }
  };

  try {
    await sock.sendMessage(msg.key.remoteJid, { interactiveMessage }, { quoted: msg });
  } catch (e) {
    console.error('[Pokémon] Erro ao enviar menu da loja interativo:', e);
    let fallbackText = formatShopMenu(prefix, trainer.pokecoins);
    await reply(sock, msg, fallbackText);
  }
}

async function cmdShop(sock, msg, userId, groupId, prefix = '!') {
  await sendInteractiveShopMenu(sock, msg, userId, groupId, prefix);
}

async function cmdBuy(sock, msg, userId, groupId, args, prefix = '!') {
  const itemKey = args[0]?.toLowerCase();
  const quantity = parseInt(args[1]) || 1;

  if (!itemKey) {
    return await sendInteractiveShopMenu(sock, msg, userId, groupId, prefix);
  }

  const result = buyItem(userId, groupId, itemKey, quantity);
  await reply(sock, msg, result.message);

  if (result.success) {
    await sendInteractiveShopMenu(sock, msg, userId, groupId, prefix);
  }
}

async function cmdInventory(sock, msg, userId, groupId, prefix = '!') {
  const inventory = getInventory(userId, groupId);
  const trainer = getOrCreateTrainer(userId, groupId);

  let text = `🎒 *_\`INVENTÁRIO DO TREINADOR\`_* 🎒\n\n💰 PokéCoins: *${(trainer.pokecoins || 0).toLocaleString()}*\n\n`;

  const categoryNames = {
    balls: '🔴 Pokébolas', berries: '🍓 Berries', stones: '🪨 Pedras',
    medicine: '💊 Medicina', special: '⭐ Especiais', lootbox: '📦 Lootboxes'
  };

  let hasItems = false;
  for (const [cat, items] of Object.entries(inventory)) {
    if (items && items.length > 0) {
      hasItems = true;
      text += `*${categoryNames[cat] || cat}:*\n`;
      for (const item of items) {
        text += `  ${item.emoji} ${item.name}: *${item.quantity}x*\n`;
      }
      text += '\n';
    }
  }

  if (!hasItems) text += `_Inventário vazio! Use ${prefix}shop para comprar itens._`;

  let imgBuffer = null;
  try {
    imgBuffer = await generateInventoryCard(trainer, inventory);
  } catch (err) {
    console.error('[Pokémon] Erro ao gerar card do inventário:', err);
  }

  const buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎁 DAILY', id: `${prefix}pk daily` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 LOOTBOX', id: `${prefix}pk lootbox` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🛒 POKÉSHOP', id: `${prefix}pk shop` }) }
  ];

  await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Seus itens guardados', buttons, msg, imgBuffer);
}

async function cmdLootbox(sock, msg, userId, groupId, args, prefix = '!') {
  if (!args || !args[0]) {
    const lootboxRows = [
      { title: '✨ Abrir TODAS as Lootboxes', description: 'Abrir todas as caixas do inventário de uma só vez', id: `${prefix}pk lootbox todas` },
      { title: '📦 Common Lootbox (1x)', description: 'Abrir 1 caixa de suprimentos comum', id: `${prefix}pk lootbox common` },
      { title: '📦 Abrir Todas as Comuns', description: 'Abrir todas as caixas comuns do inventário', id: `${prefix}pk lootbox common todas` },
      { title: '🔷 Rare Lootbox (1x)', description: 'Abrir 1 caixa de suprimentos rara', id: `${prefix}pk lootbox rare` },
      { title: '🔷 Abrir Todas as Raras', description: 'Abrir todas as caixas raras do inventário', id: `${prefix}pk lootbox rare todas` },
      { title: '💜 Epic Lootbox (1x)', description: 'Abrir 1 caixa de suprimentos épica', id: `${prefix}pk lootbox epic` },
      { title: '💜 Abrir Todas as Épicas', description: 'Abrir todas as caixas épicas do inventário', id: `${prefix}pk lootbox epic todas` },
      { title: '👑 Legendary Lootbox (1x)', description: 'Abrir 1 caixa de suprimentos lendária', id: `${prefix}pk lootbox legendary` },
      { title: '👑 Abrir Todas as Lendárias', description: 'Abrir todas as caixas lendárias do inventário', id: `${prefix}pk lootbox legendary todas` }
    ];
    const buttons = [
      {
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '📦 ABRIR LOOTBOX',
          sections: [{ title: 'Selecione o Tier / Opção em Massa', rows: lootboxRows }]
        })
      },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '✨ ABRIR TODAS', id: `${prefix}pk lootbox todas` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎒 INVENTÁRIO', id: `${prefix}pk inv` }) }
    ];
    return await sendInteractiveMessage(sock, msg.key.remoteJid, '📦 CAIXAS DE SUPRIMENTOS', 'Escolha qual Lootbox deseja abrir nos botões abaixo:', 'Lootbox System', buttons, msg);
  }

  const tier = args[0].toLowerCase();
  const quantityArg = args[1] || '1';
  const result = await openLootbox(userId, groupId, tier, quantityArg);

  const buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '✨ ABRIR TODAS', id: `${prefix}pk lootbox todas` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 ABRIR OUTRA', id: `${prefix}pk lootbox` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎒 INVENTÁRIO', id: `${prefix}pk inv` }) }
  ];

  await sendInteractiveMessage(sock, msg.key.remoteJid, null, result.message, 'Lootbox Recompensa', buttons, msg);
}

async function sendSellPokemonMenu(sock, msg, userId, groupId, prefix = '!') {
  const db = getDB();
  const activeListings = db.prepare('SELECT COUNT(*) as c FROM market_listings WHERE seller_id = ? AND status = ?')
    .get(userId, 'active')?.c || 0;

  if (activeListings >= 10) {
    const buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 MEUS ANÚNCIOS', id: `${prefix}pk mercado meus` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 VER MERCADO', id: `${prefix}pk mercado` }) }
    ];
    return await sendInteractiveMessage(sock, msg.key.remoteJid, null, `❌ Você já atingiu o limite de 10 anúncios ativos no mercado!\n\nCancele um anúncio com *${prefix}pk mercado meus* antes de anunciar um novo Pokémon.`, 'Mercado Global', buttons, msg);
  }

  const party = getParty(userId, groupId) || [];
  const box = getBox(userId, groupId, 1, 20) || [];
  const partyIds = new Set(party.map(p => p.id));
  const filteredBox = box.filter(p => !partyIds.has(p.id));

  if (party.length === 0 && filteredBox.length === 0) {
    const buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 VER MERCADO', id: `${prefix}pk mercado` }) }
    ];
    return await sendInteractiveMessage(sock, msg.key.remoteJid, null, '❌ Você não possui Pokémon disponíveis no seu time ou box para anunciar!', 'Mercado Global', buttons, msg);
  }

  const partyRows = party.map((p, idx) => {
    const minP = getMinPrice(p.rarity);
    const favTag = p.is_favorite ? ' ⭐ (Favorito)' : '';
    return {
      header: `Slot ${idx + 1} • ID #${p.id} • Nv.${p.level}`,
      title: `${RARITY_EMOJI[p.rarity] || '⚪'} ${formatPokemonName(p.species_name)} ${p.is_shiny ? '✨' : ''}`,
      description: `Mín: ${minP.toLocaleString()} 💰 | Nature: ${p.nature}${favTag}`,
      id: `${prefix}pk vender ${p.id}`
    };
  });

  const boxRows = filteredBox.map(p => {
    const minP = getMinPrice(p.rarity);
    const favTag = p.is_favorite ? ' ⭐ (Favorito)' : '';
    return {
      header: `ID #${p.id} • Nv.${p.level}`,
      title: `${RARITY_EMOJI[p.rarity] || '⚪'} ${formatPokemonName(p.species_name)} ${p.is_shiny ? '✨' : ''}`,
      description: `Mín: ${minP.toLocaleString()} 💰 | Nature: ${p.nature}${favTag}`,
      id: `${prefix}pk vender ${p.id}`
    };
  });

  const sections = [];
  if (partyRows.length > 0) sections.push({ title: '👥 Pokémon do Seu Time', rows: partyRows });
  if (boxRows.length > 0) sections.push({ title: '📦 Pokémon do Seu Box', rows: boxRows });

  const buttons = [
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '🏷️ SELECIONAR POKÉMON PARA VENDER',
        sections
      })
    },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 MEUS ANÚNCIOS', id: `${prefix}pk mercado meus` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 VER MERCADO', id: `${prefix}pk mercado` }) }
  ];

  const text = `🏷️ *_\`VENDA DE POKÉMON\`_* 🏷️\n\n` +
    `📊 Anúncios ativos: *${activeListings}/10*\n\n` +
    `Selecione no botão abaixo qual Pokémon você deseja colocar à venda no mercado global:`;

  await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Escolha o Pokémon que deseja anunciar', buttons, msg);
}

async function sendSellPriceMenu(sock, msg, pokemon, userId, groupId, prefix = '!') {
  if (!pokemon || pokemon.owner_id !== userId) {
    return await reply(sock, msg, '❌ Pokémon não encontrado ou não pertence a você!');
  }

  if (pokemon.is_favorite) {
    const buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏷️ SELECIONAR OUTRO', id: `${prefix}pk vender` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 VER MERCADO', id: `${prefix}pk mercado` }) }
    ];
    return await sendInteractiveMessage(sock, msg.key.remoteJid, '❌ POKÉMON FAVORITO', `*${formatPokemonName(pokemon.species_name)}* está marcado como favorito!\n\nPara vendê-lo, desfavorite-o primeiro.`, 'Venda Bloqueada', buttons, msg);
  }

  const minPrice = getMinPrice(pokemon.rarity);
  const medPrice = Math.round(minPrice * 2.5);
  const highPrice = Math.round(minPrice * 5);
  const maxPrice = Math.round(minPrice * 10);

  const priceRows = [
    {
      header: '🏷️ Preço Mínimo (Mínimo)',
      title: `${minPrice.toLocaleString()} PokéCoins`,
      description: `Valor mínimo permitido para raridade ${pokemon.rarity}`,
      id: `${prefix}pk vender ${pokemon.id} ${minPrice}`
    },
    {
      header: '💵 Preço Recomendado (Médio)',
      title: `${medPrice.toLocaleString()} PokéCoins`,
      description: `Preço justo estimado no mercado`,
      id: `${prefix}pk vender ${pokemon.id} ${medPrice}`
    },
    {
      header: '💎 Preço Premium (Alto)',
      title: `${highPrice.toLocaleString()} PokéCoins`,
      description: `Preço valorizado para Pokémon com bom nível/status`,
      id: `${prefix}pk vender ${pokemon.id} ${highPrice}`
    },
    {
      header: '🚀 Preço Top (Colecionador)',
      title: `${maxPrice.toLocaleString()} PokéCoins`,
      description: `Preço alto para Pokémon raros ou Shinies`,
      id: `${prefix}pk vender ${pokemon.id} ${maxPrice}`
    },
    {
      header: '🔨 Iniciar Leilão de 24h',
      title: `Leilão a partir de ${minPrice.toLocaleString()} 💰`,
      description: `Receba ofertas e lances por 24 horas`,
      id: `${prefix}pk vender ${pokemon.id} ${minPrice} leilao`
    }
  ];

  const buttons = [
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '💰 OPÇÕES DE PREÇO INTERATIVO',
        sections: [{ title: 'Selecione o Valor de Venda', rows: priceRows }]
      })
    },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: `🏷️ MÍNIMO (${minPrice} 💰)`, id: `${prefix}pk vender ${pokemon.id} ${minPrice}` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: `💵 MÉDIO (${medPrice} 💰)`, id: `${prefix}pk vender ${pokemon.id} ${medPrice}` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🔨 LEILÃO 24H', id: `${prefix}pk vender ${pokemon.id} ${minPrice} leilao` }) }
  ];

  const pokeName = formatPokemonName(pokemon.species_name);
  const text = `💰 *_\`DEFINIR PREÇO DE VENDA\`_* 💰\n\n` +
    `📌 *Pokémon:* ${RARITY_EMOJI[pokemon.rarity] || '⚪'} *${pokeName}* ${pokemon.is_shiny ? '✨' : ''}\n` +
    `🆔 *ID:* #${pokemon.id} | ⚔️ *Nível:* ${pokemon.level} | 🌿 *Nature:* ${pokemon.nature}\n` +
    `💰 *Preço Mínimo:* *${minPrice.toLocaleString()} PokéCoins*\n\n` +
    `Escolha uma das opções rápidas de preço nos botões abaixo:\n\n` +
    `💡 *Ou defina um valor específico enviando no chat:*\n` +
    `• *${prefix}vender ${pokemon.id} [valor]* (ex: *${prefix}vender ${pokemon.id} 1500*)\n` +
    `• *${prefix}vender ${pokemon.id} [valor] leilao* (para leilão)`;

  await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, `ID: #${pokemon.id} | Min: ${minPrice} 💰`, buttons, msg);
}

async function cmdMarket(sock, msg, userId, groupId, args, prefix = '!') {
  if (!args || !args[0]) {
    const marketRows = [
      { title: '🛒 Ver Todos os Anúncios', description: 'Listar Pokémon à venda por treinadores', id: `${prefix}pk mercado todos` },
      { title: '🏷️ Vender um Pokémon', description: 'Escolher um Pokémon para anunciar à venda', id: `${prefix}pk vender` },
      { title: '✨ Ver Pokémon Shinies', description: 'Filtrar apenas Pokémon Shinies à venda', id: `${prefix}pk mercado shiny` },
      { title: '🔨 Ver Leilões Ativos', description: 'Filtrar anúncios em formato de leilão', id: `${prefix}pk mercado leilao` },
      { title: '📦 Meus Anúncios', description: 'Ver e gerenciar seus anúncios ativos', id: `${prefix}pk mercado meus` }
    ];
    const buttons = [
      {
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '🏪 OPÇÕES DO MERCADO',
          sections: [{ title: 'Filtros e Ações do Mercado', rows: marketRows }]
        })
      },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏷️ VENDER POKÉMON', id: `${prefix}pk vender` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 MEUS ANÚNCIOS', id: `${prefix}pk mercado meus` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🛒 LOJA OFICIAL', id: `${prefix}pk shop` }) }
    ];
    return await sendInteractiveMessage(sock, msg.key.remoteJid, null, 'Escolha uma opção de busca ou venda no mercado nos botões abaixo:', 'Mercado Global', buttons, msg);
  }

  const sub = args[0].toLowerCase();

  if (sub === 'vender' || sub === 'sell') {
    return await sendSellPokemonMenu(sock, msg, userId, groupId, prefix);
  }

  if (sub === 'meus') {
    const db = getDB();
    const myListings = db.prepare(`
      SELECT ml.*, p.species_name, p.level, p.is_shiny, p.rarity
      FROM market_listings ml
      LEFT JOIN pokemon p ON ml.pokemon_id = p.id
      WHERE ml.seller_id = ? AND ml.status = ?
      ORDER BY ml.created_at DESC
    `).all(userId, 'active');

    if (myListings.length === 0) {
      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏷️ VENDER POKÉMON', id: `${prefix}pk vender` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 VER MERCADO', id: `${prefix}pk mercado` }) }
      ];
      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, `Você não possui nenhum anúncio ativo no mercado!\n\nUse o botão abaixo ou *${prefix}vender* para anunciar um Pokémon.`, 'Mercado Global', buttons, msg);
    }

    let text = `📦 *_\`SEUS ANÚNCIOS ATIVOS\`_* 📦 (${myListings.length}/10)\n\n`;
    const cancelRows = [];
    for (const listing of myListings) {
      text += formatMarketListing(listing) + '\n';
      cancelRows.push({
        header: `Anúncio #${listing.id}`,
        title: `Cancelar venda de ${formatPokemonName(listing.species_name)}`,
        description: `Devolver ao Box (Preço: ${listing.price.toLocaleString()} 💰)`,
        id: `${prefix}pk cancelar ${listing.id}`
      });
    }
    text += `\n💡 Toque no botão abaixo para cancelar qualquer um dos seus anúncios:`;

    const buttons = [
      {
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '❌ CANCELAR ANÚNCIO',
          sections: [{ title: 'Seus Anúncios Ativos', rows: cancelRows }]
        })
      },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏷️ VENDER NOVO', id: `${prefix}pk vender` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 VER MERCADO', id: `${prefix}pk mercado` }) }
    ];

    return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Seus Anúncios no Mercado', buttons, msg);
  }

  const filter = {};
  if (sub === 'shiny') filter.isShiny = true;
  if (sub === 'leilao') filter.isAuction = true;

  const listings = getMarketListings(groupId, filter);

  if (listings.length === 0) {
    const buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏷️ VENDER POKÉMON', id: `${prefix}pk vender` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 MENU DO MERCADO', id: `${prefix}pk mercado` }) }
    ];
    return await sendInteractiveMessage(sock, msg.key.remoteJid, null, `Nenhum anúncio encontrado para este filtro!\n\nUse o botão abaixo ou *${prefix}vender* para criar um anúncio.`, 'Mercado Global', buttons, msg);
  }

  let text = `🏪 *_\`MERCADO POKÉMON\`_* 🏪 (${listings.length} anúncios)\n\n`;
  const buyRows = [];
  const auctionRows = [];

  for (const listing of listings) {
    text += formatMarketListing(listing) + '\n';

    if (listing.is_auction) {
      const minBid = Math.max(listing.price, (listing.highest_bid || 0) + 100);
      auctionRows.push({
        header: `Leilão #${listing.id} • Lance Mín: ${minBid.toLocaleString()} 💰`,
        title: `${RARITY_EMOJI[listing.rarity] || '⚪'} ${formatPokemonName(listing.species_name)} Nv.${listing.level}`,
        description: `Dar lance de ${minBid.toLocaleString()} PokéCoins`,
        id: `${prefix}pk lance ${listing.id} ${minBid}`
      });
    } else {
      buyRows.push({
        header: `Anúncio #${listing.id} • Preço: ${listing.price.toLocaleString()} 💰`,
        title: `${RARITY_EMOJI[listing.rarity] || '⚪'} ${formatPokemonName(listing.species_name)} Nv.${listing.level}${listing.is_shiny ? ' ✨' : ''}`,
        description: `Comprar por ${listing.price.toLocaleString()} PokéCoins`,
        id: `${prefix}pk comprarpm ${listing.id}`
      });
    }
  }

  text += `\n💡 Selecione no botão abaixo para comprar ou dar lances com 1 toque!`;

  const sections = [];
  if (buyRows.length > 0) sections.push({ title: '🛒 Comprar Pokémon (Venda Direta)', rows: buyRows });
  if (auctionRows.length > 0) sections.push({ title: '🔨 Leilões em Andamento (Dar Lance)', rows: auctionRows });

  const buttons = [];
  if (sections.length > 0) {
    buttons.push({
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '🛒 COMPRAR POKÉMON DO MERCADO',
        sections
      })
    });
  }

  buttons.push({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏷️ VENDER POKÉMON', id: `${prefix}pk vender` }) });
  buttons.push({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 MEUS ANÚNCIOS', id: `${prefix}pk mercado meus` }) });
  buttons.push({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 ATUALIZAR', id: `${prefix}pk mercado` }) });

  await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Anúncios Ativos', buttons, msg);
}

async function cmdSell(sock, msg, userId, groupId, args, prefix = '!') {
  if (await blockIfNpcBattleActive(sock, msg, userId, groupId)) return;
  if (!args || args.length === 0 || !args[0]) {
    return await sendSellPokemonMenu(sock, msg, userId, groupId, prefix);
  }

  const pokemonId = parseInt(args[0]);
  if (isNaN(pokemonId)) {
    return await sendSellPokemonMenu(sock, msg, userId, groupId, prefix);
  }

  const pokemon = getPokemonById(pokemonId);
  if (!pokemon || pokemon.owner_id !== userId) {
    return await reply(sock, msg, '❌ Pokémon não encontrado ou não pertence a você!');
  }

  if (!args[1]) {
    return await sendSellPriceMenu(sock, msg, pokemon, userId, groupId, prefix);
  }

  const price = parseInt(args[1]);
  if (isNaN(price)) {
    return await sendSellPriceMenu(sock, msg, pokemon, userId, groupId, prefix);
  }

  const isAuction = args[2] === 'leilao' || args[2] === 'auction';

  const result = listPokemon(userId, groupId, pokemonId, price, isAuction);

  if (result.success) {
    const buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 VER MERCADO', id: `${prefix}pk mercado` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 MEUS ANÚNCIOS', id: `${prefix}pk mercado meus` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏷️ VENDER OUTRO', id: `${prefix}pk vender` }) }
    ];
    return await sendInteractiveMessage(sock, msg.key.remoteJid, '✅ ANÚNCIO CRIADO', result.message, 'Mercado Pokémon', buttons, msg);
  } else {
    const buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏷️ ALTERAR PREÇO', id: `${prefix}pk vender ${pokemonId}` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 VER MERCADO', id: `${prefix}pk mercado` }) }
    ];
    return await sendInteractiveMessage(sock, msg.key.remoteJid, '❌ ERRO AO VENDER', result.message, 'Mercado Pokémon', buttons, msg);
  }
}

async function cmdBuyMarket(sock, msg, userId, groupId, args, prefix = '!') {
  const listingId = parseInt(args[0]);
  if (!listingId) return await reply(sock, msg, '❌ Use: !comprarpm [ID do anúncio]');

  const result = await buyPokemon(userId, groupId, listingId);
  if (result.success) checkAchievements(userId, groupId, 'trade');

  const buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 VER MERCADO', id: `${prefix}pk mercado` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 VER BOX', id: `${prefix}pk box` }) }
  ];

  await sendInteractiveMessage(sock, msg.key.remoteJid, '🛒 COMPRA DE POKÉMON', result.message, 'Mercado Global', buttons, msg);
}

async function cmdBid(sock, msg, userId, groupId, args, prefix = '!') {
  const listingId = parseInt(args[0]);
  const amount = parseInt(args[1]);

  if (!listingId || !amount) return await reply(sock, msg, '❌ Use: !lance [ID] [valor]');

  const result = placeBid(userId, groupId, listingId, amount);

  const buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 VER MERCADO', id: `${prefix}pk mercado` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🔨 LEILÕES ATIVOS', id: `${prefix}pk mercado leilao` }) }
  ];

  await sendInteractiveMessage(sock, msg.key.remoteJid, '🔨 LANCE EM LEILÃO', result.message, 'Mercado Global', buttons, msg);
}

async function cmdCancelListing(sock, msg, userId, groupId, args, prefix = '!') {
  const listingId = parseInt(args[0]);
  if (!listingId) return await reply(sock, msg, '❌ Use: !cancelar [ID do anúncio]');

  const result = cancelListing(userId, groupId, listingId);

  const buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 MEUS ANÚNCIOS', id: `${prefix}pk mercado meus` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏷️ VENDER POKÉMON', id: `${prefix}pk vender` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 VER MERCADO', id: `${prefix}pk mercado` }) }
  ];

  await sendInteractiveMessage(sock, msg.key.remoteJid, '❌ CANCELAR ANÚNCIO', result.message, 'Mercado Global', buttons, msg);
}

async function cmdClan(sock, msg, userId, groupId, args, prefix = '!') {
  const sub = args[0]?.toLowerCase();

  const buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📜 INFO DO CLÃ', id: `${prefix}pk clan info` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏆 RANKING CLÃS', id: `${prefix}pk clan top` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '👥 MEMBROS', id: `${prefix}pk clan membros` }) }
  ];

  if (!sub || sub === 'info') {
    const clan = getUserClan(userId, groupId);
    if (!clan) {
      const noClanText = `🏰 *_\`SISTEMA DE CLÃS\`_* 🏰\n\nVocê não está em nenhum clã!\n\n• *${prefix}clan criar [nome]* - Criar clã (5.000 💰)\n• *${prefix}clan entrar [ID]* - Entrar em um clã\n• *${prefix}clan ranking* - Ver ranking de clãs`;
      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, noClanText, 'Clãs Pokémon', buttons, msg);
    }
    return await sendInteractiveMessage(sock, msg.key.remoteJid, null, formatClanInfo(clan), 'Informações do Clã', buttons, msg);
  }

  if (sub === 'criar') {
    const name = args.slice(1).join(' ');
    if (!name) return await reply(sock, msg, '❌ Use: !clan criar [nome]');
    const result = createClan(userId, groupId, name);
    await reply(sock, msg, result.message);
    if (result.success) checkAchievements(userId, groupId, 'clan');
    return;
  }

  if (sub === 'entrar') {
    const clanId = args[1];
    if (!clanId) return await reply(sock, msg, '❌ Use: !clan entrar [ID]');
    const result = joinClan(userId, groupId, clanId);
    await reply(sock, msg, result.message);
    if (result.success) checkAchievements(userId, groupId, 'clan');
    return;
  }

  if (sub === 'sair') {
    const result = leaveClan(userId, groupId);
    return await reply(sock, msg, result.message);
  }

  if (sub === 'ranking' || sub === 'top') {
    const ranking = getClanRanking(10);
    let text = `🏆 *_\`RANKING DE CLÃS\`_* 🏆\n\n`;
    for (let i = 0; i < ranking.length; i++) {
      const clan = ranking[i];
      text += `${i + 1}. ${clan.emblem} *${clan.name}* - ${clan.wins}V | ${clan.members.length} membros\n`;
    }
    return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Clãs mais fortes', buttons, msg);
  }
}

async function cmdAchievements(sock, msg, userId, groupId, prefix = '!') {
  const trainer = getOrCreateTrainer(userId, groupId);
  const text = `🏆 *_\`CONQUISTAS DO TREINADOR\`_* 🏆\n\n` + formatAchievements(trainer);

  const buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📜 MISSÕES DIÁRIAS', id: `${prefix}pk missoes` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🌍 RANKING GLOBAL', id: `${prefix}pk rankglobal` }) }
  ];

  await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Galeria de Conquistas', buttons, msg);
}

async function cmdQuests(sock, msg, userId, groupId, prefix = '!') {
  const quests = getDailyQuests(userId, groupId);

  let text = `📋 *_\`MISSÕES DIÁRIAS\`_* 📋\n\n`;
  for (const q of quests) {
    const progress = q.progress || 0;
    const bar = generateProgressBar(progress, q.target);
    const status = q.completed ? '✅' : '🔄';
    text += `${status} *${q.name}*\n`;
    text += `   ${bar} ${progress}/${q.target}\n`;
    text += `   💰 +${q.reward.coins} | ⭐ +${q.reward.exp}\n\n`;
  }

  const buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏆 CONQUISTAS', id: `${prefix}pk conquistas` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎒 INVENTÁRIO', id: `${prefix}pk inv` }) }
  ];

  await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Progresso das Missões', buttons, msg);
}

async function cmdRankGlobal(sock, msg, userId, groupId, args = [], prefix = '!') {
  const db = getDB();
  const limit = 10;
  const topTrainers = db.prepare(`
    SELECT * FROM trainers
    ORDER BY elo DESC, level DESC, pokecoins DESC
    LIMIT ?
  `).all(limit);

  if (!topTrainers || topTrainers.length === 0) {
    return await reply(sock, msg, '🏆 *RANKING GLOBAL POKÉMON*\n\nNenhum treinador registrado no ranking ainda!');
  }

  // Gera o Card Visual do Ranking usando Canvas
  let imgBuffer = null;
  try {
    imgBuffer = await generateGlobalRankingCard(topTrainers, 'RANKING GLOBAL ELO', 'elo');
  } catch (err) {
    console.error('[Pokémon] Erro ao gerar card de ranking global:', err);
  }

  // Formatação de texto rica e estilizada
  let text = `🏆 *_\`RANKING GLOBAL ELO\`_* 🏆\n\n`;
  text += `⭐ *OS MELHORES TREINADORES DO BOT*\n\n`;

  const medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];

  topTrainers.forEach((t, i) => {
    const elo = t.elo || 1000;
    const div = getEloDivision(elo);
    const medal = medals[i] || `${i + 1}.`;
    const name = t.name || t.id.split('@')[0];
    const level = t.level || 1;
    const coins = (t.pokecoins || 0).toLocaleString();
    const catches = t.total_catches || 0;

    text += `${medal} ${div.emoji} *${name}* (${div.name})\n`;
    text += `   └ ⚔️ ELO: *${elo}* | ⭐ Nv.${level} | 💰 ${coins} | 🎯 ${catches} caps\n`;
    if (i < topTrainers.length - 1) text += `────────────────────────────\n`;
  });

  text += `\n💡 *Dica:* Batalhe na Liga Ranqueada (*${prefix}pk ranked*) para subir seu ELO!`;

  const rankRows = [
    { header: '🏆 Global ELO', title: 'Top ELO Ranqueado', description: 'Ranking por pontos de ELO em batalhas', id: `${prefix}pk rankglobal` },
    { header: '⭐ Nível', title: 'Top Nível de Treinador', description: 'Ranking por nível de experiência', id: `${prefix}pk ranking level` },
    { header: '🎯 Capturas', title: 'Top Capturas', description: 'Ranking de Pokémon capturados', id: `${prefix}pk ranking capturas` },
    { header: '✨ Shinies', title: 'Top Shinies', description: 'Ranking por Pokémon Shinies encontrados', id: `${prefix}pk ranking shinies` },
    { header: '⚔️ Batalhas', title: 'Top Vitórias PvP', description: 'Ranking por duelos vencidos', id: `${prefix}pk ranking batalhas` },
    { header: '💰 PokéCoins', title: 'Top Saldo PokéCoins', description: 'Ranking dos mais ricos', id: `${prefix}pk ranking coins` }
  ];

  const buttons = [
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '📊 SELECIONAR CATEGORIA',
        sections: [{ title: 'Categorias do Ranking', rows: rankRows }]
      })
    },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 MEU PERFIL', id: `${prefix}pk perfil` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚔️ LIGA RANKED', id: `${prefix}pk ranked` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏰 CLÃS', id: `${prefix}pk clan` }) }
  ];

  await sendInteractiveMessage(
    sock,
    msg.key.remoteJid,
    null,
    text,
    'MMORPG Pokémon • Classificação Geral',
    buttons,
    msg,
    imgBuffer
  );
}

async function cmdRanking(sock, msg, userId, groupId, args = [], prefix = '!') {
  const db = getDB();
  const type = args[0]?.toLowerCase() || 'level';

  let orderBy, title, subtitle;
  switch (type) {
    case 'capturas': orderBy = 'total_catches'; title = '🎯 Top Capturas'; subtitle = 'TOP CAPTURAS'; break;
    case 'batalhas': orderBy = 'battles_won'; title = '⚔️ Top Batalhas'; subtitle = 'TOP VITÓRIAS PVP'; break;
    case 'shinies': orderBy = 'total_shinies'; title = '✨ Top Shinies'; subtitle = 'TOP SHINIES'; break;
    case 'coins': orderBy = 'pokecoins'; title = '💰 Top PokéCoins'; subtitle = 'TOP POKÉCOINS'; break;
    case 'pvp': orderBy = 'pvp_rating'; title = '🏆 Top PvP'; subtitle = 'TOP RATING PVP'; break;
    default: orderBy = 'level'; title = '⭐ Top Nível'; subtitle = 'TOP NÍVEL'; break;
  }

  const top = db.prepare(`SELECT * FROM trainers ORDER BY ${orderBy} DESC LIMIT 10`).all();

  if (!top || top.length === 0) {
    return await reply(sock, msg, `🏆 *${title}*\n\nNenhum treinador no ranking ainda!`);
  }

  // Gera o Card Visual do Ranking usando Canvas
  let imgBuffer = null;
  try {
    imgBuffer = await generateGlobalRankingCard(top, subtitle, orderBy);
  } catch (err) {
    console.error('[Pokémon] Erro ao gerar card de ranking:', err);
  }

  let text = `🏆 *_\`${subtitle.toUpperCase()}\`_* 🏆\n\n`;
  const medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];

  for (let i = 0; i < top.length; i++) {
    const t = top[i];
    const medal = medals[i] || `${i + 1}.`;
    const value = t[orderBy] || 0;
    const div = getEloDivision(t.elo || 1000);
    const name = t.name || t.id.split('@')[0];

    text += `${medal} ${div.emoji} *${name}*\n`;
    text += `   └ ${title.split(' ')[1]}: *${typeof value === 'number' ? value.toLocaleString() : value}* | Nv.${t.level || 1}\n`;
    if (i < top.length - 1) text += `────────────────────────────\n`;
  }

  const rankRows = [
    { header: '🏆 Global ELO', title: 'Top ELO Ranqueado', description: 'Ranking por pontos de ELO em batalhas', id: `${prefix}pk rankglobal` },
    { header: '⭐ Nível', title: 'Top Nível de Treinador', description: 'Ranking por nível de experiência', id: `${prefix}pk ranking level` },
    { header: '🎯 Capturas', title: 'Top Capturas', description: 'Ranking de Pokémon capturados', id: `${prefix}pk ranking capturas` },
    { header: '✨ Shinies', title: 'Top Shinies', description: 'Ranking por Pokémon Shinies encontrados', id: `${prefix}pk ranking shinies` },
    { header: '⚔️ Batalhas', title: 'Top Vitórias PvP', description: 'Ranking por duelos vencidos', id: `${prefix}pk ranking batalhas` },
    { header: '💰 PokéCoins', title: 'Top Saldo PokéCoins', description: 'Ranking dos mais ricos', id: `${prefix}pk ranking coins` }
  ];

  const buttons = [
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '📊 SELECIONAR CATEGORIA',
        sections: [{ title: 'Categorias do Ranking', rows: rankRows }]
      })
    },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🌍 RANK GLOBAL', id: `${prefix}pk rankglobal` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 MEU PERFIL', id: `${prefix}pk perfil` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚔️ LIGA RANKED', id: `${prefix}pk ranked` }) }
  ];

  await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Ranking do Servidor', buttons, msg, imgBuffer);
}

async function sendInteractiveHelpMenu(sock, msg, prefix = '!') {
  const userName = msg.pushName || (msg.key.participant || msg.key.remoteJid || '').split('@')[0] || 'Treinador';
  const botName = 'Novobot';

  let menuData;
  try {
    menuData = await menuPokemon(prefix, botName, userName);
  } catch (err) {
    console.error('[Pokémon] Erro ao carregar menuPokemon.js:', err);
  }

  if (!menuData) {
    return await reply(sock, msg, '❌ Ocorreu um erro ao carregar o menu Pokémon');
  }

  let mediaBuffer = null;
  try {
    const fs = await import('fs');
    const path = await import('path');
    const mediaPaths = [
      path.resolve('dados/midias/pokemon.mp4'),
      path.resolve('dados/midias/menupoke.mp4'),
      path.resolve('dados/midias/pokemon.png'),
      path.resolve('dados/midias/pokemon.jpg')
    ];
    for (const mPath of mediaPaths) {
      if (fs.existsSync(mPath)) {
        mediaBuffer = fs.readFileSync(mPath);
        break;
      }
    }
  } catch (err) {
    // Ignore error
  }

  await sendInteractiveMessage(
    sock,
    msg.key.remoteJid,
    null,
    menuData.text,
    menuData.footer || '⚡ MMORPG Pokémon • Painel Interativo por Botões',
    menuData.interactiveButtons,
    msg,
    mediaBuffer
  );
}

async function cmdTutorial(sock, msg, prefix = '!') {
  const p = prefix;
  const officialGroupUrl = getSystemSetting('official_group_url', 'https://chat.whatsapp.com/ExemploGrupoOficial');

  const text = `📖 *_\`TUTORIAL COMPLETO POKÉMON MMORPG\`_* 📖\n\n` +
    `🎮 Aprenda a jogar e se tornar um Mestre Pokémon!\n\n` +
    `🌟 *BEM-VINDO AO POKÉMON MMORPG!*\n` +
    `Este é o guia definitivo para entender todas as mecânicas, capturar Pokémon lendários, vencer ginásios, duelar em PvP e dominar a Liga!\n\n` +
    `───────────────────────────────\n` +
    `1️⃣ *COMO COMEÇAR (TREINADOR & PERFIL)*\n` +
    `• Ao enviar qualquer comando Pokémon, seu perfil é criado automaticamente!\n` +
    `• *${p}pk* ou *${p}perfil* ── Exibe suas estatísticas, nível, PokéCoins, vitórias e badges.\n` +
    `• *${p}pk editar nick [novo_nome]* ── Altera seu nome de Treinador.\n` +
    `• *${p}pk editar foto* ── Altera sua foto de perfil do Treinador (responda a uma imagem).\n` +
    `• *${p}daily* ── Resgate PokéCoins e itens gratuitos a cada 24 horas! (Manter streak aumenta os prêmios).\n\n` +
    `───────────────────────────────\n` +
    `2️⃣ *GERENCIANDO SEU TIME E BOX*\n` +
    `• Seu time principal pode ter até *6 Pokémon*.\n` +
    `• *${p}time* ── Exibe seus Pokémon ativos, HP, nível, XP e habilidades.\n` +
    `• *${p}lider [ID]* ── Define o Pokémon líder (o 1º do time que entra nas batalhas).\n` +
    `• *${p}box* ── Exibe os Pokémon guardados na sua caixa.\n` +
    `• *${p}equipar [ID]* ── Move um Pokémon do Box para o seu time principal.\n` +
    `• *${p}guardar [ID]* ── Mover um Pokémon do time principal para o Box.\n` +
    `• *${p}curar* ── Restaura 100% de HP e PP de todo o seu time no Centro Pokémon!\n\n` +
    `───────────────────────────────\n` +
    `3️⃣ *ENCONTRANDO E CAPTURANDO POKÉMON*\n` +
    `• *Spawns Selvagens:* Quando o *${p}modopoke on* está ativo no grupo, Pokémon selvagens aparecem de tempos em tempos no chat!\n` +
    `• *${p}capturar [esfera]* ── Usa uma Pokébola para tentar capturar (ex: pokeball, ultraball, masterball).\n` +
    `• *${p}berry [nome]* ── Use uma fruta antes de jogar a bola (ex: *razz* aumenta captura, *pinap* dobra recompensas).\n` +
    `• *${p}bioma* ── Exibe o bioma atual do grupo. O bioma altera os tipos de Pokémon que aparecem no grupo!\n\n` +
    `───────────────────────────────\n` +
    `4️⃣ *BATALHAS (SELVAGENS E PVP)*\n` +
    `• *${p}batalhar @user* ── Desafia outro treinador do grupo para um duelo PvP em tempo real!\n` +
    `• *${p}aceitar* ── Aceita um desafio de batalha recebido.\n` +
    `• *${p}atacar [1-4]* ── Escolhe qual golpe usar no seu turno.\n` +
    `• *${p}trocar [1-6]* ── Troca de Pokémon durante a batalha.\n` +
    `• *${p}usaritem [item]* ── Usa uma Potion ou item de cura na batalha.\n` +
    `• *${p}fugir* ── Abandona a batalha atual.\n` +
    `• Vencer batalhas dá XP ao seu Pokémon e PokéCoins/ELO para o seu perfil.\n\n` +
    `───────────────────────────────\n` +
    `5️⃣ *DESAFIANDO OS GINÁSIOS DE KANTO*\n` +
    `• *${p}ginasio* ── Enfrente os 8 Líderes de Ginásio clássicos (Brock, Misty, Surge, Erika, Koga, Sabrina, Blaine, Giovanni).\n` +
    `• Vença cada líder para conquistar a *Insígnia (Badge)* correspondente e bônus em PokéCoins e XP!\n` +
    `• *${p}badges* ── Exibe sua coleção de insígnias conquistadas.\n\n` +
    `───────────────────────────────\n` +
    `6️⃣ *RAIDS COLETIVAS (CHEFE DE RAID)*\n` +
    `• *${p}raid* ── Exibe a Raid Boss ativa no momento.\n` +
    `• *${p}joinraid* ── Entra na batalha coletiva com outros treinadores do grupo.\n` +
    `• *${p}raidataque* ── Ataca o Boss da Raid para causar dano cooperativo e ganhar recompensas raras!\n\n` +
    `───────────────────────────────\n` +
    `7️⃣ *LIGA RANQUEADA & RANKING GLOBAL*\n` +
    `• *${p}ranked* ── Inicia uma batalha ranqueada para subir sua divisão (Bronze -> Desafiante).\n` +
    `• *${p}rankglobal* ── Exibe o Ranking ELO com os melhores treinadores globais.\n\n` +
    `───────────────────────────────\n` +
    `8️⃣ *LOJA, MERCADO E ECONOMIA*\n` +
    `• *${p}shop* ── Abre a PokéShop para comprar Pokébolas, Frutas, Poções e Lootboxes.\n` +
    `• *${p}comprar [item] [qtd]* ── Compra itens na loja.\n` +
    `• *${p}inv* ── Exibe seu inventário de itens e Pokébolas.\n` +
    `• *${p}mercado* ── Mercado Global para negociar Pokémon com outros jogadores.\n` +
    `• *${p}vender [ID] [preço]* ── Coloca um Pokémon seu à venda no mercado.\n` +
    `• *${p}lance [ID] [valor]* ── Dá um lance em leilões no mercado.\n` +
    `• *${p}lootbox [tipo]* ── Abra caixas misteriosas para prêmios e itens raros!\n\n` +
    `───────────────────────────────\n` +
    `9️⃣ *EVOLUÇÃO POKÉMON*\n` +
    `• *${p}evoluir [ID]* ── Evolui o Pokémon caso ele tenha nível suficiente ou se você possuir a pedra evolutiva requerida (ex: Fire Stone).\n\n` +
    `───────────────────────────────\n` +
    `🔟 *CLÃS, TÍTULOS E CONQUISTAS*\n` +
    `• *${p}clan* ── Crie ou entre em um Clã com seus amigos para somar pontos e disputar o ranking de clãs.\n` +
    `• *${p}doar @user [moedas]* ── Transfira PokéCoins para outro jogador.\n` +
    `• *${p}trocar @user* ── Inicie uma troca segura de Pokémon com outro jogador.\n` +
    `• *${p}missoes* ── Complete missões diárias para bônus extras.\n` +
    `• *${p}conquistas* e *${p}titulos* ── Desbloqueie conquistas e ostente títulos no seu perfil!\n\n` +
    `───────────────────────────────\n` +
    `💡 *DICA:* Toque nos botões abaixo para navegar pelos menus do bot!`;

  const buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 MENU POKÉMON', id: `${p}menupoke` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '👤 MEU PERFIL', id: `${p}pk perfil` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ MEU TIME', id: `${p}pk time` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏥 CURAR TIME', id: `${p}pk curar` }) }
  ];

  await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, '⚡ MMORPG Pokémon • Guia Completo', buttons, msg);
}

async function cmdHelp(sock, msg, prefix = '!') {
  return await sendInteractiveHelpMenu(sock, msg, prefix);
}

// ═══════════════════════════════════════════════════
// UTILITÁRIOS
// ═══════════════════════════════════════════════════

/**
 * Envia o turno da batalha com imagem e botões interativos
 */
async function sendBattleTurn(sock, msg, battleId, myPokemon, opponentPokemon, weather, text, currentTurnId, prefix = '!', challengerNick = '', defenderNick = '') {
  try {
    const db = getDB();
    const groupId = msg.key.remoteJid;

    // Buscar a batalha para identificar challenger, defender e flags de campeonato
    const battle = db.prepare('SELECT challenger_id, defender_id, is_championship, challenger_switches, defender_switches FROM battles WHERE id = ?').get(battleId);
    if (battle) {
      if (!challengerNick && battle.challenger_id) {
        const t1 = getOrCreateTrainer(battle.challenger_id, groupId);
        challengerNick = t1.name || battle.challenger_id.split('@')[0];
      }
      if (!defenderNick && battle.defender_id) {
        const t2 = getOrCreateTrainer(battle.defender_id, groupId);
        defenderNick = t2.name || battle.defender_id.split('@')[0];
      }
    }

    if (!challengerNick) challengerNick = 'Treinador 1';
    if (!defenderNick) defenderNick = opponentPokemon.is_wild ? `${formatPokemonName(opponentPokemon.species_name)} (Selvagem)` : 'Oponente';

    const isChampionship = battle?.is_championship === 1;
    const champSettings = getGroupChampionshipSettings(groupId);

    // Inserir Nick VS Nick no texto
    const vsBanner = isChampionship 
      ? `🏆 *MODO CAMPEONATO ATIVO!*\n⚔️ *COMBATE:* @${challengerNick} 🆚 @${defenderNick}`
      : `⚔️ *COMBATE:* @${challengerNick} 🆚 @${defenderNick}`;

    let fullText = text || '';
    if (!fullText.includes('COMBATE:') && !fullText.includes('DUELO:')) {
      fullText = `${vsBanner}\n\n${fullText}`;
    }

    const isOwnerTurn = currentTurnId === myPokemon.owner_id;
    const imgBuffer = await generateBattleScreen(
      myPokemon, opponentPokemon, weather, isOwnerTurn, challengerNick, defenderNick,
      {
        isChampionship,
        challengerSwitches: battle?.challenger_switches || 0,
        defenderSwitches: battle?.defender_switches || 0,
        maxSwitches: champSettings?.championship_max_switches ?? 2
      }
    );

    if (!sock.waUploadToServer) {
      console.error('[Pokémon] ERRO: waUploadToServer não está disponível no socket!');
      return await reply(sock, msg, fullText + '\n\n⚠️ Erro ao carregar interface visual, mas a batalha continua!');
    }

    // Preparar mídia para a mensagem interativa (upload necessário para botões nativos)
    const media = await prepareWAMessageMedia({ 
      image: imgBuffer,
      mimetype: 'image/jpeg'
    }, { 
      upload: sock.waUploadToServer,
      mediaCache: undefined,
      logger: undefined
    });

    // Construir seções de ataques (com emoji correspondente ao tipo do golpe ex: 🔥 para Fogo, 💧 para Água)
    const attackRows = await Promise.all((myPokemon.moves || []).map(async (m, idx) => {
      let moveData = null;
      try {
        moveData = await getMove(m.name);
      } catch (e) {}
      const moveType = (moveData?.type?.name || m.type || 'normal').toLowerCase();
      const moveEmoji = TYPE_EMOJI[moveType] || '⚔️';
      const moveTypePt = (TYPE_PT[moveType] || moveType).toUpperCase();

      return {
        header: `${moveEmoji} ${moveTypePt} • Slot ${idx + 1}`,
        title: `${moveEmoji} ${formatPokemonName(m.name)}`,
        description: `PP: ${m.pp}/${m.maxPp || m.pp}`,
        id: `${prefix}pk atacar ${idx + 1}`
      };
    }));

    // Construir seções de troca (Pokémon vivos e não em campo)
    const party = getParty(myPokemon.owner_id, msg.key.remoteJid);
    const switchRows = party
      .filter(p => String(p.id) !== String(myPokemon.id) && Number(p.current_hp) > 0)
      .map((p) => {
        const slotNum = party.findIndex(item => String(item.id) === String(p.id)) + 1;
        return {
          header: `❤️ HP: ${p.current_hp}/${p.stat_hp}`,
          title: formatPokemonName(p.species_name),
          description: `Nv. ${p.level} | Nature: ${p.nature || 'Normal'} (Slot ${slotNum})`,
          id: `${prefix}pk trocar ${slotNum}`
        };
      });

    // Construir seções de itens medicinais disponíveis no inventário
    const inventory = getInventory(myPokemon.owner_id, msg.key.remoteJid);
    const medicineItems = inventory.medicine || [];
    let itemRows = [];

    if (medicineItems.length > 0) {
      itemRows = medicineItems.map(item => ({
        header: `${item.emoji} Quantidade: ${item.quantity}x`,
        title: item.name,
        description: SHOP_ITEMS[item.key]?.description || 'Usar no seu turno',
        id: `${prefix}pk usaritem ${item.key}`
      }));
    } else {
      itemRows = [{
        header: '🎒 Inventário Vazio',
        title: 'Sem itens medicinais',
        description: `Compre itens com ${prefix}pk shop!`,
        id: `${prefix}pk shop`
      }];
    }

    const buttons = [
      {
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '⚔️ ATACAR',
          sections: [{ title: 'Seus Movimentos', rows: attackRows }]
        })
      }
    ];

    const maxSwitches = champSettings?.championship_max_switches ?? 2;
    const isChallengerOwner = battle?.challenger_id === myPokemon.owner_id;
    const currentTurnSwitches = isChallengerOwner ? (battle?.challenger_switches || 0) : (battle?.defender_switches || 0);
    const hasReachedSwitchLimit = isChampionship && currentTurnSwitches >= maxSwitches;

    if (switchRows.length > 0 && !hasReachedSwitchLimit) {
      buttons.push({
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '🔄 TROCAR',
          sections: [{ title: 'Seu Time', rows: switchRows }]
        })
      });
    }

    buttons.push({
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '🎒 ITENS',
        sections: [{ title: 'Itens Medicinais', rows: itemRows }]
      })
    });

    buttons.push({
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({
        display_text: '🏃 FUGIR',
        id: `${prefix}pk run`
      })
    });

    const isSelfTurn = isOwnerTurn;
    const turnName = isSelfTurn ? myPokemon.species_name : opponentPokemon.species_name;

    if (!media || !media.imageMessage) {
      console.error('[Pokémon] ERRO: Falha ao gerar imageMessage a partir do buffer!');
      return await reply(sock, msg, fullText + '\n\n⚠️ Erro ao preparar imagem.');
    }

    const interactiveMessage = {
      header: {
        title: '⚔️ BATALHA POKÉMON',
        hasMediaAttachment: true,
        imageMessage: media.imageMessage
      },
      body: { text: fullText },
      footer: { text: `⚔️ ${challengerNick} VS ${defenderNick} • Turno: ${formatPokemonName(turnName)}` },
      nativeFlowMessage: {
        buttons,
        messageVersion: 1
      }
    };

    // Usar a mesma lógica do menu principal (sendMessage direto com interactiveMessage)
    await sock.sendMessage(msg.key.remoteJid, { 
      interactiveMessage 
    }, { quoted: msg });

  } catch (err) {
    console.error('[Pokémon] Erro fatal ao enviar turno de batalha:', err);
    // Fallback para texto simples se a imagem falhar
    await reply(sock, msg, (text || '') + '\n\n❌ Erro visual. Use !atacar [nome] para continuar.');
  }
}

/**
 * Envia o turno da batalha com imagem e botões interativos (sem precisar de msg)
 * Usado para passagem automática de turno quando o tempo expira
 */
async function sendBattleTurnByGroupId(sock, groupId, battleId, text, currentTurnId, prefix = '!') {
  try {
    const db = getDB();
    const battle = db.prepare('SELECT * FROM battles WHERE id = ?').get(battleId);
    if (!battle || battle.status !== 'active') return;

    const parsed = parseBattle(battle);
    const isNextChallenger = currentTurnId === battle.challenger_id;
    const myPokemon = isNextChallenger ? parsed.challengerPokemon : parsed.defenderPokemon;
    const opponentPokemon = isNextChallenger ? parsed.defenderPokemon : parsed.challengerPokemon;

    const t1 = getOrCreateTrainer(battle.challenger_id, groupId);
    const t2 = getOrCreateTrainer(battle.defender_id, groupId);
    const challengerNick = t1.name || battle.challenger_id.split('@')[0];
    const defenderNick = t2.name || battle.defender_id.split('@')[0];

    const isChampionship = battle.is_championship === 1;
    const champSettings = getGroupChampionshipSettings(groupId);

    const vsBanner = isChampionship
      ? `🏆 *MODO CAMPEONATO ATIVO!*\n⚔️ *COMBATE:* @${challengerNick} 🆚 @${defenderNick}`
      : `⚔️ *COMBATE:* @${challengerNick} 🆚 @${defenderNick}`;

    let fullText = text || '';
    if (!fullText.includes('COMBATE:') && !fullText.includes('DUELO:')) {
      fullText = `${vsBanner}\n\n${fullText}`;
    }

    const isOwnerTurn = currentTurnId === myPokemon.owner_id;
    const imgBuffer = await generateBattleScreen(
      myPokemon, opponentPokemon, parsed.weather || 'none', isOwnerTurn, challengerNick, defenderNick,
      {
        isChampionship,
        challengerSwitches: battle.challenger_switches || 0,
        defenderSwitches: battle.defender_switches || 0,
        maxSwitches: champSettings?.championship_max_switches ?? 2
      }
    );

    if (!sock.waUploadToServer) {
      return await sock.sendMessage(groupId, {
        text: fullText,
        mentions: [battle.challenger_id, battle.defender_id].filter(Boolean)
      });
    }

    const media = await prepareWAMessageMedia({
      image: imgBuffer,
      mimetype: 'image/jpeg'
    }, {
      upload: sock.waUploadToServer,
      mediaCache: undefined,
      logger: undefined
    });

    const attackRows = await Promise.all((myPokemon.moves || []).map(async (m, idx) => {
      let moveData = null;
      try { moveData = await getMove(m.name); } catch (e) {}
      const moveType = (moveData?.type?.name || m.type || 'normal').toLowerCase();
      const moveEmoji = TYPE_EMOJI[moveType] || '⚔️';
      const moveTypePt = (TYPE_PT[moveType] || moveType).toUpperCase();
      return {
        header: `${moveEmoji} ${moveTypePt} • Slot ${idx + 1}`,
        title: `${moveEmoji} ${formatPokemonName(m.name)}`,
        description: `PP: ${m.pp}/${m.maxPp || m.pp}`,
        id: `${prefix}pk atacar ${idx + 1}`
      };
    }));

    const party = getParty(myPokemon.owner_id, groupId);
    const switchRows = party
      .filter(p => String(p.id) !== String(myPokemon.id) && Number(p.current_hp) > 0)
      .map((p) => {
        const slotNum = party.findIndex(item => String(item.id) === String(p.id)) + 1;
        return {
          header: `❤️ HP: ${p.current_hp}/${p.stat_hp}`,
          title: formatPokemonName(p.species_name),
          description: `Nv. ${p.level} | Nature: ${p.nature || 'Normal'} (Slot ${slotNum})`,
          id: `${prefix}pk trocar ${slotNum}`
        };
      });

    const inventory = getInventory(myPokemon.owner_id, groupId);
    const medicineItems = inventory.medicine || [];
    let itemRows = [];
    if (medicineItems.length > 0) {
      itemRows = medicineItems.map(item => ({
        header: `${item.emoji} Quantidade: ${item.quantity}x`,
        title: item.name,
        description: SHOP_ITEMS[item.key]?.description || 'Usar no seu turno',
        id: `${prefix}pk usaritem ${item.key}`
      }));
    } else {
      itemRows = [{
        header: '🎒 Inventário Vazio',
        title: 'Sem itens medicinais',
        description: `Compre itens com ${prefix}pk shop!`,
        id: `${prefix}pk shop`
      }];
    }

    const buttons = [
      {
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '⚔️ ATACAR',
          sections: [{ title: 'Seus Movimentos', rows: attackRows }]
        })
      }
    ];

    const maxSwitches = champSettings?.championship_max_switches ?? 2;
    const isChallengerOwner = battle.challenger_id === myPokemon.owner_id;
    const currentTurnSwitches = isChallengerOwner ? (battle.challenger_switches || 0) : (battle.defender_switches || 0);
    const hasReachedSwitchLimit = isChampionship && currentTurnSwitches >= maxSwitches;

    if (switchRows.length > 0 && !hasReachedSwitchLimit) {
      buttons.push({
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '🔄 TROCAR',
          sections: [{ title: 'Seu Time', rows: switchRows }]
        })
      });
    }

    buttons.push({
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '🎒 ITENS',
        sections: [{ title: 'Itens Medicinais', rows: itemRows }]
      })
    });

    buttons.push({
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({
        display_text: '🏃 FUGIR',
        id: `${prefix}pk run`
      })
    });

    const turnName = isOwnerTurn ? myPokemon.species_name : opponentPokemon.species_name;

    if (!media || !media.imageMessage) {
      return await sock.sendMessage(groupId, {
        text: fullText,
        mentions: [battle.challenger_id, battle.defender_id].filter(Boolean)
      });
    }

    const interactiveMessage = {
      header: {
        title: '⚔️ BATALHA POKÉMON',
        hasMediaAttachment: true,
        imageMessage: media.imageMessage
      },
      body: { text: fullText },
      footer: { text: `⚔️ ${challengerNick} VS ${defenderNick} • Turno: ${formatPokemonName(turnName)}` },
      nativeFlowMessage: {
        buttons,
        messageVersion: 1
      }
    };

    await sock.sendMessage(groupId, { interactiveMessage });

  } catch (err) {
    console.error('[Pokémon] Erro ao enviar turno automático:', err);
    try {
      await sock.sendMessage(groupId, {
        text: (text || '') + '\n\n👉 Use *!atacar [1-4]* para continuar a batalha!'
      });
    } catch (e) {}
  }
}

async function sendInteractiveMessage(sock, jid, title, text, footer = '', buttons = [], quotedMsg = null, imageBuffer = null) {
  let header = {
    title: title || '',
    hasMediaAttachment: false
  };

  if (imageBuffer && sock?.waUploadToServer) {
    try {
      const media = await prepareWAMessageMedia({
        image: Buffer.isBuffer(imageBuffer) ? imageBuffer : { url: imageBuffer },
        mimetype: 'image/png'
      }, { upload: sock.waUploadToServer });

      header = {
        title: title || '',
        hasMediaAttachment: true,
        imageMessage: media.imageMessage
      };
    } catch (errMedia) {
      console.error('[Pokémon] Erro ao preparar imagem para mensagem interativa:', errMedia.message);
    }
  }

  const interactiveMessage = {
    header,
    body: { text: text || '' },
    footer: { text: footer || '' },
    nativeFlowMessage: {
      buttons: buttons || [],
      messageVersion: 1
    }
  };

  const canQuote = quotedMsg && quotedMsg.key && quotedMsg.key.remoteJid === jid;
  const opts = canQuote ? { quoted: quotedMsg } : {};

  try {
    return await sock.sendMessage(jid, { interactiveMessage }, opts);
  } catch (e) {
    console.error('[Pokémon] Erro ao enviar mensagem interativa:', e.message);
    if (imageBuffer) {
      try {
        await sock.sendMessage(jid, { image: imageBuffer, caption: text }, opts);
        return;
      } catch (errImg) {}
    }
    const fallbackText = `*${title}*\n\n${text}${footer ? '\n\n' + footer : ''}`;
    return await reply(sock, quotedMsg || { key: { remoteJid: jid } }, fallbackText);
  }
}

async function reply(sock, msg, text, mentions = []) {
  try {
    const messagePayload = { text };
    if (mentions && mentions.length > 0) messagePayload.mentions = mentions;
    await sock.sendMessage(msg.key.remoteJid, messagePayload, { quoted: msg });
  } catch (e) {
    console.error('[Pokémon] Erro ao enviar mensagem:', e.message);
  }
}

async function sendImage(sock, msg, buffer, caption = '', mentions = []) {
  try {
    const payload = {
      image: buffer,
      caption,
      mimetype: 'image/png'
    };
    if (mentions && mentions.length > 0) payload.mentions = mentions;
    await sock.sendMessage(msg.key.remoteJid, payload, { quoted: msg });
  } catch (e) {
    console.error('[Pokémon] Erro ao enviar imagem:', e.message);
    await reply(sock, msg, caption, mentions);
  }
}

function generateHPBar(current, max, length = 10) {
  const ratio = Math.max(0, current / max);
  const filled = Math.round(ratio * length);
  const empty = length - filled;
  const color = ratio > 0.5 ? '🟩' : ratio > 0.25 ? '🟨' : '🟥';
  return color.repeat(filled) + '⬛'.repeat(empty);
}

function generateProgressBar(current, max, length = 8) {
  const ratio = Math.min(1, current / max);
  const filled = Math.round(ratio * length);
  const empty = length - filled;
  return '🟦'.repeat(filled) + '⬜'.repeat(empty);
}

// ═══════════════════════════════════════════════════
// SPAWN AUTOMÁTICO E CONTROLE DE SOCKET ATIVO
// ═══════════════════════════════════════════════════
let activePokemonSocket = null;

function setPokemonSocket(sock) {
  if (sock) {
    activePokemonSocket = sock;
  }
}

function getPokemonSocket() {
  return activePokemonSocket;
}

const activeSpawnTimers = new Map();

/**
 * Envia mensagem de spawn com imagem e botões de escolha de Pokébola e Berry
 */
async function sendSpawnMessageWithButtons(sock, targetId, spawn, prefix = '!', quotedMsg = null, isRetry = false) {
  if (sock) setPokemonSocket(sock);
  const activeSock = getPokemonSocket() || sock;
  const spawnMsg = formatSpawnMessage(spawn);

  // Garantir que quotedMsg só seja usado se o destino for exatamente a mesma conversa de origem
  const canQuote = quotedMsg && quotedMsg.key && quotedMsg.key.remoteJid === targetId;
  const opts = canQuote ? { quoted: quotedMsg } : {};

  const ballRows = Object.entries(POKEBALLS).map(([key, ball]) => ({
    header: `${ball.emoji} ${ball.name}`,
    title: `Usar ${ball.name}`,
    description: `${ball.description} | Taxa: ${ball.catchRate}x`,
    id: `${prefix}pk capturar ${key}`
  }));

  const berryRows = Object.entries(BERRIES).map(([key, berry]) => ({
    header: `${berry.emoji} ${berry.name}`,
    title: `Usar ${berry.name}`,
    description: `Bônus: ${berry.catchBonus}x na taxa de captura`,
    id: `${prefix}pk berry ${key}`
  }));

  const buttons = [
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '🔴 ESCOLHER POKÉBOLA',
        sections: [{ title: 'Opções de Pokébolas', rows: ballRows }]
      })
    },
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '🍓 USAR BERRY',
        sections: [{ title: 'Berries de Suporte', rows: berryRows }]
      })
    },
    {
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({
        display_text: '🔴 POKÉ BALL',
        id: `${prefix}pk capturar pokeball`
      })
    },
    {
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({
        display_text: '🔵 GREAT BALL',
        id: `${prefix}pk capturar greatball`
      })
    },
    {
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({
        display_text: '🟡 ULTRA BALL',
        id: `${prefix}pk capturar ultraball`
      })
    }
  ];

  try {
    if (!activeSock) {
      throw new Error('Socket ativo do Pokémon não disponível');
    }

    if (activeSock.waUploadToServer) {
      try {
        let spawnImage = null;
        try {
          spawnImage = await generateSpawnCard(spawn);
        } catch (eCard) {
          console.error('[Pokémon] Erro ao gerar card de spawn com bioma:', eCard.message);
          if (spawn.officialArtUrl) spawnImage = { url: spawn.officialArtUrl };
        }

        if (spawnImage) {
          const media = await prepareWAMessageMedia({
            image: spawnImage,
            mimetype: 'image/png'
          }, {
            upload: activeSock.waUploadToServer,
            mediaCache: undefined,
            logger: undefined
          });

          const interactiveMessage = {
            header: {
              title: '🌿 POKÉMON SELVAGEM APARECEU!',
              hasMediaAttachment: true,
              imageMessage: media.imageMessage
            },
            body: { text: spawnMsg },
            footer: { text: 'Clique nos botões para escolher a Pokébola ou Berry e capturar!' },
            nativeFlowMessage: {
              buttons,
              messageVersion: 1
            }
          };

          const res = await activeSock.sendMessage(targetId, { interactiveMessage }, opts);
          if (res) return true;
        }
      } catch (errMedia) {
        if (errMedia.message?.includes('forbidden')) {
          console.warn(`[Pokémon] Permissão negada (forbidden) ao carregar mídia do spawn em ${targetId}. Tentando modo texto...`);
        } else if (!errMedia.message?.includes('Closed') && !errMedia.message?.includes('closed')) {
          console.error('[Pokémon] Erro media upload spawn, tentando modo simples:', errMedia.message);
        }
      }
    }

    const interactiveMessage = {
      header: {
        title: '🌿 POKÉMON SELVAGEM APARECEU!',
        hasMediaAttachment: false
      },
      body: { text: spawnMsg },
      footer: { text: 'Clique nos botões para escolher a Pokébola ou Berry e capturar!' },
      nativeFlowMessage: {
        buttons,
        messageVersion: 1
      }
    };

    const res = await activeSock.sendMessage(targetId, { interactiveMessage }, opts);
    if (res) return true;
  } catch (e) {
    const isForbidden = e.message?.includes('forbidden');
    const isConnErr = e.message?.includes('Closed') || e.message?.includes('closed') || e.message?.includes('not connected');

    if (isForbidden) {
      console.warn(`[Pokémon] Permissão negada (forbidden) ao enviar spawn no grupo ${targetId}. O bot não tem permissão para mandar mensagens neste grupo.`);
      try {
        const fallbackSock = getPokemonSocket() || activeSock;
        if (fallbackSock) {
          if (spawn.officialArtUrl) {
            await fallbackSock.sendMessage(targetId, { image: { url: spawn.officialArtUrl }, caption: spawnMsg }, opts);
          } else {
            await fallbackSock.sendMessage(targetId, { text: spawnMsg }, opts);
          }
          return true;
        }
      } catch (errFallback) {
        if (!errFallback.message?.includes('forbidden')) {
          console.error('[Pokémon] Erro no fallback do spawn:', errFallback.message);
        }
      }
      return false;
    }

    if (!isRetry && isConnErr) {
      console.warn(`[Pokémon] Conexão caindo/reconectando ao enviar spawn em ${targetId}. Re-tentando em 5s...`);
      await new Promise(res => setTimeout(res, 5000));
      const retrySock = getPokemonSocket() || activeSock;
      if (retrySock) {
        return await sendSpawnMessageWithButtons(retrySock, targetId, spawn, prefix, quotedMsg, true);
      }
    }

    console.error('[Pokémon] Erro ao enviar mensagem de spawn interativa:', e.message);
    try {
      const fallbackSock = getPokemonSocket() || activeSock;
      if (fallbackSock) {
          let imgBuffer = null;
          try { imgBuffer = await generateSpawnCard(spawn); } catch {}
          if (imgBuffer) {
            await fallbackSock.sendMessage(targetId, { image: imgBuffer, caption: spawnMsg }, opts);
          } else if (spawn.officialArtUrl) {
            await fallbackSock.sendMessage(targetId, { image: { url: spawn.officialArtUrl }, caption: spawnMsg }, opts);
          } else {
            await fallbackSock.sendMessage(targetId, { text: spawnMsg }, opts);
          }
        return true;
      }
    } catch (errFallback) {
      console.error('[Pokémon] Erro no fallback do spawn:', errFallback.message);
    }
    return false;
  }
  return true;
}

/**
 * Inicia o sistema de spawn automático para um grupo
 */
function startAutoSpawn(sock, groupId, intervalMinutes = null, isQuiet = false) {
  if (sock) setPokemonSocket(sock);

  let mins = intervalMinutes;
  if (!mins || typeof mins !== 'number') {
    try {
      const db = getDB();
      const settings = db.prepare('SELECT spawn_timer_minutes FROM group_settings WHERE group_id = ?').get(groupId);
      mins = settings?.spawn_timer_minutes || 15;
    } catch (e) {
      mins = 15;
    }
  }

  mins = Math.max(1, mins);

  const isAlreadyActive = activeSpawnTimers.has(groupId);
  if (isAlreadyActive) {
    clearTimeout(activeSpawnTimers.get(groupId));
    activeSpawnTimers.delete(groupId);
  }

  const minMs = Math.max(30000, Math.floor(mins * 0.8 * 60 * 1000));
  const maxMs = Math.floor(mins * 1.2 * 60 * 1000);

  const scheduleNext = () => {
    const delay = Math.floor(Math.random() * (maxMs - minMs) + minMs);
    const timer = setTimeout(async () => {
      try {
        const liveSock = getPokemonSocket() || sock;
        const spawn = await spawnPokemon(groupId);
        if (spawn) {
          await sendSpawnMessageWithButtons(liveSock, groupId, spawn, '!');
        }
      } catch (e) {
        console.error(`[Pokémon] Erro no spawn automático em ${groupId}:`, e.message);
      }
      activeSpawnTimers.delete(groupId);
      startAutoSpawn(getPokemonSocket() || sock, groupId, mins, true);
    }, delay);
    activeSpawnTimers.set(groupId, timer);
  };

  scheduleNext();
  if (!isQuiet && !isAlreadyActive) {
    console.log(`[Pokémon] Spawn automático iniciado para ${groupId} (a cada ~${mins}min)`);
  }
}

/**
 * Para o sistema de spawn automático para um grupo
 */
function stopAutoSpawn(groupId) {
  if (activeSpawnTimers.has(groupId)) {
    clearTimeout(activeSpawnTimers.get(groupId));
    activeSpawnTimers.delete(groupId);
    console.log(`[Pokémon] Spawn automático parado para ${groupId}`);
  }
}

/**
 * Inicializa o spawn em todos os grupos que possuem o sistema ativado
 */
async function initAllGroupSpawns(sock) {
  if (sock) setPokemonSocket(sock);
  const db = getDB();
  try {
    const enabledGroups = db.prepare('SELECT group_id, spawn_timer_minutes FROM group_settings WHERE pokemon_enabled = 1').all();
    let newlyStarted = 0;
    for (const group of enabledGroups) {
      const mins = group.spawn_timer_minutes || 15;
      if (!activeSpawnTimers.has(group.group_id)) {
        startAutoSpawn(getPokemonSocket() || sock, group.group_id, mins, true);
        newlyStarted++;
      }
    }
    console.log(`[Pokémon] Spawns automáticos ativos para ${enabledGroups.length} grupo(s) (${newlyStarted} novos agendados).`);
  } catch (err) {
    console.error('[Pokémon] Erro ao inicializar spawns globais:', err.message);
  }
}




async function cmdModoPoke(sock, msg, userId, groupId, args, cmd, isOwner, isAdmin) {
  const db = getDB();
  if (!isAdmin && !isOwner) {
    return await reply(sock, msg, '❌ Apenas administradores podem ativar/desativar o ModoPoke!');
  }
  let settings = db.prepare('SELECT * FROM group_settings WHERE group_id = ?').get(groupId);
  if (!settings) {
    db.prepare('INSERT OR IGNORE INTO group_settings (group_id) VALUES (?)').run(groupId);
    settings = db.prepare('SELECT * FROM group_settings WHERE group_id = ?').get(groupId);
  }
  let newState;
  if (cmd === 'pokeon') newState = 1;
  else if (cmd === 'pokeoff') newState = 0;
  else newState = settings.pokemon_enabled ? 0 : 1;
  db.prepare('UPDATE group_settings SET pokemon_enabled = ? WHERE group_id = ?').run(newState, groupId);
  
  if (newState === 1) {
    const mins = settings.spawn_timer_minutes || 15;
    startAutoSpawn(sock, groupId, mins);
  } else {
    stopAutoSpawn(groupId);
  }

  const emoji = newState ? '✅' : '❌';
  const status = newState ? 'ATIVADO' : 'DESATIVADO';
  let text = `${emoji} *ModoPoke ${status}!*\n\nO sistema Pokémon foi ${status.toLowerCase()} neste grupo.`;
  if (newState === 1) {
    text += `\n\n💡 *DICA DE DESEMPENHO:* Recomendamos ativar as *Mensagens Temporárias de 24 horas* nas configurações do grupo para evitar que o chat fique pesado e salve mídias/mensagens desnecessárias! ⚡`;
  }
  await reply(sock, msg, text);
}

async function cmdRankedBattle(sock, msg, userId, groupId, args, prefix) {
  if (await deliverPendingNpcVictories(sock, msg, userId, groupId)) return;
  const trainer = getOrCreateTrainer(userId);
  const party = getParty(userId);
  if (!party.length) return await reply(sock, msg, '❌ Você precisa de Pokémon no time para batalhar!');
  if (!args[0]) {
    const elo = trainer.elo || 1000;
    const div = trainer.elo_division || 'Bronze';
    const wins = trainer.ranked_wins || 0;
    const losses = trainer.ranked_losses || 0;
    let text = `🏆 *BATALHA RANQUEADA*\n\n`;
    text += `📊 Seu ELO: *${elo}* (${div})\n`;
    text += `📈 Temporada: ${wins}V / ${losses}D\n\n`;
    text += `💡 Use *${prefix}ranked @usuario* para desafiar alguém!`;
    return await reply(sock, msg, text);
  }
  return await reply(sock, msg, '⚔️ Sistema de batalha ranqueada: use *!batalhar @usuario* para batalhar. O ELO é atualizado automaticamente após cada batalha PvP!');
}

async function cmdTitulos(sock, msg, userId, groupId, args) {
  const trainer = getOrCreateTrainer(userId);
  let titlesUnlocked;
  try { titlesUnlocked = JSON.parse(trainer.titles_unlocked || '[]'); } catch { titlesUnlocked = []; }
  const currentTitle = trainer.title || 'Treinador Novato';
  if (args[0] && args[0].toLowerCase() === 'usar') {
    const titleName = args.slice(1).join(' ');
    const ok = setActiveTitle(userId, titleName);
    if (!ok) return await reply(sock, msg, `❌ Você não possui o título *${titleName}*!`);
    return await reply(sock, msg, `✅ Título *${titleName}* equipado com sucesso!`);
  }
  const TITLES_LIST = [
    { name: 'Treinador Novato', req: 'Padrão' },
    { name: 'Caçador de Pokémon', req: '50 capturas' },
    { name: 'Mestre das Pokébolas', req: '200 capturas' },
    { name: 'Colecionador de Shinies', req: '10 shinies' },
    { name: 'Lendário Caçador', req: '5 lendários' },
    { name: 'Campeão da Liga', req: 'Derrotar Elite 4' },
    { name: 'Mestre Pokémon', req: 'Nível 50' },
    { name: 'Rei do PvP', req: '100 vitórias PvP' },
    { name: 'Mestre ELO', req: 'ELO 2000+' },
  ];
  let text = `🏅 *SEUS TÍTULOS*\n\n`;
  text += `📌 Título atual: *${currentTitle}*\n\n`;
  text += `🔓 Desbloqueados (${titlesUnlocked.length}):\n`;
  if (titlesUnlocked.length === 0) text += '• Nenhum título especial ainda\n';
  else titlesUnlocked.forEach(t => { text += `• ${t}\n`; });
  text += `\n📋 *Todos os títulos:*\n`;
  TITLES_LIST.forEach(t => {
    const unlocked = titlesUnlocked.includes(t.name) || t.name === 'Treinador Novato';
    text += `${unlocked ? '✅' : '🔒'} *${t.name}* - ${t.req}\n`;
  });
  text += `\n💡 Use *!titulo usar [nome]* para equipar um título`;
  await reply(sock, msg, text);
}

async function cmdBioma(sock, msg, userId, groupId, args) {
  const db = getDB();
  let settings = db.prepare('SELECT * FROM group_settings WHERE group_id = ?').get(groupId);
  if (!settings) {
    db.prepare('INSERT OR IGNORE INTO group_settings (group_id) VALUES (?)').run(groupId);
    settings = db.prepare('SELECT * FROM group_settings WHERE group_id = ?').get(groupId);
  }
  const BIOME_INFO = {
    floresta: { emoji: '🌿', name: 'Floresta', desc: 'Pokémon de grama, inseto e voador' },
    montanha: { emoji: '⛰️', name: 'Montanha', desc: 'Pokémon de pedra, terra e lutador' },
    mar: { emoji: '🌊', name: 'Mar', desc: 'Pokémon de água, gelo e dragão' },
    oceano: { emoji: '🌊', name: 'Oceano', desc: 'Pokémon de água, gelo e dragão' },
    caverna: { emoji: '🕳️', name: 'Caverna', desc: 'Pokémon de pedra, fantasma e venenoso' },
    cidade: { emoji: '🏙️', name: 'Cidade', desc: 'Pokémon normal, elétrico e psíquico' },
    vulcao: { emoji: '🌋', name: 'Vulcão', desc: 'Pokémon de fogo, dragão e terra' },
    vulcão: { emoji: '🌋', name: 'Vulcão', desc: 'Pokémon de fogo, dragão e terra' },
    tundra: { emoji: '❄️', name: 'Tundra', desc: 'Pokémon de gelo, psíquico e fada' },
    safari: { emoji: '🦁', name: 'Safari', desc: 'Pokémon raros e lendários' },
  };
  const currentBiome = settings.biome || 'floresta';
  const biomeData = BIOME_INFO[currentBiome] || BIOME_INFO.floresta;
  let text = `🗺️ *BIOMA DO GRUPO*\n\n`;
  text += `${biomeData.emoji} Bioma atual: *${biomeData.name}*\n`;
  text += `📝 ${biomeData.desc}\n\n`;
  if (settings.biome === 'safari' && settings.safari_until && settings.safari_until > Date.now()) {
    const leftMs = settings.safari_until - Date.now();
    const leftMins = Math.ceil(leftMs / 60000);
    text += `\n🦁 *EVENTO SAFARI ATIVO PELO DONO!*\n`;
    text += `⏱️ Tempo restante: *${leftMins >= 60 ? `${(leftMins / 60).toFixed(1)}h` : `${leftMins}m`}*\n\n`;
  } else {
    text += `🔄 O bioma muda automaticamente a cada 4 horas!\n\n`;
  }

  text += `📋 *Biomas disponíveis:*\n`;
  Object.entries(BIOME_INFO).forEach(([key, b]) => {
    if (key !== 'mar' && key !== 'vulcao') {
      text += `${b.emoji} ${b.name} - ${b.desc}\n`;
    }
  });

  const imgPath = getBiomeImagePath(currentBiome);
  if (imgPath && existsSync(imgPath)) {
    try {
      const buffer = readFileSync(imgPath);
      return await sock.sendMessage(groupId, { image: buffer, caption: text }, { quoted: msg });
    } catch (e) {
      console.error('[Bioma] Erro ao enviar imagem do bioma:', e);
    }
  }

  await reply(sock, msg, text);
}

async function cmdFarm(sock, msg, userId, groupId, args, prefix = '!') {
  const subCommand = args[0]?.toLowerCase();

  if (!subCommand || subCommand === 'status') {
    const farm = getOrCreateFarm(userId);
    const trainer = getOrCreateTrainer(userId, groupId);
    const text = formatFarmStatus(userId);

    // Gerar Card Ilustrado da Fazenda
    let imgBuffer = null;
    try {
      imgBuffer = await generateFarmCard(trainer, farm);
    } catch (e) {
      console.error('[Pokémon] Erro ao gerar card da fazenda:', e);
    }

    // Montar Lista Interativa Dropdown para TODAS as Funções e Canteiros da Fazenda
    const plotRows = farm.plots.map((p, idx) => {
      const ready = p.crop && Date.now() >= p.readyAt;
      const status = p.crop
        ? (ready ? `✅ Pronto (${FARM_PRODUCTS[p.crop]?.name || p.crop})` : `⏳ Crescendo (${FARM_PRODUCTS[p.crop]?.name || p.crop})`)
        : '🌱 Vazio (Pronto para plantar)';
      return {
        header: `🌱 Canteiro #${idx + 1}`,
        title: `🌱 Plantar no Canteiro #${idx + 1}`,
        description: status,
        id: `${prefix}pkfazenda plantar ${idx + 1}`
      };
    });

    const plantRows = Object.entries(FARM_PRODUCTS)
      .filter(([_, p]) => p.growthTime)
      .map(([key, prod]) => ({
        header: `${prod.emoji} ${prod.name}`,
        title: `🌱 Plantar ${prod.name} (Canteiro #1)`,
        description: `Tempo: ${Math.round(prod.growthTime / 60000)}m | Cat: ${prod.category}`,
        id: `${prefix}pkfazenda plantar 1 ${key}`
      }));

    const activityRows = [
      {
        header: '💰 Vender Produtos',
        title: '💰 Vender Produtos da Fazenda',
        description: 'Vender seus insumos estocados por PokéCoins',
        id: `${prefix}pkfazenda vender`
      },
      {
        header: '🧺 Colheita Total',
        title: '🧺 Colher Todos os Canteiros Prontos',
        description: 'Recolher os cultivos maduros dos seus canteiros',
        id: `${prefix}pkfazenda colher`
      },
      {
        header: '🍯 Mel & Néctar',
        title: '🍯 Produção na Colmeia',
        description: 'Obter Mel, Néctar e Pólen (CD: 30m)',
        id: `${prefix}pkfazenda colmeia`
      },
      {
        header: '🎣 Peixes & Algas',
        title: '🎣 Pescaria no Lago',
        description: 'Pescadaria para Pokémon de Água/Gelo (CD: 20m)',
        id: `${prefix}pkfazenda pescar`
      },
      {
        header: '⛏️ Minérios & Cristais',
        title: '⛏️ Extração na Mina',
        description: 'Minerais para Pokémon de Pedra/Aço (CD: 25m)',
        id: `${prefix}pkfazenda minerar`
      },
      {
        header: '⚡ Carga Elétrica',
        title: '⚡ Gerador Elétrico',
        description: 'Baterias para Pokémon Elétricos (CD: 30m)',
        id: `${prefix}pkfazenda gerador`
      },
      {
        header: '👻 Essências Espirituais',
        title: '👻 Coletor Espiritual',
        description: 'Energia Espiritual para Pokémon Fantasma/Sombrio (CD: 30m)',
        id: `${prefix}pkfazenda coletar`
      },
      {
        header: '🥩 Proteínas & Carnes',
        title: '🥩 Pecuária & Ração',
        description: 'Alimentos para Pokémon de Fogo/Lutador/Dragão (CD: 30m)',
        id: `${prefix}pkfazenda pecuaria`
      },
      {
        header: '🏡 Expandir Terreno',
        title: '🏡 Expandir Fazenda (+1 Canteiro)',
        description: farm.plots.length >= 10 ? 'Fazenda no nível máximo (10 Canteiros)' : `Custo: ${getPlotCost(farm.plots.length).toLocaleString()} PokéCoins (Canteiro #${farm.plots.length + 1})`,
        id: `${prefix}pkfazenda expandir`
      }
    ];

    const buttons = [
      {
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '🌾 AÇÕES DA FAZENDA',
          sections: [
            {
              title: '🌾 Ações Rápidas em Massa',
              rows: [
                {
                  header: '🌱 Plantar Todos os Canteiros',
                  title: '🌱 Plantar Todos os Canteiros Vazios',
                  description: 'Plantar Berries em todos os canteiros livres de uma vez',
                  id: `${prefix}pkfazenda plantartodos`
                },
                {
                  header: '✨ Colheita Total',
                  title: '✨ Colher Canteiros + Instalações',
                  description: 'Recolher todos os canteiros e atividades prontas',
                  id: `${prefix}pkfazenda colhertudo`
                }
              ]
            },
            { title: '🌱 Escolher Canteiro para Plantar', rows: plotRows },
            { title: '🛠️ Atividades & Instalações', rows: activityRows },
            { title: '🌱 Sementes & Plantio Rápido (Canteiro #1)', rows: plantRows.slice(0, 8) }
          ]
        })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🌱 PLANTAR TODOS', id: `${prefix}pkfazenda plantartodos` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '✨ COLHER TUDO', id: `${prefix}pkfazenda colhertudo` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '💰 VENDER PRODUÇÃO', id: `${prefix}pkfazenda vender` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🧺 COLHER CANTEIROS', id: `${prefix}pkfazenda colher` })
      }
    ];

    return await sendInteractiveMessage(
      sock,
      msg.key.remoteJid,
      '👨‍🌾 FAZENDA POKÉMON',
      text,
      'Selecione uma ação nos botões interativos acima',
      buttons,
      msg,
      imgBuffer
    );
  }

  if (subCommand === 'plantartodos' || subCommand === 'plantartudo' || (subCommand === 'plantar' && ['todos', 'tudo', 'all'].includes(args[1]?.toLowerCase()))) {
    let cropKey = args[1]?.toLowerCase();
    if (['todos', 'tudo', 'all'].includes(cropKey)) cropKey = args[2]?.toLowerCase();
    if (!cropKey || !FARM_PRODUCTS[cropKey]) cropKey = 'berries';

    const res = plantAllCrops(userId, cropKey);
    return await reply(sock, msg, res.message);
  }

  if (subCommand === 'colhertudo' || subCommand === 'colhertodos' || (subCommand === 'colher' && ['tudo', 'todos', 'all'].includes(args[1]?.toLowerCase()))) {
    const res = harvestAll(userId);
    return await reply(sock, msg, res.message);
  }

  if (subCommand === 'plantar') {
    const farm = getOrCreateFarm(userId);
    let plotIndex = (parseInt(args[1]) || 1) - 1;
    let cropKey = args[2]?.toLowerCase();

    // Se o usuário colocou o nome da semente no 1º argumento ex: "!pkfazenda plantar berries"
    if (isNaN(parseInt(args[1])) && args[1]) {
      cropKey = args[1].toLowerCase();
      plotIndex = 0;
    }

    if (plotIndex < 0 || plotIndex >= farm.plots.length) {
      return await reply(sock, msg, `❌ Canteiro #${plotIndex + 1} é inválido! Sua fazenda possui ${farm.plots.length} canteiros.`);
    }

    if (!cropKey || !FARM_PRODUCTS[cropKey]) {
      const plantRows = Object.entries(FARM_PRODUCTS)
        .filter(([_, p]) => p.growthTime)
        .map(([key, prod]) => ({
          header: `${prod.emoji} ${prod.name}`,
          title: `🌱 Plantar ${prod.name}`,
          description: `Tempo: ${Math.round(prod.growthTime / 60000)}m | Canteiro #${plotIndex + 1}`,
          id: `${prefix}pkfazenda plantar ${plotIndex + 1} ${key}`
        }));

      const otherPlotRows = farm.plots.map((p, idx) => ({
        header: `🌱 Canteiro #${idx + 1}`,
        title: `🌱 Trocar para Canteiro #${idx + 1}`,
        description: p.crop ? `Ocupado (${FARM_PRODUCTS[p.crop]?.name || p.crop})` : 'Vazio',
        id: `${prefix}pkfazenda plantar ${idx + 1}`
      }));

      const buttons = [
        {
          name: 'single_select',
          buttonParamsJson: JSON.stringify({
            title: `🌱 SELEÇÃO CANTEIRO #${plotIndex + 1}`,
            sections: [
              { title: `🌱 Sementes para o Canteiro #${plotIndex + 1}`, rows: plantRows },
              { title: '🏡 Escolher Outro Canteiro', rows: otherPlotRows }
            ]
          })
        },
        {
          name: 'quick_reply',
          buttonParamsJson: JSON.stringify({ display_text: '👨‍🌾 VER FAZENDA', id: `${prefix}pkfazenda` })
        }
      ];

      return await sendInteractiveMessage(
        sock,
        msg.key.remoteJid,
        `🌱 PLANTAR NO CANTEIRO #${plotIndex + 1}`,
        `Por favor, selecione qual semente/cultivo deseja plantar no *Canteiro #${plotIndex + 1}* no menu abaixo:`,
        'Menu de Plantio',
        buttons,
        msg
      );
    }

    const res = plantCrop(userId, plotIndex, cropKey);
    return await reply(sock, msg, res.message);
  }

  if (subCommand === 'colher') {
    const res = harvestCrops(userId);
    return await reply(sock, msg, res.message);
  }

  if (['colmeia', 'pescar', 'minerar', 'gerador', 'coletar', 'pecuaria'].includes(subCommand)) {
    const res = harvestActivity(userId, subCommand);
    return await reply(sock, msg, res.message);
  }

  if (subCommand === 'expandir') {
    const res = expandFarm(userId);
    return await reply(sock, msg, res.message);
  }

  if (subCommand === 'vender') {
    const itemKey = args[1]?.toLowerCase();
    const quantityArg = args[2] || 'tudo';

    // Se o usuário especificou um item ou pediu para vender tudo diretamente (ex: "!pkfazenda vender berries" ou "!pkfazenda vender tudo")
    if (itemKey) {
      if (['tudo', 'todos', 'all'].includes(itemKey)) {
        const res = sellAllFarmProducts(userId, groupId);
        return await reply(sock, msg, res.message);
      }

      const res = sellFarmProduct(userId, groupId, itemKey, quantityArg);
      return await reply(sock, msg, res.message);
    }

    // Se o usuário apenas usou "!pkfazenda vender", abre o Menu Seleção Dinâmico!
    const farm = getOrCreateFarm(userId);
    const availableItems = Object.entries(farm.inventory).filter(([_, qty]) => qty > 0 && FARM_PRODUCTS[_]);

    if (availableItems.length === 0) {
      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '👨‍🌾 VER FAZENDA', id: `${prefix}pkfazenda` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🧺 COLHER CANTEIROS', id: `${prefix}pkfazenda colher` }) }
      ];
      return await sendInteractiveMessage(
        sock,
        msg.key.remoteJid,
        '💰 MOCHILA VAZIA',
        `❌ Sua mochila da fazenda está *vazia*!\n\nColha seus canteiros ou realize atividades (Pescaria, Mineração, Colmeia, etc.) para obter produtos e vendê-los por PokéCoins.`,
        'Menu da Fazenda',
        buttons,
        msg
      );
    }

    let totalInvCoins = 0;
    let totalInvItems = 0;

    const sellRows = availableItems.map(([key, qty]) => {
      const prod = FARM_PRODUCTS[key];
      const unitPrice = prod.price || 100;
      const totalPrice = unitPrice * qty;
      totalInvCoins += totalPrice;
      totalInvItems += qty;

      return {
        header: `${prod.emoji} ${prod.name} (${qty}x)`,
        title: `💰 Vender ${qty}x ${prod.name} (+${totalPrice.toLocaleString()} 🪙)`,
        description: `Preço Unitário: ${unitPrice} 🪙 | Ganho Total: ${totalPrice.toLocaleString()} PokéCoins`,
        id: `${prefix}pkfazenda vender ${key} tudo`
      };
    });

    const sellAllRow = {
      header: '📦 VENDA COMPLETA',
      title: `💰 VENDER TUDO (${totalInvItems} itens)`,
      description: `Lucro Total Estimado: +${totalInvCoins.toLocaleString()} PokéCoins`,
      id: `${prefix}pkfazenda vender tudo`
    };

    const buttons = [
      {
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '💰 MENU DE VENDA DA FAZENDA',
          sections: [
            { title: '⚡ Venda Rápida Total', rows: [sellAllRow] },
            { title: '📦 Selecionar Produto para Vender', rows: sellRows }
          ]
        })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '💰 VENDER TUDO', id: `${prefix}pkfazenda vender tudo` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '👨‍🌾 VOLTAR À FAZENDA', id: `${prefix}pkfazenda` })
      }
    ];

    const menuText = `💰 *MERCADO DA FAZENDA*\n\n` +
      `Selecione abaixo o produto que deseja vender ou clique em *Vender Tudo* para converter todos os seus insumos em PokéCoins!\n\n` +
      `📦 *Seu Estoque:* ${totalInvItems} itens | 💵 *Valor Total:* +${totalInvCoins.toLocaleString()} PokéCoins`;

    return await sendInteractiveMessage(
      sock,
      msg.key.remoteJid,
      '💰 VENDA DE PRODUÇÃO',
      menuText,
      'Mercado de Insumos Pokémon',
      buttons,
      msg
    );
  }

  return await reply(sock, msg, `❌ Subcomando inválido! Use: *${prefix}pkfazenda* para abrir o menu da fazenda.`);
}

async function cmdPet(sock, msg, userId, groupId, args, prefix = '!') {
  const subCommand = args[0]?.toLowerCase();
  const db = getDB();

  if (!subCommand || subCommand === 'status') {
    const petState = await updatePetState(userId);
    const trainer = getOrCreateTrainer(userId, groupId);
    const pet = (petState && petState.active && !petState.dead) ? petState.pet : null;
    let pokemon = (petState && petState.active && !petState.dead) ? petState.pokemon : null;
    if (pokemon) pokemon = parsePokemon(pokemon);

    const text = await formatPetStatus(userId);

    // Gerar Card Ilustrado do PokéPet
    let imgBuffer = null;
    try {
      imgBuffer = await generatePetCard(trainer, pet, pokemon);
    } catch (e) {
      console.error('[Pokémon] Erro ao gerar card do PokéPet:', e);
    }

    // Lista de Cuidados
    const careRows = [
      {
        header: '💧 Dar Água',
        title: '💧 Dar Água Fresca ao Pet',
        description: 'Restaura +25% de Sede e melhora a saúde',
        id: `${prefix}pkpet agua`
      },
      {
        header: '⚽ Brincadeira',
        title: '⚽ Brincar com o Pet',
        description: 'Aumenta +20% de Felicidade',
        id: `${prefix}pkpet brincar`
      }
    ];

    // Lista de Alimentos disponíveis na fazenda
    const farm = getOrCreateFarm(userId);
    const foodRows = Object.entries(farm.inventory || {})
      .filter(([_, qty]) => qty > 0)
      .map(([key, qty]) => {
        const prod = FARM_PRODUCTS[key] || { name: key, emoji: '🍖' };
        return {
          header: `${prod.emoji} ${prod.name}`,
          title: `🍖 Alimentar com ${prod.name} (${qty}x)`,
          description: `Utiliza 1x ${prod.name} do estoque da fazenda`,
          id: `${prefix}pkpet alimentar ${key}`
        };
      });

    // Lista de Pokémon do Usuário para Equipar diretamente no Menu
    const userPokemonList = db.prepare(`
      SELECT id, species_name, nickname, level, is_shiny
      FROM pokemon
      WHERE owner_id = ?
      ORDER BY in_party DESC, level DESC
      LIMIT 10
    `).all(userId);

    const equipRows = userPokemonList.map(p => {
      const name = p.nickname || formatPokemonName(p.species_name);
      return {
        header: `🐾 Nv.${p.level} ${name}`,
        title: `🐾 Equipar ${name} #${p.id} como PokéPet`,
        description: `Define este Pokémon como seu companheiro ativo`,
        id: `${prefix}pkpet equipar ${p.id}`
      };
    });

    const managementRows = [
      {
        header: '🔴 Guardar Pet',
        title: '🔴 Desequipar PokéPet Ativo',
        description: 'Guarda seu pet com segurança para pausar o decaimento',
        id: `${prefix}pkpet desequipar`
      }
    ];

    const sections = [
      { title: '❤️ Cuidados Diários', rows: careRows }
    ];

    if (foodRows.length > 0) {
      sections.push({ title: '🍖 Alimentos do Estoque da Fazenda', rows: foodRows.slice(0, 8) });
    }

    sections.push({ title: '🔴 Gestão de Companheiro', rows: managementRows });

    if (equipRows.length > 0) {
      sections.push({ title: '🐾 Trocar/Equipar Pokémon', rows: equipRows.slice(0, 8) });
    }

    const buttons = [
      {
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '🐾 AÇÕES DO POKÉPET',
          sections
        })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '💧 DAR ÁGUA', id: `${prefix}pkpet agua` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '⚽ BRINCAR', id: `${prefix}pkpet brincar` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🍖 ALIMENTAR', id: `${prefix}pkpet alimentar` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🔴 DESEQUIPAR', id: `${prefix}pkpet desequipar` })
      }
    ];

    return await sendInteractiveMessage(
      sock,
      msg.key.remoteJid,
      '🐾 POKÉPET COMPANHEIRO',
      text,
      'Escolha uma ação para cuidar ou equipar seu PokéPet',
      buttons,
      msg,
      imgBuffer
    );
  }

  if (subCommand === 'equipar') {
    const pokeId = parseInt(args[1]);
    if (!pokeId) {
      const userPokemonList = db.prepare(`
        SELECT id, species_name, nickname, level
        FROM pokemon
        WHERE owner_id = ?
        ORDER BY in_party DESC, level DESC
        LIMIT 10
      `).all(userId);

      if (userPokemonList.length === 0) {
        return await reply(sock, msg, `❌ Você não possui nenhum Pokémon para equipar como pet!`);
      }

      const equipRows = userPokemonList.map(p => {
        const name = p.nickname || formatPokemonName(p.species_name);
        return {
          header: `🐾 Nv.${p.level} ${name}`,
          title: `🐾 Equipar ${name} #${p.id}`,
          description: `Tornar este Pokémon seu PokéPet ativo`,
          id: `${prefix}pkpet equipar ${p.id}`
        };
      });

      const buttons = [
        {
          name: 'single_select',
          buttonParamsJson: JSON.stringify({
            title: '🐾 ESCOLHER POKÉPET',
            sections: [{ title: '🐾 Meus Pokémon Disponíveis', rows: equipRows }]
          })
        },
        {
          name: 'quick_reply',
          buttonParamsJson: JSON.stringify({ display_text: '🐾 VER POKÉPET', id: `${prefix}pkpet` })
        }
      ];

      return await sendInteractiveMessage(
        sock,
        msg.key.remoteJid,
        '🐾 EQUIPAR POKÉPET',
        `❌ Selecione no menu abaixo qual Pokémon você deseja equipar como seu PokéPet ativo:`,
        'Seleção de Companheiro',
        buttons,
        msg
      );
    }

    const isConfirmed = ['confirmar', 'confirm', 'sim', 'yes', 'aceitar'].includes(args[2]?.toLowerCase());

    if (!isConfirmed) {
      const pokemon = db.prepare('SELECT * FROM pokemon WHERE id = ? AND owner_id = ?').get(pokeId, userId);
      if (!pokemon) {
        return await reply(sock, msg, `❌ Você não possui nenhum Pokémon com o ID #${pokeId}!`);
      }

      const name = pokemon.nickname || formatPokemonName(pokemon.species_name);
      const petXpRate = parseInt(getSystemSetting('pet_xp_rate', 5000)) || 5000;

      const warningText = `⚠️ *TERMO DE ALERTA & CONTRATO DO POKÉPET* ⚠️\n\n` +
        `Você está prestes a equipar *${name}* (Nv. ${pokemon.level} #${pokemon.id}) como seu PokéPet acompanhante!\n\n` +
        `⭐ *VANTAGEM MASSIVA DE XP:*\n` +
        `• Seu pet ganhará uma quantia **MASSIVA DE XP PASSIVO (+${petXpRate.toLocaleString()} XP/hora)** enquanto mantiver a saúde em **60% ou mais**!\n\n` +
        `💀 *ALERTA DE MORTE PERMANENTE (PERMA-DEATH):*\n` +
        `• Se você deixar seu pet **24 horas sem cuidados** (fome, sede ou felicidade) e a saúde dele chegar a **0%**, **O POKÉMON IRÁ MORRER PERMANENTEMENTE E SERÁ EXCLUÍDO DO SEU INVENTÁRIO!**\n\n` +
        `❓ *Você aceita os riscos e deseja confirmar o equipamento deste Pokémon?*`;

      const buttons = [
        {
          name: 'quick_reply',
          buttonParamsJson: JSON.stringify({
            display_text: '✅ ACEITAR E EQUIPAR',
            id: `${prefix}pkpet equipar ${pokeId} confirmar`
          })
        },
        {
          name: 'quick_reply',
          buttonParamsJson: JSON.stringify({
            display_text: '❌ NEGAR E CANCELAR',
            id: `${prefix}pkpet`
          })
        }
      ];

      return await sendInteractiveMessage(
        sock,
        msg.key.remoteJid,
        '⚠️ AVISO DE RISCO DO POKÉPET',
        warningText,
        'Clique em Aceitar para confirmar ou Negar para cancelar',
        buttons,
        msg
      );
    }

    const res = await equipPet(userId, pokeId);
    return await reply(sock, msg, res.message);
  }

  if (subCommand === 'desequipar') {
    const res = await unequipPet(userId);
    return await reply(sock, msg, res.message);
  }

  if (subCommand === 'agua' || subCommand === 'daragua') {
    const res = await giveWater(userId);
    return await reply(sock, msg, res.message);
  }

  if (subCommand === 'brincar') {
    const res = await playWithPet(userId);
    return await reply(sock, msg, res.message);
  }

  if (subCommand === 'alimentar') {
    const foodKey = args[1]?.toLowerCase();
    if (!foodKey) {
      const farm = getOrCreateFarm(userId);
      const foodRows = Object.entries(farm.inventory || {})
        .filter(([_, qty]) => qty > 0)
        .map(([key, qty]) => {
          const prod = FARM_PRODUCTS[key] || { name: key, emoji: '🍖' };
          return {
            header: `${prod.emoji} ${prod.name}`,
            title: `🍖 Alimentar com ${prod.name} (${qty}x)`,
            description: `Alimentar pet usando 1x ${prod.name}`,
            id: `${prefix}pkpet alimentar ${key}`
          };
        });

      if (foodRows.length === 0) {
        return await reply(sock, msg, `❌ Você não possui alimentos no estoque da sua fazenda!\n\n💡 Use *${prefix}pkfazenda* para cultivar ou produzir alimentos.`);
      }

      const buttons = [
        {
          name: 'single_select',
          buttonParamsJson: JSON.stringify({
            title: '🍖 ESCOLHER ALIMENTO',
            sections: [{ title: '🌾 Alimentos no Estoque', rows: foodRows }]
          })
        },
        {
          name: 'quick_reply',
          buttonParamsJson: JSON.stringify({ display_text: '👨‍🌾 IR À FAZENDA', id: `${prefix}pkfazenda` })
        }
      ];

      return await sendInteractiveMessage(
        sock,
        msg.key.remoteJid,
        '🍖 ALIMENTAR POKÉPET',
        `❌ Selecione abaixo qual alimento da sua fazenda deseja dar ao seu pet:`,
        'Seleção de Alimento',
        buttons,
        msg
      );
    }

    const res = await feedPet(userId, foodKey);
    return await reply(sock, msg, res.message);
  }

  return await reply(sock, msg, `❌ Subcomando de pet inválido! Use: *${prefix}pkpet* para ver o status.`);
}

async function cmdNpc(sock, msg, userId, groupId, args = [], cmdName = 'pknpc', prefix = '!') {
  if (await deliverPendingNpcVictories(sock, msg, userId, groupId)) return;
  let difficulty = args[0]?.toLowerCase();

  if (cmdName === 'pknpcepico') difficulty = 'epico';
  if (cmdName === 'pknpclendario') difficulty = 'lendario';

  // Se não especificou a dificuldade (epico ou lendario), abre o painel visual TR de recarga com botões
  if (!difficulty || (difficulty !== 'epico' && difficulty !== 'lendario' && difficulty !== 'épico' && difficulty !== 'lendário')) {
    const panel = buildNpcPanelMessage(userId, groupId, prefix);
    return await sendInteractiveMessage(
      sock,
      msg.key.remoteJid,
      '⚔️ BATALHA CONTRA NPC (PvE)',
      panel.text,
      'Batalhas contra NPCs Épicos e Lendários',
      panel.interactiveButtons,
      msg
    );
  }

  const normDiff = (difficulty === 'lendario' || difficulty === 'lendário') ? 'lendario' : 'epico';

  const res = await startNpcBattle(userId, groupId, normDiff);

  if (!res.success) {
    return await reply(sock, msg, res.message);
  }

  const npcTitle = normDiff === 'lendario' ? 'Treinador Lendário NPC' : 'Treinador Épico NPC';

  await sendBattleTurn(
    sock,
    msg,
    res.battleId,
    res.playerPokemon,
    res.npcPokemon,
    'none',
    `⚔️ *BATALHA CONTRA ${npcTitle.toUpperCase()} INICIADA!*\n\nSelecione um dos seus ataques abaixo para iniciar o combate contra o NPC:`,
    userId,
    prefix,
    '',
    npcTitle
  );
}

async function cmdBackup(sock, msg, userId, groupId, args, prefix = '!', isOwner = false) {
  if (!isOwner) {
    return await reply(sock, msg, '❌ Apenas o dono do bot pode executar o backup manual!');
  }

  await reply(sock, msg, '📦 Iniciando geração e envio do backup para R2...');
  const result = await performDatabaseBackup({ manualTrigger: true });

  if (result.success) {
    let text = `📦 *BACKUP DO BANCO DE DADOS CONCLUÍDO!*\n\n`;
    text += `📄 *Arquivo:* \`${result.fileName}\`\n`;
    text += `💾 *Tamanho:* *${result.sizeMb} MB*\n`;
    text += `🕒 *Data/Hora:* ${new Date(result.timestamp).toLocaleString('pt-BR')}\n`;
    text += `📂 *Pasta Local:* \`dados/database/backups/\`\n\n`;

    if (result.r2Result?.success) {
      text += `☁️ *Cloudflare R2:* Upload realizado com sucesso!\n🗂️ Chave: \`${result.r2Result.key}\``;
    } else {
      text += `☁️ *Cloudflare R2:* ${result.r2Result?.reason || 'Sem upload remoto'}`;
    }

    return await reply(sock, msg, text);
  } else {
    return await reply(sock, msg, `❌ *FALHA NO BACKUP:* ${result.error}`);
  }
}

const SYNTHESIS_PICKER_PAGE_SIZE = 10;

function parseSynthesisSelection(rawIds) {
  if (!rawIds || rawIds === '-') return [];
  return [...new Set(String(rawIds)
    .split(',')
    .map(id => Number.parseInt(id, 10))
    .filter(Number.isInteger))];
}

async function sendSynthesisPicker(sock, msg, userId, rarity, page, selectedIds, prefix) {
  const requiredCount = SYNTHESIS_REQUIREMENTS[rarity];
  const eligible = getSurplusPokemonByRarity(userId, rarity);
  const validIds = new Set(eligible.map(pokemon => pokemon.id));
  const selected = selectedIds.filter(id => validIds.has(id)).slice(0, requiredCount);
  const totalPages = Math.max(1, Math.ceil(eligible.length / SYNTHESIS_PICKER_PAGE_SIZE));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const pagePokemon = eligible.slice(
    (safePage - 1) * SYNTHESIS_PICKER_PAGE_SIZE,
    safePage * SYNTHESIS_PICKER_PAGE_SIZE
  );
  const selectionToken = selected.join(',') || '-';

  let text = `🧬 *_\`SELECIONAR POKÉMON PARA SÍNTESE\`_* 🧬\n\n`;
  text += `${RARITY_EMOJI[rarity] || '⚪'} *Raridade:* ${rarity.toUpperCase()}\n`;
  text += `📌 *Seleção:* ${selected.length}/${requiredCount}\n`;
  text += `📦 *Elegíveis:* ${eligible.length} excedente(s) · Página ${safePage}/${totalPages}\n\n`;
  text += `✅ Somente duplicados elegíveis aparecem aqui. Favoritos, o melhor de cada espécie e itens no mercado ficam protegidos.\n\n`;

  if (selected.length) {
    text += `*Marcados:* ${selected.map(id => `#${id}`).join(', ')}\n\n`;
  }

  text += `💡 *Marcação múltipla manual:* envie \`${prefix}sintese ${rarity} marcar 12,34,56\` com os IDs que você quer consumir.\n\n`;

  if (!pagePokemon.length) {
    text += '❌ Não há excedentes elegíveis desta raridade neste momento.';
  } else {
    text += 'Escolha um Pokémon pelo menu abaixo. Tocar novamente em um marcado o remove da seleção.';
  }

  const rows = pagePokemon.map(pokemon => {
    const isSelected = selected.includes(pokemon.id);
    const name = formatPokemonName(pokemon.species_name);
    return {
      header: `${isSelected ? '✅' : '➕'} #${pokemon.id} ${name} Nv.${pokemon.level}`,
      title: `${isSelected ? 'Remover' : 'Selecionar'} ${name}`,
      description: `${RARITY_EMOJI[pokemon.rarity] || '⚪'} ${pokemon.rarity.toUpperCase()}${pokemon.is_shiny ? ' · ✨ Shiny' : ''}`,
      id: `${prefix}sintese ${rarity} escolher ${safePage} ${selectionToken} alternar ${pokemon.id}`
    };
  });

  const buttons = [];
  if (rows.length) {
    buttons.push({
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: `🧬 ESCOLHER POKÉMON (${selected.length}/${requiredCount})`,
        sections: [{ title: `Excedentes elegíveis · Página ${safePage}/${totalPages}`, rows }]
      })
    });
  }
  const remainingSlots = requiredCount - selected.length;
  const visibleUnselectedIds = pagePokemon
    .filter(pokemon => !selected.includes(pokemon.id))
    .slice(0, Math.max(0, remainingSlots))
    .map(pokemon => pokemon.id);
  if (visibleUnselectedIds.length) {
    buttons.push({
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({
        display_text: `✅ MARCAR ${visibleUnselectedIds.length} VISÍVEL${visibleUnselectedIds.length === 1 ? '' : 'EIS'}`,
        id: `${prefix}sintese ${rarity} escolher ${safePage} ${selectionToken} marcarlote ${visibleUnselectedIds.join(',')}`
      })
    });
  }
  if (safePage > 1) {
    buttons.push({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: `⬅️ PÁG ${safePage - 1}`, id: `${prefix}sintese ${rarity} escolher ${safePage - 1} ${selectionToken}` }) });
  }
  if (safePage < totalPages) {
    buttons.push({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: `➡️ PÁG ${safePage + 1}`, id: `${prefix}sintese ${rarity} escolher ${safePage + 1} ${selectionToken}` }) });
  }
  if (selected.length) {
    buttons.push({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🗑️ LIMPAR SELEÇÃO', id: `${prefix}sintese ${rarity} escolher 1 -` }) });
  }
  if (selected.length === requiredCount) {
    buttons.push({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: `✅ CONFIRMAR (${requiredCount})`, id: `${prefix}sintese ${rarity} confirmar ${selectionToken}` }) });
  }
  buttons.push({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '↩️ MENU SÍNTESE', id: `${prefix}sintese` }) });

  return await sendInteractiveMessage(
    sock,
    msg.key.remoteJid,
    null,
    text,
    'Selecione os Pokémon que deseja consumir',
    buttons,
    msg
  );
}

async function cmdSintese(sock, msg, userId, groupId, args = [], prefix = '!') {
  if (await blockIfNpcBattleActive(sock, msg, userId, groupId)) return;
  const trainer = getOrCreateTrainer(userId, groupId);
  const argRarity = args[0] ? args[0].toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") : null;

  if (!argRarity || !['comum', 'incomum', 'raro', 'epico'].includes(argRarity)) {
    const summary = getSurplusSummary(userId);
    let menu = `🧬 *_\`SISTEMA DE SÍNTESE POKÉMON\`_* 🧬\n\n`;
    menu += `Combine Pokémon excedentes (duplicados) para gerar um novo Pokémon de raridade superior!\n\n`;
    menu += `🛡️ *Regra de Proteção*: O sistema sempre preserva o Pokémon de **maior nível** de cada espécie, seus favoritados e ativos no mercado.\n\n`;

    menu += `📊 *Seus Pokémon Excedentes Disponíveis:*\n`;
    menu += `⚪ *Comum*: ${summary.comum.available}/${summary.comum.required} ${summary.comum.canSynthesize ? '✅ (Pronto!)' : '❌'}\n`;
    menu += `🟢 *Incomum*: ${summary.incomum.available}/${summary.incomum.required} ${summary.incomum.canSynthesize ? '✅ (Pronto!)' : '❌'}\n`;
    menu += `🔵 *Raro*: ${summary.raro.available}/${summary.raro.required} ${summary.raro.canSynthesize ? '✅ (Pronto!)' : '❌'}\n`;
    menu += `🟣 *Épico*: ${summary.epico.available}/${summary.epico.required} ${summary.epico.canSynthesize ? '✅ (Pronto!)' : '❌'}\n\n`;

    menu += `📋 *Tabela de Receitas:*\n\n`;
    menu += `⚪ *10 Comuns* ➔ 🟢 Incomum  ·  🔵 Raro  ·  🟣 Épico\n\n`;
    menu += `🟢 *5 Incomuns* ➔ 🔵 Raro  ·  🟣 Épico  ·  🟠 Ultra Raro\n\n`;
    menu += `🔵 *5 Raros* ➔ 🟣 Épico  ·  🟠 Ultra Raro\n\n`;
    menu += `🟣 *5 Épicos* ➔ 🟠 Ultra Raro  ·  ⭐ Lendário\n\n`;
    menu += `👇 *Selecione no menu de botões abaixo qual fusão deseja realizar:*`;

    const selectRows = [
      {
        header: `⚪ Síntese Comum (10x)`,
        title: `⚪ Fundir 10 Comuns (${summary.comum.available}/${summary.comum.required})`,
        description: `🟢 Incomum  ·  🔵 Raro  ·  🟣 Épico`,
        id: `${prefix}sintese comum escolher 1 -`
      },
      {
        header: `🟢 Síntese Incomum (5x)`,
        title: `🟢 Fundir 5 Incomuns (${summary.incomum.available}/${summary.incomum.required})`,
        description: `🔵 Raro  ·  🟣 Épico  ·  🟠 Ultra Raro`,
        id: `${prefix}sintese incomum escolher 1 -`
      },
      {
        header: `🔵 Síntese Rara (5x)`,
        title: `🔵 Fundir 5 Raros (${summary.raro.available}/${summary.raro.required})`,
        description: `🟣 Épico  ·  🟠 Ultra Raro`,
        id: `${prefix}sintese raro escolher 1 -`
      },
      {
        header: `🟣 Síntese Épica (5x)`,
        title: `🟣 Fundir 5 Épicos (${summary.epico.available}/${summary.epico.required})`,
        description: `🟠 Ultra Raro  ·  ⭐ Lendário`,
        id: `${prefix}sintese epico escolher 1 -`
      }
    ];

    const buttons = [
      {
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '🧬 SELECIONAR FUSÃO',
          sections: [{ title: '🧬 Opções de Síntese Excedente', rows: selectRows }]
        })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '⚪ FUSÃO COMUM (10x)', id: `${prefix}sintese comum escolher 1 -` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🟢 FUSÃO INCOMUM (5x)', id: `${prefix}sintese incomum escolher 1 -` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '📦 VER MEU STORAGE BOX', id: `${prefix}pkbox` })
      }
    ];

    return await sendInteractiveMessage(
      sock,
      msg.key.remoteJid,
      null,
      menu,
      '⚡ MMORPG Pokémon • Painel de Fusão por Botões',
      buttons,
      msg
    );
  }

  const action = String(args[1] || '').toLowerCase();
  if (action !== 'confirmar') {
    const page = Math.max(1, Number.parseInt(args[2], 10) || 1);
    let selectedIds = action === 'marcar'
      ? parseSynthesisSelection(args.slice(2).join(','))
      : parseSynthesisSelection(args[3]);
    if (action === 'escolher' && args[4] === 'alternar') {
      const pokemonId = Number.parseInt(args[5], 10);
      if (Number.isInteger(pokemonId)) {
        selectedIds = selectedIds.includes(pokemonId)
          ? selectedIds.filter(id => id !== pokemonId)
          : [...selectedIds, pokemonId];
      }
    }
    if (action === 'escolher' && args[4] === 'marcarlote') {
      const bulkIds = parseSynthesisSelection(args[5]);
      selectedIds = [...new Set([...selectedIds, ...bulkIds])];
    }
    return await sendSynthesisPicker(sock, msg, userId, argRarity, page, selectedIds, prefix);
  }

  const selectedIds = parseSynthesisSelection(args[2]);
  const result = await performSynthesis(userId, groupId, argRarity, selectedIds);
  if (!result.success) {
    return await reply(sock, msg, result.message);
  }

  const { newPokemon, inputRarity, outcomeRarity, isUpgrade, isSuperUpgrade } = result;

  // Gerar Card em Canvas
  try {
    const cardPath = await generateSynthesisCard({
      trainerName: trainer.name || userId.split('@')[0],
      pokemon: newPokemon,
      inputRarity,
      outcomeRarity,
      isUpgrade,
      isSuperUpgrade
    });

    const userTag = `@${userId.split('@')[0]}`;
    const pokeName = formatPokemonName(newPokemon.species_name);
    const rEmoji = RARITY_EMOJI[outcomeRarity] || '⚪';

    let caption = `🧬 *_\`SISTEMA DE SÍNTESE POKÉMON\`_* 🧬\n\n`;
    caption += `🎉 Parabéns ${userTag}! Sua fusão de Pokémon excedentes foi um sucesso absoluto!\n\n`;
    caption += `✨ *Resultado:* *${pokeName}* (Nv. ${newPokemon.level}) ${newPokemon.is_shiny ? '✨' : ''}\n`;
    caption += `🏅 *Raridade:* ${rEmoji} *${outcomeRarity.toUpperCase().replace('_', ' ')}*\n`;

    if (isSuperUpgrade) {
      if (outcomeRarity === 'lendario') {
        caption += `\n🌟 *SORTE EXTRAORDINÁRIA!* Você acertou o *1% LENDÁRIO* na Síntese Épica! 🌟`;
      } else {
        caption += `\n🎉 *SÚPER UPGRADE!* Você conseguiu um salto de raridade surpreendente!`;
      }
    } else if (isUpgrade) {
      caption += `\n✨ *UPGRADE DA SORTE!* Você conseguiu uma raridade superior à esperada!`;
    }

    const imageBuffer = readFileSync(cardPath);

    const resultButtons = [
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🧬 OUTRA SÍNTESE', id: `${prefix}sintese` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '📦 MEU STORAGE BOX', id: `${prefix}pkbox` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '⚡ MEU TIME', id: `${prefix}pktime` })
      }
    ];

    return await sendInteractiveMessage(
      sock,
      msg.key.remoteJid,
      null,
      caption,
      '⚡ MMORPG Pokémon • Resultado de Fusão com Imagem',
      resultButtons,
      msg,
      imageBuffer
    );
  } catch (e) {
    console.error('[Síntese] Erro ao gerar card em Canvas:', e);
    const userTag = `@${userId.split('@')[0]}`;
    const pokeName = formatPokemonName(newPokemon.species_name);
    const rEmoji = RARITY_EMOJI[outcomeRarity] || '⚪';
    let text = `🧬 *SÍNTESE POKÉMON CONCLUÍDA!* 🧬\n\n🎉 Parabéns ${userTag}! Você gerou um *${pokeName}* Nv.${newPokemon.level} [${rEmoji} *${outcomeRarity.toUpperCase()}*]!`;
    return await reply(sock, msg, text, [userId]);
  }
}

export {
  handlePokemonCommand, initPokemon, startAutoSpawn, stopAutoSpawn, initAllGroupSpawns,
  setPokemonSocket, getPokemonSocket,
  sendSpawnMessageWithButtons, sendInteractiveCaptureMenu, sendInteractiveHelpMenu, sendInteractiveGymMenu, sendInteractiveMessage,
  reply, sendImage, generateHPBar, generateProgressBar,
  // Exportados apenas para teste direto da integridade da sessão de Ginásio/
  // Liga (ver start/test/npc-battle-session-isolation.test.mjs). O timer de
  // initPokemon usa unref(), então handlePokemonCommand também é testável offline.
  blockIfNpcBattleActive, guardNpcBattleCommand, normalizePokemonCommand, parseBoxArgs, buildBoxArgs, buildBattleActionToken, extractBattleActionToken, resolveBattleActionArgs,
  buildNpcBattleStatusText, sendNpcTeamBattleScreen, cmdAttack, cmdSwitch, cmdCurar, cmdBattle, cmdGym
};

// ═══════════════════════════════════════════════════
// NOVOS COMANDOS V2 - ADICIONADOS AO SWITCH PRINCIPAL
// ═══════════════════════════════════════════════════
// NOTA: Este bloco é adicionado para compatibilidade.
// Os novos comandos são tratados via handlePokemonCommandV2 abaixo.
