# Deploy in-place no servidor oficial — 2026-11-08

Servidor: Nyqo/Reviactyl `c08e8c22` ("gameverse", node Oracle SP).
Coleta feita somente por leitura, via API do painel (sessão logada no Chrome).
Nenhum arquivo do servidor foi alterado.

## Fase A — estado encontrado

### Servidor

| Item | Valor |
|---|---|
| Estado | `offline` (parado por kim em 2026-11-08 00:22 BRT, SIGINT limpo) |
| Imagem | `ghcr.io/ptero-eggs/yolks:nodejs_20` |
| Startup | `${CMD2} && ${CMD1}` com `CMD1=npm start`, `CMD2` vazio |
| Limites | memória/disco/CPU ilimitados; **backups do painel = 0** (indisponível) |
| Disco usado | ~17,7 GB (espaço livre real do host não é exposto pela API) |

### Onde o código antigo roda

Direto na raiz `/home/container`, sem nenhum deployer:

- `package.json` (start = `node dados/src/.scripts/start.js`), `package-lock.json`, `bootstrap.js`, `node_modules/`
- `dados/src/` (código), `dados/midias/`, `dados/media/`, `dados/logs/`
- `biomapokemon/`, `dadospokeapi/`
- avulsos: `gameverse.zip` (3,04 GB, 2026-09-17), `hiro_audit_20261104.cjs`, `hiro_reset_20261104.cjs`, `restaurar_kyogre_taff.mjs`

**Não existem** `/home/container/.gameverse-node-production` nem `/home/container/.gameverse-production`.
Portanto não há chave de deploy, `.env` persistente, mirror Git nem sessão no layout esperado pelos entrypoints Python.

### Estado (dados)

| Caminho | Conteúdo |
|---|---|
| `dados/database/` | 49 arquivos na raiz (~164 MB) + pastas `backups, dono, grupos, mlbb_cache, parcerias, pokemon, qr-code, quiz, tmp, users` |
| `dados/database/pokemon/pokemon.db` | 426.725.376 B + `-wal` 4.181.832 B + `-shm` 32.768 B (2026-11-08) |
| `dados/database/qr-code/` | 1.695 arquivos (~2,1 MB), última escrita 2026-11-08 03:22Z |
| `dados/src/config.json` | 517 B; chaves: nomedono, numerodono, nomebot, prefixo, lidowner, apikey, mercadopago_public_key, mercadopago_access_token, mercadopago_client_id, mercadopago_client_secret (sem `debug`) |
| `.env` | **não existe** no servidor |

Maiores JSONs: quiz_scores (3,0 MB), userContext (2,4 MB), economy (1,0 MB), pix_payments (0,9 MB), jid_lid_cache (0,9 MB), indicacoes_dados (0,6 MB), relationships (0,4 MB).

### Backup já existente

`/home/container/dados/archive-2026-11-08T032404Z.tar.gz` — 4.900.174.451 B.
Criado por kim às 00:26 BRT com o bot **já parado** (compress de `dados/database`), e baixado por kim depois disso.
Kim também baixou `pokemon.db`, `-wal` e `-shm` individualmente às 00:36–00:38.

### Divergências com o plano

1. O servidor não usa `ptero_node_entry.py` nem `node_autodeploy.py`; roda `npm start` direto na raiz.
2. Nenhum dos pré-requisitos dos entrypoints existe (chave de deploy, `.env`, `.gameverse-*`).
3. A imagem é Node; a presença de `python3`, `git` e `ssh` no container ainda não foi confirmada.
4. O painel não tem shell: comandos (hash, `integrity_check`, git, `npm ci`) só rodam ligando o container com outro Startup.
5. O backup nativo do painel está desativado (limite 0).
6. Não há `.env` no oficial: as credenciais R2 precisam vir de outra fonte.

## Fase de manutenção (autorizada pelo dono) — resultados

Startup original, registrado antes de qualquer mudança: `${CMD2} && ${CMD1}`, `CMD1=npm start`, `CMD2=` (vazio), imagem `yolks:nodejs_20`.
Cópia no servidor: `.gv-backups/20261108T041014Z/startup-anterior.txt`.
Durante a manutenção, `CMD1` apontou para scripts que não carregam o bot (`.gv-maint/probe.mjs`, `maint1.mjs`, `maint2.mjs`).
Ao final ficou em `node /home/container/.gv-maint/maint2.mjs`, que é inerte: tem marcador de execução única e sai na hora.

Container: Node 20.20.2, `git`, `python3`, `sqlite3`, `tar`, `openssl`; **sem `ssh`** (não dá para fazer git por SSH/deploy key).
Disco: 110 GB livres. `dados/database` tem 2.860 arquivos e 6,35 GB, dos quais 4,88 GB são `backups/`.

| Verificação | Resultado |
|---|---|
| Hashes do trio SQLite | idênticos aos informados pelo dono (`22d64ea9…`, `09ed2580…`, `194d278e…`) |
| `integrity_check` (cópia) | `ok`: 22 tabelas, 30 índices, 1.189.935 linhas, trainers 506, pokemon 14.215 |
| JSONs | 2.679/2.679 com parse OK (1.695 do `qr-code`); 0 vazios, 0 inválidos |
| Backup A (`gameverse-dados-20261108T041014Z.tar.gz`) | 336.741.348 B, 1.084 arquivos, sha256 `09ccb085…7e4a`; extraído e conferido arquivo a arquivo + `integrity_check=ok` |
| Backup B (`gameverse-credenciais-20261108T041014Z.tar.gz.gvenc`) | 783.806 B, sha256 `a46021a5…f96b`; `qr-code` (1.695) + `config.json` + `.env`; RSA-4096-OAEP + AES-256-GCM |
| Release `74168c2` | `.gameverse-node-production/releases/74168c2…`, `npm ci` OK (417 pacotes, cache `91d64de48413035472cf`), nativos OK |
| Migrations (cópia) | `integrity_check=ok`; nenhuma tabela perdeu linhas; +3 tabelas (`npc_battles`, `profile_jid_aliases`, `trade_sessions`), +2 colunas (`pokemon.type1/type2`); HP de 37 Shedinja corrigido para 1 |
| Testes do refactor | 131 passaram, 0 falharam |
| Produção depois da manutenção | os 2.860 hashes conferem (`ALLMATCH`) |

Local dos backups: `/home/container/.gv-backups/20261108T041014Z/` (com `MANIFESTO.txt` e arquivos `.sha256`).
A chave privada do backup B fica só no PC do dono: `C:\Users\erikt\.gameverse-secrets\backup-credenciais-rsa.pem`.

### R2 — bloqueio antes de gravar

- Bucket: `pokeplex`. Prefixos: `avatars, backups, bootstrap, brincadeiras, cenarios, cosmetics, feedback, legacy-data, legacy-media, menus, ping`.
- `legacy-media/`: 5.828 objetos (645 MB) no layout `legacy-media/start/...`, que é o do refactor.
- **`backups/gameverse/` já tem 168 snapshots horários, o mais recente às 04:00 de hoje.** O oficial está parado desde 00:22. O Gameverse Teste (`104b97d6`) está online há 79 h e é o provável autor.
- Se o oficial gravar no mesmo prefixo, a rotação de um apaga os backups do outro (72 contra 168), e os snapshots de teste e produção ficam misturados.
- O conector Cloudflare disponível é de outra conta (o bucket `pokeplex` retorna 404), então não foi possível confirmar se o bucket é privado.
- Nada foi gravado no R2.

## Etapa 2 — prefixo R2, cópia externa e preparo do cutover

### `BACKUP_R2_PREFIX` (`start/dados/src/funcs/pokemon/core/backup.js`)

- O prefixo é normalizado (barras, sem `/` inicial e com `/` final). São rejeitados: prefixo vazio, `.`, `..` e caracteres de controle.
- Sem a variável, vale o padrão legado `backups/gameverse/`, só para compatibilidade.
- `BACKUP_ENVIRONMENT=official` exige exatamente `backups/gameverse-oficial/`; qualquer outro valor bloqueia o upload.
- Upload, listagem e rotação usam o mesmo prefixo resolvido. A listagem é paginada.
- A rotação só apaga `bot_full_backup_*.tar.gz` diretos do prefixo e ignora qualquer outra chave que a listagem devolva.
- O upload usa `IfNoneMatch: '*'` (nunca sobrescreve) e grava a metadata `environment`.
- Nova flag `BACKUP_SCHEDULER_ENABLED`, com padrão `true`. No oficial está `false` até a privacidade do bucket ser confirmada.
- Testes: `start/test/backup-r2-prefix.test.mjs` (8). Suíte completa: **139 passaram, 0 falharam**. Syntax check OK.

### `.env` oficial (somente nomes)

`R2_ENDPOINT_URL, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET, BACKUP_R2_ENABLED=false, BACKUP_R2_PREFIX=backups/gameverse-oficial/, BACKUP_ENVIRONMENT=official, BACKUP_SCHEDULER_ENABLED=false, BACKUP_MAX_R2=72, BACKUP_MAX_LOCAL=24, OPENCODE_API_KEY`

A `OPENCODE_API_KEY` foi copiada do código antigo do oficial: está escrita em `ia.js`, `astra.js` e `mlbb_draft.js`, com o mesmo valor nos três. O refactor lê essa chave do ambiente.

### Cópia externa (Fase B concluída)

Pasta: `C:\Users\erikt\.gameverse-backups\20261108T041014Z\` (ACL restrita ao usuário).

| Verificação | Resultado |
|---|---|
| Backup A | sha256 OK; 1.084 arquivos listados e extraídos; 1.084/1.084 hashes conferem com o manifesto |
| Backup B | sha256 OK; decifrado e autenticado em memória (1.695 `qr-code` + `config.json` + `.env`); continua criptografado no disco |
| Chave privada | somente em `C:\Users\erikt\.gameverse-secrets\` (ACL: só o usuário); nada disso está no Git |

### Sincronização R2 no boot

`legacy-media/` (5.828 objetos) e `legacy-data/` (5.874) restauram só `start/dadospokeapi/`, `start/dados/midias`, `start/dados/media` e `start/biomapokemon`.
Nenhuma chave aponta para `dados/database`, `config.json`, `qr-code` ou `.env`.

### BLOQUEIO: o oficial tem código que o refactor não tem

Arquivos enviados direto ao servidor oficial depois da cópia do refactor (2026-10-21):

| Arquivo no oficial | Último envio | No refactor |
|---|---|---|
| `funcs/utils/gameverseTransmission.js` | 2026-11-08 00:07 | **falta** |
| `funcs/assets/gameverse/transmissao.webp` (+ `funcs/assets/gameverse.zip`) | 2026-11-07 | **falta** |
| `funcs/eleicoes.js`, `funcs/eleicoesCanvas.js`, `menus/menuEleicoes.js` (+ `funcs/assets.zip`) | 2026-10-25 | **falta** |
| `index.js`, `connect.js`, `menus/menudono.js` | 2026-11-07/08 | existem, conteúdo não comparado |
| `funcs/pokemon/core/database.js`, `transmissionStickers.js`, `pokedono.js`, `handler.js` | 2026-11-01..05 | existem, conteúdo não comparado |

Fazer o cutover agora tiraria do ar a "Transmissão Gameverse" (ativa no último log do oficial) e as Eleições.

## Etapa 3 — porte das funcionalidades do oficial

A comparação foi feita por hash, arquivo a arquivo, de todo o `dados/src` do oficial contra a base do refactor (`ae067d3`, cópia de 2026-10-21), com as quebras de linha normalizadas.
Resultado: 13 arquivos alterados e 16 adicionados no oficial.
As cópias usadas na comparação ficaram fora do Git, em `C:\Users\erikt\.gameverse-backups\oficial-codigo-20261108\`.

| Mudança no oficial | Situação no refactor |
|---|---|
| Transmissão GameVerse (`!tm` com módulo novo, `!testemsgg`, cache em `connect.js`, menu do dono) | **portado**. `domains/broadcast/gameverseTransmissionHandler.js` + `funcs/utils/gameverseTransmission.js`; o `case 'tm'` saiu do `legacyDispatcher` |
| Figurinha `transmissao.webp` | **R2**: `legacy-media/start/dados/src/funcs/assets/gameverse/transmissao.webp` (sha256 `374ac647…`). Restaurada no boot; se faltar, busca sob demanda; sem ela, nenhum aviso é publicado |
| `!perfume` (`funcs/perfume`, menus Downloads/Ferramentas) | **portado**. `domains/utility/perfumeHandler.js`; logo (`legacy-media`, `7e0d25d3…`) e catálogo (`legacy-data`, `c106f2b9…`) no R2 |
| Relógio dos PokéPets retomado a cada boot (`pausePetTimersAfterOfflinePeriod`) | **portado**. Substitui o `pet_clock_fix_2026_10_18`. Altera só `last_tick` e não faz nada se for chamado de novo no mesmo instante |
| Degradação de pets legados e reset de streak **pausados** | **portado** (mesmas linhas e comentários do oficial) |
| Pedido do código de pareamento após 3,5 s | **portado** (`connect.js`) |
| `ia.js`: `GROQ_MODEL` via ambiente, cabeçalho `x-opencode-session`, prompt da Shaltear simplificado | **portado**; a chave continua só no `.env` |
| Indicações: cancelada não bloqueia novo código | **portado** para o SQLite do refactor (`status IN ('pending','valid')`) |
| `testemsg` (figurinhas de Pokébola) | já existia no refactor |
| Mega Raid: HP = máx(70.000, fórmula × 2,7) | **não portado**: fica a regra do refactor (70.000 no Nv.150 + 1.000/nível), confirmada pelo dono em 2026-11-08 |
| Texto de `already_referred` | o refactor mantém o seu texto (sistema de indicações redesenhado) |
| Eleições (`eleicoes.js`, `menuEleicoes.js`, 19 aliases) | **removido** por decisão do dono (evento encerrado) |
| `astra.js`, `mlbb_draft.js` | só diferiam pela chave escrita no código; o refactor lê do `.env` |

Paridade de comandos: dos 1.856 `case` do `index.js` oficial, o refactor tem todos, exceto as 19 aliases das Eleições.

Estado das novas funções: a Transmissão e o Perfume só guardam estado em memória (caches e travas).
Pets e indicações ficam no banco (`dados/database`), já coberto pelo backup.
Nada é gravado dentro do release.

### Modo canário (primeiro boot só nos grupos de teste)

`start/dados/src/utils/canaryMode.js`, ativado pela variável `GAMEVERSE_CANARY_CHATS` no `.env`. Com ela definida:

- mensagens de qualquer outro chat são ignoradas;
- envios e ações para outros chats são descartados no socket. Isso inclui crons, spawns, avisos de aluguel e transmissões, que resolvem sem erro para não acionar o `autoRestarter`;
- `groupFetchAllParticipating` devolve só os grupos de teste;
- o dono (`numerodono`/`lidowner` do config) é liberado automaticamente.

Grupos de teste (JIDs confirmados pelo nome no banco e no WhatsApp Web do dono):

| Grupo | JID |
|---|---|
| Testebot 1 | `120363415078596727@g.us` |
| Testebot 2 | `120363430268605172@g.us` |
| Testebot 3 | `120363413607619020@g.us` |

Para sair do canário, remova a linha do `.env` e reinicie.

Testes: 181 no total. 174 passaram e 0 falharam; os 7 do entrypoint rodam só em Linux e são executados no servidor.

### Pendências de segurança

1. **Rotacionar a `OPENCODE_API_KEY`** depois do cutover. Ela ficou escrita em `ia.js`, `astra.js` e `mlbb_draft.js` no servidor oficial. Hoje está só no `.env`.
2. **As chaves Groq continuam escritas em `ia.js`, `astra.js` e `mlbb_draft.js` no repositório** (já estavam antes deste porte). Recomenda-se movê-las para o `.env` e rotacioná-las.

## Notas sobre o autobackup R2 do refactor

`start/dados/src/funcs/pokemon/core/backup.js`: snapshot horário em `.tar.gz` de `dados/database`, enviado para `backups/gameverse/` no R2. Retenção de 24 locais e 168 no R2. **Exclui `qr-code/`**.
Exige `R2_ENDPOINT_URL`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET` (`BACKUP_R2_ENABLED` é ligado por padrão).
O pacote `tar` usado por ele não é dependência direta em `start/package.json` (vem transitivo, `tar@7.5.22` no lockfile).

## Lançamento — 2026-11-08

- **Canário:** 02:35, só Testebot 1–3. Depois de 2 h 15 min offline, a fila de mensagens atrasou as primeiras respostas em cerca de 11 min; em seguida o bot respondeu em tempo real. O dono aprovou os testes.
- **Trava geral dos PokéPets** (`b4a5c70`): enquanto `system_settings.pet_decay_paused` for diferente de `'0'`, nenhum PokéPet perde status, gera XP passivo ou morre. O `pet.js` foi aplicado também no release em execução (sha256 `b1ee6bf0…`).
- **Lançamento geral:** 02:53. O dono removeu `GAMEVERSE_CANARY_CHATS` e ligou `BACKUP_R2_ENABLED` e `BACKUP_SCHEDULER_ENABLED`.
- **Primeiro backup R2:** `backups/gameverse-oficial/bot_full_backup_2026-11-08_05-53-02.tar.gz` (343.695.583 B, metadata `environment=official`). Os 168 objetos de `backups/gameverse/` continuam intactos.
- **Startup em produção:** `CMD1=node /home/container/.gameverse-node-production/entry.mjs`, `CMD2=` vazio. Release `b49b46c` + `pet.js` de `b4a5c70`.

### Rollback (código antigo preservado por pelo menos 24 h)

1. Stop.
2. `CMD1=npm start`.
3. Start.

Usa o mesmo banco (`dados/database`), a mesma sessão (`qr-code`) e o mesmo `config.json`. O código antigo ignora as tabelas e colunas novas.

### Pendências

- Remover o código antigo depois de 24 h de testes, com autorização explícita do dono.
- Destravar os PokéPets quando o dono decidir (`pet_decay_paused = '0'`).
- Rotacionar a `OPENCODE_API_KEY` e as chaves Groq.
- Publicar um release limpo a partir do `main` atual no próximo deploy.

## 2026-11-09 — deploy do `main` e remoção do código antigo

**Por que os commits novos não chegavam ao servidor:** o entrypoint oficial roda um release fixo (`.gameverse-node-production/current-release`) e não busca o GitHub. O container não tem `ssh`, e o deploy automático por HTTPS com token ainda não foi configurado.

**Deploy de `7341a4c`:** os 13 arquivos alterados desde `b49b46c` foram gravados no release em execução, com sha256 conferido arquivo a arquivo. O commit implantado está em `releases/b49b46c…/DEPLOYED_COMMIT`. Testes locais: 197; 188 passaram, 0 falharam, 9 pulados (só Linux).

Conteúdo dos 4 commits novos:
- Elite Four (nv. 90–96, HP ×1,8) e Campeão (nv. 100, HP ×2,0) com IA de chefe.
- `!pokedono resetliga`, que pede confirmação.
- `start/limpar-chaves.mjs`, script **manual** que apaga as chaves E2EE (sender-key, pre-key, session, app-state). Usar só com o bot parado.

**Sessão WhatsApp:** em 09/11, `qr-code` tinha 823 arquivos (eram 1.695 em 08/11). Alguém usou a limpeza de chaves entre um dia e outro. `creds.json` está intacto (mesmo número). Os avisos `SessionError: No sessions` passam conforme as sessões são renegociadas.

**Código antigo removido (autorizado pelo dono):**
- Raiz: `bootstrap.js`, `package*.json`, `node_modules/`, `biomapokemon/`, `dadospokeapi/`, `tmp/`, `gameverse.zip`, `hiro_*.cjs`, `restaurar_kyogre_taff.mjs`.
- `dados/src/`: `.scripts/`, `funcs/`, `menus/`, `utils/`, `connect.js`, `index.js`.
- Cópia local (sem `config.json` e sem segredos): `C:\Users\erikt\.gameverse-backups\codigo-antigo-20261109\`.

**Mantidos:**
- `dados/src/config.json` (em uso pelo bot novo, via link do release) e `client_secret`.
- `dados/database`, `dados/logs`, `dados/media`, `dados/midias`, `dados/archive-2026-11-08T032404Z.tar.gz`.
- `.gameverse-node-production`, `.gv-backups`, `.gv-maint`, `.npm`, `.cache`.

**Rollback a partir de agora:** `npm start` deixou de existir.
- Voltar código: apontar `current-release` para outro release em `releases/` e reiniciar.
- Voltar dados: restaurar os backups (R2 `backups/gameverse-oficial/` ou `.gv-backups/`).
