# Combate de Ginásio 2.0 — Batalha Interativa de Equipe

Status: **núcleo funcional entregue e testado**, incluindo a correção de
integridade de sessão descrita na seção 2.6. Ver seção "Pendências" para o
que ficou fora deste corte.

## 1. Problema que isto resolve

O sistema antigo (`battle/gym.js :: simulateGymBattle`) tinha seis problemas
centrais, listados na tarefa original:

1. Só o primeiro Pokémon do jogador lutava (nunca trocava).
2. O ataque do jogador era automático/aleatório — sem escolha de golpe.
3. Faltava PP, tipo, STAB, precisão, crítico, itens, troca.
4. Ao desmaiar, a luta acabava (não trocava para o próximo vivo).
5. O dano era calculado por um multiplicador artificial por `difficulty`
   (`1/difficulty*2` pro jogador, `difficulty*0.5` pro ginásio), não pelas
   mecânicas reais do jogo — o que tornava a Elite Four/Lance um "muro"
   proporcional à sorte, não ao preparo do time.
6. Perder zerava `gym_progress` **e** todas as 8 badges, com cooldown de 7
   dias — punição desproporcional a uma única derrota.

## 2. Arquitetura

### 2.1 Novo módulo: `start/dados/src/funcs/pokemon/battle/npcBattle.js`

Motor de **batalha de equipe contra NPC**, reaproveitando as mecânicas puras
já existentes em `battle/battle.js` (`calculateDamage`, `getTypeEffectiveness`,
`checkAccuracy`, `checkCrit`) e os dados puros de `core/pokeapi.js`
(`getPokemon`, `getMove`, `calculateStats`, `generateIVs`, `generateEVs`,
`getRandomNature`) e `core/trainer.js` (`getParty`, `getPokemonById`,
`generateMovesForPokemon`).

> Nota (ver seção 2.6): o tick de status (queimadura/veneno/sono/paralisia)
> usa uma reimplementação local **pura** (`applySnapshotStatusTick`), não
> `battle/battle.js :: processStatusEffect` — aquela função grava direto na
> tabela `pokemon`, o que quebraria o isolamento do snapshot.

Principais exports:

- `startNpcTeamBattle(userId, groupId, opts)` — cria a sessão. `opts.npcTeam`
  já deve ser um array de Pokémon do NPC (ver `buildNpcTeamFromSpecs`).
  Também é aqui que o **snapshot do time do jogador é congelado** (seção 2.6).
- `buildNpcTeamFromSpecs(specs, { statMultiplier })` — monta um time NPC com
  stats reais (fórmula oficial via `calculateStats`) a partir de
  `[{ id, name, level }]`. **Sem multiplicador artificial de dificuldade.**
- `getActiveNpcTeamBattle(userId, groupId)` / `cleanExpiredNpcTeamBattles()`.
- `getSnapshotPokemon(session, pokemonId)` — única forma correta de ler um
  Pokémon do jogador durante uma sessão ativa (nunca `getPokemonById`).
- `performPlayerMove(userId, groupId, moveSlotOuNome)` — golpe do jogador +
  resolução da IA do NPC no mesmo turno (ver seção 2.3).
- `performSwitch(userId, groupId, pokemonId)` — troca manual do jogador.
- `fleeNpcTeamBattle(userId, groupId)` — desistência (sem recompensa).
- `applyFinalSnapshotToDatabase(session)` — aplica o HP/status/PP final do
  snapshot de volta ao Pokémon real, exatamente uma vez (seção 2.6).
- `claimVictoryReward(sessionId, grantFn?)` — `UPDATE ... WHERE
  status='victory' AND reward_granted=0` dentro de uma transação SQLite que
  também executa `grantFn` (a concessão real de badge/coins/XP); só retorna
  `true` na PRIMEIRA chamada bem-sucedida. Protege contra clique duplicado /
  reconexão duplicando recompensa **e** contra o processo cair no meio da
  concessão (seção 2.6).
- `computeSurvivorCounts(session)` / `isAwaitingPlayerSwitch(session)`.
- `RANKED_MODE_CONTRACT` — documentação/contrato (ver seção 6), **não
  ativado**.

### 2.2 Tabela própria: `npc_battles`

Migração em `core/database.js :: runMigrations()`. **Deliberadamente separada**
da tabela `battles` (usada por PvP e pelo PvE de 1 Pokémon em `battle/npc.js`),
para que nenhuma regra nova aqui arrisque o fluxo de PvP existente.

Colunas relevantes: `user_id`, `group_id`, `mode` (`gym|elite|champion|ranked`),
`context_id` (id do ginásio, estágio da Elite Four, ou `'champion'`),
`arena_theme`, `battle_mode`, `npc_label`, `player_party_ids` (snapshot do
**conjunto e ordem** da equipe no início — impede adicionar/trocar Pokémon de
fora durante a luta), `player_snapshot` (**fonte única de verdade** do estado
de combate do time do jogador — stats, HP atual, status, golpes com PP/PP
máximo, tipos e slot original de cada Pokémon; ver seção 2.6), `player_active_id`,
`npc_team` (JSON mutável da equipe NPC), `npc_active_index`, `turn`, `status`
(`active|victory|defeat|fled|expired`), `reward_payload`, `reward_granted`,
`snapshot_applied` (idempotência da aplicação final do snapshot — seção 2.6),
`battle_log`, `expires_at`.

`player_moves_cache`/`player_types_cache` ainda existem na tabela (populadas
na criação da sessão, por compatibilidade), mas **não são mais lidas por
nenhuma decisão de combate** — foram substituídas por `player_snapshot`.

Índice `idx_npc_battles_active (user_id, group_id, status)` garante que a
checagem "só 1 batalha ativa por jogador/grupo" seja rápida.

### 2.3 Fluxo de turno

Cada chamada de `performPlayerMove`/`performSwitch` resolve o turno **completo**
numa única chamada (igual ao padrão já usado por `battle/npc.js` para as
batalhas Épica/Lendária de 1 Pokémon):

1. Status do Pokémon ativo do jogador (queimadura/veneno/sono/paralisia/...).
2. Se não foi pulado: golpe do jogador → dano real (tipo, STAB, crítico,
   precisão, PP).
3. Se o NPC desmaiou: time NPC troca automaticamente para o próximo vivo
   (sem ação do jogador). Se não havia mais ninguém → **vitória**.
4. Se a batalha não terminou: IA do NPC escolhe o melhor golpe disponível
   (`pickNpcMove` — maximiza `poder × eficácia de tipo × STAB`, nunca golpe
   com PP=0; usa Struggle só se os 4 golpes ficarem sem PP) e ataca.
5. Se o jogador desmaiou: se restar **2+ reservas vivas**, a sessão fica em
   "aguardando troca" (`isAwaitingPlayerSwitch`) e o próximo `!atacar`
   é bloqueado até escolher com `!trocar [slot]`; se restar **exatamente 1**,
   a troca é automática (com aviso); se restar **0**, é **derrota**.

### 2.4 Comandos — nada foi removido

`!ginasio`/`!gym` continuam existindo e abrindo o menu de ginásios (igual
antes). Ao escolher um ginásio, o fluxo agora é interativo. As ações dentro da
batalha reaproveitam os comandos **já existentes** (`!atacar`, `!trocar`,
`!fugir`, `!usaritem`) — cada um foi ajustado para primeiro checar se existe
uma batalha de Ginásio/Elite Four/Campeão ativa (`getActiveNpcTeamBattle`) e,
se houver, resolver por ali; senão, cai exatamente no comportamento antigo de
PvP/NPC de 1 Pokémon. **Nenhum case do dispatcher foi removido ou renomeado**;
só foram adicionados ramos condicionais dentro das funções `cmdAttack`,
`cmdSwitch`, `cmdFlee`, `cmdUseItemInBattle`, `cmdBattle` e reescrito o corpo
de `cmdGym`. O `!batalhar` PvP (`battle/battle.js`) não foi tocado.

Novo: `!ginasio elite` abre a Elite Four quando as 8 badges já foram
conquistadas (antes, isso era inacessível pela UI — o botão foi adicionado em
`sendInteractiveGymMenu`).

### 2.5 Visual — `canvas/arenaThemes.js` + `generateBattleScreen`

`canvas/arenaThemes.js` é metadados puros (sem `import 'canvas'`), com 12
temas: 8 ginásios de Kanto (Pewter/pedra, Cerulean/água, Vermilion/elétrico,
Celadon/floresta, Fuchsia/veneno, Saffron/psíquico, Cinnabar/fogo,
Viridian/terra), Elite Four (liga dourada), Lance (estádio dragão — usado só
no 4º/último membro da Elite Four), Campeão e Ranqueada (reservado, não
usado ainda).

`generateBattleScreen(myPokemon, opponentPokemon, weather, isMyTurn,
challengerName, defenderName, options)` ganhou `options.arenaTheme`,
`options.battleMode` e `options.teamCounts` ({playerAlive, playerTotal,
npcAlive, npcTotal}) — **100% compatível com as chamadas antigas**: se
`arenaTheme` não for passado, o comportamento visual do PvP/Campeonato
existente é idêntico ao de antes (mesma paleta, mesmo arquivo de imagem).
Cada tema tem uma paleta de cores (fallback via gradiente) e um nome de
arquivo de imagem candidato em `dados/midias/pokemon/biomapokemon/`; se o
arquivo ainda não existir (nenhum asset novo foi adicionado nesta entrega),
cai no gradiente da paleta do tema e depois na arena clássica — nunca quebra.
O campo `remoteAssetKey` existe apenas como placeholder de nome para uma
futura publicação no R2 (**nenhuma URL/credencial foi gravada**).

A imagem de síntese de Pokémon (`canvas/synthesisCard.js`) não foi tocada.

**Fallback textual**: a nova função `sendNpcTeamBattleScreen` (em
`commands/handler.js`) envolve a geração da imagem em `try/catch` e, se
falhar (imagem ou upload), envia a mesma informação como mensagem de texto
com os botões intactos — a batalha nunca trava por erro visual.

### 2.6 Isolamento da sessão (correção de integridade — snapshot real)

**Bug corrigido nesta entrega:** apesar da entrega original já falar em
"snapshot", várias funções de decisão de combate (`getLivePlayerMon`,
`getAlivePartyMembers`, `computeSurvivorCounts`, `performSwitch`, e a tela de
batalha em `handler.js`) ainda liam o Pokémon **vivo no banco**
(`getPokemonById`/`getParty`) durante o turno, e `resolveNpcAction` escrevia
HP/status direto na tabela `pokemon` via `updatePokemon`. Na prática, isso
permitia que comandos externos (`!curar`, `!lider`, guardar/retirar da Box,
síntese, evolução, venda, troca com outro jogador) alterassem o HP/time do
jogador **durante** uma sessão de Ginásio/Elite Four/Campeão já em andamento,
quebrando a integridade do combate (ex.: curar o time no meio da luta, ou
vender um Pokémon que está lutando).

**Correção aplicada:**

1. **Snapshot completo, não só golpes.** `startNpcTeamBattle` agora grava em
   `npc_battles.player_snapshot` um array com, para CADA Pokémon do time no
   momento de iniciar a batalha: `id` de origem, `species_id`/`species_name`,
   `level`, todos os stats (`stat_hp/atk/def/spa/spd/spe`), `current_hp`,
   `status_condition`, `types` e `moves` (cada um com `pp`/`maxPp`/`power`/
   `accuracy`/`type`/`damageClass`/`ailment`/`ailmentChance`/`critRate` já
   resolvidos). `slot` preserva a posição original na party.
2. **Leitura exclusiva do snapshot.** `getAlivePartyMembers`,
   `isAwaitingPlayerSwitch`, `computeSurvivorCounts`, `performPlayerMove` e
   `performSwitch` passaram a ler **somente** `session.playerSnapshot` (via
   o helper `findSnapshotMon`/`getSnapshotPokemon`) — nenhuma dessas funções
   chama `getParty`/`getPokemonById` para decidir o combate. A tela de
   batalha (`sendNpcTeamBattleScreen`, em `handler.js`) foi corrigida da
   mesma forma: o Pokémon ativo exibido e as linhas do menu "🔄 TROCAR" vêm
   do snapshot (ordenado por `slot`), nunca de `getParty`.
3. **Sem escrita no banco durante o turno.** `resolveNpcAction` e o tick de
   status de início de turno (`applySnapshotStatusTick`, uma reimplementação
   local e pura de `processStatusEffect`) só mutam o **clone em memória** do
   snapshot (`cloneSnapshot`); zero chamadas a `updatePokemon` durante um
   turno. Cada turno persiste o clone mutado de volta em
   `npc_battles.player_snapshot` (`performPlayerMove`/`performSwitch`).
4. **Aplicação final única e idempotente.** Só quando a sessão chega a um
   estado terminal (`victory`/`defeat`/`fled`/`expired`) é que
   `applyFinalSnapshotToDatabase(session)` grava `current_hp`,
   `status_condition` e o PP dos golpes (casados por nome) de volta na tabela
   `pokemon` real — e só para Pokémon que **ainda existem e ainda pertencem
   ao jogador** (`live.owner_id === session.user_id`); um Pokémon vendido/
   trocado/inexistente é simplesmente ignorado, sem corromper a finalização
   dos demais. A coluna `snapshot_applied` garante que isso acontece **no
   máximo uma vez por sessão**, mesmo com retry, reconexão ou
   `cleanExpiredNpcTeamBattles` processando a mesma sessão mais de uma vez;
   nível, espécie, moveset e qualquer outro dado do Pokémon nunca são
   sobrescritos.
5. **Bloqueio de comandos que alteram o time.** Enquanto
   `getActiveNpcTeamBattle(userId, groupId)` retornar uma sessão, os comandos
   `!curar`, `!lider`, `!guardar`/`!remover`, `!vender`, `!trocar` (troca de
   Pokémon com outro jogador — `cmdTrade`, distinto de `!trocar [slot]`
   *dentro* da batalha, que continua liberado), `!doar` (PokéCoins) e
   `!sintese`/`!evoluir` são bloqueados por `blockIfNpcBattleActive` com a
   mensagem: *"Você possui uma batalha de Ginásio/Liga ativa; conclua ou
   desista antes de alterar o time."* Só continuam liberados: `!atacar`,
   `!trocar [slot]` (dentro da sessão), `!fugir` e reenviar a tela da
   batalha.
6. **Anti-clique em tela antiga.** Os botões de "⚔️ ATACAR" e "🔄 TROCAR" da
   tela de batalha agora embutem um token `@S<sessionId>T<turn>` como
   primeiro argumento do comando (ex.: `!pk atacar @S42T3 1`).
   `resolveBattleActionArgs` (em `handler.js`) valida esse token contra a
   sessão/turno **atuais** antes de interpretar o resto do comando: se a
   sessão já mudou ou o turno já avançou (tela antiga, reenviada ou
   duplicada), a ação **não é executada** — o jogador recebe um aviso de que
   a tela expirou e a tela ATUAL é reenviada, sem aplicar nenhum turno novo.
   Comandos digitados manualmente (`!atacar 1`, sem o token) continuam
   funcionando exatamente como antes.
7. **Recompensa transacional.** `claimVictoryReward(sessionId, grantFn)`
   agora executa a marcação `reward_granted = 1` e a concessão real da
   recompensa (badge, `gym_progress`/`elite_progress`, PokéCoins, XP) dentro
   da **mesma transação SQLite** (`db.transaction`). Se `grantFn` lançar uma
   exceção (processo caindo no meio, erro inesperado), a transação inteira é
   revertida — nunca fica `reward_granted = 1` sem a recompensa ter sido de
   fato entregue, e a próxima tentativa pode reivindicar normalmente.
   `resolveGymBattleOutcome`/`resolveEliteBattleOutcome`/
   `resolveChampionBattleOutcome` (em `gym.js`) foram ajustadas para passar a
   concessão da recompensa como `grantFn` em vez de chamá-la separadamente
   depois do `claim`.

Nada do comportamento documentado nas seções 2.1–2.5 e 3–4 (balanceamento,
textos, cooldowns, visual) foi alterado por esta correção — ela é
estritamente sobre isolamento/integridade da sessão.

## 3. Balanceamento — decisões e justificativa

| Mudança | Antes | Agora | Por quê |
|---|---|---|---|
| Motor de dano do Ginásio/Elite/Campeão | Multiplicador artificial por `difficulty` (`simulateGymBattle`) | Motor real (tipo, STAB, PP, precisão, crítico) via `battle/battle.js` | O multiplicador fazia o resultado depender da dificuldade numérica, não do preparo do time. O motor real recompensa equipe bem montada/forte. |
| Equipe do Ginásio/Elite/Campeão | Múltiplos Pokémon já existiam no banco (`gyms.leader_pokemon`), mas só o 1º Pokémon do NPC era avaliado (`simulateGymBattle` iterava, mas sem troca de lado real) | Equipe completa, com troca automática de lado quando um cai | Agora é de fato "clear the gym's whole team", igual ao jogo original. |
| Derrota em Ginásio | `gym_progress = 0` + `badges = []` + cooldown de 7 dias (GLOBAL) | Badges e `gym_progress` **preservados**; cooldown de **2 horas**, só no líder perdido (`trainers.settings.gym_cooldowns[gymId]`) | Perder para 1 líder não deveria apagar progresso em ginásios já vencidos. Decisão conservadora pedida explicitamente na tarefa. |
| Derrota na Elite Four | `elite_progress = 0`, cooldown de 15 dias (badges/gym_progress intactos) | **Inalterado** — já era a opção conservadora (nunca tocava em badges) | Nada a corrigir aqui; só trocamos o motor de combate por baixo. |
| Derrota contra o Campeão | `elite_progress = 0`, cooldown de 15 dias | **Inalterado** (mesma regra da Elite Four) | Idem acima. |
| Desistência (`!fugir`) em Ginásio/Elite/Campeão | N/A (não existia fluxo interativo) | Sem recompensa, progresso anterior mantido; na Elite Four, desistir preserva a sequência atual (diferente de perder, que reseta) | Desistir não é o mesmo que perder a luta — documentado como decisão deliberada. |
| Itens em combate (Ginásio/Elite/Campeão) | N/A | **Desabilitados nesta versão**, incluindo revive | Ver seção 4. |
| Recompensa duplicada (reconexão/clique duplo) | Não tratado nesse fluxo (não existia) | `claimVictoryReward` só concede uma vez (coluna `reward_granted`) | Pedido explícito da tarefa; testado em `gym-battle-balance.test.mjs`. |

Times de NPC (Ginásios, Elite Four, Campeão): mantidos exatamente como já
estavam cadastrados no banco (`gyms.leader_pokemon`) e em `ELITE_FOUR`/
`CHAMPION` (`battle/gym.js`) — **não foram re-balanceados** (níveis/espécies
inalterados). O teste `gym-battle-balance.test.mjs` demonstra que o Lance
(5º membro, maior "muro" relatado) é vencível por um time de 6 Pokémon
Nv.100 bem equipado usando o motor novo, com `Math.random` fixado para um
cenário 100% reprodutível.

### 3.1 Limite progressivo de equipe do jogador (3/4/6)

Levar o time inteiro (até 6) contra líderes com 2-3 Pokémon dava ao jogador
2-3x o pool de HP/PP do líder (e o jogador age primeiro em todo turno), o que
tornava os ginásios triviais. A equipe que entra na batalha agora é limitada
por etapa, mantendo escolha de golpes e troca (sempre há ao menos 1 reserva
nos ginásios):

| Etapa | NPC | Limite do jogador |
|---|---|---|
| Ginásios 1-3 (Brock, Misty, Lt. Surge) | 2 Pokémon | **3** |
| Ginásios 4-8 (Erika … Giovanni) | 3-4 Pokémon | **4** |
| Elite Four (Lorelei, Bruno, Agatha, Lance) | 5 Pokémon | **6** |
| Campeão (Blue) | 6 Pokémon | **6** |

Constantes em `battle/gym.js` (`getGymPlayerTeamLimit`, `LEAGUE_PLAYER_TEAM_LIMIT`);
`startNpcTeamBattle` recebe `maxPlayerTeam` (padrão 6, usado por futuros modos).
Os times dos NPCs e Lance **não** foram alterados: Lance segue difícil pela
cobertura de tipos (Dragonite Nv.62, Aerodactyl, Gyarados, 2 Dragonair) e
vencível com 6 Pokémon. Se o playtest indicar Lance fácil, ajustar
`statMultiplier` (já suportado em `buildNpcTeamFromSpecs`), não o limite.

**Regra de seleção** (`selectBattleTeam` em `battle/npcBattle.js`): os `N`
primeiros Pokémon **vivos**, na ordem de `party_slot`. Desmaiados não ocupam
vaga; time menor que o limite entra inteiro; o primeiro selecionado é o ativo.
Não há seleção prévia por menu (decisão deliberada: sem estado extra na
sessão). O jogador controla a escolha reordenando com `!lider`/`!equipar`.

**Prévia da equipe**: ao iniciar, a mensagem lista os Pokémon escolhidos e,
quando o limite deixou alguém de fora, avisa quantos ficaram e como trocar a
escolha. `!fugir` não tem penalidade (progresso mantido, sem cooldown), então
é o caminho para reordenar e tentar de novo.

Os Pokémon fora da sessão ficam fora do `playerPartyIds`/`playerSnapshot`:
`!trocar` os recusa e a finalização (`applyFinalSnapshotToDatabase`) não toca
o HP/PP deles.

### 3.2 Progressão obrigatória, requisitos de nível e bypass do dono

**Membro comum**
- Ginásios em ordem: só é possível desafiar `difficulty = gym_progress + 1`.
  Ginásio posterior é bloqueado (a mensagem indica o próximo líder); ginásio
  já conquistado também é recusado.
- Duplo requisito de nível (`getGymRequirements` / `GYM_MIN_TRAINER_LEVELS` em
  `battle/gym.js`): nível do **treinador** pela tabela
  `[1, 3, 4, 5, 6, 8, 9, 11]` (ginásios 1..8, compatível com a progressão
  natural pelo XP dos ginásios) **e** nível do **Pokémon líder** ≥ nível do
  líder NPC do ginásio (regra confirmada: líder do jogador >= líder do ginásio).
  Fonte única: `getGymRequirements` lê `GYM_LEADER_MIN_LEVELS`
  (`[12, 18, 21, 29, 37, 38, 42, 90]`): para os ginásios 1-7 é o nível do
  **primeiro** Pokémon da equipe de cada líder em `gyms.leader_pokemon` (níveis
  NPC inalterados) e o ginásio 8 usa `GYM_NPC_LEVEL_OVERRIDES[8]` (Giovanni,
  todos Nv.90), sem divergência entre requisito e equipe NPC; um teste de
  coerência compara os requisitos com o 1º Pokémon da seed e com o override.
  A mensagem de bloqueio e o menu mostram os dois (atual x mínimo, ✅/❌).
  O dono continua ignorando ordem e mínimos.

  | Ginásio | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 (Giovanni) |
  |---|---|---|---|---|---|---|---|---|
  | Treinador mín. | 1 | 3 | 4 | 5 | 6 | 8 | 9 | 11 |
  | Pokémon líder mín. (1º NPC) | 12 | 18 | 21 | 29 | 37 | 38 | 42 | **90** |

  (Antes: `difficulty * 10` = 10, 20, … 80.)
- Fluxo legado: `challengeGym(userId, groupId, gymId, { isOwner = false })`
  (resolução automática; exportada em `pokemon/index.js` e importada pelo
  handler, sem uso no fluxo padrão) valida ordem e níveis pelas **mesmas**
  funções do fluxo atual (`getGymOrderBlock` / `getGymLevelBlock`, que usam
  `getGymRequirements`), então os requisitos não divergem; `isOwner` ignora
  também o cooldown de 7 dias do legado. Há teste comparando as mensagens e uma
  auditoria estática contra `difficulty * 10`. (`challengeEliteFour` legado não
  foi alterada.)
- Ordem de checagem: sessão ativa → ordem/ginásio concluído → cooldown do
  líder (2 h) → níveis.
- Elite Four continua exigindo as 8 insígnias (e cooldown de 15 dias após
  derrota); o Campeão agora também exige `elite_progress >= 4` quando chamado
  direto (`!ginasio campeao`).

**Dono (`isOwner = true`)** — única exceção, nunca derivada na camada de batalha:
`handlePokemonCommand` → `cmdGym(…, isOwner)` → `startGymChallenge` /
`startEliteFourChallenge` / `startChampionChallenge(…, { isOwner })`, com
default `false`. Todos os aliases (`ginasio`, `gym`, `pkginasio`,
`!pk ginasio`, `!pokemon gym`, botões do menu) passam pelo mesmo `case`.
- Escolhe/repete qualquer ginásio ignorando ordem, insígnia já obtida,
  cooldown e níveis mínimos.
- Entra direto na Elite Four (no membro atual; com `elite_progress >= 4` repete
  Lance) ou no Campeão ignorando insígnias, progresso, cooldown e
  `is_champion`.
- Continua exigindo ao menos um Pokémon vivo e nenhuma outra sessão ativa;
  limite 3/4/6, snapshot, idempotência e recompensas são os mesmos. O avanço da
  Elite Four nunca regride (`MAX(elite_progress, stage + 1)`), então o dono
  repetir etapas anteriores não zera o próprio progresso.

**Menu (`!ginasio` sem argumento)**: lista os 8 ginásios com status
(✅ concluído / ▶️ próximo / 🔒 bloqueado) e requisitos (treinador e Pokémon),
além do nível atual do treinador e do líder. Membro comum só recebe botão do
próximo ginásio; dono recebe botão de todos, mais Elite Four e Campeão. Elite
Four aparece com 8 insígnias; Campeão com `elite_progress >= 4`.

Observação de infraestrutura: o `setInterval` de `initPokemon` passou a usar
`unref()` (não mantém o processo vivo), permitindo testar
`handlePokemonCommand` de ponta a ponta.

### 3.3 Ajuste de dificuldade: multiplicador de HP dos NPCs

Aprovado pelo coordenador. Aplicado **somente ao HP máximo/inicial** dos
Pokémon NPC na montagem do time (`buildNpcTeamFromSpecs(specs, { hpMultiplier })`);
ataque, defesa, velocidade, nível, precisão e golpes **não mudam**.

| Etapa | Multiplicador |
|---|---|
| Ginásios 1-3 | 1.15 |
| Ginásios 4-6 | 1.20 |
| Ginásio 7 (Blaine) | 1.25 |
| Ginásio 8 (Giovanni) | **1.50** |
| Elite Four inteira (incl. Lance) | **1.50** |
| Campeão | 1.30 |

- Helper exportado: `getNpcHpMultiplier(kind, difficulty)` em `battle/gym.js`
  (`kind` = `'gym' | 'elite' | 'champion'`).
- `stat_hp = max(1, round(HP_base * multiplicador))` (inteiro) e
  `current_hp = stat_hp`.
- Aplicado uma única vez, ao montar o time: a sessão persiste o time pronto em
  `npc_battles.npc_team`; retomada/turnos não reaplicam (testado).
- Revisão posterior (dificuldade): Giovanni e a Elite Four subiram de 1.25
  para **1.50**; Campeão (1.30) e os ginásios 1-7 não mudaram.
- Ajustes futuros de dificuldade devem mexer nesta tabela (e não no limite de
  equipe, seção 3.1).

### 3.3.1 Níveis dos NPCs: Giovanni e Elite Four

Ajuste de dificuldade local (os requisitos de entrada e o teto do jogador
não mudaram: treinador Elite 11, líder 70, teto 90):

| NPC | Nível (todos os Pokémon da equipe) |
|---|---|
| Giovanni (ginásio 8) | **90** |
| Lorelei | **70** |
| Bruno | **73** |
| Agatha | **76** |
| Lance | **80** |

- Elite Four: níveis gravados direto em `ELITE_FOUR` (`battle/gym.js`).
- Giovanni: `GYM_NPC_LEVEL_OVERRIDES` / `getGymNpcSpecs(gym)` sobrescrevem o
  nível dos `gyms.leader_pokemon` (que só é semeado em bancos novos; assim o
  ajuste vale também em bancos existentes). Ginásios 1-7 e Campeão intactos
  (Campeão: 59, 59, 61, 65, 63, 65).
- **Impacto na vencibilidade (Lance)**: a espécie/golpes do Lance não mudaram, mas
  seus Pokémon foram de Nv. 56-62 e HP x1.25 para Nv. 80 e HP x1.50. O time
  fictício do teste (6 Pokémon Nv.90, HP 500 / Atk 400 / Def 300) ainda vence,
  mas agora **perde Pokémon durante a luta** (antes não perdia nenhum); o loop
  do teste precisou tratar a troca forçada. Caracterização determinística
  (`Math.random` fixo, estratégia ingênua de sempre usar o 1º golpe): time
  realista Nv.90 com HP 300 / Atk 250 / Def 200 vence deixando 1 sobrevivente;
  com HP 240 / Atk 200 / Def 160 (~20% menos) perde. Isto é, Lance está
  "difícil mas vencível" para um time forte e bem escolhido, e sem margem para
  um time mediano — playtest com times reais é recomendado.

### 3.4 Elite Four: líder mínimo 70 e teto de nível 90

- **Requisito (membro comum)**: para iniciar qualquer membro da Elite Four
  (Lorelei, Bruno, Agatha e Lance) é preciso **treinador Nv. ≥ 11**
  (`ELITE_MIN_TRAINER_LEVEL`, o mesmo mínimo do Ginásio 8) **e** Pokémon líder
  **Nv. ≥ 70** (`ELITE_MIN_LEAD_LEVEL`). Soma-se às 8 insígnias, ao cooldown e à
  sessão livre. A mensagem de bloqueio mostra, para os dois, o nível atual e o
  mínimo (✅/❌). O dono (`isOwner`) ignora ambos, como os demais gates. O
  Campeão não tem estes requisitos de nível.
- **Teto de nível 90** (`ELITE_PLAYER_LEVEL_CAP`, só Elite Four incluindo Lance;
  **o Campeão fica fora por enquanto**, mantém 6 Pokémon e o buff de HP):
  qualquer Pokémon selecionado acima do Nv. 90 luta como Nv. 90.
  - Aplicado apenas no **snapshot de combate** (`applyBattleLevelCap` em
    `battle/npcBattle.js`): nível e stats são recalculados com a fórmula oficial
    (`calculateStats`), usando os IV/EV/nature já gravados do Pokémon e os
    stats-base da espécie. Se os dados da espécie não puderem ser resolvidos,
    cai numa escala proporcional dos stats atuais (nível teto / nível real).
  - **HP atual** proporcional ao HP máximo anterior:
    `round(HP_atual * novoHPmax / HPmax_anterior)`, mínimo 1 se estava vivo;
    **HP 0 continua 0**. Pokémon com nível ≤ 90 mantêm nível e stats.
  - O snapshot guarda `real_level` e `real_stat_hp`. Na finalização
    (`applyFinalSnapshotToDatabase`) o HP é reconvertido proporcionalmente ao
    HP máximo **real** (`round(HP_snapshot * HPmax_real / HPmax_snapshot)`,
    mínimo 1 se vivo; a ida e volta preserva o percentual com erro de
    arredondamento). A finalização continua gravando **somente HP/status/PP**:
    nível, exp, stats, IV/EV, nature, espécie, dono e golpes reais nunca mudam.
- **Aviso na tela**: ao iniciar a Elite Four a mensagem lista cada Pokémon
  afetado como `Nv. 100 → 90` e informa que níveis acima de 90 são ajustados
  para 90 durante a luta.

## 4. Decisão documentada: itens em combate PvE

Itens (incluindo revive) ficam **desabilitados dentro** de batalhas de
Ginásio/Elite Four/Campeão nesta versão. `cmdUseItemInBattle` detecta a
sessão ativa e responde com uma mensagem explicando a limitação; o botão
"🎒 ITENS" da tela de batalha mostra a mesma explicação em vez de uma lista
vazia/quebrada.

Motivo: como esse modo PvE não tem permadeath nem penalidade severa (ver
tabela acima), permitir revive/cura ilimitada durante o combate tornaria a
derrota quase impossível, esvaziando o propósito do balanceamento. Cura e
revive continuam disponíveis **entre** batalhas via `!curar`.

## 5. Schema / contratos

```
npc_battles
├─ id, user_id, group_id
├─ mode ('gym'|'elite'|'champion'|'ranked'), context_id, battle_mode
├─ arena_theme
├─ npc_label
├─ player_party_ids (snapshot de IDs/ordem)
├─ player_snapshot (fonte única de verdade: stats, HP, status, golpes c/ PP, tipos, slot — ver 2.6)
├─ player_moves_cache, player_types_cache (legado, não lidos pelo combate)
├─ player_active_id
├─ npc_team (mutável), npc_active_index
├─ turn, current_turn, status, reward_payload, reward_granted
├─ snapshot_applied (idempotência da aplicação final — ver 2.6)
├─ battle_log, started_at, last_action, expires_at
```

`reward_payload` é decidido pelo chamador (`gym.js`) na criação da sessão e só
é interpretado por ele mesmo em `resolveGymBattleOutcome` /
`resolveEliteBattleOutcome` / `resolveChampionBattleOutcome` — o motor
genérico (`npcBattle.js`) nunca sabe o que é um "badge" ou um "Ginásio".
`resolveNpcTeamBattleOutcome(session)` (em `gym.js`) despacha para a função
certa com base em `session.mode`, para o handler não precisar conhecer regras
específicas de cada modo.

## 6. Preparação para Batalha Ranqueada (NÃO ativada)

`RANKED_MODE_CONTRACT` (em `npcBattle.js`) documenta como a Ranqueada deveria
reaproveitar literalmente esta mesma tabela/engine/renderer:

- `mode: 'ranked'`, mesma tabela `npc_battles`.
- O "time NPC" seria substituído pelo snapshot do time de um **segundo
  jogador humano** (usando o mesmo `resolvePlayerCombatProfile` já usado para
  o jogador 1).
- `resolveNpcAction` seria substituído por um turno real do oponente humano
  (sem IA), alternando `current_turn` entre os dois `userId`s (a coluna já
  existe, reservada).
- Tema visual: `ranked_arena` (já cadastrado em `arenaThemes.js`).
- Recompensa incluiria variação de Elo.

**Nenhum comando público, Elo ou recompensa de Ranqueada foi implementado ou
exposto** nesta entrega — é só o encaixe documentado para o futuro.

## 7. Testes automatizados

- `start/test/npc-team-battle.test.mjs` (9 testes): validações de time
  vazio/desmaiado, limite de 1 batalha ativa por jogador/grupo, troca
  automática do NPC ao desmaiar, troca obrigatória do jogador com 2+ reservas
  vivas vs. troca automática com exatamente 1, vitória + proteção contra
  reivindicação dupla de recompensa, desistência sem recompensa, isolamento
  entre jogadores (bloqueio de ação de "outra pessoa"), expiração de sessão,
  `computeSurvivorCounts`.
- `start/test/gym-battle-balance.test.mjs` (4 testes): seleção de tema de
  arena por ginásio/Elite Four/Lance, derrota em Ginásio preserva
  badges/`gym_progress` com cooldown curto localizado, vitória não duplica
  recompensa em resolução repetida (reconexão/clique duplo), Lance vencível
  por equipe de 6 Pokémon em cenário determinístico (`Math.random` fixado).
- `start/test/npc-battle-session-isolation.test.mjs` (4 testes, novo —
  correção de integridade da seção 2.6): `!curar`/cura externa não altera o
  snapshot da sessão ativa (HP e PP continuam travados); alterar o time no
  banco (`removeFromParty`) não muda os participantes já travados da sessão;
  o estado final (HP/PP) só é aplicado ao Pokémon real **uma vez**
  (`applyFinalSnapshotToDatabase` idempotente via `snapshot_applied`);
  recompensa não se perde nem duplica quando a concessão falha no meio e é
  repetida (`claimVictoryReward` transacional).
- `start/test/npc-battle-handler-guards.test.mjs` (6 testes, novo — seção
  2.6): `!curar` é bloqueado com a mensagem exata enquanto há sessão ativa
  (e não chega a curar o Pokémon); `blockIfNpcBattleActive` não bloqueia
  nada fora de batalha; `extractBattleActionToken` reconhece o token
  `@S<sessão>T<turno>`; um clique de `!atacar`/`!trocar` com token de turno
  velho é recusado (reenvia a tela atual, sem aplicar turno); um clique com
  sessão/turno corretos aplica o turno normalmente.

- Limite progressivo 3/4/6 (seção 3.1), em `gym-battle-balance.test.mjs` e
  `npc-battle-handler-guards.test.mjs`: `selectBattleTeam` (primeiros vivos,
  desmaiados pulados, time menor); tabela de limites; ginásio/Elite/Campeão
  aplicam o limite e deixam reservas fora da sessão (troca recusada, HP real
  intocado); ginásio 3 vencível com 3 Pokémon; Lance com snapshot de 6; prévia
  da equipe e aviso de Pokémon de fora em `!ginasio`.

Resultado: `npm test` dentro de `start/` → todos os testes passando (ver o
relatório da última revisão para a contagem). `node --check` limpo em todos
os arquivos novos/alterados. `git diff --check` sem problemas de espaço em
branco.

Histórico antigo desta seção — `npm test` → **35/35** na correção de
integridade inicial (25 pré-existentes + 10 novos). `node --check`
limpo em todos os arquivos novos/alterados. `git diff --check` sem problemas
de espaço em branco.

## 8. Arquivos alterados/criados

- **Novo** `start/dados/src/funcs/pokemon/battle/npcBattle.js` — motor de
  batalha de equipe contra NPC.
- **Novo** `start/dados/src/funcs/pokemon/canvas/arenaThemes.js` — metadados
  dos 12 temas de arena.
- **Novo** `start/test/npc-team-battle.test.mjs`,
  `start/test/gym-battle-balance.test.mjs`.
- **Novo** `docs/COMBATE_GINASIO_2_0.md` (este arquivo).
- Alterado `start/dados/src/funcs/pokemon/core/database.js` — migração da
  tabela `npc_battles` + índice.
- Alterado `start/dados/src/funcs/pokemon/battle/gym.js` — novas funções
  `startGymChallenge`, `resolveGymBattleOutcome`, `startEliteFourChallenge`,
  `resolveEliteBattleOutcome`, `startChampionChallenge`,
  `resolveChampionBattleOutcome`, `resolveNpcTeamBattleOutcome`. As funções
  antigas (`challengeGym`, `simulateGymBattle`, `challengeEliteFour`) foram
  **mantidas intactas** (não removidas), mas não são mais chamadas pelo
  fluxo padrão.
- Alterado `start/dados/src/funcs/pokemon/canvas/pokemonCard.js` —
  `generateBattleScreen` ganhou suporte a `arenaTheme`/`battleMode`/
  `teamCounts`, 100% compatível com as chamadas existentes.
- Alterado `start/dados/src/funcs/pokemon/commands/handler.js` — nova função
  `sendNpcTeamBattleScreen`; `cmdGym` reescrito para o fluxo interativo;
  ramos condicionais adicionados em `cmdAttack`, `cmdSwitch`, `cmdFlee`,
  `cmdUseItemInBattle`, `cmdBattle` e no `case 'trocar'` do dispatcher (para
  reconhecer uma batalha de equipe NPC ativa); botão "⚔️ DESAFIAR ELITE
  FOUR" adicionado em `sendInteractiveGymMenu` quando as 8 badges já foram
  conquistadas.

### 8.1 Correção de integridade (snapshot real / isolamento de sessão — seção 2.6)

- Alterado `start/dados/src/funcs/pokemon/core/database.js` — colunas novas
  `player_snapshot` e `snapshot_applied` em `npc_battles`.
- Alterado `start/dados/src/funcs/pokemon/battle/npcBattle.js` — snapshot
  completo (stats/HP/status/PP/tipos/slot) congelado em `startNpcTeamBattle`;
  `getLivePlayerMon` removido; `getAlivePartyMembers`,
  `isAwaitingPlayerSwitch`, `computeSurvivorCounts`, `performPlayerMove`,
  `performSwitch` passaram a ler exclusivamente `playerSnapshot`;
  `resolveNpcAction` deixou de escrever na tabela `pokemon` (usa
  `applySnapshotStatusTick`, reimplementação pura do tick de status); nova
  função `applyFinalSnapshotToDatabase` (aplicação final idempotente); nova
  função exportada `getSnapshotPokemon`; `claimVictoryReward` ganhou o
  parâmetro `grantFn` (transação atômica).
- Alterado `start/dados/src/funcs/pokemon/battle/gym.js` —
  `resolveGymBattleOutcome`/`resolveEliteBattleOutcome`/
  `resolveChampionBattleOutcome` passam a concessão de recompensa como
  `grantFn` de `claimVictoryReward`, em vez de chamá-la separadamente depois
  do `claim`.
- Alterado `start/dados/src/funcs/pokemon/commands/handler.js` — novo guard
  `blockIfNpcBattleActive` aplicado no topo de `cmdCurar`, `cmdGuardar`,
  `cmdLider`, `cmdSell`, `cmdTrade`, `cmdDonate`, `cmdEvolve`, `cmdSintese`;
  novo mecanismo de anti-clique-antigo (`buildBattleActionToken`,
  `extractBattleActionToken`, `resolveBattleActionArgs`) usado por
  `cmdAttack`/`cmdSwitch` e nos IDs dos botões de `sendNpcTeamBattleScreen`
  (que também passou a montar a tela de batalha e a lista de troca
  exclusivamente a partir do snapshot, nunca de `getParty`/`getPokemonById`).
  Um pequeno conjunto de helpers (`blockIfNpcBattleActive`,
  `buildBattleActionToken`, `extractBattleActionToken`,
  `resolveBattleActionArgs`, `sendNpcTeamBattleScreen`, `cmdAttack`,
  `cmdSwitch`, `cmdCurar`) passou a ser exportado **apenas para permitir
  teste direto** sem passar por `handlePokemonCommand` (que registra um
  `setInterval` permanente via `initPokemon` e travaria os testes offline).
- **Novo** `start/test/npc-battle-session-isolation.test.mjs`,
  `start/test/npc-battle-handler-guards.test.mjs`.

## 9. Pendências / limitações conhecidas (não implementado nesta entrega)

- **Assets de arena por tema**: os 12 temas têm paleta e nome de arquivo
  candidato, mas nenhuma imagem nova foi desenhada/enviada — hoje todos caem
  no gradiente da paleta (ou na arena clássica). Basta publicar
  `arena_<tema>.png` em `dados/midias/pokemon/biomapokemon/` quando os
  assets existirem; nenhum código precisa mudar.
- **Itens em combate PvE** (incluindo revive): desabilitados por decisão
  documentada (seção 4), não implementados.
- **XP individual por Pokémon** ao vencer Ginásio/Elite/Campeão: o fluxo novo
  concede XP/PokéCoins ao treinador (como antes), mas não foi reimplementada
  a distribuição de XP para o Pokémon vencedor especificamente (o sistema
  antigo fazia isso para o líder). Pendente — não bloqueia o núcleo.
  Recomendação: ao resolver, chamar `addPokemonExp(session.player_active_id,
  trainerExp)` em `resolveGymBattleOutcome`/`resolveEliteBattleOutcome`/
  `resolveChampionBattleOutcome`.
- **Teste automatizado de renderização visual** (`generateBattleScreen` com
  `arenaTheme`): coberto apenas indiretamente (a função de resolução de tema
  é testada isoladamente); não há teste que renderize e valide o PNG em si,
  porque isso exigiria o módulo nativo `canvas` no ambiente de teste. Testes
  manuais no WhatsApp (seção 10) cobrem essa lacuna.
- **Batalha Ranqueada**: apenas o contrato documentado (seção 6); zero código
  de execução.
- **Resumo automático** de uma batalha de Ginásio ativa a partir de
  `!atacar`/`!trocar` sem contexto antigo de PvP: já implementado (o branch
  condicional cuida disso). O que falta é um comando de "status" dedicado
  (hoje, basta chamar de novo `!ginasio`, `!atacar` ou `!trocar` sem
  argumentos para ver a tela atual).

## 10. Checklist de teste manual no WhatsApp

1. `!ginasio` → menu deve listar os 8 ginásios com 🔒/✅ corretos.
2. Escolher um ginásio não conquistado → deve abrir a tela de batalha com
   imagem (ou texto, se a imagem falhar) e botões ATACAR/TROCAR/ITENS/
   DESISTIR.
3. Atacar repetidamente até o 1º Pokémon do líder desmaiar → mensagem
   "enviou [Pokémon]!" e a luta continua contra o 2º Pokémon do time.
4. Deixar o próprio Pokémon ativo desmaiar com 2+ reservas vivas → deve
   pedir troca manual (botão TROCAR) e bloquear "atacar" até escolher.
5. Deixar cair restando exatamente 1 reserva viva → troca automática com
   aviso.
6. Vencer o ginásio → badge nova deve aparecer em `!badges`; PokéCoins/XP
   creditados uma única vez mesmo reenviando o botão de vitória/clicando de
   novo.
7. Perder o ginásio (time fraco de propósito) → `!badges` deve mostrar as
   badges anteriores intactas; tentar o mesmo ginásio de novo deve mostrar
   "RECARGA DO LÍDER" por ~2 horas; outros ginásios continuam acessíveis.
8. Usar `!fugir` em uma batalha de Ginásio → encerra sem recompensa, sem
   mexer em badges.
9. Com as 8 badges, `!ginasio` deve mostrar o botão "⚔️ DESAFIAR ELITE FOUR";
   ao usar, a arena deve usar o tema dourado (Elite Four) e, no 4º membro
   (Lance), o tema de dragão.
10. Vencer a Elite Four completa → deve liberar o desafio do Campeão
    automaticamente na sequência.
11. Durante qualquer uma dessas batalhas, confirmar que `!batalhar @alguém`
    (PvP) e `!pknpc épico/lendário` (PvE de 1 Pokémon) continuam funcionando
    normalmente fora delas, e que tentar usá-los enquanto uma batalha de
    Ginásio está ativa apenas reexibe a tela do Ginásio (sem iniciar duas
    lutas ao mesmo tempo).
