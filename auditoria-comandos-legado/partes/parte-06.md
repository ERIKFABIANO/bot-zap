# Catálogo — C0251 a C0300

Parte do inventário estático. Consulte README e REGRAS-GLOBAIS antes de interpretar permissões e condições.

# C0251 — !listnoprefix

---
**Comando(s):** `!listnoprefix` / `!listnopref`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````


**Resposta:**

Envio em index.js:19085 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:19092 — `reply`:

````javascript
reply("📜 Nenhum comando sem prefixo definido.")
````

Envio em index.js:19098 — `reply`:

````javascript
reply(responseText)
````

Envio em index.js:19101 — `reply`:

````javascript
reply("Ocorreu um erro ao listar comandos sem prefixo 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 19093:
````javascript
responseText = `📜 *Comandos Sem Prefixo do Grupo ${groupName}*\n\n`
````

Linha 19095:
````javascript
fullCommand = item.fixedParams ? `${item.command} ${item.fixedParams}` : item.command
````

Linha 19096:
````javascript
responseText += `${index + 1}. Mensagem: ${item.trigger}\n   Comando: ${fullCommand}\n`
````



### Retorno de loadNoPrefixCommands — [start/dados/src/utils/database.js:2623](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2623>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
19085: se (!isOwner)
19092: se (noPrefixCommands.length === 0)
````
Barreiras locais de papel/contexto:

index.js:19085
````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````

**Local:** [index.js:19082](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:19082>) até linha 19103.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'listnoprefix':
      case 'listnopref':
        try {
          if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
          // Otimização: Cache de comandos sem prefixo
          const noPrefixCommands = await optimizer.memoize(
            `noprefix:${from}`,
            () => Promise.resolve(loadNoPrefixCommands()),
            10000 // 10 segundos
          );
          if (noPrefixCommands.length === 0) return reply("📜 Nenhum comando sem prefixo definido.");
          let responseText = `📜 *Comandos Sem Prefixo do Grupo ${groupName}*\n\n`;
          noPrefixCommands.forEach((item, index) => {
            const fullCommand = item.fixedParams ? `${item.command} ${item.fixedParams}` : item.command;
            responseText += `${index + 1}. Mensagem: ${item.trigger}\n   Comando: ${fullCommand}\n`;
          });
          await reply(responseText);
        } catch (e) {
          console.error('Erro no comando listnoprefix:', e);
          await reply("Ocorreu um erro ao listar comandos sem prefixo 💔");
        }
        break;
````

### Funções vinculadas

- [loadNoPrefixCommands — start/dados/src/utils/database.js:2623](../funcoes/F01329.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`optimizer.memoize`, `Promise.resolve`, `noPrefixCommands.forEach`, `console.error`


# C0252 — !delnoprefix

---
**Comando(s):** `!delnoprefix` / `!delnopref`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````


**Resposta:**

Envio em index.js:19107 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:19108 — `reply`:

````javascript
reply(`Por favor, forneça o número do comando sem prefixo a ser removido. Ex: ${groupPrefix}delnoprefix 1`)
````

Envio em index.js:19116 — `reply`:

````javascript
reply(`❌ Número inválido. Use ${groupPrefix}listnoprefix para ver a lista.`)
````

Envio em index.js:19121 — `reply`:

````javascript
reply(`🗑️ Comando sem prefixo removido:\nMensagem: ${removed.trigger}\nComando: ${removed.command}`)
````

Envio em index.js:19123 — `reply`:

````javascript
reply("😥 Erro ao remover o comando sem prefixo. Tente novamente!")
````

Envio em index.js:19127 — `reply`:

````javascript
reply("Ocorreu um erro ao remover comando sem prefixo 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 19109:
````javascript
index = parseInt(q) - 1
````

Linha 19111:
````javascript
noPrefixCommands = await optimizer.memoize(
            `noprefix:${from}`,
            () => Promise.resolve(loadNoPrefixCommands()),
            10000 // 10 segundos
          )
````

Linha 19117:
````javascript
removed = noPrefixCommands.splice(index, 1)[0]
````



### Retorno de loadNoPrefixCommands — [start/dados/src/utils/database.js:2623](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2623>)

### Retorno de saveNoPrefixCommands — [start/dados/src/utils/database.js:2629](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2629>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
19107: se (!isOwner)
19108: se (!q || isNaN(parseInt(q)))
19116: se (index < 0 || index >= noPrefixCommands.length)
19118: se (saveNoPrefixCommands(noPrefixCommands))
````
Barreiras locais de papel/contexto:

index.js:19107
````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````

**Local:** [index.js:19104](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:19104>) até linha 19129.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'delnoprefix':
      case 'delnopref':
        try {
          if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
          if (!q || isNaN(parseInt(q))) return reply(`Por favor, forneça o número do comando sem prefixo a ser removido. Ex: ${groupPrefix}delnoprefix 1`);
          const index = parseInt(q) - 1;
          // Otimização: Cache de comandos sem prefixo
          const noPrefixCommands = await optimizer.memoize(
            `noprefix:${from}`,
            () => Promise.resolve(loadNoPrefixCommands()),
            10000 // 10 segundos
          );
          if (index < 0 || index >= noPrefixCommands.length) return reply(`❌ Número inválido. Use ${groupPrefix}listnoprefix para ver a lista.`);
          const removed = noPrefixCommands.splice(index, 1)[0];
          if (saveNoPrefixCommands(noPrefixCommands)) {
            // Invalida cache após salvar
            optimizer.clearStatic(`noprefix:${from}`);
            await reply(`🗑️ Comando sem prefixo removido:\nMensagem: ${removed.trigger}\nComando: ${removed.command}`);
          } else {
            await reply("😥 Erro ao remover o comando sem prefixo. Tente novamente!");
          }
        } catch (e) {
          console.error('Erro no comando delnoprefix:', e);
          await reply("Ocorreu um erro ao remover comando sem prefixo 💔");
        }
        break;
````

### Funções vinculadas

- [loadNoPrefixCommands — start/dados/src/utils/database.js:2623](../funcoes/F01329.md)
- [saveNoPrefixCommands — start/dados/src/utils/database.js:2629](../funcoes/F01330.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`isNaN`, `parseInt`, `optimizer.memoize`, `Promise.resolve`, `noPrefixCommands.splice`, `optimizer.clearStatic`, `console.error`


# C0253 — !addalias

---
**Comando(s):** `!addalias`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````


**Resposta:**

Envio em index.js:19132 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:19133 — `reply`:

````javascript
reply(`Por favor, forneça o apelido e o comando separados por /. Ex: ${groupPrefix}addalias h/hidetag\nVocê pode incluir parâmetros fixos no comando!`)
````

Envio em index.js:19136 — `reply`:

````javascript
reply("Formato inválido. Use: apelido/comando [parâmetros]")
````

Envio em index.js:19139 — `reply`:

````javascript
reply(`O apelido "${alias.trim()}" já está em uso.`)
````

Envio em index.js:19151 — `reply`:

````javascript
reply(`✅ Apelido adicionado!\nApelido: ${groupPrefix}${alias.trim()}\nComando: ${groupPrefix}${targetCommand}`)
````

Envio em index.js:19153 — `reply`:

````javascript
reply("😥 Erro ao salvar o apelido. Tente novamente!")
````

Envio em index.js:19157 — `reply`:

````javascript
reply("Ocorreu um erro ao adicionar apelido 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 19135:
````javascript
targetCommand = commandParts.join('/').trim()
````



### Retorno de loadCommandAliases — [start/dados/src/utils/database.js:2642](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2642>)

### Retorno de normalizar — [start/dados/src/utils/helpers.js:215](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:215>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 216:
````javascript
return '';
````

### Retorno de saveCommandAliases — [start/dados/src/utils/database.js:2648](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2648>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
19132: se (!isOwner)
19133: se (!q || !q.includes('/'))
19136: se (!alias.trim() || !targetCommand)
19138: se (aliases.some(item => item.alias === normalizar(alias.trim())))
19150: se (saveCommandAliases(aliases))
````
Barreiras locais de papel/contexto:

index.js:19132
````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````

**Local:** [index.js:19130](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:19130>) até linha 19159.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'addalias':
        try {
          if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
          if (!q || !q.includes('/')) return reply(`Por favor, forneça o apelido e o comando separados por /. Ex: ${groupPrefix}addalias h/hidetag\nVocê pode incluir parâmetros fixos no comando!`);
          const [alias, ...commandParts] = q.split('/');
          const targetCommand = commandParts.join('/').trim();
          if (!alias.trim() || !targetCommand) return reply("Formato inválido. Use: apelido/comando [parâmetros]");
          const aliases = loadCommandAliases();
          if (aliases.some(item => item.alias === normalizar(alias.trim()))) {
            return reply(`O apelido "${alias.trim()}" já está em uso.`);
          }
          const commandWords = targetCommand.split(' ');
          const baseCommand = normalizar(commandWords[0]);
          const fixedParams = commandWords.slice(1).join(' ');
          
          aliases.push({
            alias: normalizar(alias.trim()),
            command: baseCommand,
            fixedParams: fixedParams || ''
          });
          if (saveCommandAliases(aliases)) {
            await reply(`✅ Apelido adicionado!\nApelido: ${groupPrefix}${alias.trim()}\nComando: ${groupPrefix}${targetCommand}`);
          } else {
            await reply("😥 Erro ao salvar o apelido. Tente novamente!");
          }
        } catch (e) {
          console.error('Erro no comando addalias:', e);
          await reply("Ocorreu um erro ao adicionar apelido 💔");
        }
        break;
````

### Funções vinculadas

- [loadCommandAliases — start/dados/src/utils/database.js:2642](../funcoes/F01331.md)
- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)
- [saveCommandAliases — start/dados/src/utils/database.js:2648](../funcoes/F01332.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.includes`, `q.split`, `commandParts.join('/').trim`, `commandParts.join`, `alias.trim`, `aliases.some`, `targetCommand.split`, `commandWords.slice(1).join`, `commandWords.slice`, `aliases.push`, `console.error`


# C0254 — !listalias

---
**Comando(s):** `!listalias`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````


**Resposta:**

Envio em index.js:19162 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:19164 — `reply`:

````javascript
reply("📜 Nenhum apelido de comando definido.")
````

Envio em index.js:19170 — `reply`:

````javascript
reply(responseText)
````

Envio em index.js:19173 — `reply`:

````javascript
reply("Ocorreu um erro ao listar apelidos 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 19165:
````javascript
responseText = `📜 *Apelidos de Comandos do Grupo ${groupName}*\n\n`
````

Linha 19167:
````javascript
fullCommand = item.fixedParams ? `${item.command} ${item.fixedParams}` : item.command
````

Linha 19168:
````javascript
responseText += `${index + 1}. Apelido: ${groupPrefix}${item.alias}\n   Comando: ${groupPrefix}${fullCommand}\n`
````



### Retorno de loadCommandAliases — [start/dados/src/utils/database.js:2642](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2642>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
19162: se (!isOwner)
19164: se (aliases.length === 0)
````
Barreiras locais de papel/contexto:

index.js:19162
````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````

**Local:** [index.js:19160](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:19160>) até linha 19175.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'listalias':
        try {
          if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
          const aliases = loadCommandAliases();
          if (aliases.length === 0) return reply("📜 Nenhum apelido de comando definido.");
          let responseText = `📜 *Apelidos de Comandos do Grupo ${groupName}*\n\n`;
          aliases.forEach((item, index) => {
            const fullCommand = item.fixedParams ? `${item.command} ${item.fixedParams}` : item.command;
            responseText += `${index + 1}. Apelido: ${groupPrefix}${item.alias}\n   Comando: ${groupPrefix}${fullCommand}\n`;
          });
          await reply(responseText);
        } catch (e) {
          console.error('Erro no comando listaliases:', e);
          await reply("Ocorreu um erro ao listar apelidos 💔");
        }
        break;
````

### Funções vinculadas

- [loadCommandAliases — start/dados/src/utils/database.js:2642](../funcoes/F01331.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`aliases.forEach`, `console.error`


# C0255 — !delalias

---
**Comando(s):** `!delalias`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````


**Resposta:**

Envio em index.js:19178 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:19179 — `reply`:

````javascript
reply(`Por favor, forneça o número do apelido a ser removido. Ex: ${groupPrefix}delalias 1`)
````

Envio em index.js:19182 — `reply`:

````javascript
reply(`❌ Número inválido. Use ${groupPrefix}listaliases para ver a lista.`)
````

Envio em index.js:19185 — `reply`:

````javascript
reply(`🗑️ Apelido removido:\nApelido: ${groupPrefix}${removed.alias}\nComando: ${groupPrefix}${removed.command}`)
````

Envio em index.js:19187 — `reply`:

````javascript
reply("😥 Erro ao remover o apelido. Tente novamente!")
````

Envio em index.js:19191 — `reply`:

````javascript
reply("Ocorreu um erro ao remover apelido 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 19180:
````javascript
index = parseInt(q) - 1
````

Linha 19181:
````javascript
aliases = loadCommandAliases()
````

Linha 19183:
````javascript
removed = aliases.splice(index, 1)[0]
````



### Retorno de loadCommandAliases — [start/dados/src/utils/database.js:2642](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2642>)

### Retorno de saveCommandAliases — [start/dados/src/utils/database.js:2648](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2648>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
19178: se (!isOwner)
19179: se (!q || isNaN(parseInt(q)))
19182: se (index < 0 || index >= aliases.length)
19184: se (saveCommandAliases(aliases))
````
Barreiras locais de papel/contexto:

index.js:19178
````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````

**Local:** [index.js:19176](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:19176>) até linha 19193.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'delalias':
        try {
          if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
          if (!q || isNaN(parseInt(q))) return reply(`Por favor, forneça o número do apelido a ser removido. Ex: ${groupPrefix}delalias 1`);
          const index = parseInt(q) - 1;
          const aliases = loadCommandAliases();
          if (index < 0 || index >= aliases.length) return reply(`❌ Número inválido. Use ${groupPrefix}listaliases para ver a lista.`);
          const removed = aliases.splice(index, 1)[0];
          if (saveCommandAliases(aliases)) {
            await reply(`🗑️ Apelido removido:\nApelido: ${groupPrefix}${removed.alias}\nComando: ${groupPrefix}${removed.command}`);
          } else {
            await reply("😥 Erro ao remover o apelido. Tente novamente!");
          }
        } catch (e) {
          console.error('Erro no comando delalias:', e);
          await reply("Ocorreu um erro ao remover apelido 💔");
        }
        break;
````

### Funções vinculadas

- [loadCommandAliases — start/dados/src/utils/database.js:2642](../funcoes/F01331.md)
- [saveCommandAliases — start/dados/src/utils/database.js:2648](../funcoes/F01332.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`isNaN`, `parseInt`, `aliases.splice`, `console.error`


# C0256 — !addcmd

---
**Comando(s):** `!addcmd` / `!adicionarcmd`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````


**Resposta:**

Envio em index.js:19198 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:19209 — `reply`:

````javascript
reply(addcmdHelp)
````

Envio em index.js:19217 — `reply`:

````javascript
reply(`❌ Já existe um comando com o gatilho "${trigger}".\nUse ${groupPrefix}delcmd ${trigger} para removê-lo primeiro.`)
````

Envio em index.js:19246 — `reply`:

````javascript
reply(`✅ Comando personalizado criado!\n\n*Gatilho:* ${trigger}\n*Resposta:* ${responseText.substring(0, 100)}${responseText.length > 100 ? '...' : ''}${flagsStr}${usageStr}\n\n_Digite "${trigger}" para testar!_`)
````

Envio em index.js:19248 — `reply`:

````javascript
reply('❌ Erro ao salvar o comando personalizado.')
````

Envio em index.js:19252 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao adicionar comando personalizado.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 19200:
````javascript
allTokens = q.trim().split(/ +/)
````

Linha 19201:
````javascript
trigger = allTokens.shift()
````

Linha 19203:
````javascript
parsed = parseCustomCommandMeta(allTokens)
````

Linha 19204:
````javascript
settings = parsed.settings || {}
````

Linha 19205:
````javascript
responseText = parsed.rest.join(' ')
````

Linha 19206:
````javascript
addcmdHelp = `📝 *Como usar o comando addcmd:*\n\n*Adicionar texto:*\n${groupPrefix}addcmd <comando> [meta...] <resposta>\n\n*Adicionar mídia:*\n${groupPrefix}addcmdmidia <comando> [meta...] (respondendo uma mídia)\n\n*Metatags / Flags suportadas:*\n• [owner] — Somente o dono do bot pode usar\n• [admin] — Somente admins do grupo podem usar (somente em grupos)\n• [group] — Restrito a grupos\n• [private] — Restrito ao privado\n• [param:type:name:required] — Parâmetro posicional (informe type e name).\n• [param:type:name:rest] — Define que o parâmetro captura o resto da mensagem (último parâmetro).\n• [param:type:name:min=1:max=10:default=5] — Números com limites e valor padrão.\n• [param:regex:name:pattern=^\\\d+$] — Validação por regex.\n• [param:enum:name:enum=a|b|c] — Valor deve ser um dos listados (enum).\n\n*Placeholders (na resposta):*\n• {prefixo} - Prefixo do bot\n• {nomedono} - Nome do dono\n• {numerodono} - Número do dono\n• {nomebot} - Nome do bot\n• {user} - Nome do usuário\n• {grupo} - Nome do grupo\n• {groupdesc} - Descrição do grupo (se existir)\n• {velocidade} ou {speed} - Latência do bot em segundos\n• {1}, {2}, ... - Argumentos por posição (1-based)\n• {args} ou {all} - Todos os argumentos\n\n*Exemplos:*\n• Texto simples:\n${groupPrefix}addcmd saudacao [param:string:name:required] [admin] Olá {name}! Bem-vindo ao {grupo}!\n• Parâmetro numérico com min/max:\n${groupPrefix}addcmd roll [param:number:count:required:min=1:max=100] Sorteando {count} vezes...\n• Parâmetro enum (apenas valores permitidos):\n${groupPrefix}addcmd cor [param:enum:color:required:enum=red|green|blue] Você escolheu {color}.\n• Parâmetro rest (captura texto com espaços):\n${groupPrefix}addcmd bio [param:string:description:rest:optional] Novo perfil: {description}\n• Regex validation (PIN de 4 dígitos):\n${groupPrefix}addcmd pin [param:regex:pin:required:pattern=^\\\d{4}$] PIN configurado: {pin}\n• Parâmetro booleano (aceita true/false/yes/no):\n${groupPrefix}addcmd allow [param:boolean:enabled:optional] Status: {enabled}\n• Edição de comando:\n${groupPrefix}edcmd saudacao [param:string:name:required] Olá {name}! (altera resposta e meta do comando existente)\n• Mídia com legenda e parâmetro:\n${groupPrefix}addcmdmidia logo [private] [param:string:filename:optional] (responder uma imagem com legenda que aceita {filename})\n\n*Formato de execução dos parâmetros (quando definidos em múltiplos):*\n• Use separadores: "/" ou "|" ou espaço.\n• Exemplo de execução: ${groupPrefix}meucomando valor1/valor2 ou ${groupPrefix}meucomando valor1 | valor2 ou ${groupPrefix}meucomando valor1 valor2.\n• Se o comando foi criado com: ${groupPrefix}addcmd nomecmd <[sla:required]/[sla2:required]>, para executar: ${groupPrefix}nomecmd abc/123 que preencherá {sla} com abc e {sla2} com 123.`
````

Linha 19226:
````javascript
usage = buildUsageFromParams(trigger, settings.params || [])
````

Linha 19239:
````javascript
flagList = []
````

Linha 19244:
````javascript
flagsStr = flagList.length ? `\n*Flags:* ${flagList.join(', ')}` : ''
````

Linha 19245:
````javascript
usageStr = usage ? `\n*Uso:* ${usage}` : ''
````



### Retorno de parseCustomCommandMeta — [start/dados/src/utils/helpers.js:1010](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:1010>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1187:
````javascript
return { settings, rest };
````

Montagem dos retornos:

Linha 1011:
````javascript
settings = {
    ownerOnly: false,
    adminOnly: false,
    context: 'both', // 'group' | 'private' | 'both'
    params: [], // { name, required, type }
    placeholders: {}
  }
````

Linha 1019:
````javascript
rest = []
````

### Retorno de normalizar — [start/dados/src/utils/helpers.js:215](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:215>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 216:
````javascript
return '';
````

### Retorno de findCustomCommand — [start/dados/src/utils/database.js:2377](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2377>)

### Retorno de loadCustomCommands — [start/dados/src/utils/database.js:2341](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2341>)

### Retorno de buildUsageFromParams — [start/dados/src/utils/helpers.js:1190](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:1190>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1201:
````javascript
return `${trigger}${parts.length ? ' ' + parts.join(' ') : ''}`;
````

Montagem dos retornos:

Linha 1192:
````javascript
parts = params.map(p => {
    const type = (p.type || 'string');
    const rest = p.rest ? '...' : '';
    const def = typeof p.default !== 'undefined' ? `=${p.default}` : '';
    const minMax = (typeof p.min !== 'undefined' || typeof p.max !== 'undefined') ? `:${p.min || ''}-${p.max || ''}` : '';
    const enumList = Array.isArray(p.enum) && p.enum.length ? `:${p.enum.join('|')}` : '';
    const core = `${p.name}:${type}${rest}${def}${minMax}${enumList}`;
    return p.required ? `<${core}>` : `[${core}]`;
  })
````

Linha 1193:
````javascript
type = (p.type || 'string')
````

Linha 1194:
````javascript
rest = p.rest ? '...' : ''
````

Linha 1195:
````javascript
def = typeof p.default !== 'undefined' ? `=${p.default}` : ''
````

Linha 1196:
````javascript
minMax = (typeof p.min !== 'undefined' || typeof p.max !== 'undefined') ? `:${p.min || ''}-${p.max || ''}` : ''
````

Linha 1197:
````javascript
enumList = Array.isArray(p.enum) && p.enum.length ? `:${p.enum.join('|')}` : ''
````

Linha 1198:
````javascript
core = `${p.name}:${type}${rest}${def}${minMax}${enumList}`
````

### Retorno de saveCustomCommands — [start/dados/src/utils/database.js:2351](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2351>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
19198: se (!isOwner)
19208: se (!responseText && !quotedMessageContent)
19216: se (existingCmd)
19236: se (saveCustomCommands(commands))
19240: se (settings.ownerOnly)
19241: se (settings.adminOnly)
19242: se (settings.context === 'group')
19243: se (settings.context === 'private')
````
Barreiras locais de papel/contexto:

index.js:19198
````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````

**Local:** [index.js:19195](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:19195>) até linha 19254.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'addcmd':
      case 'adicionarcmd':
        try {
          if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
          
          const allTokens = q.trim().split(/ +/);
          const trigger = allTokens.shift();
          // parse meta tokens like [admin], [owner], [group], [private], [param:name:required]
          const parsed = parseCustomCommandMeta(allTokens);
          const settings = parsed.settings || {};
          const responseText = parsed.rest.join(' ');
          const addcmdHelp = `📝 *Como usar o comando addcmd:*\n\n*Adicionar texto:*\n${groupPrefix}addcmd <comando> [meta...] <resposta>\n\n*Adicionar mídia:*\n${groupPrefix}addcmdmidia <comando> [meta...] (respondendo uma mídia)\n\n*Metatags / Flags suportadas:*\n• [owner] — Somente o dono do bot pode usar\n• [admin] — Somente admins do grupo podem usar (somente em grupos)\n• [group] — Restrito a grupos\n• [private] — Restrito ao privado\n• [param:type:name:required] — Parâmetro posicional (informe type e name).\n• [param:type:name:rest] — Define que o parâmetro captura o resto da mensagem (último parâmetro).\n• [param:type:name:min=1:max=10:default=5] — Números com limites e valor padrão.\n• [param:regex:name:pattern=^\\\d+$] — Validação por regex.\n• [param:enum:name:enum=a|b|c] — Valor deve ser um dos listados (enum).\n\n*Placeholders (na resposta):*\n• {prefixo} - Prefixo do bot\n• {nomedono} - Nome do dono\n• {numerodono} - Número do dono\n• {nomebot} - Nome do bot\n• {user} - Nome do usuário\n• {grupo} - Nome do grupo\n• {groupdesc} - Descrição do grupo (se existir)\n• {velocidade} ou {speed} - Latência do bot em segundos\n• {1}, {2}, ... - Argumentos por posição (1-based)\n• {args} ou {all} - Todos os argumentos\n\n*Exemplos:*\n• Texto simples:\n${groupPrefix}addcmd saudacao [param:string:name:required] [admin] Olá {name}! Bem-vindo ao {grupo}!\n• Parâmetro numérico com min/max:\n${groupPrefix}addcmd roll [param:number:count:required:min=1:max=100] Sorteando {count} vezes...\n• Parâmetro enum (apenas valores permitidos):\n${groupPrefix}addcmd cor [param:enum:color:required:enum=red|green|blue] Você escolheu {color}.\n• Parâmetro rest (captura texto com espaços):\n${groupPrefix}addcmd bio [param:string:description:rest:optional] Novo perfil: {description}\n• Regex validation (PIN de 4 dígitos):\n${groupPrefix}addcmd pin [param:regex:pin:required:pattern=^\\\d{4}$] PIN configurado: {pin}\n• Parâmetro booleano (aceita true/false/yes/no):\n${groupPrefix}addcmd allow [param:boolean:enabled:optional] Status: {enabled}\n• Edição de comando:\n${groupPrefix}edcmd saudacao [param:string:name:required] Olá {name}! (altera resposta e meta do comando existente)\n• Mídia com legenda e parâmetro:\n${groupPrefix}addcmdmidia logo [private] [param:string:filename:optional] (responder uma imagem com legenda que aceita {filename})\n\n*Formato de execução dos parâmetros (quando definidos em múltiplos):*\n• Use separadores: "/" ou "|" ou espaço.\n• Exemplo de execução: ${groupPrefix}meucomando valor1/valor2 ou ${groupPrefix}meucomando valor1 | valor2 ou ${groupPrefix}meucomando valor1 valor2.\n• Se o comando foi criado com: ${groupPrefix}addcmd nomecmd <[sla:required]/[sla2:required]>, para executar: ${groupPrefix}nomecmd abc/123 que preencherá {sla} com abc e {sla2} com 123.`;
          
          if (!responseText && !quotedMessageContent) {
            return reply(addcmdHelp);
          }
          
          const normalizedTrigger = normalizar(trigger).replace(/\s+/g, '');
          
          // Verificar se já existe
          const existingCmd = findCustomCommand(normalizedTrigger);
          if (existingCmd) {
            return reply(`❌ Já existe um comando com o gatilho "${trigger}".\nUse ${groupPrefix}delcmd ${trigger} para removê-lo primeiro.`);
          }
          
          // Otimização: Cache de comandos personalizados
          const commands = await optimizer.memoize(
            `customcmds:${from}`,
            () => Promise.resolve(loadCustomCommands()),
            10000 // 10 segundos
          );
          const usage = buildUsageFromParams(trigger, settings.params || []);
          commands.push({
            id: Date.now().toString(),
            trigger: normalizedTrigger,
            response: responseText,
            createdAt: new Date().toISOString(),
            createdBy: sender
          , settings: settings, usage: usage
          });
          
          if (saveCustomCommands(commands)) {
            // Invalida cache após salvar
            optimizer.clearStatic(`customcmds:${from}`);
            const flagList = [];
            if (settings.ownerOnly) flagList.push('Dono');
            if (settings.adminOnly) flagList.push('Admin');
            if (settings.context === 'group') flagList.push('Grupo');
            if (settings.context === 'private') flagList.push('Privado');
            const flagsStr = flagList.length ? `\n*Flags:* ${flagList.join(', ')}` : '';
            const usageStr = usage ? `\n*Uso:* ${usage}` : '';
            await reply(`✅ Comando personalizado criado!\n\n*Gatilho:* ${trigger}\n*Resposta:* ${responseText.substring(0, 100)}${responseText.length > 100 ? '...' : ''}${flagsStr}${usageStr}\n\n_Digite "${trigger}" para testar!_`);
          } else {
            await reply('❌ Erro ao salvar o comando personalizado.');
          }
        } catch (e) {
          console.error('Erro no comando addcmd:', e);
          await reply("❌ Ocorreu um erro ao adicionar comando personalizado.");
        }
        break;
````

### Funções vinculadas

- [parseCustomCommandMeta — start/dados/src/utils/helpers.js:1010](../funcoes/F01419.md)
- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)
- [findCustomCommand — start/dados/src/utils/database.js:2377](../funcoes/F01317.md)
- [loadCustomCommands — start/dados/src/utils/database.js:2341](../funcoes/F01314.md)
- [buildUsageFromParams — start/dados/src/utils/helpers.js:1190](../funcoes/F01420.md)
- [saveCustomCommands — start/dados/src/utils/database.js:2351](../funcoes/F01315.md)
- [normalizeParamName — start/dados/src/utils/helpers.js:1237](../funcoes/F01423.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim().split`, `q.trim`, `allTokens.shift`, `parsed.rest.join`, `normalizar(trigger).replace`, `optimizer.memoize`, `Promise.resolve`, `commands.push`, `Date.now().toString`, `Date.now`, `new Date().toISOString`, `optimizer.clearStatic`, `flagList.push`, `flagList.join`, `responseText.substring`, `console.error`


# C0257 — !edcmd

---
**Comando(s):** `!edcmd` / `!editcmd`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````


**Resposta:**

Envio em index.js:19259 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:19260 — `reply`:

````javascript
reply(`❌ Forneça o gatilho do comando a ser editado. Ex: ${groupPrefix}edcmd saudacao [param:name:required] Nova resposta aqui`)
````

Envio em index.js:19263 — `reply`:

````javascript
reply(`❌ Forneça o gatilho do comando a ser editado.`)
````

Envio em index.js:19266 — `reply`:

````javascript
reply(`❌ Comando ${trigger} não encontrado.`)
````

Envio em index.js:19286 — `reply`:

````javascript
reply(`✅ Comando atualizado: ${trigger}\n*Uso:* ${updatedCmd.usage}`)
````

Envio em index.js:19288 — `reply`:

````javascript
reply('❌ Erro ao salvar edição do comando.')
````

Envio em index.js:19291 — `reply`:

````javascript
reply('❌ Não foi possível localizar o comando para editar.')
````

Envio em index.js:19295 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao editar o comando.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 19261:
````javascript
allTokens = q.trim().split(/ +/)
````

Linha 19262:
````javascript
trigger = allTokens.shift()
````

Linha 19264:
````javascript
normalizedTrigger = normalizar(trigger).replace(/\s+/g, '')
````

Linha 19265:
````javascript
existingCmd = findCustomCommand(normalizedTrigger)
````

Linha 19270:
````javascript
updatedCmd = { ...existingCmd }
````



### Retorno de normalizar — [start/dados/src/utils/helpers.js:215](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:215>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 216:
````javascript
return '';
````

### Retorno de findCustomCommand — [start/dados/src/utils/database.js:2377](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2377>)

### Retorno de parseCustomCommandMeta — [start/dados/src/utils/helpers.js:1010](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:1010>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1187:
````javascript
return { settings, rest };
````

Montagem dos retornos:

Linha 1011:
````javascript
settings = {
    ownerOnly: false,
    adminOnly: false,
    context: 'both', // 'group' | 'private' | 'both'
    params: [], // { name, required, type }
    placeholders: {}
  }
````

Linha 1019:
````javascript
rest = []
````

### Retorno de buildUsageFromParams — [start/dados/src/utils/helpers.js:1190](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:1190>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1201:
````javascript
return `${trigger}${parts.length ? ' ' + parts.join(' ') : ''}`;
````

Montagem dos retornos:

Linha 1192:
````javascript
parts = params.map(p => {
    const type = (p.type || 'string');
    const rest = p.rest ? '...' : '';
    const def = typeof p.default !== 'undefined' ? `=${p.default}` : '';
    const minMax = (typeof p.min !== 'undefined' || typeof p.max !== 'undefined') ? `:${p.min || ''}-${p.max || ''}` : '';
    const enumList = Array.isArray(p.enum) && p.enum.length ? `:${p.enum.join('|')}` : '';
    const core = `${p.name}:${type}${rest}${def}${minMax}${enumList}`;
    return p.required ? `<${core}>` : `[${core}]`;
  })
````

Linha 1193:
````javascript
type = (p.type || 'string')
````

Linha 1194:
````javascript
rest = p.rest ? '...' : ''
````

Linha 1195:
````javascript
def = typeof p.default !== 'undefined' ? `=${p.default}` : ''
````

Linha 1196:
````javascript
minMax = (typeof p.min !== 'undefined' || typeof p.max !== 'undefined') ? `:${p.min || ''}-${p.max || ''}` : ''
````

Linha 1197:
````javascript
enumList = Array.isArray(p.enum) && p.enum.length ? `:${p.enum.join('|')}` : ''
````

Linha 1198:
````javascript
core = `${p.name}:${type}${rest}${def}${minMax}${enumList}`
````

### Retorno de loadCustomCommands — [start/dados/src/utils/database.js:2341](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2341>)

### Retorno de saveCustomCommands — [start/dados/src/utils/database.js:2351](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2351>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
19259: se (!isOwner)
19260: se (!q)
19263: se (!trigger)
19266: se (!existingCmd)
19271: se (responseText)
19281: se (idx !== -1)
19283: se (saveCustomCommands(commands))
````
Barreiras locais de papel/contexto:

index.js:19259
````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````

**Local:** [index.js:19256](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:19256>) até linha 19297.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'edcmd':
      case 'editcmd':
        try {
          if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
          if (!q) return reply(`❌ Forneça o gatilho do comando a ser editado. Ex: ${groupPrefix}edcmd saudacao [param:name:required] Nova resposta aqui`);
          const allTokens = q.trim().split(/ +/);
          const trigger = allTokens.shift();
          if (!trigger) return reply(`❌ Forneça o gatilho do comando a ser editado.`);
          const normalizedTrigger = normalizar(trigger).replace(/\s+/g, '');
          const existingCmd = findCustomCommand(normalizedTrigger);
          if (!existingCmd) return reply(`❌ Comando ${trigger} não encontrado.`);
          const parsed = parseCustomCommandMeta(allTokens);
          const settings = parsed.settings || existingCmd.settings || {};
          const responseText = parsed.rest.join(' ');
          const updatedCmd = { ...existingCmd };
          if (responseText) updatedCmd.response = responseText;
          updatedCmd.settings = settings;
          updatedCmd.usage = buildUsageFromParams(updatedCmd.trigger, settings.params || []);
          // Otimização: Cache de comandos personalizados
          const commands = await optimizer.memoize(
            `customcmds:${from}`,
            () => Promise.resolve(loadCustomCommands()),
            10000 // 10 segundos
          );
          const idx = commands.findIndex(c => c.trigger === existingCmd.trigger);
          if (idx !== -1) {
            commands[idx] = updatedCmd;
            if (saveCustomCommands(commands)) {
            // Invalida cache após salvar
            optimizer.clearStatic(`customcmds:${from}`);
              await reply(`✅ Comando atualizado: ${trigger}\n*Uso:* ${updatedCmd.usage}`);
            } else {
              await reply('❌ Erro ao salvar edição do comando.');
            }
          } else {
            return reply('❌ Não foi possível localizar o comando para editar.');
          }
        } catch (e) {
          console.error('Erro no comando edcmd:', e);
          await reply('❌ Ocorreu um erro ao editar o comando.');
        }
        break;
````

### Funções vinculadas

- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)
- [findCustomCommand — start/dados/src/utils/database.js:2377](../funcoes/F01317.md)
- [parseCustomCommandMeta — start/dados/src/utils/helpers.js:1010](../funcoes/F01419.md)
- [buildUsageFromParams — start/dados/src/utils/helpers.js:1190](../funcoes/F01420.md)
- [loadCustomCommands — start/dados/src/utils/database.js:2341](../funcoes/F01314.md)
- [saveCustomCommands — start/dados/src/utils/database.js:2351](../funcoes/F01315.md)
- [normalizeParamName — start/dados/src/utils/helpers.js:1237](../funcoes/F01423.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim().split`, `q.trim`, `allTokens.shift`, `normalizar(trigger).replace`, `parsed.rest.join`, `optimizer.memoize`, `Promise.resolve`, `commands.findIndex`, `optimizer.clearStatic`, `console.error`


# C0258 — !edcmdmidia

---
**Comando(s):** `!edcmdmidia` / `!editcmdmidia`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````


**Resposta:**

Envio em index.js:19302 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:19303 — `reply`:

````javascript
reply(`❌ Forneça o gatilho do comando a ser editado. Ex: ${groupPrefix}edcmdmidia logo (responda imagem)`)
````

Envio em index.js:19306 — `reply`:

````javascript
reply(`❌ Forneça o gatilho do comando a ser editado.`)
````

Envio em index.js:19309 — `reply`:

````javascript
reply(`❌ Comando ${trigger} não encontrado.`)
````

Envio em index.js:19313 — `reply`:

````javascript
reply('❌ Por favor responda uma mídia para atualizar a resposta do comando.')
````

Envio em index.js:19328 — `reply`:

````javascript
reply('❌ Por favor, responda a uma mídia válida (imagem, vídeo, áudio ou sticker)!')
````

Envio em index.js:19346 — `reply`:

````javascript
reply(`✅ Comando de mídia atualizado: ${trigger}\n*Uso:* ${updatedCmd.usage}`)
````

Envio em index.js:19348 — `reply`:

````javascript
reply('❌ Erro ao salvar edição do comando de mídia.')
````

Envio em index.js:19351 — `reply`:

````javascript
reply('❌ Não foi possível localizar o comando para editar.')
````

Envio em index.js:19355 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao editar o comando de mídia.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 19304:
````javascript
allTokens = q.trim().split(/ +/)
````

Linha 19305:
````javascript
trigger = allTokens.shift()
````

Linha 19307:
````javascript
normalizedTrigger = normalizar(trigger).replace(/\s+/g, '')
````

Linha 19308:
````javascript
existingCmd = findCustomCommand(normalizedTrigger)
````

Linha 19330:
````javascript
updatedCmd = { ...existingCmd }
````



### Retorno de normalizar — [start/dados/src/utils/helpers.js:215](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:215>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 216:
````javascript
return '';
````

### Retorno de findCustomCommand — [start/dados/src/utils/database.js:2377](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2377>)

### Retorno de parseCustomCommandMeta — [start/dados/src/utils/helpers.js:1010](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:1010>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1187:
````javascript
return { settings, rest };
````

Montagem dos retornos:

Linha 1011:
````javascript
settings = {
    ownerOnly: false,
    adminOnly: false,
    context: 'both', // 'group' | 'private' | 'both'
    params: [], // { name, required, type }
    placeholders: {}
  }
````

Linha 1019:
````javascript
rest = []
````

### Retorno de getFileBuffer — [index.js:3921](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3921>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 3951:
````javascript
return filePath;
````

Linha 3956:
````javascript
return buffer;
````

Montagem dos retornos:

Linha 3927:
````javascript
buffer = Buffer.from([])
````

Linha 3931:
````javascript
buffer = Buffer.concat([buffer, chunk])
````

Linha 3939:
````javascript
tempDir = pathz.join(__dirname, '..', 'database', 'tmp')
````

Linha 3941:
````javascript
fileName = options.fileName || `${Date.now()}_${Math.floor(Math.random() * 10000)}`
````

Linha 3942:
````javascript
extensionMap = {
              image: '.jpg',
              video: '.mp4',
              audio: '.mp3',
              document: '.bin'
            }
````

Linha 3948:
````javascript
extension = extensionMap[mediaType] || '.dat'
````

Linha 3949:
````javascript
filePath = pathz.join(tempDir, fileName + extension)
````

### Retorno de buildUsageFromParams — [start/dados/src/utils/helpers.js:1190](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:1190>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1201:
````javascript
return `${trigger}${parts.length ? ' ' + parts.join(' ') : ''}`;
````

Montagem dos retornos:

Linha 1192:
````javascript
parts = params.map(p => {
    const type = (p.type || 'string');
    const rest = p.rest ? '...' : '';
    const def = typeof p.default !== 'undefined' ? `=${p.default}` : '';
    const minMax = (typeof p.min !== 'undefined' || typeof p.max !== 'undefined') ? `:${p.min || ''}-${p.max || ''}` : '';
    const enumList = Array.isArray(p.enum) && p.enum.length ? `:${p.enum.join('|')}` : '';
    const core = `${p.name}:${type}${rest}${def}${minMax}${enumList}`;
    return p.required ? `<${core}>` : `[${core}]`;
  })
````

Linha 1193:
````javascript
type = (p.type || 'string')
````

Linha 1194:
````javascript
rest = p.rest ? '...' : ''
````

Linha 1195:
````javascript
def = typeof p.default !== 'undefined' ? `=${p.default}` : ''
````

Linha 1196:
````javascript
minMax = (typeof p.min !== 'undefined' || typeof p.max !== 'undefined') ? `:${p.min || ''}-${p.max || ''}` : ''
````

Linha 1197:
````javascript
enumList = Array.isArray(p.enum) && p.enum.length ? `:${p.enum.join('|')}` : ''
````

Linha 1198:
````javascript
core = `${p.name}:${type}${rest}${def}${minMax}${enumList}`
````

### Retorno de loadCustomCommands — [start/dados/src/utils/database.js:2341](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2341>)

### Retorno de saveCustomCommands — [start/dados/src/utils/database.js:2351](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2351>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
ptt: quotedMessageContent.audioMessage.ptt || false (linha 19323)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
19302: se (!isOwner)
19303: se (!q)
19306: se (!trigger)
19309: se (!existingCmd)
19313: se (!quotedMessageContent)
19315: se (isQuotedImage)
19318: se (isQuotedVideo)
19321: se (isQuotedAudio)
19324: se (isQuotedSticker)
19331: se (responseData)
19341: se (idx !== -1)
19343: se (saveCustomCommands(commands))
````
Barreiras locais de papel/contexto:

index.js:19302
````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````

**Local:** [index.js:19299](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:19299>) até linha 19357.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'edcmdmidia':
      case 'editcmdmidia':
        try {
          if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
          if (!q) return reply(`❌ Forneça o gatilho do comando a ser editado. Ex: ${groupPrefix}edcmdmidia logo (responda imagem)`);
          const allTokens = q.trim().split(/ +/);
          const trigger = allTokens.shift();
          if (!trigger) return reply(`❌ Forneça o gatilho do comando a ser editado.`);
          const normalizedTrigger = normalizar(trigger).replace(/\s+/g, '');
          const existingCmd = findCustomCommand(normalizedTrigger);
          if (!existingCmd) return reply(`❌ Comando ${trigger} não encontrado.`);
          const parsed = parseCustomCommandMeta(allTokens);
          const settings = parsed.settings || existingCmd.settings || {};
          const caption = parsed.rest.join(' ');
          if (!quotedMessageContent) return reply('❌ Por favor responda uma mídia para atualizar a resposta do comando.');
          let responseData = null;
          if (isQuotedImage) {
            const imageBuffer = await getFileBuffer(quotedMessageContent.imageMessage, 'image');
            responseData = { type: 'image', buffer: imageBuffer.toString('base64'), caption };
          } else if (isQuotedVideo) {
            const videoBuffer = await getFileBuffer(quotedMessageContent.videoMessage, 'video');
            responseData = { type: 'video', buffer: videoBuffer.toString('base64'), caption };
          } else if (isQuotedAudio) {
            const audioBuffer = await getFileBuffer(quotedMessageContent.audioMessage, 'audio');
            responseData = { type: 'audio', buffer: audioBuffer.toString('base64'), ptt: quotedMessageContent.audioMessage.ptt || false };
          } else if (isQuotedSticker) {
            const stickerBuffer = await getFileBuffer(quotedMessageContent.stickerMessage, 'sticker');
            responseData = { type: 'sticker', buffer: stickerBuffer.toString('base64') };
          } else {
            return reply('❌ Por favor, responda a uma mídia válida (imagem, vídeo, áudio ou sticker)!');
          }
          const updatedCmd = { ...existingCmd };
          if (responseData) updatedCmd.response = responseData;
          updatedCmd.settings = settings;
          updatedCmd.usage = buildUsageFromParams(updatedCmd.trigger, settings.params || []);
          // Otimização: Cache de comandos personalizados
          const commands = await optimizer.memoize(
            `customcmds:${from}`,
            () => Promise.resolve(loadCustomCommands()),
            10000 // 10 segundos
          );
          const idx = commands.findIndex(c => c.trigger === existingCmd.trigger);
          if (idx !== -1) {
            commands[idx] = updatedCmd;
            if (saveCustomCommands(commands)) {
            // Invalida cache após salvar
            optimizer.clearStatic(`customcmds:${from}`);
              await reply(`✅ Comando de mídia atualizado: ${trigger}\n*Uso:* ${updatedCmd.usage}`);
            } else {
              await reply('❌ Erro ao salvar edição do comando de mídia.');
            }
          } else {
            return reply('❌ Não foi possível localizar o comando para editar.');
          }
        } catch (e) {
          console.error('Erro no comando edcmdmidia:', e);
          await reply('❌ Ocorreu um erro ao editar o comando de mídia.');
        }
        break;
````

### Funções vinculadas

- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)
- [findCustomCommand — start/dados/src/utils/database.js:2377](../funcoes/F01317.md)
- [parseCustomCommandMeta — start/dados/src/utils/helpers.js:1010](../funcoes/F01419.md)
- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [buildUsageFromParams — start/dados/src/utils/helpers.js:1190](../funcoes/F01420.md)
- [loadCustomCommands — start/dados/src/utils/database.js:2341](../funcoes/F01314.md)
- [saveCustomCommands — start/dados/src/utils/database.js:2351](../funcoes/F01315.md)
- [normalizeParamName — start/dados/src/utils/helpers.js:1237](../funcoes/F01423.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim().split`, `q.trim`, `allTokens.shift`, `normalizar(trigger).replace`, `parsed.rest.join`, `imageBuffer.toString`, `videoBuffer.toString`, `audioBuffer.toString`, `stickerBuffer.toString`, `optimizer.memoize`, `Promise.resolve`, `commands.findIndex`, `optimizer.clearStatic`, `console.error`


# C0259 — !addcmdmidia

---
**Comando(s):** `!addcmdmidia` / `!addcmdmedia`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````


**Resposta:**

Envio em index.js:19362 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:19365 — `reply`:

````javascript
reply(`📝 *Como usar o comando addcmdmidia:*\n\n1️⃣ Responda uma mídia (imagem, vídeo, áudio ou figurinha)\n2️⃣ Use: ${groupPrefix}addcmdmidia <comando> <legenda opcional>\n\n*Parâmetros disponíveis na legenda:*\n• {prefixo} - Prefixo do bot\n• {nomedono} - Nome do dono\n• {numerodono} - Número do dono\n• {nomebot} - Nome do bot\n• {user} - Nome do usuário\n• {grupo} - Nome do grupo\n\n*Exemplo:*\n${groupPrefix}addcmdmidia logo (respondendo uma imagem)`)
````

Envio em index.js:19376 — `reply`:

````javascript
reply(addcmdMidiaHelp)
````

Envio em index.js:19384 — `reply`:

````javascript
reply(`❌ Já existe um comando com o gatilho "${trigger}".\nUse ${groupPrefix}delcmd ${trigger} para removê-lo primeiro.`)
````

Envio em index.js:19419 — `reply`:

````javascript
reply('❌ Por favor, responda a uma mídia válida (imagem, vídeo, áudio ou sticker)!')
````

Envio em index.js:19422 — `reply`:

````javascript
reply('❌ Por favor, responda a uma mídia para adicionar como comando!')
````

Envio em index.js:19451 — `reply`:

````javascript
reply(`✅ Comando personalizado com mídia criado!\n\n*Gatilho:* ${trigger}\n*Tipo:* ${responseData.type}\n${caption ? `*Legenda:* ${caption}\n` : ''}${flagsStr}${usageStr}\n_Digite "${trigger}" para testar!_`)
````

Envio em index.js:19453 — `reply`:

````javascript
reply('❌ Erro ao salvar o comando personalizado.')
````

Envio em index.js:19457 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao adicionar comando personalizado com mídia.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 19368:
````javascript
allTokens = q.trim().split(/ +/)
````

Linha 19369:
````javascript
trigger = allTokens.shift()
````

Linha 19370:
````javascript
parsed = parseCustomCommandMeta(allTokens)
````

Linha 19371:
````javascript
settings = parsed.settings || {}
````

Linha 19372:
````javascript
caption = parsed.rest.join(' ') || ''
````

Linha 19373:
````javascript
addcmdMidiaHelp = `📝 *Como usar o comando addcmdmidia:*\n\n1️⃣ Responda uma mídia (imagem, vídeo, áudio ou figurinha)\n2️⃣ Use: ${groupPrefix}addcmdmidia <comando> [meta...] <legenda opcional>\n\n*Metatags / Flags suportadas:*\n• [owner] — Somente o dono do bot pode usar\n• [admin] — Somente admins do grupo podem usar (somente em grupos)\n• [group] — Restrito a grupos\n• [private] — Restrito ao privado\n• [param:type:name:required] — Parâmetro posicional\n• [param:type:name:rest] — Captura resto da mensagem para legenda\n• [param:type:name:min=1:max=10:default=5] — Min/max/default para números\n• [param:regex:name:pattern=^\\\d+$] — Regex para validar\n\n*Placeholders (na legenda):*\n• {prefixo} - Prefixo do bot\n• {nomedono} - Nome do dono\n• {numerodono} - Número do dono\n• {nomebot} - Nome do bot\n• {user} - Nome do usuário\n• {grupo} - Nome do grupo\n• {1}, {2}, ... - Argumentos por posição (1-based)\n• {args} ou {all} - Todos os argumentos\n\n*Exemplos:*\n• Responder imagem com legenda que usa parâmetro de arquivo:\n${groupPrefix}addcmdmidia logo [private] [param:string:filename:optional] (responder uma imagem com legenda que aceita {filename})`
````

Linha 19387:
````javascript
responseData = null
````

Linha 19392:
````javascript
imageBuffer = await getFileBuffer(quotedMessageContent.imageMessage, 'image')
````

Linha 19393:
````javascript
responseData = {
                type: 'image',
                buffer: imageBuffer.toString('base64'),
                caption: caption
              }
````

Linha 19399:
````javascript
videoBuffer = await getFileBuffer(quotedMessageContent.videoMessage, 'video')
````

Linha 19400:
````javascript
responseData = {
                type: 'video',
                buffer: videoBuffer.toString('base64'),
                caption: caption
              }
````

Linha 19406:
````javascript
audioBuffer = await getFileBuffer(quotedMessageContent.audioMessage, 'audio')
````

Linha 19407:
````javascript
responseData = {
                type: 'audio',
                buffer: audioBuffer.toString('base64'),
                ptt: quotedMessageContent.audioMessage.ptt || false
              }
````

Linha 19413:
````javascript
stickerBuffer = await getFileBuffer(quotedMessageContent.stickerMessage, 'sticker')
````

Linha 19414:
````javascript
responseData = {
                type: 'sticker',
                buffer: stickerBuffer.toString('base64')
              }
````

Linha 19431:
````javascript
usage = buildUsageFromParams(trigger, settings.params || [])
````

Linha 19444:
````javascript
flagList = []
````

Linha 19449:
````javascript
flagsStr = flagList.length ? `\n*Flags:* ${flagList.join(', ')}` : ''
````

Linha 19450:
````javascript
usageStr = usage ? `\n*Uso:* ${usage}` : ''
````



### Retorno de parseCustomCommandMeta — [start/dados/src/utils/helpers.js:1010](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:1010>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1187:
````javascript
return { settings, rest };
````

Montagem dos retornos:

Linha 1011:
````javascript
settings = {
    ownerOnly: false,
    adminOnly: false,
    context: 'both', // 'group' | 'private' | 'both'
    params: [], // { name, required, type }
    placeholders: {}
  }
````

Linha 1019:
````javascript
rest = []
````

### Retorno de normalizar — [start/dados/src/utils/helpers.js:215](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:215>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 216:
````javascript
return '';
````

### Retorno de findCustomCommand — [start/dados/src/utils/database.js:2377](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2377>)

### Retorno de getFileBuffer — [index.js:3921](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3921>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 3951:
````javascript
return filePath;
````

Linha 3956:
````javascript
return buffer;
````

Montagem dos retornos:

Linha 3927:
````javascript
buffer = Buffer.from([])
````

Linha 3931:
````javascript
buffer = Buffer.concat([buffer, chunk])
````

Linha 3939:
````javascript
tempDir = pathz.join(__dirname, '..', 'database', 'tmp')
````

Linha 3941:
````javascript
fileName = options.fileName || `${Date.now()}_${Math.floor(Math.random() * 10000)}`
````

Linha 3942:
````javascript
extensionMap = {
              image: '.jpg',
              video: '.mp4',
              audio: '.mp3',
              document: '.bin'
            }
````

Linha 3948:
````javascript
extension = extensionMap[mediaType] || '.dat'
````

Linha 3949:
````javascript
filePath = pathz.join(tempDir, fileName + extension)
````

### Retorno de loadCustomCommands — [start/dados/src/utils/database.js:2341](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2341>)

### Retorno de buildUsageFromParams — [start/dados/src/utils/helpers.js:1190](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:1190>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1201:
````javascript
return `${trigger}${parts.length ? ' ' + parts.join(' ') : ''}`;
````

Montagem dos retornos:

Linha 1192:
````javascript
parts = params.map(p => {
    const type = (p.type || 'string');
    const rest = p.rest ? '...' : '';
    const def = typeof p.default !== 'undefined' ? `=${p.default}` : '';
    const minMax = (typeof p.min !== 'undefined' || typeof p.max !== 'undefined') ? `:${p.min || ''}-${p.max || ''}` : '';
    const enumList = Array.isArray(p.enum) && p.enum.length ? `:${p.enum.join('|')}` : '';
    const core = `${p.name}:${type}${rest}${def}${minMax}${enumList}`;
    return p.required ? `<${core}>` : `[${core}]`;
  })
````

Linha 1193:
````javascript
type = (p.type || 'string')
````

Linha 1194:
````javascript
rest = p.rest ? '...' : ''
````

Linha 1195:
````javascript
def = typeof p.default !== 'undefined' ? `=${p.default}` : ''
````

Linha 1196:
````javascript
minMax = (typeof p.min !== 'undefined' || typeof p.max !== 'undefined') ? `:${p.min || ''}-${p.max || ''}` : ''
````

Linha 1197:
````javascript
enumList = Array.isArray(p.enum) && p.enum.length ? `:${p.enum.join('|')}` : ''
````

Linha 1198:
````javascript
core = `${p.name}:${type}${rest}${def}${minMax}${enumList}`
````

### Retorno de saveCustomCommands — [start/dados/src/utils/database.js:2351](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2351>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
ptt: quotedMessageContent.audioMessage.ptt || false (linha 19410)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
19362: se (!isOwner)
19364: se (!q)
19375: se (!trigger)
19383: se (existingCmd)
19390: se (quotedMessageContent)
19391: se (isQuotedImage)
19398: se (isQuotedVideo)
19405: se (isQuotedAudio)
19412: se (isQuotedSticker)
19441: se (saveCustomCommands(commands))
19445: se (settings.ownerOnly)
19446: se (settings.adminOnly)
19447: se (settings.context === 'group')
19448: se (settings.context === 'private')
````
Barreiras locais de papel/contexto:

index.js:19362
````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````

**Local:** [index.js:19359](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:19359>) até linha 19459.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'addcmdmidia':
      case 'addcmdmedia':
        try {
          if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
          
          if (!q) {
            return reply(`📝 *Como usar o comando addcmdmidia:*\n\n1️⃣ Responda uma mídia (imagem, vídeo, áudio ou figurinha)\n2️⃣ Use: ${groupPrefix}addcmdmidia <comando> <legenda opcional>\n\n*Parâmetros disponíveis na legenda:*\n• {prefixo} - Prefixo do bot\n• {nomedono} - Nome do dono\n• {numerodono} - Número do dono\n• {nomebot} - Nome do bot\n• {user} - Nome do usuário\n• {grupo} - Nome do grupo\n\n*Exemplo:*\n${groupPrefix}addcmdmidia logo (respondendo uma imagem)`);
          }
          
          const allTokens = q.trim().split(/ +/);
          const trigger = allTokens.shift();
          const parsed = parseCustomCommandMeta(allTokens);
          const settings = parsed.settings || {};
          const caption = parsed.rest.join(' ') || '';
          const addcmdMidiaHelp = `📝 *Como usar o comando addcmdmidia:*\n\n1️⃣ Responda uma mídia (imagem, vídeo, áudio ou figurinha)\n2️⃣ Use: ${groupPrefix}addcmdmidia <comando> [meta...] <legenda opcional>\n\n*Metatags / Flags suportadas:*\n• [owner] — Somente o dono do bot pode usar\n• [admin] — Somente admins do grupo podem usar (somente em grupos)\n• [group] — Restrito a grupos\n• [private] — Restrito ao privado\n• [param:type:name:required] — Parâmetro posicional\n• [param:type:name:rest] — Captura resto da mensagem para legenda\n• [param:type:name:min=1:max=10:default=5] — Min/max/default para números\n• [param:regex:name:pattern=^\\\d+$] — Regex para validar\n\n*Placeholders (na legenda):*\n• {prefixo} - Prefixo do bot\n• {nomedono} - Nome do dono\n• {numerodono} - Número do dono\n• {nomebot} - Nome do bot\n• {user} - Nome do usuário\n• {grupo} - Nome do grupo\n• {1}, {2}, ... - Argumentos por posição (1-based)\n• {args} ou {all} - Todos os argumentos\n\n*Exemplos:*\n• Responder imagem com legenda que usa parâmetro de arquivo:\n${groupPrefix}addcmdmidia logo [private] [param:string:filename:optional] (responder uma imagem com legenda que aceita {filename})`;
          
          if (!trigger) {
            return reply(addcmdMidiaHelp);
          }
          
          const normalizedTrigger = normalizar(trigger).replace(/\s+/g, '');
          
          // Verificar se já existe
          const existingCmd = findCustomCommand(normalizedTrigger);
          if (existingCmd) {
            return reply(`❌ Já existe um comando com o gatilho "${trigger}".\nUse ${groupPrefix}delcmd ${trigger} para removê-lo primeiro.`);
          }
          
          let responseData = null;
          
          // Verificar se respondeu uma mídia
          if (quotedMessageContent) {
            if (isQuotedImage) {
              const imageBuffer = await getFileBuffer(quotedMessageContent.imageMessage, 'image');
              responseData = {
                type: 'image',
                buffer: imageBuffer.toString('base64'),
                caption: caption
              };
            } else if (isQuotedVideo) {
              const videoBuffer = await getFileBuffer(quotedMessageContent.videoMessage, 'video');
              responseData = {
                type: 'video',
                buffer: videoBuffer.toString('base64'),
                caption: caption
              };
            } else if (isQuotedAudio) {
              const audioBuffer = await getFileBuffer(quotedMessageContent.audioMessage, 'audio');
              responseData = {
                type: 'audio',
                buffer: audioBuffer.toString('base64'),
                ptt: quotedMessageContent.audioMessage.ptt || false
              };
            } else if (isQuotedSticker) {
              const stickerBuffer = await getFileBuffer(quotedMessageContent.stickerMessage, 'sticker');
              responseData = {
                type: 'sticker',
                buffer: stickerBuffer.toString('base64')
              };
            } else {
              return reply('❌ Por favor, responda a uma mídia válida (imagem, vídeo, áudio ou sticker)!');
            }
          } else {
            return reply('❌ Por favor, responda a uma mídia para adicionar como comando!');
          }
          
          // Otimização: Cache de comandos personalizados
          const commands = await optimizer.memoize(
            `customcmds:${from}`,
            () => Promise.resolve(loadCustomCommands()),
            10000 // 10 segundos
          );
          const usage = buildUsageFromParams(trigger, settings.params || []);
          commands.push({
            id: Date.now().toString(),
            trigger: normalizedTrigger,
            response: responseData,
            createdAt: new Date().toISOString(),
            createdBy: sender
          , settings: settings, usage: usage
          });
          
          if (saveCustomCommands(commands)) {
            // Invalida cache após salvar
            optimizer.clearStatic(`customcmds:${from}`);
            const flagList = [];
            if (settings.ownerOnly) flagList.push('Dono');
            if (settings.adminOnly) flagList.push('Admin');
            if (settings.context === 'group') flagList.push('Grupo');
            if (settings.context === 'private') flagList.push('Privado');
            const flagsStr = flagList.length ? `\n*Flags:* ${flagList.join(', ')}` : '';
            const usageStr = usage ? `\n*Uso:* ${usage}` : '';
            await reply(`✅ Comando personalizado com mídia criado!\n\n*Gatilho:* ${trigger}\n*Tipo:* ${responseData.type}\n${caption ? `*Legenda:* ${caption}\n` : ''}${flagsStr}${usageStr}\n_Digite "${trigger}" para testar!_`);
          } else {
            await reply('❌ Erro ao salvar o comando personalizado.');
          }
        } catch (e) {
          console.error('Erro no comando addcmdmidia:', e);
          await reply("❌ Ocorreu um erro ao adicionar comando personalizado com mídia.");
        }
        break;
````

### Funções vinculadas

- [parseCustomCommandMeta — start/dados/src/utils/helpers.js:1010](../funcoes/F01419.md)
- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)
- [findCustomCommand — start/dados/src/utils/database.js:2377](../funcoes/F01317.md)
- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [loadCustomCommands — start/dados/src/utils/database.js:2341](../funcoes/F01314.md)
- [buildUsageFromParams — start/dados/src/utils/helpers.js:1190](../funcoes/F01420.md)
- [saveCustomCommands — start/dados/src/utils/database.js:2351](../funcoes/F01315.md)
- [normalizeParamName — start/dados/src/utils/helpers.js:1237](../funcoes/F01423.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim().split`, `q.trim`, `allTokens.shift`, `parsed.rest.join`, `normalizar(trigger).replace`, `imageBuffer.toString`, `videoBuffer.toString`, `audioBuffer.toString`, `stickerBuffer.toString`, `optimizer.memoize`, `Promise.resolve`, `commands.push`, `Date.now().toString`, `Date.now`, `new Date().toISOString`, `optimizer.clearStatic`, `flagList.push`, `flagList.join`, `console.error`


# C0260 — !setmediabn

---
**Comando(s):** `!setmediabn` / `!setbnmedia`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````


**Resposta:**

Envio em index.js:19464 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:19467 — `reply`:

````javascript
reply(`❌ Use: ${prefix}${command} <nome_do_comando>\n\nExemplo: ${prefix}${command} beijar`)
````

Envio em index.js:19484 — `reply`:

````javascript
reply("❌ Por favor, envie ou responda a uma imagem ou vídeo com este comando.")
````

Envio em index.js:19494 — `reply`:

````javascript
reply(`✅ Mídia para o comando *!${targetCmd}* foi salva com sucesso na pasta de brincadeiras!`)
````

Envio em index.js:19497 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao salvar a mídia.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 19470:
````javascript
targetCmd = q.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, '')
````



### Retorno de getFileBuffer — [index.js:3921](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3921>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 3951:
````javascript
return filePath;
````

Linha 3956:
````javascript
return buffer;
````

Montagem dos retornos:

Linha 3927:
````javascript
buffer = Buffer.from([])
````

Linha 3931:
````javascript
buffer = Buffer.concat([buffer, chunk])
````

Linha 3939:
````javascript
tempDir = pathz.join(__dirname, '..', 'database', 'tmp')
````

Linha 3941:
````javascript
fileName = options.fileName || `${Date.now()}_${Math.floor(Math.random() * 10000)}`
````

Linha 3942:
````javascript
extensionMap = {
              image: '.jpg',
              video: '.mp4',
              audio: '.mp3',
              document: '.bin'
            }
````

Linha 3948:
````javascript
extension = extensionMap[mediaType] || '.dat'
````

Linha 3949:
````javascript
filePath = pathz.join(tempDir, fileName + extension)
````

### Retorno de ensureDirectoryExists — [start/dados/src/utils/helpers.js:489](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:489>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
19464: se (!isOwner)
19466: se (!q)
19475: se (isQuotedImage || isQuotedVideo)
19478: se (info.message?.imageMessage || info.message?.videoMessage)
19483: se (!mediaMsg)
````
Barreiras locais de papel/contexto:

index.js:19464
````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````

**Local:** [index.js:19461](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:19461>) até linha 19499.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'setmediabn':
      case 'setbnmedia':
        try {
          if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
          
          if (!q) {
            return reply(`❌ Use: ${prefix}${command} <nome_do_comando>\n\nExemplo: ${prefix}${command} beijar`);
          }
           
          const targetCmd = q.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, '');
          
          let mediaMsg = null;
          let mediaType = '';

          if (isQuotedImage || isQuotedVideo) {
            mediaMsg = isQuotedImage ? quotedMessageContent.imageMessage : quotedMessageContent.videoMessage;
            mediaType = isQuotedImage ? 'image' : 'video';
          } else if (info.message?.imageMessage || info.message?.videoMessage) {
            mediaMsg = info.message?.imageMessage || info.message?.videoMessage;
            mediaType = info.message?.imageMessage ? 'image' : 'video';
          }

          if (!mediaMsg) {
            return reply("❌ Por favor, envie ou responda a uma imagem ou vídeo com este comando.");
          }

          const buffer = await getFileBuffer(mediaMsg, mediaType);
          const ext = mediaType === 'video' ? '.mp4' : '.jpg';
          const targetPath = pathz.join(__dirname, '..', 'midias', 'brincadeiras', `!${targetCmd}${ext}`);
          
          ensureDirectoryExists(pathz.dirname(targetPath));
          fs.writeFileSync(targetPath, buffer);
          
          await reply(`✅ Mídia para o comando *!${targetCmd}* foi salva com sucesso na pasta de brincadeiras!`);
        } catch (e) {
          console.error(`Erro no comando ${command}:`, e);
          await reply("❌ Ocorreu um erro ao salvar a mídia.");
        }
        break;
````

### Funções vinculadas

- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "").replace`, `q.trim().toLowerCase().normalize('NFD').replace`, `q.trim().toLowerCase().normalize`, `q.trim().toLowerCase`, `q.trim`, `pathz.join`, `pathz.dirname`, `fs.writeFileSync`, `console.error`


# C0261 — !listcmd

---
**Comando(s):** `!listcmd` / `!listarcmd` / `!comandospersonalizados`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````


**Resposta:**

Envio em index.js:19505 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:19514 — `reply`:

````javascript
reply(`📜 *Nenhum comando personalizado criado.*\n\nUse ${groupPrefix}addcmd para criar um!`)
````

Envio em index.js:19561 — `reply`:

````javascript
reply(responseText)
````

Envio em index.js:19564 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao listar comandos personalizados.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 19508:
````javascript
commands = await optimizer.memoize(
            `customcmds:${from}`,
            () => Promise.resolve(loadCustomCommands()),
            10000 // 10 segundos
          )
````

Linha 19517:
````javascript
responseText = `📜 *Comandos Personalizados (${commands.length})*\n\n`
````

Linha 19520:
````javascript
responseInfo = cmd.response
````

Linha 19521:
````javascript
displayTrigger = cmd.trigger
````

Linha 19523:
````javascript
flags = []
````

Linha 19528:
````javascript
flagsText = flags.length ? ` ${flags.join(' ')}` : ''
````

Linha 19531:
````javascript
preview = responseInfo.length > 50 ? responseInfo.substring(0, 50) + '...' : responseInfo
````

Linha 19532:
````javascript
responseText += `${index + 1}. 📝 *${displayTrigger}*${flagsText}\n   ↳ ${preview}\n${cmd.usage ? `   ↳ Uso: ${cmd.usage}\n` : ''}\n`
````

Linha 19534:
````javascript
typeEmoji = {
                text: '📝',
                image: '🖼️',
                video: '🎥',
                audio: '🎵',
                sticker: '🎭'
              }
````

Linha 19541:
````javascript
responseText += `${index + 1}. ${typeEmoji[responseInfo.type] || '📝'} *${displayTrigger}*${flagsText}\n   ↳ Tipo: ${responseInfo.type}${cmd.usage ? `\n   ↳ Uso: ${cmd.usage}` : ''}`
````

Linha 19543:
````javascript
responseText += `\n   ↳ Legenda: ${responseInfo.caption.substring(0, 40)}${responseInfo.caption.length > 40 ? '...' : ''}`
````

Linha 19545:
````javascript
responseText += `\n\n`
````

Linha 19549:
````javascript
responseText += `\n🔧 *Comandos disponíveis:*\n`
````

Linha 19550:
````javascript
responseText += `• ${groupPrefix}addcmd <cmd> <resposta>\n`
````

Linha 19551:
````javascript
responseText += `• ${groupPrefix}addcmdmidia <cmd> (com mídia)\n`
````

Linha 19552:
````javascript
responseText += `• ${groupPrefix}delcmd <número>\n`
````

Linha 19553:
````javascript
responseText += `• ${groupPrefix}testcmd <cmd>`
````

Linha 19554:
````javascript
responseText += `\n\n*Placeholders disponíveis para respostas:*
• {args} ou {all} - Todos os argumentos passados após o gatilho
• {1}, {2}, ... - Argumentos por posição (1-based)
• {mention} - Menção ao primeiro usuário marcado na mensagem
• {mentions} - Menção a todos os marcados na mensagem
• {quoted} - Texto da mensagem citada (quando houver)`
````



### Retorno de loadCustomCommands — [start/dados/src/utils/database.js:2341](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2341>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
image: '🖼️' (linha 19536)

video: '🎥' (linha 19537)

audio: '🎵' (linha 19538)

sticker: '🎭' (linha 19539)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
19505: se (!isOwner)
19513: se (commands.length === 0)
19524: se (settings.ownerOnly)
19525: se (settings.adminOnly)
19526: se (settings.context === 'group')
19527: se (settings.context === 'private')
19530: se (typeof responseInfo === 'string')
19533: se (responseInfo && typeof responseInfo === 'object')
19542: se (responseInfo.caption)
````
Barreiras locais de papel/contexto:

index.js:19505
````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````

**Local:** [index.js:19501](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:19501>) até linha 19566.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'listcmd':
      case 'listarcmd':
      case 'comandospersonalizados':
        try {
          if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
          
          // Otimização: Cache de comandos personalizados
          const commands = await optimizer.memoize(
            `customcmds:${from}`,
            () => Promise.resolve(loadCustomCommands()),
            10000 // 10 segundos
          );
          if (commands.length === 0) {
            return reply(`📜 *Nenhum comando personalizado criado.*\n\nUse ${groupPrefix}addcmd para criar um!`);
          }
          
          let responseText = `📜 *Comandos Personalizados (${commands.length})*\n\n`;
          
          commands.forEach((cmd, index) => {
            const responseInfo = cmd.response;
            const displayTrigger = cmd.trigger;
            const settings = cmd.settings || {};
            const flags = [];
            if (settings.ownerOnly) flags.push('🔐 Dono');
            if (settings.adminOnly) flags.push('🔐 Admin');
            if (settings.context === 'group') flags.push('📍 Grupo');
            if (settings.context === 'private') flags.push('📮 Privado');
            const flagsText = flags.length ? ` ${flags.join(' ')}` : '';
            
            if (typeof responseInfo === 'string') {
              const preview = responseInfo.length > 50 ? responseInfo.substring(0, 50) + '...' : responseInfo;
              responseText += `${index + 1}. 📝 *${displayTrigger}*${flagsText}\n   ↳ ${preview}\n${cmd.usage ? `   ↳ Uso: ${cmd.usage}\n` : ''}\n`;
            } else if (responseInfo && typeof responseInfo === 'object') {
              const typeEmoji = {
                text: '📝',
                image: '🖼️',
                video: '🎥',
                audio: '🎵',
                sticker: '🎭'
              };
              responseText += `${index + 1}. ${typeEmoji[responseInfo.type] || '📝'} *${displayTrigger}*${flagsText}\n   ↳ Tipo: ${responseInfo.type}${cmd.usage ? `\n   ↳ Uso: ${cmd.usage}` : ''}`;
              if (responseInfo.caption) {
                responseText += `\n   ↳ Legenda: ${responseInfo.caption.substring(0, 40)}${responseInfo.caption.length > 40 ? '...' : ''}`;
              }
              responseText += `\n\n`;
            }
          });
          
          responseText += `\n🔧 *Comandos disponíveis:*\n`;
          responseText += `• ${groupPrefix}addcmd <cmd> <resposta>\n`;
          responseText += `• ${groupPrefix}addcmdmidia <cmd> (com mídia)\n`;
          responseText += `• ${groupPrefix}delcmd <número>\n`;
          responseText += `• ${groupPrefix}testcmd <cmd>`;
          responseText += `\n\n*Placeholders disponíveis para respostas:*
• {args} ou {all} - Todos os argumentos passados após o gatilho
• {1}, {2}, ... - Argumentos por posição (1-based)
• {mention} - Menção ao primeiro usuário marcado na mensagem
• {mentions} - Menção a todos os marcados na mensagem
• {quoted} - Texto da mensagem citada (quando houver)`;
          
          await reply(responseText);
        } catch (e) {
          console.error('Erro no comando listcmd:', e);
          await reply("❌ Ocorreu um erro ao listar comandos personalizados.");
        }
        break;
````

### Funções vinculadas

- [loadCustomCommands — start/dados/src/utils/database.js:2341](../funcoes/F01314.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`optimizer.memoize`, `Promise.resolve`, `commands.forEach`, `flags.push`, `flags.join`, `responseInfo.substring`, `responseInfo.caption.substring`, `console.error`


# C0262 — !delcmd

---
**Comando(s):** `!delcmd` / `!removercmd`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````


**Resposta:**

Envio em index.js:19571 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:19574 — `reply`:

````javascript
reply(`❌ Forneça o número ou nome do comando.\n\nExemplo:\n• ${groupPrefix}delcmd 1\n• ${groupPrefix}delcmd bemvindo`)
````

Envio em index.js:19591 — `reply`:

````javascript
reply(`❌ Número inválido. Use ${groupPrefix}listcmd para ver a lista.`)
````

Envio em index.js:19598 — `reply`:

````javascript
reply(`🗑️ *Comando removido!*\n\n*Gatilho:* ${removed.trigger}\n*Tipo:* ${typeof removed.response === 'string' ? 'texto' : removed.response.type}`)
````

Envio em index.js:19600 — `reply`:

````javascript
reply('❌ Erro ao remover o comando.')
````

Envio em index.js:19608 — `reply`:

````javascript
reply(`❌ Comando "${arg}" não encontrado.\n\nUse ${groupPrefix}listcmd para ver todos os comandos.`)
````

Envio em index.js:19614 — `reply`:

````javascript
reply(`🗑️ *Comando removido!*\n\n*Gatilho:* ${cmd.trigger}\n*Tipo:* ${typeof cmd.response === 'string' ? 'texto' : cmd.response.type}`)
````

Envio em index.js:19616 — `reply`:

````javascript
reply('❌ Erro ao remover o comando.')
````

Envio em index.js:19621 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao remover comando personalizado.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 19577:
````javascript
arg = q.trim()
````

Linha 19582:
````javascript
index = parseInt(arg) - 1
````

Linha 19584:
````javascript
commands = await optimizer.memoize(
            `customcmds:${from}`,
            () => Promise.resolve(loadCustomCommands()),
            10000 // 10 segundos
          )
````

Linha 19594:
````javascript
removed = commands[index]
````

Linha 19604:
````javascript
normalizedTrigger = normalizar(arg).replace(/\s+/g, '')
````

Linha 19605:
````javascript
cmd = findCustomCommand(normalizedTrigger)
````



### Retorno de loadCustomCommands — [start/dados/src/utils/database.js:2341](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2341>)

### Retorno de removeCustomCommand — [start/dados/src/utils/database.js:2362](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2362>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 2367:
````javascript
return { removed: false, commands };
````

Linha 2370:
````javascript
return { removed: success, commands: filtered };
````

Linha 2373:
````javascript
return { removed: false, commands: [] };
````

Montagem dos retornos:

Linha 2364:
````javascript
commands = loadCustomCommands()
````

Linha 2365:
````javascript
filtered = commands.filter(cmd => !predicate(cmd))
````

Linha 2369:
````javascript
success = saveCustomCommands(filtered)
````

### Retorno de normalizar — [start/dados/src/utils/helpers.js:215](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:215>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 216:
````javascript
return '';
````

### Retorno de findCustomCommand — [start/dados/src/utils/database.js:2377](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2377>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
19571: se (!isOwner)
19573: se (!q)
19581: se (!isNaN(parseInt(arg)))
19590: se (index < 0 || index >= commands.length)
19597: se (result.removed)
19607: se (!cmd)
19613: se (result.removed)
````
Barreiras locais de papel/contexto:

index.js:19571
````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````

**Local:** [index.js:19568](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:19568>) até linha 19623.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'delcmd':
      case 'removercmd':
        try {
          if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
          
          if (!q) {
            return reply(`❌ Forneça o número ou nome do comando.\n\nExemplo:\n• ${groupPrefix}delcmd 1\n• ${groupPrefix}delcmd bemvindo`);
          }
          
          const arg = q.trim();
          let result;
          
          // Tentar por número primeiro
          if (!isNaN(parseInt(arg))) {
            const index = parseInt(arg) - 1;
            // Otimização: Cache de comandos personalizados
          const commands = await optimizer.memoize(
            `customcmds:${from}`,
            () => Promise.resolve(loadCustomCommands()),
            10000 // 10 segundos
          );
            
            if (index < 0 || index >= commands.length) {
              return reply(`❌ Número inválido. Use ${groupPrefix}listcmd para ver a lista.`);
            }
            
            const removed = commands[index];
            result = removeCustomCommand(cmd => cmd.id === removed.id);
            
            if (result.removed) {
              await reply(`🗑️ *Comando removido!*\n\n*Gatilho:* ${removed.trigger}\n*Tipo:* ${typeof removed.response === 'string' ? 'texto' : removed.response.type}`);
            } else {
              await reply('❌ Erro ao remover o comando.');
            }
          } else {
            // Remover por nome
            const normalizedTrigger = normalizar(arg).replace(/\s+/g, '');
            const cmd = findCustomCommand(normalizedTrigger);
            
            if (!cmd) {
              return reply(`❌ Comando "${arg}" não encontrado.\n\nUse ${groupPrefix}listcmd para ver todos os comandos.`);
            }
            
            result = removeCustomCommand(c => c.id === cmd.id);
            
            if (result.removed) {
              await reply(`🗑️ *Comando removido!*\n\n*Gatilho:* ${cmd.trigger}\n*Tipo:* ${typeof cmd.response === 'string' ? 'texto' : cmd.response.type}`);
            } else {
              await reply('❌ Erro ao remover o comando.');
            }
          }
        } catch (e) {
          console.error('Erro no comando delcmd:', e);
          await reply("❌ Ocorreu um erro ao remover comando personalizado.");
        }
        break;
````

### Funções vinculadas

- [loadCustomCommands — start/dados/src/utils/database.js:2341](../funcoes/F01314.md)
- [removeCustomCommand — start/dados/src/utils/database.js:2362](../funcoes/F01316.md)
- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)
- [findCustomCommand — start/dados/src/utils/database.js:2377](../funcoes/F01317.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [saveCustomCommands — start/dados/src/utils/database.js:2351](../funcoes/F01315.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim`, `isNaN`, `parseInt`, `optimizer.memoize`, `Promise.resolve`, `normalizar(arg).replace`, `console.error`


# C0263 — !testcmd

---
**Comando(s):** `!testcmd` / `!testarcmd`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````


**Resposta:**

Envio em index.js:19628 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:19631 — `reply`:

````javascript
reply(`❌ Forneça o nome do comando para testar.\n\nExemplo: ${groupPrefix}testcmd bemvindo`)
````

Envio em index.js:19689 — `reply`:

````javascript
reply(`❌ Parâmetro inválido: ${check.message}`)
````

Envio em index.js:19694 — `reply`:

````javascript
reply(`❌ Faltam parâmetros obrigatórios: ${missingTest.map(m => m.name).join(', ')}\nUso: ${usage}`)
````

Envio em index.js:19699 — `reply`:

````javascript
reply(`❌ Comando "${q}" não encontrado.\n\nUse ${groupPrefix}listcmd para ver todos os comandos.`)
````

Envio em index.js:19702 — `reply`:

````javascript
reply(`🧪 *Testando comando: ${cmd.trigger}*\n\n_Executando..._`)
````

Envio em index.js:19760 — `reply`:

````javascript
reply(processedResponse, { mentions: mentionsToIncludeExec })
````

Envio em index.js:19762 — `reply`:

````javascript
reply(processedResponse)
````

Envio em index.js:19808 — `reply`:

````javascript
reply(content, { mentions: mentionsToIncludeExec })
````

Envio em index.js:19810 — `reply`:

````javascript
reply(content)
````

Envio em index.js:19855 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                image: imageBuffer,
                caption: caption
              }, { quoted: info, mentions: mentionsToIncludeTest })
````

Envio em index.js:19896 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                video: videoBuffer,
                caption: caption
              }, { quoted: info, mentions: mentionsToIncludeTest })
````

Envio em index.js:19904 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                audio: audioBuffer,
                mimetype: 'audio/mp4',
                ptt: processedResponse.ptt || false
              }, { quoted: info })
````

Envio em index.js:19913 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                sticker: stickerBuffer
              }, { quoted: info })
````

Envio em index.js:19920 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao testar o comando personalizado.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 19634:
````javascript
rawParts = q.trim().split(/ +/)
````

Linha 19635:
````javascript
testTrigger = rawParts[0] || ''
````

Linha 19636:
````javascript
testArgsStr = rawParts.slice(1).join(' ')
````

Linha 19637:
````javascript
normalizedTrigger = normalizar(testTrigger).replace(/\s+/g, '')
````

Linha 19638:
````javascript
cmd = findCustomCommand(normalizedTrigger)
````

Linha 19639:
````javascript
settings = cmd?.settings || {}
````

Linha 19641:
````javascript
argsForTest = testArgsStr || ''
````

Linha 19642:
````javascript
argsListTest = parseArgsFromString(argsForTest)
````

Linha 19643:
````javascript
restIndexTest = settings.params.findIndex(p => p.rest)
````

Linha 19647:
````javascript
argsListTest = argsListTest.slice(0, restIndexTest)
````

Linha 19665:
````javascript
finalTestArgs = []
````

Linha 19666:
````javascript
i = 0
````

Linha 19667:
````javascript
p = settings.params[i]
````

Linha 19676:
````javascript
argsListTest = finalTestArgs
````

Linha 19678:
````javascript
missingTest = []
````

Linha 19679:
````javascript
i = 0
````

Linha 19680:
````javascript
p = settings.params[i]
````

Linha 19681:
````javascript
val = typeof argsListTest[i] !== 'undefined' ? argsListTest[i] : ''
````

Linha 19683:
````javascript
val = p.default
````

Linha 19688:
````javascript
check = validateParamValue(val, p)
````

Linha 19693:
````javascript
usage = cmd.usage || buildUsageFromParams(cmd.trigger, settings.params)
````

Linha 19705:
````javascript
responseData = cmd.response
````

Linha 19706:
````javascript
processedResponse = responseData
````

Linha 19709:
````javascript
processedResponse = processedResponse
              .replace(/{prefixo}/gi, groupPrefix)
              .replace(/{prefix}/gi, groupPrefix)
              .replace(/{nomedono}/gi, nomedono)
              .replace(/{numerodono}/gi, numerodono)
              .replace(/{nomebot}/gi, nomebot)
              .replace(/{user}/gi, pushname || 'Usuário')
              .replace(/{grupo}/gi, isGroup ? groupName : 'Privado')
````

Linha 19718:
````javascript
testArgs = testArgsStr || ''
````

Linha 19719:
````javascript
argsListTest = parseArgsFromString(testArgs)
````

Linha 19720:
````javascript
paramsMapTest = {}
````

Linha 19722:
````javascript
i = 0
````

Linha 19723:
````javascript
p = settings.params[i]
````

Linha 19727:
````javascript
processedResponse = processedResponse.replace(/\{(?:args|all)\}/gi, testArgs)
````

Linha 19728:
````javascript
processedResponse = processedResponse.replace(/\{(\d+)\}/g, (m, idx) => {
              const i = parseInt(idx, 10) - 1;
              return argsListTest[i] || '';
            })
````

Linha 19729:
````javascript
i = parseInt(idx, 10) - 1
````

Linha 19735:
````javascript
val = paramsMapTest[nm]
````

Linha 19738:
````javascript
re = new RegExp('\\{' + escapeRegExp(nm) + '\\}', 'gi')
````

Linha 19739:
````javascript
processedResponse = processedResponse.replace(re, val)
````

Linha 19744:
````javascript
mentionedJidsTest = info.message?.extendedTextMessage?.contextInfo?.mentionedJid || []
````

Linha 19745:
````javascript
mentionsToIncludeTest = Array.isArray(mentionedJidsTest) ? mentionedJidsTest : []
````

Linha 19746:
````javascript
mentionsToIncludeTest = [menc_os2]
````

Linha 19747:
````javascript
mentionsTextTest = Array.isArray(mentionsToIncludeTest) && mentionsToIncludeTest.length ? mentionsToIncludeTest.map(m => '@' + getUserName(m)).join(' ') : ''
````

Linha 19748:
````javascript
processedResponse = processedResponse.replace(/\{mention\}/gi, mentionsTextTest)
````

Linha 19749:
````javascript
processedResponse = processedResponse.replace(/\{mentions\}/gi, mentionsTextTest)
````

Linha 19750:
````javascript
quotedTextTest = (quotedMessageContent && (quotedMessageContent.conversation || quotedMessageContent.extendedTextMessage?.text)) || ''
````

Linha 19751:
````javascript
processedResponse = processedResponse.replace(/\{quoted\}/gi, quotedTextTest)
````

Linha 19752:
````javascript
groupDescTest = (groupMetadata && groupMetadata.desc) ? groupMetadata.desc : ''
````

Linha 19753:
````javascript
latencyTest = info?.messageTimestamp ? ((Date.now() - info.messageTimestamp * 1000) / 1000).toFixed(3) : null
````

Linha 19754:
````javascript
processedResponse = processedResponse.replace(/\{(?:groupdesc|descricao|desc)\}/gi, groupDescTest)
````

Linha 19755:
````javascript
processedResponse = processedResponse.replace(/\{(?:velocidade|speed|latency)\}/gi, `${latencyTest}s`)
````

Linha 19757:
````javascript
mentionedJidsExec = info.message?.extendedTextMessage?.contextInfo?.mentionedJid || []
````

Linha 19758:
````javascript
mentionsToIncludeExec = Array.isArray(mentionedJidsExec) ? mentionedJidsExec : []
````

Linha 19765:
````javascript
content = processedResponse.content || 'Resposta personalizada'
````

Linha 19767:
````javascript
allArgsExec = testArgsStr || ''
````

Linha 19768:
````javascript
argsListExec = parseArgsFromString(allArgsExec)
````

Linha 19769:
````javascript
paramsMapExec = {}
````

Linha 19771:
````javascript
i = 0
````

Linha 19772:
````javascript
p = settings.params[i]
````

Linha 19776:
````javascript
content = content.replace(/\{(?:args|all)\}/gi, allArgsExec)
````

Linha 19777:
````javascript
content = content.replace(/\{(\d+)\}/g, (m, idx) => {
              const i = parseInt(idx, 10) - 1;
              return argsListExec[i] || '';
            })
````

Linha 19778:
````javascript
i = parseInt(idx, 10) - 1
````

Linha 19784:
````javascript
val = paramsMapExec[nm]
````

Linha 19787:
````javascript
re = new RegExp('\\{' + escapeRegExp(nm) + '\\}', 'gi')
````

Linha 19788:
````javascript
content = content.replace(re, val)
````

Linha 19793:
````javascript
mentionedJidsExec = info.message?.extendedTextMessage?.contextInfo?.mentionedJid || []
````

Linha 19794:
````javascript
mentionsToIncludeExec = Array.isArray(mentionedJidsExec) ? mentionedJidsExec : []
````

Linha 19796:
````javascript
mentionsToIncludeExec = [menc_os2]
````

Linha 19798:
````javascript
mentionTextExec = mentionsToIncludeExec.length > 0 ? mentionsToIncludeExec.map(m => '@' + getUserName(m)).join(' ') : ''
````

Linha 19799:
````javascript
content = content.replace(/\{mention\}/gi, mentionTextExec)
````

Linha 19800:
````javascript
content = content.replace(/\{mentions\}/gi, mentionTextExec)
````

Linha 19801:
````javascript
quotedEx = (quotedMessageContent && (quotedMessageContent.conversation || quotedMessageContent.extendedTextMessage?.text)) || ''
````

Linha 19802:
````javascript
content = content.replace(/\{quoted\}/gi, quotedEx)
````

Linha 19803:
````javascript
groupDescText = (groupMetadata && groupMetadata.desc) ? groupMetadata.desc : ''
````

Linha 19804:
````javascript
latencyText = info?.messageTimestamp ? ((Date.now() - info.messageTimestamp * 1000) / 1000).toFixed(3) : null
````

Linha 19805:
````javascript
content = content.replace(/\{(?:groupdesc|descricao|desc)\}/gi, groupDescText)
````

Linha 19806:
````javascript
content = content.replace(/\{(?:velocidade|speed|latency)\}/gi, `${latencyText}s`)
````

Linha 19813:
````javascript
imageBuffer = processedResponse.buffer ? Buffer.from(processedResponse.buffer, 'base64') : null
````

Linha 19815:
````javascript
caption = processedResponse.caption || ''
````

Linha 19816:
````javascript
caption = caption
                .replace(/{prefixo}/gi, groupPrefix)
                .replace(/{prefix}/gi, groupPrefix)
                .replace(/{nomedono}/gi, nomedono)
                .replace(/{numerodono}/gi, numerodono)
                .replace(/{nomebot}/gi, nomebot)
                .replace(/{user}/gi, pushname || 'Usuário')
                .replace(/{grupo}/gi, isGroup ? groupName : 'Privado')
````

Linha 19825:
````javascript
caption = caption.replace(/\{(?:args|all)\}/gi, testArgsStr || '')
````

Linha 19826:
````javascript
caption = caption.replace(/\{(\d+)\}/g, (m, idx) => {
                const i = parseInt(idx, 10) - 1;
                return argsListTest[i] || '';
              })
````

Linha 19827:
````javascript
i = parseInt(idx, 10) - 1
````

Linha 19833:
````javascript
val = paramsMapTest[nm]
````

Linha 19836:
````javascript
re = new RegExp('\\{' + escapeRegExp(nm) + '\\}', 'gi')
````

Linha 19837:
````javascript
caption = caption.replace(re, val)
````

Linha 19842:
````javascript
mentionedJidsTest = info.message?.extendedTextMessage?.contextInfo?.mentionedJid || []
````

Linha 19843:
````javascript
mentionsToIncludeTest = Array.isArray(mentionedJidsTest) ? mentionedJidsTest : []
````

Linha 19844:
````javascript
mentionsToIncludeTest = [menc_os2]
````

Linha 19845:
````javascript
mentionsTextTest = Array.isArray(mentionsToIncludeTest) && mentionsToIncludeTest.length ? mentionsToIncludeTest.map(m => '@' + getUserName(m)).join(' ') : ''
````

Linha 19846:
````javascript
caption = caption.replace(/\{mention\}/gi, mentionsTextTest)
````

Linha 19847:
````javascript
caption = caption.replace(/\{mentions\}/gi, mentionsTextTest)
````

Linha 19848:
````javascript
quotedTextTest = (quotedMessageContent && (quotedMessageContent.conversation || quotedMessageContent.extendedTextMessage?.text)) || ''
````

Linha 19849:
````javascript
caption = caption.replace(/\{quoted\}/gi, quotedTextTest)
````

Linha 19850:
````javascript
groupDescMediaTest = (groupMetadata && groupMetadata.desc) ? groupMetadata.desc : ''
````

Linha 19851:
````javascript
latencyMediaTest = info?.messageTimestamp ? ((Date.now() - info.messageTimestamp * 1000) / 1000).toFixed(3) : null
````

Linha 19852:
````javascript
caption = caption.replace(/\{(?:groupdesc|descricao|desc)\}/gi, groupDescMediaTest)
````

Linha 19853:
````javascript
caption = caption.replace(/\{(?:velocidade|speed|latency)\}/gi, `${latencyMediaTest}s`)
````

Linha 19861:
````javascript
videoBuffer = processedResponse.buffer ? Buffer.from(processedResponse.buffer, 'base64') : null
````

Linha 19863:
````javascript
caption = processedResponse.caption || ''
````

Linha 19864:
````javascript
caption = caption
                .replace(/{prefixo}/gi, groupPrefix)
                .replace(/{prefix}/gi, groupPrefix)
                .replace(/{nomedono}/gi, nomedono)
                .replace(/{numerodono}/gi, numerodono)
                .replace(/{nomebot}/gi, nomebot)
                .replace(/{user}/gi, pushname || 'Usuário')
                .replace(/{grupo}/gi, isGroup ? groupName : 'Privado')
````

Linha 19872:
````javascript
caption = caption.replace(/\{(?:args|all)\}/gi, testArgsStr || '')
````

Linha 19873:
````javascript
caption = caption.replace(/\{(\d+)\}/g, (m, idx) => {
                  const i = parseInt(idx, 10) - 1;
                  return argsListTest[i] || '';
                })
````

Linha 19874:
````javascript
i = parseInt(idx, 10) - 1
````

Linha 19880:
````javascript
val = paramsMapTest[nm]
````

Linha 19883:
````javascript
re = new RegExp('\\{' + escapeRegExp(nm) + '\\}', 'gi')
````

Linha 19884:
````javascript
caption = caption.replace(re, val)
````

Linha 19889:
````javascript
mentionedJidsTest = info.message?.extendedTextMessage?.contextInfo?.mentionedJid || []
````

Linha 19890:
````javascript
mentionsTextTest = Array.isArray(mentionedJidsTest) && mentionedJidsTest.length ? mentionedJidsTest.map(m => '@' + getUserName(m)).join(' ') : ''
````

Linha 19891:
````javascript
caption = caption.replace(/\{mention\}/gi, mentionsTextTest)
````

Linha 19892:
````javascript
caption = caption.replace(/\{mentions\}/gi, mentionsTextTest)
````

Linha 19893:
````javascript
quotedTextTest = (quotedMessageContent && (quotedMessageContent.conversation || quotedMessageContent.extendedTextMessage?.text)) || ''
````

Linha 19894:
````javascript
caption = caption.replace(/\{quoted\}/gi, quotedTextTest)
````

Linha 19902:
````javascript
audioBuffer = processedResponse.buffer ? Buffer.from(processedResponse.buffer, 'base64') : null
````

Linha 19911:
````javascript
stickerBuffer = processedResponse.buffer ? Buffer.from(processedResponse.buffer, 'base64') : null
````



### Retorno de normalizar — [start/dados/src/utils/helpers.js:215](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:215>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 216:
````javascript
return '';
````

### Retorno de findCustomCommand — [start/dados/src/utils/database.js:2377](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2377>)

### Retorno de parseArgsFromString — [start/dados/src/utils/helpers.js:1210](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:1210>)

### Retorno de validateParamValue — [start/dados/src/utils/helpers.js:1245](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:1245>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1246:
````javascript
return { ok: true };
````

Linha 1252:
````javascript
return { ok: false, message: `Parâmetro ${def.name} é obrigatório.` };
````

Linha 1254:
````javascript
return { ok: true };
````

Linha 1258:
````javascript
return { ok: false, message: `Parâmetro ${def.name} deve ser um inteiro.` };
````

Linha 1259:
````javascript
return { ok: false, message: `Parâmetro ${def.name} deve ser >= ${def.min}.` };
````

Linha 1260:
````javascript
return { ok: false, message: `Parâmetro ${def.name} deve ser <= ${def.max}.` };
````

Linha 1261:
````javascript
return { ok: true };
````

Linha 1266:
````javascript
return { ok: false, message: `Parâmetro ${def.name} deve ser numérico.` };
````

Linha 1267:
````javascript
return { ok: false, message: `Parâmetro ${def.name} deve ser >= ${def.min}.` };
````

Linha 1268:
````javascript
return { ok: false, message: `Parâmetro ${def.name} deve ser <= ${def.max}.` };
````

Linha 1269:
````javascript
return { ok: true };
````

Linha 1274:
````javascript
return { ok: false, message: `Parâmetro ${def.name} deve ser booleano (true/false).` };
````

Linha 1276:
````javascript
return { ok: true };
````

Linha 1283:
````javascript
return { ok: false, message: `Padrão regex inválido: ${def.pattern}` };
````

Linha 1288:
````javascript
return { ok: false, message: `Parâmetro ${def.name} deve ser um de: ${def.enum.join(', ')}` };
````

Linha 1290:
````javascript
return { ok: true };
````

Linha 1294:
````javascript
return { ok: true };
````

### Retorno de buildUsageFromParams — [start/dados/src/utils/helpers.js:1190](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:1190>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1201:
````javascript
return `${trigger}${parts.length ? ' ' + parts.join(' ') : ''}`;
````

Montagem dos retornos:

Linha 1192:
````javascript
parts = params.map(p => {
    const type = (p.type || 'string');
    const rest = p.rest ? '...' : '';
    const def = typeof p.default !== 'undefined' ? `=${p.default}` : '';
    const minMax = (typeof p.min !== 'undefined' || typeof p.max !== 'undefined') ? `:${p.min || ''}-${p.max || ''}` : '';
    const enumList = Array.isArray(p.enum) && p.enum.length ? `:${p.enum.join('|')}` : '';
    const core = `${p.name}:${type}${rest}${def}${minMax}${enumList}`;
    return p.required ? `<${core}>` : `[${core}]`;
  })
````

Linha 1193:
````javascript
type = (p.type || 'string')
````

Linha 1194:
````javascript
rest = p.rest ? '...' : ''
````

Linha 1195:
````javascript
def = typeof p.default !== 'undefined' ? `=${p.default}` : ''
````

Linha 1196:
````javascript
minMax = (typeof p.min !== 'undefined' || typeof p.max !== 'undefined') ? `:${p.min || ''}-${p.max || ''}` : ''
````

Linha 1197:
````javascript
enumList = Array.isArray(p.enum) && p.enum.length ? `:${p.enum.join('|')}` : ''
````

Linha 1198:
````javascript
core = `${p.name}:${type}${rest}${def}${minMax}${enumList}`
````

### Retorno de escapeRegExp — [start/dados/src/utils/helpers.js:1229](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:1229>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1230:
````javascript
return '';
````

### Retorno de getUserName — [start/dados/src/utils/helpers.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:451>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 452:
````javascript
return 'unknown';
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
image: imageBuffer (linha 19856)

video: videoBuffer (linha 19897)

audio: audioBuffer (linha 19905)

ptt: processedResponse.ptt || false (linha 19907)

sticker: stickerBuffer (linha 19914)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
19628: se (!isOwner)
19630: se (!q)
19640: se (settings && settings.params && settings.params.length)
19644: se (restIndexTest !== -1 && restIndexTest < settings.params.length)
19645: se (argsListTest.length > restIndexTest)
19652: se (Array.isArray(argsListTest) && argsListTest.some(t => t.includes('=')))
19657: se (idxEq > 0)
19668: se (Object.prototype.hasOwnProperty.call(namedMapTest, p.name))
19672: se (restIndexTest !== -1)
19682: se ((val === '' || typeof val === 'undefined') && typeof p.default !== 'undefined')
19686: se (p.required && (typeof val === 'undefined' || val === ''))
19687: se (typeof val !== 'undefined' && val !== '')
19689: se (!check.ok)
19692: se (missingTest.length)
19698: se (!cmd)
19708: se (typeof processedResponse === 'string')
19721: se (Array.isArray(settings.params))
19734: se (!Object.prototype.hasOwnProperty.call(paramsMapTest, nm))
19736: se (typeof val === 'undefined' || val === '')
19746: se (!mentionsToIncludeTest.length && typeof menc_os2 !== 'undefined' && menc_os2)
19754: se (groupDescTest)
19755: se (latencyTest !== null)
19759: se (mentionsToIncludeExec.length > 0)
19764: se (processedResponse.type === 'text')
19770: se (Array.isArray(settings.params))
19783: se (!Object.prototype.hasOwnProperty.call(paramsMapExec, nm))
19785: se (typeof val === 'undefined' || val === '')
19795: se (!mentionsToIncludeExec.length && typeof menc_os2 !== 'undefined' && menc_os2)
19805: se (groupDescText)
19806: se (latencyText !== null)
19807: se (mentionsToIncludeExec.length > 0)
19812: se (processedResponse.type === 'image')
19814: se (imageBuffer)
19832: se (!Object.prototype.hasOwnProperty.call(paramsMapTest, nm))
19834: se (typeof val === 'undefined' || val === '')
19844: se (!mentionsToIncludeTest.length && typeof menc_os2 !== 'undefined' && menc_os2)
19852: se (groupDescMediaTest)
19853: se (latencyMediaTest !== null)
19860: se (processedResponse.type === 'video')
19862: se (videoBuffer)
19879: se (!Object.prototype.hasOwnProperty.call(paramsMapTest, nm))
19881: se (typeof val === 'undefined' || val === '')
19901: se (processedResponse.type === 'audio')
19903: se (audioBuffer)
19910: se (processedResponse.type === 'sticker')
19912: se (stickerBuffer)
````
Barreiras locais de papel/contexto:

index.js:19628
````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````

**Local:** [index.js:19625](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:19625>) até linha 19922.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'testcmd':
      case 'testarcmd':
        try {
          if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
          
          if (!q) {
            return reply(`❌ Forneça o nome do comando para testar.\n\nExemplo: ${groupPrefix}testcmd bemvindo`);
          }
          
          const rawParts = q.trim().split(/ +/);
          const testTrigger = rawParts[0] || '';
          const testArgsStr = rawParts.slice(1).join(' ');
          const normalizedTrigger = normalizar(testTrigger).replace(/\s+/g, '');
          const cmd = findCustomCommand(normalizedTrigger);
          const settings = cmd?.settings || {};
          if (settings && settings.params && settings.params.length) {
            const argsForTest = testArgsStr || '';
            let argsListTest = parseArgsFromString(argsForTest);
            const restIndexTest = settings.params.findIndex(p => p.rest);
            if (restIndexTest !== -1 && restIndexTest < settings.params.length) {
              if (argsListTest.length > restIndexTest) {
                const restVal = argsListTest.slice(restIndexTest).join(' ');
                argsListTest = argsListTest.slice(0, restIndexTest);
                argsListTest[restIndexTest] = restVal;
              }
            }
            // Support named args in test mode (key=value)
            if (Array.isArray(argsListTest) && argsListTest.some(t => t.includes('='))) {
              const namedMapTest = {};
              const remainingPos = [];
              for (const t of argsListTest) {
                const idxEq = t.indexOf('=');
                if (idxEq > 0) {
                  const k = normalizar(t.slice(0, idxEq)).replace(/\s+/g, '_');
                  const v = t.slice(idxEq + 1);
                  namedMapTest[k] = v;
                } else {
                  remainingPos.push(t);
                }
              }
              const finalTestArgs = [];
              for (let i = 0; i < settings.params.length; i++) {
                const p = settings.params[i];
                if (Object.prototype.hasOwnProperty.call(namedMapTest, p.name)) finalTestArgs[i] = namedMapTest[p.name];
                else finalTestArgs[i] = remainingPos.length ? remainingPos.shift() : '';
              }
              // join rest if any
              if (restIndexTest !== -1) {
                const restVal = finalTestArgs.slice(restIndexTest).join(' ');
                finalTestArgs.splice(restIndexTest, finalTestArgs.length - restIndexTest, restVal);
              }
              argsListTest = finalTestArgs;
            }
            const missingTest = [];
            for (let i = 0; i < settings.params.length; i++) {
              const p = settings.params[i];
              let val = typeof argsListTest[i] !== 'undefined' ? argsListTest[i] : '';
              if ((val === '' || typeof val === 'undefined') && typeof p.default !== 'undefined') {
                val = p.default;
                argsListTest[i] = val;
              }
              if (p.required && (typeof val === 'undefined' || val === '')) missingTest.push(p.name);
              if (typeof val !== 'undefined' && val !== '') {
                const check = validateParamValue(val, p);
                if (!check.ok) return reply(`❌ Parâmetro inválido: ${check.message}`);
              }
            }
            if (missingTest.length) {
              const usage = cmd.usage || buildUsageFromParams(cmd.trigger, settings.params);
              return reply(`❌ Faltam parâmetros obrigatórios: ${missingTest.map(m => m.name).join(', ')}\nUso: ${usage}`);
            }
          }
          
          if (!cmd) {
            return reply(`❌ Comando "${q}" não encontrado.\n\nUse ${groupPrefix}listcmd para ver todos os comandos.`);
          }
          
          await reply(`🧪 *Testando comando: ${cmd.trigger}*\n\n_Executando..._`);
          
          // Simular execução
          const responseData = cmd.response;
          let processedResponse = responseData;
          
          if (typeof processedResponse === 'string') {
            processedResponse = processedResponse
              .replace(/{prefixo}/gi, groupPrefix)
              .replace(/{prefix}/gi, groupPrefix)
              .replace(/{nomedono}/gi, nomedono)
              .replace(/{numerodono}/gi, numerodono)
              .replace(/{nomebot}/gi, nomebot)
              .replace(/{user}/gi, pushname || 'Usuário')
              .replace(/{grupo}/gi, isGroup ? groupName : 'Privado');
            // extras de teste: args/posições/menção/quoted
            const testArgs = testArgsStr || '';
            const argsListTest = parseArgsFromString(testArgs);
            const paramsMapTest = {};
            if (Array.isArray(settings.params)) {
              for (let i = 0; i < settings.params.length; i++) {
                const p = settings.params[i];
                paramsMapTest[p.name] = argsListTest[i] || '';
              }
            }
            processedResponse = processedResponse.replace(/\{(?:args|all)\}/gi, testArgs);
            processedResponse = processedResponse.replace(/\{(\d+)\}/g, (m, idx) => {
              const i = parseInt(idx, 10) - 1;
              return argsListTest[i] || '';
            });
            // Named param replacements in test mode
            for (const nm in paramsMapTest) {
              if (!Object.prototype.hasOwnProperty.call(paramsMapTest, nm)) continue;
              const val = paramsMapTest[nm];
              if (typeof val === 'undefined' || val === '') continue;
              try {
                const re = new RegExp('\\{' + escapeRegExp(nm) + '\\}', 'gi');
                processedResponse = processedResponse.replace(re, val);
              } catch (err) {
                console.warn('Warn: Invalid param name during test regex replace:', nm, err.message);
              }
            }
            const mentionedJidsTest = info.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
            let mentionsToIncludeTest = Array.isArray(mentionedJidsTest) ? mentionedJidsTest : [];
            if (!mentionsToIncludeTest.length && typeof menc_os2 !== 'undefined' && menc_os2) mentionsToIncludeTest = [menc_os2];
            const mentionsTextTest = Array.isArray(mentionsToIncludeTest) && mentionsToIncludeTest.length ? mentionsToIncludeTest.map(m => '@' + getUserName(m)).join(' ') : '';
            processedResponse = processedResponse.replace(/\{mention\}/gi, mentionsTextTest);
            processedResponse = processedResponse.replace(/\{mentions\}/gi, mentionsTextTest);
            const quotedTextTest = (quotedMessageContent && (quotedMessageContent.conversation || quotedMessageContent.extendedTextMessage?.text)) || '';
            processedResponse = processedResponse.replace(/\{quoted\}/gi, quotedTextTest);
            const groupDescTest = (groupMetadata && groupMetadata.desc) ? groupMetadata.desc : '';
            const latencyTest = info?.messageTimestamp ? ((Date.now() - info.messageTimestamp * 1000) / 1000).toFixed(3) : null;
            if (groupDescTest) processedResponse = processedResponse.replace(/\{(?:groupdesc|descricao|desc)\}/gi, groupDescTest);
            if (latencyTest !== null) processedResponse = processedResponse.replace(/\{(?:velocidade|speed|latency)\}/gi, `${latencyTest}s`);
            
            const mentionedJidsExec = info.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
            const mentionsToIncludeExec = Array.isArray(mentionedJidsExec) ? mentionedJidsExec : [];
            if (mentionsToIncludeExec.length > 0) {
              await reply(processedResponse, { mentions: mentionsToIncludeExec });
            } else {
              await reply(processedResponse);
            }
          } else if (processedResponse.type === 'text') {
            let content = processedResponse.content || 'Resposta personalizada';
            // replacing with test args
            const allArgsExec = testArgsStr || '';
            const argsListExec = parseArgsFromString(allArgsExec);
            const paramsMapExec = {};
            if (Array.isArray(settings.params)) {
              for (let i = 0; i < settings.params.length; i++) {
                const p = settings.params[i];
                paramsMapExec[p.name] = argsListExec[i] || '';
              }
            }
            content = content.replace(/\{(?:args|all)\}/gi, allArgsExec);
            content = content.replace(/\{(\d+)\}/g, (m, idx) => {
              const i = parseInt(idx, 10) - 1;
              return argsListExec[i] || '';
            });
            // replace named params
            for (const nm in paramsMapExec) {
              if (!Object.prototype.hasOwnProperty.call(paramsMapExec, nm)) continue;
              const val = paramsMapExec[nm];
              if (typeof val === 'undefined' || val === '') continue;
              try {
                const re = new RegExp('\\{' + escapeRegExp(nm) + '\\}', 'gi');
                content = content.replace(re, val);
              } catch (err) {
                console.warn('Warn: Invalid param name during exec regex replace:', nm, err.message);
              }
            }
            const mentionedJidsExec = info.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
            let mentionsToIncludeExec = Array.isArray(mentionedJidsExec) ? mentionedJidsExec : [];
            if (!mentionsToIncludeExec.length && typeof menc_os2 !== 'undefined' && menc_os2) {
              mentionsToIncludeExec = [menc_os2];
            }
            const mentionTextExec = mentionsToIncludeExec.length > 0 ? mentionsToIncludeExec.map(m => '@' + getUserName(m)).join(' ') : '';
            content = content.replace(/\{mention\}/gi, mentionTextExec);
            content = content.replace(/\{mentions\}/gi, mentionTextExec);
            const quotedEx = (quotedMessageContent && (quotedMessageContent.conversation || quotedMessageContent.extendedTextMessage?.text)) || '';
            content = content.replace(/\{quoted\}/gi, quotedEx);
            const groupDescText = (groupMetadata && groupMetadata.desc) ? groupMetadata.desc : '';
            const latencyText = info?.messageTimestamp ? ((Date.now() - info.messageTimestamp * 1000) / 1000).toFixed(3) : null;
            if (groupDescText) content = content.replace(/\{(?:groupdesc|descricao|desc)\}/gi, groupDescText);
            if (latencyText !== null) content = content.replace(/\{(?:velocidade|speed|latency)\}/gi, `${latencyText}s`);
            if (mentionsToIncludeExec.length > 0) {
              await reply(content, { mentions: mentionsToIncludeExec });
            } else {
              await reply(content);
            }
          } else if (processedResponse.type === 'image') {
            const imageBuffer = processedResponse.buffer ? Buffer.from(processedResponse.buffer, 'base64') : null;
            if (imageBuffer) {
              let caption = processedResponse.caption || '';
              caption = caption
                .replace(/{prefixo}/gi, groupPrefix)
                .replace(/{prefix}/gi, groupPrefix)
                .replace(/{nomedono}/gi, nomedono)
                .replace(/{numerodono}/gi, numerodono)
                .replace(/{nomebot}/gi, nomebot)
                .replace(/{user}/gi, pushname || 'Usuário')
                .replace(/{grupo}/gi, isGroup ? groupName : 'Privado');
              // extras: args/posições/menção/quoted
              caption = caption.replace(/\{(?:args|all)\}/gi, testArgsStr || '');
              caption = caption.replace(/\{(\d+)\}/g, (m, idx) => {
                const i = parseInt(idx, 10) - 1;
                return argsListTest[i] || '';
              });
              // Named param replacements in caption for media
              for (const nm in paramsMapTest) {
                if (!Object.prototype.hasOwnProperty.call(paramsMapTest, nm)) continue;
                const val = paramsMapTest[nm];
                if (typeof val === 'undefined' || val === '') continue;
                try {
                  const re = new RegExp('\\{' + escapeRegExp(nm) + '\\}', 'gi');
                  caption = caption.replace(re, val);
                } catch (err) {
                  console.warn('Warn: Invalid param name during caption test regex replace:', nm, err.message);
                }
              }
              const mentionedJidsTest = info.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
              let mentionsToIncludeTest = Array.isArray(mentionedJidsTest) ? mentionedJidsTest : [];
              if (!mentionsToIncludeTest.length && typeof menc_os2 !== 'undefined' && menc_os2) mentionsToIncludeTest = [menc_os2];
              const mentionsTextTest = Array.isArray(mentionsToIncludeTest) && mentionsToIncludeTest.length ? mentionsToIncludeTest.map(m => '@' + getUserName(m)).join(' ') : '';
              caption = caption.replace(/\{mention\}/gi, mentionsTextTest);
              caption = caption.replace(/\{mentions\}/gi, mentionsTextTest);
              const quotedTextTest = (quotedMessageContent && (quotedMessageContent.conversation || quotedMessageContent.extendedTextMessage?.text)) || '';
              caption = caption.replace(/\{quoted\}/gi, quotedTextTest);
              const groupDescMediaTest = (groupMetadata && groupMetadata.desc) ? groupMetadata.desc : '';
              const latencyMediaTest = info?.messageTimestamp ? ((Date.now() - info.messageTimestamp * 1000) / 1000).toFixed(3) : null;
              if (groupDescMediaTest) caption = caption.replace(/\{(?:groupdesc|descricao|desc)\}/gi, groupDescMediaTest);
              if (latencyMediaTest !== null) caption = caption.replace(/\{(?:velocidade|speed|latency)\}/gi, `${latencyMediaTest}s`);
              
              await nazu.sendMessage(from, {
                image: imageBuffer,
                caption: caption
              }, { quoted: info, mentions: mentionsToIncludeTest });
            }
          } else if (processedResponse.type === 'video') {
            const videoBuffer = processedResponse.buffer ? Buffer.from(processedResponse.buffer, 'base64') : null;
            if (videoBuffer) {
              let caption = processedResponse.caption || '';
              caption = caption
                .replace(/{prefixo}/gi, groupPrefix)
                .replace(/{prefix}/gi, groupPrefix)
                .replace(/{nomedono}/gi, nomedono)
                .replace(/{numerodono}/gi, numerodono)
                .replace(/{nomebot}/gi, nomebot)
                .replace(/{user}/gi, pushname || 'Usuário')
                .replace(/{grupo}/gi, isGroup ? groupName : 'Privado');
                caption = caption.replace(/\{(?:args|all)\}/gi, testArgsStr || '');
                caption = caption.replace(/\{(\d+)\}/g, (m, idx) => {
                  const i = parseInt(idx, 10) - 1;
                  return argsListTest[i] || '';
                });
                // Named param replacements in video caption
                for (const nm in paramsMapTest) {
                  if (!Object.prototype.hasOwnProperty.call(paramsMapTest, nm)) continue;
                  const val = paramsMapTest[nm];
                  if (typeof val === 'undefined' || val === '') continue;
                  try {
                    const re = new RegExp('\\{' + escapeRegExp(nm) + '\\}', 'gi');
                    caption = caption.replace(re, val);
                  } catch (err) {
                    console.warn('Warn: Invalid param name during video caption test regex replace:', nm, err.message);
                  }
                }
                const mentionedJidsTest = info.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
                const mentionsTextTest = Array.isArray(mentionedJidsTest) && mentionedJidsTest.length ? mentionedJidsTest.map(m => '@' + getUserName(m)).join(' ') : '';
                caption = caption.replace(/\{mention\}/gi, mentionsTextTest);
                caption = caption.replace(/\{mentions\}/gi, mentionsTextTest);
                const quotedTextTest = (quotedMessageContent && (quotedMessageContent.conversation || quotedMessageContent.extendedTextMessage?.text)) || '';
                caption = caption.replace(/\{quoted\}/gi, quotedTextTest);
              
              await nazu.sendMessage(from, {
                video: videoBuffer,
                caption: caption
              }, { quoted: info, mentions: mentionsToIncludeTest });
            }
          } else if (processedResponse.type === 'audio') {
            const audioBuffer = processedResponse.buffer ? Buffer.from(processedResponse.buffer, 'base64') : null;
            if (audioBuffer) {
              await nazu.sendMessage(from, {
                audio: audioBuffer,
                mimetype: 'audio/mp4',
                ptt: processedResponse.ptt || false
              }, { quoted: info });
            }
          } else if (processedResponse.type === 'sticker') {
            const stickerBuffer = processedResponse.buffer ? Buffer.from(processedResponse.buffer, 'base64') : null;
            if (stickerBuffer) {
              await nazu.sendMessage(from, {
                sticker: stickerBuffer
              }, { quoted: info });
            }
          }
        } catch (e) {
          console.error('Erro no comando testcmd:', e);
          await reply("❌ Ocorreu um erro ao testar o comando personalizado.");
        }
        break;
````

### Funções vinculadas

- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)
- [findCustomCommand — start/dados/src/utils/database.js:2377](../funcoes/F01317.md)
- [parseArgsFromString — start/dados/src/utils/helpers.js:1210](../funcoes/F01421.md)
- [validateParamValue — start/dados/src/utils/helpers.js:1245](../funcoes/F01424.md)
- [buildUsageFromParams — start/dados/src/utils/helpers.js:1190](../funcoes/F01420.md)
- [escapeRegExp — start/dados/src/utils/helpers.js:1229](../funcoes/F01422.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [loadCustomCommands — start/dados/src/utils/database.js:2341](../funcoes/F01314.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim().split`, `q.trim`, `rawParts.slice(1).join`, `rawParts.slice`, `normalizar(testTrigger).replace`, `settings.params.findIndex`, `argsListTest.slice(restIndexTest).join`, `argsListTest.slice`, `Array.isArray`, `argsListTest.some`, `t.includes`, `t.indexOf`, `normalizar(t.slice(0, idxEq)).replace`, `t.slice`, `remainingPos.push`, `Object.prototype.hasOwnProperty.call`, `remainingPos.shift`, `finalTestArgs.slice(restIndexTest).join`, `finalTestArgs.slice`, `finalTestArgs.splice`, `missingTest.push`, `missingTest.map(m => m.name).join`, `missingTest.map`, `processedResponse
              .replace(/{prefixo}/gi, groupPrefix)
              .replace(/{prefix}/gi, groupPrefix)
              .replace(/{nomedono}/gi, nomedono)
              .replace(/{numerodono}/gi, numerodono)
              .replace(/{nomebot}/gi, nomebot)
              .replace(/{user}/gi, pushname || 'Usuário')
              .replace`, `processedResponse
              .replace(/{prefixo}/gi, groupPrefix)
              .replace(/{prefix}/gi, groupPrefix)
              .replace(/{nomedono}/gi, nomedono)
              .replace(/{numerodono}/gi, numerodono)
              .replace(/{nomebot}/gi, nomebot)
              .replace`, `processedResponse
              .replace(/{prefixo}/gi, groupPrefix)
              .replace(/{prefix}/gi, groupPrefix)
              .replace(/{nomedono}/gi, nomedono)
              .replace(/{numerodono}/gi, numerodono)
              .replace`, `processedResponse
              .replace(/{prefixo}/gi, groupPrefix)
              .replace(/{prefix}/gi, groupPrefix)
              .replace(/{nomedono}/gi, nomedono)
              .replace`, `processedResponse
              .replace(/{prefixo}/gi, groupPrefix)
              .replace(/{prefix}/gi, groupPrefix)
              .replace`, `processedResponse
              .replace(/{prefixo}/gi, groupPrefix)
              .replace`, `processedResponse
              .replace`, `processedResponse.replace`, `parseInt`, `console.warn`, `mentionsToIncludeTest.map(m => '@' + getUserName(m)).join`, `mentionsToIncludeTest.map`, `((Date.now() - info.messageTimestamp * 1000) / 1000).toFixed`, `Date.now`, `content.replace`, `mentionsToIncludeExec.map(m => '@' + getUserName(m)).join`, `mentionsToIncludeExec.map`, `Buffer.from`, `caption
                .replace(/{prefixo}/gi, groupPrefix)
                .replace(/{prefix}/gi, groupPrefix)
                .replace(/{nomedono}/gi, nomedono)
                .replace(/{numerodono}/gi, numerodono)
                .replace(/{nomebot}/gi, nomebot)
                .replace(/{user}/gi, pushname || 'Usuário')
                .replace`, `caption
                .replace(/{prefixo}/gi, groupPrefix)
                .replace(/{prefix}/gi, groupPrefix)
                .replace(/{nomedono}/gi, nomedono)
                .replace(/{numerodono}/gi, numerodono)
                .replace(/{nomebot}/gi, nomebot)
                .replace`, `caption
                .replace(/{prefixo}/gi, groupPrefix)
                .replace(/{prefix}/gi, groupPrefix)
                .replace(/{nomedono}/gi, nomedono)
                .replace(/{numerodono}/gi, numerodono)
                .replace`, `caption
                .replace(/{prefixo}/gi, groupPrefix)
                .replace(/{prefix}/gi, groupPrefix)
                .replace(/{nomedono}/gi, nomedono)
                .replace`, `caption
                .replace(/{prefixo}/gi, groupPrefix)
                .replace(/{prefix}/gi, groupPrefix)
                .replace`, `caption
                .replace(/{prefixo}/gi, groupPrefix)
                .replace`, `caption
                .replace`, `caption.replace`, `mentionedJidsTest.map(m => '@' + getUserName(m)).join`, `mentionedJidsTest.map`, `console.error`


# C0264 — !addblackglobal

---
**Comando(s):** `!addblackglobal`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Apenas o dono pode adicionar usuários à blacklist global.");
````


**Resposta:**

Envio em index.js:19926 — `reply`:

````javascript
reply("Apenas o dono pode adicionar usuários à blacklist global.")
````

Envio em index.js:19927 — `reply`:

````javascript
reply(`Marque o usuário ou forneça o número (ex: ${prefix}addblackglobal @usuario motivo).`)
````

Envio em index.js:19959 — `reply`:

````javascript
reply('❌ Número inválido! Use um número completo (ex: 5511999998888)')
````

Envio em index.js:19963 — `reply`:

````javascript
reply(result.message, {
            mentions: [targetUser]
          })
````

Envio em index.js:19968 — `reply`:

````javascript
reply("Ocorreu um erro ao adicionar à blacklist global 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 19928:
````javascript
reason = args.length > 1 ? args.slice(1).join(' ') : 'Não especificado'
````

Linha 19929:
````javascript
targetUser = menc_os2 || (q.split(' ')[0].includes('@') ? q.split(' ')[0] : (isValidJid(q.split(' ')[0]) || isValidLid(q.split(' ')[0])) ? q.split(' ')[0] : null)
````

Linha 19933:
````javascript
cleanNumber = q.split(' ')[0].replace(/\D/g, '')
````

Linha 19935:
````javascript
candidateJid = buildUserId(cleanNumber, config)
````

Linha 19938:
````javascript
participant = groupMetadata.participants.find(p => p.id === candidateJid || p.lid === candidateJid || (p.lid && p.lid.includes(cleanNumber)))
````

Linha 19940:
````javascript
targetUser = participant.lid
````

Linha 19947:
````javascript
lid = await getLidFromJidCached(nazu, candidateJid)
````

Linha 19949:
````javascript
targetUser = lid
````

Linha 19951:
````javascript
targetUser = candidateJid
````

Linha 19955:
````javascript
targetUser = candidateJid
````

Linha 19962:
````javascript
result = await addGlobalBlacklist(targetUser, reason, pushname, nazu)
````



### Retorno de isValidJid — [start/dados/src/utils/helpers.js:448](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:448>)

### Retorno de isValidLid — [start/dados/src/utils/helpers.js:447](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:447>)

### Retorno de buildUserId — [start/dados/src/utils/helpers.js:476](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:476>)

### Retorno de getLidFromJidCached — [start/dados/src/utils/helpers.js:71](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:71>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 73:
````javascript
return jid;
````

Linha 100:
````javascript
return lid;
````

Linha 107:
````javascript
return jid;
````

Montagem dos retornos:

Linha 85:
````javascript
result = await nazu.onWhatsApp(jid)
````

Linha 87:
````javascript
lid = result[0].lid
````

Linha 91:
````javascript
lid = lid.split(':')[0] + '@lid'
````

### Retorno de addGlobalBlacklist — [start/dados/src/utils/database.js:2679](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2679>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 2681:
````javascript
return {
      success: false,
      message: 'ID de usuário inválido. Use o LID ou marque o usuário.'
    };
````

Linha 2699:
````javascript
return {
      success: false,
      message: `✨ Usuário @${getUserName(userId)} já está na blacklist global!`
    };
````

Linha 2710:
````javascript
return {
      success: true,
      message: `🎉 Usuário @${getUserName(userId)} adicionado à blacklist global com sucesso! Motivo: ${reason || 'Não especificado'}`
    };
````

Linha 2715:
````javascript
return {
      success: false,
      message: '😥 Erro ao salvar a blacklist global. Tente novamente!'
    };
````

Montagem dos retornos:

Linha 2689:
````javascript
lid = await getLidFromJidCached(nazu, userId)
````

Linha 2690:
````javascript
userId = lid
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
19926: se (!isOwner)
19927: se (!menc_os2 && !q)
19932: se (!targetUser && q)
19934: se (cleanNumber.length >= 10)
19937: se (isGroup && groupMetadata?.participants)
19939: se (participant && participant.lid)
19944: se (!targetUser)
19948: se (lid && lid.includes('@lid'))
````
Barreiras locais de papel/contexto:

index.js:19926
````javascript
if (!isOwner) return reply("Apenas o dono pode adicionar usuários à blacklist global.");
````

**Local:** [index.js:19924](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:19924>) até linha 19970.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'addblackglobal':
        try {
          if (!isOwner) return reply("Apenas o dono pode adicionar usuários à blacklist global.");
          if (!menc_os2 && !q) return reply(`Marque o usuário ou forneça o número (ex: ${prefix}addblackglobal @usuario motivo).`);
          const reason = args.length > 1 ? args.slice(1).join(' ') : 'Não especificado';
          let targetUser = menc_os2 || (q.split(' ')[0].includes('@') ? q.split(' ')[0] : (isValidJid(q.split(' ')[0]) || isValidLid(q.split(' ')[0])) ? q.split(' ')[0] : null);

          // Se informou apenas número, tenta obter LID via onWhatsApp/cache
          if (!targetUser && q) {
            const cleanNumber = q.split(' ')[0].replace(/\D/g, '');
            if (cleanNumber.length >= 10) {
              const candidateJid = buildUserId(cleanNumber, config);
              // Se estamos em grupo, tentar buscar participando via metadata
              if (isGroup && groupMetadata?.participants) {
                const participant = groupMetadata.participants.find(p => p.id === candidateJid || p.lid === candidateJid || (p.lid && p.lid.includes(cleanNumber)));
                if (participant && participant.lid) {
                  targetUser = participant.lid;
                }
              }

              if (!targetUser) {
                // Tenta usar cache/onWhatsApp, mas permite JID como fallback
                try {
                  const lid = await getLidFromJidCached(nazu, candidateJid);
                  if (lid && lid.includes('@lid')) {
                    targetUser = lid;
                  } else {
                    targetUser = candidateJid;
                  }
                } catch (err) {
                  console.log('Erro ao obter LID via onWhatsApp:', err?.message || err);
                  targetUser = candidateJid;
                }
              }
            } else {
              return reply('❌ Número inválido! Use um número completo (ex: 5511999998888)');
            }
          }
          const result = await addGlobalBlacklist(targetUser, reason, pushname, nazu);
          await reply(result.message, {
            mentions: [targetUser]
          });
        } catch (e) {
          console.error('Erro no comando addblackglobal:', e);
          await reply("Ocorreu um erro ao adicionar à blacklist global 💔");
        }
        break;
````

### Funções vinculadas

- [isValidJid — start/dados/src/utils/helpers.js:448](../funcoes/F01401.md)
- [isValidLid — start/dados/src/utils/helpers.js:447](../funcoes/F01400.md)
- [buildUserId — start/dados/src/utils/helpers.js:476](../funcoes/F01404.md)
- [getLidFromJidCached — start/dados/src/utils/helpers.js:71](../funcoes/F01373.md)
- [addGlobalBlacklist — start/dados/src/utils/database.js:2679](../funcoes/F01335.md)
- [isUserId — start/dados/src/utils/helpers.js:446](../funcoes/F01399.md)
- [loadGlobalBlacklist — start/dados/src/utils/database.js:2661](../funcoes/F01333.md)
- [idsMatch — start/dados/src/utils/helpers.js:135](../funcoes/F01375.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [saveGlobalBlacklist — start/dados/src/utils/database.js:2668](../funcoes/F01334.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args.slice(1).join`, `args.slice`, `q.split(' ')[0].includes`, `q.split`, `q.split(' ')[0].replace`, `groupMetadata.participants.find`, `p.lid.includes`, `lid.includes`, `console.log`, `console.error`


# C0265 — !blackbanglobal

---
**Comando(s):** `!blackbanglobal` / `!blackbangp` / `!banglobal`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Apenas o dono pode executar o comando blackbanglobal.");
````


**Resposta:**

Envio em index.js:19976 — `reply`:

````javascript
reply("Apenas o dono pode executar o comando blackbanglobal.")
````

Envio em index.js:19977 — `reply`:

````javascript
reply(`Marque o usuário ou forneça o número (ex: ${prefix}blackbanglobal @usuario motivo).`)
````

Envio em index.js:20005 — `reply`:

````javascript
reply('❌ Número inválido! Use um número completo (ex: 5511999998888)')
````

Envio em index.js:20060 — `reply`:

````javascript
reply(responseText, { mentions: [targetUser] })
````

Envio em index.js:20063 — `reply`:

````javascript
reply("Ocorreu um erro ao aplicar o blackbanglobal 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 19978:
````javascript
reason = args.length > 1 ? args.slice(1).join(' ') : 'Não especificado'
````

Linha 19979:
````javascript
targetUser = menc_os2 || (q.split(' ')[0].includes('@') ? q.split(' ')[0] : (isValidJid(q.split(' ')[0]) || isValidLid(q.split(' ')[0])) ? q.split(' ')[0] : null)
````

Linha 19982:
````javascript
cleanNumber = q.split(' ')[0].replace(/\D/g, '')
````

Linha 19984:
````javascript
candidateJid = buildUserId(cleanNumber, config)
````

Linha 19986:
````javascript
participant = groupMetadata.participants.find(p => p.id === candidateJid || p.lid === candidateJid || (p.lid && p.lid.includes(cleanNumber)))
````

Linha 19988:
````javascript
targetUser = participant.lid
````

Linha 19994:
````javascript
lid = await getLidFromJidCached(nazu, candidateJid)
````

Linha 19996:
````javascript
targetUser = lid
````

Linha 19998:
````javascript
targetUser = candidateJid
````

Linha 20001:
````javascript
targetUser = candidateJid
````

Linha 20013:
````javascript
expulsosCount = 0
````

Linha 20014:
````javascript
gruposAtingidos = []
````

Linha 20049:
````javascript
responseText = `🛑 *BLACKBAN GLOBAL APLICADO!* 🛑\n\n`
````

Linha 20050:
````javascript
responseText += `👤 *Usuário:* @${getUserName(targetUser)}\n`
````

Linha 20051:
````javascript
responseText += `📌 *Motivo:* ${reason}\n`
````

Linha 20052:
````javascript
responseText += `🔒 *Proteção Permanente:* Adicionado à Blacklist Global (se tentar entrar em qualquer grupo futuramente, será banido na hora pelo bot).\n\n`
````

Linha 20055:
````javascript
responseText += `⚡ *Removido Imediatamente de ${expulsosCount} Grupo(s):*\n- ${gruposAtingidos.join('\n- ')}`
````

Linha 20057:
````javascript
responseText += `ℹ️ *Status Atual nos Grupos:* O usuário não se encontrava em nenhum grupo onde o bot é admin no momento (mas o bloqueio automático de entrada permanece ativo!).`
````



### Retorno de isValidJid — [start/dados/src/utils/helpers.js:448](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:448>)

### Retorno de isValidLid — [start/dados/src/utils/helpers.js:447](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:447>)

### Retorno de buildUserId — [start/dados/src/utils/helpers.js:476](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:476>)

### Retorno de getLidFromJidCached — [start/dados/src/utils/helpers.js:71](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:71>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 73:
````javascript
return jid;
````

Linha 100:
````javascript
return lid;
````

Linha 107:
````javascript
return jid;
````

Montagem dos retornos:

Linha 85:
````javascript
result = await nazu.onWhatsApp(jid)
````

Linha 87:
````javascript
lid = result[0].lid
````

Linha 91:
````javascript
lid = lid.split(':')[0] + '@lid'
````

### Retorno de addGlobalBlacklist — [start/dados/src/utils/database.js:2679](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2679>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 2681:
````javascript
return {
      success: false,
      message: 'ID de usuário inválido. Use o LID ou marque o usuário.'
    };
````

Linha 2699:
````javascript
return {
      success: false,
      message: `✨ Usuário @${getUserName(userId)} já está na blacklist global!`
    };
````

Linha 2710:
````javascript
return {
      success: true,
      message: `🎉 Usuário @${getUserName(userId)} adicionado à blacklist global com sucesso! Motivo: ${reason || 'Não especificado'}`
    };
````

Linha 2715:
````javascript
return {
      success: false,
      message: '😥 Erro ao salvar a blacklist global. Tente novamente!'
    };
````

Montagem dos retornos:

Linha 2689:
````javascript
lid = await getLidFromJidCached(nazu, userId)
````

Linha 2690:
````javascript
userId = lid
````

### Retorno de idsMatch — [start/dados/src/utils/helpers.js:135](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:135>)

### Retorno de getUserName — [start/dados/src/utils/helpers.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:451>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 452:
````javascript
return 'unknown';
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
19976: se (!isOwner)
19977: se (!menc_os2 && !q)
19981: se (!targetUser && q)
19983: se (cleanNumber.length >= 10)
19985: se (isGroup && groupMetadata?.participants)
19987: se (participant && participant.lid)
19992: se (!targetUser)
19995: se (lid && lid.includes('@lid'))
20022: se (!group || !group.id || !group.participants)
20026: se (nazu.user?.id && idsMatch(p.id, nazu.user.id))
20027: se (nazu.user?.lid && idsMatch(p.lid, nazu.user.lid))
20028: se (botNumClean && p.id && p.id.includes(botNumClean))
20035: se (targetParticipant && isBotAdminInGroup)
20054: se (expulsosCount > 0)
````
Barreiras locais de papel/contexto:

index.js:19976
````javascript
if (!isOwner) return reply("Apenas o dono pode executar o comando blackbanglobal.");
````

**Local:** [index.js:19972](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:19972>) até linha 20065.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'blackbanglobal':
      case 'blackbangp':
      case 'banglobal':
        try {
          if (!isOwner) return reply("Apenas o dono pode executar o comando blackbanglobal.");
          if (!menc_os2 && !q) return reply(`Marque o usuário ou forneça o número (ex: ${prefix}blackbanglobal @usuario motivo).`);
          const reason = args.length > 1 ? args.slice(1).join(' ') : 'Não especificado';
          let targetUser = menc_os2 || (q.split(' ')[0].includes('@') ? q.split(' ')[0] : (isValidJid(q.split(' ')[0]) || isValidLid(q.split(' ')[0])) ? q.split(' ')[0] : null);

          if (!targetUser && q) {
            const cleanNumber = q.split(' ')[0].replace(/\D/g, '');
            if (cleanNumber.length >= 10) {
              const candidateJid = buildUserId(cleanNumber, config);
              if (isGroup && groupMetadata?.participants) {
                const participant = groupMetadata.participants.find(p => p.id === candidateJid || p.lid === candidateJid || (p.lid && p.lid.includes(cleanNumber)));
                if (participant && participant.lid) {
                  targetUser = participant.lid;
                }
              }

              if (!targetUser) {
                try {
                  const lid = await getLidFromJidCached(nazu, candidateJid);
                  if (lid && lid.includes('@lid')) {
                    targetUser = lid;
                  } else {
                    targetUser = candidateJid;
                  }
                } catch (err) {
                  targetUser = candidateJid;
                }
              }
            } else {
              return reply('❌ Número inválido! Use um número completo (ex: 5511999998888)');
            }
          }

          // 1. Adiciona à Blacklist Global
          await addGlobalBlacklist(targetUser, reason, pushname, nazu);

          // 2. Varredura instantânea em todos os grupos
          let expulsosCount = 0;
          let gruposAtingidos = [];

          try {
            const allGroupsMap = await nazu.groupFetchAllParticipating();
            const groupList = Object.values(allGroupsMap || {});
            const botNumClean = nazu.user?.id ? nazu.user.id.split('@')[0].split(':')[0] : '';
            
            for (const group of groupList) {
              if (!group || !group.id || !group.participants) continue;
              
              // Verifica se o bot é admin no grupo
              const botParticipant = group.participants.find(p => {
                if (nazu.user?.id && idsMatch(p.id, nazu.user.id)) return true;
                if (nazu.user?.lid && idsMatch(p.lid, nazu.user.lid)) return true;
                if (botNumClean && p.id && p.id.includes(botNumClean)) return true;
                return false;
              });
              const isBotAdminInGroup = botParticipant && (botParticipant.admin === 'admin' || botParticipant.admin === 'superadmin');

              // Verifica se o alvo está no grupo
              const targetParticipant = group.participants.find(p => idsMatch(p.id, targetUser) || idsMatch(p.lid, targetUser));
              if (targetParticipant && isBotAdminInGroup) {
                try {
                  await nazu.groupParticipantsUpdate(group.id, [targetParticipant.id || targetUser], 'remove');
                  expulsosCount++;
                  gruposAtingidos.push(group.subject || group.id);
                } catch (errKick) {
                  console.error(`[BlackBanGlobal] Erro ao remover de ${group.id}:`, errKick?.message || errKick);
                }
              }
            }
          } catch (errGroups) {
            console.error('[BlackBanGlobal] Erro ao buscar grupos para expulsão em massa:', errGroups?.message || errGroups);
          }

          let responseText = `🛑 *BLACKBAN GLOBAL APLICADO!* 🛑\n\n`;
          responseText += `👤 *Usuário:* @${getUserName(targetUser)}\n`;
          responseText += `📌 *Motivo:* ${reason}\n`;
          responseText += `🔒 *Proteção Permanente:* Adicionado à Blacklist Global (se tentar entrar em qualquer grupo futuramente, será banido na hora pelo bot).\n\n`;

          if (expulsosCount > 0) {
            responseText += `⚡ *Removido Imediatamente de ${expulsosCount} Grupo(s):*\n- ${gruposAtingidos.join('\n- ')}`;
          } else {
            responseText += `ℹ️ *Status Atual nos Grupos:* O usuário não se encontrava em nenhum grupo onde o bot é admin no momento (mas o bloqueio automático de entrada permanece ativo!).`;
          }

          await reply(responseText, { mentions: [targetUser] });
        } catch (e) {
          console.error('Erro no comando blackbanglobal:', e);
          await reply("Ocorreu um erro ao aplicar o blackbanglobal 💔");
        }
        break;
````

### Funções vinculadas

- [isValidJid — start/dados/src/utils/helpers.js:448](../funcoes/F01401.md)
- [isValidLid — start/dados/src/utils/helpers.js:447](../funcoes/F01400.md)
- [buildUserId — start/dados/src/utils/helpers.js:476](../funcoes/F01404.md)
- [getLidFromJidCached — start/dados/src/utils/helpers.js:71](../funcoes/F01373.md)
- [addGlobalBlacklist — start/dados/src/utils/database.js:2679](../funcoes/F01335.md)
- [idsMatch — start/dados/src/utils/helpers.js:135](../funcoes/F01375.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [isUserId — start/dados/src/utils/helpers.js:446](../funcoes/F01399.md)
- [loadGlobalBlacklist — start/dados/src/utils/database.js:2661](../funcoes/F01333.md)
- [saveGlobalBlacklist — start/dados/src/utils/database.js:2668](../funcoes/F01334.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args.slice(1).join`, `args.slice`, `q.split(' ')[0].includes`, `q.split`, `q.split(' ')[0].replace`, `groupMetadata.participants.find`, `p.lid.includes`, `lid.includes`, `nazu.groupFetchAllParticipating`, `Object.values`, `nazu.user.id.split('@')[0].split`, `nazu.user.id.split`, `group.participants.find`, `p.id.includes`, `nazu.groupParticipantsUpdate`, `gruposAtingidos.push`, `console.error`, `gruposAtingidos.join`


# C0266 — !rmblackglobal

---
**Comando(s):** `!rmblackglobal`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Apenas o dono pode remover usuários da blacklist global.");
````


**Resposta:**

Envio em index.js:20068 — `reply`:

````javascript
reply("Apenas o dono pode remover usuários da blacklist global.")
````

Envio em index.js:20069 — `reply`:

````javascript
reply(`Marque o usuário ou forneça o número (ex: ${prefix}remblackglobal @usuario).`)
````

Envio em index.js:20095 — `reply`:

````javascript
reply('❌ Número inválido! Use um número completo (ex: 5511999998888)')
````

Envio em index.js:20099 — `reply`:

````javascript
reply(result.message, {
            mentions: [targetUser]
          })
````

Envio em index.js:20104 — `reply`:

````javascript
reply("Ocorreu um erro ao remover da blacklist global 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 20070:
````javascript
targetUser = menc_os2 || (q.split(' ')[0].includes('@') ? q.split(' ')[0] : (isValidJid(q.split(' ')[0]) || isValidLid(q.split(' ')[0])) ? q.split(' ')[0] : null)
````

Linha 20072:
````javascript
cleanNumber = q.split(' ')[0].replace(/\D/g, '')
````

Linha 20074:
````javascript
candidateJid = buildUserId(cleanNumber, config)
````

Linha 20076:
````javascript
participant = groupMetadata.participants.find(p => p.id === candidateJid || p.lid === candidateJid || (p.lid && p.lid.includes(cleanNumber)))
````

Linha 20078:
````javascript
targetUser = participant.lid
````

Linha 20083:
````javascript
lid = await getLidFromJidCached(nazu, candidateJid)
````

Linha 20085:
````javascript
targetUser = lid
````

Linha 20087:
````javascript
targetUser = candidateJid
````

Linha 20091:
````javascript
targetUser = candidateJid
````

Linha 20098:
````javascript
result = await removeGlobalBlacklist(targetUser, nazu)
````



### Retorno de isValidJid — [start/dados/src/utils/helpers.js:448](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:448>)

### Retorno de isValidLid — [start/dados/src/utils/helpers.js:447](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:447>)

### Retorno de buildUserId — [start/dados/src/utils/helpers.js:476](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:476>)

### Retorno de getLidFromJidCached — [start/dados/src/utils/helpers.js:71](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:71>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 73:
````javascript
return jid;
````

Linha 100:
````javascript
return lid;
````

Linha 107:
````javascript
return jid;
````

Montagem dos retornos:

Linha 85:
````javascript
result = await nazu.onWhatsApp(jid)
````

Linha 87:
````javascript
lid = result[0].lid
````

Linha 91:
````javascript
lid = lid.split(':')[0] + '@lid'
````

### Retorno de removeGlobalBlacklist — [start/dados/src/utils/database.js:2722](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2722>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 2724:
````javascript
return {
      success: false,
      message: 'ID de usuário inválido. Use o LID ou marque o usuário.'
    };
````

Linha 2743:
````javascript
return {
      success: false,
      message: `🤔 Usuário @${getUserName(userId)} não está na blacklist global.`
    };
````

Linha 2755:
````javascript
return {
      success: true,
      message: `👋 Usuário @${getUserName(userId)} removido da blacklist global com sucesso!`
    };
````

Linha 2760:
````javascript
return {
      success: false,
      message: '😥 Erro ao salvar a blacklist global após remoção. Tente novamente!'
    };
````

Montagem dos retornos:

Linha 2732:
````javascript
lid = await getLidFromJidCached(nazu, userId)
````

Linha 2733:
````javascript
userId = lid
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
20068: se (!isOwner)
20069: se (!menc_os2 && !q)
20071: se (!targetUser && q)
20073: se (cleanNumber.length >= 10)
20075: se (isGroup && groupMetadata?.participants)
20077: se (participant && participant.lid)
20081: se (!targetUser)
20084: se (lid && lid.includes('@lid'))
````
Barreiras locais de papel/contexto:

index.js:20068
````javascript
if (!isOwner) return reply("Apenas o dono pode remover usuários da blacklist global.");
````

**Local:** [index.js:20066](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:20066>) até linha 20106.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'rmblackglobal':
        try {
          if (!isOwner) return reply("Apenas o dono pode remover usuários da blacklist global.");
          if (!menc_os2 && !q) return reply(`Marque o usuário ou forneça o número (ex: ${prefix}remblackglobal @usuario).`);
          let targetUser = menc_os2 || (q.split(' ')[0].includes('@') ? q.split(' ')[0] : (isValidJid(q.split(' ')[0]) || isValidLid(q.split(' ')[0])) ? q.split(' ')[0] : null);
          if (!targetUser && q) {
            const cleanNumber = q.split(' ')[0].replace(/\D/g, '');
            if (cleanNumber.length >= 10) {
              const candidateJid = buildUserId(cleanNumber, config);
              if (isGroup && groupMetadata?.participants) {
                const participant = groupMetadata.participants.find(p => p.id === candidateJid || p.lid === candidateJid || (p.lid && p.lid.includes(cleanNumber)));
                if (participant && participant.lid) {
                  targetUser = participant.lid;
                }
              }
              if (!targetUser) {
                try {
                  const lid = await getLidFromJidCached(nazu, candidateJid);
                  if (lid && lid.includes('@lid')) {
                    targetUser = lid;
                  } else {
                    targetUser = candidateJid;
                  }
                } catch (err) {
                  console.log('Erro ao obter LID via onWhatsApp:', err?.message || err);
                  targetUser = candidateJid;
                }
              }
            } else {
              return reply('❌ Número inválido! Use um número completo (ex: 5511999998888)');
            }
          }
          const result = await removeGlobalBlacklist(targetUser, nazu);
          await reply(result.message, {
            mentions: [targetUser]
          });
        } catch (e) {
          console.error('Erro no comando remblackglobal:', e);
          await reply("Ocorreu um erro ao remover da blacklist global 💔");
        }
        break;
````

### Funções vinculadas

- [isValidJid — start/dados/src/utils/helpers.js:448](../funcoes/F01401.md)
- [isValidLid — start/dados/src/utils/helpers.js:447](../funcoes/F01400.md)
- [buildUserId — start/dados/src/utils/helpers.js:476](../funcoes/F01404.md)
- [getLidFromJidCached — start/dados/src/utils/helpers.js:71](../funcoes/F01373.md)
- [removeGlobalBlacklist — start/dados/src/utils/database.js:2722](../funcoes/F01336.md)
- [isUserId — start/dados/src/utils/helpers.js:446](../funcoes/F01399.md)
- [loadGlobalBlacklist — start/dados/src/utils/database.js:2661](../funcoes/F01333.md)
- [idsMatch — start/dados/src/utils/helpers.js:135](../funcoes/F01375.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [saveGlobalBlacklist — start/dados/src/utils/database.js:2668](../funcoes/F01334.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.split(' ')[0].includes`, `q.split`, `q.split(' ')[0].replace`, `groupMetadata.participants.find`, `p.lid.includes`, `lid.includes`, `console.log`, `console.error`


# C0267 — !listblackglobal

---
**Comando(s):** `!listblackglobal`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Apenas o dono pode listar a blacklist global.");
````


**Resposta:**

Envio em index.js:20109 — `reply`:

````javascript
reply("Apenas o dono pode listar a blacklist global.")
````

Envio em index.js:20112 — `reply`:

````javascript
reply("🛑 A blacklist global está vazia.")
````

Envio em index.js:20119 — `reply`:

````javascript
reply(message, {
            mentions: Object.keys(blacklistData.users)
          })
````

Envio em index.js:20124 — `reply`:

````javascript
reply("Ocorreu um erro ao listar a blacklist global 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 20114:
````javascript
message = `🛑 *Blacklist Global* 🛑\n\n`
````

Linha 20117:
````javascript
message += `➤ @${getUserName(userId)}\n   Motivo: ${data.reason}\n   Adicionado por: ${data.addedBy}\n   Data: ${new Date(data.addedAt).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}\n\n`
````



### Retorno de getGlobalBlacklist — [start/dados/src/utils/database.js:2767](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2767>)

### Retorno de getUserName — [start/dados/src/utils/helpers.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:451>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 452:
````javascript
return 'unknown';
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
20109: se (!isOwner)
20111: se (Object.keys(blacklistData.users).length === 0)
````
Barreiras locais de papel/contexto:

index.js:20109
````javascript
if (!isOwner) return reply("Apenas o dono pode listar a blacklist global.");
````

**Local:** [index.js:20107](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:20107>) até linha 20126.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'listblackglobal':
        try {
          if (!isOwner) return reply("Apenas o dono pode listar a blacklist global.");
          const blacklistData = getGlobalBlacklist();
          if (Object.keys(blacklistData.users).length === 0) {
            return reply("🛑 A blacklist global está vazia.");
          }
          let message = `🛑 *Blacklist Global* 🛑\n\n`;
          for (const [userId, data] of Object.entries(blacklistData.users)) {
            
            message += `➤ @${getUserName(userId)}\n   Motivo: ${data.reason}\n   Adicionado por: ${data.addedBy}\n   Data: ${new Date(data.addedAt).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}\n\n`;
          }
          await reply(message, {
            mentions: Object.keys(blacklistData.users)
          });
        } catch (e) {
          console.error('Erro no comando listblackglobal:', e);
          await reply("Ocorreu um erro ao listar a blacklist global 💔");
        }
        break;
````

### Funções vinculadas

- [getGlobalBlacklist — start/dados/src/utils/database.js:2767](../funcoes/F01337.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [loadGlobalBlacklist — start/dados/src/utils/database.js:2661](../funcoes/F01333.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Object.keys`, `Object.entries`, `new Date(data.addedAt).toLocaleString`, `console.error`


# C0268 — !resetchaves

---
**Comando(s):** `!resetchaves` / `!limparchaves` / `!resetsessao` / `!limparsessao` / `!recuperarchaves` / `!recuperarsessao`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Apenas o dono pode executar o comando de limpeza de chaves.");
````


**Resposta:**

Envio em index.js:20134 — `reply`:

````javascript
reply("Apenas o dono pode executar o comando de limpeza de chaves.")
````

Envio em index.js:20136 — `reply`:

````javascript
reply("🧹 *INICIANDO LIMPEZA E RECUPERAÇÃO DAS CHAVES DE CRIPTOGRAFIA (E2EE)...*\n\n" +
            "⏳ Eliminando arquivos de chaves corrompidas do WhatsApp...\n" +
            "🔒 *Seu login QR/Pairing está 100% PRESERVADO e seguro!*\n\n" +
            "🔄 O bot irá reiniciar a conexão socket em alguns segundos para renegociar novas chaves com os servidores do WhatsApp. Em instantes a mensagem 'Aguardando Mensagem' sumirá dos grupos!")
````

Envio em index.js:20144 — `reply`:

````javascript
reply("Ocorreu um erro ao tentar limpar as chaves de sessão 💔")
````



### Retorno de executarLimpezaChaves — [index.js:924](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:924>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 954:
````javascript
return { success: true, removedCount };
````

Linha 957:
````javascript
return { success: false, error: e.message };
````

Montagem dos retornos:

Linha 927:
````javascript
removedCount = 0
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
20134: se (!isOwner)
````
Barreiras locais de papel/contexto:

index.js:20134
````javascript
if (!isOwner) return reply("Apenas o dono pode executar o comando de limpeza de chaves.");
````

**Local:** [index.js:20127](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:20127>) até linha 20146.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'resetchaves':
      case 'limparchaves':
      case 'resetsessao':
      case 'limparsessao':
      case 'recuperarchaves':
      case 'recuperarsessao':
        try {
          if (!isOwner) return reply("Apenas o dono pode executar o comando de limpeza de chaves.");

          await reply("🧹 *INICIANDO LIMPEZA E RECUPERAÇÃO DAS CHAVES DE CRIPTOGRAFIA (E2EE)...*\n\n" +
            "⏳ Eliminando arquivos de chaves corrompidas do WhatsApp...\n" +
            "🔒 *Seu login QR/Pairing está 100% PRESERVADO e seguro!*\n\n" +
            "🔄 O bot irá reiniciar a conexão socket em alguns segundos para renegociar novas chaves com os servidores do WhatsApp. Em instantes a mensagem 'Aguardando Mensagem' sumirá dos grupos!");

          executarLimpezaChaves(nazu, false);
        } catch (e) {
          console.error('Erro no comando resetchaves:', e);
          await reply("Ocorreu um erro ao tentar limpar as chaves de sessão 💔");
        }
        break;
````

### Funções vinculadas

- [executarLimpezaChaves — index.js:924](../funcoes/F00024.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0269 — !encurtalink

---
**Comando(s):** `!encurtalink` / `!tinyurl`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:20151 — `reply`:

````javascript
reply(`❌️ *Forma incorreta, use está como exemplo:* ${prefix + command} https://instagram.com/Kimyy_`)
````

Envio em index.js:20156 — `reply`:

````javascript
reply(`✅ *Link encurtado com sucesso!*\n\n🔗 *Link curto:* ${shortResponse.data.short_url}\n📎 *Link original:* ${shortResponse.data.long_url}`)
````

Envio em index.js:20159 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 20152:
````javascript
shortResponse = await axios.post("https://spoo.me/api/v1/shorten", { 
            long_url: q, 
            alias: `gameverse_${Math.floor(10000 + Math.random() * 90000)}` 
          })
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
20151: se (!q)
````

**Local:** [index.js:20148](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:20148>) até linha 20161.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'encurtalink':
      case 'tinyurl':
        try {
          if (!q) return reply(`❌️ *Forma incorreta, use está como exemplo:* ${prefix + command} https://instagram.com/Kimyy_`);
          const shortResponse = await axios.post("https://spoo.me/api/v1/shorten", { 
            long_url: q, 
            alias: `gameverse_${Math.floor(10000 + Math.random() * 90000)}` 
          });
          reply(`✅ *Link encurtado com sucesso!*\n\n🔗 *Link curto:* ${shortResponse.data.short_url}\n📎 *Link original:* ${shortResponse.data.long_url}`);
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`axios.post`, `Math.floor`, `Math.random`, `console.error`


# C0270 — !nick

---
**Comando(s):** `!nick` / `!gerarnick` / `!nickgenerator`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:20166 — `reply`:

````javascript
reply(`🎮 *GERADOR DE NICK*\n\n📝 *Como usar:*\n• Digite o nick após o comando\n• Ex: ${prefix}nick gameverse`)
````

Envio em index.js:20169 — `reply`:

````javascript
reply(datzn.join('\n'))
````

Envio em index.js:20172 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 20168:
````javascript
datzn = await styleText(q)
````



### Retorno de styleText — [start/dados/src/funcs/utils/gerarnick.js:682](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/gerarnick.js:682>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 696:
````javascript
return styles;
````

Montagem dos retornos:

Linha 694:
````javascript
styles = StyleGenerator.generateStyles(text)
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
20166: se (!q)
````

**Local:** [index.js:20162](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:20162>) até linha 20174.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'nick':
      case 'gerarnick':
      case 'nickgenerator':
        try {
          if (!q) return reply(`🎮 *GERADOR DE NICK*\n\n📝 *Como usar:*\n• Digite o nick após o comando\n• Ex: ${prefix}nick gameverse`);
          var datzn;
          datzn = await styleText(q);
          await reply(datzn.join('\n'));
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

- [styleText — start/dados/src/funcs/utils/gerarnick.js:682](../funcoes/F00896.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`datzn.join`, `console.error`


# C0271 — !printsite

---
**Comando(s):** `!printsite` / `!ssweb`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:20178 — `reply`:

````javascript
reply(`Cade o link?`)
````

Envio em index.js:20179 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            image: {
              url: `https://image.thum.io/get/fullpage/${q}`
            }
          }, {
            quoted: info
          })
````

Envio em index.js:20188 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
image: {
              url: `https://image.thum.io/get/fullpage/${q}`
            } (linha 20180)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
20178: se (!q)
````

**Local:** [index.js:20175](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:20175>) até linha 20190.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'printsite':
      case 'ssweb':
        try {
          if (!q) return reply(`Cade o link?`);
          await nazu.sendMessage(from, {
            image: {
              url: `https://image.thum.io/get/fullpage/${q}`
            }
          }, {
            quoted: info
          });
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0272 — !upload

---
**Comando(s):** `!upload` / `!imgpralink` / `!videopralink` / `!gerarlink`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:20196 — `reply`:

````javascript
reply(`Marque um video, uma foto, um audio ou um documento`)
````

Envio em index.js:20212 — `reply`:

````javascript
reply(`${linkz}`)
````

Envio em index.js:20215 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 20197:
````javascript
foto1 = isQuotedImage ? info.message.extendedTextMessage.contextInfo.quotedMessage.imageMessage : {}
````

Linha 20198:
````javascript
video1 = isQuotedVideo ? info.message.extendedTextMessage.contextInfo.quotedMessage.videoMessage : {}
````

Linha 20199:
````javascript
docc1 = isQuotedDocument ? info.message.extendedTextMessage.contextInfo.quotedMessage.documentMessage : {}
````

Linha 20200:
````javascript
audio1 = isQuotedAudio ? info.message.extendedTextMessage.contextInfo.quotedMessage.audioMessage : ""
````

Linha 20201:
````javascript
media = {}
````

Linha 20203:
````javascript
media = await getFileBuffer(docc1, "document")
````

Linha 20205:
````javascript
media = await getFileBuffer(video1, "video")
````

Linha 20207:
````javascript
media = await getFileBuffer(foto1, "image")
````

Linha 20209:
````javascript
media = await getFileBuffer(audio1, "audio")
````

Linha 20211:
````javascript
linkz = await upload(media)
````



### Retorno de getFileBuffer — [index.js:3921](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3921>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 3951:
````javascript
return filePath;
````

Linha 3956:
````javascript
return buffer;
````

Montagem dos retornos:

Linha 3927:
````javascript
buffer = Buffer.from([])
````

Linha 3931:
````javascript
buffer = Buffer.concat([buffer, chunk])
````

Linha 3939:
````javascript
tempDir = pathz.join(__dirname, '..', 'database', 'tmp')
````

Linha 3941:
````javascript
fileName = options.fileName || `${Date.now()}_${Math.floor(Math.random() * 10000)}`
````

Linha 3942:
````javascript
extensionMap = {
              image: '.jpg',
              video: '.mp4',
              audio: '.mp3',
              document: '.bin'
            }
````

Linha 3948:
````javascript
extension = extensionMap[mediaType] || '.dat'
````

Linha 3949:
````javascript
filePath = pathz.join(tempDir, fileName + extension)
````

### Retorno de upload — [start/dados/src/funcs/utils/upload.js:70](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/upload.js:70>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 92:
````javascript
return download_url;
````

### Retorno de upload — [start/dados/src/funcs/utils/upload.js:105](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/upload.js:105>)

### Retorno de upload — [start/dados/src/funcs/utils/upload.js:124](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/upload.js:124>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
20196: se (!isQuotedImage && !isQuotedVideo && !isQuotedDocument && !isQuotedAudio)
20202: se (isQuotedDocument)
20204: se (isQuotedVideo)
20206: se (isQuotedImage)
20208: se (isQuotedAudio)
````

**Local:** [index.js:20191](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:20191>) até linha 20217.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'upload':
      case 'imgpralink':
      case 'videopralink':
      case 'gerarlink':
        try {
          if (!isQuotedImage && !isQuotedVideo && !isQuotedDocument && !isQuotedAudio) return reply(`Marque um video, uma foto, um audio ou um documento`);
          var foto1 = isQuotedImage ? info.message.extendedTextMessage.contextInfo.quotedMessage.imageMessage : {};
          var video1 = isQuotedVideo ? info.message.extendedTextMessage.contextInfo.quotedMessage.videoMessage : {};
          var docc1 = isQuotedDocument ? info.message.extendedTextMessage.contextInfo.quotedMessage.documentMessage : {};
          var audio1 = isQuotedAudio ? info.message.extendedTextMessage.contextInfo.quotedMessage.audioMessage : "";
          let media = {};
          if (isQuotedDocument) {
            media = await getFileBuffer(docc1, "document");
          } else if (isQuotedVideo) {
            media = await getFileBuffer(video1, "video");
          } else if (isQuotedImage) {
            media = await getFileBuffer(foto1, "image");
          } else if (isQuotedAudio) {
            media = await getFileBuffer(audio1, "audio");
          }
          let linkz = await upload(media);
          await reply(`${linkz}`);
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [upload — start/dados/src/funcs/utils/upload.js:70](../funcoes/F01167.md)
- [upload — start/dados/src/funcs/utils/upload.js:105](../funcoes/F01169.md)
- [upload — start/dados/src/funcs/utils/upload.js:124](../funcoes/F01171.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0273 — !verificar

---
**Comando(s):** `!verificar` / `!checklink` / `!scanlink` / `!urlscan`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:20225 — `reply`:

````javascript
reply(`🔒 *Verificador de Links*\n\n❌ Por favor, envie um link ou domínio para verificar.\n\n📝 *Uso:* ${prefix}${command} <link>\n\n📌 *Exemplos:*\n${prefix}${command} google.com\n${prefix}${command} https://exemplo.com/pagina`)
````

Envio em index.js:20244 — `reply`:

````javascript
reply('🔍 Verificando segurança do link...')
````

Envio em index.js:20254 — `reply`:

````javascript
reply(`✅ *Resultado da Verificação*\n\n🔗 *Link:* ${urlToCheck}\n🌐 *Domínio:* ${domain}\n\n📊 *Status:* Não encontrado na base de ameaças\n\n💚 *Análise:* Este domínio não está listado como malicioso na base de dados FishFish. Isso geralmente indica que é seguro, mas sempre tenha cuidado ao acessar links desconhecidos!\n\n⚠️ *Dica:* Mesmo links "seguros" podem ter conteúdo prejudicial. Navegue com cautela!`)
````

Envio em index.js:20283 — `reply`:

````javascript
reply(`${statusEmoji} *Resultado da Verificação*\n\n🔗 *Link:* ${urlToCheck}\n🌐 *Domínio:* ${domain}\n\n📊 *Status:* ${statusText}\n🏷️ *Categoria:* ${category}\n⚡ *Nível de Risco:* ${riskLevel}\n📅 *Registrado em:* ${createdAt}${warningMsg}\n\n🔒 *Verificado por:* FishFish Security API`)
````

Envio em index.js:20285 — `reply`:

````javascript
reply('❌ Erro ao verificar o link. Tente novamente mais tarde.')
````

Envio em index.js:20291 — `reply`:

````javascript
reply('⏰ Tempo esgotado! O servidor de verificação está demorando para responder.')
````

Envio em index.js:20294 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao verificar o link. Tente novamente.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 20228:
````javascript
urlToCheck = q.trim()
````

Linha 20229:
````javascript
domain = urlToCheck
````

Linha 20234:
````javascript
urlObj = new URL(urlToCheck)
````

Linha 20235:
````javascript
domain = urlObj.hostname
````

Linha 20237:
````javascript
domain = urlToCheck.split('/')[0]
````

Linha 20241:
````javascript
domain = urlToCheck.replace(/^(https?:\/\/)?/, '').split('/')[0]
````

Linha 20247:
````javascript
fishResponse = await axios.get(`https://api.fishfish.gg/v1/domains/${encodeURIComponent(domain)}`, {
            timeout: 120000,
            validateStatus: (status) => status < 500
          })
````

Linha 20256:
````javascript
data = fishResponse.data
````

Linha 20257:
````javascript
category = data.category || 'unknown'
````

Linha 20258:
````javascript
createdAt = data.created ? new Date(data.created).toLocaleDateString('pt-BR') : 'N/A'
````

Linha 20260:
````javascript
statusEmoji = '⚠️'
````

Linha 20261:
````javascript
statusText = 'Suspeito'
````

Linha 20262:
````javascript
riskLevel = 'Médio'
````

Linha 20265:
````javascript
statusEmoji = '🚨'
````

Linha 20266:
````javascript
statusText = 'PHISHING DETECTADO'
````

Linha 20267:
````javascript
riskLevel = 'CRÍTICO'
````

Linha 20269:
````javascript
statusEmoji = '☠️'
````

Linha 20270:
````javascript
statusText = 'MALWARE DETECTADO'
````

Linha 20271:
````javascript
riskLevel = 'CRÍTICO'
````

Linha 20273:
````javascript
statusEmoji = '✅'
````

Linha 20274:
````javascript
statusText = 'Seguro'
````

Linha 20275:
````javascript
riskLevel = 'Baixo'
````

Linha 20278:
````javascript
warningMsg = ''
````

Linha 20280:
````javascript
warningMsg = '\n\n🚫 *NÃO ACESSE ESTE LINK!*\nEste domínio foi identificado como perigoso e pode roubar seus dados ou infectar seu dispositivo!'
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
20225: se (!q)
20233: se (urlToCheck.includes('://'))
20236: se (urlToCheck.includes('/'))
20252: se (fishResponse.status === 404)
20255: se (fishResponse.status === 200)
20264: se (category === 'phishing')
20268: se (category === 'malware')
20272: se (category === 'safe')
20279: se (category === 'phishing' || category === 'malware')
20290: se (e.code === 'ECONNABORTED' || e.message?.includes('timeout'))
````

**Local:** [index.js:20220](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:20220>) até linha 20296.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'verificar':
      case 'checklink':
      case 'scanlink':
      case 'urlscan':
        try {
          if (!q) return reply(`🔒 *Verificador de Links*\n\n❌ Por favor, envie um link ou domínio para verificar.\n\n📝 *Uso:* ${prefix}${command} <link>\n\n📌 *Exemplos:*\n${prefix}${command} google.com\n${prefix}${command} https://exemplo.com/pagina`);
          
          // Extrair domínio do link
          let urlToCheck = q.trim();
          let domain = urlToCheck;
          
          try {
            // Tentar extrair domínio de uma URL completa
            if (urlToCheck.includes('://')) {
              const urlObj = new URL(urlToCheck);
              domain = urlObj.hostname;
            } else if (urlToCheck.includes('/')) {
              domain = urlToCheck.split('/')[0];
            }
          } catch {
            // Se falhar, usar o valor original
            domain = urlToCheck.replace(/^(https?:\/\/)?/, '').split('/')[0];
          }
          
          await reply('🔍 Verificando segurança do link...');
          
          // Verificar domínio na API FishFish
          const fishResponse = await axios.get(`https://api.fishfish.gg/v1/domains/${encodeURIComponent(domain)}`, {
            timeout: 120000,
            validateStatus: (status) => status < 500
          });
          
          if (fishResponse.status === 404) {
            // Domínio não encontrado na base de dados = provavelmente seguro
            await reply(`✅ *Resultado da Verificação*\n\n🔗 *Link:* ${urlToCheck}\n🌐 *Domínio:* ${domain}\n\n📊 *Status:* Não encontrado na base de ameaças\n\n💚 *Análise:* Este domínio não está listado como malicioso na base de dados FishFish. Isso geralmente indica que é seguro, mas sempre tenha cuidado ao acessar links desconhecidos!\n\n⚠️ *Dica:* Mesmo links "seguros" podem ter conteúdo prejudicial. Navegue com cautela!`);
          } else if (fishResponse.status === 200) {
            const data = fishResponse.data;
            const category = data.category || 'unknown';
            const createdAt = data.created ? new Date(data.created).toLocaleDateString('pt-BR') : 'N/A';
            
            let statusEmoji = '⚠️';
            let statusText = 'Suspeito';
            let riskLevel = 'Médio';
            
            if (category === 'phishing') {
              statusEmoji = '🚨';
              statusText = 'PHISHING DETECTADO';
              riskLevel = 'CRÍTICO';
            } else if (category === 'malware') {
              statusEmoji = '☠️';
              statusText = 'MALWARE DETECTADO';
              riskLevel = 'CRÍTICO';
            } else if (category === 'safe') {
              statusEmoji = '✅';
              statusText = 'Seguro';
              riskLevel = 'Baixo';
            }
            
            let warningMsg = '';
            if (category === 'phishing' || category === 'malware') {
              warningMsg = '\n\n🚫 *NÃO ACESSE ESTE LINK!*\nEste domínio foi identificado como perigoso e pode roubar seus dados ou infectar seu dispositivo!';
            }
            
            await reply(`${statusEmoji} *Resultado da Verificação*\n\n🔗 *Link:* ${urlToCheck}\n🌐 *Domínio:* ${domain}\n\n📊 *Status:* ${statusText}\n🏷️ *Categoria:* ${category}\n⚡ *Nível de Risco:* ${riskLevel}\n📅 *Registrado em:* ${createdAt}${warningMsg}\n\n🔒 *Verificado por:* FishFish Security API`);
          } else {
            await reply('❌ Erro ao verificar o link. Tente novamente mais tarde.');
          }
        } catch (e) {
          console.error('Erro no comando verificar:', e);
          
          if (e.code === 'ECONNABORTED' || e.message?.includes('timeout')) {
            return reply('⏰ Tempo esgotado! O servidor de verificação está demorando para responder.');
          }
          
          reply('❌ Ocorreu um erro ao verificar o link. Tente novamente.');
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim`, `urlToCheck.includes`, `urlToCheck.split`, `urlToCheck.replace(/^(https?:\/\/)?/, '').split`, `urlToCheck.replace`, `axios.get`, `encodeURIComponent`, `new Date(data.created).toLocaleDateString`, `console.error`, `e.message?.includes`


# C0274 — !horamundial

---
**Comando(s):** `!horamundial` / `!worldtime` / `!fusohorario` / `!horariomundial`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:20304 — `reply`:

````javascript
reply(`🕐 *Consulta de Horário Mundial*\n\n📝 *Uso:* ${prefix}${command} <cidade/país>\n\n📌 *Exemplos:*\n${prefix}${command} tokyo\n${prefix}${command} new york\n${prefix}${command} london\n${prefix}${command} são paulo\n\n💡 *Dica:* Use nomes em inglês para melhores resultados!`)
````

Envio em index.js:20352 — `reply`:

````javascript
reply(`❌ *Local não encontrado!*\n\n🔍 Não consegui encontrar o fuso horário para "${location}".\n\n💡 *Tente usar:*\n• Nomes de cidades grandes (Tokyo, London, New York)\n• Nomes de países (Brasil, Japan, USA)\n• Nomes em inglês geralmente funcionam melhor`)
````

Envio em index.js:20388 — `reply`:

````javascript
reply(`🕐 *Horário em ${location.charAt(0).toUpperCase() + location.slice(1)}*\n\n📅 ${formattedTime}\n\n🌍 *Fuso:* ${timezone}\n⏰ *Diferença:* ${diffText}`)
````

Envio em index.js:20391 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao consultar o horário. Tente novamente.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 20306:
````javascript
location = q.trim()
````

Linha 20309:
````javascript
timezoneMap = {
            'brasil': 'America/Sao_Paulo', 'brazil': 'America/Sao_Paulo', 'são paulo': 'America/Sao_Paulo', 'sao paulo': 'America/Sao_Paulo',
            'rio': 'America/Sao_Paulo', 'rio de janeiro': 'America/Sao_Paulo', 'brasilia': 'America/Sao_Paulo',
            'tokyo': 'Asia/Tokyo', 'toquio': 'Asia/Tokyo', 'japao': 'Asia/Tokyo', 'japan': 'Asia/Tokyo',
            'new york': 'America/New_York', 'nova york': 'America/New_York', 'ny': 'America/New_York',
            'los angeles': 'America/Los_Angeles', 'la': 'America/Los_Angeles', 'california': 'America/Los_Angeles',
            'london': 'Europe/London', 'londres': 'Europe/London', 'uk': 'Europe/London', 'england': 'Europe/London',
            'paris': 'Europe/Paris', 'franca': 'Europe/Paris', 'france': 'Europe/Paris',
            'berlin': 'Europe/Berlin', 'alemanha': 'Europe/Berlin', 'germany': 'Europe/Berlin',
            'moscow': 'Europe/Moscow', 'moscou': 'Europe/Moscow', 'russia': 'Europe/Moscow',
            'dubai': 'Asia/Dubai', 'uae': 'Asia/Dubai',
            'beijing': 'Asia/Shanghai', 'pequim': 'Asia/Shanghai', 'china': 'Asia/Shanghai', 'shanghai': 'Asia/Shanghai',
            'sydney': 'Australia/Sydney', 'australia': 'Australia/Sydney',
            'seoul': 'Asia/Seoul', 'korea': 'Asia/Seoul', 'coreia': 'Asia/Seoul',
            'mumbai': 'Asia/Kolkata', 'india': 'Asia/Kolkata', 'delhi': 'Asia/Kolkata',
            'singapore': 'Asia/Singapore', 'singapura': 'Asia/Singapore',
            'hong kong': 'Asia/Hong_Kong', 'hongkong': 'Asia/Hong_Kong',
            'bangkok': 'Asia/Bangkok', 'thailand': 'Asia/Bangkok', 'tailandia': 'Asia/Bangkok',
            'mexico': 'America/Mexico_City', 'mexico city': 'America/Mexico_City',
            'argentina': 'America/Argentina/Buenos_Aires', 'buenos aires': 'America/Argentina/Buenos_Aires',
            'chile': 'America/Santiago', 'santiago': 'America/Santiago',
            'portugal': 'Europe/Lisbon', 'lisbon': 'Europe/Lisbon', 'lisboa': 'Europe/Lisbon',
            'madrid': 'Europe/Madrid', 'espanha': 'Europe/Madrid', 'spain': 'Europe/Madrid',
            'rome': 'Europe/Rome', 'roma': 'Europe/Rome', 'italy': 'Europe/Rome', 'italia': 'Europe/Rome',
            'amsterdam': 'Europe/Amsterdam', 'holanda': 'Europe/Amsterdam', 'netherlands': 'Europe/Amsterdam',
            'toronto': 'America/Toronto', 'canada': 'America/Toronto',
            'miami': 'America/New_York', 'chicago': 'America/Chicago', 'denver': 'America/Denver'
          }
````

Linha 20338:
````javascript
locationLower = location.toLowerCase()
````

Linha 20339:
````javascript
timezone = timezoneMap[locationLower]
````

Linha 20345:
````javascript
timezone = tz
````

Linha 20356:
````javascript
now = new Date()
````

Linha 20357:
````javascript
options = {
            timeZone: timezone,
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
          }
````

Linha 20369:
````javascript
formatter = new Intl.DateTimeFormat('pt-BR', options)
````

Linha 20370:
````javascript
formattedTime = formatter.format(now)
````

Linha 20373:
````javascript
brTime = new Date().toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' })
````

Linha 20374:
````javascript
targetTime = new Date().toLocaleString('en-US', { timeZone: timezone })
````

Linha 20375:
````javascript
brDate = new Date(brTime)
````

Linha 20376:
````javascript
targetDate = new Date(targetTime)
````

Linha 20377:
````javascript
diffHours = Math.round((targetDate - brDate) / (1000 * 60 * 60))
````

Linha 20379:
````javascript
diffText = ''
````

Linha 20381:
````javascript
diffText = 'Mesmo horário do Brasil'
````

Linha 20383:
````javascript
diffText = `+${diffHours}h em relação ao Brasil`
````

Linha 20385:
````javascript
diffText = `${diffHours}h em relação ao Brasil`
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
20304: se (!q)
20341: se (!timezone)
20344: se (key.includes(locationLower) || locationLower.includes(key))
20351: se (!timezone)
20380: se (diffHours === 0)
20382: se (diffHours > 0)
````

**Local:** [index.js:20299](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:20299>) até linha 20393.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'horamundial':
      case 'worldtime':
      case 'fusohorario':
      case 'horariomundial':
        try {
          if (!q) return reply(`🕐 *Consulta de Horário Mundial*\n\n📝 *Uso:* ${prefix}${command} <cidade/país>\n\n📌 *Exemplos:*\n${prefix}${command} tokyo\n${prefix}${command} new york\n${prefix}${command} london\n${prefix}${command} são paulo\n\n💡 *Dica:* Use nomes em inglês para melhores resultados!`);
          
          const location = q.trim();
          
          // Mapa de fusos horários comuns
          const timezoneMap = {
            'brasil': 'America/Sao_Paulo', 'brazil': 'America/Sao_Paulo', 'são paulo': 'America/Sao_Paulo', 'sao paulo': 'America/Sao_Paulo',
            'rio': 'America/Sao_Paulo', 'rio de janeiro': 'America/Sao_Paulo', 'brasilia': 'America/Sao_Paulo',
            'tokyo': 'Asia/Tokyo', 'toquio': 'Asia/Tokyo', 'japao': 'Asia/Tokyo', 'japan': 'Asia/Tokyo',
            'new york': 'America/New_York', 'nova york': 'America/New_York', 'ny': 'America/New_York',
            'los angeles': 'America/Los_Angeles', 'la': 'America/Los_Angeles', 'california': 'America/Los_Angeles',
            'london': 'Europe/London', 'londres': 'Europe/London', 'uk': 'Europe/London', 'england': 'Europe/London',
            'paris': 'Europe/Paris', 'franca': 'Europe/Paris', 'france': 'Europe/Paris',
            'berlin': 'Europe/Berlin', 'alemanha': 'Europe/Berlin', 'germany': 'Europe/Berlin',
            'moscow': 'Europe/Moscow', 'moscou': 'Europe/Moscow', 'russia': 'Europe/Moscow',
            'dubai': 'Asia/Dubai', 'uae': 'Asia/Dubai',
            'beijing': 'Asia/Shanghai', 'pequim': 'Asia/Shanghai', 'china': 'Asia/Shanghai', 'shanghai': 'Asia/Shanghai',
            'sydney': 'Australia/Sydney', 'australia': 'Australia/Sydney',
            'seoul': 'Asia/Seoul', 'korea': 'Asia/Seoul', 'coreia': 'Asia/Seoul',
            'mumbai': 'Asia/Kolkata', 'india': 'Asia/Kolkata', 'delhi': 'Asia/Kolkata',
            'singapore': 'Asia/Singapore', 'singapura': 'Asia/Singapore',
            'hong kong': 'Asia/Hong_Kong', 'hongkong': 'Asia/Hong_Kong',
            'bangkok': 'Asia/Bangkok', 'thailand': 'Asia/Bangkok', 'tailandia': 'Asia/Bangkok',
            'mexico': 'America/Mexico_City', 'mexico city': 'America/Mexico_City',
            'argentina': 'America/Argentina/Buenos_Aires', 'buenos aires': 'America/Argentina/Buenos_Aires',
            'chile': 'America/Santiago', 'santiago': 'America/Santiago',
            'portugal': 'Europe/Lisbon', 'lisbon': 'Europe/Lisbon', 'lisboa': 'Europe/Lisbon',
            'madrid': 'Europe/Madrid', 'espanha': 'Europe/Madrid', 'spain': 'Europe/Madrid',
            'rome': 'Europe/Rome', 'roma': 'Europe/Rome', 'italy': 'Europe/Rome', 'italia': 'Europe/Rome',
            'amsterdam': 'Europe/Amsterdam', 'holanda': 'Europe/Amsterdam', 'netherlands': 'Europe/Amsterdam',
            'toronto': 'America/Toronto', 'canada': 'America/Toronto',
            'miami': 'America/New_York', 'chicago': 'America/Chicago', 'denver': 'America/Denver'
          };
          
          const locationLower = location.toLowerCase();
          let timezone = timezoneMap[locationLower];
          
          if (!timezone) {
            // Tentar encontrar correspondência parcial
            for (const [key, tz] of Object.entries(timezoneMap)) {
              if (key.includes(locationLower) || locationLower.includes(key)) {
                timezone = tz;
                break;
              }
            }
          }
          
          if (!timezone) {
            return reply(`❌ *Local não encontrado!*\n\n🔍 Não consegui encontrar o fuso horário para "${location}".\n\n💡 *Tente usar:*\n• Nomes de cidades grandes (Tokyo, London, New York)\n• Nomes de países (Brasil, Japan, USA)\n• Nomes em inglês geralmente funcionam melhor`);
          }
          
          // Obter horário atual no fuso especificado
          const now = new Date();
          const options = {
            timeZone: timezone,
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
          };
          
          const formatter = new Intl.DateTimeFormat('pt-BR', options);
          const formattedTime = formatter.format(now);
          
          // Calcular diferença com Brasil
          const brTime = new Date().toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' });
          const targetTime = new Date().toLocaleString('en-US', { timeZone: timezone });
          const brDate = new Date(brTime);
          const targetDate = new Date(targetTime);
          const diffHours = Math.round((targetDate - brDate) / (1000 * 60 * 60));
          
          let diffText = '';
          if (diffHours === 0) {
            diffText = 'Mesmo horário do Brasil';
          } else if (diffHours > 0) {
            diffText = `+${diffHours}h em relação ao Brasil`;
          } else {
            diffText = `${diffHours}h em relação ao Brasil`;
          }
          
          await reply(`🕐 *Horário em ${location.charAt(0).toUpperCase() + location.slice(1)}*\n\n📅 ${formattedTime}\n\n🌍 *Fuso:* ${timezone}\n⏰ *Diferença:* ${diffText}`);
        } catch (e) {
          console.error('Erro no comando hora:', e);
          reply('❌ Ocorreu um erro ao consultar o horário. Tente novamente.');
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim`, `location.toLowerCase`, `Object.entries`, `key.includes`, `locationLower.includes`, `formatter.format`, `new Date().toLocaleString`, `Math.round`, `location.charAt(0).toUpperCase`, `location.charAt`, `location.slice`, `console.error`


# C0275 — !clima2

---
**Comando(s):** `!clima2` / `!tempo2` / `!weather2` / `!previsao2`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:20400 — `reply`:

````javascript
reply(`🌤️ *Previsão do Tempo*\n\n📝 *Uso:* ${prefix}${command} <cidade>\n\n📌 *Exemplos:*\n${prefix}${command} São Paulo\n${prefix}${command} Tokyo\n${prefix}${command} New York`)
````

Envio em index.js:20409 — `reply`:

````javascript
reply('❌ Cidade não encontrada. Verifique o nome e tente novamente.')
````

Envio em index.js:20450 — `reply`:

````javascript
reply(`${emoji} *Clima em ${cityName}, ${country}*\n\n🌡️ *Temperatura:* ${current.temp_C}°C (sensação ${current.FeelsLikeC}°C)\n💧 *Umidade:* ${current.humidity}%\n💨 *Vento:* ${current.windspeedKmph} km/h\n👁️ *Visibilidade:* ${current.visibility} km\n☁️ *Condição:* ${current.lang_pt?.[0]?.value || current.weatherDesc[0].value}${forecastText}`)
````

Envio em index.js:20455 — `reply`:

````javascript
reply('❌ Cidade não encontrada. Verifique o nome e tente novamente.')
````

Envio em index.js:20458 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao consultar o clima. Tente novamente.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 20412:
````javascript
current = weatherResponse.data.current_condition[0]
````

Linha 20413:
````javascript
location_data = weatherResponse.data.nearest_area[0]
````

Linha 20414:
````javascript
forecast = weatherResponse.data.weather
````

Linha 20417:
````javascript
getWeatherEmoji = (code) => {
            const weatherCodes = {
              '113': '☀️', '116': '⛅', '119': '☁️', '122': '☁️',
              '143': '🌫️', '176': '🌦️', '179': '🌨️', '182': '🌨️',
              '185': '🌨️', '200': '⛈️', '227': '❄️', '230': '❄️',
              '248': '🌫️', '260': '🌫️', '263': '🌧️', '266': '🌧️',
              '281': '🌨️', '284': '🌨️', '293': '🌧️', '296': '🌧️',
              '299': '🌧️', '302': '🌧️', '305': '🌧️', '308': '🌧️',
              '311': '🌨️', '314': '🌨️', '317': '🌨️', '320': '🌨️',
              '323': '🌨️', '326': '🌨️', '329': '❄️', '332': '❄️',
              '335': '❄️', '338': '❄️', '350': '🌨️', '353': '🌦️',
              '356': '🌧️', '359': '🌧️', '362': '🌨️', '365': '🌨️',
              '368': '🌨️', '371': '🌨️', '374': '🌨️', '377': '🌨️',
              '386': '⛈️', '389': '⛈️', '392': '⛈️', '395': '❄️'
            };
            return weatherCodes[code] || '🌡️';
          }
````

Linha 20418:
````javascript
weatherCodes = {
              '113': '☀️', '116': '⛅', '119': '☁️', '122': '☁️',
              '143': '🌫️', '176': '🌦️', '179': '🌨️', '182': '🌨️',
              '185': '🌨️', '200': '⛈️', '227': '❄️', '230': '❄️',
              '248': '🌫️', '260': '🌫️', '263': '🌧️', '266': '🌧️',
              '281': '🌨️', '284': '🌨️', '293': '🌧️', '296': '🌧️',
              '299': '🌧️', '302': '🌧️', '305': '🌧️', '308': '🌧️',
              '311': '🌨️', '314': '🌨️', '317': '🌨️', '320': '🌨️',
              '323': '🌨️', '326': '🌨️', '329': '❄️', '332': '❄️',
              '335': '❄️', '338': '❄️', '350': '🌨️', '353': '🌦️',
              '356': '🌧️', '359': '🌧️', '362': '🌨️', '365': '🌨️',
              '368': '🌨️', '371': '🌨️', '374': '🌨️', '377': '🌨️',
              '386': '⛈️', '389': '⛈️', '392': '⛈️', '395': '❄️'
            }
````

Linha 20435:
````javascript
emoji = getWeatherEmoji(current.weatherCode)
````

Linha 20436:
````javascript
cityName = location_data.areaName[0].value
````

Linha 20437:
````javascript
country = location_data.country[0].value
````

Linha 20439:
````javascript
forecastText = ''
````

Linha 20441:
````javascript
forecastText = '\n\n📅 *Previsão dos próximos dias:*'
````

Linha 20442:
````javascript
i = 0
````

Linha 20443:
````javascript
day = forecast[i]
````

Linha 20444:
````javascript
dayEmoji = getWeatherEmoji(day.hourly[4]?.weatherCode || '113')
````

Linha 20445:
````javascript
date = new Date(day.date).toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric' })
````

Linha 20446:
````javascript
forecastText += `\n${dayEmoji} *${date}:* ${day.mintempC}°C - ${day.maxtempC}°C`
````



### Retorno de getWeatherEmoji — [index.js:20417](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:20417>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
20400: se (!q)
20408: se (!weatherResponse.data || !weatherResponse.data.current_condition)
20440: se (forecast && forecast.length > 0)
20454: se (e.response?.status === 404 || e.message?.includes('404'))
````

**Local:** [index.js:20396](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:20396>) até linha 20460.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'clima2':
      case 'tempo2':
      case 'weather2':
      case 'previsao2':
        if (!q) return reply(`🌤️ *Previsão do Tempo*\n\n📝 *Uso:* ${prefix}${command} <cidade>\n\n📌 *Exemplos:*\n${prefix}${command} São Paulo\n${prefix}${command} Tokyo\n${prefix}${command} New York`);
        
        const city = q.trim();
        
        // Usando a API wttr.in (gratuita, não precisa de API key)
        axios.get(`https://wttr.in/${encodeURIComponent(city)}?format=j1&lang=pt`, {
          timeout: 120000
        }).then((weatherResponse) => {
          if (!weatherResponse.data || !weatherResponse.data.current_condition) {
            return reply('❌ Cidade não encontrada. Verifique o nome e tente novamente.');
          }
          
          const current = weatherResponse.data.current_condition[0];
          const location_data = weatherResponse.data.nearest_area[0];
          const forecast = weatherResponse.data.weather;
          
          // Mapear condições do tempo para emojis
          const getWeatherEmoji = (code) => {
            const weatherCodes = {
              '113': '☀️', '116': '⛅', '119': '☁️', '122': '☁️',
              '143': '🌫️', '176': '🌦️', '179': '🌨️', '182': '🌨️',
              '185': '🌨️', '200': '⛈️', '227': '❄️', '230': '❄️',
              '248': '🌫️', '260': '🌫️', '263': '🌧️', '266': '🌧️',
              '281': '🌨️', '284': '🌨️', '293': '🌧️', '296': '🌧️',
              '299': '🌧️', '302': '🌧️', '305': '🌧️', '308': '🌧️',
              '311': '🌨️', '314': '🌨️', '317': '🌨️', '320': '🌨️',
              '323': '🌨️', '326': '🌨️', '329': '❄️', '332': '❄️',
              '335': '❄️', '338': '❄️', '350': '🌨️', '353': '🌦️',
              '356': '🌧️', '359': '🌧️', '362': '🌨️', '365': '🌨️',
              '368': '🌨️', '371': '🌨️', '374': '🌨️', '377': '🌨️',
              '386': '⛈️', '389': '⛈️', '392': '⛈️', '395': '❄️'
            };
            return weatherCodes[code] || '🌡️';
          };
          
          const emoji = getWeatherEmoji(current.weatherCode);
          const cityName = location_data.areaName[0].value;
          const country = location_data.country[0].value;
          
          let forecastText = '';
          if (forecast && forecast.length > 0) {
            forecastText = '\n\n📅 *Previsão dos próximos dias:*';
            for (let i = 0; i < Math.min(3, forecast.length); i++) {
              const day = forecast[i];
              const dayEmoji = getWeatherEmoji(day.hourly[4]?.weatherCode || '113');
              const date = new Date(day.date).toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric' });
              forecastText += `\n${dayEmoji} *${date}:* ${day.mintempC}°C - ${day.maxtempC}°C`;
            }
          }
          
          return reply(`${emoji} *Clima em ${cityName}, ${country}*\n\n🌡️ *Temperatura:* ${current.temp_C}°C (sensação ${current.FeelsLikeC}°C)\n💧 *Umidade:* ${current.humidity}%\n💨 *Vento:* ${current.windspeedKmph} km/h\n👁️ *Visibilidade:* ${current.visibility} km\n☁️ *Condição:* ${current.lang_pt?.[0]?.value || current.weatherDesc[0].value}${forecastText}`);
        }).catch((e) => {
          console.error('Erro no comando clima:', e);
          
          if (e.response?.status === 404 || e.message?.includes('404')) {
            return reply('❌ Cidade não encontrada. Verifique o nome e tente novamente.');
          }
          
          reply('❌ Ocorreu um erro ao consultar o clima. Tente novamente.');
        });
        break;
````

### Funções vinculadas

- [getWeatherEmoji — index.js:20417](../funcoes/F00114.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim`, `axios.get(`https://wttr.in/${encodeURIComponent(city)}?format=j1&lang=pt`, {
          timeout: 120000
        }).then((weatherResponse) => {
          if (!weatherResponse.data || !weatherResponse.data.current_condition) {
            return reply('❌ Cidade não encontrada. Verifique o nome e tente novamente.');
          }
          
          const current = weatherResponse.data.current_condition[0];
          const location_data = weatherResponse.data.nearest_area[0];
          const forecast = weatherResponse.data.weather;
          
          // Mapear condições do tempo para emojis
          const getWeatherEmoji = (code) => {
            const weatherCodes = {
              '113': '☀️', '116': '⛅', '119': '☁️', '122': '☁️',
              '143': '🌫️', '176': '🌦️', '179': '🌨️', '182': '🌨️',
              '185': '🌨️', '200': '⛈️', '227': '❄️', '230': '❄️',
              '248': '🌫️', '260': '🌫️', '263': '🌧️', '266': '🌧️',
              '281': '🌨️', '284': '🌨️', '293': '🌧️', '296': '🌧️',
              '299': '🌧️', '302': '🌧️', '305': '🌧️', '308': '🌧️',
              '311': '🌨️', '314': '🌨️', '317': '🌨️', '320': '🌨️',
              '323': '🌨️', '326': '🌨️', '329': '❄️', '332': '❄️',
              '335': '❄️', '338': '❄️', '350': '🌨️', '353': '🌦️',
              '356': '🌧️', '359': '🌧️', '362': '🌨️', '365': '🌨️',
              '368': '🌨️', '371': '🌨️', '374': '🌨️', '377': '🌨️',
              '386': '⛈️', '389': '⛈️', '392': '⛈️', '395': '❄️'
            };
            return weatherCodes[code] || '🌡️';
          };
          
          const emoji = getWeatherEmoji(current.weatherCode);
          const cityName = location_data.areaName[0].value;
          const country = location_data.country[0].value;
          
          let forecastText = '';
          if (forecast && forecast.length > 0) {
            forecastText = '\n\n📅 *Previsão dos próximos dias:*';
            for (let i = 0; i < Math.min(3, forecast.length); i++) {
              const day = forecast[i];
              const dayEmoji = getWeatherEmoji(day.hourly[4]?.weatherCode || '113');
              const date = new Date(day.date).toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric' });
              forecastText += `\n${dayEmoji} *${date}:* ${day.mintempC}°C - ${day.maxtempC}°C`;
            }
          }
          
          return reply(`${emoji} *Clima em ${cityName}, ${country}*\n\n🌡️ *Temperatura:* ${current.temp_C}°C (sensação ${current.FeelsLikeC}°C)\n💧 *Umidade:* ${current.humidity}%\n💨 *Vento:* ${current.windspeedKmph} km/h\n👁️ *Visibilidade:* ${current.visibility} km\n☁️ *Condição:* ${current.lang_pt?.[0]?.value || current.weatherDesc[0].value}${forecastText}`);
        }).catch`, `axios.get(`https://wttr.in/${encodeURIComponent(city)}?format=j1&lang=pt`, {
          timeout: 120000
        }).then`, `axios.get`, `encodeURIComponent`, `Math.min`, `new Date(day.date).toLocaleDateString`, `console.error`, `e.message?.includes`


# C0276 — !mcplugin

---
**Comando(s):** `!mcplugin` / `!mcplugins`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:20466 — `reply`:

````javascript
reply('Cadê o nome do plugin para eu pesquisar? 🤔')
````

Envio em index.js:20468 — `reply`:

````javascript
reply(datz.msg)
````

Envio em index.js:20473 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              image: { url: datz.image },
              caption: `🔍 Encontrei esse plugin aqui:\n\n*Nome*: _${datz.name}_\n*Publicado por*: _${datz.creator}_\n*Descrição*: _${datz.desc}_\n*Link para download*: _${shortLinkPlugin.data.short_url}_\n\n> 💖 `
            }, { quoted: info })
````

Envio em index.js:20480 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````



### Retorno de buscarPlugin — [start/dados/src/funcs/downloads/mcplugins.js:182](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/mcplugins.js:182>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 185:
````javascript
return { ok: false, msg: 'Nome do plugin inválido' };
````

Linha 190:
````javascript
return cached;
````

Linha 201:
````javascript
return { ok: false, msg: 'Nenhum plugin foi encontrado.' };
````

Linha 212:
````javascript
return result;
````

Linha 215:
````javascript
return {
      ok: false,
      msg: error.message.includes('network')
        ? 'Erro de conexão com o servidor'
        : 'Ocorreu um erro ao buscar o plugin'
    };
````

Montagem dos retornos:

Linha 189:
````javascript
cached = cache.get(nome)
````

Linha 193:
````javascript
document = await client.searchPlugins(nome)
````

Linha 194:
````javascript
parser = new PluginParser(document)
````

Linha 197:
````javascript
projectCard = document.querySelector(CONFIG.SELECTORS.PROJECT_CARD)
````

Linha 198:
````javascript
plugin = parser.parsePlugin(projectCard)
````

Linha 204:
````javascript
result = {
      ok: true,
      ...plugin
    }
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
image: { url: datz.image } (linha 20474)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
20466: se (!q)
20468: se (!datz.ok)
````

**Local:** [index.js:20464](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:20464>) até linha 20482.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mcplugin':
      case 'mcplugins':
        if (!q) return reply('Cadê o nome do plugin para eu pesquisar? 🤔');
        mcPlugin(q).then((datz) => {
          if (!datz.ok) return reply(datz.msg);
          return axios.post("https://spoo.me/api/v1/shorten", { 
            long_url: datz.url, 
            alias: `gameverse_${Math.floor(10000 + Math.random() * 90000)}` 
          }).then((shortLinkPlugin) => {
            return nazu.sendMessage(from, {
              image: { url: datz.image },
              caption: `🔍 Encontrei esse plugin aqui:\n\n*Nome*: _${datz.name}_\n*Publicado por*: _${datz.creator}_\n*Descrição*: _${datz.desc}_\n*Link para download*: _${shortLinkPlugin.data.short_url}_\n\n> 💖 `
            }, { quoted: info });
          });
        }).catch((e) => {
          console.error(e);
          reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        });
        break;
````

### Funções vinculadas

- [buscarPlugin — start/dados/src/funcs/downloads/mcplugins.js:182](../funcoes/F00174.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`mcPlugin(q).then((datz) => {
          if (!datz.ok) return reply(datz.msg);
          return axios.post("https://spoo.me/api/v1/shorten", { 
            long_url: datz.url, 
            alias: `gameverse_${Math.floor(10000 + Math.random() * 90000)}` 
          }).then((shortLinkPlugin) => {
            return nazu.sendMessage(from, {
              image: { url: datz.image },
              caption: `🔍 Encontrei esse plugin aqui:\n\n*Nome*: _${datz.name}_\n*Publicado por*: _${datz.creator}_\n*Descrição*: _${datz.desc}_\n*Link para download*: _${shortLinkPlugin.data.short_url}_\n\n> 💖 `
            }, { quoted: info });
          });
        }).catch`, `mcPlugin(q).then`, `axios.post("https://spoo.me/api/v1/shorten", { 
            long_url: datz.url, 
            alias: `gameverse_${Math.floor(10000 + Math.random() * 90000)}` 
          }).then`, `axios.post`, `Math.floor`, `Math.random`, `console.error`


# C0277 — !play

---
**Comando(s):** `!play` / `!ytmp3`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:20487 — `reply`:

````javascript
reply(`
🎵 *GAMEVERSE MUSIC - YOUTUBE MP3*

Envie o nome da música ou link do YouTube.

💡 *Exemplos:*
• ${prefix + command} Back to Black
• ${prefix + command} https://youtube.com/watch?v=...
`)
````

Envio em index.js:20509 — `reply`:

````javascript
reply(`🔎 *Buscando no YouTube...*\n\n🎵 *${q}*`)
````

Envio em index.js:20512 — `reply`:

````javascript
reply(`❌ Nenhum resultado encontrado para: *${q}*`)
````

Envio em index.js:20526 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                image: { url: thumb },
                caption: `🎵 *GAMEVERSE MUSIC* 🎵\n━━━━━━━━━━━━━━━━━━━\n📌 *Título:* ${title}\n👤 *Canal:* ${canal}\n⏱️ *Duração:* ${duracao}\n🔗 *Link:* ${videoUrl}`
              }, { quoted: info })
````

Envio em index.js:20544 — `reply`:

````javascript
reply(buildProgressText('Inicializando...', '[░░░░░░░░░░] 0%'))
````

Envio em index.js:20566 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                  edit: msgProgress.key,
                  text: updatedText
                })
````

Envio em index.js:20576 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              edit: msgProgress.key,
              text: finalCard
            })
````

Envio em index.js:20583 — `sendMessage`:

````javascript
nazu.sendMessage(from, { text: `❌ Erro ao baixar o áudio: ${dlRes.msg || 'Falha no download'}` }, { quoted: info })
````

Envio em index.js:20589 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              audio: dlRes.buffer,
              mimetype: 'audio/mpeg',
              ptt: false,
              fileName: dlRes.filename || `${dlRes.title || title}.mp3`
            }, { quoted: info })
````

Envio em index.js:20602 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                audio: dlRes.buffer,
                mimetype: 'audio/mp4',
                fileName: dlRes.filename || `${dlRes.title || title}.mp3`
              }, { quoted: info })
````

Envio em index.js:20614 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              document: dlRes.buffer,
              fileName: dlRes.filename || `${dlRes.title || title}.mp3`,
              mimetype: 'audio/mpeg'
            }, { quoted: info })
````

Envio em index.js:20623 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao processar sua solicitação de música.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 20498:
````javascript
videoInfo = null
````

Linha 20499:
````javascript
isDirectUrl = q.includes('youtube.com') || q.includes('youtu.be')
````

Linha 20503:
````javascript
searchRes = await youtube.searchMany(q, 1)
````

Linha 20505:
````javascript
videoInfo = searchRes.results[0]
````

Linha 20510:
````javascript
searchRes = await youtube.searchMany(q, 1)
````

Linha 20514:
````javascript
videoInfo = searchRes.results[0]
````

Linha 20517:
````javascript
title = videoInfo?.title || 'Música do YouTube'
````

Linha 20518:
````javascript
canal = videoInfo?.author?.name || 'YouTube'
````

Linha 20519:
````javascript
duracao = videoInfo?.timestamp || '--:--'
````

Linha 20520:
````javascript
videoUrl = videoInfo?.url || (isDirectUrl ? q : `https://youtube.com`)
````

Linha 20521:
````javascript
thumb = videoInfo?.thumbnail || videoInfo?.image || ''
````

Linha 20534:
````javascript
buildProgressText = (statusText, progressBarText = '', sizeText = '') => {
            let text = `🚀 *Baixando Áudio do YouTube*\n━━━━━━━━━━━━━━━━━━━\n🎵 *${title}*\n⏱️ *Duração:* ${duracao}`;
            if (sizeText) text += `\n📦 *Tamanho:* ${sizeText}`;
            text += `\n🔄 *Status:* ${statusText}`;
            if (progressBarText) text += `\n${progressBarText}`;
            text += `\n━━━━━━━━━━━━━━━━━━━`;
            return text;
          }
````

Linha 20535:
````javascript
text = `🚀 *Baixando Áudio do YouTube*\n━━━━━━━━━━━━━━━━━━━\n🎵 *${title}*\n⏱️ *Duração:* ${duracao}`
````

Linha 20536:
````javascript
text += `\n📦 *Tamanho:* ${sizeText}`
````

Linha 20537:
````javascript
text += `\n🔄 *Status:* ${statusText}`
````

Linha 20538:
````javascript
text += `\n${progressBarText}`
````

Linha 20539:
````javascript
text += `\n━━━━━━━━━━━━━━━━━━━`
````

Linha 20544:
````javascript
msgProgress = await reply(buildProgressText('Inicializando...', '[░░░░░░░░░░] 0%'))
````

Linha 20547:
````javascript
lastUpdate = 0
````

Linha 20548:
````javascript
lastPercent = -1
````

Linha 20550:
````javascript
dlRes = await youtube.mp3(videoUrl, (progress) => {
            const now = Date.now();
            const currentPercent = Math.floor(progress.percent || 0);

            if ((now - lastUpdate > 800 && currentPercent !== lastPercent) || currentPercent === 100) {
              lastUpdate = now;
              lastPercent = currentPercent;

              const barLength = 10;
              const progressChars = Math.min(barLength, Math.max(0, Math.round(barLength * (currentPercent / 100))));
              const bar = '▓'.repeat(progressChars) + '░'.repeat(barLength - progressChars);
              const loadedMb = progress.loaded ? (progress.loaded / (1024 * 1024)).toFixed(2) + ' MB' : '';

              const updatedText = buildProgressText('Baixando...', `[${bar}] ${currentPercent}%`, loadedMb);

              if (msgProgress && msgProgress.key) {
                nazu.sendMessage(from, {
                  edit: msgProgress.key,
                  text: updatedText
                }).catch(() => {});
              }
            }
          })
````

Linha 20551:
````javascript
now = Date.now()
````

Linha 20552:
````javascript
currentPercent = Math.floor(progress.percent || 0)
````

Linha 20555:
````javascript
lastUpdate = now
````

Linha 20556:
````javascript
lastPercent = currentPercent
````

Linha 20558:
````javascript
barLength = 10
````

Linha 20559:
````javascript
progressChars = Math.min(barLength, Math.max(0, Math.round(barLength * (currentPercent / 100))))
````

Linha 20560:
````javascript
bar = '▓'.repeat(progressChars) + '░'.repeat(barLength - progressChars)
````

Linha 20561:
````javascript
loadedMb = progress.loaded ? (progress.loaded / (1024 * 1024)).toFixed(2) + ' MB' : ''
````

Linha 20563:
````javascript
updatedText = buildProgressText('Baixando...', `[${bar}] ${currentPercent}%`, loadedMb)
````

Linha 20575:
````javascript
finalCard = buildProgressText('✅ Download concluído! Enviando áudio...')
````



### Retorno de searchMany — [start/dados/src/funcs/downloads/youtube.js:540](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/youtube.js:540>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 543:
````javascript
return { ok: false, results: [], msg: 'Termo de pesquisa inválido' };
````

Linha 550:
````javascript
return { ok: false, results: [], msg: 'Nenhum vídeo encontrado' };
````

Linha 556:
````javascript
return {
        videoId: video.videoId || video.id || '',
        url: video.url,
        title: video.title,
        description: video.description || '',
        image: video.image || video.thumbnail || '',
        thumbnail: video.thumbnail || video.image || '',
        seconds,
        timestamp,
        ago: video.ago || video.uploadedAt || '',
        views: video.views || 0,
        author: {
          name: video.author?.name || 'Unknown',
          url: video.author?.url || ''
        }
      };
````

Linha 574:
````javascript
return { ok: true, results: mapped };
````

Linha 577:
````javascript
return { ok: false, results: [], msg: 'Erro ao buscar vídeos: ' + error.message };
````

Montagem dos retornos:

Linha 546:
````javascript
results = await yts(query)
````

Linha 547:
````javascript
videos = results?.videos?.slice(0, count) || []
````

Linha 553:
````javascript
mapped = videos.map(video => {
      const seconds = Number.isFinite(video.seconds) ? video.seconds : 0;
      const timestamp = video.timestamp || formatDuration(seconds);
      return {
        videoId: video.videoId || video.id || '',
        url: video.url,
        title: video.title,
        description: video.description || '',
        image: video.image || video.thumbnail || '',
        thumbnail: video.thumbnail || video.image || '',
        seconds,
        timestamp,
        ago: video.ago || video.uploadedAt || '',
        views: video.views || 0,
        author: {
          name: video.author?.name || 'Unknown',
          url: video.author?.url || ''
        }
      };
    })
````

Linha 554:
````javascript
seconds = Number.isFinite(video.seconds) ? video.seconds : 0
````

Linha 555:
````javascript
timestamp = video.timestamp || formatDuration(seconds)
````

### Retorno de buildProgressText — [index.js:20534](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:20534>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 20540:
````javascript
return text;
````

Montagem dos retornos:

Linha 20535:
````javascript
text = `🚀 *Baixando Áudio do YouTube*\n━━━━━━━━━━━━━━━━━━━\n🎵 *${title}*\n⏱️ *Duração:* ${duracao}`
````

Linha 20536:
````javascript
text += `\n📦 *Tamanho:* ${sizeText}`
````

Linha 20537:
````javascript
text += `\n🔄 *Status:* ${statusText}`
````

Linha 20538:
````javascript
text += `\n${progressBarText}`
````

Linha 20539:
````javascript
text += `\n━━━━━━━━━━━━━━━━━━━`
````

### Retorno de mp3 — [start/dados/src/funcs/downloads/youtube.js:588](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/youtube.js:588>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 592:
````javascript
return { ok: false, msg: 'URL inválida do YouTube' };
````

Linha 610:
````javascript
return {
        ok: false,
        msg: result.error || 'Erro ao processar áudio'
      };
````

Linha 627:
````javascript
return { ok: true, ...downloadResult };
````

Linha 630:
````javascript
return { ok: false, msg: 'Erro ao baixar áudio: ' + error.message };
````

Montagem dos retornos:

Linha 590:
````javascript
id = getYouTubeVideoId(url)
````

Linha 595:
````javascript
quality = 128
````

Linha 596:
````javascript
onProgress = null
````

Linha 599:
````javascript
onProgress = arg2
````

Linha 601:
````javascript
quality = arg2 || 128
````

Linha 602:
````javascript
onProgress = arg3
````

Linha 605:
````javascript
videoUrl = `https://youtube.com/watch?v=${id}`
````

Linha 607:
````javascript
result = await DownloadSaveTubeAudio(videoUrl, onProgress)
````

Linha 616:
````javascript
downloadResult = {
      criador: 'Kim',
      buffer: result.buffer,
      title: result.title,
      thumbnail: result.thumbnail,
      quality: result.quality || 'mp3',
      filename: result.filename || `${result.title || 'audio'}.mp3`,
      source: result.source,
      tempo: result.tempo || 0
    }
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
image: { url: thumb } (linha 20527)

audio: dlRes.buffer (linha 20590)

ptt: false (linha 20592)

audio: dlRes.buffer (linha 20603)

document: dlRes.buffer (linha 20615)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
20486: se (!q)
20501: se (isDirectUrl)
20504: se (searchRes.ok && searchRes.results && searchRes.results.length > 0)
20511: se (!searchRes.ok || !searchRes.results || !searchRes.results.length)
20524: se (thumb)
20536: se (sizeText)
20538: se (progressBarText)
20554: se ((now - lastUpdate > 800 && currentPercent !== lastPercent) || currentPercent === 100)
20565: se (msgProgress && msgProgress.key)
20574: se (msgProgress && msgProgress.key)
20582: se (!dlRes.ok || !dlRes.buffer)
20600: se (!sentAudio)
20613: se (!sentAudio)
````

**Local:** [index.js:20483](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:20483>) até linha 20625.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'play':
      case 'ytmp3':
        try {
          if (!q) {
            return reply(`
🎵 *GAMEVERSE MUSIC - YOUTUBE MP3*

Envie o nome da música ou link do YouTube.

💡 *Exemplos:*
• ${prefix + command} Back to Black
• ${prefix + command} https://youtube.com/watch?v=...
`);
          }

          let videoInfo = null;
          const isDirectUrl = q.includes('youtube.com') || q.includes('youtu.be');

          if (isDirectUrl) {
            try {
              const searchRes = await youtube.searchMany(q, 1);
              if (searchRes.ok && searchRes.results && searchRes.results.length > 0) {
                videoInfo = searchRes.results[0];
              }
            } catch (e) { /* ignore search error for direct link */ }
          } else {
            await reply(`🔎 *Buscando no YouTube...*\n\n🎵 *${q}*`);
            const searchRes = await youtube.searchMany(q, 1);
            if (!searchRes.ok || !searchRes.results || !searchRes.results.length) {
              return reply(`❌ Nenhum resultado encontrado para: *${q}*`);
            }
            videoInfo = searchRes.results[0];
          }

          const title = videoInfo?.title || 'Música do YouTube';
          const canal = videoInfo?.author?.name || 'YouTube';
          const duracao = videoInfo?.timestamp || '--:--';
          const videoUrl = videoInfo?.url || (isDirectUrl ? q : `https://youtube.com`);
          const thumb = videoInfo?.thumbnail || videoInfo?.image || '';

          // 1. Enviar Card com Capa (se houver)
          if (thumb) {
            try {
              await nazu.sendMessage(from, {
                image: { url: thumb },
                caption: `🎵 *GAMEVERSE MUSIC* 🎵\n━━━━━━━━━━━━━━━━━━━\n📌 *Título:* ${title}\n👤 *Canal:* ${canal}\n⏱️ *Duração:* ${duracao}\n🔗 *Link:* ${videoUrl}`
              }, { quoted: info });
            } catch (e) { /* ignore image preview error */ }
          }

          // 2. Função Auxiliar para Texto de Progresso
          const buildProgressText = (statusText, progressBarText = '', sizeText = '') => {
            let text = `🚀 *Baixando Áudio do YouTube*\n━━━━━━━━━━━━━━━━━━━\n🎵 *${title}*\n⏱️ *Duração:* ${duracao}`;
            if (sizeText) text += `\n📦 *Tamanho:* ${sizeText}`;
            text += `\n🔄 *Status:* ${statusText}`;
            if (progressBarText) text += `\n${progressBarText}`;
            text += `\n━━━━━━━━━━━━━━━━━━━`;
            return text;
          };

          // 3. Enviar Mensagem de Texto de Progresso (editável no protocolo WhatsApp)
          const msgProgress = await reply(buildProgressText('Inicializando...', '[░░░░░░░░░░] 0%'));

          // 4. Processar Download da Música com Barra de Progresso em Tempo Real
          let lastUpdate = 0;
          let lastPercent = -1;

          const dlRes = await youtube.mp3(videoUrl, (progress) => {
            const now = Date.now();
            const currentPercent = Math.floor(progress.percent || 0);

            if ((now - lastUpdate > 800 && currentPercent !== lastPercent) || currentPercent === 100) {
              lastUpdate = now;
              lastPercent = currentPercent;

              const barLength = 10;
              const progressChars = Math.min(barLength, Math.max(0, Math.round(barLength * (currentPercent / 100))));
              const bar = '▓'.repeat(progressChars) + '░'.repeat(barLength - progressChars);
              const loadedMb = progress.loaded ? (progress.loaded / (1024 * 1024)).toFixed(2) + ' MB' : '';

              const updatedText = buildProgressText('Baixando...', `[${bar}] ${currentPercent}%`, loadedMb);

              if (msgProgress && msgProgress.key) {
                nazu.sendMessage(from, {
                  edit: msgProgress.key,
                  text: updatedText
                }).catch(() => {});
              }
            }
          });

          if (msgProgress && msgProgress.key) {
            const finalCard = buildProgressText('✅ Download concluído! Enviando áudio...');
            nazu.sendMessage(from, {
              edit: msgProgress.key,
              text: finalCard
            }).catch(() => {});
          }

          if (!dlRes.ok || !dlRes.buffer) {
            return nazu.sendMessage(from, { text: `❌ Erro ao baixar o áudio: ${dlRes.msg || 'Falha no download'}` }, { quoted: info });
          }

          // 3. Enviar o Áudio MP3 para o Usuário
          let sentAudio = false;
          try {
            await nazu.sendMessage(from, {
              audio: dlRes.buffer,
              mimetype: 'audio/mpeg',
              ptt: false,
              fileName: dlRes.filename || `${dlRes.title || title}.mp3`
            }, { quoted: info });
            sentAudio = true;
          } catch (err1) {
            console.error('Falha ao enviar audio/mpeg:', err1.message);
          }

          if (!sentAudio) {
            try {
              await nazu.sendMessage(from, {
                audio: dlRes.buffer,
                mimetype: 'audio/mp4',
                fileName: dlRes.filename || `${dlRes.title || title}.mp3`
              }, { quoted: info });
              sentAudio = true;
            } catch (err2) {
              console.error('Falha ao enviar audio/mp4:', err2.message);
            }
          }

          if (!sentAudio) {
            await nazu.sendMessage(from, {
              document: dlRes.buffer,
              fileName: dlRes.filename || `${dlRes.title || title}.mp3`,
              mimetype: 'audio/mpeg'
            }, { quoted: info });
          }

        } catch (err) {
          console.error('Erro no comando play:', err);
          reply("❌ Ocorreu um erro ao processar sua solicitação de música.");
        }
        break;
````

### Funções vinculadas

- [searchMany — start/dados/src/funcs/downloads/youtube.js:540](../funcoes/F00225.md)
- [buildProgressText — index.js:20534](../funcoes/F00115.md)
- [mp3 — start/dados/src/funcs/downloads/youtube.js:588](../funcoes/F00226.md)
- [formatDuration — start/dados/src/funcs/downloads/youtube.js:279](../funcoes/F00218.md)
- [getYouTubeVideoId — start/dados/src/funcs/downloads/youtube.js:268](../funcoes/F00217.md)
- [DownloadSaveTubeAudio — start/dados/src/funcs/downloads/youtube.js:377](../funcoes/F00222.md)
- [downloadFile — start/dados/src/funcs/downloads/youtube.js:328](../funcoes/F00220.md)
- [parseDuration — start/dados/src/funcs/downloads/youtube.js:297](../funcoes/F00219.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.includes`, `Date.now`, `Math.floor`, `Math.min`, `Math.max`, `Math.round`, `'▓'.repeat`, `'░'.repeat`, `(progress.loaded / (1024 * 1024)).toFixed`, `nazu.sendMessage(from, {
                  edit: msgProgress.key,
                  text: updatedText
                }).catch`, `nazu.sendMessage(from, {
              edit: msgProgress.key,
              text: finalCard
            }).catch`, `console.error`


# C0278 — !spotifydl

---
**Comando(s):** `!spotifydl` / `!spotify`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:20631 — `reply`:

````javascript
reply(`╭━━━⊱ 🎵 *SPOTIFY DOWNLOAD* 🎵 ⊱━━━╮
│
│ 📝 Digite o link da música do Spotify
│
│  *Exemplo:*
│  ${prefix + command} https://open.spotify.com/track/...
│
╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:20642 — `reply`:

````javascript
reply('❌ Por favor, envie um link válido do Spotify.\n\n💡 Dica: Use o comando play2 para buscar por nome!')
````

Envio em index.js:20645 — `reply`:

````javascript
reply('🎵 Baixando do Spotify... Aguarde um momento!')
````

Envio em index.js:20650 — `reply`:

````javascript
reply(`❌ ${downloadResult.msg}`)
````

Envio em index.js:20660 — `reply`:

````javascript
reply(caption)
````

Envio em index.js:20666 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
        audio: downloadResult.buffer,
        mimetype: 'audio/mpeg',
        fileName: downloadResult.filename
      }, { quoted: info })
````

Envio em index.js:20673 — `reply`:

````javascript
reply('📦 Arquivo muito grande, enviando como documento...')
````

Envio em index.js:20674 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
          document: downloadResult.buffer,
          fileName: downloadResult.filename,
          mimetype: 'audio/mpeg'
        }, { quoted: info })
````

Envio em index.js:20681 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao enviar o áudio.')
````

Envio em index.js:20687 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao processar sua solicitação.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 20647:
````javascript
downloadResult = await spotifyModule.download(q)
````

Linha 20653:
````javascript
caption = `🎵 *Música Baixada do Spotify!* 🎵\n\n` +
      `📌 *Título:* ${downloadResult.title}\n` +
      `👤 *Artista(s):* ${Array.isArray(downloadResult.artists) ? downloadResult.artists.join(', ') : downloadResult.artists}\n` +
      `${downloadResult.year ? `📅 *Ano:* ${downloadResult.year}\n` : ''}` +
      `🎧 *Enviando áudio...*`
````



### Retorno de download — [start/dados/src/funcs/downloads/spotify.js:100](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/spotify.js:100>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 103:
````javascript
return {
        ok: false,
        msg: 'URL inválida do Spotify'
      };
````

Linha 111:
````javascript
return cached;
````

Linha 116:
````javascript
return {
        ok: false,
        msg: 'Não foi possível extrair o ID da música'
      };
````

Linha 141:
````javascript
return {
        ok: false,
        msg: 'Informações da música não encontradas'
      };
````

Linha 208:
````javascript
return result;
````

Linha 213:
````javascript
return {
        ok: false,
        msg: 'Música não encontrada no Spotify'
      };
````

Linha 220:
````javascript
return {
        ok: false,
        msg: 'Timeout ao baixar a música. Tente novamente.'
      };
````

Linha 226:
````javascript
return {
      ok: false,
      msg: error.message || 'Erro ao baixar do Spotify'
    };
````

Montagem dos retornos:

Linha 110:
````javascript
cached = getCached(`download:${url}`)
````

Linha 114:
````javascript
trackId = extractTrackId(url)
````

Linha 125:
````javascript
infoResponse = await axios.get(`${DOWNLOAD_BASE_URL}/api/get_playlist.php`, {
      params: {
        id: trackId,
        type: 'track',
        lang: 'en'
      },
      headers: {
        ...SPOTISAVER_HEADERS,
        'referer': `${DOWNLOAD_BASE_URL}/en/track/${trackId}/`
      },
      timeout: 120000
    })
````

Linha 138:
````javascript
trackData = infoResponse.data?.tracks?.[0]
````

Linha 151:
````javascript
payload = {
      track: {
        name: trackData.name,
        artists: trackData.artists || [],
        album: trackData.album,
        image: {
          url: trackData.image?.url,
          width: trackData.image?.width || 640,
          height: trackData.image?.height || 640
        },
        id: trackId,
        external_url: trackData.external_url,
        duration_ms: trackData.duration_ms,
        preview_url: trackData.preview_url || null,
        explicit: trackData.explicit || false,
        release_date: trackData.release_date
      },
      download_dir: 'downloads',
      filename_tag: 'SPOTISAVER',
      user_ip: '138.118.236.9',
      is_premium: false
    }
````

Linha 177:
````javascript
downloadResponse = await axios.post(
      `${DOWNLOAD_BASE_URL}/api/download_track.php`,
      payload,
      {
        headers: {
          ...SPOTISAVER_HEADERS,
          'content-type': 'application/json',
          'origin': DOWNLOAD_BASE_URL,
          'referer': `${DOWNLOAD_BASE_URL}/en/track/${trackId}/`
        },
        timeout: 120000,
        responseType: 'arraybuffer'
      }
    )
````

Linha 194:
````javascript
artists = Array.isArray(trackData.artists) ? trackData.artists : [trackData.artists]
````

Linha 196:
````javascript
result = {
      ok: true,
      buffer: Buffer.from(downloadResponse.data),
      title: trackData.name,
      artists: artists,
      albumImage: trackData.image?.url,
      year: trackData.release_date?.split('-')[0],
      duration: trackData.duration_ms,
      filename: `${artists.join(', ')} - ${trackData.name}.mp3`
    }
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
audio: downloadResult.buffer (linha 20667)

document: downloadResult.buffer (linha 20675)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
20630: se (!q)
20641: se (!q.includes('open.spotify.com/track/'))
20649: se (!downloadResult.ok)
20672: se (String(audioError).includes("ENOSPC") || String(audioError).includes("size"))
````

**Local:** [index.js:20627](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:20627>) até linha 20689.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'spotifydl':
case 'spotify':
  try {
    if (!q) {
      return reply(`╭━━━⊱ 🎵 *SPOTIFY DOWNLOAD* 🎵 ⊱━━━╮
│
│ 📝 Digite o link da música do Spotify
│
│  *Exemplo:*
│  ${prefix + command} https://open.spotify.com/track/...
│
╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`);
    }

    if (!q.includes('open.spotify.com/track/')) {
      return reply('❌ Por favor, envie um link válido do Spotify.\n\n💡 Dica: Use o comando play2 para buscar por nome!');
    }

    await reply('🎵 Baixando do Spotify... Aguarde um momento!');

    const downloadResult = await spotifyModule.download(q);

    if (!downloadResult.ok) {
      return reply(`❌ ${downloadResult.msg}`);
    }

    const caption = `🎵 *Música Baixada do Spotify!* 🎵\n\n` +
      `📌 *Título:* ${downloadResult.title}\n` +
      `👤 *Artista(s):* ${Array.isArray(downloadResult.artists) ? downloadResult.artists.join(', ') : downloadResult.artists}\n` +
      `${downloadResult.year ? `📅 *Ano:* ${downloadResult.year}\n` : ''}` +
      `🎧 *Enviando áudio...*`;

    try {
      await reply(caption);
    } catch (err) {
      console.error('Erro ao enviar caption:', err);
    }

    try {
      await nazu.sendMessage(from, {
        audio: downloadResult.buffer,
        mimetype: 'audio/mpeg',
        fileName: downloadResult.filename
      }, { quoted: info });
    } catch (audioError) {
      if (String(audioError).includes("ENOSPC") || String(audioError).includes("size")) {
        await reply('📦 Arquivo muito grande, enviando como documento...');
        await nazu.sendMessage(from, {
          document: downloadResult.buffer,
          fileName: downloadResult.filename,
          mimetype: 'audio/mpeg'
        }, { quoted: info });
      } else {
        console.error('Erro ao enviar áudio do Spotify:', audioError);
        reply('❌ Ocorreu um erro ao enviar o áudio.');
      }
    }

  } catch (error) {
    console.error('Erro no comando spotifydl:', error);
    reply("❌ Ocorreu um erro ao processar sua solicitação.");
  }
  break;
````

### Funções vinculadas

- [download — start/dados/src/funcs/downloads/spotify.js:100](../funcoes/F00196.md)
- [getCached — start/dados/src/funcs/downloads/spotify.js:15](../funcoes/F00192.md)
- [extractTrackId — start/dados/src/funcs/downloads/spotify.js:46](../funcoes/F00194.md)
- [setCache — start/dados/src/funcs/downloads/spotify.js:25](../funcoes/F00193.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.includes`, `Array.isArray`, `downloadResult.artists.join`, `console.error`, `String(audioError).includes`, `String`


# C0279 — !play2

---
**Comando(s):** `!play2` / `!playspotify`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:20695 — `reply`:

````javascript
reply(`╭━━━⊱ 🎵 *SPOTIFY PLAY* 🎵 ⊱━━━╮
│
│ 📝 Digite o nome da música ou artista
│
│  *Exemplos:*
│  ${prefix + command} Te vi de canto
│  ${prefix + command} Rô Rosa
│
╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:20706 — `reply`:

````javascript
reply('🔎 Buscando no Spotify... Aguarde!')
````

Envio em index.js:20712 — `reply`:

````javascript
reply('❌ Nenhuma música encontrada com esse nome.')
````

Envio em index.js:20723 — `reply`:

````javascript
reply(searchCaption)
````

Envio em index.js:20729 — `reply`:

````javascript
reply(`❌ ${downloadResult.msg}`)
````

Envio em index.js:20733 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
        audio: downloadResult.buffer,
        mimetype: 'audio/mpeg',
        fileName: downloadResult.filename
      }, { quoted: info })
````

Envio em index.js:20740 — `reply`:

````javascript
reply('📦 Arquivo muito grande, enviando como documento...')
````

Envio em index.js:20741 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
          document: downloadResult.buffer,
          fileName: downloadResult.filename,
          mimetype: 'audio/mpeg'
        }, { quoted: info })
````

Envio em index.js:20748 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao enviar o áudio.')
````

Envio em index.js:20754 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao processar sua solicitação.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 20709:
````javascript
searchResult = await spotifyModule.search(q, 1)
````

Linha 20715:
````javascript
track = searchResult.results[0]
````

Linha 20717:
````javascript
searchCaption = `🎵 *Música Encontrada!* 🎵\n\n` +
      `🔍 *Busca:* ${q}\n\n` +
      `📌 *Título:* ${track.name}\n` +
      `🔗 *Link:* ${track.link}\n\n` +
      `📥 *Baixando...*`
````

Linha 20726:
````javascript
downloadResult = await spotifyModule.download(track.link)
````



### Retorno de search — [start/dados/src/funcs/downloads/spotify.js:57](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/spotify.js:57>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 60:
````javascript
return cached;
````

Linha 71:
````javascript
return {
        ok: false,
        msg: 'Erro ao buscar no Spotify'
      };
````

Linha 85:
````javascript
return result;
````

Linha 88:
````javascript
return {
      ok: false,
      msg: 'Erro ao buscar no Spotify'
    };
````

Montagem dos retornos:

Linha 59:
````javascript
cached = getCached(`search:${query}:${limit}`)
````

Linha 62:
````javascript
response = await axios.get(`${SEARCH_BASE_URL}/spotify-search`, {
      params: {
        name: query,
        limit: Math.min(limit, 50)
      },
      timeout: 120000
    })
````

Linha 77:
````javascript
result = {
      ok: true,
      query,
      total: response.data.results?.length || 0,
      results: response.data.results || []
    }
````

### Retorno de download — [start/dados/src/funcs/downloads/spotify.js:100](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/spotify.js:100>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 103:
````javascript
return {
        ok: false,
        msg: 'URL inválida do Spotify'
      };
````

Linha 111:
````javascript
return cached;
````

Linha 116:
````javascript
return {
        ok: false,
        msg: 'Não foi possível extrair o ID da música'
      };
````

Linha 141:
````javascript
return {
        ok: false,
        msg: 'Informações da música não encontradas'
      };
````

Linha 208:
````javascript
return result;
````

Linha 213:
````javascript
return {
        ok: false,
        msg: 'Música não encontrada no Spotify'
      };
````

Linha 220:
````javascript
return {
        ok: false,
        msg: 'Timeout ao baixar a música. Tente novamente.'
      };
````

Linha 226:
````javascript
return {
      ok: false,
      msg: error.message || 'Erro ao baixar do Spotify'
    };
````

Montagem dos retornos:

Linha 110:
````javascript
cached = getCached(`download:${url}`)
````

Linha 114:
````javascript
trackId = extractTrackId(url)
````

Linha 125:
````javascript
infoResponse = await axios.get(`${DOWNLOAD_BASE_URL}/api/get_playlist.php`, {
      params: {
        id: trackId,
        type: 'track',
        lang: 'en'
      },
      headers: {
        ...SPOTISAVER_HEADERS,
        'referer': `${DOWNLOAD_BASE_URL}/en/track/${trackId}/`
      },
      timeout: 120000
    })
````

Linha 138:
````javascript
trackData = infoResponse.data?.tracks?.[0]
````

Linha 151:
````javascript
payload = {
      track: {
        name: trackData.name,
        artists: trackData.artists || [],
        album: trackData.album,
        image: {
          url: trackData.image?.url,
          width: trackData.image?.width || 640,
          height: trackData.image?.height || 640
        },
        id: trackId,
        external_url: trackData.external_url,
        duration_ms: trackData.duration_ms,
        preview_url: trackData.preview_url || null,
        explicit: trackData.explicit || false,
        release_date: trackData.release_date
      },
      download_dir: 'downloads',
      filename_tag: 'SPOTISAVER',
      user_ip: '138.118.236.9',
      is_premium: false
    }
````

Linha 177:
````javascript
downloadResponse = await axios.post(
      `${DOWNLOAD_BASE_URL}/api/download_track.php`,
      payload,
      {
        headers: {
          ...SPOTISAVER_HEADERS,
          'content-type': 'application/json',
          'origin': DOWNLOAD_BASE_URL,
          'referer': `${DOWNLOAD_BASE_URL}/en/track/${trackId}/`
        },
        timeout: 120000,
        responseType: 'arraybuffer'
      }
    )
````

Linha 194:
````javascript
artists = Array.isArray(trackData.artists) ? trackData.artists : [trackData.artists]
````

Linha 196:
````javascript
result = {
      ok: true,
      buffer: Buffer.from(downloadResponse.data),
      title: trackData.name,
      artists: artists,
      albumImage: trackData.image?.url,
      year: trackData.release_date?.split('-')[0],
      duration: trackData.duration_ms,
      filename: `${artists.join(', ')} - ${trackData.name}.mp3`
    }
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
audio: downloadResult.buffer (linha 20734)

document: downloadResult.buffer (linha 20742)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
20694: se (!q)
20711: se (!searchResult.ok || !searchResult.results?.length)
20728: se (!downloadResult.ok)
20739: se (String(audioError).includes("ENOSPC") || String(audioError).includes("size"))
````

**Local:** [index.js:20691](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:20691>) até linha 20756.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'play2':
case 'playspotify':
  try {
    if (!q) {
      return reply(`╭━━━⊱ 🎵 *SPOTIFY PLAY* 🎵 ⊱━━━╮
│
│ 📝 Digite o nome da música ou artista
│
│  *Exemplos:*
│  ${prefix + command} Te vi de canto
│  ${prefix + command} Rô Rosa
│
╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`);
    }

    await reply('🔎 Buscando no Spotify... Aguarde!');

    // 1. Buscar a música
    const searchResult = await spotifyModule.search(q, 1);

    if (!searchResult.ok || !searchResult.results?.length) {
      return reply('❌ Nenhuma música encontrada com esse nome.');
    }

    const track = searchResult.results[0];

    const searchCaption = `🎵 *Música Encontrada!* 🎵\n\n` +
      `🔍 *Busca:* ${q}\n\n` +
      `📌 *Título:* ${track.name}\n` +
      `🔗 *Link:* ${track.link}\n\n` +
      `📥 *Baixando...*`;

    await reply(searchCaption);

    // 2. Baixar a música
    const downloadResult = await spotifyModule.download(track.link);

    if (!downloadResult.ok) {
      return reply(`❌ ${downloadResult.msg}`);
    }

    try {
      await nazu.sendMessage(from, {
        audio: downloadResult.buffer,
        mimetype: 'audio/mpeg',
        fileName: downloadResult.filename
      }, { quoted: info });
    } catch (audioError) {
      if (String(audioError).includes("ENOSPC") || String(audioError).includes("size")) {
        await reply('📦 Arquivo muito grande, enviando como documento...');
        await nazu.sendMessage(from, {
          document: downloadResult.buffer,
          fileName: downloadResult.filename,
          mimetype: 'audio/mpeg'
        }, { quoted: info });
      } else {
        console.error('Erro ao enviar áudio do Spotify:', audioError);
        reply('❌ Ocorreu um erro ao enviar o áudio.');
      }
    }

  } catch (error) {
    console.error('Erro no comando play2:', error);
    reply("❌ Ocorreu um erro ao processar sua solicitação.");
  }
  break;
````

### Funções vinculadas

- [search — start/dados/src/funcs/downloads/spotify.js:57](../funcoes/F00195.md)
- [download — start/dados/src/funcs/downloads/spotify.js:100](../funcoes/F00196.md)
- [getCached — start/dados/src/funcs/downloads/spotify.js:15](../funcoes/F00192.md)
- [setCache — start/dados/src/funcs/downloads/spotify.js:25](../funcoes/F00193.md)
- [extractTrackId — start/dados/src/funcs/downloads/spotify.js:46](../funcoes/F00194.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`String(audioError).includes`, `String`, `console.error`


# C0280 — !soundclouddl

---
**Comando(s):** `!soundclouddl` / `!soundcloud`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:20762 — `reply`:

````javascript
reply(`╭━━━⊱ 🎵 *SOUNDCLOUD DOWNLOAD* 🎵 ⊱━━━╮
│
│ 📝 Digite o link da música do SoundCloud
│
│  *Exemplo:*
│  ${prefix + command} https://soundcloud.com/...
│
╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:20774 — `reply`:

````javascript
reply('❌ Por favor, envie um link válido do SoundCloud.\n\n💡 Dica: Use o comando play3 para buscar por nome!')
````

Envio em index.js:20777 — `reply`:

````javascript
reply('🎵 Baixando do SoundCloud... Aguarde um momento!')
````

Envio em index.js:20782 — `reply`:

````javascript
reply(`❌ Erro: ${result.msg}`)
````

Envio em index.js:20791 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            image: { url: result.thumbnail },
            caption
          }, { quoted: info })
````

Envio em index.js:20800 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            audio: result.buffer,
            mimetype: 'audio/mpeg',
            fileName: result.filename
          }, { quoted: info })
````

Envio em index.js:20807 — `reply`:

````javascript
reply('📦 Arquivo muito grande, enviando como documento...')
````

Envio em index.js:20808 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              document: result.buffer,
              fileName: result.filename,
              mimetype: 'audio/mpeg'
            }, { quoted: info })
````

Envio em index.js:20815 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao enviar o áudio.')
````

Envio em index.js:20821 — `reply`:

````javascript
reply(`❌ Erro ao baixar do SoundCloud: ${error.message}`)
````

Envio em index.js:20826 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao processar sua solicitação.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 20785:
````javascript
caption = `🎵 *Música Baixada com Sucesso!* 🎵\n\n` +
          `📌 *Título:* ${result.title}\n` +
          `👤 *Artista:* ${result.artist}\n\n` +
          `🎧 *Enviando áudio...*`
````



### Retorno de download — [start/dados/src/funcs/downloads/soundcloud.js:38](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/soundcloud.js:38>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 42:
````javascript
return cached;
````

Linha 50:
````javascript
return {
        ok: false,
        msg: 'Erro ao processar download do SoundCloud'
      };
````

Linha 73:
````javascript
return result;
````

Linha 78:
````javascript
return {
        ok: false,
        msg: 'Música não encontrada no SoundCloud'
      };
````

Linha 85:
````javascript
return {
        ok: false,
        msg: 'Timeout ao baixar a música. Tente novamente.'
      };
````

Linha 91:
````javascript
return {
      ok: false,
      msg: error.message || 'Erro ao baixar do SoundCloud'
    };
````

Montagem dos retornos:

Linha 41:
````javascript
cached = getCached(`download:${url}`)
````

Linha 44:
````javascript
response = await axios.get(`${BASE_URL}/soundcloud`, {
      params: { url },
      timeout: 120000
    })
````

Linha 56:
````javascript
data = response.data.data
````

Linha 59:
````javascript
audioResponse = await mediaClient.get(data.download_url, {
      timeout: 120000
    })
````

Linha 63:
````javascript
result = {
      ok: true,
      buffer: Buffer.from(audioResponse.data),
      title: data.title,
      artist: data.artist,
      thumbnail: data.thumbnail,
      filename: `${data.title}.mp3`
    }
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
image: { url: result.thumbnail } (linha 20792)

audio: result.buffer (linha 20801)

document: result.buffer (linha 20809)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
20761: se (!q)
20773: se (!q.includes('soundcloud.com/'))
20781: se (!result.ok)
20806: se (String(audioError).includes("ENOSPC") || String(audioError).includes("size"))
````

**Local:** [index.js:20758](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:20758>) até linha 20828.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'soundclouddl':
case 'soundcloud':
  try {
    if (!q) {
      return reply(`╭━━━⊱ 🎵 *SOUNDCLOUD DOWNLOAD* 🎵 ⊱━━━╮
│
│ 📝 Digite o link da música do SoundCloud
│
│  *Exemplo:*
│  ${prefix + command} https://soundcloud.com/...
│
╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`);
    }


    if (!q.includes('soundcloud.com/')) {
      return reply('❌ Por favor, envie um link válido do SoundCloud.\n\n💡 Dica: Use o comando play3 para buscar por nome!');
    }

    await reply('🎵 Baixando do SoundCloud... Aguarde um momento!');

    soundcloud.download(q)
      .then(async (result) => {
        if (!result.ok) {
          return reply(`❌ Erro: ${result.msg}`);
        }

        const caption = `🎵 *Música Baixada com Sucesso!* 🎵\n\n` +
          `📌 *Título:* ${result.title}\n` +
          `👤 *Artista:* ${result.artist}\n\n` +
          `🎧 *Enviando áudio...*`;

        try {
          await nazu.sendMessage(from, {
            image: { url: result.thumbnail },
            caption
          }, { quoted: info });
        } catch (imgErr) {
          console.error('Erro ao enviar thumbnail do SoundCloud:', imgErr);
        }

        try {
          await nazu.sendMessage(from, {
            audio: result.buffer,
            mimetype: 'audio/mpeg',
            fileName: result.filename
          }, { quoted: info });
        } catch (audioError) {
          if (String(audioError).includes("ENOSPC") || String(audioError).includes("size")) {
            await reply('📦 Arquivo muito grande, enviando como documento...');
            await nazu.sendMessage(from, {
              document: result.buffer,
              fileName: result.filename,
              mimetype: 'audio/mpeg'
            }, { quoted: info });
          } else {
            console.error('Erro ao enviar áudio do SoundCloud:', audioError);
            reply('❌ Ocorreu um erro ao enviar o áudio.');
          }
        }
      })
      .catch((error) => {
        console.error('Erro no download do SoundCloud:', error);
          reply(`❌ Erro ao baixar do SoundCloud: ${error.message}`);
      });

  } catch (error) {
    console.error('Erro no comando soundclouddl:', error);
    reply("❌ Ocorreu um erro ao processar sua solicitação.");
  }
  break;
````

### Funções vinculadas

- [download — start/dados/src/funcs/downloads/soundcloud.js:38](../funcoes/F00189.md)
- [getCached — start/dados/src/funcs/downloads/soundcloud.js:15](../funcoes/F00187.md)
- [setCache — start/dados/src/funcs/downloads/soundcloud.js:25](../funcoes/F00188.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.includes`, `soundcloud.download(q)
      .then(async (result) => {
        if (!result.ok) {
          return reply(`❌ Erro: ${result.msg}`);
        }

        const caption = `🎵 *Música Baixada com Sucesso!* 🎵\n\n` +
          `📌 *Título:* ${result.title}\n` +
          `👤 *Artista:* ${result.artist}\n\n` +
          `🎧 *Enviando áudio...*`;

        try {
          await nazu.sendMessage(from, {
            image: { url: result.thumbnail },
            caption
          }, { quoted: info });
        } catch (imgErr) {
          console.error('Erro ao enviar thumbnail do SoundCloud:', imgErr);
        }

        try {
          await nazu.sendMessage(from, {
            audio: result.buffer,
            mimetype: 'audio/mpeg',
            fileName: result.filename
          }, { quoted: info });
        } catch (audioError) {
          if (String(audioError).includes("ENOSPC") || String(audioError).includes("size")) {
            await reply('📦 Arquivo muito grande, enviando como documento...');
            await nazu.sendMessage(from, {
              document: result.buffer,
              fileName: result.filename,
              mimetype: 'audio/mpeg'
            }, { quoted: info });
          } else {
            console.error('Erro ao enviar áudio do SoundCloud:', audioError);
            reply('❌ Ocorreu um erro ao enviar o áudio.');
          }
        }
      })
      .catch`, `soundcloud.download(q)
      .then`, `console.error`, `String(audioError).includes`, `String`


# C0281 — !play3

---
**Comando(s):** `!play3` / `!playsoundcloud`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:20834 — `reply`:

````javascript
reply(`╭━━━⊱ 🎵 *SOUNDCLOUD PLAY* 🎵 ⊱━━━╮
│
│ 📝 Digite o nome da música ou artista
│
│  *Exemplos:*
│  ${prefix + command} Te vi de canto
│  ${prefix + command} Rô Rosa
│
╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:20847 — `reply`:

````javascript
reply('🔎 Buscando no SoundCloud... Aguarde!')
````

Envio em index.js:20853 — `reply`:

````javascript
reply('🤖 *Sistema de SoundCloud temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!')
````

Envio em index.js:20855 — `reply`:

````javascript
reply(`❌ Erro: ${result.msg}`)
````

Envio em index.js:20882 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            image: { url: result.thumbnail },
            caption
          }, { quoted: info })
````

Envio em index.js:20891 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            audio: result.buffer,
            mimetype: 'audio/mpeg',
            fileName: result.filename
          }, { quoted: info })
````

Envio em index.js:20898 — `reply`:

````javascript
reply('📦 Arquivo muito grande, enviando como documento...')
````

Envio em index.js:20899 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              document: result.buffer,
              fileName: result.filename,
              mimetype: 'audio/mpeg'
            }, { quoted: info })
````

Envio em index.js:20906 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao enviar o áudio.')
````

Envio em index.js:20913 — `reply`:

````javascript
reply('🤖 *Sistema de SoundCloud temporariamente indisponível*')
````

Envio em index.js:20915 — `reply`:

````javascript
reply(`❌ Erro ao buscar no SoundCloud: ${error.message}`)
````

Envio em index.js:20921 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao processar sua solicitação.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 20858:
````javascript
formatDuration = (seconds) => {
          const mins = Math.floor(seconds / 60);
          const secs = seconds % 60;
          return `${mins}:${secs.toString().padStart(2, '0')}`;
        }
````

Linha 20859:
````javascript
mins = Math.floor(seconds / 60)
````

Linha 20860:
````javascript
secs = seconds % 60
````

Linha 20864:
````javascript
formatNumber = (num) => {
          if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
          if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
          return num.toString();
        }
````

Linha 20870:
````javascript
caption = `🎵 *Música Encontrada!* 🎵\n\n` +
          `🔍 *Busca:* ${result.query}\n\n` +
          `📌 *Título:* ${result.track.title}\n` +
          `👤 *Artista:* ${result.artist}\n` +
          `⏱️ *Duração:* ${formatDuration(result.track.duration)}\n` +
          `▶️ *Reproduções:* ${formatNumber(result.track.playback_count)}\n` +
          `❤️ *Curtidas:* ${formatNumber(result.track.likes_count)}\n` +
          `🎼 *Gênero:* ${result.track.genre || 'Desconhecido'}\n` +
          `🔗 *Link:* ${result.track.permalink_url}\n\n` +
          `🎧 *Baixando e processando...*`
````



### Retorno de searchDownload — [start/dados/src/funcs/downloads/soundcloud.js:160](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/soundcloud.js:160>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 166:
````javascript
return {
        ok: false,
        msg: 'Nenhuma música encontrada com esse nome'
      };
````

Linha 178:
````javascript
return downloadResult;
````

Linha 181:
````javascript
return {
      ok: true,
      buffer: downloadResult.buffer,
      query,
      track: {
        id: track.id,
        title: track.title,
        artist: track.artist,
        artwork: track.artwork,
        duration: track.duration,
        permalink_url: track.permalink_url,
        playback_count: track.playback_count,
        likes_count: track.likes_count,
        genre: track.genre,
        created_at: track.created_at
      },
      title: downloadResult.title,
      artist: downloadResult.artist,
      thumbnail: downloadResult.thumbnail,
      filename: downloadResult.filename
    };
````

Linha 204:
````javascript
return {
      ok: false,
      msg: error.message || 'Erro ao buscar no SoundCloud'
    };
````

Montagem dos retornos:

Linha 163:
````javascript
searchResult = await search(query, 1)
````

Linha 172:
````javascript
track = searchResult.results[0]
````

Linha 175:
````javascript
downloadResult = await download(track.permalink_url)
````

### Retorno de formatDuration — [index.js:20858](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:20858>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 20861:
````javascript
return `${mins}:${secs.toString().padStart(2, '0')}`;
````

Montagem dos retornos:

Linha 20859:
````javascript
mins = Math.floor(seconds / 60)
````

Linha 20860:
````javascript
secs = seconds % 60
````

### Retorno de formatNumber — [index.js:20864](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:20864>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 20865:
````javascript
return `${(num / 1000000).toFixed(1)}M`;
````

Linha 20866:
````javascript
return `${(num / 1000).toFixed(1)}K`;
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
image: { url: result.thumbnail } (linha 20883)

audio: result.buffer (linha 20892)

document: result.buffer (linha 20900)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
20833: se (!q)
20851: se (!result.ok)
20852: se (result.msg.includes('API key inválida'))
20865: se (num >= 1000000)
20866: se (num >= 1000)
20897: se (String(audioError).includes("ENOSPC") || String(audioError).includes("size"))
20912: se (error.message?.includes('API key inválida'))
````
Valores/expressões de tempo, custo e recompensa:

````javascript
20858: formatDuration = (seconds) => {
          const mins = Math.floor(seconds / 60);
          const secs = seconds % 60;
          return `${mins}:${secs.toString().padStart(2, '0')}`;
        }
````

**Local:** [index.js:20830](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:20830>) até linha 20923.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'play3':
case 'playsoundcloud':
  try {
    if (!q) {
      return reply(`╭━━━⊱ 🎵 *SOUNDCLOUD PLAY* 🎵 ⊱━━━╮
│
│ 📝 Digite o nome da música ou artista
│
│  *Exemplos:*
│  ${prefix + command} Te vi de canto
│  ${prefix + command} Rô Rosa
│
╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`);
    }



    await reply('🔎 Buscando no SoundCloud... Aguarde!');

    soundcloud.searchDownload(q)
      .then(async (result) => {
        if (!result.ok) {
          if (result.msg.includes('API key inválida')) {
            return reply('🤖 *Sistema de SoundCloud temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!');
          }
          return reply(`❌ Erro: ${result.msg}`);
        }

        const formatDuration = (seconds) => {
          const mins = Math.floor(seconds / 60);
          const secs = seconds % 60;
          return `${mins}:${secs.toString().padStart(2, '0')}`;
        };

        const formatNumber = (num) => {
          if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
          if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
          return num.toString();
        };

        const caption = `🎵 *Música Encontrada!* 🎵\n\n` +
          `🔍 *Busca:* ${result.query}\n\n` +
          `📌 *Título:* ${result.track.title}\n` +
          `👤 *Artista:* ${result.artist}\n` +
          `⏱️ *Duração:* ${formatDuration(result.track.duration)}\n` +
          `▶️ *Reproduções:* ${formatNumber(result.track.playback_count)}\n` +
          `❤️ *Curtidas:* ${formatNumber(result.track.likes_count)}\n` +
          `🎼 *Gênero:* ${result.track.genre || 'Desconhecido'}\n` +
          `🔗 *Link:* ${result.track.permalink_url}\n\n` +
          `🎧 *Baixando e processando...*`;

        try {
          await nazu.sendMessage(from, {
            image: { url: result.thumbnail },
            caption
          }, { quoted: info });
        } catch (imgErr) {
          console.error('Erro ao enviar thumbnail do SoundCloud:', imgErr);
        }

        try {
          await nazu.sendMessage(from, {
            audio: result.buffer,
            mimetype: 'audio/mpeg',
            fileName: result.filename
          }, { quoted: info });
        } catch (audioError) {
          if (String(audioError).includes("ENOSPC") || String(audioError).includes("size")) {
            await reply('📦 Arquivo muito grande, enviando como documento...');
            await nazu.sendMessage(from, {
              document: result.buffer,
              fileName: result.filename,
              mimetype: 'audio/mpeg'
            }, { quoted: info });
          } else {
            console.error('Erro ao enviar áudio do SoundCloud:', audioError);
            reply('❌ Ocorreu um erro ao enviar o áudio.');
          }
        }
      })
      .catch((error) => {
        console.error('Erro na busca/download do SoundCloud:', error);
        if (error.message?.includes('API key inválida')) {
          reply('🤖 *Sistema de SoundCloud temporariamente indisponível*');
        } else {
          reply(`❌ Erro ao buscar no SoundCloud: ${error.message}`);
        }
      });

  } catch (error) {
    console.error('Erro no comando play3:', error);
    reply("❌ Ocorreu um erro ao processar sua solicitação.");
  }
  break;
````

### Funções vinculadas

- [searchDownload — start/dados/src/funcs/downloads/soundcloud.js:160](../funcoes/F00191.md)
- [formatDuration — index.js:20858](../funcoes/F00116.md)
- [formatNumber — index.js:20864](../funcoes/F00117.md)
- [search — start/dados/src/funcs/downloads/soundcloud.js:104](../funcoes/F00190.md)
- [download — start/dados/src/funcs/downloads/soundcloud.js:38](../funcoes/F00189.md)
- [getCached — start/dados/src/funcs/downloads/soundcloud.js:15](../funcoes/F00187.md)
- [setCache — start/dados/src/funcs/downloads/soundcloud.js:25](../funcoes/F00188.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`soundcloud.searchDownload(q)
      .then(async (result) => {
        if (!result.ok) {
          if (result.msg.includes('API key inválida')) {
            return reply('🤖 *Sistema de SoundCloud temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!');
          }
          return reply(`❌ Erro: ${result.msg}`);
        }

        const formatDuration = (seconds) => {
          const mins = Math.floor(seconds / 60);
          const secs = seconds % 60;
          return `${mins}:${secs.toString().padStart(2, '0')}`;
        };

        const formatNumber = (num) => {
          if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
          if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
          return num.toString();
        };

        const caption = `🎵 *Música Encontrada!* 🎵\n\n` +
          `🔍 *Busca:* ${result.query}\n\n` +
          `📌 *Título:* ${result.track.title}\n` +
          `👤 *Artista:* ${result.artist}\n` +
          `⏱️ *Duração:* ${formatDuration(result.track.duration)}\n` +
          `▶️ *Reproduções:* ${formatNumber(result.track.playback_count)}\n` +
          `❤️ *Curtidas:* ${formatNumber(result.track.likes_count)}\n` +
          `🎼 *Gênero:* ${result.track.genre || 'Desconhecido'}\n` +
          `🔗 *Link:* ${result.track.permalink_url}\n\n` +
          `🎧 *Baixando e processando...*`;

        try {
          await nazu.sendMessage(from, {
            image: { url: result.thumbnail },
            caption
          }, { quoted: info });
        } catch (imgErr) {
          console.error('Erro ao enviar thumbnail do SoundCloud:', imgErr);
        }

        try {
          await nazu.sendMessage(from, {
            audio: result.buffer,
            mimetype: 'audio/mpeg',
            fileName: result.filename
          }, { quoted: info });
        } catch (audioError) {
          if (String(audioError).includes("ENOSPC") || String(audioError).includes("size")) {
            await reply('📦 Arquivo muito grande, enviando como documento...');
            await nazu.sendMessage(from, {
              document: result.buffer,
              fileName: result.filename,
              mimetype: 'audio/mpeg'
            }, { quoted: info });
          } else {
            console.error('Erro ao enviar áudio do SoundCloud:', audioError);
            reply('❌ Ocorreu um erro ao enviar o áudio.');
          }
        }
      })
      .catch`, `soundcloud.searchDownload(q)
      .then`, `result.msg.includes`, `Math.floor`, `secs.toString().padStart`, `secs.toString`, `(num / 1000000).toFixed`, `(num / 1000).toFixed`, `num.toString`, `console.error`, `String(audioError).includes`, `String`, `error.message?.includes`


# C0282 — !video

---
**Comando(s):** `!video` / `!playvid` / `!ytmp4`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:20929 — `reply`:

````javascript
reply(`Digite o nome do vídeo ou um link do YouTube.\n> Ex: ${prefix + command} Back to Black`)
````

Envio em index.js:20935 — `reply`:

````javascript
reply(`🚀 *Baixando Vídeo*\n━━━━━━━━━━━━━━━\n🔄 *Status:* Inicializando...\n[░░░░░░░░░░] 0%\n━━━━━━━━━━━━━━━`)
````

Envio em index.js:20948 — `sendMessage`:

````javascript
nazu.sendMessage(from, { 
                  edit: msg.key, 
                  text: `🚀 *Baixando Vídeo*\n━━━━━━━━━━━━━━━\n📦 *Tamanho:* ${sizeMb} MB\n🔄 *Status:* Baixando...\n[${bar}] ${progress.percent}%\n━━━━━━━━━━━━━━━` 
                })
````

Envio em index.js:20956 — `reply`:

````javascript
reply(dlRes.msg)
````

Envio em index.js:20959 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                    video: dlRes.buffer,
                    fileName: `${dlRes.filename}`,
                    mimetype: 'video/mp4'
                  }, {
                    quoted: info
                  })
````

Envio em index.js:20968 — `reply`:

````javascript
reply('Arquivo muito grande, enviando como documento...')
````

Envio em index.js:20969 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                      document: dlRes.buffer,
                      fileName: `${dlRes.filename}`,
                      mimetype: 'video/mp4'
                    }, {
                      quoted: info
                    })
````

Envio em index.js:20983 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao processar sua solicitação. Por favor, tente novamente mais tarde.')
````

Envio em index.js:20991 — `reply`:

````javascript
reply(videoInfo.msg)
````

Envio em index.js:20996 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                  image: { url: videoInfo.data.thumbnail },
                  caption: caption,
                  footer: `By: ${nomebot}`
                }, { quoted: info })
````

Envio em index.js:21003 — `reply`:

````javascript
reply(`🚀 *Baixando Vídeo*\n━━━━━━━━━━━━━━━\n🔄 *Status:* Inicializando...\n[░░░░░░░░░░] 0%\n━━━━━━━━━━━━━━━`)
````

Envio em index.js:21014 — `sendMessage`:

````javascript
nazu.sendMessage(from, { 
                      edit: progMsg.key, 
                      text: `🚀 *Baixando Vídeo*\n━━━━━━━━━━━━━━━\n📦 *Tamanho:* ${sizeMb} MB\n🔄 *Status:* Baixando...\n[${bar}] ${progress.percent}%\n━━━━━━━━━━━━━━━` 
                    })
````

Envio em index.js:21023 — `reply`:

````javascript
reply(dlRes.msg)
````

Envio em index.js:21026 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                    video: dlRes.buffer,
                    fileName: `${dlRes.filename}`,
                    mimetype: 'video/mp4'
                  }, { quoted: info })
````

Envio em index.js:21033 — `reply`:

````javascript
reply('Arquivo muito grande, enviando como documento...')
````

Envio em index.js:21034 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                      document: dlRes.buffer,
                      fileName: `${dlRes.filename}`,
                      mimetype: 'video/mp4'
                    }, { quoted: info })
````

Envio em index.js:21046 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao processar sua solicitação. Por favor, tente novamente mais tarde.")
````

Envio em index.js:21056 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao processar sua solicitação. Por favor, tente novamente mais tarde.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 20935:
````javascript
msg = await reply(`🚀 *Baixando Vídeo*\n━━━━━━━━━━━━━━━\n🔄 *Status:* Inicializando...\n[░░░░░░░░░░] 0%\n━━━━━━━━━━━━━━━`)
````

Linha 20943:
````javascript
barLength = 10
````

Linha 20944:
````javascript
progressChars = Math.round(barLength * (progress.percent / 100))
````

Linha 20945:
````javascript
bar = '▓'.repeat(progressChars) + '░'.repeat(barLength - progressChars)
````

Linha 20946:
````javascript
sizeMb = (progress.total / (1024 * 1024)).toFixed(2)
````

Linha 20994:
````javascript
caption = `\n🎬 *Vídeo Encontrado* 🎬\n\n📌 *Título:* ${videoInfo.data.title}\n👤 *Artista/Canal:* ${videoInfo.data.author.name}\n⏱ *Duração:* ${videoInfo.data.timestamp} (${videoInfo.data.seconds} segundos)\n👀 *Visualizações:* ${videoInfo.data.views.toLocaleString()}\n📅 *Publicado:* ${videoInfo.data.ago}\n📜 *Descrição:* ${videoInfo.data.description.slice(0, 100)}${videoInfo.data.description.length > 100 ? '...' : ''}\n🔗 *Link:* ${videoInfo.data.url}\n\n📹 *Enviando seu vídeo, aguarde!*`
````

Linha 21003:
````javascript
progMsg = await reply(`🚀 *Baixando Vídeo*\n━━━━━━━━━━━━━━━\n🔄 *Status:* Inicializando...\n[░░░░░░░░░░] 0%\n━━━━━━━━━━━━━━━`)
````

Linha 21009:
````javascript
barLength = 10
````

Linha 21010:
````javascript
progressChars = Math.round(barLength * (progress.percent / 100))
````

Linha 21011:
````javascript
bar = '▓'.repeat(progressChars) + '░'.repeat(barLength - progressChars)
````

Linha 21012:
````javascript
sizeMb = (progress.total / (1024 * 1024)).toFixed(2)
````



### Retorno de mp4 — [start/dados/src/funcs/downloads/youtube.js:641](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/youtube.js:641>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 645:
````javascript
return { ok: false, msg: 'URL inválida do YouTube' };
````

Linha 663:
````javascript
return {
        ok: false,
        msg: result.error || 'Erro ao processar vídeo'
      };
````

Linha 680:
````javascript
return { ok: true, ...downloadResult };
````

Linha 683:
````javascript
return { ok: false, msg: 'Erro ao baixar vídeo: ' + error.message };
````

Montagem dos retornos:

Linha 643:
````javascript
id = getYouTubeVideoId(url)
````

Linha 648:
````javascript
quality = '360p'
````

Linha 649:
````javascript
onProgress = null
````

Linha 652:
````javascript
onProgress = arg2
````

Linha 654:
````javascript
quality = arg2 || '360p'
````

Linha 655:
````javascript
onProgress = arg3
````

Linha 658:
````javascript
videoUrl = `https://youtube.com/watch?v=${id}`
````

Linha 660:
````javascript
result = await DownloadSaveTubeVideo(videoUrl, quality, onProgress)
````

Linha 669:
````javascript
downloadResult = {
      criador: 'Kim',
      buffer: result.buffer,
      title: result.title,
      thumbnail: result.thumbnail,
      quality: result.quality || quality,
      filename: result.filename || `${result.title || 'video'} (${quality}).mp4`,
      source: result.source,
      tempo: result.tempo || 0
    }
````

### Retorno de search — [start/dados/src/funcs/downloads/youtube.js:490](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/youtube.js:490>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 493:
````javascript
return { ok: false, msg: 'Termo de pesquisa inválido' };
````

Linha 500:
````javascript
return { ok: false, msg: 'Nenhum vídeo encontrado' };
````

Linha 527:
````javascript
return { ok: true, ...result };
````

Linha 530:
````javascript
return { ok: false, msg: 'Erro ao buscar vídeo: ' + error.message };
````

Montagem dos retornos:

Linha 496:
````javascript
results = await yts(query)
````

Linha 497:
````javascript
video = results?.videos?.[0]
````

Linha 503:
````javascript
seconds = Number.isFinite(video.seconds) ? video.seconds : 0
````

Linha 504:
````javascript
timestamp = video.timestamp || formatDuration(seconds)
````

Linha 506:
````javascript
result = {
      criador: 'Kim',
      data: {
        videoId: video.videoId || video.id || '',
        url: video.url,
        title: video.title,
        description: video.description || '',
        image: video.image || video.thumbnail || '',
        thumbnail: video.thumbnail || video.image || '',
        seconds,
        timestamp,
        duration: { seconds, timestamp },
        ago: video.ago || video.uploadedAt || '',
        views: video.views || 0,
        author: {
          name: video.author?.name || 'Unknown',
          url: video.author?.url || ''
        }
      }
    }
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
video: dlRes.buffer (linha 20960)

document: dlRes.buffer (linha 20970)

image: { url: videoInfo.data.thumbnail } (linha 20997)

video: dlRes.buffer (linha 21027)

document: dlRes.buffer (linha 21035)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
20929: se (!q)
20933: se (q.includes('youtube.com') || q.includes('youtu.be'))
20941: se (now - lastUpdate > 2000 || progress.percent === 100)
20956: se (!dlRes.ok)
20967: se (String(videoError).includes("ENOSPC") || String(videoError).includes("size"))
20991: se (!videoInfo.ok)
21007: se (now - lastUpdate > 2000 || progress.percent === 100)
21023: se (!dlRes.ok)
21032: se (String(videoError).includes("ENOSPC") || String(videoError).includes("size"))
````

**Local:** [index.js:20925](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:20925>) até linha 21058.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'video':
      case 'playvid':
      case 'ytmp4':
        try {
          if (!q) return reply(`Digite o nome do vídeo ou um link do YouTube.\n> Ex: ${prefix + command} Back to Black`);

          let videoUrl;
          
          if (q.includes('youtube.com') || q.includes('youtu.be')) {
            videoUrl = q;
            const msg = await reply(`🚀 *Baixando Vídeo*\n━━━━━━━━━━━━━━━\n🔄 *Status:* Inicializando...\n[░░░░░░░░░░] 0%\n━━━━━━━━━━━━━━━`);
            
            let lastUpdate = 0;

            youtube.mp4(videoUrl, 720, (progress) => {
              const now = Date.now();
              if (now - lastUpdate > 2000 || progress.percent === 100) {
                lastUpdate = now;
                const barLength = 10;
                const progressChars = Math.round(barLength * (progress.percent / 100));
                const bar = '▓'.repeat(progressChars) + '░'.repeat(barLength - progressChars);
                const sizeMb = (progress.total / (1024 * 1024)).toFixed(2);
                
                nazu.sendMessage(from, { 
                  edit: msg.key, 
                  text: `🚀 *Baixando Vídeo*\n━━━━━━━━━━━━━━━\n📦 *Tamanho:* ${sizeMb} MB\n🔄 *Status:* Baixando...\n[${bar}] ${progress.percent}%\n━━━━━━━━━━━━━━━` 
                }).catch(() => {});
              }
            })

              .then(async (dlRes) => {
                if (!dlRes.ok) return reply(dlRes.msg);

                try {
                  await nazu.sendMessage(from, {
                    video: dlRes.buffer,
                    fileName: `${dlRes.filename}`,
                    mimetype: 'video/mp4'
                  }, {
                    quoted: info
                  });
                } catch (videoError) {
                  if (String(videoError).includes("ENOSPC") || String(videoError).includes("size")) {
                    await reply('Arquivo muito grande, enviando como documento...');
                    await nazu.sendMessage(from, {
                      document: dlRes.buffer,
                      fileName: `${dlRes.filename}`,
                      mimetype: 'video/mp4'
                    }, {
                      quoted: info
                    });
                  } else {
                    throw videoError;
                  }
                }
              })
              .catch((e) => {
                console.error('Erro ao baixar/enviar vídeo direto (promise):', e);
                reply('❌ Ocorreu um erro ao processar sua solicitação. Por favor, tente novamente mais tarde.');
              });
            return;
          } else {
            // Use Promise .then for search
            youtube.search(q)
              .then(async (videoInfo) => {

                if (!videoInfo.ok) return reply(videoInfo.msg);
                videoUrl = videoInfo.data.url;

                const caption = `\n🎬 *Vídeo Encontrado* 🎬\n\n📌 *Título:* ${videoInfo.data.title}\n👤 *Artista/Canal:* ${videoInfo.data.author.name}\n⏱ *Duração:* ${videoInfo.data.timestamp} (${videoInfo.data.seconds} segundos)\n👀 *Visualizações:* ${videoInfo.data.views.toLocaleString()}\n📅 *Publicado:* ${videoInfo.data.ago}\n📜 *Descrição:* ${videoInfo.data.description.slice(0, 100)}${videoInfo.data.description.length > 100 ? '...' : ''}\n🔗 *Link:* ${videoInfo.data.url}\n\n📹 *Enviando seu vídeo, aguarde!*`;

                nazu.sendMessage(from, {
                  image: { url: videoInfo.data.thumbnail },
                  caption: caption,
                  footer: `By: ${nomebot}`
                }, { quoted: info }).catch((sendErr) => console.error('Erro ao enviar mensagem de resultado (playvid):', sendErr));

                let lastUpdate = 0;
                const progMsg = await reply(`🚀 *Baixando Vídeo*\n━━━━━━━━━━━━━━━\n🔄 *Status:* Inicializando...\n[░░░░░░░░░░] 0%\n━━━━━━━━━━━━━━━`);

                return youtube.mp4(videoUrl, 720, (progress) => {
                  const now = Date.now();
                  if (now - lastUpdate > 2000 || progress.percent === 100) {
                    lastUpdate = now;
                    const barLength = 10;
                    const progressChars = Math.round(barLength * (progress.percent / 100));
                    const bar = '▓'.repeat(progressChars) + '░'.repeat(barLength - progressChars);
                    const sizeMb = (progress.total / (1024 * 1024)).toFixed(2);
                    
                    nazu.sendMessage(from, { 
                      edit: progMsg.key, 
                      text: `🚀 *Baixando Vídeo*\n━━━━━━━━━━━━━━━\n📦 *Tamanho:* ${sizeMb} MB\n🔄 *Status:* Baixando...\n[${bar}] ${progress.percent}%\n━━━━━━━━━━━━━━━` 
                    }).catch(() => {});
                  }
                });
              })
              .then(async (dlRes) => {

                if (!dlRes.ok) return reply(dlRes.msg);

                try {
                  await nazu.sendMessage(from, {
                    video: dlRes.buffer,
                    fileName: `${dlRes.filename}`,
                    mimetype: 'video/mp4'
                  }, { quoted: info });
                } catch (videoError) {
                  if (String(videoError).includes("ENOSPC") || String(videoError).includes("size")) {
                    await reply('Arquivo muito grande, enviando como documento...');
                    await nazu.sendMessage(from, {
                      document: dlRes.buffer,
                      fileName: `${dlRes.filename}`,
                      mimetype: 'video/mp4'
                    }, { quoted: info });
                  } else {
                    throw videoError;
                  }
                }
              })
              .catch((e) => {
                console.error('Erro no download/playvid:', e);
                reply("❌ Ocorreu um erro ao processar sua solicitação. Por favor, tente novamente mais tarde.");
              });

            return;
          }
          
          // O fluxo de busca/baixar já foi tratado via promessas acima.
        } catch (e) {
          console.error('Erro no comando playvid/ytmp4:', e);
          
          reply("❌ Ocorreu um erro ao processar sua solicitação. Por favor, tente novamente mais tarde.");
        }
        break;
````

### Funções vinculadas

- [mp4 — start/dados/src/funcs/downloads/youtube.js:641](../funcoes/F00227.md)
- [search — start/dados/src/funcs/downloads/youtube.js:490](../funcoes/F00224.md)
- [getYouTubeVideoId — start/dados/src/funcs/downloads/youtube.js:268](../funcoes/F00217.md)
- [DownloadSaveTubeVideo — start/dados/src/funcs/downloads/youtube.js:428](../funcoes/F00223.md)
- [formatDuration — start/dados/src/funcs/downloads/youtube.js:279](../funcoes/F00218.md)
- [downloadFile — start/dados/src/funcs/downloads/youtube.js:328](../funcoes/F00220.md)
- [parseDuration — start/dados/src/funcs/downloads/youtube.js:297](../funcoes/F00219.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.includes`, `youtube.mp4(videoUrl, 720, (progress) => {
              const now = Date.now();
              if (now - lastUpdate > 2000 || progress.percent === 100) {
                lastUpdate = now;
                const barLength = 10;
                const progressChars = Math.round(barLength * (progress.percent / 100));
                const bar = '▓'.repeat(progressChars) + '░'.repeat(barLength - progressChars);
                const sizeMb = (progress.total / (1024 * 1024)).toFixed(2);
                
                nazu.sendMessage(from, { 
                  edit: msg.key, 
                  text: `🚀 *Baixando Vídeo*\n━━━━━━━━━━━━━━━\n📦 *Tamanho:* ${sizeMb} MB\n🔄 *Status:* Baixando...\n[${bar}] ${progress.percent}%\n━━━━━━━━━━━━━━━` 
                }).catch(() => {});
              }
            })

              .then(async (dlRes) => {
                if (!dlRes.ok) return reply(dlRes.msg);

                try {
                  await nazu.sendMessage(from, {
                    video: dlRes.buffer,
                    fileName: `${dlRes.filename}`,
                    mimetype: 'video/mp4'
                  }, {
                    quoted: info
                  });
                } catch (videoError) {
                  if (String(videoError).includes("ENOSPC") || String(videoError).includes("size")) {
                    await reply('Arquivo muito grande, enviando como documento...');
                    await nazu.sendMessage(from, {
                      document: dlRes.buffer,
                      fileName: `${dlRes.filename}`,
                      mimetype: 'video/mp4'
                    }, {
                      quoted: info
                    });
                  } else {
                    throw videoError;
                  }
                }
              })
              .catch`, `youtube.mp4(videoUrl, 720, (progress) => {
              const now = Date.now();
              if (now - lastUpdate > 2000 || progress.percent === 100) {
                lastUpdate = now;
                const barLength = 10;
                const progressChars = Math.round(barLength * (progress.percent / 100));
                const bar = '▓'.repeat(progressChars) + '░'.repeat(barLength - progressChars);
                const sizeMb = (progress.total / (1024 * 1024)).toFixed(2);
                
                nazu.sendMessage(from, { 
                  edit: msg.key, 
                  text: `🚀 *Baixando Vídeo*\n━━━━━━━━━━━━━━━\n📦 *Tamanho:* ${sizeMb} MB\n🔄 *Status:* Baixando...\n[${bar}] ${progress.percent}%\n━━━━━━━━━━━━━━━` 
                }).catch(() => {});
              }
            })

              .then`, `Date.now`, `Math.round`, `'▓'.repeat`, `'░'.repeat`, `(progress.total / (1024 * 1024)).toFixed`, `nazu.sendMessage(from, { 
                  edit: msg.key, 
                  text: `🚀 *Baixando Vídeo*\n━━━━━━━━━━━━━━━\n📦 *Tamanho:* ${sizeMb} MB\n🔄 *Status:* Baixando...\n[${bar}] ${progress.percent}%\n━━━━━━━━━━━━━━━` 
                }).catch`, `String(videoError).includes`, `String`, `console.error`, `youtube.search(q)
              .then(async (videoInfo) => {

                if (!videoInfo.ok) return reply(videoInfo.msg);
                videoUrl = videoInfo.data.url;

                const caption = `\n🎬 *Vídeo Encontrado* 🎬\n\n📌 *Título:* ${videoInfo.data.title}\n👤 *Artista/Canal:* ${videoInfo.data.author.name}\n⏱ *Duração:* ${videoInfo.data.timestamp} (${videoInfo.data.seconds} segundos)\n👀 *Visualizações:* ${videoInfo.data.views.toLocaleString()}\n📅 *Publicado:* ${videoInfo.data.ago}\n📜 *Descrição:* ${videoInfo.data.description.slice(0, 100)}${videoInfo.data.description.length > 100 ? '...' : ''}\n🔗 *Link:* ${videoInfo.data.url}\n\n📹 *Enviando seu vídeo, aguarde!*`;

                nazu.sendMessage(from, {
                  image: { url: videoInfo.data.thumbnail },
                  caption: caption,
                  footer: `By: ${nomebot}`
                }, { quoted: info }).catch((sendErr) => console.error('Erro ao enviar mensagem de resultado (playvid):', sendErr));

                let lastUpdate = 0;
                const progMsg = await reply(`🚀 *Baixando Vídeo*\n━━━━━━━━━━━━━━━\n🔄 *Status:* Inicializando...\n[░░░░░░░░░░] 0%\n━━━━━━━━━━━━━━━`);

                return youtube.mp4(videoUrl, 720, (progress) => {
                  const now = Date.now();
                  if (now - lastUpdate > 2000 || progress.percent === 100) {
                    lastUpdate = now;
                    const barLength = 10;
                    const progressChars = Math.round(barLength * (progress.percent / 100));
                    const bar = '▓'.repeat(progressChars) + '░'.repeat(barLength - progressChars);
                    const sizeMb = (progress.total / (1024 * 1024)).toFixed(2);
                    
                    nazu.sendMessage(from, { 
                      edit: progMsg.key, 
                      text: `🚀 *Baixando Vídeo*\n━━━━━━━━━━━━━━━\n📦 *Tamanho:* ${sizeMb} MB\n🔄 *Status:* Baixando...\n[${bar}] ${progress.percent}%\n━━━━━━━━━━━━━━━` 
                    }).catch(() => {});
                  }
                });
              })
              .then(async (dlRes) => {

                if (!dlRes.ok) return reply(dlRes.msg);

                try {
                  await nazu.sendMessage(from, {
                    video: dlRes.buffer,
                    fileName: `${dlRes.filename}`,
                    mimetype: 'video/mp4'
                  }, { quoted: info });
                } catch (videoError) {
                  if (String(videoError).includes("ENOSPC") || String(videoError).includes("size")) {
                    await reply('Arquivo muito grande, enviando como documento...');
                    await nazu.sendMessage(from, {
                      document: dlRes.buffer,
                      fileName: `${dlRes.filename}`,
                      mimetype: 'video/mp4'
                    }, { quoted: info });
                  } else {
                    throw videoError;
                  }
                }
              })
              .catch`, `youtube.search(q)
              .then(async (videoInfo) => {

                if (!videoInfo.ok) return reply(videoInfo.msg);
                videoUrl = videoInfo.data.url;

                const caption = `\n🎬 *Vídeo Encontrado* 🎬\n\n📌 *Título:* ${videoInfo.data.title}\n👤 *Artista/Canal:* ${videoInfo.data.author.name}\n⏱ *Duração:* ${videoInfo.data.timestamp} (${videoInfo.data.seconds} segundos)\n👀 *Visualizações:* ${videoInfo.data.views.toLocaleString()}\n📅 *Publicado:* ${videoInfo.data.ago}\n📜 *Descrição:* ${videoInfo.data.description.slice(0, 100)}${videoInfo.data.description.length > 100 ? '...' : ''}\n🔗 *Link:* ${videoInfo.data.url}\n\n📹 *Enviando seu vídeo, aguarde!*`;

                nazu.sendMessage(from, {
                  image: { url: videoInfo.data.thumbnail },
                  caption: caption,
                  footer: `By: ${nomebot}`
                }, { quoted: info }).catch((sendErr) => console.error('Erro ao enviar mensagem de resultado (playvid):', sendErr));

                let lastUpdate = 0;
                const progMsg = await reply(`🚀 *Baixando Vídeo*\n━━━━━━━━━━━━━━━\n🔄 *Status:* Inicializando...\n[░░░░░░░░░░] 0%\n━━━━━━━━━━━━━━━`);

                return youtube.mp4(videoUrl, 720, (progress) => {
                  const now = Date.now();
                  if (now - lastUpdate > 2000 || progress.percent === 100) {
                    lastUpdate = now;
                    const barLength = 10;
                    const progressChars = Math.round(barLength * (progress.percent / 100));
                    const bar = '▓'.repeat(progressChars) + '░'.repeat(barLength - progressChars);
                    const sizeMb = (progress.total / (1024 * 1024)).toFixed(2);
                    
                    nazu.sendMessage(from, { 
                      edit: progMsg.key, 
                      text: `🚀 *Baixando Vídeo*\n━━━━━━━━━━━━━━━\n📦 *Tamanho:* ${sizeMb} MB\n🔄 *Status:* Baixando...\n[${bar}] ${progress.percent}%\n━━━━━━━━━━━━━━━` 
                    }).catch(() => {});
                  }
                });
              })
              .then`, `youtube.search(q)
              .then`, `videoInfo.data.views.toLocaleString`, `videoInfo.data.description.slice`, `nazu.sendMessage(from, {
                  image: { url: videoInfo.data.thumbnail },
                  caption: caption,
                  footer: `By: ${nomebot}`
                }, { quoted: info }).catch`, `nazu.sendMessage(from, { 
                      edit: progMsg.key, 
                      text: `🚀 *Baixando Vídeo*\n━━━━━━━━━━━━━━━\n📦 *Tamanho:* ${sizeMb} MB\n🔄 *Status:* Baixando...\n[${bar}] ${progress.percent}%\n━━━━━━━━━━━━━━━` 
                    }).catch`


# C0283 — !letra

---
**Comando(s):** `!letra` / `!lyrics`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:21062 — `reply`:

````javascript
reply('cade o nome da musica?')
````

Envio em index.js:21063 — `reply`:

````javascript
reply('Aguarde um momentinho... ☀️')
````

Envio em index.js:21064 — `reply`:

````javascript
reply(await Lyrics(q))
````

Envio em index.js:21067 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````



### Retorno de getLyrics — [start/dados/src/funcs/downloads/lyrics.js:9](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/lyrics.js:9>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 82:
````javascript
return formattedOutput;
````

Montagem dos retornos:

Linha 12:
````javascript
response = await scrapingClient.get(`https://solr.sscdn.co/letras/m1/?q=${encodeURIComponent(topic)}&wt=json&callback=LetrasSug`)
````

Linha 19:
````javascript
jsonData = response.data.replace('LetrasSug(', '').replace(')\n', '')
````

Linha 20:
````javascript
parsedData = JSON.parse(jsonData)
````

Linha 26:
````javascript
lyric = parsedData.response.docs[0]
````

Linha 32:
````javascript
lyricUrl = `https://www.letras.mus.br/${lyric.dns}/${lyric.url}`
````

Linha 43:
````javascript
title = document.querySelector('h1')?.textContent || 'Título não disponível'
````

Linha 44:
````javascript
artist = document.querySelector('h2.textStyle-secondary')?.textContent || 'Artista não disponível'
````

Linha 47:
````javascript
lyricElements = document.querySelectorAll('.lyric-original > p')
````

Linha 54:
````javascript
lyricsText = Array.from(lyricElements).map(p => {
      const spans = p.querySelectorAll('span.verse');
      
      if (spans.length) {
        // Handle romanization (e.g., for songs with alternate scripts)
        return Array.from(spans)
          .map(span => span.querySelector('span.romanization')?.textContent || '')
          .filter(line => line)
          .join('\n');
      }
      
      // Split lines within a stanza and filter out empty lines
      return p.innerHTML.split('<br>')
        .map(line => line.trim())
        .filter(line => line)
        .join('\n');
    }).filter(stanza => stanza)
````

Linha 55:
````javascript
spans = p.querySelectorAll('span.verse')
````

Linha 73:
````javascript
formattedOutput = `
🎵 *${title.replaceAll('\n', '').replaceAll('  ', '')}* 🎵
Artista: ${artist.replaceAll('\n', '').replaceAll('  ', '')}
URL: ${lyricUrl}

📜 *Letra*:
${lyricsText.join('\n\n')}
    `.trim()
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
21062: se (!q)
````

**Local:** [index.js:21059](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:21059>) até linha 21069.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'letra':
      case 'lyrics':
        try {
          if (!q) return reply('cade o nome da musica?');
          await reply('Aguarde um momentinho... ☀️');
          await reply(await Lyrics(q));
        } catch (e) {
          console.error(e);
          reply("ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [getLyrics — start/dados/src/funcs/downloads/lyrics.js:9](../funcoes/F00161.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0284 — !tiktok

---
**Comando(s):** `!tiktok` / `!tiktokaudio` / `!tiktokvideo` / `!tiktoks` / `!tiktoksearch` / `!ttk` / `!tkk`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:21079 — `reply`:

````javascript
reply(`Digite um nome ou o link de um vídeo.\n> Ex: ${prefix}${command} Gato`)
````

Envio em index.js:21084 — `reply`:

````javascript
reply('Aguarde um momentinho... ☀️')
````

Envio em index.js:21090 — `reply`:

````javascript
reply(datinha.msg)
````

Envio em index.js:21093 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                  [datinha.type]: {
                    url: urlz
                  }
                }, {
                  quoted: info
                })
````

Envio em index.js:21102 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                audio: {
                  url: datinha.audio
                },
                mimetype: 'audio/mp4'
              }, {
                quoted: info
              })
````

Envio em index.js:21113 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao processar sua solicitação. Por favor, tente novamente mais tarde.")
````

Envio em index.js:21120 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao processar sua solicitação. Por favor, tente novamente mais tarde.")
````



### Retorno de dl — [start/dados/src/funcs/downloads/tiktok.js:77](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/tiktok.js:77>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 80:
````javascript
return {
        ok: false,
        msg: 'URL inválida'
      };
````

Linha 88:
````javascript
return { ok: true, ...cached, cached: true };
````

Linha 97:
````javascript
return {
        ok: false,
        msg: 'Não foi possível obter dados do vídeo'
      };
````

Linha 106:
````javascript
return {
      ok: true,
      ...result
    };
````

Linha 112:
````javascript
return {
      ok: false,
      msg: 'Erro ao baixar vídeo: ' + error.message
    };
````

Montagem dos retornos:

Linha 87:
````javascript
cached = getCached(`download:${url}`)
````

Linha 90:
````javascript
response = await axios.get(`${BASE_URL}/`, {
      params: { url },
      headers: TIKWM_HEADERS,
      timeout: 120000
    })
````

Linha 103:
````javascript
result = formatDownloadResponse(response.data.data)
````

### Retorno de search — [start/dados/src/funcs/downloads/tiktok.js:124](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/tiktok.js:124>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 127:
````javascript
return {
        ok: false,
        msg: 'Termo de pesquisa inválido'
      };
````

Linha 135:
````javascript
return { ok: true, ...cached, cached: true };
````

Linha 148:
````javascript
return {
        ok: false,
        msg: 'Nenhum vídeo encontrado'
      };
````

Linha 169:
````javascript
return {
      ok: true,
      ...result
    };
````

Linha 175:
````javascript
return {
      ok: false,
      msg: 'Erro ao pesquisar vídeo: ' + error.message
    };
````

Montagem dos retornos:

Linha 134:
````javascript
cached = getCached(`search:${query}`)
````

Linha 137:
````javascript
response = await axios.post(`${BASE_URL}/feed/search`, {
      keywords: query,
      count: 5,
      cursor: 0,
      HD: 1
    }, {
      headers: TIKWM_HEADERS,
      timeout: 120000
    })
````

Linha 155:
````javascript
videos = response.data.data.videos
````

Linha 156:
````javascript
randomVideo = videos[Math.floor(Math.random() * videos.length)]
````

Linha 158:
````javascript
result = {
      criador: 'Kim',
      title: randomVideo.title,
      urls: [randomVideo.play],
      type: 'video',
      mime: 'video/mp4',
      audio: randomVideo.music_info?.play
    }
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
audio: {
                  url: datinha.audio
                } (linha 21103)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
21079: se (!q)
21090: se (!datinha.ok)
21102: se (datinha.audio)
````

**Local:** [index.js:21071](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:21071>) até linha 21122.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'tiktok':
      case 'tiktokaudio':
      case 'tiktokvideo':
      case 'tiktoks':
      case 'tiktoksearch':
      case 'ttk':
      case 'tkk':
        try {
          if (!q) return reply(`Digite um nome ou o link de um vídeo.\n> Ex: ${prefix}${command} Gato`);
          
          // Verificar se tem API key
          

          reply('Aguarde um momentinho... ☀️');
          let isTikTokUrl = q.includes('tiktok');
          const tiktokPromise = isTikTokUrl ? tiktok.dl(q) : tiktok.search(q);

          tiktokPromise
            .then(async (datinha) => {
              if (!datinha.ok) return reply(datinha.msg);

              for (const urlz of datinha.urls) {
                await nazu.sendMessage(from, {
                  [datinha.type]: {
                    url: urlz
                  }
                }, {
                  quoted: info
                });
              }

              if (datinha.audio) await nazu.sendMessage(from, {
                audio: {
                  url: datinha.audio
                },
                mimetype: 'audio/mp4'
              }, {
                quoted: info
              });
            })
            .catch(async (e) => {
              console.error('Erro no comando TikTok (promise):', e);
              reply("❌ Ocorreu um erro ao processar sua solicitação. Por favor, tente novamente mais tarde.");
            });

          return;
        } catch (e) {
          console.error('Erro no comando TikTok:', e);
          
          reply("❌ Ocorreu um erro ao processar sua solicitação. Por favor, tente novamente mais tarde.");
        }
        break;
````

### Funções vinculadas

- [dl — start/dados/src/funcs/downloads/tiktok.js:77](../funcoes/F00203.md)
- [search — start/dados/src/funcs/downloads/tiktok.js:124](../funcoes/F00204.md)
- [getCached — start/dados/src/funcs/downloads/tiktok.js:14](../funcoes/F00200.md)
- [formatDownloadResponse — start/dados/src/funcs/downloads/tiktok.js:46](../funcoes/F00202.md)
- [setCache — start/dados/src/funcs/downloads/tiktok.js:24](../funcoes/F00201.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.includes`, `tiktokPromise
            .then(async (datinha) => {
              if (!datinha.ok) return reply(datinha.msg);

              for (const urlz of datinha.urls) {
                await nazu.sendMessage(from, {
                  [datinha.type]: {
                    url: urlz
                  }
                }, {
                  quoted: info
                });
              }

              if (datinha.audio) await nazu.sendMessage(from, {
                audio: {
                  url: datinha.audio
                },
                mimetype: 'audio/mp4'
              }, {
                quoted: info
              });
            })
            .catch`, `tiktokPromise
            .then`, `console.error`


# C0285 — !facebook

---
**Comando(s):** `!facebook` / `!fb` / `!fbdl` / `!facebookdl`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:21130 — `reply`:

````javascript
reply(`╭━━━⊱ 📹 *FACEBOOK DOWNLOAD HD* 📹 ⊱━━━╮
│
│ 📝 Digite o link do vídeo do Facebook
│
│  *Exemplo:*
│  ${prefix + command} https://www.facebook.com/...
│
╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:21141 — `reply`:

````javascript
reply('❌ Por favor, envie um link válido do Facebook.')
````

Envio em index.js:21144 — `reply`:

````javascript
reply('📹 Baixando vídeo do Facebook em HD... Aguarde!')
````

Envio em index.js:21149 — `reply`:

````javascript
reply(`❌ Erro: ${result.msg}`)
````

Envio em index.js:21162 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            image: { url: result.thumbnail },
            caption
          }, { quoted: info })
````

Envio em index.js:21171 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            video: result.buffer,
            mimetype: 'video/mp4',
            fileName: result.filename
          }, { quoted: info })
````

Envio em index.js:21178 — `reply`:

````javascript
reply('📦 Vídeo muito grande, enviando como documento...')
````

Envio em index.js:21179 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              document: result.buffer,
              fileName: result.filename,
              mimetype: 'video/mp4'
            }, { quoted: info })
````

Envio em index.js:21186 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao enviar o vídeo.')
````

Envio em index.js:21192 — `reply`:

````javascript
reply(`❌ Erro ao baixar do Facebook: ${error.message}`)
````

Envio em index.js:21197 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao processar sua solicitação.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 21152:
````javascript
qualityList = result.allQualities.map((q, i) => 
          `${i + 1}. ${q.resolution}`
        ).join('\n')
````

Linha 21156:
````javascript
caption = `📹 *Vídeo Baixado com Sucesso!* 📹\n\n` +
          `📊 *Qualidade:* ${result.resolution}\n` +
          (result.allQualities.length > 0 ? `\n🎬 *Qualidades disponíveis:*\n${qualityList}\n` : '') +
          `\n📥 *Enviando vídeo...*`
````



### Retorno de downloadHD — [start/dados/src/funcs/downloads/facebook.js:38](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/facebook.js:38>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 42:
````javascript
return cached;
````

Linha 50:
````javascript
return {
        ok: false,
        msg: 'Erro ao processar download do Facebook'
      };
````

Linha 89:
````javascript
return {
        ok: false,
        msg: 'Vídeo não disponível para download direto. O Facebook está bloqueando o acesso a este conteúdo.'
      };
````

Linha 115:
````javascript
return result;
````

Linha 120:
````javascript
return {
        ok: false,
        msg: 'Vídeo não encontrado ou não está disponível'
      };
````

Linha 127:
````javascript
return {
        ok: false,
        msg: 'Timeout ao baixar o vídeo. O arquivo pode ser muito grande.'
      };
````

Linha 133:
````javascript
return {
      ok: false,
      msg: error.message || 'Erro ao baixar do Facebook'
    };
````

Montagem dos retornos:

Linha 41:
````javascript
cached = getCached(`download:${url}`)
````

Linha 44:
````javascript
response = await axios.get(`${BASE_URL}/ndown`, {
      params: { url },
      timeout: 120000
    })
````

Linha 56:
````javascript
videos = response.data.data.map(video => ({
      resolution: video.resolution,
      thumbnail: video.thumbnail,
      url: video.url,
      shouldRender: video.shouldRender
    }))
````

Linha 64:
````javascript
selectedVideo = null
````

Linha 71:
````javascript
found = videos.find(v => 
        v.resolution === priority && 
        !v.url.startsWith('/') && 
        !v.shouldRender
      )
````

Linha 77:
````javascript
selectedVideo = found
````

Linha 84:
````javascript
selectedVideo = videos.find(v => !v.url.startsWith('/') && !v.shouldRender)
````

Linha 99:
````javascript
videoResponse = await mediaClient.get(selectedVideo.url, {
      timeout: 180000,
      maxContentLength: Infinity,
      maxBodyLength: Infinity
    })
````

Linha 105:
````javascript
result = {
      ok: true,
      buffer: Buffer.from(videoResponse.data),
      resolution: selectedVideo.resolution,
      thumbnail: selectedVideo.thumbnail,
      allQualities: videos,
      filename: `facebook_video_${selectedVideo.resolution}.mp4`
    }
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
image: { url: result.thumbnail } (linha 21163)

video: result.buffer (linha 21172)

document: result.buffer (linha 21180)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
21129: se (!q)
21140: se (!q.includes('facebook.com/'))
21148: se (!result.ok)
21177: se (String(videoError).includes("ENOSPC") || String(videoError).includes("size"))
````

**Local:** [index.js:21124](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:21124>) até linha 21199.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'facebook':
case 'fb':
case 'fbdl':
case 'facebookdl':
  try {
    if (!q) {
      return reply(`╭━━━⊱ 📹 *FACEBOOK DOWNLOAD HD* 📹 ⊱━━━╮
│
│ 📝 Digite o link do vídeo do Facebook
│
│  *Exemplo:*
│  ${prefix + command} https://www.facebook.com/...
│
╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`);
    }

    if (!q.includes('facebook.com/')) {
      return reply('❌ Por favor, envie um link válido do Facebook.');
    }

    await reply('📹 Baixando vídeo do Facebook em HD... Aguarde!');

    facebook.downloadHD(q)
      .then(async (result) => {
        if (!result.ok) {
          return reply(`❌ Erro: ${result.msg}`);
        }

        const qualityList = result.allQualities.map((q, i) => 
          `${i + 1}. ${q.resolution}`
        ).join('\n');

        const caption = `📹 *Vídeo Baixado com Sucesso!* 📹\n\n` +
          `📊 *Qualidade:* ${result.resolution}\n` +
          (result.allQualities.length > 0 ? `\n🎬 *Qualidades disponíveis:*\n${qualityList}\n` : '') +
          `\n📥 *Enviando vídeo...*`;

        try {
          await nazu.sendMessage(from, {
            image: { url: result.thumbnail },
            caption
          }, { quoted: info });
        } catch (imgErr) {
          console.error('Erro ao enviar thumbnail do Facebook:', imgErr);
        }

        try {
          await nazu.sendMessage(from, {
            video: result.buffer,
            mimetype: 'video/mp4',
            fileName: result.filename
          }, { quoted: info });
        } catch (videoError) {
          if (String(videoError).includes("ENOSPC") || String(videoError).includes("size")) {
            await reply('📦 Vídeo muito grande, enviando como documento...');
            await nazu.sendMessage(from, {
              document: result.buffer,
              fileName: result.filename,
              mimetype: 'video/mp4'
            }, { quoted: info });
          } else {
            console.error('Erro ao enviar vídeo do Facebook:', videoError);
            reply('❌ Ocorreu um erro ao enviar o vídeo.');
          }
        }
      })
      .catch((error) => {
        console.error('Erro no download do Facebook:', error);
        reply(`❌ Erro ao baixar do Facebook: ${error.message}`);
      });

  } catch (error) {
    console.error('Erro no comando facebook:', error);
    reply("❌ Ocorreu um erro ao processar sua solicitação.");
  }
  break;
````

### Funções vinculadas

- [downloadHD — start/dados/src/funcs/downloads/facebook.js:38](../funcoes/F00156.md)
- [getCached — start/dados/src/funcs/downloads/facebook.js:15](../funcoes/F00154.md)
- [setCache — start/dados/src/funcs/downloads/facebook.js:25](../funcoes/F00155.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.includes`, `facebook.downloadHD(q)
      .then(async (result) => {
        if (!result.ok) {
          return reply(`❌ Erro: ${result.msg}`);
        }

        const qualityList = result.allQualities.map((q, i) => 
          `${i + 1}. ${q.resolution}`
        ).join('\n');

        const caption = `📹 *Vídeo Baixado com Sucesso!* 📹\n\n` +
          `📊 *Qualidade:* ${result.resolution}\n` +
          (result.allQualities.length > 0 ? `\n🎬 *Qualidades disponíveis:*\n${qualityList}\n` : '') +
          `\n📥 *Enviando vídeo...*`;

        try {
          await nazu.sendMessage(from, {
            image: { url: result.thumbnail },
            caption
          }, { quoted: info });
        } catch (imgErr) {
          console.error('Erro ao enviar thumbnail do Facebook:', imgErr);
        }

        try {
          await nazu.sendMessage(from, {
            video: result.buffer,
            mimetype: 'video/mp4',
            fileName: result.filename
          }, { quoted: info });
        } catch (videoError) {
          if (String(videoError).includes("ENOSPC") || String(videoError).includes("size")) {
            await reply('📦 Vídeo muito grande, enviando como documento...');
            await nazu.sendMessage(from, {
              document: result.buffer,
              fileName: result.filename,
              mimetype: 'video/mp4'
            }, { quoted: info });
          } else {
            console.error('Erro ao enviar vídeo do Facebook:', videoError);
            reply('❌ Ocorreu um erro ao enviar o vídeo.');
          }
        }
      })
      .catch`, `facebook.downloadHD(q)
      .then`, `result.allQualities.map((q, i) => 
          `${i + 1}. ${q.resolution}`
        ).join`, `result.allQualities.map`, `console.error`, `String(videoError).includes`, `String`


# C0286 — !instagram

---
**Comando(s):** `!instagram` / `!igdl` / `!ig` / `!instavideo` / `!igstory`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:21207 — `reply`:

````javascript
reply(`Digite um link do Instagram.\n> Ex: ${prefix}${command} https://www.instagram.com/reel/DFaq_X7uoiT/?igsh=M3Q3N2ZyMWU1M3Bo`)
````

Envio em index.js:21212 — `reply`:

````javascript
reply('Aguarde um momentinho... ☀️')
````

Envio em index.js:21215 — `reply`:

````javascript
reply(datinha.msg)
````

Envio em index.js:21218 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                  [item.type]: item.buff
                }, {
                  quoted: info
                })
````

Envio em index.js:21227 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao processar sua solicitação. Por favor, tente novamente mais tarde.")
````

Envio em index.js:21232 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao processar sua solicitação. Por favor, tente novamente mais tarde.")
````



### Retorno de dl — [start/dados/src/funcs/downloads/igdl.js:38](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/igdl.js:38>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 41:
````javascript
return {
        ok: false,
        msg: 'URL inválida'
      };
````

Linha 49:
````javascript
return { ok: true, ...cached, cached: true };
````

Linha 56:
````javascript
return {
        ok: false,
        msg: 'Postagem não encontrada'
      };
````

Linha 91:
````javascript
return {
        ok: false,
        msg: 'Nenhuma mídia foi baixada com sucesso'
      };
````

Linha 105:
````javascript
return {
      ok: true,
      ...result
    };
````

Linha 111:
````javascript
return {
      ok: false,
      msg: 'Erro ao baixar post: ' + error.message
    };
````

Montagem dos retornos:

Linha 48:
````javascript
cached = getCached(`download:${url}`)
````

Linha 62:
````javascript
results = []
````

Linha 97:
````javascript
result = {
      criador: 'Kim',
      data: results,
      count: results.length
    }
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
21207: se (!q)
21215: se (!datinha.ok)
````

**Local:** [index.js:21201](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:21201>) até linha 21234.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'instagram':
      case 'igdl':
      case 'ig':
      case 'instavideo':
      case 'igstory':
        try {
          if (!q) return reply(`Digite um link do Instagram.\n> Ex: ${prefix}${command} https://www.instagram.com/reel/DFaq_X7uoiT/?igsh=M3Q3N2ZyMWU1M3Bo`);
          
          // Verificar se tem API key
          

          reply('Aguarde um momentinho... ☀️');
          igdl.dl(q)
            .then(async (datinha) => {
              if (!datinha.ok) return reply(datinha.msg);

              for (const item of datinha.data) {
                await nazu.sendMessage(from, {
                  [item.type]: item.buff
                }, {
                  quoted: info
                });
              }
            })
            .catch(async (e) => {
              console.error('Erro no comando Instagram (promise):', e);
              reply("❌ Ocorreu um erro ao processar sua solicitação. Por favor, tente novamente mais tarde.");
            });
          return;
        } catch (e) {
          console.error('Erro no comando Instagram:', e);
          reply("❌ Ocorreu um erro ao processar sua solicitação. Por favor, tente novamente mais tarde.");
        }
        break;
````

### Funções vinculadas

- [dl — start/dados/src/funcs/downloads/igdl.js:38](../funcoes/F00160.md)
- [getCached — start/dados/src/funcs/downloads/igdl.js:15](../funcoes/F00158.md)
- [setCache — start/dados/src/funcs/downloads/igdl.js:25](../funcoes/F00159.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`igdl.dl(q)
            .then(async (datinha) => {
              if (!datinha.ok) return reply(datinha.msg);

              for (const item of datinha.data) {
                await nazu.sendMessage(from, {
                  [item.type]: item.buff
                }, {
                  quoted: info
                });
              }
            })
            .catch`, `igdl.dl(q)
            .then`, `console.error`


# C0287 — !gdrive

---
**Comando(s):** `!gdrive` / `!googledrive` / `!drive` / `!gd`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:21240 — `reply`:

````javascript
reply(`📁 *Google Drive Download*\n\n❌ Por favor, envie o link do arquivo do Google Drive.\n\n📝 *Uso:* ${prefix}${command} <link>\n\n📌 *Formatos suportados:*\n• https://drive.google.com/file/d/ID/view\n• https://drive.google.com/open?id=ID\n• https://drive.google.com/uc?id=ID`)
````

Envio em index.js:21245 — `reply`:

````javascript
reply('❌ Link inválido! Por favor, envie um link válido do Google Drive.')
````

Envio em index.js:21248 — `reply`:

````javascript
reply('⏳ Buscando informações do arquivo...')
````

Envio em index.js:21254 — `reply`:

````javascript
reply(`❌ ${gdriveResult.msg || 'Erro ao obter informações do arquivo'}`)
````

Envio em index.js:21266 — `reply`:

````javascript
reply(`📁 *Arquivo encontrado!*\n\n📄 *Nome:* ${fileName}\n📊 *Tamanho:* ${fileSize}\n📋 *Tipo:* ${mimetype}\n\n⚠️ *Arquivo muito grande para enviar!*\nO limite do WhatsApp é 100MB.\n\n🔗 *Link direto:*\n${shortLinkGdrive.data.short_url}`)
````

Envio em index.js:21269 — `reply`:

````javascript
reply(`📁 *Baixando arquivo...*\n\n📄 *Nome:* ${fileName}\n📊 *Tamanho:* ${fileSize}\n📋 *Tipo:* ${mimetype}`)
````

Envio em index.js:21285 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              image: fileBuffer,
              caption: `📁 *${fileName}*\n📊 Tamanho: ${fileSize}`,
              mimetype: mimetype
            }, { quoted: info })
````

Envio em index.js:21291 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              video: fileBuffer,
              caption: `📁 *${fileName}*\n📊 Tamanho: ${fileSize}`,
              mimetype: mimetype
            }, { quoted: info })
````

Envio em index.js:21297 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              audio: fileBuffer,
              mimetype: mimetype,
              ptt: false
            }, { quoted: info })
````

Envio em index.js:21304 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              document: fileBuffer,
              fileName: fileName,
              mimetype: mimetype,
              caption: `📁 *Google Drive Download*\n📊 Tamanho: ${fileSize}`
            }, { quoted: info })
````

Envio em index.js:21312 — `reply`:

````javascript
reply('✅ Download concluído!')
````

Envio em index.js:21317 — `reply`:

````javascript
reply('⏰ Tempo esgotado! O arquivo pode ser muito grande ou a conexão está lenta.')
````

Envio em index.js:21320 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao baixar o arquivo. Verifique se o link está correto e tente novamente.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 21251:
````javascript
gdriveResult = await gdriveGetInfo(q)
````

Linha 21260:
````javascript
maxSize = 100 * 1024 * 1024
````

Linha 21262:
````javascript
shortLinkGdrive = await axios.post("https://spoo.me/api/v1/shorten", { 
              long_url: downloadUrl, 
              alias: `gameverse_${Math.floor(10000 + Math.random() * 90000)}` 
            })
````

Linha 21272:
````javascript
fileResponse = await axios.get(downloadUrl, {
            responseType: 'arraybuffer',
            timeout: 120000,
            maxContentLength: maxSize,
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
          })
````

Linha 21281:
````javascript
fileBuffer = Buffer.from(fileResponse.data)
````



### Retorno de getInfo — [start/dados/src/funcs/utils/gdrive.js:61](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/gdrive.js:61>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 64:
````javascript
return { ok: false, msg: 'URL inválida. Forneça uma URL válida do Google Drive.' };
````

Linha 69:
````javascript
return { ok: true, ...cached, cached: true };
````

Linha 119:
````javascript
return { ok: false, msg: 'Limite de download atingido ou arquivo muito grande. Tente novamente mais tarde.' };
````

Linha 145:
````javascript
return { ok: true, ...result };
````

Linha 148:
````javascript
return { ok: false, msg: error.message || 'Erro ao obter informações do arquivo' };
````

Montagem dos retornos:

Linha 68:
````javascript
cached = getCached(`gdrive:${url}`)
````

Linha 71:
````javascript
fileId = extractFileId(url)
````

Linha 104:
````javascript
finalDownloadUrl = downloadUrl
````

Linha 105:
````javascript
mimetype = 'application/octet-stream'
````

Linha 109:
````javascript
finalDownloadUrl = `https://drive.google.com/uc?export=download&id=${fileId}`
````

Linha 112:
````javascript
checkResponse = await axios.head(finalDownloadUrl, {
          headers: { 'user-agent': USER_AGENT },
          maxRedirects: 5,
          timeout: 30000
        })
````

Linha 117:
````javascript
mimetype = checkResponse.headers['content-type'] || mimetype
````

Linha 123:
````javascript
checkResponse = await axios.head(finalDownloadUrl, {
          headers: { 'user-agent': USER_AGENT },
          maxRedirects: 5,
          timeout: 30000
        })
````

Linha 128:
````javascript
mimetype = checkResponse.headers['content-type'] || mimetype
````

Linha 134:
````javascript
result = {
      fileId,
      fileName: fileName || 'arquivo_desconhecido',
      fileSize: formatSize(sizeBytes || 0),
      fileSizeBytes: sizeBytes || 0,
      downloadUrl: finalDownloadUrl,
      mimetype
    }
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
image: fileBuffer (linha 21286)

video: fileBuffer (linha 21292)

audio: fileBuffer (linha 21298)

ptt: false (linha 21300)

document: fileBuffer (linha 21305)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
21240: se (!q)
21244: se (!gdriveRegex.test(q))
21253: se (!gdriveResult.ok)
21261: se (fileSizeBytes > maxSize)
21284: se (mimetype.startsWith('image/'))
21290: se (mimetype.startsWith('video/'))
21296: se (mimetype.startsWith('audio/'))
21316: se (e.code === 'ECONNABORTED' || e.message?.includes('timeout'))
````

**Local:** [index.js:21235](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:21235>) até linha 21322.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'gdrive':
      case 'googledrive':
      case 'drive':
      case 'gd':
        try {
          if (!q) return reply(`📁 *Google Drive Download*\n\n❌ Por favor, envie o link do arquivo do Google Drive.\n\n📝 *Uso:* ${prefix}${command} <link>\n\n📌 *Formatos suportados:*\n• https://drive.google.com/file/d/ID/view\n• https://drive.google.com/open?id=ID\n• https://drive.google.com/uc?id=ID`);
          
          // Validar se é um link do Google Drive
          const gdriveRegex = /(?:https?:\/\/)?(?:drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?id=)|docs\.google\.com\/(?:document|spreadsheets|presentation)\/d\/)([a-zA-Z0-9_-]+)/i;
          if (!gdriveRegex.test(q)) {
            return reply('❌ Link inválido! Por favor, envie um link válido do Google Drive.');
          }
          
          await reply('⏳ Buscando informações do arquivo...');
          
          // Usar implementação local do gdrive
          const gdriveResult = await gdriveGetInfo(q);
          
          if (!gdriveResult.ok) {
            return reply(`❌ ${gdriveResult.msg || 'Erro ao obter informações do arquivo'}`);
          }
          
          const { fileName, fileSize, fileSizeBytes, downloadUrl, mimetype } = gdriveResult;
          
          // Verificar tamanho do arquivo (limite de 100MB para envio no WhatsApp)
          const maxSize = 100 * 1024 * 1024; // 100MB
          if (fileSizeBytes > maxSize) {
            const shortLinkGdrive = await axios.post("https://spoo.me/api/v1/shorten", { 
              long_url: downloadUrl, 
              alias: `gameverse_${Math.floor(10000 + Math.random() * 90000)}` 
            });
            return reply(`📁 *Arquivo encontrado!*\n\n📄 *Nome:* ${fileName}\n📊 *Tamanho:* ${fileSize}\n📋 *Tipo:* ${mimetype}\n\n⚠️ *Arquivo muito grande para enviar!*\nO limite do WhatsApp é 100MB.\n\n🔗 *Link direto:*\n${shortLinkGdrive.data.short_url}`);
          }
          
          await reply(`📁 *Baixando arquivo...*\n\n📄 *Nome:* ${fileName}\n📊 *Tamanho:* ${fileSize}\n📋 *Tipo:* ${mimetype}`);
          
          // Baixar o arquivo
          const fileResponse = await axios.get(downloadUrl, {
            responseType: 'arraybuffer',
            timeout: 120000,
            maxContentLength: maxSize,
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
          });
          
          const fileBuffer = Buffer.from(fileResponse.data);
          
          // Determinar o tipo de mídia e enviar
          if (mimetype.startsWith('image/')) {
            await nazu.sendMessage(from, {
              image: fileBuffer,
              caption: `📁 *${fileName}*\n📊 Tamanho: ${fileSize}`,
              mimetype: mimetype
            }, { quoted: info });
          } else if (mimetype.startsWith('video/')) {
            await nazu.sendMessage(from, {
              video: fileBuffer,
              caption: `📁 *${fileName}*\n📊 Tamanho: ${fileSize}`,
              mimetype: mimetype
            }, { quoted: info });
          } else if (mimetype.startsWith('audio/')) {
            await nazu.sendMessage(from, {
              audio: fileBuffer,
              mimetype: mimetype,
              ptt: false
            }, { quoted: info });
          } else {
            // Enviar como documento para outros tipos
            await nazu.sendMessage(from, {
              document: fileBuffer,
              fileName: fileName,
              mimetype: mimetype,
              caption: `📁 *Google Drive Download*\n📊 Tamanho: ${fileSize}`
            }, { quoted: info });
          }
          
          reply('✅ Download concluído!');
        } catch (e) {
          console.error('Erro no comando gdrive:', e);
          
          if (e.code === 'ECONNABORTED' || e.message?.includes('timeout')) {
            return reply('⏰ Tempo esgotado! O arquivo pode ser muito grande ou a conexão está lenta.');
          }
          
          reply('❌ Ocorreu um erro ao baixar o arquivo. Verifique se o link está correto e tente novamente.');
        }
        break;
````

### Funções vinculadas

- [getInfo — start/dados/src/funcs/utils/gdrive.js:61](../funcoes/F00892.md)
- [getCached — start/dados/src/funcs/utils/gdrive.js:13](../funcoes/F00888.md)
- [extractFileId — start/dados/src/funcs/utils/gdrive.js:38](../funcoes/F00891.md)
- [formatSize — start/dados/src/funcs/utils/gdrive.js:31](../funcoes/F00890.md)
- [setCache — start/dados/src/funcs/utils/gdrive.js:23](../funcoes/F00889.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`gdriveRegex.test`, `axios.post`, `Math.floor`, `Math.random`, `axios.get`, `Buffer.from`, `mimetype.startsWith`, `console.error`, `e.message?.includes`


# C0288 — !mediafire

---
**Comando(s):** `!mediafire` / `!mf`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:21326 — `reply`:

````javascript
reply(`📁 *MediaFire Download*\n\n❌ Por favor, envie o link do arquivo do MediaFire.\n\n📝 *Uso:* ${prefix}${command} <link>\n\n📌 *Exemplo:*\n${prefix}${command} https://www.mediafire.com/file/abc123/arquivo.zip/file`)
````

Envio em index.js:21331 — `reply`:

````javascript
reply('❌ Link inválido! Por favor, envie um link válido do MediaFire.')
````

Envio em index.js:21334 — `reply`:

````javascript
reply('⏳ Buscando informações do arquivo...')
````

Envio em index.js:21340 — `reply`:

````javascript
reply(`❌ ${mfResult.msg || 'Erro ao obter informações do arquivo'}`)
````

Envio em index.js:21363 — `reply`:

````javascript
reply(`📁 *Arquivo encontrado!*\n\n📄 *Nome:* ${fileName}\n📊 *Tamanho:* ${fileSize}\n📅 *Upload:* ${uploadDate || 'N/A'}\n📋 *Tipo:* ${extension || mimetype}\n\n⚠️ *Arquivo muito grande para enviar!*\nO limite do WhatsApp é 100MB.\n\n🔗 *Link direto:*\n${shortLinkMf.data.short_url}`)
````

Envio em index.js:21366 — `reply`:

````javascript
reply(`📁 *Baixando arquivo...*\n\n📄 *Nome:* ${fileName}\n📊 *Tamanho:* ${fileSize}\n📅 *Upload:* ${uploadDate || 'N/A'}`)
````

Envio em index.js:21383 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              image: fileBuffer,
              caption: `📁 *${fileName}*\n📊 Tamanho: ${fileSize}`,
              mimetype: mimeType
            }, { quoted: info })
````

Envio em index.js:21389 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              video: fileBuffer,
              caption: `📁 *${fileName}*\n📊 Tamanho: ${fileSize}`,
              mimetype: mimeType
            }, { quoted: info })
````

Envio em index.js:21395 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              audio: fileBuffer,
              mimetype: mimeType,
              ptt: false
            }, { quoted: info })
````

Envio em index.js:21402 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              document: fileBuffer,
              fileName: fileName,
              mimetype: mimeType,
              caption: `📁 *MediaFire Download*\n📊 Tamanho: ${fileSize}`
            }, { quoted: info })
````

Envio em index.js:21410 — `reply`:

````javascript
reply('✅ Download concluído!')
````

Envio em index.js:21415 — `reply`:

````javascript
reply('⏰ Tempo esgotado! O arquivo pode ser muito grande ou a conexão está lenta.')
````

Envio em index.js:21418 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao baixar o arquivo. Verifique se o link está correto e tente novamente.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 21337:
````javascript
mfResult = await mediafireGetInfo(q)
````

Linha 21357:
````javascript
maxSize = 100 * 1024 * 1024
````

Linha 21359:
````javascript
shortLinkMf = await axios.post("https://spoo.me/api/v1/shorten", { 
              long_url: downloadUrl, 
              alias: `gameverse_${Math.floor(10000 + Math.random() * 90000)}` 
            })
````

Linha 21369:
````javascript
fileResponse = await axios.get(downloadUrl, {
            responseType: 'arraybuffer',
            timeout: 120000,
            maxContentLength: maxSize,
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
          })
````

Linha 21378:
````javascript
fileBuffer = Buffer.from(fileResponse.data)
````

Linha 21379:
````javascript
mimeType = mimetype || 'application/octet-stream'
````



### Retorno de getInfo — [start/dados/src/funcs/utils/mediafire.js:53](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/mediafire.js:53>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 56:
````javascript
return { ok: false, msg: 'URL inválida. Forneça uma URL válida do MediaFire.' };
````

Linha 61:
````javascript
return { ok: true, ...cached, cached: true };
````

Linha 117:
````javascript
return { ok: false, msg: 'Não foi possível encontrar o link de download. O arquivo pode ter sido removido ou estar privado.' };
````

Linha 144:
````javascript
return { ok: true, ...result };
````

Linha 147:
````javascript
return { ok: false, msg: error.message || 'Erro ao obter informações do arquivo' };
````

Montagem dos retornos:

Linha 60:
````javascript
cached = getCached(`mediafire:${url}`)
````

Linha 65:
````javascript
link = null
````

Linha 69:
````javascript
response = await axios.get(url, {
        headers: {
          'User-Agent': USER_AGENT,
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.5'
        },
        timeout: 60000
      })
````

Linha 77:
````javascript
html = response.data
````

Linha 81:
````javascript
pathPart = url.replace(/https?:\/\/(www\.)?mediafire\.com\/?/, '')
````

Linha 82:
````javascript
translateUrl = `https://www-mediafire-com.translate.goog/${pathPart}?_x_tr_sl=en&_x_tr_tl=fr&_x_tr_hl=en&_x_tr_pto=wapp`
````

Linha 84:
````javascript
response = await axios.get(translateUrl, {
        headers: { 'User-Agent': USER_AGENT },
        timeout: 60000
      })
````

Linha 88:
````javascript
html = response.data
````

Linha 94:
````javascript
downloadButton = document.querySelector('#downloadButton')
````

Linha 95:
````javascript
link = downloadButton?.getAttribute('href')
````

Linha 98:
````javascript
link = downloadButton?.getAttribute('data-href') || 
             downloadButton?.getAttribute('data-url') || 
             downloadButton?.getAttribute('data-link')
````

Linha 103:
````javascript
scrambledUrl = downloadButton?.getAttribute('data-scrambled-url')
````

Linha 105:
````javascript
decoded = decodeBase64(scrambledUrl)
````

Linha 106:
````javascript
link = decoded
````

Linha 111:
````javascript
linkMatch = html.match(/href="(https:\/\/download\d+\.mediafire\.com[^"]+)"/)
````

Linha 112:
````javascript
link = linkMatch[1]
````

Linha 121:
````javascript
fileName = document.querySelector('.promoDownloadName div')?.getAttribute('title') ||
                   document.querySelector('.dl-btn-label')?.getAttribute('title') ||
                   document.querySelector('.filename')?.textContent?.trim() ||
                   'arquivo_desconhecido'
````

Linha 126:
````javascript
fileSize = document.querySelector('#downloadButton')?.textContent || ''
````

Linha 127:
````javascript
fileSize = fileSize.replace('Download', '').replace(/[()]/g, '').replace(/\n/g, '').replace(/\s+/g, ' ').trim()
````

Linha 128:
````javascript
fileSize = 'Tamanho desconhecido'
````

Linha 130:
````javascript
uploadDate = document.querySelector('.details li:nth-child(2) span')?.textContent?.trim() || 'Data desconhecida'
````

Linha 131:
````javascript
extension = fileName.split('.').pop()?.toLowerCase() || ''
````

Linha 133:
````javascript
result = {
      fileName: fileName.replace(/\s+/g, ' ').replace(/\n/g, '').trim(),
      fileSize,
      uploadDate,
      mimetype: getMimeType(extension),
      extension,
      downloadUrl: link
    }
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
image: fileBuffer (linha 21384)

video: fileBuffer (linha 21390)

audio: fileBuffer (linha 21396)

ptt: false (linha 21398)

document: fileBuffer (linha 21403)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
21326: se (!q)
21330: se (!mediafireRegex.test(q))
21339: se (!mfResult.ok)
21348: se (sizeMatch)
21351: se (unit === 'KB')
21352: se (unit === 'MB')
21353: se (unit === 'GB')
21358: se (fileSizeBytes > maxSize)
21382: se (mimeType.startsWith('image/'))
21388: se (mimeType.startsWith('video/'))
21394: se (mimeType.startsWith('audio/'))
21414: se (e.code === 'ECONNABORTED' || e.message?.includes('timeout'))
````

**Local:** [index.js:21323](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:21323>) até linha 21420.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mediafire':
      case 'mf':
        try {
          if (!q) return reply(`📁 *MediaFire Download*\n\n❌ Por favor, envie o link do arquivo do MediaFire.\n\n📝 *Uso:* ${prefix}${command} <link>\n\n📌 *Exemplo:*\n${prefix}${command} https://www.mediafire.com/file/abc123/arquivo.zip/file`);
          
          // Validar se é um link do MediaFire
          const mediafireRegex = /(?:https?:\/\/)?(?:www\.)?mediafire\.com\/(?:file|view|download)\/([a-zA-Z0-9]+)/i;
          if (!mediafireRegex.test(q)) {
            return reply('❌ Link inválido! Por favor, envie um link válido do MediaFire.');
          }
          
          await reply('⏳ Buscando informações do arquivo...');
          
          // Usar implementação local do mediafire
          const mfResult = await mediafireGetInfo(q);
          
          if (!mfResult.ok) {
            return reply(`❌ ${mfResult.msg || 'Erro ao obter informações do arquivo'}`);
          }
          
          const { fileName, fileSize, uploadDate, mimetype, extension, downloadUrl } = mfResult;
          
          // Converter tamanho para bytes para verificação
          const sizeMatch = fileSize.match(/([\d.]+)\s*(KB|MB|GB)/i);
          let fileSizeBytes = 0;
          if (sizeMatch) {
            const size = parseFloat(sizeMatch[1]);
            const unit = sizeMatch[2].toUpperCase();
            if (unit === 'KB') fileSizeBytes = size * 1024;
            else if (unit === 'MB') fileSizeBytes = size * 1024 * 1024;
            else if (unit === 'GB') fileSizeBytes = size * 1024 * 1024 * 1024;
          }
          
          // Verificar tamanho do arquivo (limite de 100MB para envio no WhatsApp)
          const maxSize = 100 * 1024 * 1024; // 100MB
          if (fileSizeBytes > maxSize) {
            const shortLinkMf = await axios.post("https://spoo.me/api/v1/shorten", { 
              long_url: downloadUrl, 
              alias: `gameverse_${Math.floor(10000 + Math.random() * 90000)}` 
            });
            return reply(`📁 *Arquivo encontrado!*\n\n📄 *Nome:* ${fileName}\n📊 *Tamanho:* ${fileSize}\n📅 *Upload:* ${uploadDate || 'N/A'}\n📋 *Tipo:* ${extension || mimetype}\n\n⚠️ *Arquivo muito grande para enviar!*\nO limite do WhatsApp é 100MB.\n\n🔗 *Link direto:*\n${shortLinkMf.data.short_url}`);
          }
          
          await reply(`📁 *Baixando arquivo...*\n\n📄 *Nome:* ${fileName}\n📊 *Tamanho:* ${fileSize}\n📅 *Upload:* ${uploadDate || 'N/A'}`);
          
          // Baixar o arquivo
          const fileResponse = await axios.get(downloadUrl, {
            responseType: 'arraybuffer',
            timeout: 120000,
            maxContentLength: maxSize,
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
          });
          
          const fileBuffer = Buffer.from(fileResponse.data);
          const mimeType = mimetype || 'application/octet-stream';
          
          // Determinar o tipo de mídia e enviar
          if (mimeType.startsWith('image/')) {
            await nazu.sendMessage(from, {
              image: fileBuffer,
              caption: `📁 *${fileName}*\n📊 Tamanho: ${fileSize}`,
              mimetype: mimeType
            }, { quoted: info });
          } else if (mimeType.startsWith('video/')) {
            await nazu.sendMessage(from, {
              video: fileBuffer,
              caption: `📁 *${fileName}*\n📊 Tamanho: ${fileSize}`,
              mimetype: mimeType
            }, { quoted: info });
          } else if (mimeType.startsWith('audio/')) {
            await nazu.sendMessage(from, {
              audio: fileBuffer,
              mimetype: mimeType,
              ptt: false
            }, { quoted: info });
          } else {
            // Enviar como documento para outros tipos
            await nazu.sendMessage(from, {
              document: fileBuffer,
              fileName: fileName,
              mimetype: mimeType,
              caption: `📁 *MediaFire Download*\n📊 Tamanho: ${fileSize}`
            }, { quoted: info });
          }
          
          reply('✅ Download concluído!');
        } catch (e) {
          console.error('Erro no comando mediafire:', e);
          
          if (e.code === 'ECONNABORTED' || e.message?.includes('timeout')) {
            return reply('⏰ Tempo esgotado! O arquivo pode ser muito grande ou a conexão está lenta.');
          }
          
          reply('❌ Ocorreu um erro ao baixar o arquivo. Verifique se o link está correto e tente novamente.');
        }
        break;
````

### Funções vinculadas

- [getInfo — start/dados/src/funcs/utils/mediafire.js:53](../funcoes/F00978.md)
- [getCached — start/dados/src/funcs/utils/mediafire.js:14](../funcoes/F00974.md)
- [decodeBase64 — start/dados/src/funcs/utils/mediafire.js:44](../funcoes/F00977.md)
- [getMimeType — start/dados/src/funcs/utils/mediafire.js:40](../funcoes/F00976.md)
- [setCache — start/dados/src/funcs/utils/mediafire.js:24](../funcoes/F00975.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`mediafireRegex.test`, `fileSize.match`, `parseFloat`, `sizeMatch[2].toUpperCase`, `axios.post`, `Math.floor`, `Math.random`, `axios.get`, `Buffer.from`, `mimeType.startsWith`, `console.error`, `e.message?.includes`


# C0289 — !twitter

---
**Comando(s):** `!twitter` / `!twitterdl` / `!twt` / `!x` / `!xdl`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:21427 — `reply`:

````javascript
reply(`🐦 *Twitter/X Download*\n\n❌ Por favor, envie o link do tweet.\n\n📝 *Uso:* ${prefix}${command} <link>\n\n📌 *Formatos suportados:*\n• https://twitter.com/user/status/ID\n• https://x.com/user/status/ID`)
````

Envio em index.js:21432 — `reply`:

````javascript
reply('❌ Link inválido! Por favor, envie um link válido do Twitter/X.')
````

Envio em index.js:21435 — `reply`:

````javascript
reply('⏳ Buscando informações do tweet...')
````

Envio em index.js:21441 — `reply`:

````javascript
reply(`❌ ${twitterResult.msg || 'Erro ao obter informações do tweet'}`)
````

Envio em index.js:21450 — `reply`:

````javascript
reply(`${caption}\n\n⚠️ Este tweet não contém mídia para download.`)
````

Envio em index.js:21460 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                  video: { url: videoUrl },
                  caption: caption,
                  mimetype: 'video/mp4'
                }, { quoted: info })
````

Envio em index.js:21467 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                  image: { url: item.url },
                  caption: caption
                }, { quoted: info })
````

Envio em index.js:21473 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                  video: { url: item.url },
                  caption: caption,
                  gifPlayback: true
                }, { quoted: info })
````

Envio em index.js:21484 — `reply`:

````javascript
reply('✅ Download concluído!')
````

Envio em index.js:21489 — `reply`:

````javascript
reply('⏰ Tempo esgotado! Tente novamente.')
````

Envio em index.js:21492 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao baixar o tweet. Verifique se o link está correto e tente novamente.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 21438:
````javascript
twitterResult = await twitterGetInfo(q)
````

Linha 21447:
````javascript
caption = `🐦 *Twitter/X Download*\n\n👤 *${author?.name || 'Usuário'}* (@${author?.username || 'unknown'})\n\n💬 ${text || ''}\n\n❤️ ${stats?.likes || 0} • 🔁 ${stats?.retweets || 0} • 💬 ${stats?.replies || 0}`
````

Linha 21458:
````javascript
videoUrl = item.bestQuality?.url || item.url
````



### Retorno de getInfo — [start/dados/src/funcs/utils/twitter.js:69](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/twitter.js:69>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 72:
````javascript
return { ok: false, msg: 'URL inválida. Forneça uma URL válida do Twitter/X.' };
````

Linha 79:
````javascript
return { ok: true, ...cached, cached: true };
````

Linha 97:
````javascript
return { ok: false, msg: 'Tweet não encontrado ou indisponível' };
````

Linha 174:
````javascript
return { ok: true, ...result };
````

Linha 177:
````javascript
return { ok: false, msg: error.message || 'Erro ao obter informações do tweet' };
````

Montagem dos retornos:

Linha 75:
````javascript
tweetId = extractTweetId(url)
````

Linha 78:
````javascript
cached = getCached(`twitter:${tweetId}`)
````

Linha 83:
````javascript
authorization = await getAuthorization()
````

Linha 85:
````javascript
response = await axios.get(API_URL(tweetId), {
      headers: {
        'Authorization': authorization,
        'User-Agent': USER_AGENT,
        'Accept': 'application/json'
      },
      timeout: 60000
    })
````

Linha 94:
````javascript
data = response.data
````

Linha 101:
````javascript
author = {
      id: data.tweet.author.id,
      name: data.tweet.author.name,
      username: data.tweet.author.screen_name,
      avatarUrl: data.tweet.author.avatar_url,
      bannerUrl: data.tweet.author.banner_url
    }
````

Linha 110:
````javascript
media = []
````

Linha 111:
````javascript
type = 'text'
````

Linha 114:
````javascript
type = 'video'
````

Linha 145:
````javascript
type = 'photo'
````

Linha 156:
````javascript
result = {
      id: data.tweet.id,
      text: data.tweet.text,
      createdAt: data.tweet.created_at,
      url: data.tweet.url || `https://twitter.com/i/status/${tweetId}`,
      stats: {
        replies: data.tweet.replies,
        retweets: data.tweet.retweets,
        likes: data.tweet.likes
      },
      author,
      type,
      media: media.length > 0 ? media : null,
      hasMedia: media.length > 0
    }
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
video: { url: videoUrl } (linha 21461)

image: { url: item.url } (linha 21468)

video: { url: item.url } (linha 21474)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
21427: se (!q)
21431: se (!twitterRegex.test(q))
21440: se (!twitterResult.ok)
21449: se (!hasMedia || !media || media.length === 0)
21456: se (item.type === 'video')
21466: se (item.type === 'photo' || item.type === 'image')
21472: se (item.type === 'gif' || item.type === 'animated_gif')
21488: se (e.code === 'ECONNABORTED' || e.message?.includes('timeout'))
````

**Local:** [index.js:21421](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:21421>) até linha 21494.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'twitter':
      case 'twitterdl':
      case 'twt':
      case 'x':
      case 'xdl':
        try {
          if (!q) return reply(`🐦 *Twitter/X Download*\n\n❌ Por favor, envie o link do tweet.\n\n📝 *Uso:* ${prefix}${command} <link>\n\n📌 *Formatos suportados:*\n• https://twitter.com/user/status/ID\n• https://x.com/user/status/ID`);
          
          // Validar se é um link do Twitter/X
          const twitterRegex = /(?:https?:\/\/)?(?:www\.)?(?:twitter\.com|x\.com)\/(?:\w+\/status|i\/status)\/(\d+)/i;
          if (!twitterRegex.test(q)) {
            return reply('❌ Link inválido! Por favor, envie um link válido do Twitter/X.');
          }
          
          await reply('⏳ Buscando informações do tweet...');
          
          // Usar implementação local do twitter
          const twitterResult = await twitterGetInfo(q);
          
          if (!twitterResult.ok) {
            return reply(`❌ ${twitterResult.msg || 'Erro ao obter informações do tweet'}`);
          }
          
          const { text, author, stats, media, hasMedia, type } = twitterResult;
          
          // Formatar caption
          const caption = `🐦 *Twitter/X Download*\n\n👤 *${author?.name || 'Usuário'}* (@${author?.username || 'unknown'})\n\n💬 ${text || ''}\n\n❤️ ${stats?.likes || 0} • 🔁 ${stats?.retweets || 0} • 💬 ${stats?.replies || 0}`;
          
          if (!hasMedia || !media || media.length === 0) {
            return reply(`${caption}\n\n⚠️ Este tweet não contém mídia para download.`);
          }
          
          // Enviar cada mídia
          for (const item of media) {
            try {
              if (item.type === 'video') {
                // Usar a melhor qualidade disponível
                const videoUrl = item.bestQuality?.url || item.url;
                
                await nazu.sendMessage(from, {
                  video: { url: videoUrl },
                  caption: caption,
                  mimetype: 'video/mp4'
                }, { quoted: info });
                
              } else if (item.type === 'photo' || item.type === 'image') {
                await nazu.sendMessage(from, {
                  image: { url: item.url },
                  caption: caption
                }, { quoted: info });
                
              } else if (item.type === 'gif' || item.type === 'animated_gif') {
                await nazu.sendMessage(from, {
                  video: { url: item.url },
                  caption: caption,
                  gifPlayback: true
                }, { quoted: info });
              }
            } catch (mediaError) {
              console.error('Erro ao enviar mídia do Twitter:', mediaError);
            }
          }
          
          reply('✅ Download concluído!');
        } catch (e) {
          console.error('Erro no comando twitter:', e);
          
          if (e.code === 'ECONNABORTED' || e.message?.includes('timeout')) {
            return reply('⏰ Tempo esgotado! Tente novamente.');
          }
          
          reply('❌ Ocorreu um erro ao baixar o tweet. Verifique se o link está correto e tente novamente.');
        }
        break;
````

### Funções vinculadas

- [getInfo — start/dados/src/funcs/utils/twitter.js:69](../funcoes/F01123.md)
- [extractTweetId — start/dados/src/funcs/utils/twitter.js:46](../funcoes/F01122.md)
- [getCached — start/dados/src/funcs/utils/twitter.js:17](../funcoes/F01119.md)
- [getAuthorization — start/dados/src/funcs/utils/twitter.js:35](../funcoes/F01121.md)
- [API_URL — start/dados/src/funcs/utils/twitter.js:8](../funcoes/F01118.md)
- [setCache — start/dados/src/funcs/utils/twitter.js:27](../funcoes/F01120.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`twitterRegex.test`, `console.error`, `e.message?.includes`


# C0290 — !google

---
**Comando(s):** `!google` / `!pesquisar` / `!buscar` / `!search`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:21500 — `reply`:

````javascript
reply(`🔍 *Pesquisa Web*\n\n❌ Digite o que deseja pesquisar.\n\n📝 *Uso:* ${prefix}${command} <termo>\n\n📌 *Exemplo:*\n${prefix}${command} inteligência artificial`)
````

Envio em index.js:21502 — `reply`:

````javascript
reply('🔍 Pesquisando...')
````

Envio em index.js:21508 — `reply`:

````javascript
reply('❌ Nenhum resultado encontrado.')
````

Envio em index.js:21521 — `reply`:

````javascript
reply(response.trim())
````

Envio em index.js:21524 — `reply`:

````javascript
reply('❌ Ocorreu um erro na pesquisa. Tente novamente.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 21513:
````javascript
response = `🔍 *Resultados para:* "${query}"\n\n`
````

Linha 21516:
````javascript
response += `*${index + 1}. ${result.title}*\n`
````

Linha 21517:
````javascript
response += `📝 ${result.description?.substring(0, 150) || 'Sem descrição'}${result.description?.length > 150 ? '...' : ''}\n`
````

Linha 21518:
````javascript
response += `🔗 ${result.url}\n\n`
````



### Retorno de search — [start/dados/src/funcs/utils/search.js:69](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/search.js:69>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 88:
````javascript
return {
                ok: true,
                query,
                results: [{ 
                    title: "Status Astra", 
                    description: `Não encontrei dados externos agora para "${query}". Astra, use sua inteligência máxima para deduzir ou informar com base no seu treinamento, avisando sobre a falta de conexão em tempo real.` 
                }]
            };
````

Linha 98:
````javascript
return {
            ok: true,
            query,
            results: combined.slice(0, 12) // Mais densidade (12 resultados)
        };
````

Linha 104:
````javascript
return { ok: false, results: [] };
````

Montagem dos retornos:

Linha 83:
````javascript
combined = [...google, ...wiki, ...ddg]
            .filter(r => r.title && r.description && r.description.length > 15)
            .filter((v, i, a) => a.findIndex(t => t.title === v.title) === i)
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
21500: se (!q)
21507: se (!searchResult.ok)
````

**Local:** [index.js:21495](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:21495>) até linha 21526.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'google':
      case 'pesquisar':
      case 'buscar':
      case 'search':
        try {
          if (!q) return reply(`🔍 *Pesquisa Web*\n\n❌ Digite o que deseja pesquisar.\n\n📝 *Uso:* ${prefix}${command} <termo>\n\n📌 *Exemplo:*\n${prefix}${command} inteligência artificial`);
          
          await reply('🔍 Pesquisando...');
          
          // Usar implementação local de search
          const searchResult = await search(q, 10);
          
          if (!searchResult.ok) {
            return reply('❌ Nenhum resultado encontrado.');
          }
          
          const { query, results } = searchResult;
          
          let response = `🔍 *Resultados para:* "${query}"\n\n`;
          
          results.slice(0, 8).forEach((result, index) => {
            response += `*${index + 1}. ${result.title}*\n`;
            response += `📝 ${result.description?.substring(0, 150) || 'Sem descrição'}${result.description?.length > 150 ? '...' : ''}\n`;
            response += `🔗 ${result.url}\n\n`;
          });
          
          reply(response.trim());
        } catch (e) {
          console.error('Erro no comando google:', e);
          reply('❌ Ocorreu um erro na pesquisa. Tente novamente.');
        }
        break;
````

### Funções vinculadas

- [search — start/dados/src/funcs/utils/search.js:69](../funcoes/F01080.md)
- [searchWikipedia — start/dados/src/funcs/utils/search.js:12](../funcoes/F01077.md)
- [searchGoogle — start/dados/src/funcs/utils/search.js:23](../funcoes/F01078.md)
- [searchDuckDuckGo — start/dados/src/funcs/utils/search.js:54](../funcoes/F01079.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`results.slice(0, 8).forEach`, `results.slice`, `result.description?.substring`, `response.trim`, `console.error`


# C0291 — !noticias

---
**Comando(s):** `!noticias` / `!news` / `!noticia`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:21531 — `reply`:

````javascript
reply(`📰 *Pesquisa de Notícias*\n\n❌ Digite o que deseja pesquisar.\n\n📝 *Uso:* ${prefix}${command} <termo>\n\n📌 *Exemplo:*\n${prefix}${command} tecnologia brasil`)
````

Envio em index.js:21533 — `reply`:

````javascript
reply('📰 Buscando notícias...')
````

Envio em index.js:21539 — `reply`:

````javascript
reply('❌ Nenhuma notícia encontrada.')
````

Envio em index.js:21552 — `reply`:

````javascript
reply(newsText.trim())
````

Envio em index.js:21555 — `reply`:

````javascript
reply('❌ Ocorreu um erro na pesquisa. Tente novamente.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 21544:
````javascript
newsText = `📰 *Notícias sobre:* "${newsQuery}"\n\n`
````

Linha 21547:
````javascript
newsText += `*${index + 1}. ${news.title}*\n`
````

Linha 21548:
````javascript
newsText += `📝 ${news.description?.substring(0, 120) || 'Sem descrição'}${news.description?.length > 120 ? '...' : ''}\n`
````

Linha 21549:
````javascript
newsText += `🔗 ${news.url}\n\n`
````



### Retorno de searchNews — [start/dados/src/funcs/utils/search.js:108](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/search.js:108>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
21531: se (!q)
21538: se (!newsResult.ok)
````

**Local:** [index.js:21527](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:21527>) até linha 21557.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'noticias':
      case 'news':
      case 'noticia':
        try {
          if (!q) return reply(`📰 *Pesquisa de Notícias*\n\n❌ Digite o que deseja pesquisar.\n\n📝 *Uso:* ${prefix}${command} <termo>\n\n📌 *Exemplo:*\n${prefix}${command} tecnologia brasil`);
          
          await reply('📰 Buscando notícias...');
          
          // Usar implementação local de searchNews
          const newsResult = await searchNews(q, 10);
          
          if (!newsResult.ok) {
            return reply('❌ Nenhuma notícia encontrada.');
          }
          
          const { query: newsQuery, results: newsResults } = newsResult;
          
          let newsText = `📰 *Notícias sobre:* "${newsQuery}"\n\n`;
          
          newsResults.slice(0, 8).forEach((news, index) => {
            newsText += `*${index + 1}. ${news.title}*\n`;
            newsText += `📝 ${news.description?.substring(0, 120) || 'Sem descrição'}${news.description?.length > 120 ? '...' : ''}\n`;
            newsText += `🔗 ${news.url}\n\n`;
          });
          
          reply(newsText.trim());
        } catch (e) {
          console.error('Erro no comando noticias:', e);
          reply('❌ Ocorreu um erro na pesquisa. Tente novamente.');
        }
        break;
````

### Funções vinculadas

- [searchNews — start/dados/src/funcs/utils/search.js:108](../funcoes/F01081.md)
- [search — start/dados/src/funcs/utils/search.js:69](../funcoes/F01080.md)
- [searchWikipedia — start/dados/src/funcs/utils/search.js:12](../funcoes/F01077.md)
- [searchGoogle — start/dados/src/funcs/utils/search.js:23](../funcoes/F01078.md)
- [searchDuckDuckGo — start/dados/src/funcs/utils/search.js:54](../funcoes/F01079.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`newsResults.slice(0, 8).forEach`, `newsResults.slice`, `news.description?.substring`, `newsText.trim`, `console.error`


# C0292 — !pinterest

---
**Comando(s):** `!pinterest` / `!pin`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:21561 — `reply`:

````javascript
reply('Digite o termo para pesquisar no Pinterest. Exemplo: ' + prefix + 'pinterest gatinhos /3')
````

Envio em index.js:21589 — `reply`:

````javascript
reply(isPinUrl ? 'Não foi possível baixar este link do Pinterest. 😕' : 'Nenhuma imagem encontrada para o termo pesquisado. 😕')
````

Envio em index.js:21597 — `sendMessage`:

````javascript
nazu.sendMessage(from, message, { quoted: info })
````

Envio em index.js:21602 — `reply`:

````javascript
reply("Ocorreu um erro ao processar o Pinterest 💔")
````

Envio em index.js:21607 — `reply`:

````javascript
reply("Ocorreu um erro ao processar o Pinterest 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 21564:
````javascript
PIN_URL_REGEX = /^(?:https?:\/\/)?(?:[a-zA-Z0-9-]+\.)?pinterest\.\w{2,6}(?:\.\w{2})?\/pin\/([0-9a-zA-Z]+)|^https?:\/\/pin\.it\/[a-zA-Z0-9]+/i
````

Linha 21566:
````javascript
searchTerm = q.trim()
````

Linha 21574:
````javascript
searchTerm = searchTerm.replace(/\s\/\s*\d{1,2}\s*$/, '').trim()
````

Linha 21581:
````javascript
isPinUrl = PIN_URL_REGEX.test(searchTerm)
````

Linha 21594:
````javascript
message = isPinUrl && datinha.type === 'video'
              ? { video: { url }, caption: '📌 Download do Pinterest' }
              : { image: { url }, caption: isPinUrl ? '📌 Download do Pinterest' : `📌 Resultado da pesquisa por "${searchTerm}"` }
````



### Retorno de dl — [start/dados/src/funcs/downloads/pinterest.js:134](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/pinterest.js:134>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 137:
````javascript
return {
        ok: false,
        msg: 'URL inválida. Certifique-se de que é um link válido do Pinterest'
      };
````

Linha 145:
````javascript
return { ok: true, ...cached, cached: true };
````

Linha 149:
````javascript
return {
        ok: false,
        msg: 'Não foi possível extrair o ID do pin da URL'
      };
````

Linha 178:
````javascript
return {
        ok: false,
        msg: 'Pin não encontrado'
      };
````

Linha 201:
````javascript
return {
        ok: false,
        msg: 'O pin não contém mídia disponível para download'
      };
````

Linha 219:
````javascript
return {
      ok: true,
      ...result
    };
````

Linha 225:
````javascript
return {
      ok: false,
      msg: 'Erro ao baixar o conteúdo do Pinterest'
    };
````

Montagem dos retornos:

Linha 144:
````javascript
cached = getCached(`download:${url}`)
````

Linha 147:
````javascript
pinId = extractPinId(url)
````

Linha 155:
````javascript
params = {
      source_url: `/pin/${pinId}/`,
      data: {
        options: {
          id: pinId,
          field_set_key: 'auth_web_main_pin',
          noCache: true,
          fetch_visual_search_objects: true
        },
        context: {}
      }
    }
````

Linha 168:
````javascript
response = await axios.get(`${BASE_URL}/resource/PinResource/get/?${new URLSearchParams({
      source_url: params.source_url,
      data: JSON.stringify(params.data)
    })}`, {
      headers: DESKTOP_HEADERS,
      timeout: 60000
    })
````

Linha 176:
````javascript
pinData = response.data.resource_response?.data
````

Linha 184:
````javascript
videos = pinData.videos?.video_list
````

Linha 186:
````javascript
mediaUrls = []
````

Linha 207:
````javascript
result = {
      criador: 'Kim',
      pin_id: pinId,
      type: videos ? 'video' : 'image',
      mime: videos ? 'video/mp4' : 'image/jpeg',
      title: pinData.title || 'Pin do Pinterest',
      description: pinData.description || '',
      urls: mediaUrls
    }
````

### Retorno de search — [start/dados/src/funcs/downloads/pinterest.js:78](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/pinterest.js:78>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 81:
````javascript
return {
        ok: false,
        msg: 'Termo de pesquisa inválido'
      };
````

Linha 89:
````javascript
return { ok: true, ...cached, cached: true };
````

Linha 99:
````javascript
return {
        ok: false,
        msg: 'Nenhuma imagem encontrada'
      };
````

Linha 116:
````javascript
return {
      ok: true,
      ...result
    };
````

Linha 122:
````javascript
return {
      ok: false,
      msg: 'Erro ao buscar imagens no Pinterest'
    };
````

Montagem dos retornos:

Linha 88:
````javascript
cached = getCached(`search:${query.toLowerCase()}`)
````

Linha 91:
````javascript
response = await axios.get(`${BASE_URL}/search/pins/?q=${encodeURIComponent(query)}`, {
      headers: MOBILE_HEADERS,
      timeout: 60000
    })
````

Linha 96:
````javascript
images = extractImagesFromHTML(response.data)
````

Linha 105:
````javascript
result = {
      criador: 'Kim',
      type: 'image',
      mime: 'image/jpeg',
      query: query,
      count: images.length,
      urls: images.slice(0, 50) // Máximo 50 resultados
    }
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
video: { url } (linha 21595)

image: { url } (linha 21596)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
21561: se (!q)
21569: se (!PIN_URL_REGEX.test(searchTerm))
21571: se (limitMatch)
21588: se (!datinha.ok || !datinha.urls || datinha.urls.length === 0)
````

**Local:** [index.js:21558](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:21558>) até linha 21609.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'pinterest':
      case 'pin':
        try {
          if (!q) return reply('Digite o termo para pesquisar no Pinterest. Exemplo: ' + prefix + 'pinterest gatinhos /3');

          // Detecta se é URL de Pinterest antes de qualquer split
          const PIN_URL_REGEX = /^(?:https?:\/\/)?(?:[a-zA-Z0-9-]+\.)?pinterest\.\w{2,6}(?:\.\w{2})?\/pin\/([0-9a-zA-Z]+)|^https?:\/\/pin\.it\/[a-zA-Z0-9]+/i;
          let maxImages = 5;
          let searchTerm = q.trim();

          // Só extrai limite \/N se NÃO for URL
          if (!PIN_URL_REGEX.test(searchTerm)) {
            const limitMatch = searchTerm.match(/\s\/\s*(\d{1,2})\s*$/);
            if (limitMatch) {
              const parsed = parseInt(limitMatch[1]);
              maxImages = Math.max(1, Math.min(parsed, 10));
              searchTerm = searchTerm.replace(/\s\/\s*\d{1,2}\s*$/, '').trim();
            }
          } else {
            // Para URL, baixa 1 mídia (padrão)
            maxImages = 1;
          }

          const isPinUrl = PIN_URL_REGEX.test(searchTerm);
          // Ensure API key is configured
          
          const pinPromise = isPinUrl ? pinterest.dl(searchTerm) : pinterest.search(searchTerm);

          pinPromise
            .then(async (datinha) => {
              if (!datinha.ok || !datinha.urls || datinha.urls.length === 0) {
                return reply(isPinUrl ? 'Não foi possível baixar este link do Pinterest. 😕' : 'Nenhuma imagem encontrada para o termo pesquisado. 😕');
              }

              const itemsToSend = datinha.urls.slice(0, maxImages);
              for (const url of itemsToSend) {
            const message = isPinUrl && datinha.type === 'video'
              ? { video: { url }, caption: '📌 Download do Pinterest' }
              : { image: { url }, caption: isPinUrl ? '📌 Download do Pinterest' : `📌 Resultado da pesquisa por "${searchTerm}"` };
            await nazu.sendMessage(from, message, { quoted: info });
              }
            })
            .catch((e) => {
              console.error('Erro no comando pinterest (promise):', e);
              reply("Ocorreu um erro ao processar o Pinterest 💔");
            });
          return;
        } catch (e) {
          console.error('Erro no comando pinterest:', e);
          reply("Ocorreu um erro ao processar o Pinterest 💔");
        }
        break;
````

### Funções vinculadas

- [dl — start/dados/src/funcs/downloads/pinterest.js:134](../funcoes/F00181.md)
- [search — start/dados/src/funcs/downloads/pinterest.js:78](../funcoes/F00180.md)
- [isValidPinURL — start/dados/src/funcs/downloads/pinterest.js:44](../funcoes/F00177.md)
- [getCached — start/dados/src/funcs/downloads/pinterest.js:14](../funcoes/F00175.md)
- [extractPinId — start/dados/src/funcs/downloads/pinterest.js:48](../funcoes/F00178.md)
- [setCache — start/dados/src/funcs/downloads/pinterest.js:24](../funcoes/F00176.md)
- [extractImagesFromHTML — start/dados/src/funcs/downloads/pinterest.js:56](../funcoes/F00179.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim`, `PIN_URL_REGEX.test`, `searchTerm.match`, `parseInt`, `Math.max`, `Math.min`, `searchTerm.replace(/\s\/\s*\d{1,2}\s*$/, '').trim`, `searchTerm.replace`, `pinPromise
            .then(async (datinha) => {
              if (!datinha.ok || !datinha.urls || datinha.urls.length === 0) {
                return reply(isPinUrl ? 'Não foi possível baixar este link do Pinterest. 😕' : 'Nenhuma imagem encontrada para o termo pesquisado. 😕');
              }

              const itemsToSend = datinha.urls.slice(0, maxImages);
              for (const url of itemsToSend) {
            const message = isPinUrl && datinha.type === 'video'
              ? { video: { url }, caption: '📌 Download do Pinterest' }
              : { image: { url }, caption: isPinUrl ? '📌 Download do Pinterest' : `📌 Resultado da pesquisa por "${searchTerm}"` };
            await nazu.sendMessage(from, message, { quoted: info });
              }
            })
            .catch`, `pinPromise
            .then`, `datinha.urls.slice`, `console.error`


# C0293 — !zipbot

---
**Comando(s):** `!zipbot` / `!zip-bot` / `!botzip` / `!bot-zip` / `!downloadbot` / `!download-bot`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:21617 — `reply`:

````javascript
reply('📦 Baixando o código-fonte do bot... Aguarde!')
````

Envio em index.js:21628 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            document: Buffer.from(zipResponse.data),
            fileName: 'gameverse-bot.zip',
            mimetype: 'application/zip',
            caption: `📦 *Código-fonte do ${nomebot}*\n\n📖 Leia a documentação no repositório para entender melhor como instalar:\n🔗 https://github.com/Kimy/gameverse\n\n⚠️ *Importante:* Certifique-se de ter Node.js instalado e siga os passos do README.md!`
          }, { quoted: info })
````

Envio em index.js:21643 — `reply`:

````javascript
reply(`${errorMsg}\n\nTente acessar diretamente:\n🔗 https://github.com/Kimy/gameverse`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 21619:
````javascript
zipResponse = await axios.get('https://github.com/Kimy/gameverse/archive/refs/heads/main.zip', {
            responseType: 'arraybuffer',
            timeout: 60000 // 60 segundos de timeout
          })
````

Linha 21637:
````javascript
errorMsg = e.response?.status === 404 
            ? '❌ Repositório não encontrado.' 
            : e.code === 'ECONNABORTED' || e.code === 'ETIMEDOUT'
            ? '❌ Tempo de conexão esgotado. Tente novamente.'
            : '❌ Erro ao baixar o arquivo.'
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
document: Buffer.from(zipResponse.data) (linha 21629)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
21624: se (!zipResponse.data)
````

**Local:** [index.js:21610](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:21610>) até linha 21645.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'zipbot':
      case 'zip-bot':
      case 'botzip':
      case 'bot-zip':
      case 'downloadbot':
      case 'download-bot':
        try {
          await reply('📦 Baixando o código-fonte do bot... Aguarde!');
          
          const zipResponse = await axios.get('https://github.com/Kimy/gameverse/archive/refs/heads/main.zip', {
            responseType: 'arraybuffer',
            timeout: 60000 // 60 segundos de timeout
          });
          
          if (!zipResponse.data) {
            throw new Error('Resposta vazia do servidor GitHub');
          }
          
          await nazu.sendMessage(from, {
            document: Buffer.from(zipResponse.data),
            fileName: 'gameverse-bot.zip',
            mimetype: 'application/zip',
            caption: `📦 *Código-fonte do ${nomebot}*\n\n📖 Leia a documentação no repositório para entender melhor como instalar:\n🔗 https://github.com/Kimy/gameverse\n\n⚠️ *Importante:* Certifique-se de ter Node.js instalado e siga os passos do README.md!`
          }, { quoted: info });
          
        } catch (e) {
          console.error('Erro ao baixar zip do bot:', e);
          const errorMsg = e.response?.status === 404 
            ? '❌ Repositório não encontrado.' 
            : e.code === 'ECONNABORTED' || e.code === 'ETIMEDOUT'
            ? '❌ Tempo de conexão esgotado. Tente novamente.'
            : '❌ Erro ao baixar o arquivo.';
          
          await reply(`${errorMsg}\n\nTente acessar diretamente:\n🔗 https://github.com/Kimy/gameverse`);
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`axios.get`, `Buffer.from`, `console.error`


# C0294 — !gitbot

---
**Comando(s):** `!gitbot` / `!git-bot` / `!github` / `!git-hub` / `!repo` / `!repositorio` / `!source` / `!sourcecode` / `!source-code`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:21656 — `reply`:

````javascript
reply('🔍 Buscando informações do repositório...')
````

Envio em index.js:21725 — `reply`:

````javascript
reply(gitInfo)
````

Envio em index.js:21728 — `reply`:

````javascript
reply(`❌ Erro ao buscar informações. Acesse diretamente:\n🔗 https://github.com/Kimy/gameverse\n📞 Suporte: wa.me/553391967445`)
````

Envio em index.js:21733 — `reply`:

````javascript
reply('❌ Erro ao processar o comando. Tente novamente.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 21663:
````javascript
repo = repoResponse.data
````

Linha 21666:
````javascript
totalCommits = 0
````

Linha 21667:
````javascript
linkHeader = commitsResponse.headers.link
````

Linha 21669:
````javascript
lastMatch = linkHeader.match(/page=(\d+)>;\s*rel="last"/)
````

Linha 21670:
````javascript
totalCommits = parseInt(lastMatch[1])
````

Linha 21672:
````javascript
totalCommits = commitsResponse.data.length
````

Linha 21676:
````javascript
createdDate = new Date(repo.created_at)
````

Linha 21677:
````javascript
now = new Date()
````

Linha 21678:
````javascript
diffMs = now - createdDate
````

Linha 21680:
````javascript
dias = Math.floor(diffMs / (1000 * 60 * 60 * 24))
````

Linha 21681:
````javascript
horas = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
````

Linha 21682:
````javascript
minutos = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))
````

Linha 21683:
````javascript
segundos = Math.floor((diffMs % (1000 * 60)) / 1000)
````

Linha 21685:
````javascript
tempoAtivo = `${dias} dias, ${horas} horas, ${minutos} minutos e ${segundos} segundos`
````

Linha 21687:
````javascript
createdAt = createdDate.toLocaleDateString('pt-BR')
````

Linha 21688:
````javascript
updatedAt = new Date(repo.updated_at).toLocaleDateString('pt-BR')
````

Linha 21689:
````javascript
pushedAt = new Date(repo.pushed_at).toLocaleDateString('pt-BR')
````

Linha 21691:
````javascript
gitInfo = `╭━━━⊱ 🐙 *GITHUB INFO* ⊱━━━╮
│
│ 📦 *Repositório:* ${repo.name}
│ 📝 *Descrição:* ${repo.description || 'Sem descrição'}
│
│ 👨‍💻 *Criador:* ${repo.owner.login}
│ 🔗 *Perfil:* https://github.com/${repo.owner.login}
│
│ ⭐ *Stars:* ${repo.stargazers_count}
│ 🍴 *Forks:* ${repo.forks_count}
│ 👀 *Watchers:* ${repo.subscribers_count}
│ 🐛 *Issues:* ${repo.open_issues_count}
│ 📊 *Commits:* ${totalCommits}
│
│ 💻 *Linguagem:* ${repo.language || 'N/A'}
│ 📜 *Licença:* ${repo.license?.name || 'Sem licença'}
│
│ 📅 *Criado em:* ${createdAt}
│ 🔄 *Atualizado:* ${updatedAt}
│ 📤 *Último push:* ${pushedAt}
│
│ ⏱️ *Gameverse vem sendo ativamente*
│ *mantida há:* ${tempoAtivo}
│
│ 🔗 *Links:*
│ • Repo: ${repo.html_url}
│ • Clone: ${repo.clone_url}
│
│ 📞 *Suporte:* wa.me/553391967445
│
╰━━━━━━━━━━━━━━━━━━━━━━━━━╯

> Use *${prefix}zipbot* para baixar o código!`
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
21668: se (linkHeader)
21670: se (lastMatch)
````

**Local:** [index.js:21646](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:21646>) até linha 21735.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'gitbot':
      case 'git-bot':
      case 'github':
      case 'git-hub':
      case 'repo':
      case 'repositorio':
      case 'source':
      case 'sourcecode':
      case 'source-code':
        try {
          reply('🔍 Buscando informações do repositório...').then(() => {
            const githubHeaders = { 'Accept': 'application/vnd.github+json' };
            
            Promise.all([
              axios.get('https://api.github.com/repos/Kimy/gameverse', { headers: githubHeaders }),
              axios.get('https://api.github.com/repos/Kimy/gameverse/commits?per_page=1', { headers: githubHeaders })
            ]).then(([repoResponse, commitsResponse]) => {
              const repo = repoResponse.data;
              
              // Pegar total de commits do header Link
              let totalCommits = 0;
              const linkHeader = commitsResponse.headers.link;
              if (linkHeader) {
                const lastMatch = linkHeader.match(/page=(\d+)>;\s*rel="last"/);
                if (lastMatch) totalCommits = parseInt(lastMatch[1]);
              } else {
                totalCommits = commitsResponse.data.length;
              }
              
              // Calcular tempo desde criação
              const createdDate = new Date(repo.created_at);
              const now = new Date();
              const diffMs = now - createdDate;
              
              const dias = Math.floor(diffMs / (1000 * 60 * 60 * 24));
              const horas = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
              const minutos = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
              const segundos = Math.floor((diffMs % (1000 * 60)) / 1000);
              
              const tempoAtivo = `${dias} dias, ${horas} horas, ${minutos} minutos e ${segundos} segundos`;
              
              const createdAt = createdDate.toLocaleDateString('pt-BR');
              const updatedAt = new Date(repo.updated_at).toLocaleDateString('pt-BR');
              const pushedAt = new Date(repo.pushed_at).toLocaleDateString('pt-BR');
              
              const gitInfo = `╭━━━⊱ 🐙 *GITHUB INFO* ⊱━━━╮
│
│ 📦 *Repositório:* ${repo.name}
│ 📝 *Descrição:* ${repo.description || 'Sem descrição'}
│
│ 👨‍💻 *Criador:* ${repo.owner.login}
│ 🔗 *Perfil:* https://github.com/${repo.owner.login}
│
│ ⭐ *Stars:* ${repo.stargazers_count}
│ 🍴 *Forks:* ${repo.forks_count}
│ 👀 *Watchers:* ${repo.subscribers_count}
│ 🐛 *Issues:* ${repo.open_issues_count}
│ 📊 *Commits:* ${totalCommits}
│
│ 💻 *Linguagem:* ${repo.language || 'N/A'}
│ 📜 *Licença:* ${repo.license?.name || 'Sem licença'}
│
│ 📅 *Criado em:* ${createdAt}
│ 🔄 *Atualizado:* ${updatedAt}
│ 📤 *Último push:* ${pushedAt}
│
│ ⏱️ *Gameverse vem sendo ativamente*
│ *mantida há:* ${tempoAtivo}
│
│ 🔗 *Links:*
│ • Repo: ${repo.html_url}
│ • Clone: ${repo.clone_url}
│
│ 📞 *Suporte:* wa.me/553391967445
│
╰━━━━━━━━━━━━━━━━━━━━━━━━━╯

> Use *${prefix}zipbot* para baixar o código!`;

              reply(gitInfo);
            }).catch((e) => {
              console.error('Erro ao buscar info do GitHub:', e);
              reply(`❌ Erro ao buscar informações. Acesse diretamente:\n🔗 https://github.com/Kimy/gameverse\n📞 Suporte: wa.me/553391967445`);
            });
          });
        } catch (e) {
          console.error('Erro no comando gitbot:', e);
          reply('❌ Erro ao processar o comando. Tente novamente.');
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reply('🔍 Buscando informações do repositório...').then`, `Promise.all([
              axios.get('https://api.github.com/repos/Kimy/gameverse', { headers: githubHeaders }),
              axios.get('https://api.github.com/repos/Kimy/gameverse/commits?per_page=1', { headers: githubHeaders })
            ]).then(([repoResponse, commitsResponse]) => {
              const repo = repoResponse.data;
              
              // Pegar total de commits do header Link
              let totalCommits = 0;
              const linkHeader = commitsResponse.headers.link;
              if (linkHeader) {
                const lastMatch = linkHeader.match(/page=(\d+)>;\s*rel="last"/);
                if (lastMatch) totalCommits = parseInt(lastMatch[1]);
              } else {
                totalCommits = commitsResponse.data.length;
              }
              
              // Calcular tempo desde criação
              const createdDate = new Date(repo.created_at);
              const now = new Date();
              const diffMs = now - createdDate;
              
              const dias = Math.floor(diffMs / (1000 * 60 * 60 * 24));
              const horas = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
              const minutos = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
              const segundos = Math.floor((diffMs % (1000 * 60)) / 1000);
              
              const tempoAtivo = `${dias} dias, ${horas} horas, ${minutos} minutos e ${segundos} segundos`;
              
              const createdAt = createdDate.toLocaleDateString('pt-BR');
              const updatedAt = new Date(repo.updated_at).toLocaleDateString('pt-BR');
              const pushedAt = new Date(repo.pushed_at).toLocaleDateString('pt-BR');
              
              const gitInfo = `╭━━━⊱ 🐙 *GITHUB INFO* ⊱━━━╮
│
│ 📦 *Repositório:* ${repo.name}
│ 📝 *Descrição:* ${repo.description || 'Sem descrição'}
│
│ 👨‍💻 *Criador:* ${repo.owner.login}
│ 🔗 *Perfil:* https://github.com/${repo.owner.login}
│
│ ⭐ *Stars:* ${repo.stargazers_count}
│ 🍴 *Forks:* ${repo.forks_count}
│ 👀 *Watchers:* ${repo.subscribers_count}
│ 🐛 *Issues:* ${repo.open_issues_count}
│ 📊 *Commits:* ${totalCommits}
│
│ 💻 *Linguagem:* ${repo.language || 'N/A'}
│ 📜 *Licença:* ${repo.license?.name || 'Sem licença'}
│
│ 📅 *Criado em:* ${createdAt}
│ 🔄 *Atualizado:* ${updatedAt}
│ 📤 *Último push:* ${pushedAt}
│
│ ⏱️ *Gameverse vem sendo ativamente*
│ *mantida há:* ${tempoAtivo}
│
│ 🔗 *Links:*
│ • Repo: ${repo.html_url}
│ • Clone: ${repo.clone_url}
│
│ 📞 *Suporte:* wa.me/553391967445
│
╰━━━━━━━━━━━━━━━━━━━━━━━━━╯

> Use *${prefix}zipbot* para baixar o código!`;

              reply(gitInfo);
            }).catch`, `Promise.all([
              axios.get('https://api.github.com/repos/Kimy/gameverse', { headers: githubHeaders }),
              axios.get('https://api.github.com/repos/Kimy/gameverse/commits?per_page=1', { headers: githubHeaders })
            ]).then`, `Promise.all`, `axios.get`, `linkHeader.match`, `parseInt`, `Math.floor`, `createdDate.toLocaleDateString`, `new Date(repo.updated_at).toLocaleDateString`, `new Date(repo.pushed_at).toLocaleDateString`, `console.error`


# C0295 — !tutorial

---
**Comando(s):** `!tutorial` / `!helpcmd` / `!comousar`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:21743 — `reply`:

````javascript
reply(`✨ *CENTRAL DE AJUDA E TUTORIAS* ✨\n\n` +
              `Olá! Eu sou a *Gameverse* e estou aqui para te ajudar a dominar todos os meus comandos. 🌸\n\n` +
              `💡 *Como funciona?*\n` +
              `Se você tiver dúvidas sobre qualquer comando, basta digitar:\n` +
              `👉 *${prefix}tutorial [comando]*\n\n` +
              `*Exemplos:* \n` +
              `• _${prefix}tutorial play_ (Para baixar músicas)\n` +
              `• _${prefix}tutorial sticker_ (Para criar figurinhas)\n` +
              `• _${prefix}tutorial bemvindo_ (Para configurar boas-vindas)\n\n` +
              `🚀 *Dica:* Tente usar !tutorial em qualquer comando que você queira aprender!`)
````

Envio em index.js:21757 — `reply`:

````javascript
reply(tutorial)
````

Envio em index.js:21760 — `reply`:

````javascript
reply(`🔍 *Ops! Não encontrei um tutorial específico para "${targetCmd}".*\n\n` +
              `Mas não se preocupe! Você pode consultar todos os meus comandos usando o comando *${prefix}menu*.\n\n` +
              `💡 *Tente:* _${prefix}tutorial play_ ou _${prefix}tutorial sticker_`)
````

Envio em index.js:21766 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao buscar o tutorial.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 21740:
````javascript
targetCmd = args[0]?.toLowerCase()
````

Linha 21755:
````javascript
tutorial = getTutorial(targetCmd)
````



### Retorno de getTutorial — [start/dados/src/utils/tutorials.js:3429](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/tutorials.js:3429>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
21742: se (!targetCmd)
21756: se (tutorial)
````

**Local:** [index.js:21736](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:21736>) até linha 21768.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'tutorial':
      case 'helpcmd':
      case 'comousar':
        try {
          const targetCmd = args[0]?.toLowerCase();
          
          if (!targetCmd) {
            return reply(`✨ *CENTRAL DE AJUDA E TUTORIAS* ✨\n\n` +
              `Olá! Eu sou a *Gameverse* e estou aqui para te ajudar a dominar todos os meus comandos. 🌸\n\n` +
              `💡 *Como funciona?*\n` +
              `Se você tiver dúvidas sobre qualquer comando, basta digitar:\n` +
              `👉 *${prefix}tutorial [comando]*\n\n` +
              `*Exemplos:* \n` +
              `• _${prefix}tutorial play_ (Para baixar músicas)\n` +
              `• _${prefix}tutorial sticker_ (Para criar figurinhas)\n` +
              `• _${prefix}tutorial bemvindo_ (Para configurar boas-vindas)\n\n` +
              `🚀 *Dica:* Tente usar !tutorial em qualquer comando que você queira aprender!`);
          }

          const tutorial = getTutorial(targetCmd);
          if (tutorial) {
            return reply(tutorial);
          } else {
            // Se o tutorial não for encontrado, tenta sugerir algo ou dar uma mensagem genérica amigável
            return reply(`🔍 *Ops! Não encontrei um tutorial específico para "${targetCmd}".*\n\n` +
              `Mas não se preocupe! Você pode consultar todos os meus comandos usando o comando *${prefix}menu*.\n\n` +
              `💡 *Tente:* _${prefix}tutorial play_ ou _${prefix}tutorial sticker_`);
          }
        } catch (e) {
          console.error('Erro no comando tutorial:', e);
          reply('❌ Ocorreu um erro ao buscar o tutorial.');
        }
        break;
````

### Funções vinculadas

- [getTutorial — start/dados/src/utils/tutorials.js:3429](../funcoes/F01659.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args[0]?.toLowerCase`, `console.error`


# C0296 — !menu

---
**Comando(s):** `!menu` / `!help` / `!comandos` / `!commands`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:21823 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                text: lerMaisPrefix + menuData.text
              }, { quoted: info })
````

Envio em index.js:21847 — `sendInteractiveWithRetry`:

````javascript
sendInteractiveWithRetry(nazu, from, interactiveMsg, { quoted: info }, () => menuPreparedMediaCache.clear())
````

Envio em index.js:21855 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                audio: audioBuffer,
                mimetype: 'audio/mpeg',
                ptt: false
              }, {
                quoted: info
              })
````

Envio em index.js:21877 — `reply`:

````javascript
reply(`${menuText}\n\n⚠️ *Nota*: Ocorreu um erro ao carregar a mídia do menu.`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 21775:
````javascript
customBotName = nomebot
````

Linha 21776:
````javascript
customMediaPath = null
````

Linha 21779:
````javascript
groupCustom = getGroupCustomization(from)
````

Linha 21782:
````javascript
customBotName = groupCustom.customName
````

Linha 21785:
````javascript
customMediaPath = groupCustom.customPhoto
````

Linha 21795:
````javascript
mediaPath = customMediaPath
````

Linha 21796:
````javascript
useVideo = false
````

Linha 21799:
````javascript
menuVideoOptimizedPath = __dirname + '/../midias/menu_optimized.mp4'
````

Linha 21800:
````javascript
menuVideoPath = fs.existsSync(menuVideoOptimizedPath)
              ? menuVideoOptimizedPath
              : __dirname + '/../midias/menu.mp4'
````

Linha 21803:
````javascript
menuImagePath = __dirname + '/../midias/menu.jpg'
````

Linha 21804:
````javascript
useVideo = fs.existsSync(menuVideoPath)
````

Linha 21805:
````javascript
mediaPath = useVideo ? menuVideoPath : menuImagePath
````

Linha 21807:
````javascript
cachedMenuMedia = await getCachedMenuMediaBuffer(mediaPath)
````

Linha 21808:
````javascript
mediaBuffer = cachedMenuMedia.buffer
````

Linha 21809:
````javascript
mediaCacheKey = cachedMenuMedia.cacheKey
````

Linha 21811:
````javascript
customDesign = getMenuDesignWithDefaults(customBotName, pushname)
````

Linha 21812:
````javascript
menuData = await menus.menuPrincipal(prefix, customBotName, pushname, customDesign)
````

Linha 21813:
````javascript
lerMaisPrefix = getMenuLerMaisText()
````

Linha 21819:
````javascript
mediaMessageObj = await prepareCachedMenuMedia(nazu, mediaPath, useVideo, mediaBuffer, mediaCacheKey)
````

Linha 21830:
````javascript
mediaKey = useVideo ? 'videoMessage' : 'imageMessage'
````

Linha 21831:
````javascript
processedMediaMsg = mediaMessageObj[mediaKey] || {}
````

Linha 21833:
````javascript
interactiveMsg = {
              interactiveMessage: {
                header: {
                  hasMediaAttachment: true,
                  [mediaKey]: processedMediaMsg
                },
                body: { text: lerMaisPrefix + menuData.text },
                footer: { text: menuData.footer },
                nativeFlowMessage: {
                  buttons: menuData.interactiveButtons
                }
              }
            }
````

Linha 21852:
````javascript
audioPath = getMenuAudioPath()
````

Linha 21854:
````javascript
audioBuffer = fs.readFileSync(audioPath)
````

Linha 21875:
````javascript
customDesign = getMenuDesignWithDefaults(nomebot, pushname)
````

Linha 21876:
````javascript
menuText = await menu(prefix, nomebot, pushname, customDesign)
````


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### sendInteractiveMenu — [index.js:21815](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:21815>)

Envio em index.js:21823 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                text: lerMaisPrefix + menuData.text
              }, { quoted: info })
````

Envio em index.js:21847 — `sendInteractiveWithRetry`:

````javascript
sendInteractiveWithRetry(nazu, from, interactiveMsg, { quoted: info }, () => menuPreparedMediaCache.clear())
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 21819:
````javascript
mediaMessageObj = await prepareCachedMenuMedia(nazu, mediaPath, useVideo, mediaBuffer, mediaCacheKey)
````

Linha 21830:
````javascript
mediaKey = useVideo ? 'videoMessage' : 'imageMessage'
````

Linha 21831:
````javascript
processedMediaMsg = mediaMessageObj[mediaKey] || {}
````

Linha 21833:
````javascript
interactiveMsg = {
              interactiveMessage: {
                header: {
                  hasMediaAttachment: true,
                  [mediaKey]: processedMediaMsg
                },
                body: { text: lerMaisPrefix + menuData.text },
                footer: { text: menuData.footer },
                nativeFlowMessage: {
                  buttons: menuData.interactiveButtons
                }
              }
            }
````


### Retorno de isGroupCustomizationEnabled — [start/dados/src/utils/database.js:3083](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:3083>)

### Retorno de getGroupCustomization — [start/dados/src/utils/database.js:3095](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:3095>)

### Retorno de getCachedMenuMediaBuffer — [index.js:46](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:46>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 51:
````javascript
return { buffer: cached.buffer, cacheKey, size: stat.size };
````

Linha 57:
````javascript
return { buffer, cacheKey, size: stat.size };
````

Montagem dos retornos:

Linha 47:
````javascript
stat = await fsPromises.stat(mediaPath)
````

Linha 48:
````javascript
cacheKey = `${mediaPath}:${stat.mtimeMs}:${stat.size}`
````

Linha 49:
````javascript
cached = menuMediaBufferCache.get(cacheKey)
````

Linha 54:
````javascript
buffer = await fsPromises.readFile(mediaPath)
````

### Retorno de getMenuDesignWithDefaults — [start/dados/src/utils/database.js:2811](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2811>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 2826:
````javascript
return processedDesign;
````

Montagem dos retornos:

Linha 2815:
````javascript
processedDesign = {}
````

### Retorno de getMenuLerMaisText — [start/dados/src/utils/database.js:3222](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:3222>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 3224:
````javascript
return '';
````

Linha 3227:
````javascript
return '‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎\n';
````

### Retorno de prepareCachedMenuMedia — [index.js:60](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:60>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 80:
````javascript
return media;
````

Montagem dos retornos:

Linha 68:
````javascript
mediaPayload = useVideo
    ? { video: mediaBuffer, mimetype: 'video/mp4', gifPlayback: true }
    : { image: mediaBuffer, mimetype: 'image/jpeg' }
````

Linha 72:
````javascript
media = await prepareWAMessageMedia(mediaPayload, {
    upload: nazu.waUploadToServer,
    mediaCache: undefined,
    logger: undefined
  })
````

### Retorno de isMenuAudioEnabled — [start/dados/src/utils/database.js:3160](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:3160>)

### Retorno de getMenuAudioPath — [start/dados/src/utils/database.js:3165](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:3165>)

### Retorno de sendInteractiveMenu — [index.js:21815](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:21815>)

### Retorno de menu — [start/dados/src/menus/menu.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menu.js:1>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 11:
````javascript
return `${formattedHeader}

${menuTopBorder}${separatorIcon} *MENU PRINCIPAL*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}menuia
${middleBorder}${menuItemIcon}${prefix}menudown
${middleBorder}${menuItemIcon}${prefix}menuadm
${middleBorder}${menuItemIcon}${prefix}menubn
${middleBorder}${menuItemIcon}${prefix}menudono
${middleBorder}${menuItemIcon}${prefix}menumemb
${middleBorder}${menuItemIcon}${prefix}ferramentas
${middleBorder}${menuItemIcon}${prefix}menufig
${middleBorder}${menuItemIcon}${prefix}menutinder
${middleBorder}${menuItemIcon}${prefix}menumlbb
${middleBorder}${menuItemIcon}${prefix}alteradores
${middleBorder}${menuItemIcon}${prefix}menurpg
${middleBorder}${menuItemIcon}${prefix}menuvip
${bottomBorder}
`;
````

Montagem dos retornos:

Linha 10:
````javascript
formattedHeader = header.replace(/#user#/g, userName)
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
interactiveMessage: {
                header: {
                  hasMediaAttachment: true,
                  [mediaKey]: processedMediaMsg
                },
                body: { text: lerMaisPrefix + menuData.text },
                footer: { text: menuData.footer },
                nativeFlowMessage: {
                  buttons: menuData.interactiveButtons
                }
              } (linha 21834)

nativeFlowMessage: {
                  buttons: menuData.interactiveButtons
                } (linha 21841)

buttons: menuData.interactiveButtons (linha 21842)

sendInteractiveWithRetry(nazu, from, interactiveMsg, { quoted: info }, () => menuPreparedMediaCache.clear())

fs.readFileSync(audioPath)

audio: audioBuffer (linha 21856)

ptt: false (linha 21858)

sendInteractiveMenu()

sendInteractiveMenu()

sendInteractiveMenu()
````


Função sendInteractiveMenu:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
interactiveMessage: {
                header: {
                  hasMediaAttachment: true,
                  [mediaKey]: processedMediaMsg
                },
                body: { text: lerMaisPrefix + menuData.text },
                footer: { text: menuData.footer },
                nativeFlowMessage: {
                  buttons: menuData.interactiveButtons
                }
              } (linha 21834)

nativeFlowMessage: {
                  buttons: menuData.interactiveButtons
                } (linha 21841)

buttons: menuData.interactiveButtons (linha 21842)

sendInteractiveWithRetry(nazu, from, interactiveMsg, { quoted: info }, () => menuPreparedMediaCache.clear())
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
21778: se (isGroup && isGroupCustomizationEnabled())
21780: se (groupCustom)
21781: se (groupCustom.customName)
21784: se (groupCustom.customPhoto && fs.existsSync(groupCustom.customPhoto))
21793: se (customMediaPath)
21851: se (isMenuAudioEnabled())
21853: se (audioPath && fs.existsSync(audioPath))
````
Valores/expressões de tempo, custo e recompensa:

````javascript
21775: customBotName = nomebot
21776: customMediaPath = null
21779: groupCustom = getGroupCustomization(from)
21811: customDesign = getMenuDesignWithDefaults(customBotName, pushname)
21875: customDesign = getMenuDesignWithDefaults(nomebot, pushname)
````

**Local:** [index.js:21769](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:21769>) até linha 21879.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'menu':
      case 'help':
      case 'comandos':
      case 'commands':
        try {
          // Verifica se o grupo tem personalização
          let customBotName = nomebot;
          let customMediaPath = null;
          
          if (isGroup && isGroupCustomizationEnabled()) {
            const groupCustom = getGroupCustomization(from);
            if (groupCustom) {
              if (groupCustom.customName) {
                customBotName = groupCustom.customName;
              }
              if (groupCustom.customPhoto && fs.existsSync(groupCustom.customPhoto)) {
                customMediaPath = groupCustom.customPhoto;
              }
            }
          }
          
          // Define a mídia a ser usada sem bloquear o event loop e com cache por arquivo
          let mediaPath, useVideo, mediaBuffer, mediaCacheKey;
          
          if (customMediaPath) {
            // Usa a foto personalizada do grupo
            mediaPath = customMediaPath;
            useVideo = false;
          } else {
            // Mantém a mídia padrão e o design atual; se houver versão otimizada, usa automaticamente
            const menuVideoOptimizedPath = __dirname + '/../midias/menu_optimized.mp4';
            const menuVideoPath = fs.existsSync(menuVideoOptimizedPath)
              ? menuVideoOptimizedPath
              : __dirname + '/../midias/menu.mp4';
            const menuImagePath = __dirname + '/../midias/menu.jpg';
            useVideo = fs.existsSync(menuVideoPath);
            mediaPath = useVideo ? menuVideoPath : menuImagePath;
          }
          const cachedMenuMedia = await getCachedMenuMediaBuffer(mediaPath);
          mediaBuffer = cachedMenuMedia.buffer;
          mediaCacheKey = cachedMenuMedia.cacheKey;
          
          const customDesign = getMenuDesignWithDefaults(customBotName, pushname);
          const menuData = await menus.menuPrincipal(prefix, customBotName, pushname, customDesign);
          const lerMaisPrefix = getMenuLerMaisText();
          
          const sendInteractiveMenu = async () => {
            // Faz upload da mídia com cache para manter botões/design e acelerar respostas seguintes
            let mediaMessageObj;
            try {
              mediaMessageObj = await prepareCachedMenuMedia(nazu, mediaPath, useVideo, mediaBuffer, mediaCacheKey);
            } catch (uploadErr) {
              console.error('Erro ao fazer upload da mídia para o menu interativo:', uploadErr);
              // Fallback: envia só o texto do menu
              await nazu.sendMessage(from, {
                text: lerMaisPrefix + menuData.text
              }, { quoted: info });
              return;
            }
            
            // Monta o interactiveMessage com a mídia já processada no header
            const mediaKey = useVideo ? 'videoMessage' : 'imageMessage';
            const processedMediaMsg = mediaMessageObj[mediaKey] || {};
            
            const interactiveMsg = {
              interactiveMessage: {
                header: {
                  hasMediaAttachment: true,
                  [mediaKey]: processedMediaMsg
                },
                body: { text: lerMaisPrefix + menuData.text },
                footer: { text: menuData.footer },
                nativeFlowMessage: {
                  buttons: menuData.interactiveButtons
                }
              }
            };
            
            await sendInteractiveWithRetry(nazu, from, interactiveMsg, { quoted: info }, () => menuPreparedMediaCache.clear());
          };
          
          // Envia o áudio primeiro se configurado
          if (isMenuAudioEnabled()) {
            const audioPath = getMenuAudioPath();
            if (audioPath && fs.existsSync(audioPath)) {
              const audioBuffer = fs.readFileSync(audioPath);
              await nazu.sendMessage(from, {
                audio: audioBuffer,
                mimetype: 'audio/mpeg',
                ptt: false
              }, {
                quoted: info
              }).then(async () => {
                // Depois envia o menu
                await sendInteractiveMenu();
              });
            } else {
              // Se não tem áudio válido, envia só o menu
              await sendInteractiveMenu();
            }
          } else {
            // Se áudio não está ativo, envia só o menu
            await sendInteractiveMenu();
          }
        } catch (error) {
          console.error('Erro ao enviar menu:', error);
          const customDesign = getMenuDesignWithDefaults(nomebot, pushname);
          const menuText = await menu(prefix, nomebot, pushname, customDesign);
          await reply(`${menuText}\n\n⚠️ *Nota*: Ocorreu um erro ao carregar a mídia do menu.`);
        }
        break;
````

### Funções vinculadas

- [isGroupCustomizationEnabled — start/dados/src/utils/database.js:3083](../funcoes/F01351.md)
- [getGroupCustomization — start/dados/src/utils/database.js:3095](../funcoes/F01353.md)
- [getCachedMenuMediaBuffer — index.js:46](../funcoes/F00002.md)
- [getMenuDesignWithDefaults — start/dados/src/utils/database.js:2811](../funcoes/F01340.md)
- [getMenuLerMaisText — start/dados/src/utils/database.js:3222](../funcoes/F01368.md)
- [prepareCachedMenuMedia — index.js:60](../funcoes/F00003.md)
- [isMenuAudioEnabled — start/dados/src/utils/database.js:3160](../funcoes/F01360.md)
- [getMenuAudioPath — start/dados/src/utils/database.js:3165](../funcoes/F01361.md)
- [sendInteractiveMenu — index.js:21815](../funcoes/F00118.md)
- [menu — start/dados/src/menus/menu.js:1](../funcoes/F01697.md)
- [loadGroupCustomization — start/dados/src/utils/database.js:3074](../funcoes/F01349.md)
- [loadMenuDesign — start/dados/src/utils/database.js:2771](../funcoes/F01338.md)
- [isMenuLerMaisEnabled — start/dados/src/utils/database.js:3210](../funcoes/F01366.md)
- [loadMenuAudio — start/dados/src/utils/database.js:3151](../funcoes/F01358.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [loadMenuLerMais — start/dados/src/utils/database.js:3201](../funcoes/F01364.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.existsSync`, `menus.menuPrincipal`, `console.error`, `menuPreparedMediaCache.clear`, `fs.readFileSync`, `nazu.sendMessage(from, {
                audio: audioBuffer,
                mimetype: 'audio/mpeg',
                ptt: false
              }, {
                quoted: info
              }).then`


# C0297 — !alteradores

---
**Comando(s):** `!alteradores` / `!menualterador` / `!menualteradores` / `!changersmenu` / `!changers`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:21886 — `sendMenuWithMedia`:

````javascript
sendMenuWithMedia('alteradores', menuAlterador)
````

Envio em index.js:21889 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao carregar o menu de alteradores")
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendMenuWithMedia('alteradores', menuAlterador)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:21880](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:21880>) até linha 21891.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'alteradores':
      case 'menualterador':
      case 'menualteradores':
      case 'changersmenu':
      case 'changers':
        try {
          await sendMenuWithMedia('alteradores', menuAlterador);
        } catch (error) {
          console.error('Erro ao enviar menu de alteradores:', error);
          await reply("❌ Ocorreu um erro ao carregar o menu de alteradores");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0298 — !menuia

---
**Comando(s):** `!menuia` / `!aimenu` / `!menuias`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:21896 — `sendMenuWithMedia`:

````javascript
sendMenuWithMedia('ia', menuIa)
````

Envio em index.js:21899 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao carregar o menu de IA")
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendMenuWithMedia('ia', menuIa)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:21892](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:21892>) até linha 21901.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'menuia':
      case 'aimenu':
      case 'menuias':
        try {
          await sendMenuWithMedia('ia', menuIa);
        } catch (error) {
          console.error('Erro ao enviar menu de IA:', error);
          await reply("❌ Ocorreu um erro ao carregar o menu de IA");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0299 — !menumlbb

---
**Comando(s):** `!menumlbb` / `!mlbb` / `!mlbbmenu`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:21906 — `sendMenuWithMedia`:

````javascript
sendMenuWithMedia('mlbb', menumlbb)
````

Envio em index.js:21909 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao carregar o menu de mlbb")
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendMenuWithMedia('mlbb', menumlbb)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:21902](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:21902>) até linha 21911.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'menumlbb':
      case 'mlbb':
      case 'mlbbmenu':
        try {
          await sendMenuWithMedia('mlbb', menumlbb);
        } catch (error) {
          console.error('Erro ao enviar menu de mlbb:', error);
          await reply("❌ Ocorreu um erro ao carregar o menu de mlbb");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0300 — !menutinder

---
**Comando(s):** `!menutinder` / `!tinder` / `!tindermenu`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:21916 — `sendMenuWithMedia`:

````javascript
sendMenuWithMedia('tinder', menutinder)
````

Envio em index.js:21919 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao carregar o menu de tinder")
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendMenuWithMedia('tinder', menutinder)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:21912](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:21912>) até linha 21921.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'menutinder':
      case 'tinder':
      case 'tindermenu':
        try {
          await sendMenuWithMedia('tinder', menutinder);
        } catch (error) {
          console.error('Erro ao enviar menu de tinder:', error);
          await reply("❌ Ocorreu um erro ao carregar o menu de tinder");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`
