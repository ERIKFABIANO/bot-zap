/**
 * Roteamento do domínio Pokémon.
 *
 * Este arquivo não altera comandos, aliases nem respostas. Ele apenas tira do
 * orquestrador principal a decisão de qual comando pertence ao MMORPG.
 */
import { getDB } from '../../funcs/pokemon/core/database.js';
import { startAutoSpawn } from '../../funcs/pokemon/index.js';

const aliases = [
  ['modorankeado','modorankeado'], ['menurank','rank'], ['pkrank','rank'], ['rankpokemon','rank'],
  ['pokemon', 'pokemon'], ['pk', 'pk'], ['pkperfil', 'pokemon'], ['timepk', 'time'], ['pktime', 'time'], ['pkparty', 'party'],
  ['pkcurar', 'curar'], ['pkheal', 'heal'], ['centropokemon', 'centropokemon'], ['pkcentro', 'centropokemon'],
  ['pkbox', 'box'], ['pkcomparar', 'comparar'], ['comparar', 'comparar'], ['pkcompare', 'compare'], ['equipar', 'equipar'], ['colocar', 'equipar'], ['pkequipar', 'equipar'], ['guardar', 'guardar'], ['remover', 'guardar'], ['pkguardar', 'guardar'], ['lider', 'lider'], ['lead', 'lider'], ['pklider', 'lider'], ['pokedex', 'pokedex'], ['dex', 'pokedex'], ['pkdex', 'pokedex'], ['pkinfo', 'pkinfo'],
  ['pkcatch', 'catch'], ['pkcapturar', 'capturar'], ['capturar', 'capturar'], ['catch', 'catch'], ['pkberry', 'berry'], ['berry', 'berry'], ['pkusar', 'usar'], ['pkusaritem', 'usaritem'],
  ['pkbatalhar', 'batalhar'], ['pkbattle', 'battle'], ['batalhar', 'batalhar'], ['desafiar', 'batalhar'], ['pkaceitar', 'aceitar'], ['pkaccept', 'accept'], ['pkatacar', 'atacar'], ['pkattack', 'attack'], ['atacar', 'atacar'], ['attack', 'attack'], ['pkstatusbatalha', 'statusbatalha'], ['statusbatalha', 'statusbatalha'], ['pkhistoricobatalha', 'historicobatalha'], ['historicobatalha', 'historicobatalha'], ['pktrocar', 'trocar'], ['pkswitch', 'switch'], ['trocar', 'trocar'], ['switch', 'switch'], ['usaritem', 'usaritem'], ['item', 'item'], ['pkdoar', 'doar'], ['pkrun', 'run'], ['pkfugir', 'fugir'], ['run', 'run'], ['fugir', 'fugir'],
  ['pkginasio', 'ginasio'], ['ginasio', 'ginasio'], ['pkgym', 'gym'], ['pkbadges', 'badges'], ['pkraid', 'raid'], ['joinraid', 'joinraid'], ['pkjoinraid', 'joinraid'], ['raidataque', 'raidataque'], ['pkraidataque', 'raidataque'],
  ['pknpc', 'pknpc'], ['pknpcepico', 'pknpcepico'], ['pknpclendario', 'pknpclendario'], ['npcpk', 'pknpc'], ['batalhanpc', 'pknpc'], ['npcbattle', 'pknpc'], ['npc', 'pknpc'], ['npcepico', 'pknpcepico'], ['npclendario', 'pknpclendario'],
  ['pkevoluir', 'evoluir'], ['pkevolve', 'evolve'], ['pkdaily', 'daily'], ['pkdiario', 'diario'], ['pkshop', 'shop'], ['pkloja', 'loja'], ['pkcomprar', 'comprar'], ['pkbuy', 'buy'], ['pkinventario', 'inventario'], ['pkinv', 'inv'], ['lootbox', 'lootbox'], ['pklootbox', 'lootbox'], ['pkmercado', 'mercado'], ['pkmarket', 'market'], ['pkvender', 'vender'], ['pksell', 'sell'],
  ['comprarpm', 'comprarpm'], ['buypm', 'buypm'], ['pkcomprarpm', 'comprarpm'], ['pkbuypm', 'buypm'], ['lance', 'lance'], ['bid', 'bid'], ['pklance', 'lance'], ['pkbid', 'bid'], ['pkcancelar', 'cancelar'], ['pkcancel', 'cancel'], ['pkclan', 'clan'], ['pkconquistas', 'conquistas'], ['pkachievements', 'achievements'], ['pkmissoes', 'missoes'], ['pkquests', 'quests'], ['pkranking', 'ranking'], ['pktoptreinadores', 'top'],
  ['rankglobal', 'rankglobal'], ['topglobal', 'topglobal'], ['pkrankglobal', 'rankglobal'], ['pktopglobal', 'topglobal'], ['modopoke', 'modopoke'], ['pokeon', 'pokeon'], ['pokeoff', 'pokeoff'], ['ranked', 'ranked'], ['ranqueado', 'ranqueado'], ['pkranked', 'ranked'], ['titulo', 'titulo'], ['titulos', 'titulos'], ['title', 'titulo'], ['pktitulo', 'titulo'], ['bioma', 'bioma'], ['biome', 'bioma'], ['pkbioma', 'bioma'],
  ['pokedono', 'pokedono'], ['pkdono', 'pokedono'], ['spawnpoke', 'spawnpoke'], ['spawnpokegp', 'spawnpokegp'], ['spawngp', 'spawngp'], ['spawngrupo', 'spawngrupo'], ['menucampeonato', 'menucampeonato'], ['campeonato', 'menucampeonato'], ['pkcampeonato', 'menucampeonato'], ['pkgrupos', 'pkgrupos'], ['gruposon', 'gruposon'], ['listagrupos', 'listagrupos'], ['transmissao', 'transmissao'], ['pktransmissao', 'transmissao'], ['testemsg', 'testemsg'], ['broadcast', 'broadcast'], ['bcpoke', 'bcpoke'], ['avisopoke', 'avisopoke'],
  ['favoritar', 'favoritar'], ['pkfavoritar', 'pkfavoritar'], ['fav', 'fav'], ['desfavoritar', 'desfavoritar'], ['pkdesfavoritar', 'pkdesfavoritar'], ['unfav', 'unfav'],
  ['setraidcooldown', 'setraidcooldown'], ['setraidcootdown', 'setraidcootdown'], ['raidcooldown', 'raidcooldown'], ['cooldownraid', 'cooldownraid'], ['setraidcd', 'setraidcd'], ['raidcd', 'raidcd'], ['curajoy', 'curajoy'], ['pkcurajoy', 'curajoy'], ['setcurajoy', 'curajoy'], ['curacd', 'curajoy'], ['setcuracd', 'curajoy'], ['sethealcooldown', 'curajoy'], ['healcooldown', 'curajoy'], ['curacooldown', 'curajoy'], ['setcuracooldown', 'curajoy'], ['joycooldown', 'curajoy'], ['setjoycooldown', 'curajoy'],
  ['pkvencedor1', 'pkvencedor1'], ['pkvencedor2', 'pkvencedor2'], ['pkvencedor3', 'pkvencedor3'], ['vencedor1', 'vencedor1'], ['vencedor2', 'vencedor2'], ['vencedor3', 'vencedor3'], ['setvencedor', 'setvencedor'], ['setvencedores', 'setvencedores'], ['pktutorial', 'pktutorial'], ['tutorialpoke', 'pktutorial'], ['poketutorial', 'pktutorial'], ['menupk', 'menupoke'], ['menupokemon', 'menupoke'], ['pokemonmenu', 'menupoke'],
  ['pkfazenda', 'pkfazenda'], ['fazenda', 'pkfazenda'], ['farm', 'pkfazenda'], ['pkfarm', 'pkfazenda'], ['pokepet', 'pokepet'], ['pkpet', 'pokepet'], ['pet', 'pokepet'], ['sintese', 'sintese'], ['sintesepokemon', 'sintese'], ['pksintese', 'sintese'], ['fusao', 'sintese'], ['fuse', 'sintese'], ['adicionarfundo', 'adicionarfundo'], ['addfundo', 'adicionarfundo'], ['adicionafundo', 'adicionarfundo'], ['pkadicionarfundo', 'adicionarfundo'], ['adicionarborda', 'adicionarborda'], ['addborda', 'adicionarborda'], ['adicionaborda', 'adicionarborda'], ['pkadicionarborda', 'adicionarborda'], ['tempospawn', 'tempospawn'], ['settempospawn', 'tempospawn'], ['spawntempo', 'tempospawn'], ['setspawntempo', 'tempospawn']
];

export const POKEMON_COMMAND_ALIASES = new Map(aliases);
const POKEMON_EXCLUSIVE_COMMANDS = new Set([
  'modorankeado','menurank','pkrank','rankpokemon',
  'pokemon', 'pk', 'pkperfil', 'perfilpk', 'pktime', 'timepk', 'pkparty', 'pkcurar', 'pkheal', 'centropokemon', 'pkcentro', 'pkbox', 'pkcomparar', 'pkcompare', 'pkequipar',
  'pkcolocar', 'pkguardar', 'pkremover', 'pklider', 'pklead', 'pokedex', 'dex', 'pkdex', 'pkinfo', 'pkcatch', 'pkcapturar', 'pkberry', 'pkusar', 'pkusaritem',
  'pkbatalhar', 'pkbattle', 'pkaceitar', 'pkaccept', 'pkatacar', 'pkattack', 'atacar', 'attack', 'pkstatusbatalha', 'statusbatalha', 'pkhistoricobatalha', 'historicobatalha', 'pktrocar', 'pkswitch', 'trocar', 'switch', 'pkusaritem', 'usaritem', 'item', 'pkdoar', 'pkrun', 'pkfugir', 'run', 'fugir', 'pkginasio', 'pkgym',
  'pkbadges', 'pkraid', 'pkjoinraid', 'pkraidataque', 'pkevoluir', 'pkevolve', 'pkdaily', 'pkdiario', 'pkshop', 'pkloja', 'pkcomprar', 'pkbuy', 'pkinventario',
  'pkinv', 'lootbox', 'pklootbox', 'pkmercado', 'pkmarket', 'pkvender', 'pksell', 'comprarpm', 'buypm', 'pkcomprarpm', 'pkbuypm', 'lance', 'bid', 'pklance',
  'pkbid', 'pkcancelar', 'pkcancel', 'pkclan', 'pkconquistas', 'pkachievements', 'pkmissoes', 'pkquests', 'pkranking', 'pktoptreinadores', 'pkrankglobal',
  'pktopglobal', 'modopoke', 'pokeon', 'pokeoff', 'pkranked', 'pktitulo', 'titulos', 'pkbioma', 'pokedono', 'pkdono', 'spawnpoke', 'spawnpokegp', 'spawngp', 'spawngrupo',
  'menucampeonato', 'campeonato', 'pkcampeonato', 'pkgrupos', 'gruposon', 'listagrupos', 'transmissao', 'pktransmissao', 'testemsg', 'broadcast', 'bcpoke', 'avisopoke', 'menupoke', 'pkmenu', 'pokemenu',
  'setraidcooldown', 'setraidcootdown', 'raidcooldown', 'cooldownraid', 'setraidcd', 'raidcd', 'curajoy', 'pkcurajoy', 'setcurajoy', 'curacd', 'setcuracd', 'sethealcooldown', 'healcooldown', 'curacooldown', 'setcuracooldown', 'joycooldown', 'setjoycooldown',
  'pkvencedor1', 'pkvencedor2', 'pkvencedor3', 'vencedor1', 'vencedor2', 'vencedor3', 'setvencedor', 'setvencedores', 'pktutorial', 'tutorialpoke', 'poketutorial', 'menupk', 'menupokemon', 'pokemonmenu',
  'pkfazenda', 'fazenda', 'farm', 'pkfarm', 'pokepet', 'pkpet', 'pet', 'pknpc', 'pknpcepico', 'pknpclendario', 'npcpk', 'batalhanpc', 'npcbattle', 'npc', 'npcepico', 'npclendario',
  'sintese', 'sintesepokemon', 'pksintese', 'fusao', 'fuse', 'adicionarfundo', 'addfundo', 'adicionafundo', 'pkadicionarfundo', 'adicionarborda', 'addborda', 'adicionaborda', 'pkadicionarborda',
  'tempospawn', 'settempospawn', 'spawntempo', 'setspawntempo'
]);
const POKEMON_MENU_COMMANDS = new Set(['menupoke', 'menupokemon', 'menupk', 'pkmenu', 'pokemenu', 'pokemonmenu', 'pkhelp', 'pkajuda']);
const autoSpawnGroups = new Set();
const enabledCache = new Map();

export function isGroupPokemonEnabled(groupId) {
  if (!groupId) return false;
  const now = Date.now();
  const cached = enabledCache.get(groupId);
  if (cached && now - cached.timestamp < 15000) return cached.enabled;
  try {
    const settings = getDB().prepare('SELECT pokemon_enabled FROM group_settings WHERE group_id = ?').get(groupId);
    const enabled = Boolean(settings && settings.pokemon_enabled);
    enabledCache.set(groupId, { timestamp: now, enabled });
    return enabled;
  } catch {
    return false;
  }
}

export function resolvePokemonCommand(command, groupId = null) {
  if (!command) return null;
  const cmdLower = String(command).toLowerCase();
  if (POKEMON_MENU_COMMANDS.has(cmdLower)) return null;
  if (cmdLower.startsWith('pk') || cmdLower.startsWith('poke') || POKEMON_EXCLUSIVE_COMMANDS.has(cmdLower)) {
    return POKEMON_COMMAND_ALIASES.get(cmdLower) || cmdLower;
  }
  if (!POKEMON_COMMAND_ALIASES.has(cmdLower)) return null;
  if (groupId?.endsWith('@g.us') && !isGroupPokemonEnabled(groupId)) return null;
  return POKEMON_COMMAND_ALIASES.get(cmdLower);
}

export function ensurePokemonAutoSpawn(sock, groupId) {
  if (!groupId?.endsWith('@g.us') || autoSpawnGroups.has(groupId)) return;
  autoSpawnGroups.add(groupId);
  startAutoSpawn(sock, groupId, 15);
}
