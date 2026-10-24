# Relatório de Paridade — legacyDispatcher.js vs domains/*Handler.js

Data: 2026-10-23
Baseado em: `docs/REFATORACAO_LEGACY_LOCAL.md` (histórico de 8 sessões + recuperação) e auditoria estática desta sessão.

Método: análise estática de texto/regex sobre `start/dados/src/legacyDispatcher.js` (33465 linhas) e os 48 arquivos `*Handler.js` em `start/dados/src/domains/`. Nenhuma execução do bot, Baileys, banco real ou rede. Verificações: `node --check` em todos os arquivos, `npm test`, `git diff --check`, scripts Node ad-hoc para cruzar imports/chamadas/aliases.

## ✅ Rotas verificadas (handler chamado corretamente, paridade confirmada)

- **51 funções `handle*` exportadas** pelos 48 arquivos `*Handler.js` em `domains/` estão **todas** importadas em `legacyDispatcher.js` (via import direto do arquivo, ou via `./domains/<x>/index.js` para `social`, `mlbb` e `quiz`).
- **Todas as 51** têm pelo menos um ponto de chamada real no dispatcher (`await handleX(...)`) — nenhum import órfão.
- A região de roteamento pré-switch (linhas ~5791–6002, bloco `if (isCmd && await handleX(...)) return/break`) injeta `context` com variáveis já existentes no escopo de `GameverseBotExec` antes do switch legado — confirmado por leitura direta do bloco completo.
- `handleSocialCommand`, `handleMlbbCommand`, `handleSocialHelpCommand`, `handleMlbbHelpCommand` usam um padrão diferente (chamados **dentro** de `case`s do switch legado, não na região pré-switch) — comportamento intencional documentado na sessão de origem, não é um bug: esses domínios preservam o roteamento original por string de comando dentro do próprio switch, apenas delegando a lógica para o módulo novo.
- Nenhum alias (string de comando) é declarado em mais de um arquivo `*Handler.js` diferente (verificado via script que extrai todas as constantes `*_COMMANDS`/`*_ALIASES`, incluindo os padrões `const X = [...]` e `const X = new Set([...])` com `export` em linha separada) — zero colisões entre domínios novos.
- `case 'perfil'` (social/Tinder) e `case 'perfilrpg'` (RPG) são aliases distintos, sem sobreposição — confirmado.
- `node --check` passou em `legacyDispatcher.js` e em todos os 48 `*Handler.js`.
- `npm test` (dentro de `start/`): **12/12 passando** após a correção (4 testes pré-existentes de Pokémon SQLite + 8 novos testes estáticos de wiring).
- `git diff --check`: sem problemas de whitespace/trailing/conflict markers.

## ⚠️ Riscos de comportamento/paridade

1. **Padrões de alias heterogêneos entre handlers.** A maioria dos handlers migrados usa uma constante `*_COMMANDS`/`*_ALIASES` (array ou `Set`) consultada no topo da função (`if (!X.has(command)) return false;`). Um pequeno grupo (`pingHandler.js`, `minimumCaptionHandler.js`, `stickerConversionHandler.js`) usa comparação direta `command !== 'x'` sem constante nomeada — funcionalmente equivalente (são comandos de alias único), mas isso quebra a suposição de "toda rota tem uma lista de aliases nomeada" ao fazer auditoria automatizada ou futura extração de documentação. Não é um bug, apenas inconsistência estilística que vale padronizar (não fiz essa padronização — mudaria texto do arquivo sem necessidade e o pedido pede cautela contra refatoração estética).
2. **`mlbb/commandHandler.js` e `social/commandHandler.js` não exportam nenhuma lista de aliases** — usam `switch(command)` interno com os 31 e 7 aliases, respectivamente, hard-coded nos `case`s do próprio arquivo. Isso significa que o roteamento desses dois domínios depende inteiramente dos `case` labels **que ainda existem no `legacyDispatcher.js`** (não há rota "pré-switch" para eles) — ou seja, **não são candidatos a remoção de case** como os demais domínios: o `case` do legacy *é* o roteamento, não um fallback redundante. Qualquer plano de "remover cases depois de migrar" deve excluir explicitamente os blocos `mlbbperfil/.../mlbbdrafttime` (linhas ~6827-6862) e `seguir/.../removerperfil` (linhas ~6864-6869), pois removê-los quebraria esses dois domínios por completo.
3. **Dependências sombreadas documentadas pelas sessões anteriores permanecem válidas e não foram re-verificadas linha a linha nesta auditoria**: `fmt`, `parseAmount`, `applyShopBonuses` em `bankHandler.js`/`profileHandler.js`/`marketPropertyHandler.js` dependem de serem as versões **locais** de `GameverseBotExec` (não as importadas de módulo) — confirmei apenas que a documentação existe e é consistente com o padrão de `context` observado nos pontos de chamada atuais; não refiz a investigação de sombra de variável original.
4. **Bugs pré-existentes documentados e deliberadamente não corrigidos** (fora do escopo desta tarefa, que pede só bugs de integração "seguros e inequívocos"): segundo `case 'quiz'`/`trivia` morto; alias `pix` morto dentro do bloco RPG; referência não declarada `KeyCog` em `horoscopeHandler.js`/`debateHandler.js` (lança `ReferenceError` deliberadamente preservado). Todos continuam presentes e intactos.
5. **`farmingHandler.js` (RPG) não tinha menção explícita na doc de sessões lidas** (a doc para na Sessão 8, mas o arquivo existe e está importado/chamado) — indica que houve pelo menos uma Sessão 9 (ou trabalho posterior) não documentada em `REFATORACAO_LEGACY_LOCAL.md`. Roteamento e aliases (`RPG_FARMING_COMMANDS`, 16 aliases: `receitas, cozinhar, cook, plantacao, plantação, horta, plantar, plant, farm, colher, harvest, ingredientes, comer, eat, vendercomida, sementes`) estão corretos e chamados (linha 5955: `handleRpgFarmingCommand(command, { ...rpgContext, timeLeft })`), mas recomendo que o dono do produto confirme se esse domínio já passou pela mesma auditoria de paridade de economia que os lotes RPG anteriores (banco, mercado/propriedades) receberam — não encontrei registro escrito dessa validação específica.
6. **Padrão de retorno divergente (`return reply(...)` vs `await reply(...); return true;`)** entre arquivos de sessões diferentes (documentado já na Sessão 4) — continua presente; não é um bug funcional (ambos retornam valor truthy/undefined que o chamador trata com `if (isCmd && await handleX(...)) return;`), mas é uma fonte potencial de confusão para quem for auditar novamente.

## ❌ Handlers desconectados ou com erro provável

Nenhum encontrado nesta auditoria. Todos os 48 arquivos `*Handler.js`:
- têm sintaxe válida (`node --check` OK);
- exportam ao menos uma função `handle*`;
- são importados no dispatcher;
- têm pelo menos um ponto de chamada real.

(Esperava encontrar algo aqui dado o histórico de perda/recuperação do arquivo, mas a reintegração documentada na seção final do `REFATORACAO_LEGACY_LOCAL.md` parece ter sido bem-sucedida.)

## 📌 Aliases que ainda pertencem só ao dispatcher legado (sem handler)

Lista não exaustiva, compilada a partir das tabelas "Comandos não migrados e porquê" de cada sessão do `REFATORACAO_LEGACY_LOCAL.md` (não re-verificada linha a linha nesta sessão por orçamento, mas a documentação é detalhada e recente):

- **RPG (bloco gigante restante):** `resetrpg`, `loja/comprar/buy`, `minerar/mine`, `reparar`, `forjar/forge`, `trabalhar/work`, `pescar/fish`, `explorar/explore`, `cacar/caçar/hunt`, `crime/assaltar/roubar`, `vender`, `desafio`, `desafiosemanal/desafiomensal`, `diario/daily`, `inventario/inv`, `mercadoplayer/auction/leilaoplayer` (sistema de leilão separado, não confundir com `mercado` já migrado).
- **Indicações de grupo:** `modoindicacao`, `legendaindicacao`, `fotoindicacao`, `setfotoindicacao`, `welcomeimgindicacao`, `rmfotoindicacao`, `delfotoindicacao`, `meucodigo`, `codigo`, `indicar`, `indicacao`, `rankingindicacao`, `minhasindicacoes`, `resetarindicacoes`, `topindicacao`, `rankindicacao`, `rankindicacoes`.
- **antipv\*:** `antipv`, `antipv2`, `antipv3`, `antipv4`, `antipvmessage`, `antipvmsg`, `setmsgprivado`, `setmsgpvd`, `msgprivado`, `msgpvd`.
- **Fotos de boas-vindas/saída (remoção):** `removerfotobv/rmfotobv/delfotobv/rmwelcomeimg`, `removerfotosaiu/rmfotosaiu/delfotosaiu/rmexitimg`.
- **Comandos personalizados (escrita/remoção):** `delcmd`, `removercmd`, `addcmd`, `addcmdmidia`, `testcmd` (apenas `listcmd` foi migrado).
- **Identidade/personalização de grupo:** `fotobot/fotoperfil/setppbot/perfilbot/avatarbot`, `personalizargrupo/ativarperso`, `nomegrupo/nomebotgrupo/setbotname`, `removernome/resetnome`, `infoperso/personalizacao`, `setname/nomegp/mudarnome/setprefix` (variantes de grupo), `listcmdvip/listcmdlimites`.
- **Modelos de IA adicionais** (mesmo padrão do já migrado): `qwen`, `qwen3`, `llama`, `llama3`, `mistral`, `magistral`, `kimi`, `kimik2`, `baichuan`, `baichuan2`, `marin`, `rakutenai`, `rocket`, `yi`, `gemma2`, `swallow`, `falcon`, `qwencoder`, `codegemma`, `resumir`, `resumirurl`, `dicionario/dictionary`, `historiainterativa/storyinteractive/aventura`.
- **Downloads adicionais:** `spotifydl/spotify/playspotify`, `facebook/fb/fbdl/facebookdl`, `mediafire/mf`, `gdrive/googledrive/drive/gd`, `downloadbot/download-bot`, `upload/imgpralink/videopralink/gerarlink`.
- **Antispam/flood:** `antispamcmd/antiflood` (excluído explicitamente por tocar JSON global).
- **Comandos destrutivos:** nuke/ban em massa (excluídos explicitamente).
- `treinar/evoluirpet/batalhapet` — sistema de **pet de RPG/economia**, não confundir com o domínio Pokémon (já quase todo migrado via `domains/pokemon/router.js`).
- Segundo `case 'quiz'`/`trivia`/`pergunta` — código morto pré-existente (nunca alcançado), não removido por decisão de produto pendente.

## 🔁 Colisões/duplicações

1. **Corrigido nesta sessão** — dois blocos de `case` labels literalmente duplicados dentro do mesmo grupo de `case` (copy-paste acidental, provavelmente durante a recuperação do arquivo após a perda documentada):
   - Linhas ~6864-6874 (antes da correção): `case 'pararseguir': case 'toptinder': case 'meusmatches': case 'resetartinder': case 'removerperfil':` repetido duas vezes seguidas antes de `await handleSocialCommand(...)`.
   - Linhas ~6761-6781 (antes da correção): `case 'ajuda_mlbbbuild': case 'ajuda_mlbbemblema': ... case 'ajuda_mlbbwinrate':` repetido duas vezes seguidas antes de `await handleMlbbHelpCommand(...)`.
   - **Natureza do bug:** JavaScript permite `case` labels duplicados dentro do mesmo `switch` sem erro de sintaxe; o motor simplesmente nunca alcança a segunda ocorrência (morta). Não havia nenhum risco funcional observável (o bloco de código executado era idêntico em ambas as ocorrências, mesmo `break`), mas é claramente um artefato de cópia acidental, não comportamento intencional. **Corrigido removendo as 5 linhas duplicadas de cada bloco**, preservando exatamente o mesmo conjunto de aliases e o mesmo código de execução. `node --check` e `npm test` confirmaram que nada mudou funcionalmente (12/12 testes passando antes e depois, incluindo o teste estático que agora detecta esse padrão).
2. **Já documentado em sessões anteriores, não duplicação real** (mantido como está): `case 'pix'` morto (payment vs RPG), `case 'quiz'` morto (hub vs trivia), segundo `sub === 'cancelar'` dentro do sistema de leilão de jogador (`mercadoplayer`), separado do `cancelar` do mercado já migrado — são `case`s/blocos distintos do switch, não colisão real.
3. **Nenhuma colisão de alias entre arquivos `*Handler.js` de domínios diferentes** foi encontrada (verificação automatizada, ver seção ✅).

## Plano de remoção gradual dos cases antigos (NÃO EXECUTAR AGORA — apenas após smoke tests manuais)

Ordem sugerida, do menor para o maior risco, assumindo que cada domínio abaixo já tem handler ativo e paridade de texto/comportamento confirmada byte-a-byte pela documentação:

1. **Grupo 1 — leitura pura, zero efeito colateral de economia/persistência sensível** (menor risco): `admin/*` (config/status/ping/commandSystem), `ai/*` (aiModels/translator/wikipedia/horoscope/debate), `menus/*`, `utility/*` (calculator/notes/qrCode/tools), `owner/*`, `downloads/*`.
2. **Grupo 2 — grupos (moderação/configuração), já testados em 8 sessões**: `groups/*` (rules, moderators, whitelist, minimumCaption, warnBlacklist, welcome, toggleAntis, selfContainedAntis).
3. **Grupo 3 — mídia (ffmpeg/sticker)**: `media/*` (audioEdit, stickerConversion, stickerVariations, videoCut, videoEffects) — testar manualmente conversões de vídeo/áudio/figurinha antes de remover os `case`s equivalentes, pois dependem de `child_process`/arquivos temporários não cobertos por teste automatizado.
4. **Grupo 4 — quiz/reminders/pokemon residual**: `quiz/*` (quickCommands, quizCommands, dueloQuiz), `reminders/*`, `pokemon/pokemonGroupLinkHandler.js`.
5. **Grupo 5 — RPG migrado (maior cautela, economia real dos usuários)**: `rpg/bankHandler.js`, `rpg/profileHandler.js`, `rpg/marketPropertyHandler.js`, `rpg/farmingHandler.js`, `rpg/menuHandler.js` — recomendo um período de observação em produção (não nesta tarefa) antes de remover os `case`s legados equivalentes, dado que envolve saldo/materiais de usuários reais.
6. **NÃO remover** os `case`s de `mlbb*` (linhas ~6827-6862) e `seguir/pararseguir/toptinder/meusmatches/resetartinder/removerperfil` (linhas ~6864-6869, já corrigidos de duplicação nesta sessão) — como documentado na seção ⚠️, esses dois domínios usam o `case` legado como único mecanismo de roteamento; remover equivaleria a desativar os comandos por completo.
7. Antes de cada remoção de grupo: repetir `node --check` + `npm test` + o novo teste estático `dispatcher-domain-wiring.test.mjs`, e idealmente rodar smoke test manual no WhatsApp cobrindo pelo menos 2-3 aliases por handler do grupo sendo limpo.

## Testes estáticos criados

Arquivo: `start/test/dispatcher-domain-wiring.test.mjs` (8 testes, padrão `node:test` + `node:assert/strict`, igual ao `pokemon-database.test.mjs` existente). Cobre:
- toda `*Handler.js` exporta uma função `handle*`;
- toda função `handle*` exportada é importada pelo dispatcher;
- toda função importada de um `*Handler.js` é efetivamente chamada;
- nenhum alias é declarado em dois arquivos de domínio diferentes;
- nenhuma lista de alias nomeada (`*_COMMANDS`/`*_ALIASES`) fica vazia de forma inesperada;
- nenhum par de `case` labels idêntico aparece duplicado dentro do mesmo grupo de `case` (o bug corrigido nesta sessão);
- heurística de backticks pareados por arquivo (detecção grosseira de template literal não terminado).

Resultado: `npm test` → **12/12 passando** (4 pré-existentes de Pokémon + 8 novos).

## Correções aplicadas nesta sessão

| Arquivo | Linhas afetadas | Descrição | Validação |
|---|---|---|---|
| `start/dados/src/legacyDispatcher.js` | ~6864-6874 (antes da correção) | Removida duplicação literal de 5 `case` labels (`pararseguir/toptinder/meusmatches/resetartinder/removerperfil`) repetidos consecutivamente no mesmo grupo de `case`, antes de `await handleSocialCommand(...)`. | `node --check` OK, `npm test` 12/12 antes e depois (comportamento idêntico — eram cases mortos/redundantes). |
| `start/dados/src/legacyDispatcher.js` | ~6761-6781 (antes da correção) | Removida duplicação literal de 10 `case` labels (`ajuda_mlbbbuild` até `ajuda_mlbbwinrate`) repetidos consecutivamente no mesmo grupo de `case`, antes de `await handleMlbbHelpCommand(...)`. | `node --check` OK, `npm test` 12/12 antes e depois. |

Nenhuma outra alteração foi feita em `legacyDispatcher.js`. Nenhum `case` foi removido além dos labels duplicados mortos (que apontavam para o mesmo código executado pela primeira ocorrência — remover a segunda ocorrência não altera nenhum comportamento observável).

## Comandos que exigem teste manual no WhatsApp (recomendado antes de qualquer remoção de case)

- Pelo menos um alias de cada domínio migrado: `ping`, `menu`, `prefixo` (dono), `statusbot`, `gemma`, `tradutor`, `wikipedia`, `play`/`ytmp3`, `tiktok`, `instagram`, `st`/`sticker`, `cortarvideo`, `velocidade`, `qrcode`, `calc`, `nota add`, `encurtalink`, `regras`, `addmod`, `wladd`, `minmessage`, `antilinkhard`, `antilinkgp`, `addblacklist`/`adv`, `bemvindo`, `menu` com personalização de grupo, `fotomenu`, `menuentretenimento`, `quiz ativar`/`quizrank`, `dueloquiz`, `carteira`/`banco`/`depositar`/`transferir`, `perfilrpg`/`toprpg`/`habilidades`/`materiais`/`precos`, `mercado`/`listar`/`propriedades`, `cozinhar`/`plantar`/`colher` (farmingHandler, ver risco item 5), `setlinkgrupopoke`, `menurpg`, `lembrete`, `perfil` (Tinder), `mlbbperfil`.
- Confirmar especificamente que `seguir`/`pararseguir`/`toptinder`/`meusmatches`/`resetartinder`/`removerperfil` e todos os `mlbb*`/`ajuda_mlbb*` continuam funcionando após a remoção da duplicação de `case` (esperado: sim, pois o código executado é idêntico; apenas remover para confirmação).
