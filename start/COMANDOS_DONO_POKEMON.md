# Comandos de Dono — Pokémon (Pokedono)

Base: `!pokedono <subcomando> [args]` (exceto `!menucampeonato` e `!tempospawn`, que são standalone)

## Campeonato
- `!menucampeonato` — painel
- `!menucampeonato ativar|on|1`
- `!menucampeonato desativar|off|0`
- `!menucampeonato tempo <5-300>` — segundos por turno
- `!menucampeonato trocas <0-10>` — limite de trocas

## Configuração de Grupo Oficial
- `!pokedono setgrupoficial <url>` (alias: setgrupo, linkgrupo, grupoficial)

## Estatísticas
- `!pokedono stats` (alias: estatisticas)
- `!pokedono topglobal` — top 15 capturas

## Economia / Recompensas (marcando @, por número ou respondendo)
- `!pokedono enviarcoins <alvo> <valor>` (alias: darcoins, doarcoins)
- `!pokedono enviarxp <alvo> <valor>` (alias: darxp, doarxp)
- `!pokedono enviaritem <alvo> <item> <qtd>` (alias: daritem, doaritem, darball, enviarball)
- `!pokedono enviarpokemon <alvo> <pokemon> [nivel] [shiny]` (alias: darpokemon, doarpokemon, givepokemon, sendpokemon)
- `!pokedono pegarpokemon <pokemon> [nivel] [shiny]` — pega pra si mesmo (alias: pegar, getpokemon)

## Cosméticos
- `!pokedono doar <alvo> <cosmetico> [qtd]` (alias: darcosmetico, doarcosmetico, darfundo, doarfundo, darborda, doarborda)
- `!pokedono adicionarfundo <nome>` — responder imagem (alias: addfundo, adicionafundo)
- `!pokedono adicionarborda <nome>` — responder imagem (alias: addborda, adicionaborda)

## Spawn / Bioma
- `!tempospawn <minutos> [grupoId]` — tempo de spawn do grupo (alias: settempospawn, spawntempo, setspawntempo)
- `!pokedono spawnpoke [gp|grupoId] <pokemon> [nivel] [shiny]` (alias: spawnpokegp, spawngp, spawnpokegroup, spawngrupo)
- `!pokedono setbioma [grupoId] <bioma>` — floresta, montanha, oceano, caverna, cidade, vulcao, tundra, safari
- `!pokedono safari [duração]` — ativa bioma safari temporário (ex: 30m, 1h) (alias: setsafari, biomasafari)
- `!pokedono megaraid` — spawna mega raid (alias: spawnmegaraid, megaraidspawn, criarmegaraid)

## Grupos
- `!pokedono grupos` — lista grupos com ModoPoke ativo (alias: gruposon, listagrupos, pkgrupos)
- `!pokedono transmissao <texto>` — broadcast marcando todos em grupos ativos (alias: broadcast, avisopoke, bcpoke)

## Treinadores
- `!pokedono banir <alvo>` (alias: bantrainer)
- `!pokedono desbanir <alvo>` (alias: unbantrainer)

## Ranked
- `!pokedono resetranked [temporada]`

## Premiação de Vencedores
- `!pokedono pkvencedor1 <alvo>` — 1º lugar (alias: vencedor1)
- `!pokedono pkvencedor2 <alvo>` — 2º lugar (alias: vencedor2)
- `!pokedono pkvencedor3 <alvo>` — 3º lugar (alias: vencedor3)
- `!pokedono setvencedor <lugar 1-3> <coins> <xp> <pokemon> [nivel]` (alias: setvencedores)

## Configurações do Sistema
- `!pokedono setpetxp <valor>` — XP passivo/hora do PokéPet (alias: petxp)
- `!pokedono setpetdecay <0-100>` — decaimento % a cada 30min (alias: petdecay)
- `!pokedono setraidcooldown <horas>` (alias: raidcooldown, cooldownraid, setraidcd, raidcd)
- `!pokedono curajoy <minutos>` — cooldown Enfermeira Joy (alias: setcurajoy, tempojoy, joycooldown, curacd, setcuracd, sethealcooldown, healcooldown, curacooldown, setcuracooldown, setjoycooldown)

## Reset (Destrutivo — 2 confirmações)
- `!pokedono resetall` → `resetall confirm1` → `resetall confirm2` (alias: resetartudo, resetarsistema)
  - ⚠️ Apaga TODOS treinadores, pokémon, inventários, clãs, batalhas, pokédex.

## Painel
- `!pokedono` ou `!pokedono help` — painel interativo com botões

---

Fonte: `dados/src/funcs/pokemon/commands/pokedono.js`
