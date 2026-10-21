# Roteamento Pokémon antes do switch principal

Fonte literal da resolução; aliases genéricos podem mudar de significado conforme ModoPoke. O handler ainda remove pk e aceita argumentos em !pk / !pokemon. Portanto não são todos aliases incondicionais.

````javascript
const POKEMON_COMMAND_ALIASES = new Map([
  ['pokemon', 'pokemon'], ['pk', 'pk'], ['pkperfil', 'pokemon'],
  ['timepk', 'time'], ['pktime', 'time'], ['pkparty', 'party'],
  ['pkcurar', 'curar'], ['pkheal', 'heal'], ['centropokemon', 'centropokemon'], ['pkcentro', 'centropokemon'],
  ['pkbox', 'box'], ['equipar', 'equipar'], ['colocar', 'equipar'], ['pkequipar', 'equipar'], ['guardar', 'guardar'], ['remover', 'guardar'], ['pkguardar', 'guardar'], ['lider', 'lider'], ['lead', 'lider'], ['pklider', 'lider'], ['pokedex', 'pokedex'], ['dex', 'pokedex'], ['pkdex', 'pokedex'], ['pkinfo', 'pkinfo'],
  ['pkcatch', 'catch'], ['pkcapturar', 'capturar'], ['capturar', 'capturar'], ['catch', 'catch'],
  ['pkberry', 'berry'], ['berry', 'berry'], ['pkusar', 'usar'], ['pkusaritem', 'usaritem'],
  ['pkbatalhar', 'batalhar'], ['pkbattle', 'battle'], ['batalhar', 'batalhar'], ['desafiar', 'batalhar'], ['pkaceitar', 'aceitar'], ['pkaccept', 'accept'],
  ['pkatacar', 'atacar'], ['pkattack', 'attack'],
  ['pktrocar', 'trocar'], ['pkswitch', 'switch'],
  ['pkdoar', 'doar'],
  ['pkrun', 'run'], ['pkfugir', 'fugir'],
  ['pkginasio', 'ginasio'], ['ginasio', 'ginasio'], ['pkgym', 'gym'], ['pkbadges', 'badges'],
  ['pkraid', 'raid'], ['joinraid', 'joinraid'], ['pkjoinraid', 'joinraid'], ['raidataque', 'raidataque'], ['pkraidataque', 'raidataque'],
  ['pknpc', 'pknpc'], ['pknpcepico', 'pknpcepico'], ['pknpclendario', 'pknpclendario'], ['npcpk', 'pknpc'], ['batalhanpc', 'pknpc'], ['npcbattle', 'pknpc'], ['npc', 'pknpc'], ['npcepico', 'pknpcepico'], ['npclendario', 'pknpclendario'],
  ['pkevoluir', 'evoluir'], ['pkevolve', 'evolve'],
  ['pkdaily', 'daily'], ['pkdiario', 'diario'], ['pkshop', 'shop'], ['pkloja', 'loja'], ['pkcomprar', 'comprar'], ['pkbuy', 'buy'],
  ['pkinventario', 'inventario'], ['pkinv', 'inv'], ['lootbox', 'lootbox'], ['pklootbox', 'lootbox'],
  ['pkmercado', 'mercado'], ['pkmarket', 'market'], ['pkvender', 'vender'], ['pksell', 'sell'],
  ['comprarpm', 'comprarpm'], ['buypm', 'buypm'], ['pkcomprarpm', 'comprarpm'], ['pkbuypm', 'buypm'],
  ['lance', 'lance'], ['bid', 'bid'], ['pklance', 'lance'], ['pkbid', 'bid'], ['pkcancelar', 'cancelar'], ['pkcancel', 'cancel'],
  ['pkclan', 'clan'], ['pkconquistas', 'conquistas'], ['pkachievements', 'achievements'],
  ['pkmissoes', 'missoes'], ['pkquests', 'quests'], ['pkranking', 'ranking'], ['pktoptreinadores', 'top'],
  ['rankglobal', 'rankglobal'], ['topglobal', 'topglobal'], ['pkrankglobal', 'rankglobal'], ['pktopglobal', 'topglobal'],
  ['modopoke', 'modopoke'], ['pokeon', 'pokeon'], ['pokeoff', 'pokeoff'],
  ['ranked', 'ranked'], ['ranqueado', 'ranqueado'], ['pkranked', 'ranked'],
  ['titulo', 'titulo'], ['titulos', 'titulos'], ['title', 'titulo'], ['pktitulo', 'titulo'],
  ['bioma', 'bioma'], ['biome', 'bioma'], ['pkbioma', 'bioma'],
  ['pokedono', 'pokedono'], ['pkdono', 'pokedono'], ['spawnpoke', 'spawnpoke'], ['spawnpokegp', 'spawnpokegp'], ['spawngp', 'spawngp'], ['spawngrupo', 'spawngrupo'],
  ['menucampeonato', 'menucampeonato'], ['campeonato', 'menucampeonato'], ['pkcampeonato', 'menucampeonato'],
  ['pkgrupos', 'pkgrupos'], ['gruposon', 'gruposon'], ['listagrupos', 'listagrupos'], ['transmissao', 'transmissao'], ['broadcast', 'broadcast'], ['bcpoke', 'bcpoke'], ['avisopoke', 'avisopoke'],
  ['setraidcooldown', 'setraidcooldown'], ['setraidcootdown', 'setraidcootdown'], ['raidcooldown', 'raidcooldown'], ['cooldownraid', 'cooldownraid'], ['setraidcd', 'setraidcd'], ['raidcd', 'raidcd'],
  ['curajoy', 'curajoy'], ['pkcurajoy', 'curajoy'], ['setcurajoy', 'curajoy'], ['curacd', 'curajoy'], ['setcuracd', 'curajoy'], ['sethealcooldown', 'curajoy'], ['healcooldown', 'curajoy'], ['curacooldown', 'curajoy'], ['setcuracooldown', 'curajoy'], ['joycooldown', 'curajoy'], ['setjoycooldown', 'curajoy'],
  ['pkvencedor1', 'pkvencedor1'], ['pkvencedor2', 'pkvencedor2'], ['pkvencedor3', 'pkvencedor3'], ['vencedor1', 'vencedor1'], ['vencedor2', 'vencedor2'], ['vencedor3', 'vencedor3'], ['setvencedor', 'setvencedor'], ['setvencedores', 'setvencedores'],
  ['pktutorial', 'pktutorial'], ['tutorialpoke', 'pktutorial'], ['poketutorial', 'pktutorial'],
  ['menupk', 'menupoke'], ['menupokemon', 'menupoke'], ['pokemonmenu', 'menupoke'],
  ['pkfazenda', 'pkfazenda'], ['fazenda', 'pkfazenda'], ['farm', 'pkfazenda'], ['pkfarm', 'pkfazenda'],
  ['pokepet', 'pokepet'], ['pkpet', 'pokepet'], ['pet', 'pokepet'],
  ['sintese', 'sintese'], ['sintesepokemon', 'sintese'], ['pksintese', 'sintese'], ['fusao', 'sintese'], ['fuse', 'sintese'],
  ['adicionarfundo', 'adicionarfundo'], ['addfundo', 'adicionarfundo'], ['adicionafundo', 'adicionarfundo'], ['pkadicionarfundo', 'adicionarfundo'],
  ['adicionarborda', 'adicionarborda'], ['addborda', 'adicionarborda'], ['adicionaborda', 'adicionarborda'], ['pkadicionarborda', 'adicionarborda'],
  ['tempospawn', 'tempospawn'], ['settempospawn', 'tempospawn'], ['spawntempo', 'tempospawn'], ['setspawntempo', 'tempospawn']
]);

const POKEMON_EXCLUSIVE_COMMANDS = new Set([
  'pokemon', 'pk', 'pkperfil', 'perfilpk', 'pktime', 'timepk', 'pkparty',
  'pkcurar', 'pkheal', 'centropokemon', 'pkcentro', 'pkbox', 'pkequipar',
  'pkcolocar', 'pkguardar', 'pkremover', 'pklider', 'pklead', 'pokedex', 'dex',
  'pkdex', 'pkinfo', 'pkcatch', 'pkcapturar', 'pkberry', 'pkusar', 'pkusaritem',
  'pkbatalhar', 'pkbattle', 'pkaceitar', 'pkaccept', 'pkatacar', 'pkattack',
  'pktrocar', 'pkswitch', 'pkdoar', 'pkrun', 'pkfugir', 'pkginasio', 'pkgym',
  'pkbadges', 'pkraid', 'pkjoinraid', 'pkraidataque', 'pkevoluir', 'pkevolve',
  'pkdaily', 'pkdiario', 'pkshop', 'pkloja', 'pkcomprar', 'pkbuy', 'pkinventario',
  'pkinv', 'lootbox', 'pklootbox', 'pkmercado', 'pkmarket', 'pkvender', 'pksell',
  'comprarpm', 'buypm', 'pkcomprarpm', 'pkbuypm', 'lance', 'bid', 'pklance',
  'pkbid', 'pkcancelar', 'pkcancel', 'pkclan', 'pkconquistas', 'pkachievements',
  'pkmissoes', 'pkquests', 'pkranking', 'pktoptreinadores', 'pkrankglobal',
  'pktopglobal', 'modopoke', 'pokeon', 'pokeoff', 'pkranked', 'pktitulo',
  'titulos', 'pkbioma', 'pokedono', 'pkdono', 'spawnpoke', 'spawnpokegp', 'spawngp', 'spawngrupo',
  'menucampeonato', 'campeonato', 'pkcampeonato',
  'pkgrupos', 'gruposon', 'listagrupos', 'transmissao', 'broadcast', 'bcpoke', 'avisopoke', 'menupoke', 'pkmenu', 'pokemenu',
  'setraidcooldown', 'setraidcootdown', 'raidcooldown', 'cooldownraid', 'setraidcd', 'raidcd',
  'curajoy', 'pkcurajoy', 'setcurajoy', 'curacd', 'setcuracd', 'sethealcooldown', 'healcooldown', 'curacooldown', 'setcuracooldown', 'joycooldown', 'setjoycooldown',
  'pkvencedor1', 'pkvencedor2', 'pkvencedor3', 'vencedor1', 'vencedor2', 'vencedor3', 'setvencedor', 'setvencedores',
  'pktutorial', 'tutorialpoke', 'poketutorial', 'menupk', 'menupokemon', 'pokemonmenu',
  'pkfazenda', 'fazenda', 'farm', 'pkfarm', 'pokepet', 'pkpet', 'pet',
  'pknpc', 'pknpcepico', 'pknpclendario', 'npcpk', 'batalhanpc', 'npcbattle', 'npc', 'npcepico', 'npclendario',
  'sintese', 'sintesepokemon', 'pksintese', 'fusao', 'fuse',
  'adicionarfundo', 'addfundo', 'adicionafundo', 'pkadicionarfundo',
  'adicionarborda', 'addborda', 'adicionaborda', 'pkadicionarborda',
  'tempospawn', 'settempospawn', 'spawntempo', 'setspawntempo'
]);

const POKEMON_AUTOSPAWN_GROUPS = new Set();
const pokemonEnabledCacheMap = new Map();

function isGroupPokemonEnabled(groupId) {
  if (!groupId) return false;
  const now = Date.now();
  const cached = pokemonEnabledCacheMap.get(groupId);
  if (cached && (now - cached.timestamp < 15000)) {
    return cached.enabled;
  }
  try {
    const settings = getDB().prepare('SELECT pokemon_enabled FROM group_settings WHERE group_id = ?').get(groupId);
    const enabled = Boolean(settings && settings.pokemon_enabled);
    pokemonEnabledCacheMap.set(groupId, { timestamp: now, enabled });
    return enabled;
  } catch (e) {
    return false;
  }
}

function resolvePokemonCommand(command, groupId = null) {
  if (!command) return null;
  const cmdLower = String(command).toLowerCase();

  // Menus do Pokémon devem ser enviados via sendMenuWithMedia no switch principal do index.js
  const POKEMON_MENU_COMMANDS = new Set([
    'menupoke', 'menupokemon', 'menupk', 'pkmenu', 'pokemenu', 'pokemonmenu', 'pkhelp', 'pkajuda'
  ]);
  if (POKEMON_MENU_COMMANDS.has(cmdLower)) {
    return null;
  }

  // Comandos que começam com "pk" ou "poke" ou são exclusivos do Pokémon sempre resolvem para Pokémon
  if (cmdLower.startsWith('pk') || cmdLower.startsWith('poke') || POKEMON_EXCLUSIVE_COMMANDS.has(cmdLower)) {
    return POKEMON_COMMAND_ALIASES.get(cmdLower) || cmdLower;
  }

  // Comandos genéricos (como daily, shop, inv, clan, etc.) que podem ter conflito com RPG:
  // Só intercepta se o ModoPoke estiver ativado no grupo
  if (POKEMON_COMMAND_ALIASES.has(cmdLower)) {
    if (groupId && groupId.endsWith('@g.us')) {
      if (!isGroupPokemonEnabled(groupId)) {
        return null; // ModoPoke desativado no grupo: não intercepta! Deixa passar para o RPG
      }
    }
    return POKEMON_COMMAND_ALIASES.get(cmdLower);
  }

  return null;
}


````

````javascript
  }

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

  try {
````

## Caminhos documentados

- [!pokemon / !pk / !pkperfil / !perfilpk / !pkpokemon / !pkpk / !pkpkperfil / !pkperfilpk / !pk pokemon / !pokemon pokemon / !pk pkpokemon / !pokemon pkpokemon / !pk pk / !pokemon pk / !pk pkpk / !pokemon pkpk / !pk perfil / !pokemon perfil / !pk pkperfil / !pokemon pkperfil / !pk pkpkperfil / !pokemon pkpkperfil / !pk perfilpk / !pokemon perfilpk / !pk pkperfilpk / !pokemon pkperfilpk](comandos/C0618.md)
- [!pkeditar / !pkpkeditar / !pkedit / !pk pkeditar / !pokemon pkeditar / !pk pkpkeditar / !pokemon pkpkeditar / !pk editar / !pokemon editar / !pk edit / !pokemon edit / !pk pkedit / !pokemon pkedit](comandos/C0619.md)
- [!pkcurtir / !pkpkcurtir / !pklike / !pkcurtida / !pk curtir / !pokemon curtir / !pk pkcurtir / !pokemon pkcurtir / !pk pkpkcurtir / !pokemon pkpkcurtir / !pk like / !pokemon like / !pk pklike / !pokemon pklike / !pk curtida / !pokemon curtida / !pk pkcurtida / !pokemon pkcurtida](comandos/C0620.md)
- [!timepk / !pktime / !pkparty / !pk time / !pokemon time / !pk pktime / !pokemon pktime / !pk party / !pokemon party / !pk pkparty / !pokemon pkparty](comandos/C0621.md)
- [!pkcurar / !pkheal / !centropokemon / !pkcentro / !pkcentropokemon / !pk curar / !pokemon curar / !pk pkcurar / !pokemon pkcurar / !pk heal / !pokemon heal / !pk pkheal / !pokemon pkheal / !pk centro / !pokemon centro / !pk pkcentro / !pokemon pkcentro / !pk centropokemon / !pokemon centropokemon / !pk pkcentropokemon / !pokemon pkcentropokemon](comandos/C0622.md)
- [!pkbox / !pk box / !pokemon box / !pk pkbox / !pokemon pkbox](comandos/C0623.md)
- [!equipar / !colocar / !pkequipar / !pkcolocar / !pkaddtime / !pkpkequipar / !pkpkcolocar / !pk equipar / !pokemon equipar / !pk pkequipar / !pokemon pkequipar / !pk colocar / !pokemon colocar / !pk pkcolocar / !pokemon pkcolocar / !pk addtime / !pokemon addtime / !pk pkaddtime / !pokemon pkaddtime / !pk pkpkequipar / !pokemon pkpkequipar / !pk pkpkcolocar / !pokemon pkpkcolocar](comandos/C0624.md)
- [!pkfundo / !pkfundos / !pkpkfundo / !pkpkfundos / !pk fundo / !pokemon fundo / !pk pkfundo / !pokemon pkfundo / !pk fundos / !pokemon fundos / !pk pkfundos / !pokemon pkfundos / !pk pkpkfundo / !pokemon pkpkfundo / !pk pkpkfundos / !pokemon pkpkfundos](comandos/C0625.md)
- [!pkborda / !pkbordas / !pkpkborda / !pkpkbordas / !pk borda / !pokemon borda / !pk pkborda / !pokemon pkborda / !pk bordas / !pokemon bordas / !pk pkbordas / !pokemon pkbordas / !pk pkpkborda / !pokemon pkpkborda / !pk pkpkbordas / !pokemon pkpkbordas](comandos/C0626.md)
- [!pkdesequipar / !pkpkdesequipar / !pk desequipar / !pokemon desequipar / !pk pkdesequipar / !pokemon pkdesequipar / !pk pkpkdesequipar / !pokemon pkpkdesequipar](comandos/C0627.md)
- [!guardar / !remover / !pkguardar / !pkremover / !pkremtime / !pkpkguardar / !pkpkremover / !pk guardar / !pokemon guardar / !pk pkguardar / !pokemon pkguardar / !pk remover / !pokemon remover / !pk pkremover / !pokemon pkremover / !pk remtime / !pokemon remtime / !pk pkremtime / !pokemon pkremtime / !pk pkpkguardar / !pokemon pkpkguardar / !pk pkpkremover / !pokemon pkpkremover](comandos/C0628.md)
- [!lider / !lead / !pklider / !pklead / !pkpklider / !pkpklead / !pk lider / !pokemon lider / !pk pklider / !pokemon pklider / !pk lead / !pokemon lead / !pk pklead / !pokemon pklead / !pk pkpklider / !pokemon pkpklider / !pk pkpklead / !pokemon pkpklead](comandos/C0629.md)
- [!pokedex / !dex / !pkdex / !pkpokedex / !pk pokedex / !pokemon pokedex / !pk pkpokedex / !pokemon pkpokedex / !pk dex / !pokemon dex / !pk pkdex / !pokemon pkdex](comandos/C0630.md)
- [!pkinfo / !pkpkinfo / !pk pkinfo / !pokemon pkinfo / !pk pkpkinfo / !pokemon pkpkinfo / !pk info / !pokemon info](comandos/C0631.md)
- [!pkcatch / !pkcapturar / !capturar / !catch / !pk catch / !pokemon catch / !pk pkcatch / !pokemon pkcatch / !pk capturar / !pokemon capturar / !pk pkcapturar / !pokemon pkcapturar](comandos/C0632.md)
- [!pkusaritem / !pkitem / !pk usaritem / !pokemon usaritem / !pk pkusaritem / !pokemon pkusaritem / !pk item / !pokemon item / !pk pkitem / !pokemon pkitem](comandos/C0633.md)
- [!pkusar / !pk usar / !pokemon usar / !pk pkusar / !pokemon pkusar](comandos/C0634.md)
- [!pkberry / !berry / !pkberries / !pkfruta / !pkfrutas / !pk berry / !pokemon berry / !pk pkberry / !pokemon pkberry / !pk berries / !pokemon berries / !pk pkberries / !pokemon pkberries / !pk fruta / !pokemon fruta / !pk pkfruta / !pokemon pkfruta / !pk frutas / !pokemon frutas / !pk pkfrutas / !pokemon pkfrutas](comandos/C0635.md)
- [!pkfazenda / !fazenda / !farm / !pkfarm / !pkpkfazenda / !pkpkfarm / !pk pkfazenda / !pokemon pkfazenda / !pk pkpkfazenda / !pokemon pkpkfazenda / !pk fazenda / !pokemon fazenda / !pk farm / !pokemon farm / !pk pkfarm / !pokemon pkfarm / !pk pkpkfarm / !pokemon pkpkfarm](comandos/C0636.md)
- [!pokepet / !pkpet / !pet / !pkpokepet / !pkpkpet / !pk pokepet / !pokemon pokepet / !pk pkpokepet / !pokemon pkpokepet / !pk pkpet / !pokemon pkpet / !pk pkpkpet / !pokemon pkpkpet / !pk pet / !pokemon pet](comandos/C0637.md)
- [!sintese / !sintesepokemon / !pksintese / !fusao / !fuse / !pksintesepokemon / !pkpksintese / !pkfusao / !pkfuse / !pk sintese / !pokemon sintese / !pk pksintese / !pokemon pksintese / !pk sintesepokemon / !pokemon sintesepokemon / !pk pksintesepokemon / !pokemon pksintesepokemon / !pk pkpksintese / !pokemon pkpksintese / !pk fusao / !pokemon fusao / !pk pkfusao / !pokemon pkfusao / !pk fuse / !pokemon fuse / !pk pkfuse / !pokemon pkfuse](comandos/C0638.md)
- [!pkbatalhar / !pkbattle / !batalhar / !desafiar / !pkdesafiar / !pkpvp / !pk batalhar / !pokemon batalhar / !pk pkbatalhar / !pokemon pkbatalhar / !pk battle / !pokemon battle / !pk pkbattle / !pokemon pkbattle / !pk desafiar / !pokemon desafiar / !pk pkdesafiar / !pokemon pkdesafiar / !pk pvp / !pokemon pvp / !pk pkpvp / !pokemon pkpvp](comandos/C0639.md)
- [!pkaceitar / !pkaccept / !pk aceitar / !pokemon aceitar / !pk pkaceitar / !pokemon pkaceitar / !pk accept / !pokemon accept / !pk pkaccept / !pokemon pkaccept](comandos/C0640.md)
- [!pkatacar / !pkattack / !pk atacar / !pokemon atacar / !pk pkatacar / !pokemon pkatacar / !pk attack / !pokemon attack / !pk pkattack / !pokemon pkattack](comandos/C0641.md)
- [!pktrocar / !pkswitch / !pktrade / !pkpktrocar / !pkpkswitch / !pk trocar / !pokemon trocar / !pk pktrocar / !pokemon pktrocar / !pk trade / !pokemon trade / !pk pktrade / !pokemon pktrade / !pk pkpktrocar / !pokemon pkpktrocar / !pk switch / !pokemon switch / !pk pkswitch / !pokemon pkswitch / !pk pkpkswitch / !pokemon pkpkswitch](comandos/C0642.md)
- [!pkdoar / !pkpkdoar / !pkdoarcoins / !pk doar / !pokemon doar / !pk pkdoar / !pokemon pkdoar / !pk pkpkdoar / !pokemon pkpkdoar / !pk doarcoins / !pokemon doarcoins / !pk pkdoarcoins / !pokemon pkdoarcoins](comandos/C0643.md)
- [!pkrun / !pkfugir / !pk run / !pokemon run / !pk pkrun / !pokemon pkrun / !pk fugir / !pokemon fugir / !pk pkfugir / !pokemon pkfugir](comandos/C0644.md)
- [!pkginasio / !ginasio / !pkgym / !pk ginasio / !pokemon ginasio / !pk pkginasio / !pokemon pkginasio / !pk gym / !pokemon gym / !pk pkgym / !pokemon pkgym](comandos/C0645.md)
- [!pkbadges / !pk badges / !pokemon badges / !pk pkbadges / !pokemon pkbadges](comandos/C0646.md)
- [!pkraid / !pkpkraid / !pk raid / !pokemon raid / !pk pkraid / !pokemon pkraid / !pk pkpkraid / !pokemon pkpkraid](comandos/C0647.md)
- [!joinraid / !pkjoinraid / !pkpkjoinraid / !pk joinraid / !pokemon joinraid / !pk pkjoinraid / !pokemon pkjoinraid / !pk pkpkjoinraid / !pokemon pkpkjoinraid](comandos/C0648.md)
- [!raidataque / !pkraidataque / !pkpkraidataque / !pk raidataque / !pokemon raidataque / !pk pkraidataque / !pokemon pkraidataque / !pk pkpkraidataque / !pokemon pkpkraidataque](comandos/C0649.md)
- [!pknpc / !npcpk / !batalhanpc / !npcbattle / !npc / !pkpknpc / !pknpcpk / !pkpknpcepico / !pkpknpclendario / !pkbatalhanpc / !pknpcbattle / !pk npc / !pokemon npc / !pk pknpc / !pokemon pknpc / !pk pkpknpc / !pokemon pkpknpc / !pk npcpk / !pokemon npcpk / !pk pknpcpk / !pokemon pknpcpk / !pk pkpknpcepico / !pokemon pkpknpcepico / !pk pkpknpclendario / !pokemon pkpknpclendario / !pk batalhanpc / !pokemon batalhanpc / !pk pkbatalhanpc / !pokemon pkbatalhanpc / !pk npcbattle / !pokemon npcbattle / !pk pknpcbattle / !pokemon pknpcbattle](comandos/C0650.md)
- [!pkevoluir / !pkevolve / !pkpkevoluir / !pkpkevolve / !pk evoluir / !pokemon evoluir / !pk pkevoluir / !pokemon pkevoluir / !pk evolve / !pokemon evolve / !pk pkevolve / !pokemon pkevolve / !pk pkpkevoluir / !pokemon pkpkevoluir / !pk pkpkevolve / !pokemon pkpkevolve](comandos/C0651.md)
- [!pkdaily / !pkdiario / !pk daily / !pokemon daily / !pk pkdaily / !pokemon pkdaily / !pk diario / !pokemon diario / !pk pkdiario / !pokemon pkdiario](comandos/C0652.md)
- [!pkshop / !pkloja / !pk shop / !pokemon shop / !pk pkshop / !pokemon pkshop / !pk loja / !pokemon loja / !pk pkloja / !pokemon pkloja](comandos/C0653.md)
- [!pkcomprar / !pkbuy / !pkpkcomprar / !pkpkbuy / !pk comprar / !pokemon comprar / !pk pkcomprar / !pokemon pkcomprar / !pk buy / !pokemon buy / !pk pkbuy / !pokemon pkbuy / !pk pkpkcomprar / !pokemon pkpkcomprar / !pk pkpkbuy / !pokemon pkpkbuy](comandos/C0654.md)
- [!pkinventario / !pkinv / !pk inventario / !pokemon inventario / !pk pkinventario / !pokemon pkinventario / !pk inv / !pokemon inv / !pk pkinv / !pokemon pkinv](comandos/C0655.md)
- [!lootbox / !pklootbox / !pk lootbox / !pokemon lootbox / !pk pklootbox / !pokemon pklootbox](comandos/C0656.md)
- [!pkmercado / !pkmarket / !pk mercado / !pokemon mercado / !pk pkmercado / !pokemon pkmercado / !pk market / !pokemon market / !pk pkmarket / !pokemon pkmarket](comandos/C0657.md)
- [!pkvender / !pksell / !pkpkvender / !pkpksell / !pk vender / !pokemon vender / !pk pkvender / !pokemon pkvender / !pk sell / !pokemon sell / !pk pksell / !pokemon pksell / !pk pkpkvender / !pokemon pkpkvender / !pk pkpksell / !pokemon pkpksell](comandos/C0658.md)
- [!comprarpm / !buypm / !pkcomprarpm / !pkbuypm / !pkpkcomprarpm / !pkpkbuypm / !pk comprarpm / !pokemon comprarpm / !pk pkcomprarpm / !pokemon pkcomprarpm / !pk buypm / !pokemon buypm / !pk pkbuypm / !pokemon pkbuypm / !pk pkpkcomprarpm / !pokemon pkpkcomprarpm / !pk pkpkbuypm / !pokemon pkpkbuypm](comandos/C0659.md)
- [!lance / !bid / !pklance / !pkbid / !pkpklance / !pkpkbid / !pk lance / !pokemon lance / !pk pklance / !pokemon pklance / !pk bid / !pokemon bid / !pk pkbid / !pokemon pkbid / !pk pkpklance / !pokemon pkpklance / !pk pkpkbid / !pokemon pkpkbid](comandos/C0660.md)
- [!pkcancelar / !pkcancel / !pkpkcancelar / !pkpkcancel / !pk cancelar / !pokemon cancelar / !pk pkcancelar / !pokemon pkcancelar / !pk cancel / !pokemon cancel / !pk pkcancel / !pokemon pkcancel / !pk pkpkcancelar / !pokemon pkpkcancelar / !pk pkpkcancel / !pokemon pkpkcancel](comandos/C0661.md)
- [!pkclan / !pk clan / !pokemon clan / !pk pkclan / !pokemon pkclan](comandos/C0662.md)
- [!pkconquistas / !pkachievements / !pk conquistas / !pokemon conquistas / !pk pkconquistas / !pokemon pkconquistas / !pk achievements / !pokemon achievements / !pk pkachievements / !pokemon pkachievements](comandos/C0663.md)
- [!pkmissoes / !pkquests / !pk missoes / !pokemon missoes / !pk pkmissoes / !pokemon pkmissoes / !pk quests / !pokemon quests / !pk pkquests / !pokemon pkquests](comandos/C0664.md)
- [!pkranking / !pktoptreinadores / !pktop / !pk ranking / !pokemon ranking / !pk pkranking / !pokemon pkranking / !pk top / !pokemon top / !pk pktop / !pokemon pktop](comandos/C0665.md)
- [!rankglobal / !topglobal / !pkrankglobal / !pktopglobal / !pkpkrankglobal / !pkpktopglobal / !pk rankglobal / !pokemon rankglobal / !pk pkrankglobal / !pokemon pkrankglobal / !pk topglobal / !pokemon topglobal / !pk pktopglobal / !pokemon pktopglobal / !pk pkpkrankglobal / !pokemon pkpkrankglobal / !pk pkpktopglobal / !pokemon pkpktopglobal](comandos/C0666.md)
- [!modopoke / !pokeon / !pokeoff / !pkmodopoke / !pkpokeon / !pkpokeoff / !pk modopoke / !pokemon modopoke / !pk pkmodopoke / !pokemon pkmodopoke / !pk pokeon / !pokemon pokeon / !pk pkpokeon / !pokemon pkpokeon / !pk pokeoff / !pokemon pokeoff / !pk pkpokeoff / !pokemon pkpokeoff](comandos/C0667.md)
- [!pkpksafari / !pkbiomasafari / !pksetsafari / !pk pkpksafari / !pokemon pkpksafari / !pk biomasafari / !pokemon biomasafari / !pk pkbiomasafari / !pokemon pkbiomasafari / !pk setsafari / !pokemon setsafari / !pk pksetsafari / !pokemon pksetsafari](comandos/C0668.md)
- [!ranked / !ranqueado / !pkranked / !pkranqueado / !pk ranked / !pokemon ranked / !pk pkranked / !pokemon pkranked / !pk ranqueado / !pokemon ranqueado / !pk pkranqueado / !pokemon pkranqueado](comandos/C0669.md)
- [!titulo / !titulos / !title / !pktitulo / !pktitulos / !pktitle / !pk titulo / !pokemon titulo / !pk pktitulo / !pokemon pktitulo / !pk titulos / !pokemon titulos / !pk pktitulos / !pokemon pktitulos / !pk title / !pokemon title / !pk pktitle / !pokemon pktitle](comandos/C0670.md)
- [!bioma / !biome / !pkbioma / !pkbiome / !pk bioma / !pokemon bioma / !pk pkbioma / !pokemon pkbioma / !pk biome / !pokemon biome / !pk pkbiome / !pokemon pkbiome](comandos/C0671.md)
- [!pokedono / !pkdono / !pkpokedono / !pk pokedono / !pokemon pokedono / !pk pkpokedono / !pokemon pkpokedono](comandos/C0672.md)
- [!menucampeonato / !campeonato / !pkcampeonato / !pkmenucampeonato / !pkpkcampeonato / !pk menucampeonato / !pokemon menucampeonato / !pk pkmenucampeonato / !pokemon pkmenucampeonato / !pk campeonato / !pokemon campeonato / !pk pkcampeonato / !pokemon pkcampeonato / !pk pkpkcampeonato / !pokemon pkpkcampeonato](comandos/C0673.md)
- [!spawnpoke / !spawnpokegp / !spawngp / !spawngrupo / !pkspawnpoke / !pkspawnpokegp / !pkspawngp / !pkspawngrupo / !pk spawnpoke / !pokemon spawnpoke / !pk pkspawnpoke / !pokemon pkspawnpoke / !pk spawnpokegp / !pokemon spawnpokegp / !pk pkspawnpokegp / !pokemon pkspawnpokegp / !pk spawngp / !pokemon spawngp / !pk pkspawngp / !pokemon pkspawngp / !pk spawngrupo / !pokemon spawngrupo / !pk pkspawngrupo / !pokemon pkspawngrupo](comandos/C0674.md)
- [!gruposon / !listagrupos / !transmissao / !broadcast / !bcpoke / !avisopoke / !adicionarfundo / !addfundo / !adicionafundo / !pkadicionarfundo / !adicionarborda / !addborda / !adicionaborda / !pkadicionarborda / !tempospawn / !settempospawn / !spawntempo / !setspawntempo / !pktransmissao / !pkbroadcast / !pkbcpoke / !pkavisopoke / !pkpkgrupos / !pkgruposon / !pklistagrupos / !pkaddfundo / !pkadicionafundo / !pkpkadicionarfundo / !pkaddborda / !pkadicionaborda / !pkpkadicionarborda / !pktempospawn / !pksettempospawn / !pkspawntempo / !pksetspawntempo / !pk transmissao / !pokemon transmissao / !pk pktransmissao / !pokemon pktransmissao / !pk broadcast / !pokemon broadcast / !pk pkbroadcast / !pokemon pkbroadcast / !pk bcpoke / !pokemon bcpoke / !pk pkbcpoke / !pokemon pkbcpoke / !pk avisopoke / !pokemon avisopoke / !pk pkavisopoke / !pokemon pkavisopoke / !pk pkpkgrupos / !pokemon pkpkgrupos / !pk gruposon / !pokemon gruposon / !pk pkgruposon / !pokemon pkgruposon / !pk listagrupos / !pokemon listagrupos / !pk pklistagrupos / !pokemon pklistagrupos / !pk adicionarfundo / !pokemon adicionarfundo / !pk pkadicionarfundo / !pokemon pkadicionarfundo / !pk addfundo / !pokemon addfundo / !pk pkaddfundo / !pokemon pkaddfundo / !pk adicionafundo / !pokemon adicionafundo / !pk pkadicionafundo / !pokemon pkadicionafundo / !pk pkpkadicionarfundo / !pokemon pkpkadicionarfundo / !pk adicionarborda / !pokemon adicionarborda / !pk pkadicionarborda / !pokemon pkadicionarborda / !pk addborda / !pokemon addborda / !pk pkaddborda / !pokemon pkaddborda / !pk adicionaborda / !pokemon adicionaborda / !pk pkadicionaborda / !pokemon pkadicionaborda / !pk pkpkadicionarborda / !pokemon pkpkadicionarborda / !pk tempospawn / !pokemon tempospawn / !pk pktempospawn / !pokemon pktempospawn / !pk settempospawn / !pokemon settempospawn / !pk pksettempospawn / !pokemon pksettempospawn / !pk spawntempo / !pokemon spawntempo / !pk pkspawntempo / !pokemon pkspawntempo / !pk setspawntempo / !pokemon setspawntempo / !pk pksetspawntempo / !pokemon pksetspawntempo](comandos/C0675.md)
- [!pkdaritem / !pkenviaritem / !pkdoaritem / !pkdarball / !pkenviarball / !pk daritem / !pokemon daritem / !pk pkdaritem / !pokemon pkdaritem / !pk enviaritem / !pokemon enviaritem / !pk pkenviaritem / !pokemon pkenviaritem / !pk doaritem / !pokemon doaritem / !pk pkdoaritem / !pokemon pkdoaritem / !pk darball / !pokemon darball / !pk pkdarball / !pokemon pkdarball / !pk enviarball / !pokemon enviarball / !pk pkenviarball / !pokemon pkenviarball](comandos/C0676.md)
- [!pkdarpokemon / !pkenviarpokemon / !pkdoarpokemon / !pkgivepokemon / !pksendpokemon / !pk darpokemon / !pokemon darpokemon / !pk pkdarpokemon / !pokemon pkdarpokemon / !pk enviarpokemon / !pokemon enviarpokemon / !pk pkenviarpokemon / !pokemon pkenviarpokemon / !pk doarpokemon / !pokemon doarpokemon / !pk pkdoarpokemon / !pokemon pkdoarpokemon / !pk givepokemon / !pokemon givepokemon / !pk pkgivepokemon / !pokemon pkgivepokemon / !pk sendpokemon / !pokemon sendpokemon / !pk pksendpokemon / !pokemon pksendpokemon](comandos/C0677.md)
- [!pkdoarcoins / !pkdarcoins / !pkenviarcoins / !pk darcoins / !pokemon darcoins / !pk pkdarcoins / !pokemon pkdarcoins / !pk enviarcoins / !pokemon enviarcoins / !pk pkenviarcoins / !pokemon pkenviarcoins / !pk doarcoins / !pokemon doarcoins / !pk pkdoarcoins / !pokemon pkdoarcoins](comandos/C0678.md)
- [!pkdarxp / !pkenviarxp / !pkdoarxp / !pk darxp / !pokemon darxp / !pk pkdarxp / !pokemon pkdarxp / !pk enviarxp / !pokemon enviarxp / !pk pkenviarxp / !pokemon pkenviarxp / !pk doarxp / !pokemon doarxp / !pk pkdoarxp / !pokemon pkdoarxp](comandos/C0679.md)
- [!setraidcooldown / !setraidcootdown / !raidcooldown / !cooldownraid / !setraidcd / !raidcd / !pksetraidcooldown / !pkraidcooldown / !pkcooldownraid / !pksetraidcootdown / !pksetraidcd / !pkraidcd / !pk setraidcooldown / !pokemon setraidcooldown / !pk pksetraidcooldown / !pokemon pksetraidcooldown / !pk raidcooldown / !pokemon raidcooldown / !pk pkraidcooldown / !pokemon pkraidcooldown / !pk cooldownraid / !pokemon cooldownraid / !pk pkcooldownraid / !pokemon pkcooldownraid / !pk setraidcootdown / !pokemon setraidcootdown / !pk pksetraidcootdown / !pokemon pksetraidcootdown / !pk setraidcd / !pokemon setraidcd / !pk pksetraidcd / !pokemon pksetraidcd / !pk raidcd / !pokemon raidcd / !pk pkraidcd / !pokemon pkraidcd](comandos/C0680.md)
- [!curajoy / !pkcurajoy / !setcurajoy / !curacd / !setcuracd / !sethealcooldown / !healcooldown / !curacooldown / !setcuracooldown / !joycooldown / !setjoycooldown / !pkpkcurajoy / !pksetcurajoy / !pkcuracd / !pksetcuracd / !pksethealcooldown / !pkhealcooldown / !pkcuracooldown / !pksetcuracooldown / !pkjoycooldown / !pksetjoycooldown / !pktempojoy / !pk curajoy / !pokemon curajoy / !pk pkcurajoy / !pokemon pkcurajoy / !pk pkpkcurajoy / !pokemon pkpkcurajoy / !pk setcurajoy / !pokemon setcurajoy / !pk pksetcurajoy / !pokemon pksetcurajoy / !pk curacd / !pokemon curacd / !pk pkcuracd / !pokemon pkcuracd / !pk setcuracd / !pokemon setcuracd / !pk pksetcuracd / !pokemon pksetcuracd / !pk sethealcooldown / !pokemon sethealcooldown / !pk pksethealcooldown / !pokemon pksethealcooldown / !pk healcooldown / !pokemon healcooldown / !pk pkhealcooldown / !pokemon pkhealcooldown / !pk curacooldown / !pokemon curacooldown / !pk pkcuracooldown / !pokemon pkcuracooldown / !pk setcuracooldown / !pokemon setcuracooldown / !pk pksetcuracooldown / !pokemon pksetcuracooldown / !pk joycooldown / !pokemon joycooldown / !pk pkjoycooldown / !pokemon pkjoycooldown / !pk setjoycooldown / !pokemon setjoycooldown / !pk pksetjoycooldown / !pokemon pksetjoycooldown / !pk tempojoy / !pokemon tempojoy / !pk pktempojoy / !pokemon pktempojoy](comandos/C0681.md)
- [!pkvencedor1 / !pkvencedor2 / !pkvencedor3 / !vencedor1 / !vencedor2 / !vencedor3 / !pkpkvencedor1 / !pkpkvencedor2 / !pkpkvencedor3 / !pk pkvencedor1 / !pokemon pkvencedor1 / !pk pkpkvencedor1 / !pokemon pkpkvencedor1 / !pk pkvencedor2 / !pokemon pkvencedor2 / !pk pkpkvencedor2 / !pokemon pkpkvencedor2 / !pk pkvencedor3 / !pokemon pkvencedor3 / !pk pkpkvencedor3 / !pokemon pkpkvencedor3 / !pk vencedor1 / !pokemon vencedor1 / !pk vencedor2 / !pokemon vencedor2 / !pk vencedor3 / !pokemon vencedor3](comandos/C0682.md)
- [!pkbackup / !pkpkbackup / !pkbackupdb / !pk backup / !pokemon backup / !pk pkbackup / !pokemon pkbackup / !pk pkpkbackup / !pokemon pkpkbackup / !pk backupdb / !pokemon backupdb / !pk pkbackupdb / !pokemon pkbackupdb](comandos/C0683.md)
- [!pktutorial / !tutorialpoke / !poketutorial / !pkpktutorial / !pktutorialpoke / !pkpoketutorial / !pk pktutorial / !pokemon pktutorial / !pk pkpktutorial / !pokemon pkpktutorial / !pk tutorialpoke / !pokemon tutorialpoke / !pk pktutorialpoke / !pokemon pktutorialpoke / !pk poketutorial / !pokemon poketutorial / !pk pkpoketutorial / !pokemon pkpoketutorial / !pk tutorial / !pokemon tutorial](comandos/C0684.md)
- [!pkpkhelp / !pkpkajuda / !pkmenupoke / !pkmenupokemon / !pkmenupk / !pkpkmenu / !pkpokemenu / !pkpokemonmenu / !pk pkpkhelp / !pokemon pkpkhelp / !pk pkpkajuda / !pokemon pkpkajuda / !pk menupoke / !pokemon menupoke / !pk pkmenupoke / !pokemon pkmenupoke / !pk menupokemon / !pokemon menupokemon / !pk pkmenupokemon / !pokemon pkmenupokemon / !pk menupk / !pokemon menupk / !pk pkmenupk / !pokemon pkmenupk / !pk pkpkmenu / !pokemon pkpkmenu / !pk pokemenu / !pokemon pokemenu / !pk pkpokemenu / !pokemon pkpokemenu / !pk pokemonmenu / !pokemon pokemonmenu / !pk pkpokemonmenu / !pokemon pkpokemonmenu](comandos/C0685.md)