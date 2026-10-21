# Catálogo — C0451 a C0500

Parte do inventário estático. Consulte README e REGRAS-GLOBAIS antes de interpretar permissões e condições.

# C0451 — !antistatus

---
**Comando(s):** `!antistatus`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:28431 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:28432 — `reply`:

````javascript
reply("Você precisa ser adm 💔")
````

Envio em index.js:28433 — `reply`:

````javascript
reply("Eu preciso ser adm para isso 💔")
````

Envio em index.js:28437 — `reply`:

````javascript
reply(`✅ Anti Status ${groupData.antistatus ? 'ativado' : 'desativado'}!`)
````

Envio em index.js:28440 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
28431: se (!isGroup)
28432: se (!isGroupAdmin)
28433: se (!isBotAdmin)
````
Barreiras locais de papel/contexto:

index.js:28431
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

index.js:28432
````javascript
if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
````

index.js:28433
````javascript
if (!isBotAdmin) return reply("Eu preciso ser adm para isso 💔");
````

**Local:** [index.js:28429](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28429>) até linha 28442.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'antistatus':
        try {
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
          if (!isBotAdmin) return reply("Eu preciso ser adm para isso 💔");

          groupData.antistatus = !groupData.antistatus;
          fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
          await reply(`✅ Anti Status ${groupData.antistatus ? 'ativado' : 'desativado'}!`);
        } catch (e) {
          console.error(e);
          await reply("Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0452 — !antidelete

---
**Comando(s):** `!antidelete`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:28445 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:28446 — `reply`:

````javascript
reply("Você precisa ser adm 💔")
````

Envio em index.js:28447 — `reply`:

````javascript
reply("Eu preciso ser adm para isso 💔")
````

Envio em index.js:28451 — `reply`:

````javascript
reply(`✅ Antidelete ${groupData.antidel ? 'ativado' : 'desativado'}!`)
````

Envio em index.js:28454 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
28445: se (!isGroup)
28446: se (!isGroupAdmin)
28447: se (!isBotAdmin)
````
Barreiras locais de papel/contexto:

index.js:28445
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

index.js:28446
````javascript
if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
````

index.js:28447
````javascript
if (!isBotAdmin) return reply("Eu preciso ser adm para isso 💔");
````

**Local:** [index.js:28443](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28443>) até linha 28456.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'antidelete':
        try {
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
          if (!isBotAdmin) return reply("Eu preciso ser adm para isso 💔");
          
          groupData.antidel = !groupData.antidel;
          fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
          await reply(`✅ Antidelete ${groupData.antidel ? 'ativado' : 'desativado'}!`);
        } catch (e) {
          console.error(e);
          await reply("Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0453 — !autodl

---
**Comando(s):** `!autodl` / `!autodown`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:28460 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:28461 — `reply`:

````javascript
reply("Você precisa ser adm 💔")
````

Envio em index.js:28480 — `reply`:

````javascript
reply(statusMsg)
````

Envio em index.js:28483 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 28466:
````javascript
platforms = [
            '🎥 YouTube',
            '📱 TikTok', 
            '📸 Instagram',
            '📘 Facebook',
            '📌 Pinterest',
            '🎵 Spotify',
            '🔊 SoundCloud'
          ]
````

Linha 28476:
````javascript
statusMsg = groupData.autodl 
            ? `✅ *AutoDL Ativado!*\n\n📥 Links das seguintes plataformas serão baixados automaticamente:\n\n${platforms.join('\n')}\n\n💡 Basta enviar o link que eu baixo para você!`
            : `❌ *AutoDL Desativado*\n\n⏸️ Links não serão mais baixados automaticamente.`
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
28460: se (!isGroup)
28461: se (!isGroupAdmin)
````
Barreiras locais de papel/contexto:

index.js:28460
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

index.js:28461
````javascript
if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
````

**Local:** [index.js:28457](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28457>) até linha 28485.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'autodl':
      case 'autodown':
        try {
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
          
          groupData.autodl = !groupData.autodl;
          fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
          
          const platforms = [
            '🎥 YouTube',
            '📱 TikTok', 
            '📸 Instagram',
            '📘 Facebook',
            '📌 Pinterest',
            '🎵 Spotify',
            '🔊 SoundCloud'
          ];
          
          const statusMsg = groupData.autodl 
            ? `✅ *AutoDL Ativado!*\n\n📥 Links das seguintes plataformas serão baixados automaticamente:\n\n${platforms.join('\n')}\n\n💡 Basta enviar o link que eu baixo para você!`
            : `❌ *AutoDL Desativado*\n\n⏸️ Links não serão mais baixados automaticamente.`;
          
          await reply(statusMsg);
        } catch (e) {
          console.error(e);
          await reply("Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.writeFileSync`, `JSON.stringify`, `platforms.join`, `console.error`


# C0454 — !antidoc

---
**Comando(s):** `!antidoc`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:28488 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:28489 — `reply`:

````javascript
reply("Você precisa ser adm 💔")
````

Envio em index.js:28490 — `reply`:

````javascript
reply("Eu preciso ser adm para isso 💔")
````

Envio em index.js:28494 — `reply`:

````javascript
reply(`✅ Antidoc ${groupData.antidoc ? 'ativado' : 'desativado'}! Documentos enviados resultarão em banimento.`)
````

Envio em index.js:28497 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
28488: se (!isGroup)
28489: se (!isGroupAdmin)
28490: se (!isBotAdmin)
````
Barreiras locais de papel/contexto:

index.js:28488
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

index.js:28489
````javascript
if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
````

index.js:28490
````javascript
if (!isBotAdmin) return reply("Eu preciso ser adm para isso 💔");
````

**Local:** [index.js:28486](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28486>) até linha 28499.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'antidoc':
        try {
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
          if (!isBotAdmin) return reply("Eu preciso ser adm para isso 💔");
          
          groupData.antidoc = !groupData.antidoc;
          fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
          await reply(`✅ Antidoc ${groupData.antidoc ? 'ativado' : 'desativado'}! Documentos enviados resultarão em banimento.`);
        } catch (e) {
          console.error(e);
          await reply("Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0455 — !limitmessage

---
**Comando(s):** `!limitmessage`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem usar este comando 🚫");
````


**Resposta:**

Envio em index.js:28502 — `reply`:

````javascript
reply("Este comando só funciona em grupos 💔")
````

Envio em index.js:28503 — `reply`:

````javascript
reply("Apenas administradores podem usar este comando 🚫")
````

Envio em index.js:28505 — `reply`:

````javascript
reply(`📝 Configure o limite de mensagens! Exemplo: ${prefix}limitmessage 5 1m ban\n` + `Formato: ${prefix}limitmessage <quantidade> <tempo> <ação>\n` + `Tempo: s (segundos), m (minutos), h (horas)\n` + `Ação: ban (banimento direto) ou adv (advertências)`)
````

Envio em index.js:28508 — `reply`:

````javascript
reply("  ❌ Formato inválido! Use: " + `${prefix}limitmessage <quantidade> <tempo> <ação>`)
````

Envio em index.js:28514 — `reply`:

````javascript
reply("❌ Ação inválida! Use 'ban' para banimento direto ou 'adv' para advertências.")
````

Envio em index.js:28519 — `reply`:

````javascript
reply("❌ Tempo inválido! Use formatos como 20s, 1m ou 2h.")
````

Envio em index.js:28531 — `reply`:

````javascript
reply("❌ Quantidade de mensagens deve ser um número positivo!")
````

Envio em index.js:28544 — `reply`:

````javascript
reply(`✅ Limite de mensagens configurado: ${limit} mensagens a cada ${timeInput} com ${actionText}!`)
````

Envio em index.js:28547 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 28510:
````javascript
limit = parseInt(args[0])
````

Linha 28511:
````javascript
timeInput = args[1].toLowerCase()
````

Linha 28512:
````javascript
action = args[2].toLowerCase()
````

Linha 28543:
````javascript
actionText = action === 'ban' ? 'banimento direto' : 'advertências (ban após 3)'
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
28502: se (!isGroup)
28503: se (!isGroupAdmin)
28504: se (!q)
28507: se (args.length !== 3)
28513: se (!['ban', 'adv'].includes(action))
28518: se (!timeMatch)
28523: se (timeUnit === 's')
28525: se (timeUnit === 'm')
28527: se (timeUnit === 'h')
28530: se (isNaN(limit) || limit <= 0)
````
Barreiras locais de papel/contexto:

index.js:28502
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos 💔");
````

index.js:28503
````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem usar este comando 🚫");
````

**Local:** [index.js:28500](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28500>) até linha 28549.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'limitmessage':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos 💔");
          if (!isGroupAdmin) return reply("Apenas administradores podem usar este comando 🚫");
          if (!q) {
            return reply(`📝 Configure o limite de mensagens! Exemplo: ${prefix}limitmessage 5 1m ban\n` + `Formato: ${prefix}limitmessage <quantidade> <tempo> <ação>\n` + `Tempo: s (segundos), m (minutos), h (horas)\n` + `Ação: ban (banimento direto) ou adv (advertências)`);
          }
          if (args.length !== 3) {
            return reply("  ❌ Formato inválido! Use: " + `${prefix}limitmessage <quantidade> <tempo> <ação>`);
          }
          const limit = parseInt(args[0]);
          const timeInput = args[1].toLowerCase();
          const action = args[2].toLowerCase();
          if (!['ban', 'adv'].includes(action)) {
            return reply("❌ Ação inválida! Use 'ban' para banimento direto ou 'adv' para advertências.");
          }
          let intervalSeconds;
          const timeMatch = timeInput.match(/^(\d+)(s|m|h)$/);
          if (!timeMatch) {
            return reply("❌ Tempo inválido! Use formatos como 20s, 1m ou 2h.");
          }
          const timeValue = parseInt(timeMatch[1]);
          const timeUnit = timeMatch[2];
          if (timeUnit === 's') {
            intervalSeconds = timeValue;
          } else if (timeUnit === 'm') {
            intervalSeconds = timeValue * 60;
          } else if (timeUnit === 'h') {
            intervalSeconds = timeValue * 3600;
          }
          if (isNaN(limit) || limit <= 0) {
            return reply("❌ Quantidade de mensagens deve ser um número positivo!");
          }
          
          groupData.messageLimit = {
            enabled: true,
            limit: limit,
            interval: intervalSeconds,
            action: action,
            warnings: groupData.messageLimit?.warnings || {},
            users: groupData.messageLimit?.users || {}
          };
          fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
          const actionText = action === 'ban' ? 'banimento direto' : 'advertências (ban após 3)';
          await reply(`✅ Limite de mensagens configurado: ${limit} mensagens a cada ${timeInput} com ${actionText}!`);
        } catch (e) {
          console.error('Erro no comando limitmessage:', e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`parseInt`, `args[1].toLowerCase`, `args[2].toLowerCase`, `['ban', 'adv'].includes`, `timeInput.match`, `isNaN`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0456 — !dellimitmessage

---
**Comando(s):** `!dellimitmessage`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem usar este comando 🚫");
````


**Resposta:**

Envio em index.js:28552 — `reply`:

````javascript
reply("Este comando só funciona em grupos 💔")
````

Envio em index.js:28553 — `reply`:

````javascript
reply("Apenas administradores podem usar este comando 🚫")
````

Envio em index.js:28555 — `reply`:

````javascript
reply("📴 O limite de mensagens não está ativo neste grupo.")
````

Envio em index.js:28559 — `reply`:

````javascript
reply("🗑️ Sistema de limite de mensagens desativado com sucesso!")
````

Envio em index.js:28562 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
28552: se (!isGroup)
28553: se (!isGroupAdmin)
28554: se (!groupData.messageLimit?.enabled)
````
Barreiras locais de papel/contexto:

index.js:28552
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos 💔");
````

index.js:28553
````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem usar este comando 🚫");
````

**Local:** [index.js:28550](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28550>) até linha 28564.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'dellimitmessage':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos 💔");
          if (!isGroupAdmin) return reply("Apenas administradores podem usar este comando 🚫");
          if (!groupData.messageLimit?.enabled) {
            return reply("📴 O limite de mensagens não está ativo neste grupo.");
          }
          delete groupData.messageLimit;
          fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
          await reply("🗑️ Sistema de limite de mensagens desativado com sucesso!");
        } catch (e) {
          console.error('Erro no comando dellimitmessage:', e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0457 — !setprefix

---
**Comando(s):** `!setprefix`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem alterar o prefixo.");
````


**Resposta:**

Envio em index.js:28567 — `reply`:

````javascript
reply("Este comando só funciona em grupos.")
````

Envio em index.js:28568 — `reply`:

````javascript
reply("Apenas administradores podem alterar o prefixo.")
````

Envio em index.js:28569 — `reply`:

````javascript
reply(`Por favor, forneça o novo prefixo. Exemplo: ${groupPrefix}setprefix !`)
````

Envio em index.js:28575 — `reply`:

````javascript
reply(`⚠️ O símbolo "$" é reservado e não pode ser usado como prefixo.\n✅ Prefixo alterado automaticamente para "/" neste grupo!`)
````

Envio em index.js:28579 — `reply`:

````javascript
reply("🤔 O prefixo deve ter no máximo 1 digito.")
````

Envio em index.js:28582 — `reply`:

````javascript
reply("🤔 O prefixo não pode conter espaços.")
````

Envio em index.js:28590 — `reply`:

````javascript
reply(`✅ Prefixo do bot alterado para "${newPrefix}" neste grupo!`)
````

Envio em index.js:28594 — `reply`:

````javascript
reply("Ocorreu um erro ao alterar o prefixo 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 28570:
````javascript
newPrefix = q.trim()
````

Linha 28574:
````javascript
newPrefix = '/'
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
28567: se (!isGroup)
28568: se (!isGroupAdmin)
28569: se (!q)
28573: se (newPrefix === '$')
28578: se (newPrefix.length > 1)
28581: se (newPrefix.includes(' '))
28589: se (newPrefix !== '/')
````
Barreiras locais de papel/contexto:

index.js:28567
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos.");
````

index.js:28568
````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem alterar o prefixo.");
````

**Local:** [index.js:28565](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28565>) até linha 28596.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'setprefix':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos.");
          if (!isGroupAdmin) return reply("Apenas administradores podem alterar o prefixo.");
          if (!q) return reply(`Por favor, forneça o novo prefixo. Exemplo: ${groupPrefix}setprefix !`);
          let newPrefix = q.trim();
          
          // Bloqueia o uso de $ como prefixo e converte automaticamente para /
          if (newPrefix === '$') {
            newPrefix = '/';
            await reply(`⚠️ O símbolo "$" é reservado e não pode ser usado como prefixo.\n✅ Prefixo alterado automaticamente para "/" neste grupo!`);
          }
          
          if (newPrefix.length > 1) {
            return reply("🤔 O prefixo deve ter no máximo 1 digito.");
          }
          if (newPrefix.includes(' ')) {
            return reply("🤔 O prefixo não pode conter espaços.");
          }
          
          groupData.customPrefix = newPrefix;
          fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
          
          // Se não foi convertido, envia mensagem normal
          if (newPrefix !== '/') {
            await reply(`✅ Prefixo do bot alterado para "${newPrefix}" neste grupo!`);
          }
        } catch (e) {
          console.error('Erro no comando setprefix:', e);
          await reply("Ocorreu um erro ao alterar o prefixo 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim`, `newPrefix.includes`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0458 — !antiflood

---
**Comando(s):** `!antiflood`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:28599 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:28600 — `reply`:

````javascript
reply("Você precisa ser adm 💔")
````

Envio em index.js:28601 — `reply`:

````javascript
reply(`Digite o intervalo em segundos ou "off" para desativar.\nExemplo: ` + prefix + `antiflood 5`)
````

Envio em index.js:28610 — `reply`:

````javascript
reply('Intervalo inválido! Use um número maior que 0 ou "off".')
````

Envio em index.js:28615 — `reply`:

````javascript
reply(`✅ Antiflood ${antifloodData[from].enabled ? `ativado com intervalo de ${antifloodData[from].interval} segundos` : 'desativado'}!`)
````

Envio em index.js:28618 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 28609:
````javascript
interval = parseInt(q)
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
28599: se (!isGroup)
28600: se (!isGroupAdmin)
28601: se (!q)
28605: se (q.toLowerCase() === 'off')
28610: se (isNaN(interval) || interval < 1)
````
Barreiras locais de papel/contexto:

index.js:28599
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

index.js:28600
````javascript
if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
````

**Local:** [index.js:28597](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28597>) até linha 28620.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'antiflood':
        try {
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
          if (!q) return reply(`Digite o intervalo em segundos ou "off" para desativar.\nExemplo: ` + prefix + `antiflood 5`);
          antifloodData[from] = antifloodData[from] || {
            users: {}
          };
          if (q.toLowerCase() === 'off') {
            antifloodData[from].enabled = false;
            delete antifloodData[from].interval;
          } else {
            const interval = parseInt(q);
            if (isNaN(interval) || interval < 1) return reply('Intervalo inválido! Use um número maior que 0 ou "off".');
            antifloodData[from].enabled = true;
            antifloodData[from].interval = interval;
          }
          fs.writeFileSync(pathz.join(DATABASE_DIR, 'antiflood.json'), JSON.stringify(antifloodData, null, 2));
          await reply(`✅ Antiflood ${antifloodData[from].enabled ? `ativado com intervalo de ${antifloodData[from].interval} segundos` : 'desativado'}!`);
        } catch (e) {
          console.error(e);
          await reply("Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.toLowerCase`, `parseInt`, `isNaN`, `fs.writeFileSync`, `pathz.join`, `JSON.stringify`, `console.error`


# C0459 — !antispamcmd

---
**Comando(s):** `!antispamcmd`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply('Somente o dono pode usar este comando.');
````


**Resposta:**

Envio em index.js:28623 — `reply`:

````javascript
reply('Somente o dono pode usar este comando.')
````

Envio em index.js:28633 — `reply`:

````javascript
reply(usage)
````

Envio em index.js:28640 — `reply`:

````javascript
reply(`🛡️ AntiSpam Global: ${enabled}
• Limite: ${limit} cmds
• Janela: ${interval}s
• Bloqueio: ${Math.floor(block/60)}m
• Bloqueados agora: ${blockedNow}`)
````

Envio em index.js:28649 — `reply`:

````javascript
reply('✅ AntiSpam Global desativado.')
````

Envio em index.js:28656 — `reply`:

````javascript
reply('Valores inválidos. ' + usage)
````

Envio em index.js:28665 — `reply`:

````javascript
reply(`✅ AntiSpam Global ativado!
• Limite: ${limit} cmds em ${interval}s
• Bloqueio: ${Math.floor(block/60)} min`)
````

Envio em index.js:28669 — `reply`:

````javascript
reply('Opção inválida.\n' + usage)
````

Envio em index.js:28672 — `reply`:

````javascript
reply('Ocorreu um erro ao configurar o AntiSpam.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 28625:
````javascript
cfg = antiSpamGlobal || {}
````

Linha 28626:
````javascript
usage = `Uso:
${prefix}antispamcmd on <limite> <intervalo_s> <bloqueio_s>
${prefix}antispamcmd off
${prefix}antispamcmd status
Exemplos:
• ${prefix}antispamcmd on 5 10 600
• ${prefix}antispamcmd off`
````

Linha 28634:
````javascript
parts = q.trim().split(/\s+/)
````

Linha 28637:
````javascript
enabled = cfg.enabled ? '✅ ON' : '❌ OFF'
````

Linha 28638:
````javascript
limit = cfg.limit || 5
````

Linha 28638:
````javascript
interval = cfg.interval || 10
````

Linha 28638:
````javascript
block = cfg.blockTime || 600
````

Linha 28639:
````javascript
blockedNow = Object.values(cfg.blocks||{}).filter(b=>Date.now() < (b.until||0)).length
````

Linha 28652:
````javascript
limit = parseInt(parts[1])
````

Linha 28653:
````javascript
interval = parseInt(parts[2])
````

Linha 28654:
````javascript
block = parseInt(parts[3])
````



### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
28623: se (!isOwner)
28633: se (!q)
28636: se (sub === 'status')
28646: se (sub === 'off')
28651: se (sub === 'on')
28655: se ([limit, interval, block].some(v => isNaN(v) || v <= 0))
````
Barreiras locais de papel/contexto:

index.js:28623
````javascript
if (!isOwner) return reply('Somente o dono pode usar este comando.');
````

**Local:** [index.js:28621](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28621>) até linha 28674.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'antispamcmd':
        try {
          if (!isOwner) return reply('Somente o dono pode usar este comando.');
          const filePath = DATABASE_DIR + '/antispam.json';
          const cfg = antiSpamGlobal || {};
          const usage = `Uso:
${prefix}antispamcmd on <limite> <intervalo_s> <bloqueio_s>
${prefix}antispamcmd off
${prefix}antispamcmd status
Exemplos:
• ${prefix}antispamcmd on 5 10 600
• ${prefix}antispamcmd off`;
          if (!q) return reply(usage);
          const parts = q.trim().split(/\s+/);
          const sub = parts[0].toLowerCase();
          if (sub === 'status') {
            const enabled = cfg.enabled ? '✅ ON' : '❌ OFF';
            const limit = cfg.limit || 5; const interval = cfg.interval || 10; const block = cfg.blockTime || 600;
            const blockedNow = Object.values(cfg.blocks||{}).filter(b=>Date.now() < (b.until||0)).length;
            return reply(`🛡️ AntiSpam Global: ${enabled}
• Limite: ${limit} cmds
• Janela: ${interval}s
• Bloqueio: ${Math.floor(block/60)}m
• Bloqueados agora: ${blockedNow}`);
          }
          if (sub === 'off') {
            cfg.enabled = false;
            writeJsonFile(filePath, cfg);
            return reply('✅ AntiSpam Global desativado.');
          }
          if (sub === 'on') {
            const limit = parseInt(parts[1]);
            const interval = parseInt(parts[2]);
            const block = parseInt(parts[3]);
            if ([limit, interval, block].some(v => isNaN(v) || v <= 0)) {
              return reply('Valores inválidos. ' + usage);
            }
            cfg.enabled = true;
            cfg.limit = limit;
            cfg.interval = interval;
            cfg.blockTime = block;
            cfg.users = cfg.users || {};
            cfg.blocks = cfg.blocks || {};
            writeJsonFile(filePath, cfg);
            return reply(`✅ AntiSpam Global ativado!
• Limite: ${limit} cmds em ${interval}s
• Bloqueio: ${Math.floor(block/60)} min`);
          }
          return reply('Opção inválida.\n' + usage);
        } catch (e) {
          console.error('Erro em antispamcmd:', e);
          await reply('Ocorreu um erro ao configurar o AntiSpam.');
        }
        break;
````

### Funções vinculadas

- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim().split`, `q.trim`, `parts[0].toLowerCase`, `Object.values(cfg.blocks||{}).filter`, `Object.values`, `Date.now`, `Math.floor`, `parseInt`, `[limit, interval, block].some`, `isNaN`, `console.error`


# C0460 — !antiloc

---
**Comando(s):** `!antiloc`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:28677 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:28678 — `reply`:

````javascript
reply("Você precisa ser adm 💔")
````

Envio em index.js:28679 — `reply`:

````javascript
reply("Eu preciso ser adm para isso 💔")
````

Envio em index.js:28687 — `reply`:

````javascript
reply(`✅ Antiloc ${groupData.antiloc ? 'ativado' : 'desativado'}! Localizações enviadas resultarão em banimento.`)
````

Envio em index.js:28690 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````



### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
28677: se (!isGroup)
28678: se (!isGroupAdmin)
28679: se (!isBotAdmin)
28684: se (isGroup)
````
Barreiras locais de papel/contexto:

index.js:28677
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

index.js:28678
````javascript
if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
````

index.js:28679
````javascript
if (!isBotAdmin) return reply("Eu preciso ser adm para isso 💔");
````

**Local:** [index.js:28675](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28675>) até linha 28692.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'antiloc':
        try {
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
          if (!isBotAdmin) return reply("Eu preciso ser adm para isso 💔");
          
          groupData.antiloc = !groupData.antiloc;
          writeJsonFile(groupFile, groupData);
  // Otimização: Invalida cache quando groupData é salvo
  if (isGroup) {
    optimizer.invalidateGroup(from);
  }
          await reply(`✅ Antiloc ${groupData.antiloc ? 'ativado' : 'desativado'}! Localizações enviadas resultarão em banimento.`);
        } catch (e) {
          console.error(e);
          await reply("Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`optimizer.invalidateGroup`, `console.error`


# C0461 — !modobrincadeira

---
**Comando(s):** `!modobrincadeira` / `!modobrincadeiras` / `!modobn` / `!gamemode`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:28698 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:28699 — `reply`:

````javascript
reply("você precisa ser adm 💔")
````

Envio em index.js:28710 — `reply`:

````javascript
reply('🎉 *Modo de Brincadeiras ativado!* Agora o grupo está no modo de brincadeiras. Divirta-se!')
````

Envio em index.js:28712 — `reply`:

````javascript
reply('⚠️ *Modo de Brincadeiras desativado!* O grupo não está mais no modo de brincadeiras.')
````

Envio em index.js:28716 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````



### Retorno de buildGroupFilePath — [index.js:904](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:904>)

### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
28698: se (!isGroup)
28699: se (!isGroupAdmin)
28701: se (!groupData.modobrincadeira || groupData.modobrincadeira === undefined)
28709: se (groupData.modobrincadeira)
````
Barreiras locais de papel/contexto:

index.js:28698
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:28699
````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````

**Local:** [index.js:28693](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28693>) até linha 28718.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'modobrincadeira':
      case 'modobrincadeiras':
      case 'modobn':
      case 'gamemode':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("você precisa ser adm 💔");
          const groupFilePath = buildGroupFilePath(from);
          if (!groupData.modobrincadeira || groupData.modobrincadeira === undefined) {
            
            groupData.modobrincadeira = true;
          } else {
            
            groupData.modobrincadeira = !groupData.modobrincadeira;
          }
          writeJsonFile(groupFilePath, groupData);
          if (groupData.modobrincadeira) {
            await reply('🎉 *Modo de Brincadeiras ativado!* Agora o grupo está no modo de brincadeiras. Divirta-se!');
          } else {
            await reply('⚠️ *Modo de Brincadeiras desativado!* O grupo não está mais no modo de brincadeiras.');
          }
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)
- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0462 — !bemvindo

---
**Comando(s):** `!bemvindo` / `!bv` / `!boasvindas` / `!welcome`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:28724 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:28725 — `reply`:

````javascript
reply("você precisa ser adm 💔")
````

Envio em index.js:28736 — `reply`:

````javascript
reply(`✅ *Boas-vindas ativadas!* Agora, novos membros serão recebidos com uma mensagem personalizada.\n📝 Para configurar a mensagem, use: *${prefixo}legendabv*`)
````

Envio em index.js:28738 — `reply`:

````javascript
reply('⚠️ *Boas-vindas desativadas!* O grupo não enviará mais mensagens para novos membros.')
````

Envio em index.js:28742 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````



### Retorno de buildGroupFilePath — [index.js:904](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:904>)

### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
28724: se (!isGroup)
28725: se (!isGroupAdmin)
28727: se (!groupData.bemvindo || groupData.bemvindo === undefined)
28735: se (groupData.bemvindo)
````
Barreiras locais de papel/contexto:

index.js:28724
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:28725
````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````

**Local:** [index.js:28719](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28719>) até linha 28744.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'bemvindo':
      case 'bv':
      case 'boasvindas':
      case 'welcome':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("você precisa ser adm 💔");
          const groupFilePath = buildGroupFilePath(from);
          if (!groupData.bemvindo || groupData.bemvindo === undefined) {
            
            groupData.bemvindo = true;
          } else {
            
            groupData.bemvindo = !groupData.bemvindo;
          }
          writeJsonFile(groupFilePath, groupData);
          if (groupData.bemvindo) {
            await reply(`✅ *Boas-vindas ativadas!* Agora, novos membros serão recebidos com uma mensagem personalizada.\n📝 Para configurar a mensagem, use: *${prefixo}legendabv*`);
          } else {
            await reply('⚠️ *Boas-vindas desativadas!* O grupo não enviará mais mensagens para novos membros.');
          }
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)
- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0463 — !modoindicacao

---
**Comando(s):** `!modoindicacao` / `!modoindicação` / `!modoindicaçao` / `!modoindicacoes`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("❌ Apenas administradores do grupo podem usar este comando!");
````


**Resposta:**

Envio em index.js:28752 — `reply`:

````javascript
reply("❌ Este comando só pode ser usado em grupos!")
````

Envio em index.js:28753 — `reply`:

````javascript
reply("❌ Apenas administradores do grupo podem usar este comando!")
````

Envio em index.js:28767 — `reply`:

````javascript
reply(`✅ *Modo de Indicações ATIVADO!* 🎉\n\n📢 Agora novos membros receberão a mensagem de boas-vindas com o seu código de indicação individual.\n\n📝 Para personalizar a mensagem, use: *${prefix}legendaindicacao <texto>*\n🖼️ Para definir uma imagem, use: *${prefix}fotoindicacao*`)
````

Envio em index.js:28769 — `reply`:

````javascript
reply('⚠️ *Modo de Indicações DESATIVADO!* O sistema de indicações foi pausado neste grupo.')
````

Envio em index.js:28773 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao alterar o modo de indicação.")
````



### Retorno de buildGroupFilePath — [index.js:904](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:904>)

### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
28752: se (!isGroup)
28753: se (!isGroupAdmin)
28756: se (!groupData.modoindicacao || groupData.modoindicacao === undefined)
28762: se (typeof optimizer !== 'undefined' && optimizer.invalidateGroup)
28766: se (groupData.modoindicacao)
````
Barreiras locais de papel/contexto:

index.js:28752
````javascript
if (!isGroup) return reply("❌ Este comando só pode ser usado em grupos!");
````

index.js:28753
````javascript
if (!isGroupAdmin) return reply("❌ Apenas administradores do grupo podem usar este comando!");
````

**Local:** [index.js:28747](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28747>) até linha 28775.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'modoindicacao':
      case 'modoindicação':
      case 'modoindicaçao':
      case 'modoindicacoes':
        try {
          if (!isGroup) return reply("❌ Este comando só pode ser usado em grupos!");
          if (!isGroupAdmin) return reply("❌ Apenas administradores do grupo podem usar este comando!");

          const groupFilePath = buildGroupFilePath(from);
          if (!groupData.modoindicacao || groupData.modoindicacao === undefined) {
            groupData.modoindicacao = true;
          } else {
            groupData.modoindicacao = !groupData.modoindicacao;
          }
          writeJsonFile(groupFilePath, groupData);
          if (typeof optimizer !== 'undefined' && optimizer.invalidateGroup) {
            optimizer.invalidateGroup(from);
          }

          if (groupData.modoindicacao) {
            await reply(`✅ *Modo de Indicações ATIVADO!* 🎉\n\n📢 Agora novos membros receberão a mensagem de boas-vindas com o seu código de indicação individual.\n\n📝 Para personalizar a mensagem, use: *${prefix}legendaindicacao <texto>*\n🖼️ Para definir uma imagem, use: *${prefix}fotoindicacao*`);
          } else {
            await reply('⚠️ *Modo de Indicações DESATIVADO!* O sistema de indicações foi pausado neste grupo.');
          }
        } catch (e) {
          console.error('Erro no modoindicacao:', e);
          await reply("❌ Ocorreu um erro ao alterar o modo de indicação.");
        }
        break;
````

### Funções vinculadas

- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)
- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`optimizer.invalidateGroup`, `console.error`


# C0464 — !legendaindicacao

---
**Comando(s):** `!legendaindicacao` / `!legendaindicaçao` / `!settextoindicacao` / `!textoindicacao`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("❌ Apenas administradores do grupo podem usar este comando!");
````


**Resposta:**

Envio em index.js:28782 — `reply`:

````javascript
reply("❌ Este comando só pode ser usado em grupos!")
````

Envio em index.js:28783 — `reply`:

````javascript
reply("❌ Apenas administradores do grupo podem usar este comando!")
````

Envio em index.js:28784 — `reply`:

````javascript
reply(`📝 *Como configurar a mensagem inteira de boas-vindas de indicação:*\n\nUse: *${prefix}legendaindicacao <sua mensagem completa>*\n\n📌 *Variáveis disponíveis:*\n• *#user#* ou *#numerodele#* : menciona o novo membro\n• *#codigo#* : código de indicação do novo membro\n• *#nomedogp#* : nome do grupo\n• *#membros#* : número total de membros\n• *#desc#* : descrição do grupo\n\n*Exemplo:*\n${prefix}legendaindicacao Seja bem-vindo(a) #user# ao grupo #nomedogp#! Seu código de indicação exclusivo é: #codigo#. Indique seus amigos!`)
````

Envio em index.js:28793 — `reply`:

````javascript
reply(`✅ *Mensagem de indicação configurada com sucesso!*\n\n📌 *Nova mensagem:*\n"${q}"`)
````

Envio em index.js:28796 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao salvar a mensagem de indicação.")
````



### Retorno de buildGroupFilePath — [index.js:904](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:904>)

### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
28782: se (!isGroup)
28783: se (!isGroupAdmin)
28784: se (!q)
28789: se (typeof optimizer !== 'undefined' && optimizer.invalidateGroup)
````
Barreiras locais de papel/contexto:

index.js:28782
````javascript
if (!isGroup) return reply("❌ Este comando só pode ser usado em grupos!");
````

index.js:28783
````javascript
if (!isGroupAdmin) return reply("❌ Apenas administradores do grupo podem usar este comando!");
````

**Local:** [index.js:28777](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28777>) até linha 28798.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'legendaindicacao':
      case 'legendaindicaçao':
      case 'settextoindicacao':
      case 'textoindicacao':
        try {
          if (!isGroup) return reply("❌ Este comando só pode ser usado em grupos!");
          if (!isGroupAdmin) return reply("❌ Apenas administradores do grupo podem usar este comando!");
          if (!q) return reply(`📝 *Como configurar a mensagem inteira de boas-vindas de indicação:*\n\nUse: *${prefix}legendaindicacao <sua mensagem completa>*\n\n📌 *Variáveis disponíveis:*\n• *#user#* ou *#numerodele#* : menciona o novo membro\n• *#codigo#* : código de indicação do novo membro\n• *#nomedogp#* : nome do grupo\n• *#membros#* : número total de membros\n• *#desc#* : descrição do grupo\n\n*Exemplo:*\n${prefix}legendaindicacao Seja bem-vindo(a) #user# ao grupo #nomedogp#! Seu código de indicação exclusivo é: #codigo#. Indique seus amigos!`);

          const groupFilePath = buildGroupFilePath(from);
          groupData.legendaindicacao = q;
          writeJsonFile(groupFilePath, groupData);
          if (typeof optimizer !== 'undefined' && optimizer.invalidateGroup) {
            optimizer.invalidateGroup(from);
          }

          await reply(`✅ *Mensagem de indicação configurada com sucesso!*\n\n📌 *Nova mensagem:*\n"${q}"`);
        } catch (e) {
          console.error('Erro no legendaindicacao:', e);
          await reply("❌ Ocorreu um erro ao salvar a mensagem de indicação.");
        }
        break;
````

### Funções vinculadas

- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)
- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`optimizer.invalidateGroup`, `console.error`


# C0465 — !fotoindicacao

---
**Comando(s):** `!fotoindicacao` / `!setfotoindicacao` / `!welcomeimgindicacao`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("❌ Apenas administradores do grupo podem usar este comando!");
````


**Resposta:**

Envio em index.js:28804 — `reply`:

````javascript
reply("❌ Este comando só pode ser usado em grupos!")
````

Envio em index.js:28805 — `reply`:

````javascript
reply("❌ Apenas administradores do grupo podem usar este comando!")
````

Envio em index.js:28815 — `reply`:

````javascript
reply('✅ Foto de indicação configurada para enviar a foto de perfil do membro que entrar!')
````

Envio em index.js:28828 — `reply`:

````javascript
reply('✅ Foto de indicação salva localmente com sucesso!')
````

Envio em index.js:28830 — `reply`:

````javascript
reply(`❌ Envie/marque uma imagem ou use *${prefix}fotoindicacao perfil* para enviar a foto de perfil da pessoa que entrar.`)
````

Envio em index.js:28834 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao salvar a imagem de indicação.")
````



### Retorno de buildGroupFilePath — [index.js:904](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:904>)

### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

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

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
28804: se (!isGroup)
28805: se (!isGroupAdmin)
28811: se (modosPerfil.includes(modoPerfil))
28814: se (typeof optimizer !== 'undefined' && optimizer.invalidateGroup)
28816: se (isQuotedImage || isImage)
28827: se (typeof optimizer !== 'undefined' && optimizer.invalidateGroup)
````
Barreiras locais de papel/contexto:

index.js:28804
````javascript
if (!isGroup) return reply("❌ Este comando só pode ser usado em grupos!");
````

index.js:28805
````javascript
if (!isGroupAdmin) return reply("❌ Apenas administradores do grupo podem usar este comando!");
````

**Local:** [index.js:28800](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28800>) até linha 28836.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'fotoindicacao':
      case 'setfotoindicacao':
      case 'welcomeimgindicacao':
        try {
          if (!isGroup) return reply("❌ Este comando só pode ser usado em grupos!");
          if (!isGroupAdmin) return reply("❌ Apenas administradores do grupo podem usar este comando!");

          const modoPerfil = q.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
          const modosPerfil = ['perfil', 'profile', 'avatar', 'foto', 'fotoperfil', 'pp'];

          const groupFilePath = buildGroupFilePath(from);
          if (modosPerfil.includes(modoPerfil)) {
            groupData.fotoindicacao = 'perfil';
            writeJsonFile(groupFilePath, groupData);
            if (typeof optimizer !== 'undefined' && optimizer.invalidateGroup) optimizer.invalidateGroup(from);
            await reply('✅ Foto de indicação configurada para enviar a foto de perfil do membro que entrar!');
          } else if (isQuotedImage || isImage) {
            const imgMessage = isQuotedImage ? info.message.extendedTextMessage.contextInfo.quotedMessage.imageMessage : info.message.imageMessage;
            const media = await getFileBuffer(imgMessage, 'image');

            const dir = pathz.join(__dirname, '..', 'midias', 'indicacao');
            fs.mkdirSync(dir, { recursive: true });
            const localPath = pathz.join(dir, `${from}.jpg`);
            fs.writeFileSync(localPath, media);

            groupData.fotoindicacao = 'local';
            writeJsonFile(groupFilePath, groupData);
            if (typeof optimizer !== 'undefined' && optimizer.invalidateGroup) optimizer.invalidateGroup(from);
            await reply('✅ Foto de indicação salva localmente com sucesso!');
          } else {
            await reply(`❌ Envie/marque uma imagem ou use *${prefix}fotoindicacao perfil* para enviar a foto de perfil da pessoa que entrar.`);
          }
        } catch (e) {
          console.error('Erro no fotoindicacao:', e);
          await reply("❌ Ocorreu um erro ao salvar a imagem de indicação.");
        }
        break;
````

### Funções vinculadas

- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)
- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim().toLowerCase().normalize('NFD').replace`, `q.trim().toLowerCase().normalize`, `q.trim().toLowerCase`, `q.trim`, `modosPerfil.includes`, `optimizer.invalidateGroup`, `pathz.join`, `fs.mkdirSync`, `fs.writeFileSync`, `console.error`


# C0466 — !rmfotoindicacao

---
**Comando(s):** `!rmfotoindicacao` / `!delfotoindicacao`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("❌ Apenas administradores do grupo podem usar este comando!");
````


**Resposta:**

Envio em index.js:28841 — `reply`:

````javascript
reply("❌ Este comando só pode ser usado em grupos!")
````

Envio em index.js:28842 — `reply`:

````javascript
reply("❌ Apenas administradores do grupo podem usar este comando!")
````

Envio em index.js:28848 — `reply`:

````javascript
reply('✅ Foto de indicação removida com sucesso! Agora as boas-vindas de indicação serão enviadas apenas em texto.')
````

Envio em index.js:28851 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao remover a imagem de indicação.")
````



### Retorno de buildGroupFilePath — [index.js:904](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:904>)

### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
28841: se (!isGroup)
28842: se (!isGroupAdmin)
28847: se (typeof optimizer !== 'undefined' && optimizer.invalidateGroup)
````
Barreiras locais de papel/contexto:

index.js:28841
````javascript
if (!isGroup) return reply("❌ Este comando só pode ser usado em grupos!");
````

index.js:28842
````javascript
if (!isGroupAdmin) return reply("❌ Apenas administradores do grupo podem usar este comando!");
````

**Local:** [index.js:28838](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28838>) até linha 28853.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'rmfotoindicacao':
      case 'delfotoindicacao':
        try {
          if (!isGroup) return reply("❌ Este comando só pode ser usado em grupos!");
          if (!isGroupAdmin) return reply("❌ Apenas administradores do grupo podem usar este comando!");

          const groupFilePath = buildGroupFilePath(from);
          groupData.fotoindicacao = '';
          writeJsonFile(groupFilePath, groupData);
          if (typeof optimizer !== 'undefined' && optimizer.invalidateGroup) optimizer.invalidateGroup(from);
          await reply('✅ Foto de indicação removida com sucesso! Agora as boas-vindas de indicação serão enviadas apenas em texto.');
        } catch (e) {
          console.error('Erro no rmfotoindicacao:', e);
          await reply("❌ Ocorreu um erro ao remover a imagem de indicação.");
        }
        break;
````

### Funções vinculadas

- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)
- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`optimizer.invalidateGroup`, `console.error`


# C0467 — !meucodigo

---
**Comando(s):** `!meucodigo` / `!cadastrarindicacao` / `!meucodigoindicacao` / `!meucodigoindicaçao`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:28861 — `reply`:

````javascript
reply(`🏷️ *SEU CÓDIGO DE INDICAÇÃO EXCLUSIVO*\n\n📌 *Código:* *${userCode}*\n💡 *Comando:* *!codigo ${userCode}*\n\nO Sistema de Indicações permite que você convide novas pessoas para o grupo. Passe seu código para os seus convidados usarem quando entrarem!`)
````

Envio em index.js:28864 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao buscar seu código de indicação.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 28860:
````javascript
userCode = referralManager.getUserReferralCode(sender)
````



### Retorno de getUserReferralCode — [start/dados/src/utils/referralManager.js:74](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/referralManager.js:74>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 89:
````javascript
return newCode;
````

Montagem dos retornos:

Linha 82:
````javascript
existingCodes = new Set(Object.values(this.codesData.userToCode))
````

Linha 83:
````javascript
newCode = generateUniqueCode(existingCodes)
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:28855](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28855>) até linha 28866.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'meucodigo':
      case 'cadastrarindicacao':
      case 'meucodigoindicacao':
      case 'meucodigoindicaçao':
        try {
          const userCode = referralManager.getUserReferralCode(sender);
          await reply(`🏷️ *SEU CÓDIGO DE INDICAÇÃO EXCLUSIVO*\n\n📌 *Código:* *${userCode}*\n💡 *Comando:* *!codigo ${userCode}*\n\nO Sistema de Indicações permite que você convide novas pessoas para o grupo. Passe seu código para os seus convidados usarem quando entrarem!`);
        } catch (e) {
          console.error('Erro no meucodigo:', e);
          await reply("❌ Ocorreu um erro ao buscar seu código de indicação.");
        }
        break;
````

### Funções vinculadas

- [getUserReferralCode — start/dados/src/utils/referralManager.js:74](../funcoes/F01599.md)
- [normalizeJid — start/dados/src/utils/referralManager.js:39](../funcoes/F01594.md)
- [generateUniqueCode — start/dados/src/utils/referralManager.js:44](../funcoes/F01595.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0468 — !codigo

---
**Comando(s):** `!codigo` / `!indicar` / `!indicacao` / `!indicaçao`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:28873 — `reply`:

````javascript
reply("❌ Este comando só pode ser usado em grupos!")
````

Envio em index.js:28876 — `reply`:

````javascript
reply("⚠️ O modo de indicações não está ativo neste grupo no momento.")
````

Envio em index.js:28881 — `reply`:

````javascript
reply(`🏷️ *SISTEMA DE INDICAÇÕES*\n\n📌 Seu código exclusivo: *${myCode}*\n\nPara registrar uma indicação, use: *${prefix}codigo <código_do_amigo>*\n*Exemplo:* ${prefix}codigo ${myCode}`)
````

Envio em index.js:28890 — `reply`:

````javascript
reply("❌ Código de indicação inválido ou não encontrado! Verifique o código e tente novamente.")
````

Envio em index.js:28892 — `reply`:

````javascript
reply("⚠️ Você não pode usar o seu próprio código de indicação!")
````

Envio em index.js:28894 — `reply`:

````javascript
reply("⚠️ Você já usou um código de indicação neste grupo!")
````

Envio em index.js:28896 — `reply`:

````javascript
reply("⚠️ Este código só pode ser resgatado por novos membros que entrarem no grupo durante o sistema de indicações!")
````

Envio em index.js:28898 — `reply`:

````javascript
reply("❌ Não foi possível registrar a indicação.")
````

Envio em index.js:28905 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            text: `✅ *INDICAÇÃO REGISTRADA COM SUCESSO!* 🎉\n\n👤 @${referredTag} registrou a indicação de @${referrerTag} (Código: *${result.code}*).\n\n⏳ *Status:* Pendente por 48 horas (2 dias).\n💡 Se o membro permanecer no grupo por 48h, a indicação será validada automaticamente e adicionada ao ranking!`,
            mentions: [result.referrerJid, result.referredJid]
          }, { quoted: info })
````

Envio em index.js:28912 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao registrar a indicação.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 28880:
````javascript
myCode = referralManager.getUserReferralCode(sender)
````

Linha 28884:
````javascript
inputCode = q.trim()
````

Linha 28885:
````javascript
result = referralManager.registerReferral(from, sender, inputCode)
````

Linha 28902:
````javascript
referrerTag = result.referrerJid.split('@')[0]
````

Linha 28903:
````javascript
referredTag = result.referredJid.split('@')[0]
````



### Retorno de getUserReferralCode — [start/dados/src/utils/referralManager.js:74](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/referralManager.js:74>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 89:
````javascript
return newCode;
````

Montagem dos retornos:

Linha 82:
````javascript
existingCodes = new Set(Object.values(this.codesData.userToCode))
````

Linha 83:
````javascript
newCode = generateUniqueCode(existingCodes)
````

### Retorno de registerReferral — [start/dados/src/utils/referralManager.js:123](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/referralManager.js:123>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 126:
````javascript
return { success: false, reason: 'invalid_params' };
````

Linha 133:
````javascript
return { success: false, reason: 'code_not_found' };
````

Linha 137:
````javascript
return { success: false, reason: 'self_referral' };
````

Linha 152:
````javascript
return { success: false, reason: 'already_referred' };
````

Linha 160:
````javascript
return { success: false, reason: 'old_member' };
````

Linha 175:
````javascript
return {
            success: true,
            referrerJid,
            referredJid,
            code: cleanCode,
            referral
        };
````

Montagem dos retornos:

Linha 124:
````javascript
referredJid = normalizeJid(rawReferredJid)
````

Linha 129:
````javascript
cleanCode = inputCode.trim().toUpperCase()
````

Linha 130:
````javascript
referrerJid = this.getUserByCode(cleanCode)
````

Linha 163:
````javascript
referral = {
            id: `ref_${Date.now()}_${Math.floor(Math.random() * 10000)}`,
            referrer: referrerJid,
            referred: referredJid,
            code: cleanCode,
            createdAt: Date.now(),
            status: 'pending' // 'pending', 'valid', 'cancelled'
        }
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
28873: se (!isGroup)
28875: se (!groupData.modoindicacao)
28879: se (!q)
28887: se (!result.success)
````
Barreiras locais de papel/contexto:

index.js:28873
````javascript
if (!isGroup) return reply("❌ Este comando só pode ser usado em grupos!");
````
Seletores internos (não confundir um estado interno com um comando digitável):

````javascript
[
  {
    "expression": "result.reason",
    "line": 28888,
    "cases": [
      "'code_not_found'",
      "'self_referral'",
      "'already_referred'",
      "'old_member'",
      "default"
    ]
  }
]
````

**Local:** [index.js:28868](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28868>) até linha 28914.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'codigo':
      case 'indicar':
      case 'indicacao':
      case 'indicaçao':
        try {
          if (!isGroup) return reply("❌ Este comando só pode ser usado em grupos!");

          if (!groupData.modoindicacao) {
            return reply("⚠️ O modo de indicações não está ativo neste grupo no momento.");
          }

          if (!q) {
            const myCode = referralManager.getUserReferralCode(sender);
            return reply(`🏷️ *SISTEMA DE INDICAÇÕES*\n\n📌 Seu código exclusivo: *${myCode}*\n\nPara registrar uma indicação, use: *${prefix}codigo <código_do_amigo>*\n*Exemplo:* ${prefix}codigo ${myCode}`);
          }

          const inputCode = q.trim();
          const result = referralManager.registerReferral(from, sender, inputCode);

          if (!result.success) {
            switch (result.reason) {
              case 'code_not_found':
                return reply("❌ Código de indicação inválido ou não encontrado! Verifique o código e tente novamente.");
              case 'self_referral':
                return reply("⚠️ Você não pode usar o seu próprio código de indicação!");
              case 'already_referred':
                return reply("⚠️ Você já usou um código de indicação neste grupo!");
              case 'old_member':
                return reply("⚠️ Este código só pode ser resgatado por novos membros que entrarem no grupo durante o sistema de indicações!");
              default:
                return reply("❌ Não foi possível registrar a indicação.");
            }
          }

          const referrerTag = result.referrerJid.split('@')[0];
          const referredTag = result.referredJid.split('@')[0];

          await nazu.sendMessage(from, {
            text: `✅ *INDICAÇÃO REGISTRADA COM SUCESSO!* 🎉\n\n👤 @${referredTag} registrou a indicação de @${referrerTag} (Código: *${result.code}*).\n\n⏳ *Status:* Pendente por 48 horas (2 dias).\n💡 Se o membro permanecer no grupo por 48h, a indicação será validada automaticamente e adicionada ao ranking!`,
            mentions: [result.referrerJid, result.referredJid]
          }, { quoted: info });

        } catch (e) {
          console.error('Erro no comando codigo:', e);
          await reply("❌ Ocorreu um erro ao registrar a indicação.");
        }
        break;
````

### Funções vinculadas

- [getUserReferralCode — start/dados/src/utils/referralManager.js:74](../funcoes/F01599.md)
- [registerReferral — start/dados/src/utils/referralManager.js:123](../funcoes/F01602.md)
- [normalizeJid — start/dados/src/utils/referralManager.js:39](../funcoes/F01594.md)
- [generateUniqueCode — start/dados/src/utils/referralManager.js:44](../funcoes/F01595.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim`, `result.referrerJid.split`, `result.referredJid.split`, `console.error`


# C0469 — !rankingindicacao

---
**Comando(s):** `!rankingindicacao` / `!topindicacoes` / `!rankindicacao` / `!topindicacao` / `!rankindicacoes`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:28922 — `reply`:

````javascript
reply("❌ Este comando só pode ser usado em grupos!")
````

Envio em index.js:28927 — `reply`:

````javascript
reply("📊 Ainda não há indicações registradas/válidas neste grupo.")
````

Envio em index.js:28948 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            text: mensagem,
            mentions: mentions
          }, { quoted: info })
````

Envio em index.js:28955 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao buscar o ranking de indicações.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 28930:
````javascript
mensagem = '🏆 *RANKING DE INDICAÇÕES DO GRUPO* 🏆\n\n'
````

Linha 28931:
````javascript
mensagem += '═════════════════════════\n\n'
````

Linha 28933:
````javascript
topEmojis = ['🥇', '🥈', '🥉']
````

Linha 28934:
````javascript
mentions = []
````

Linha 28937:
````javascript
emoji = index < 3 ? topEmojis[index] : `${index + 1}.`
````

Linha 28938:
````javascript
userTag = item.userJid.split('@')[0]
````

Linha 28941:
````javascript
mensagem += `${emoji} @${userTag}\n`
````

Linha 28942:
````javascript
mensagem += `   └─ ✅ *${item.validCount}* válida(s) | ⏳ *${item.pendingCount}* pendente(s)\n\n`
````

Linha 28945:
````javascript
mensagem += '═════════════════════════\n'
````

Linha 28946:
````javascript
mensagem += `💡 Acumule 48h com novos membros no grupo para validar suas indicações!`
````



### Retorno de getGroupRanking — [start/dados/src/utils/referralManager.js:319](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/referralManager.js:319>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 346:
````javascript
return ranking;
````

Montagem dos retornos:

Linha 325:
````javascript
countsMap = new Map()
````

Linha 328:
````javascript
referrer = normalizeJid(ref.referrer)
````

Linha 332:
````javascript
data = countsMap.get(referrer)
````

Linha 337:
````javascript
ranking = Array.from(countsMap.entries())
            .map(([userJid, data]) => ({
                userJid,
                validCount: data.valid,
                pendingCount: data.pending
            }))
            .filter(item => item.validCount > 0 || item.pendingCount > 0)
            .sort((a, b) => b.validCount - a.validCount || b.pendingCount - a.pendingCount)
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
28922: se (!isGroup)
28926: se (ranking.length === 0)
````
Barreiras locais de papel/contexto:

index.js:28922
````javascript
if (!isGroup) return reply("❌ Este comando só pode ser usado em grupos!");
````

**Local:** [index.js:28916](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28916>) até linha 28957.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'rankingindicacao':
      case 'topindicacoes':
      case 'rankindicacao':
      case 'topindicacao':
      case 'rankindicacoes':
        try {
          if (!isGroup) return reply("❌ Este comando só pode ser usado em grupos!");

          const ranking = referralManager.getGroupRanking(from);

          if (ranking.length === 0) {
            return reply("📊 Ainda não há indicações registradas/válidas neste grupo.");
          }

          let mensagem = '🏆 *RANKING DE INDICAÇÕES DO GRUPO* 🏆\n\n';
          mensagem += '═════════════════════════\n\n';

          const topEmojis = ['🥇', '🥈', '🥉'];
          const mentions = [];

          ranking.slice(0, 10).forEach((item, index) => {
            const emoji = index < 3 ? topEmojis[index] : `${index + 1}.`;
            const userTag = item.userJid.split('@')[0];
            mentions.push(item.userJid);

            mensagem += `${emoji} @${userTag}\n`;
            mensagem += `   └─ ✅ *${item.validCount}* válida(s) | ⏳ *${item.pendingCount}* pendente(s)\n\n`;
          });

          mensagem += '═════════════════════════\n';
          mensagem += `💡 Acumule 48h com novos membros no grupo para validar suas indicações!`;

          await nazu.sendMessage(from, {
            text: mensagem,
            mentions: mentions
          }, { quoted: info });

        } catch (e) {
          console.error('Erro no rankingindicacao:', e);
          await reply("❌ Ocorreu um erro ao buscar o ranking de indicações.");
        }
        break;
````

### Funções vinculadas

- [getGroupRanking — start/dados/src/utils/referralManager.js:319](../funcoes/F01607.md)
- [normalizeJid — start/dados/src/utils/referralManager.js:39](../funcoes/F01594.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`ranking.slice(0, 10).forEach`, `ranking.slice`, `item.userJid.split`, `mentions.push`, `console.error`


# C0470 — !minhasindicacoes

---
**Comando(s):** `!minhasindicacoes` / `!minhasindicaçoes` / `!indicacoes` / `!minhasindicacao`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:28964 — `reply`:

````javascript
reply("❌ Este comando só pode ser usado em grupos!")
````

Envio em index.js:28977 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            text: txt,
            mentions: [targetUser]
          }, { quoted: info })
````

Envio em index.js:28984 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao consultar as indicações.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 28966:
````javascript
targetUser = menc_os2 || sender
````

Linha 28967:
````javascript
stats = referralManager.getUserReferralStats(from, targetUser)
````

Linha 28968:
````javascript
userTag = targetUser.split('@')[0]
````

Linha 28970:
````javascript
txt = `📊 *ESTATÍSTICAS DE INDICAÇÕES*\n\n`
````

Linha 28971:
````javascript
txt += `👤 Usuário: @${userTag}\n`
````

Linha 28972:
````javascript
txt += `🏷️ Código Exclusivo: *${stats.code}*\n\n`
````

Linha 28973:
````javascript
txt += `✅ Indicações Válidas: *${stats.validCount}*\n`
````

Linha 28974:
````javascript
txt += `⏳ Indicações Pendentes (48h): *${stats.pendingCount}*\n\n`
````

Linha 28975:
````javascript
txt += `💡 Use *!codigo ${stats.code}* para convidar mais pessoas!`
````



### Retorno de getUserReferralStats — [start/dados/src/utils/referralManager.js:294](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/referralManager.js:294>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 300:
````javascript
return { code, validCount: 0, pendingCount: 0 };
````

Linha 313:
````javascript
return { code, validCount, pendingCount };
````

Montagem dos retornos:

Linha 295:
````javascript
userJid = normalizeJid(rawUserJid)
````

Linha 296:
````javascript
code = this.getUserReferralCode(userJid)
````

Linha 303:
````javascript
validCount = 0
````

Linha 304:
````javascript
pendingCount = 0
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
28964: se (!isGroup)
````
Barreiras locais de papel/contexto:

index.js:28964
````javascript
if (!isGroup) return reply("❌ Este comando só pode ser usado em grupos!");
````

**Local:** [index.js:28959](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28959>) até linha 28986.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'minhasindicacoes':
      case 'minhasindicaçoes':
      case 'indicacoes':
      case 'minhasindicacao':
        try {
          if (!isGroup) return reply("❌ Este comando só pode ser usado em grupos!");

          const targetUser = menc_os2 || sender;
          const stats = referralManager.getUserReferralStats(from, targetUser);
          const userTag = targetUser.split('@')[0];

          let txt = `📊 *ESTATÍSTICAS DE INDICAÇÕES*\n\n`;
          txt += `👤 Usuário: @${userTag}\n`;
          txt += `🏷️ Código Exclusivo: *${stats.code}*\n\n`;
          txt += `✅ Indicações Válidas: *${stats.validCount}*\n`;
          txt += `⏳ Indicações Pendentes (48h): *${stats.pendingCount}*\n\n`;
          txt += `💡 Use *!codigo ${stats.code}* para convidar mais pessoas!`;

          await nazu.sendMessage(from, {
            text: txt,
            mentions: [targetUser]
          }, { quoted: info });

        } catch (e) {
          console.error('Erro no minhasindicacoes:', e);
          await reply("❌ Ocorreu um erro ao consultar as indicações.");
        }
        break;
````

### Funções vinculadas

- [getUserReferralStats — start/dados/src/utils/referralManager.js:294](../funcoes/F01606.md)
- [normalizeJid — start/dados/src/utils/referralManager.js:39](../funcoes/F01594.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`targetUser.split`, `console.error`


# C0471 — !resetarindicacoes

---
**Comando(s):** `!resetarindicacoes` / `!resetarrankingindicacao` / `!resetarankindicacao` / `!resetarindicacao` / `!resetindicacoes`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("❌ Apenas administradores do grupo podem resetar o ranking de indicações!");
````


**Resposta:**

Envio em index.js:28994 — `reply`:

````javascript
reply("❌ Este comando só pode ser usado em grupos!")
````

Envio em index.js:28995 — `reply`:

````javascript
reply("❌ Apenas administradores do grupo podem resetar o ranking de indicações!")
````

Envio em index.js:28999 — `reply`:

````javascript
reply("🔄 *Ranking de indicações resetado com sucesso!* Todas as indicações deste grupo foram zeradas.")
````

Envio em index.js:29001 — `reply`:

````javascript
reply("⚠️ Não havia indicações registradas para resetar neste grupo.")
````

Envio em index.js:29005 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao resetar o ranking de indicações.")
````



### Retorno de resetGroupReferrals — [start/dados/src/utils/referralManager.js:352](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/referralManager.js:352>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
28994: se (!isGroup)
28995: se (!isGroupAdmin)
28998: se (res)
````
Barreiras locais de papel/contexto:

index.js:28994
````javascript
if (!isGroup) return reply("❌ Este comando só pode ser usado em grupos!");
````

index.js:28995
````javascript
if (!isGroupAdmin) return reply("❌ Apenas administradores do grupo podem resetar o ranking de indicações!");
````

**Local:** [index.js:28988](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28988>) até linha 29007.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'resetarindicacoes':
      case 'resetarrankingindicacao':
      case 'resetarankindicacao':
      case 'resetarindicacao':
      case 'resetindicacoes':
        try {
          if (!isGroup) return reply("❌ Este comando só pode ser usado em grupos!");
          if (!isGroupAdmin) return reply("❌ Apenas administradores do grupo podem resetar o ranking de indicações!");

          const res = referralManager.resetGroupReferrals(from);
          if (res) {
            await reply("🔄 *Ranking de indicações resetado com sucesso!* Todas as indicações deste grupo foram zeradas.");
          } else {
            await reply("⚠️ Não havia indicações registradas para resetar neste grupo.");
          }
        } catch (e) {
          console.error('Erro no resetarindicacoes:', e);
          await reply("❌ Ocorreu um erro ao resetar o ranking de indicações.");
        }
        break;
````

### Funções vinculadas

- [resetGroupReferrals — start/dados/src/utils/referralManager.js:352](../funcoes/F01608.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0472 — !banghost

---
**Comando(s):** `!banghost`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("❌ Apenas administradores.");
````


**Resposta:**

Envio em index.js:29011 — `reply`:

````javascript
reply("❌ Só pode ser usado em grupos.")
````

Envio em index.js:29012 — `reply`:

````javascript
reply("❌ Apenas administradores.")
````

Envio em index.js:29013 — `reply`:

````javascript
reply("❌ Preciso ser administrador.")
````

Envio em index.js:29015 — `reply`:

````javascript
reply("⚠️ Use um número válido. Ex: " + prefix + "banghost 1")
````

Envio em index.js:29017 — `reply`:

````javascript
reply("📂 Sem dados de mensagens.")
````

Envio em index.js:29020 — `reply`:

````javascript
reply("⚠️ Contador não disponível.")
````

Envio em index.js:29048 — `reply`:

````javascript
reply(`🎉 Nenhum fantasma com até ${limite} msg.`)
````

Envio em index.js:29062 — `reply`:

````javascript
reply(removidos === 0 ? `⚠️ Nenhum fantasma pôde ser removido com até ${limite} msg.` : `✅ ${removidos} fantasma(s) removido(s).`)
````

Envio em index.js:29065 — `reply`:

````javascript
reply("💥 Erro ao tentar remover fantasmas.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 29014:
````javascript
limite = parseInt(q)
````

Linha 29025:
````javascript
validUsers = []
````

Linha 29046:
````javascript
admins = groupAdmins || []
````

Linha 29047:
````javascript
fantasmas = validUsers.filter(u => (u.msg || 0) <= limite && !admins.includes(u.id) && u.id !== botNumber && u.id !== sender && u.id !== nmrdn).map(u => u.id)
````

Linha 29050:
````javascript
removidos = 0
````

Linha 29053:
````javascript
removidos = fantasmas.length
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(arquivoGrupo)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
29011: se (!isGroup)
29012: se (!isGroupAdmin)
29013: se (!isBotAdmin)
29015: se (isNaN(limite) || limite < 0)
29017: se (!fs.existsSync(arquivoGrupo))
29020: se (!Array.isArray(contador))
29028: se (contadorMap.has(memberId))
29048: se (!fantasmas.length)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
29014: limite = parseInt(q)
````
Barreiras locais de papel/contexto:

index.js:29011
````javascript
if (!isGroup) return reply("❌ Só pode ser usado em grupos.");
````

index.js:29012
````javascript
if (!isGroupAdmin) return reply("❌ Apenas administradores.");
````

index.js:29013
````javascript
if (!isBotAdmin) return reply("❌ Preciso ser administrador.");
````

**Local:** [index.js:29009](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29009>) até linha 29067.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'banghost':  //corrigido por kauan revil
        try {
          if (!isGroup) return reply("❌ Só pode ser usado em grupos.");
          if (!isGroupAdmin) return reply("❌ Apenas administradores.");
          if (!isBotAdmin) return reply("❌ Preciso ser administrador.");
          const limite = parseInt(q);
          if (isNaN(limite) || limite < 0) return reply("⚠️ Use um número válido. Ex: " + prefix + "banghost 1");
          const arquivoGrupo = `${GRUPOS_DIR}/${from}.json`;
          if (!fs.existsSync(arquivoGrupo)) return reply("📂 Sem dados de mensagens.");
          let dados = JSON.parse(fs.readFileSync(arquivoGrupo))
          let contador = dados.contador
          if (!Array.isArray(contador)) return reply("⚠️ Contador não disponível.")
          const currentMembers = AllgroupMembers
          const contadorMap = new Map()
          contador.forEach(user => contadorMap.set(user.id, user))
          let updatedContador = []
          let validUsers = []
          const now = new Date().toISOString()
          currentMembers.forEach(memberId => {
            if (contadorMap.has(memberId)) {
              const existingUser = contadorMap.get(memberId);
              validUsers.push(existingUser);
              updatedContador.push(existingUser);
            } else {
              const newUser = {
                id: memberId,
                msg: 0,
                cmd: 0,
                figu: 0,
                pushname: 'null', 
                firstSeen: now,
                lastActivity: now
              };
              validUsers.push(newUser);
              updatedContador.push(newUser);
            }
          });
          const admins = groupAdmins || [];
          const fantasmas = validUsers.filter(u => (u.msg || 0) <= limite && !admins.includes(u.id) && u.id !== botNumber && u.id !== sender && u.id !== nmrdn).map(u => u.id)
          if (!fantasmas.length) return reply(`🎉 Nenhum fantasma com até ${limite} msg.`);
          
          let removidos = 0;
          try {
            await nazu.groupParticipantsUpdate(from, fantasmas, 'remove');
            removidos = fantasmas.length;
            
            // Atualiza o contador removendo os usuários banidos
            dados.contador = updatedContador.filter(u => !fantasmas.includes(u.id));
            fs.writeFileSync(arquivoGrupo, JSON.stringify(dados, null, 2));
          } catch (e) {
            console.error("Erro ao remover:", e);
          }
          
          reply(removidos === 0 ? `⚠️ Nenhum fantasma pôde ser removido com até ${limite} msg.` : `✅ ${removidos} fantasma(s) removido(s).`);
        } catch (e) {
          console.error("Erro no banghost:", e);
          reply("💥 Erro ao tentar remover fantasmas.");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`parseInt`, `isNaN`, `fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `Array.isArray`, `contador.forEach`, `contadorMap.set`, `new Date().toISOString`, `currentMembers.forEach`, `contadorMap.has`, `contadorMap.get`, `validUsers.push`, `updatedContador.push`, `validUsers.filter(u => (u.msg || 0) <= limite && !admins.includes(u.id) && u.id !== botNumber && u.id !== sender && u.id !== nmrdn).map`, `validUsers.filter`, `admins.includes`, `nazu.groupParticipantsUpdate`, `updatedContador.filter`, `fantasmas.includes`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0473 — !fotobv

---
**Comando(s):** `!fotobv` / `!welcomeimg`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:29071 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:29072 — `reply`:

````javascript
reply("você precisa ser adm 💔")
````

Envio em index.js:29081 — `reply`:

````javascript
reply('✅ Boas-vindas configuradas para enviar a foto de perfil da pessoa que entrou.')
````

Envio em index.js:29092 — `reply`:

````javascript
reply('✅ Foto fixa de boas-vindas salva localmente com sucesso!')
````

Envio em index.js:29094 — `reply`:

````javascript
reply(`❌ Envie/marque uma imagem ou use *${prefix}fotobv perfil* para enviar a foto da pessoa que entrar.`)
````

Envio em index.js:29098 — `reply`:

````javascript
reply("ocorreu um erro ao salvar a imagem localmente 💔")
````



### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

### Retorno de buildGroupFilePath — [index.js:904](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:904>)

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

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
29071: se (!isGroup)
29072: se (!isGroupAdmin)
29076: se (!groupData.welcome)
29078: se (modosPerfil.includes(modoPerfil))
29082: se (isQuotedImage || isImage)
````
Barreiras locais de papel/contexto:

index.js:29071
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:29072
````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````

**Local:** [index.js:29068](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29068>) até linha 29101.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'fotobv':
      case 'welcomeimg':
        {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("você precisa ser adm 💔");
          const modoPerfil = q.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
          const modosPerfil = ['banner', 'perfil', 'profile', 'avatar', 'foto', 'fotoperfil', 'pp'];
          try {
            if (!groupData.welcome) groupData.welcome = {};

            if (modosPerfil.includes(modoPerfil)) {
              groupData.welcome.image = 'perfil';
              writeJsonFile(buildGroupFilePath(from), groupData);
              await reply('✅ Boas-vindas configuradas para enviar a foto de perfil da pessoa que entrou.');
            } else if (isQuotedImage || isImage) {
              const imgMessage = isQuotedImage ? info.message.extendedTextMessage.contextInfo.quotedMessage.imageMessage : info.message.imageMessage;
              const media = await getFileBuffer(imgMessage, 'image');
              
              const localPath = pathz.join(__dirname, '..', 'midias', 'bemvindo', `${from}.jpg`);
              fs.mkdirSync(pathz.dirname(localPath), { recursive: true });
              fs.writeFileSync(localPath, media);
              
              groupData.welcome.image = 'local';
              writeJsonFile(buildGroupFilePath(from), groupData);
              await reply('✅ Foto fixa de boas-vindas salva localmente com sucesso!');
            } else {
              await reply(`❌ Envie/marque uma imagem ou use *${prefix}fotobv perfil* para enviar a foto da pessoa que entrar.`);
            }
          } catch (error) {
            console.error(error);
            reply("ocorreu um erro ao salvar a imagem localmente 💔");
          }
        }
        break;
````

### Funções vinculadas

- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)
- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim().toLowerCase().normalize('NFD').replace`, `q.trim().toLowerCase().normalize`, `q.trim().toLowerCase`, `q.trim`, `modosPerfil.includes`, `pathz.join`, `fs.mkdirSync`, `pathz.dirname`, `fs.writeFileSync`, `console.error`


# C0474 — !fotosaida

---
**Comando(s):** `!fotosaida` / `!fotosaiu` / `!imgsaiu` / `!exitimg`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:29107 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:29108 — `reply`:

````javascript
reply("você precisa ser adm 💔")
````

Envio em index.js:29118 — `reply`:

````javascript
reply('✅ Saída configurada para enviar a foto de perfil da pessoa que saiu.')
````

Envio em index.js:29129 — `reply`:

````javascript
reply('✅ Foto fixa de saída salva localmente com sucesso!')
````

Envio em index.js:29131 — `reply`:

````javascript
reply(`❌ Envie/marque uma imagem ou use *${prefix}fotosaiu perfil* para enviar a foto da pessoa que saiu.`)
````

Envio em index.js:29135 — `reply`:

````javascript
reply("ocorreu um erro ao salvar a imagem localmente 💔")
````



### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

### Retorno de buildGroupFilePath — [index.js:904](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:904>)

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

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
29107: se (!isGroup)
29108: se (!isGroupAdmin)
29112: se (!groupData.exit)
29114: se (modosPerfil.includes(modoPerfil))
29119: se (isQuotedImage || isImage)
````
Barreiras locais de papel/contexto:

index.js:29107
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:29108
````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````

**Local:** [index.js:29102](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29102>) até linha 29138.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'fotosaida':
      case 'fotosaiu':
      case 'imgsaiu':
      case 'exitimg':
        {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("você precisa ser adm 💔");
          const modoPerfil = q.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
          const modosPerfil = ['banner', 'perfil', 'profile', 'avatar', 'foto', 'fotoperfil', 'pp'];
          try {
            if (!groupData.exit) groupData.exit = {};

            if (modosPerfil.includes(modoPerfil)) {
              groupData.exit.image = 'perfil';
              groupData.exit.enabled = true;
              writeJsonFile(buildGroupFilePath(from), groupData);
              await reply('✅ Saída configurada para enviar a foto de perfil da pessoa que saiu.');
            } else if (isQuotedImage || isImage) {
              const media = await getFileBuffer(isQuotedImage ? info.message.extendedTextMessage.contextInfo.quotedMessage.imageMessage : info.message.imageMessage, 'image');
              
              const localPath = pathz.join(__dirname, '..', 'midias', 'saiu', `${from}.jpg`);
              fs.mkdirSync(pathz.dirname(localPath), { recursive: true });
              fs.writeFileSync(localPath, media);
              
              groupData.exit.image = 'local';
              groupData.exit.enabled = true;
              writeJsonFile(buildGroupFilePath(from), groupData);
              await reply('✅ Foto fixa de saída salva localmente com sucesso!');
            } else {
              await reply(`❌ Envie/marque uma imagem ou use *${prefix}fotosaiu perfil* para enviar a foto da pessoa que saiu.`);
            }
          } catch (error) {
            console.error(error);
            reply("ocorreu um erro ao salvar a imagem localmente 💔");
          }
        }
        break;
````

### Funções vinculadas

- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)
- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim().toLowerCase().normalize('NFD').replace`, `q.trim().toLowerCase().normalize`, `q.trim().toLowerCase`, `q.trim`, `modosPerfil.includes`, `pathz.join`, `fs.mkdirSync`, `pathz.dirname`, `fs.writeFileSync`, `console.error`


# C0475 — !limpar

---
**Comando(s):** `!limpar` / `!clean`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:29142 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:29143 — `reply`:

````javascript
reply("Você precisa ser adm 💔")
````

Envio em index.js:29144 — `reply`:

````javascript
reply("Eu preciso ser adm para isso 💔")
````

Envio em index.js:29147 — `reply`:

````javascript
reply(mensagem)
````

Envio em index.js:29150 — `reply`:

````javascript
reply("Ocorreu um erro ao limpar o chat 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 29145:
````javascript
linhasEmBranco = Array(500).fill('‎ ').join('\n')
````

Linha 29146:
````javascript
mensagem = `${linhasEmBranco}\n🧹 Limpeza concluída!`
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
29142: se (!isGroup)
29143: se (!isGroupAdmin)
29144: se (!isBotAdmin)
````
Barreiras locais de papel/contexto:

index.js:29142
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

index.js:29143
````javascript
if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
````

index.js:29144
````javascript
if (!isBotAdmin) return reply("Eu preciso ser adm para isso 💔");
````

**Local:** [index.js:29139](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29139>) até linha 29152.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'limpar':
      case 'clean':
        try {
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
          if (!isBotAdmin) return reply("Eu preciso ser adm para isso 💔");
          const linhasEmBranco = Array(500).fill('‎ ').join('\n');
          const mensagem = `${linhasEmBranco}\n🧹 Limpeza concluída!`;
          await reply(mensagem);
        } catch (e) {
          console.error(e);
          await reply("Ocorreu um erro ao limpar o chat 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Array(500).fill('‎ ').join`, `Array(500).fill`, `Array`, `console.error`


# C0476 — !antibanmarcar

---
**Comando(s):** `!antibanmarcar` / `!protecaomarcar`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````


**Resposta:**

Envio em index.js:29156 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:29157 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:29167 — `reply`:

````javascript
reply(`✅ *Proteção Anti-Ban ativada!*\n\nComandos de marcação em massa (marcar, hidetag, etc) agora terão limite de ${MASS_MENTION_MAX_USES} usos a cada 5 horas neste grupo.\n\n💡 Isso ajuda a evitar banimento do número pela Meta em grupos com 150+ membros.`)
````

Envio em index.js:29172 — `reply`:

````javascript
reply('✅ *Proteção Anti-Ban desativada!*\n\nComandos de marcação em massa voltaram ao normal.')
````

Envio em index.js:29174 — `reply`:

````javascript
reply('❌ A proteção já está desativada.')
````

Envio em index.js:29195 — `reply`:

````javascript
reply(statusMsg)
````

Envio em index.js:29197 — `reply`:

````javascript
reply(`❌ Uso incorreto!\n\n*Opções:*\n• ${prefix}antibanmarcar on - Ativar proteção\n• ${prefix}antibanmarcar off - Desativar proteção\n• ${prefix}antibanmarcar status - Ver status`)
````

Envio em index.js:29201 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 29159:
````javascript
config = loadMassMentionConfig()
````

Linha 29177:
````javascript
isEnabled = config[from]?.enabled || false
````

Linha 29178:
````javascript
memberCount = AllgroupMembers?.length || 0
````

Linha 29179:
````javascript
statusMsg = `📊 *Status da Proteção Anti-Ban*\n\n`
````

Linha 29180:
````javascript
statusMsg += `🔒 Status: ${isEnabled ? '✅ Ativa' : '❌ Desativada'}\n`
````

Linha 29181:
````javascript
statusMsg += `👥 Membros no grupo: ${memberCount}\n`
````

Linha 29182:
````javascript
statusMsg += `⚠️ Limite aplicado: ${memberCount >= MASS_MENTION_THRESHOLD ? 'Sim (150+ membros)' : 'Não (menos de 150)'}\n\n`
````

Linha 29185:
````javascript
limitData = loadMassMentionLimit()
````

Linha 29187:
````javascript
usesLeft = MASS_MENTION_MAX_USES - limitData[from].uses.length
````

Linha 29188:
````javascript
statusMsg += `📝 Usos restantes: ${usesLeft}/${MASS_MENTION_MAX_USES}\n`
````

Linha 29190:
````javascript
statusMsg += `📝 Usos restantes: ${MASS_MENTION_MAX_USES}/${MASS_MENTION_MAX_USES}\n`
````

Linha 29194:
````javascript
statusMsg += `\n💡 Comandos afetados: marcar, hidetag, divulgar, etc.`
````



### Retorno de loadMassMentionConfig — [index.js:717](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:717>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 718:
````javascript
return massMentionConfigCache;
````

Linha 729:
````javascript
return massMentionConfigCache;
````

Montagem dos retornos:

Linha 721:
````javascript
massMentionConfigCache = JSON.parse(fs.readFileSync(MASS_MENTION_CONFIG_FILE, 'utf-8'))
````

Linha 723:
````javascript
massMentionConfigCache = {}
````

Linha 727:
````javascript
massMentionConfigCache = {}
````

### Retorno de saveMassMentionConfig — [index.js:732](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:732>)

### Retorno de loadMassMentionLimit — [index.js:742](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:742>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 743:
````javascript
return massMentionLimitCache;
````

Linha 754:
````javascript
return massMentionLimitCache;
````

Montagem dos retornos:

Linha 746:
````javascript
massMentionLimitCache = JSON.parse(fs.readFileSync(MASS_MENTION_LIMIT_FILE, 'utf-8'))
````

Linha 748:
````javascript
massMentionLimitCache = {}
````

Linha 752:
````javascript
massMentionLimitCache = {}
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
29156: se (!isOwner)
29157: se (!isGroup)
29163: se (action === 'on' || action === 'ativar' || action === '1')
29164: se (!config[from])
29168: se (action === 'off' || action === 'desativar' || action === '0')
29169: se (config[from])
29176: se (action === 'status' || action === 'ver')
29184: se (isEnabled && memberCount >= MASS_MENTION_THRESHOLD)
29186: se (limitData[from]?.uses?.length > 0)
````
Barreiras locais de papel/contexto:

index.js:29156
````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````

index.js:29157
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

**Local:** [index.js:29153](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29153>) até linha 29203.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'antibanmarcar':
      case 'protecaomarcar':
        try {
          if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          
          const config = loadMassMentionConfig();
          const args = q.split(' ');
          const action = args[0]?.toLowerCase();
          
          if (action === 'on' || action === 'ativar' || action === '1') {
            if (!config[from]) config[from] = {};
            config[from].enabled = true;
            saveMassMentionConfig(config);
            reply(`✅ *Proteção Anti-Ban ativada!*\n\nComandos de marcação em massa (marcar, hidetag, etc) agora terão limite de ${MASS_MENTION_MAX_USES} usos a cada 5 horas neste grupo.\n\n💡 Isso ajuda a evitar banimento do número pela Meta em grupos com 150+ membros.`);
          } else if (action === 'off' || action === 'desativar' || action === '0') {
            if (config[from]) {
              config[from].enabled = false;
              saveMassMentionConfig(config);
              reply('✅ *Proteção Anti-Ban desativada!*\n\nComandos de marcação em massa voltaram ao normal.');
            } else {
              reply('❌ A proteção já está desativada.');
            }
          } else if (action === 'status' || action === 'ver') {
            const isEnabled = config[from]?.enabled || false;
            const memberCount = AllgroupMembers?.length || 0;
            let statusMsg = `📊 *Status da Proteção Anti-Ban*\n\n`;
            statusMsg += `🔒 Status: ${isEnabled ? '✅ Ativa' : '❌ Desativada'}\n`;
            statusMsg += `👥 Membros no grupo: ${memberCount}\n`;
            statusMsg += `⚠️ Limite aplicado: ${memberCount >= MASS_MENTION_THRESHOLD ? 'Sim (150+ membros)' : 'Não (menos de 150)'}\n\n`;
            
            if (isEnabled && memberCount >= MASS_MENTION_THRESHOLD) {
              const limitData = loadMassMentionLimit();
              if (limitData[from]?.uses?.length > 0) {
                const usesLeft = MASS_MENTION_MAX_USES - limitData[from].uses.length;
                statusMsg += `📝 Usos restantes: ${usesLeft}/${MASS_MENTION_MAX_USES}\n`;
              } else {
                statusMsg += `📝 Usos restantes: ${MASS_MENTION_MAX_USES}/${MASS_MENTION_MAX_USES}\n`;
              }
            }
            
            statusMsg += `\n💡 Comandos afetados: marcar, hidetag, divulgar, etc.`;
            reply(statusMsg);
          } else {
            reply(`❌ Uso incorreto!\n\n*Opções:*\n• ${prefix}antibanmarcar on - Ativar proteção\n• ${prefix}antibanmarcar off - Desativar proteção\n• ${prefix}antibanmarcar status - Ver status`);
          }
        } catch (e) {
          console.error(e);
          reply("Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [loadMassMentionConfig — index.js:717](../funcoes/F00015.md)
- [saveMassMentionConfig — index.js:732](../funcoes/F00016.md)
- [loadMassMentionLimit — index.js:742](../funcoes/F00017.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.split`, `args[0]?.toLowerCase`, `console.error`


# C0477 — !removerfotobv

---
**Comando(s):** `!removerfotobv` / `!rmfotobv` / `!delfotobv` / `!rmwelcomeimg`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
````


**Resposta:**

Envio em index.js:29209 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:29210 — `reply`:

````javascript
reply("Você precisa ser administrador 💔")
````

Envio em index.js:29215 — `reply`:

````javascript
reply("❌ Não há imagem de boas-vindas configurada.")
````

Envio em index.js:29218 — `reply`:

````javascript
reply("✅ A imagem de boas-vindas foi removida com sucesso!")
````

Envio em index.js:29221 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````



### Retorno de buildGroupFilePath — [index.js:904](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:904>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(groupFilePath)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
29209: se (!isGroup)
29210: se (!isGroupAdmin)
29215: se (!groupData.welcome?.image)
````
Barreiras locais de papel/contexto:

index.js:29209
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

index.js:29210
````javascript
if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
````

**Local:** [index.js:29204](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29204>) até linha 29223.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'removerfotobv':
      case 'rmfotobv':
      case 'delfotobv':
      case 'rmwelcomeimg':
        try {
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
          const groupFilePath = buildGroupFilePath(from);
          let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
            welcome: {}
          };
          if (!groupData.welcome?.image) return reply("❌ Não há imagem de boas-vindas configurada.");
          delete groupData.welcome.image;
          fs.writeFileSync(groupFilePath, JSON.stringify(groupData, null, 2));
          reply("✅ A imagem de boas-vindas foi removida com sucesso!");
        } catch (e) {
          console.error(e);
          reply("Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0478 — !removerfotosaiu

---
**Comando(s):** `!removerfotosaiu` / `!rmfotosaiu` / `!delfotosaiu` / `!rmexitimg`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
````


**Resposta:**

Envio em index.js:29229 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:29230 — `reply`:

````javascript
reply("Você precisa ser administrador 💔")
````

Envio em index.js:29235 — `reply`:

````javascript
reply("❌ Não há imagem de saída configurada.")
````

Envio em index.js:29238 — `reply`:

````javascript
reply("✅ A imagem de saída foi removida com sucesso!")
````

Envio em index.js:29241 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````



### Retorno de buildGroupFilePath — [index.js:904](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:904>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(groupFilePath)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
29229: se (!isGroup)
29230: se (!isGroupAdmin)
29235: se (!groupData.exit?.image)
````
Barreiras locais de papel/contexto:

index.js:29229
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

index.js:29230
````javascript
if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
````

**Local:** [index.js:29224](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29224>) até linha 29243.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'removerfotosaiu':
      case 'rmfotosaiu':
      case 'delfotosaiu':
      case 'rmexitimg':
        try {
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
          const groupFilePath = buildGroupFilePath(from);
          let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
            exit: {}
          };
          if (!groupData.exit?.image) return reply("❌ Não há imagem de saída configurada.");
          delete groupData.exit.image;
          fs.writeFileSync(groupFilePath, JSON.stringify(groupData, null, 2));
          reply("✅ A imagem de saída foi removida com sucesso!");
        } catch (e) {
          console.error(e);
          reply("Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0479 — !configsaida

---
**Comando(s):** `!configsaida` / `!textsaiu` / `!legendasaiu` / `!exitmsg`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:29249 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:29250 — `reply`:

````javascript
reply("você precisa ser adm 💔")
````

Envio em index.js:29251 — `reply`:

````javascript
reply(`📝 Para configurar a mensagem de saída, use:\n${prefix}${command} <mensagem>\n\nVocê pode usar:\n#numerodele# - Menciona quem saiu\n#nomedogp# - Nome do grupo\n#membros# - Total de membros\n#desc# - Descrição do grupo`)
````

Envio em index.js:29262 — `reply`:

````javascript
reply('✅ Mensagem de saída configurada com sucesso!\n\n📝 Mensagem definida como:\n' + q)
````

Envio em index.js:29265 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````



### Retorno de buildGroupFilePath — [index.js:904](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:904>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
29249: se (!isGroup)
29250: se (!isGroupAdmin)
29251: se (!q)
29253: se (!groupData.exit)
````
Barreiras locais de papel/contexto:

index.js:29249
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:29250
````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````

**Local:** [index.js:29244](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29244>) até linha 29268.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'configsaida':
      case 'textsaiu':
      case 'legendasaiu':
      case 'exitmsg':
        {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("você precisa ser adm 💔");
          if (!q) return reply(`📝 Para configurar a mensagem de saída, use:\n${prefix}${command} <mensagem>\n\nVocê pode usar:\n#numerodele# - Menciona quem saiu\n#nomedogp# - Nome do grupo\n#membros# - Total de membros\n#desc# - Descrição do grupo`);
          try {
            if (!groupData.exit) {
              
              groupData.exit = {};
            }
            
            groupData.exit.enabled = true;
            
            groupData.exit.text = q;
            fs.writeFileSync(buildGroupFilePath(from), JSON.stringify(groupData, null, 2));
            await reply('✅ Mensagem de saída configurada com sucesso!\n\n📝 Mensagem definida como:\n' + q);
          } catch (error) {
            console.error(error);
            await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
          }
        }
        break;
````

### Funções vinculadas

- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0480 — !saida

---
**Comando(s):** `!saida` / `!exit`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:29272 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:29273 — `reply`:

````javascript
reply("você precisa ser adm 💔")
````

Envio em index.js:29282 — `reply`:

````javascript
reply(groupData.exit.enabled ? '✅ Mensagens de saída ativadas!' : '❌ Mensagens de saída desativadas!')
````

Envio em index.js:29285 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````



### Retorno de buildGroupFilePath — [index.js:904](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:904>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
29272: se (!isGroup)
29273: se (!isGroupAdmin)
29275: se (!groupData.exit)
````
Barreiras locais de papel/contexto:

index.js:29272
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:29273
````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````

**Local:** [index.js:29269](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29269>) até linha 29288.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'saida':
      case 'exit':
        {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("você precisa ser adm 💔");
          try {
            if (!groupData.exit) {
              
              groupData.exit = {};
            }
            
            groupData.exit.enabled = !groupData.exit.enabled;
            fs.writeFileSync(buildGroupFilePath(from), JSON.stringify(groupData, null, 2));
            await reply(groupData.exit.enabled ? '✅ Mensagens de saída ativadas!' : '❌ Mensagens de saída desativadas!');
          } catch (error) {
            console.error(error);
            await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
          }
        }
        break;
````

### Funções vinculadas

- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0481 — !parcerias

---
**Comando(s):** `!parcerias` / `!partnerships`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem usar este comando.");
````


**Resposta:**

Envio em index.js:29292 — `reply`:

````javascript
reply("Este comando só funciona em grupos.")
````

Envio em index.js:29293 — `reply`:

````javascript
reply("Apenas administradores podem usar este comando.")
````

Envio em index.js:29295 — `reply`:

````javascript
reply("O sistema de parcerias não está ativo neste grupo.")
````

Envio em index.js:29298 — `reply`:

````javascript
reply("Não há parcerias ativas neste grupo.")
````

Envio em index.js:29305 — `reply`:

````javascript
reply(message, {
            mentions: Object.keys(parceriasData.partners)
          })
````

Envio em index.js:29310 — `reply`:

````javascript
reply("Ocorreu um erro ao listar as parcerias 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 29300:
````javascript
message = "📋 *Lista de Parcerias Ativas* 📋\n\n"
````

Linha 29303:
````javascript
message += `👤 @${getUserName(userId)} - Limite: ${data.limit} links | Enviados: ${data.count}\n`
````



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
29292: se (!isGroup)
29293: se (!isGroupAdmin)
29294: se (!parceriasData.active)
29297: se (Object.keys(parceriasData.partners).length === 0)
````
Barreiras locais de papel/contexto:

index.js:29292
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos.");
````

index.js:29293
````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem usar este comando.");
````

**Local:** [index.js:29289](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29289>) até linha 29312.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'parcerias':
      case 'partnerships':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos.");
          if (!isGroupAdmin) return reply("Apenas administradores podem usar este comando.");
          if (!parceriasData.active) {
            return reply("O sistema de parcerias não está ativo neste grupo.");
          }
          if (Object.keys(parceriasData.partners).length === 0) {
            return reply("Não há parcerias ativas neste grupo.");
          }
          let message = "📋 *Lista de Parcerias Ativas* 📋\n\n";
          for (const [userId, data] of Object.entries(parceriasData.partners)) {
            
            message += `👤 @${getUserName(userId)} - Limite: ${data.limit} links | Enviados: ${data.count}\n`;
          }
          await reply(message, {
            mentions: Object.keys(parceriasData.partners)
          });
        } catch (e) {
          console.error('Erro no comando parcerias:', e);
          await reply("Ocorreu um erro ao listar as parcerias 💔");
        }
        break;
````

### Funções vinculadas

- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Object.keys`, `Object.entries`, `console.error`


# C0482 — !addparceria

---
**Comando(s):** `!addparceria` / `!addpartnership`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem usar este comando.");
````


**Resposta:**

Envio em index.js:29316 — `reply`:

````javascript
reply("Este comando só funciona em grupos.")
````

Envio em index.js:29317 — `reply`:

````javascript
reply("Apenas administradores podem usar este comando.")
````

Envio em index.js:29318 — `reply`:

````javascript
reply(`Uso: ${prefix}addparceria @usuário limite ou marcando uma mensagem com ${prefix}addparceria limite`)
````

Envio em index.js:29331 — `reply`:

````javascript
reply("Por favor, marque um usuário ou responda a uma mensagem.")
````

Envio em index.js:29334 — `reply`:

````javascript
reply("Uso inválido. Certifique-se de marcar um usuário e especificar um limite válido (número maior que 0).")
````

Envio em index.js:29339 — `reply`:

````javascript
reply(`@${getUserName(userId)} não está no grupo.`, {
              mentions: [userId]
            })
````

Envio em index.js:29348 — `reply`:

````javascript
reply(`✅ @${getUserName(userId)} foi adicionado como parceiro com limite de ${limit} links de grupos.`, {
            mentions: [userIdLid]
          })
````

Envio em index.js:29353 — `reply`:

````javascript
reply("Ocorreu um erro ao adicionar a parceria 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 29322:
````javascript
userId = menc_os2
````

Linha 29324:
````javascript
limit = parseInt(args[1])
````

Linha 29327:
````javascript
userId = info.message.extendedTextMessage.contextInfo.participant
````

Linha 29329:
````javascript
limit = parseInt(q)
````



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

### Retorno de getUserName — [start/dados/src/utils/helpers.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:451>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 452:
````javascript
return 'unknown';
````

### Retorno de saveParceriasData — [start/dados/src/utils/database.js:1366](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1366>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
29316: se (!isGroup)
29317: se (!isGroupAdmin)
29318: se (!q)
29320: se (menc_os2)
29325: se (isQuotedMsg)
29333: se (!userId || isNaN(limit) || limit < 1)
29338: se (!AllgroupMembers.includes(userIdLid))
````
Barreiras locais de papel/contexto:

index.js:29316
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos.");
````

index.js:29317
````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem usar este comando.");
````

**Local:** [index.js:29313](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29313>) até linha 29355.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'addparceria':
      case 'addpartnership':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos.");
          if (!isGroupAdmin) return reply("Apenas administradores podem usar este comando.");
          if (!q) return reply(`Uso: ${prefix}addparceria @usuário limite ou marcando uma mensagem com ${prefix}addparceria limite`);
          let userId, limit;
          if (menc_os2) {
            
            userId = menc_os2;
            
            limit = parseInt(args[1]);
          } else if (isQuotedMsg) {
            
            userId = info.message.extendedTextMessage.contextInfo.participant;
            
            limit = parseInt(q);
          } else {
            return reply("Por favor, marque um usuário ou responda a uma mensagem.");
          }
          if (!userId || isNaN(limit) || limit < 1) {
            return reply("Uso inválido. Certifique-se de marcar um usuário e especificar um limite válido (número maior que 0).");
          }
          // Normaliza o ID do usuário para LID antes de salvar (aceita JID ou LID)
          const userIdLid = await getLidFromJidCached(nazu, userId);
          if (!AllgroupMembers.includes(userIdLid)) {
            return reply(`@${getUserName(userId)} não está no grupo.`, {
              mentions: [userId]
            });
          }
          parceriasData.partners[userIdLid] = {
            limit,
            count: 0
          };
          saveParceriasData(from, parceriasData);
          await reply(`✅ @${getUserName(userId)} foi adicionado como parceiro com limite de ${limit} links de grupos.`, {
            mentions: [userIdLid]
          });
        } catch (e) {
          console.error('Erro no comando addparceria:', e);
          await reply("Ocorreu um erro ao adicionar a parceria 💔");
        }
        break;
````

### Funções vinculadas

- [getLidFromJidCached — start/dados/src/utils/helpers.js:71](../funcoes/F01373.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [saveParceriasData — start/dados/src/utils/database.js:1366](../funcoes/F01268.md)
- [isValidJid — start/dados/src/utils/helpers.js:448](../funcoes/F01401.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`parseInt`, `isNaN`, `AllgroupMembers.includes`, `console.error`


# C0483 — !delparceria

---
**Comando(s):** `!delparceria` / `!delpartnership`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem usar este comando.");
````


**Resposta:**

Envio em index.js:29359 — `reply`:

````javascript
reply("Este comando só funciona em grupos.")
````

Envio em index.js:29360 — `reply`:

````javascript
reply("Apenas administradores podem usar este comando.")
````

Envio em index.js:29367 — `reply`:

````javascript
reply("Por favor, marque um usuário ou responda a uma mensagem.")
````

Envio em index.js:29372 — `reply`:

````javascript
reply(`@${getUserName(userId)} não é um parceiro.`, {
              mentions: [userIdLid]
            })
````

Envio em index.js:29378 — `reply`:

````javascript
reply(`✅ @${getUserName(userId)} não é mais um parceiro.`, {
            mentions: [userIdLid]
          })
````

Envio em index.js:29383 — `reply`:

````javascript
reply("Ocorreu um erro ao remover a parceria 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 29363:
````javascript
userId = menc_os2
````

Linha 29365:
````javascript
userId = info.message.extendedTextMessage.contextInfo.participant
````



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

### Retorno de getUserName — [start/dados/src/utils/helpers.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:451>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 452:
````javascript
return 'unknown';
````

### Retorno de saveParceriasData — [start/dados/src/utils/database.js:1366](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1366>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
29359: se (!isGroup)
29360: se (!isGroupAdmin)
29362: se (menc_os2)
29364: se (isQuotedMsg)
29371: se (!parceriasData.partners[userIdLid])
````
Barreiras locais de papel/contexto:

index.js:29359
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos.");
````

index.js:29360
````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem usar este comando.");
````

**Local:** [index.js:29356](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29356>) até linha 29385.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'delparceria':
      case 'delpartnership':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos.");
          if (!isGroupAdmin) return reply("Apenas administradores podem usar este comando.");
          let userId;
          if (menc_os2) {
            userId = menc_os2;
          } else if (isQuotedMsg) {
            userId = info.message.extendedTextMessage.contextInfo.participant;
          } else {
            return reply("Por favor, marque um usuário ou responda a uma mensagem.");
          }
          // Normaliza para LID e busca no map
          const userIdLid = await getLidFromJidCached(nazu, userId);
          if (!parceriasData.partners[userIdLid]) {
            return reply(`@${getUserName(userId)} não é um parceiro.`, {
              mentions: [userIdLid]
            });
          }
          delete parceriasData.partners[userId];
          saveParceriasData(from, parceriasData);
          await reply(`✅ @${getUserName(userId)} não é mais um parceiro.`, {
            mentions: [userIdLid]
          });
        } catch (e) {
          console.error('Erro no comando delparceria:', e);
          await reply("Ocorreu um erro ao remover a parceria 💔");
        }
        break;
````

### Funções vinculadas

- [getLidFromJidCached — start/dados/src/utils/helpers.js:71](../funcoes/F01373.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [saveParceriasData — start/dados/src/utils/database.js:1366](../funcoes/F01268.md)
- [isValidJid — start/dados/src/utils/helpers.js:448](../funcoes/F01401.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0484 — !modoparceria

---
**Comando(s):** `!modoparceria`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem usar este comando.");
````


**Resposta:**

Envio em index.js:29388 — `reply`:

````javascript
reply("Este comando só funciona em grupos.")
````

Envio em index.js:29389 — `reply`:

````javascript
reply("Apenas administradores podem usar este comando.")
````

Envio em index.js:29392 — `reply`:

````javascript
reply(`✅ Sistema de parcerias ${parceriasData.active ? 'ativado' : 'desativado'} com sucesso!`)
````

Envio em index.js:29395 — `reply`:

````javascript
reply("Ocorreu um erro ao alterar o modo de parcerias 💔")
````



### Retorno de saveParceriasData — [start/dados/src/utils/database.js:1366](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1366>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
29388: se (!isGroup)
29389: se (!isGroupAdmin)
````
Barreiras locais de papel/contexto:

index.js:29388
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos.");
````

index.js:29389
````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem usar este comando.");
````

**Local:** [index.js:29386](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29386>) até linha 29397.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'modoparceria':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos.");
          if (!isGroupAdmin) return reply("Apenas administradores podem usar este comando.");
          parceriasData.active = !parceriasData.active;
          saveParceriasData(from, parceriasData);
          await reply(`✅ Sistema de parcerias ${parceriasData.active ? 'ativado' : 'desativado'} com sucesso!`);
        } catch (e) {
          console.error('Erro no comando modoparceria:', e);
          await reply("Ocorreu um erro ao alterar o modo de parcerias 💔");
        }
        break;
````

### Funções vinculadas

- [saveParceriasData — start/dados/src/utils/database.js:1366](../funcoes/F01268.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0485 — !antifig

---
**Comando(s):** `!antifig`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem gerenciar o antifig.");
````


**Resposta:**

Envio em index.js:29400 — `reply`:

````javascript
reply("Este comando só funciona em grupos.")
````

Envio em index.js:29401 — `reply`:

````javascript
reply("Apenas administradores podem gerenciar o antifig.")
````

Envio em index.js:29408 — `reply`:

````javascript
reply(`✅ Antifig ${status}! Figurinhas ${groupData.antifig.enabled ? "serão apagadas e o remetente receberá advertências" : "agora são permitidas"}.`)
````

Envio em index.js:29411 — `reply`:

````javascript
reply("Ocorreu um erro ao gerenciar o antifig 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 29407:
````javascript
status = groupData.antifig.enabled ? "ativado" : "desativado"
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
29400: se (!isGroup)
29401: se (!isGroupAdmin)
````
Barreiras locais de papel/contexto:

index.js:29400
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos.");
````

index.js:29401
````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem gerenciar o antifig.");
````

**Local:** [index.js:29398](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29398>) até linha 29413.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'antifig':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos.");
          if (!isGroupAdmin) return reply("Apenas administradores podem gerenciar o antifig.");
          
          groupData.antifig = groupData.antifig || {};
          
          groupData.antifig.enabled = !groupData.antifig.enabled;
          fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
          const status = groupData.antifig.enabled ? "ativado" : "desativado";
          await reply(`✅ Antifig ${status}! Figurinhas ${groupData.antifig.enabled ? "serão apagadas e o remetente receberá advertências" : "agora são permitidas"}.`);
        } catch (e) {
          console.error('Erro no comando antifig:', e);
          await reply("Ocorreu um erro ao gerenciar o antifig 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0486 — !addblacklist

---
**Comando(s):** `!addblacklist` / `!blacklist`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
````


**Resposta:**

Envio em index.js:29417 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:29418 — `reply`:

````javascript
reply("Você precisa ser administrador 💔")
````

Envio em index.js:29444 — `reply`:

````javascript
reply(`Marque o usuário ou forneça o número (ex: ${prefix}addblacklist 5511999998888 motivo).`)
````

Envio em index.js:29452 — `reply`:

````javascript
reply("❌ Este usuário já está na blacklist.")
````

Envio em index.js:29459 — `reply`:

````javascript
reply(`✅ @${getUserName(targetUser)} foi adicionado à blacklist.\nMotivo: ${reason}`, {
            mentions: [targetUser]
          })
````

Envio em index.js:29464 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 29419:
````javascript
targetUser = menc_os2 || null
````

Linha 29421:
````javascript
firstArg = q.trim().split(/\s+/)[0]
````

Linha 29423:
````javascript
targetUser = firstArg
````

Linha 29425:
````javascript
cleanNumber = firstArg.replace(/\D/g, '')
````

Linha 29427:
````javascript
candidateJid = buildUserId(cleanNumber, config)
````

Linha 29429:
````javascript
participant = groupMetadata.participants.find(p => p.id === candidateJid || p.lid === candidateJid || (p.lid && p.lid.includes(cleanNumber)))
````

Linha 29430:
````javascript
targetUser = participant.lid
````

Linha 29431:
````javascript
targetUser = participant.id
````

Linha 29435:
````javascript
lid = await getLidFromJidCached(nazu, candidateJid)
````

Linha 29436:
````javascript
targetUser = lid && lid.includes('@lid') ? lid : candidateJid
````

Linha 29438:
````javascript
targetUser = candidateJid
````

Linha 29445:
````javascript
reason = args.length > 1 ? args.slice(1).join(' ') : "Motivo não informado"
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

### Retorno de buildGroupFilePath — [index.js:904](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:904>)

### Retorno de getUserName — [start/dados/src/utils/helpers.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:451>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 452:
````javascript
return 'unknown';
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(groupFilePath)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
29417: se (!isGroup)
29418: se (!isGroupAdmin)
29420: se (!targetUser && q && q.trim())
29422: se ((isValidJid(firstArg) || isValidLid(firstArg)) && firstArg.includes('@'))
29426: se (cleanNumber.length >= 10)
29428: se (groupMetadata?.participants)
29430: se (participant?.lid)
29431: se (participant?.id)
29433: se (!targetUser)
29444: se (!targetUser)
29452: se (groupData.blacklist[targetUser])
````
Barreiras locais de papel/contexto:

index.js:29417
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

index.js:29418
````javascript
if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
````

**Local:** [index.js:29414](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29414>) até linha 29466.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'addblacklist':
      case 'blacklist':
        try {
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
          let targetUser = menc_os2 || null;
          if (!targetUser && q && q.trim()) {
            const firstArg = q.trim().split(/\s+/)[0];
            if ((isValidJid(firstArg) || isValidLid(firstArg)) && firstArg.includes('@')) {
              targetUser = firstArg;
            } else {
              const cleanNumber = firstArg.replace(/\D/g, '');
              if (cleanNumber.length >= 10) {
                const candidateJid = buildUserId(cleanNumber, config);
                if (groupMetadata?.participants) {
                  const participant = groupMetadata.participants.find(p => p.id === candidateJid || p.lid === candidateJid || (p.lid && p.lid.includes(cleanNumber)));
                  if (participant?.lid) targetUser = participant.lid;
                  else if (participant?.id) targetUser = participant.id;
                }
                if (!targetUser) {
                  try {
                    const lid = await getLidFromJidCached(nazu, candidateJid);
                    targetUser = lid && lid.includes('@lid') ? lid : candidateJid;
                  } catch (err) {
                    targetUser = candidateJid;
                  }
                }
              }
            }
          }
          if (!targetUser) return reply(`Marque o usuário ou forneça o número (ex: ${prefix}addblacklist 5511999998888 motivo).`);
          const reason = args.length > 1 ? args.slice(1).join(' ') : "Motivo não informado";
          const groupFilePath = buildGroupFilePath(from);
          let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
            blacklist: {}
          };
          
          groupData.blacklist = groupData.blacklist || {};
          if (groupData.blacklist[targetUser]) return reply("❌ Este usuário já está na blacklist.");
          
          groupData.blacklist[targetUser] = {
            reason,
            timestamp: Date.now()
          };
          fs.writeFileSync(groupFilePath, JSON.stringify(groupData, null, 2));
          reply(`✅ @${getUserName(targetUser)} foi adicionado à blacklist.\nMotivo: ${reason}`, {
            mentions: [targetUser]
          });
        } catch (e) {
          console.error(e);
          reply("Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [isValidJid — start/dados/src/utils/helpers.js:448](../funcoes/F01401.md)
- [isValidLid — start/dados/src/utils/helpers.js:447](../funcoes/F01400.md)
- [buildUserId — start/dados/src/utils/helpers.js:476](../funcoes/F01404.md)
- [getLidFromJidCached — start/dados/src/utils/helpers.js:71](../funcoes/F01373.md)
- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim`, `q.trim().split`, `firstArg.includes`, `firstArg.replace`, `groupMetadata.participants.find`, `p.lid.includes`, `lid.includes`, `args.slice(1).join`, `args.slice`, `fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `Date.now`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0487 — !delblacklist

---
**Comando(s):** `!delblacklist` / `!unblacklist`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
````


**Resposta:**

Envio em index.js:29470 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:29471 — `reply`:

````javascript
reply("Você precisa ser administrador 💔")
````

Envio em index.js:29497 — `reply`:

````javascript
reply(`Marque o usuário ou forneça o número (ex: ${prefix}delblacklist 5511999998888).`)
````

Envio em index.js:29504 — `reply`:

````javascript
reply("❌ Este usuário não está na blacklist.")
````

Envio em index.js:29507 — `reply`:

````javascript
reply(`✅ @${getUserName(targetUser)} foi removido da blacklist.`, {
            mentions: [targetUser]
          })
````

Envio em index.js:29512 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 29472:
````javascript
targetUser = menc_os2 || null
````

Linha 29474:
````javascript
firstArg = q.trim().split(/\s+/)[0]
````

Linha 29476:
````javascript
targetUser = firstArg
````

Linha 29478:
````javascript
cleanNumber = firstArg.replace(/\D/g, '')
````

Linha 29480:
````javascript
candidateJid = buildUserId(cleanNumber, config)
````

Linha 29482:
````javascript
participant = groupMetadata.participants.find(p => p.id === candidateJid || p.lid === candidateJid || (p.lid && p.lid.includes(cleanNumber)))
````

Linha 29483:
````javascript
targetUser = participant.lid
````

Linha 29484:
````javascript
targetUser = participant.id
````

Linha 29488:
````javascript
lid = await getLidFromJidCached(nazu, candidateJid)
````

Linha 29489:
````javascript
targetUser = lid && lid.includes('@lid') ? lid : candidateJid
````

Linha 29491:
````javascript
targetUser = candidateJid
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

### Retorno de buildGroupFilePath — [index.js:904](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:904>)

### Retorno de getUserName — [start/dados/src/utils/helpers.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:451>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 452:
````javascript
return 'unknown';
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(groupFilePath)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
29470: se (!isGroup)
29471: se (!isGroupAdmin)
29473: se (!targetUser && q && q.trim())
29475: se ((isValidJid(firstArg) || isValidLid(firstArg)) && firstArg.includes('@'))
29479: se (cleanNumber.length >= 10)
29481: se (groupMetadata?.participants)
29483: se (participant?.lid)
29484: se (participant?.id)
29486: se (!targetUser)
29497: se (!targetUser)
29504: se (!groupData.blacklist[targetUser])
````
Barreiras locais de papel/contexto:

index.js:29470
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

index.js:29471
````javascript
if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
````

**Local:** [index.js:29467](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29467>) até linha 29514.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'delblacklist':
      case 'unblacklist':
        try {
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
          let targetUser = menc_os2 || null;
          if (!targetUser && q && q.trim()) {
            const firstArg = q.trim().split(/\s+/)[0];
            if ((isValidJid(firstArg) || isValidLid(firstArg)) && firstArg.includes('@')) {
              targetUser = firstArg;
            } else {
              const cleanNumber = firstArg.replace(/\D/g, '');
              if (cleanNumber.length >= 10) {
                const candidateJid = buildUserId(cleanNumber, config);
                if (groupMetadata?.participants) {
                  const participant = groupMetadata.participants.find(p => p.id === candidateJid || p.lid === candidateJid || (p.lid && p.lid.includes(cleanNumber)));
                  if (participant?.lid) targetUser = participant.lid;
                  else if (participant?.id) targetUser = participant.id;
                }
                if (!targetUser) {
                  try {
                    const lid = await getLidFromJidCached(nazu, candidateJid);
                    targetUser = lid && lid.includes('@lid') ? lid : candidateJid;
                  } catch (err) {
                    targetUser = candidateJid;
                  }
                }
              }
            }
          }
          if (!targetUser) return reply(`Marque o usuário ou forneça o número (ex: ${prefix}delblacklist 5511999998888).`);
          const groupFilePath = buildGroupFilePath(from);
          let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
            blacklist: {}
          };
          
          groupData.blacklist = groupData.blacklist || {};
          if (!groupData.blacklist[targetUser]) return reply("❌ Este usuário não está na blacklist.");
          delete groupData.blacklist[targetUser];
          fs.writeFileSync(groupFilePath, JSON.stringify(groupData, null, 2));
          reply(`✅ @${getUserName(targetUser)} foi removido da blacklist.`, {
            mentions: [targetUser]
          });
        } catch (e) {
          console.error(e);
          reply("Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [isValidJid — start/dados/src/utils/helpers.js:448](../funcoes/F01401.md)
- [isValidLid — start/dados/src/utils/helpers.js:447](../funcoes/F01400.md)
- [buildUserId — start/dados/src/utils/helpers.js:476](../funcoes/F01404.md)
- [getLidFromJidCached — start/dados/src/utils/helpers.js:71](../funcoes/F01373.md)
- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim`, `q.trim().split`, `firstArg.includes`, `firstArg.replace`, `groupMetadata.participants.find`, `p.lid.includes`, `lid.includes`, `fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0488 — !listblacklist

---
**Comando(s):** `!listblacklist`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
````


**Resposta:**

Envio em index.js:29517 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:29518 — `reply`:

````javascript
reply("Você precisa ser administrador 💔")
````

Envio em index.js:29525 — `reply`:

````javascript
reply("📋 A blacklist está vazia.")
````

Envio em index.js:29530 — `reply`:

````javascript
reply(text, {
            mentions: Object.keys(groupData.blacklist)
          })
````

Envio em index.js:29535 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 29526:
````javascript
text = "📋 *Lista de Usuários na Blacklist*\n\n"
````

Linha 29528:
````javascript
text += `👤 @${getUserName(user)}\n📝 Motivo: ${data.reason}\n🕒 Adicionado em: ${new Date(data.timestamp).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}\n\n`
````



### Retorno de buildGroupFilePath — [index.js:904](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:904>)

### Retorno de getUserName — [start/dados/src/utils/helpers.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:451>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 452:
````javascript
return 'unknown';
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(groupFilePath)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
29517: se (!isGroup)
29518: se (!isGroupAdmin)
29525: se (Object.keys(groupData.blacklist).length === 0)
````
Barreiras locais de papel/contexto:

index.js:29517
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

index.js:29518
````javascript
if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
````

**Local:** [index.js:29515](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29515>) até linha 29537.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'listblacklist':
        try {
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
          const groupFilePath = buildGroupFilePath(from);
          let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
            blacklist: {}
          };
          
          groupData.blacklist = groupData.blacklist || {};
          if (Object.keys(groupData.blacklist).length === 0) return reply("📋 A blacklist está vazia.");
          let text = "📋 *Lista de Usuários na Blacklist*\n\n";
          for (const [user, data] of Object.entries(groupData.blacklist)) {
            text += `👤 @${getUserName(user)}\n📝 Motivo: ${data.reason}\n🕒 Adicionado em: ${new Date(data.timestamp).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}\n\n`;
          }
          reply(text, {
            mentions: Object.keys(groupData.blacklist)
          });
        } catch (e) {
          console.error(e);
          reply("Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `Object.keys`, `Object.entries`, `new Date(data.timestamp).toLocaleString`, `console.error`


# C0489 — !adv

---
**Comando(s):** `!adv` / `!advertir` / `!warning`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
````


**Resposta:**

Envio em index.js:29542 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:29543 — `reply`:

````javascript
reply("Você precisa ser administrador 💔")
````

Envio em index.js:29544 — `reply`:

````javascript
reply("Marque um usuário 🙄")
````

Envio em index.js:29545 — `reply`:

````javascript
reply("❌ Não posso advertir a mim mesma!")
````

Envio em index.js:29566 — `reply`:

````javascript
reply(`🚫 @${getUserName(menc_os2)} recebeu 3 advertências e foi banido!\nÚltima advertência: ${reason}`, {
              mentions: [menc_os2]
            })
````

Envio em index.js:29570 — `reply`:

````javascript
reply(`⚠️ @${getUserName(menc_os2)} recebeu uma advertência (${warningCount}/3).\nMotivo: ${reason}`, {
              mentions: [menc_os2]
            })
````

Envio em index.js:29576 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 29546:
````javascript
reason = q.includes(' ') ? q.split(' ').slice(1).join(' ') : "Motivo não informado"
````

Linha 29547:
````javascript
groupFilePath = buildGroupFilePath(from)
````

Linha 29548:
````javascript
groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
            warnings: {}
          }
````

Linha 29560:
````javascript
warningCount = groupData.warnings[menc_os2].length
````



### Retorno de buildGroupFilePath — [index.js:904](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:904>)

### Retorno de getUserName — [start/dados/src/utils/helpers.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:451>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 452:
````javascript
return 'unknown';
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(groupFilePath)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
29542: se (!isGroup)
29543: se (!isGroupAdmin)
29544: se (!menc_os2)
29545: se (menc_os2 === botNumber)
29562: se (warningCount >= 3)
````
Barreiras locais de papel/contexto:

index.js:29542
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

index.js:29543
````javascript
if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
````

**Local:** [index.js:29538](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29538>) até linha 29578.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'adv':
      case 'advertir':
      case 'warning':
        try {
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
          if (!menc_os2) return reply("Marque um usuário 🙄");
          if (menc_os2 === botNumber) return reply("❌ Não posso advertir a mim mesma!");
          const reason = q.includes(' ') ? q.split(' ').slice(1).join(' ') : "Motivo não informado";
          const groupFilePath = buildGroupFilePath(from);
          let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
            warnings: {}
          };
          
          groupData.warnings = groupData.warnings || {};
          
          groupData.warnings[menc_os2] = groupData.warnings[menc_os2] || [];
          groupData.warnings[menc_os2].push({
            reason,
            timestamp: Date.now(),
            issuer: sender
          });
          const warningCount = groupData.warnings[menc_os2].length;
          fs.writeFileSync(groupFilePath, JSON.stringify(groupData, null, 2));
          if (warningCount >= 3) {
            await nazu.groupParticipantsUpdate(from, [menc_os2], 'remove');
            delete groupData.warnings[menc_os2];
            fs.writeFileSync(groupFilePath, JSON.stringify(groupData, null, 2));
            reply(`🚫 @${getUserName(menc_os2)} recebeu 3 advertências e foi banido!\nÚltima advertência: ${reason}`, {
              mentions: [menc_os2]
            });
          } else {
            reply(`⚠️ @${getUserName(menc_os2)} recebeu uma advertência (${warningCount}/3).\nMotivo: ${reason}`, {
              mentions: [menc_os2]
            });
          }
        } catch (e) {
          console.error(e);
          reply("Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.includes`, `q.split(' ').slice(1).join`, `q.split(' ').slice`, `q.split`, `fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `groupData.warnings[menc_os2].push`, `Date.now`, `fs.writeFileSync`, `JSON.stringify`, `nazu.groupParticipantsUpdate`, `console.error`


# C0490 — !removeradv

---
**Comando(s):** `!removeradv` / `!rmadv` / `!unwarning`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
````


**Resposta:**

Envio em index.js:29583 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:29584 — `reply`:

````javascript
reply("Você precisa ser administrador 💔")
````

Envio em index.js:29585 — `reply`:

````javascript
reply("Marque um usuário 🙄")
````

Envio em index.js:29592 — `reply`:

````javascript
reply("❌ Este usuário não tem advertências.")
````

Envio em index.js:29596 — `reply`:

````javascript
reply(`✅ Uma advertência foi removida de @${getUserName(menc_os2)}. Advertências restantes: ${groupData.warnings[menc_os2]?.length || 0}/3`, {
            mentions: [menc_os2]
          })
````

Envio em index.js:29601 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 29586:
````javascript
groupFilePath = buildGroupFilePath(from)
````

Linha 29587:
````javascript
groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
            warnings: {}
          }
````



### Retorno de buildGroupFilePath — [index.js:904](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:904>)

### Retorno de getUserName — [start/dados/src/utils/helpers.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:451>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 452:
````javascript
return 'unknown';
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(groupFilePath)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
29583: se (!isGroup)
29584: se (!isGroupAdmin)
29585: se (!menc_os2)
29592: se (!groupData.warnings[menc_os2] || groupData.warnings[menc_os2].length === 0)
29594: se (groupData.warnings[menc_os2].length === 0)
````
Barreiras locais de papel/contexto:

index.js:29583
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

index.js:29584
````javascript
if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
````

**Local:** [index.js:29579](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29579>) até linha 29603.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'removeradv':
      case 'rmadv':
      case 'unwarning':
        try {
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
          if (!menc_os2) return reply("Marque um usuário 🙄");
          const groupFilePath = buildGroupFilePath(from);
          let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
            warnings: {}
          };
          
          groupData.warnings = groupData.warnings || {};
          if (!groupData.warnings[menc_os2] || groupData.warnings[menc_os2].length === 0) return reply("❌ Este usuário não tem advertências.");
          groupData.warnings[menc_os2].pop();
          if (groupData.warnings[menc_os2].length === 0) delete groupData.warnings[menc_os2];
          fs.writeFileSync(groupFilePath, JSON.stringify(groupData, null, 2));
          reply(`✅ Uma advertência foi removida de @${getUserName(menc_os2)}. Advertências restantes: ${groupData.warnings[menc_os2]?.length || 0}/3`, {
            mentions: [menc_os2]
          });
        } catch (e) {
          console.error(e);
          reply("Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `groupData.warnings[menc_os2].pop`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0491 — !listadv

---
**Comando(s):** `!listadv` / `!warninglist`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
````


**Resposta:**

Envio em index.js:29607 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:29608 — `reply`:

````javascript
reply("Você precisa ser administrador 💔")
````

Envio em index.js:29615 — `reply`:

````javascript
reply("📋 Não há advertências ativas no grupo.")
````

Envio em index.js:29630 — `reply`:

````javascript
reply(text, {
            mentions: [...Object.keys(groupData.warnings), ...Object.values(groupData.warnings).flatMap(w => Array.isArray(w) ? w.map(warn => warn.issuer) : [])]
          })
````

Envio em index.js:29635 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 29616:
````javascript
text = "📋 *Lista de Advertências*\n\n"
````

Linha 29620:
````javascript
text += `👤 @${getUserName(user)} (${warnings.length}/3)\n`
````

Linha 29622:
````javascript
text += `  ${index + 1}. Motivo: ${warn.reason}\n`
````

Linha 29623:
````javascript
text += `     Por: @${getUserName(warn.issuer)}\n`
````

Linha 29624:
````javascript
text += `     Em: ${new Date(warn.timestamp).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}\n`
````

Linha 29626:
````javascript
text += "\n"
````



### Retorno de buildGroupFilePath — [index.js:904](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:904>)

### Retorno de getUserName — [start/dados/src/utils/helpers.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:451>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 452:
````javascript
return 'unknown';
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(groupFilePath)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
29607: se (!isGroup)
29608: se (!isGroupAdmin)
29615: se (Object.keys(groupData.warnings).length === 0)
29619: se (Array.isArray(warnings))
````
Barreiras locais de papel/contexto:

index.js:29607
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

index.js:29608
````javascript
if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
````

**Local:** [index.js:29604](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29604>) até linha 29637.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'listadv':
      case 'warninglist':
        try {
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
          const groupFilePath = buildGroupFilePath(from);
          let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
            warnings: {}
          };
          
          groupData.warnings = groupData.warnings || {};
          if (Object.keys(groupData.warnings).length === 0) return reply("📋 Não há advertências ativas no grupo.");
          let text = "📋 *Lista de Advertências*\n\n";
          for (const [user, warnings] of Object.entries(groupData.warnings)) {
            try {
              if (Array.isArray(warnings)) {
                text += `👤 @${getUserName(user)} (${warnings.length}/3)\n`;
                warnings.forEach((warn, index) => {
                  text += `  ${index + 1}. Motivo: ${warn.reason}\n`;
                  text += `     Por: @${getUserName(warn.issuer)}\n`;
                  text += `     Em: ${new Date(warn.timestamp).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}\n`;
                });
                text += "\n";
              }
            } catch (e) {}
          }
          reply(text, {
            mentions: [...Object.keys(groupData.warnings), ...Object.values(groupData.warnings).flatMap(w => Array.isArray(w) ? w.map(warn => warn.issuer) : [])]
          });
        } catch (e) {
          console.error(e);
          reply("Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `Object.keys`, `Object.entries`, `Array.isArray`, `warnings.forEach`, `new Date(warn.timestamp).toLocaleString`, `Object.values(groupData.warnings).flatMap`, `Object.values`, `w.map`, `console.error`


# C0492 — !suporte

---
**Comando(s):** `!suporte` / `!ticketsuporte` / `!suporteticket` / `!ticket`

**Permissão:** Condicional — Jogador / Admin do grupo / Somente dono.

Há barreiras condicionais. As condições literais abaixo, incluindo subações, são a autoridade; não são equivalentes a uma única permissão.

**Resposta:**

Envio em index.js:29643 — `reply`:

````javascript
reply('Use este comando no grupo para abrir um ticket.')
````

Envio em index.js:29650 — `reply`:

````javascript
reply('Você precisa ser administrador 💔')
````

Envio em index.js:29652 — `reply`:

````javascript
reply('✅ *Modo suporte ativado!* Agora membros podem solicitar tickets.')
````

Envio em index.js:29656 — `reply`:

````javascript
reply('Você precisa ser administrador 💔')
````

Envio em index.js:29658 — `reply`:

````javascript
reply('⚠️ *Modo suporte desativado!*')
````

Envio em index.js:29672 — `reply`:

````javascript
reply(`⚠️ Você já tem um ticket pendente: *${createResult.existingTicket.id}*`)
````

Envio em index.js:29674 — `reply`:

````javascript
reply(`⚠️ ${createResult.message || 'Não foi possível criar o ticket.'}`)
````

Envio em index.js:29679 — `reply`:

````javascript
reply(`✅ Ticket criado! ID: *${ticket.id}*\n${aheadText}\nUm admin vai falar com você no privado.`)
````

Envio em index.js:29693 — `sendMessage`:

````javascript
nazu.sendMessage(adminId, { text: adminMessage, mentions: [ticket.userId] })
````

Envio em index.js:29699 — `reply`:

````javascript
reply('Ocorreu um erro 💔')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 29661:
````javascript
reason = q?.trim() || ''
````

Linha 29662:
````javascript
createResult = createSupportTicket({
            groupId: from,
            groupName: groupName || null,
            userId: sender,
            userName: getUserName(sender),
            message: reason
          })
````

Linha 29678:
````javascript
aheadText = ahead > 0 ? `Há ${ahead} ticket(s) na fila na sua frente.` : 'Você é o próximo da fila.'
````

Linha 29681:
````javascript
userMention = `@${String(ticket.userId).split('@')[0]}`
````

Linha 29682:
````javascript
adminMessage =
            `🧾 *Novo Ticket de Suporte*\n\n` +
            `ID: *${ticket.id}*\n` +
            `Grupo: ${groupName || from}\n` +
            `Usuário: ${userMention}\n` +
            (reason ? `Mensagem: ${reason}\n` : '') +
            `Fila: ${ahead} na frente\n\n` +
            `Para aceitar, envie no meu PV:\n${prefix}ticketaceitar ${ticket.id}`
````



### Retorno de setSupportMode — [start/dados/src/utils/database.js:608](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:608>)

### Retorno de createSupportTicket — [start/dados/src/utils/database.js:630](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:630>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 632:
````javascript
return { success: false, message: 'Dados insuficientes para criar o ticket.' };
````

Linha 637:
````javascript
return { success: false, message: 'O modo de suporte não está ativo neste grupo.' };
````

Linha 646:
````javascript
return {
      success: false,
      message: 'Você já possui um ticket pendente neste grupo.',
      existingTicket: groupData.tickets[pendingTicketId]
    };
````

Linha 687:
````javascript
return {
    success: true,
    ticket,
    position: groupData.queue.length,
    ahead
  };
````

Montagem dos retornos:

Linha 634:
````javascript
data = loadSupportTicketsData()
````

Linha 635:
````javascript
groupData = ensureSupportGroupData(data, groupId)
````

Linha 640:
````javascript
pendingTicketId = groupData.queue.find(id => {
    const t = groupData.tickets?.[id];
    return t && t.status === 'pending' && idsMatch(t.userId, userId);
  })
````

Linha 641:
````javascript
t = groupData.tickets?.[id]
````

Linha 654:
````javascript
nextId = Number.isFinite(groupData.lastId) ? groupData.lastId + 1 : 1
````

Linha 655:
````javascript
nextId = 1
````

Linha 656:
````javascript
nextId = 1
````

Linha 658:
````javascript
ticketId = String(nextId)
````

Linha 662:
````javascript
nextId += 1
````

Linha 663:
````javascript
nextId = 1
````

Linha 664:
````javascript
ticketId = String(nextId)
````

Linha 669:
````javascript
ticket = {
    id: ticketId,
    groupId,
    groupName: groupName || null,
    userId,
    userName: userName || null,
    message: message || null,
    status: 'pending',
    createdAt: new Date().toISOString(),
    acceptedBy: null,
    acceptedAt: null
  }
````

Linha 683:
````javascript
ahead = groupData.queue.length
````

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
29643: se (!isGroup)
29649: se (enableActions.includes(action))
29650: se (!isGroupAdmin)
29655: se (disableActions.includes(action))
29656: se (!isGroupAdmin)
29670: se (!createResult.success)
29671: se (createResult.existingTicket?.id)
````
Barreiras locais de papel/contexto:

index.js:29643
````javascript
if (!isGroup) return reply('Use este comando no grupo para abrir um ticket.');
````

index.js:29650
````javascript
if (!isGroupAdmin) return reply('Você precisa ser administrador 💔');
````

index.js:29656
````javascript
if (!isGroupAdmin) return reply('Você precisa ser administrador 💔');
````

**Local:** [index.js:29638](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29638>) até linha 29701.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'suporte':
      case 'ticketsuporte':
      case 'suporteticket':
      case 'ticket':
        try {
          if (!isGroup) return reply('Use este comando no grupo para abrir um ticket.');

          const action = (args[0] || '').toLowerCase();
          const enableActions = ['on', 'ativar', 'ligar', 'enable'];
          const disableActions = ['off', 'desativar', 'desligar', 'disable'];

          if (enableActions.includes(action)) {
            if (!isGroupAdmin) return reply('Você precisa ser administrador 💔');
            setSupportMode(from, true);
            return reply('✅ *Modo suporte ativado!* Agora membros podem solicitar tickets.');
          }

          if (disableActions.includes(action)) {
            if (!isGroupAdmin) return reply('Você precisa ser administrador 💔');
            setSupportMode(from, false);
            return reply('⚠️ *Modo suporte desativado!*');
          }

          const reason = q?.trim() || '';
          const createResult = createSupportTicket({
            groupId: from,
            groupName: groupName || null,
            userId: sender,
            userName: getUserName(sender),
            message: reason
          });

          if (!createResult.success) {
            if (createResult.existingTicket?.id) {
              return reply(`⚠️ Você já tem um ticket pendente: *${createResult.existingTicket.id}*`);
            }
            return reply(`⚠️ ${createResult.message || 'Não foi possível criar o ticket.'}`);
          }

          const { ticket, ahead } = createResult;
          const aheadText = ahead > 0 ? `Há ${ahead} ticket(s) na fila na sua frente.` : 'Você é o próximo da fila.';
          await reply(`✅ Ticket criado! ID: *${ticket.id}*\n${aheadText}\nUm admin vai falar com você no privado.`);

          const userMention = `@${String(ticket.userId).split('@')[0]}`;
          const adminMessage =
            `🧾 *Novo Ticket de Suporte*\n\n` +
            `ID: *${ticket.id}*\n` +
            `Grupo: ${groupName || from}\n` +
            `Usuário: ${userMention}\n` +
            (reason ? `Mensagem: ${reason}\n` : '') +
            `Fila: ${ahead} na frente\n\n` +
            `Para aceitar, envie no meu PV:\n${prefix}ticketaceitar ${ticket.id}`;

          const adminsToNotify = Array.isArray(groupAdmins) ? groupAdmins : [];
          for (const adminId of adminsToNotify) {
            await nazu.sendMessage(adminId, { text: adminMessage, mentions: [ticket.userId] }).catch(err => {
              console.error(`Erro ao notificar admin ${adminId}:`, err.message || err);
            });
          }
        } catch (e) {
          console.error(e);
          reply('Ocorreu um erro 💔');
        }
        break;
````

### Funções vinculadas

- [setSupportMode — start/dados/src/utils/database.js:608](../funcoes/F01231.md)
- [createSupportTicket — start/dados/src/utils/database.js:630](../funcoes/F01233.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [loadSupportTicketsData — start/dados/src/utils/database.js:573](../funcoes/F01228.md)
- [ensureSupportGroupData — start/dados/src/utils/database.js:588](../funcoes/F01230.md)
- [saveSupportTicketsData — start/dados/src/utils/database.js:577](../funcoes/F01229.md)
- [idsMatch — start/dados/src/utils/helpers.js:135](../funcoes/F01375.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`(args[0] || '').toLowerCase`, `enableActions.includes`, `disableActions.includes`, `q?.trim`, `String(ticket.userId).split`, `String`, `Array.isArray`, `nazu.sendMessage(adminId, { text: adminMessage, mentions: [ticket.userId] }).catch`, `console.error`


# C0493 — !ticketaceitar

---
**Comando(s):** `!ticketaceitar` / `!aceitarticket` / `!suporteaceitar` / `!ticket.aceitar`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:29707 — `reply`:

````javascript
reply('Use este comando no meu privado.')
````

Envio em index.js:29708 — `reply`:

````javascript
reply('Informe o ID do ticket.')
````

Envio em index.js:29712 — `reply`:

````javascript
reply('❌ Ticket não encontrado.')
````

Envio em index.js:29717 — `reply`:

````javascript
reply('❌ Não consegui validar o grupo deste ticket.')
````

Envio em index.js:29727 — `reply`:

````javascript
reply('❌ Apenas admins do grupo podem aceitar este ticket.')
````

Envio em index.js:29734 — `reply`:

````javascript
reply(
                `⚠️ Ticket já aceito por ${acceptedByMention}.`,
                { mentions: [acceptedBy] }
              )
````

Envio em index.js:29739 — `reply`:

````javascript
reply(`⚠️ ${acceptResult.message || 'Não foi possível aceitar o ticket.'}`)
````

Envio em index.js:29743 — `reply`:

````javascript
reply(
            `✅ Ticket *${ticketId}* aceito!\n` +
            `Entre em contato manualmente com ${acceptedMention}.`,
            { mentions: [ticket.userId] }
          )
````

Envio em index.js:29750 — `reply`:

````javascript
reply('Ocorreu um erro 💔')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 29710:
````javascript
ticketId = q.trim().split(/\s+/)[0]
````

Linha 29711:
````javascript
found = findSupportTicketById(ticketId)
````

Linha 29714:
````javascript
ticket = found.ticket
````

Linha 29729:
````javascript
acceptResult = acceptSupportTicket(ticketId, sender)
````

Linha 29732:
````javascript
acceptedBy = acceptResult.ticket.acceptedBy
````

Linha 29733:
````javascript
acceptedByMention = `@${String(acceptedBy).split('@')[0]}`
````

Linha 29742:
````javascript
acceptedMention = `@${String(ticket.userId).split('@')[0]}`
````



### Retorno de findSupportTicketById — [start/dados/src/utils/database.js:616](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:616>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 624:
````javascript
return { ticket, groupId, data, groupData };
````

Montagem dos retornos:

Linha 618:
````javascript
data = loadSupportTicketsData()
````

Linha 621:
````javascript
groupData = ensureSupportGroupData(data, groupId)
````

Linha 622:
````javascript
ticket = groupData.tickets?.[ticketId]
````

### Retorno de getCachedGroupMetadata — [index.js:1088](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:1088>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1094:
````javascript
return cached;
````

Linha 1099:
````javascript
return freshData;
````

Montagem dos retornos:

Linha 1090:
````javascript
optimizer = await initializePerformanceOptimizer()
````

Linha 1092:
````javascript
cached = await optimizer.modules.cacheManager.getIndexGroupMeta(groupId)
````

Linha 1097:
````javascript
freshData = await nazu.groupMetadata(groupId).catch(() => ({}))
````

### Retorno de convertIdsToLid — [start/dados/src/utils/helpers.js:111](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:111>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 125:
````javascript
return converted;
````

Montagem dos retornos:

Linha 114:
````javascript
converted = []
````

### Retorno de idInArray — [start/dados/src/utils/helpers.js:149](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:149>)

### Retorno de acceptSupportTicket — [start/dados/src/utils/database.js:695](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:695>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 698:
````javascript
return { success: false, message: 'Ticket não encontrado.' };
````

Linha 703:
````javascript
return { success: false, alreadyAccepted: true, ticket };
````

Linha 713:
````javascript
return { success: true, ticket };
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
29707: se (isGroup)
29708: se (!q)
29712: se (!found || !found.ticket)
29716: se (!groupMeta || !groupMeta.participants)
29727: se (!isTicketAdmin)
29730: se (!acceptResult.success)
29731: se (acceptResult.alreadyAccepted && acceptResult.ticket?.acceptedBy)
````
Barreiras locais de papel/contexto:

index.js:29707
````javascript
if (isGroup) return reply('Use este comando no meu privado.');
````

**Local:** [index.js:29702](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29702>) até linha 29752.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ticketaceitar':
      case 'aceitarticket':
      case 'suporteaceitar':
      case 'ticket.aceitar':
        try {
          if (isGroup) return reply('Use este comando no meu privado.');
          if (!q) return reply('Informe o ID do ticket.');

          const ticketId = q.trim().split(/\s+/)[0];
          const found = findSupportTicketById(ticketId);
          if (!found || !found.ticket) return reply('❌ Ticket não encontrado.');

          const ticket = found.ticket;
          const groupMeta = await getCachedGroupMetadata(ticket.groupId).catch(() => null);
          if (!groupMeta || !groupMeta.participants) {
            return reply('❌ Não consegui validar o grupo deste ticket.');
          }

          const rawAdmins = groupMeta.participants
            .filter(p => p.admin === 'admin' || p.admin === 'superadmin' || p.admin === true)
            .map(p => p.lid || p.id)
            .filter(Boolean);

          const adminIds = await convertIdsToLid(nazu, rawAdmins);
          const isTicketAdmin = idInArray(sender, adminIds) || isOwner || isSubOwner;
          if (!isTicketAdmin) return reply('❌ Apenas admins do grupo podem aceitar este ticket.');

          const acceptResult = acceptSupportTicket(ticketId, sender);
          if (!acceptResult.success) {
            if (acceptResult.alreadyAccepted && acceptResult.ticket?.acceptedBy) {
              const acceptedBy = acceptResult.ticket.acceptedBy;
              const acceptedByMention = `@${String(acceptedBy).split('@')[0]}`;
              return reply(
                `⚠️ Ticket já aceito por ${acceptedByMention}.`,
                { mentions: [acceptedBy] }
              );
            }
            return reply(`⚠️ ${acceptResult.message || 'Não foi possível aceitar o ticket.'}`);
          }

          const acceptedMention = `@${String(ticket.userId).split('@')[0]}`;
          return reply(
            `✅ Ticket *${ticketId}* aceito!\n` +
            `Entre em contato manualmente com ${acceptedMention}.`,
            { mentions: [ticket.userId] }
          );
        } catch (e) {
          console.error(e);
          reply('Ocorreu um erro 💔');
        }
        break;
````

### Funções vinculadas

- [findSupportTicketById — start/dados/src/utils/database.js:616](../funcoes/F01232.md)
- [getCachedGroupMetadata — index.js:1088](../funcoes/F00031.md)
- [convertIdsToLid — start/dados/src/utils/helpers.js:111](../funcoes/F01374.md)
- [idInArray — start/dados/src/utils/helpers.js:149](../funcoes/F01376.md)
- [acceptSupportTicket — start/dados/src/utils/database.js:695](../funcoes/F01234.md)
- [loadSupportTicketsData — start/dados/src/utils/database.js:573](../funcoes/F01228.md)
- [ensureSupportGroupData — start/dados/src/utils/database.js:588](../funcoes/F01230.md)
- [initializePerformanceOptimizer — index.js:851](../funcoes/F00021.md)
- [getLidFromJidCached — start/dados/src/utils/helpers.js:71](../funcoes/F01373.md)
- [saveSupportTicketsData — start/dados/src/utils/database.js:577](../funcoes/F01229.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [isValidJid — start/dados/src/utils/helpers.js:448](../funcoes/F01401.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim().split`, `q.trim`, `getCachedGroupMetadata(ticket.groupId).catch`, `groupMeta.participants
            .filter(p => p.admin === 'admin' || p.admin === 'superadmin' || p.admin === true)
            .map(p => p.lid || p.id)
            .filter`, `groupMeta.participants
            .filter(p => p.admin === 'admin' || p.admin === 'superadmin' || p.admin === true)
            .map`, `groupMeta.participants
            .filter`, `String(acceptedBy).split`, `String`, `String(ticket.userId).split`, `console.error`


# C0494 — !soadm

---
**Comando(s):** `!soadm` / `!onlyadm` / `!soadmin`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:29757 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:29758 — `reply`:

````javascript
reply("você precisa ser adm 💔")
````

Envio em index.js:29769 — `reply`:

````javascript
reply(`✅ *Modo apenas adm ativado!* Agora apenas administrdores do grupo poderam utilizar o bot*`)
````

Envio em index.js:29771 — `reply`:

````javascript
reply('⚠️ *Modo apenas adm desativado!* Agora todos os membros podem utilizar o bot novamente.')
````

Envio em index.js:29775 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````



### Retorno de buildGroupFilePath — [index.js:904](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:904>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
29757: se (!isGroup)
29758: se (!isGroupAdmin)
29760: se (!groupData.soadm || groupData.soadm === undefined)
29768: se (groupData.soadm)
````
Barreiras locais de papel/contexto:

index.js:29757
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:29758
````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````

**Local:** [index.js:29753](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29753>) até linha 29777.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'soadm':
      case 'onlyadm':
      case 'soadmin':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("você precisa ser adm 💔");
          const groupFilePath = buildGroupFilePath(from);
          if (!groupData.soadm || groupData.soadm === undefined) {
            
            groupData.soadm = true;
          } else {
            
            groupData.soadm = !groupData.soadm;
          }
          fs.writeFileSync(groupFilePath, JSON.stringify(groupData));
          if (groupData.soadm) {
            await reply(`✅ *Modo apenas adm ativado!* Agora apenas administrdores do grupo poderam utilizar o bot*`);
          } else {
            await reply('⚠️ *Modo apenas adm desativado!* Agora todos os membros podem utilizar o bot novamente.');
          }
        } catch (e) {
          console.error(e);
          reply("ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0495 — !modolite

---
**Comando(s):** `!modolite` / `!litemode`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
````


**Resposta:**

Envio em index.js:29781 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:29782 — `reply`:

````javascript
reply("Você precisa ser administrador 💔")
````

Envio em index.js:29802 — `reply`:

````javascript
reply('👶 *Modo Lite ativado!* O conteúdo inapropriado para crianças será filtrado neste grupo.')
````

Envio em index.js:29804 — `reply`:

````javascript
reply('🔞 *Modo Lite desativado!* O conteúdo do menu de brincadeiras será exibido completamente.')
````

Envio em index.js:29808 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````



### Retorno de buildGroupFilePath — [index.js:904](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:904>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
29781: se (!isGroup)
29782: se (!isGroupAdmin)
29784: se (!groupData.modolite)
29787: se (groupData.hasOwnProperty('modoliteOff'))
29793: se (!groupData.modolite)
29796: se (groupData.hasOwnProperty('modoliteOff'))
29801: se (groupData.modolite)
````
Barreiras locais de papel/contexto:

index.js:29781
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

index.js:29782
````javascript
if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
````

**Local:** [index.js:29778](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29778>) até linha 29810.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'modolite':
      case 'litemode':
        try {
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
          const groupFilePath = buildGroupFilePath(from);
          if (!groupData.modolite) {
            
            groupData.modolite = true;
            if (groupData.hasOwnProperty('modoliteOff')) {
              delete groupData.modoliteOff;
            }
          } else {
            
            groupData.modolite = !groupData.modolite;
            if (!groupData.modolite) {
              
              groupData.modoliteOff = true;
            } else if (groupData.hasOwnProperty('modoliteOff')) {
              delete groupData.modoliteOff;
            }
          }
          fs.writeFileSync(groupFilePath, JSON.stringify(groupData, null, 2));
          if (groupData.modolite) {
            await reply('👶 *Modo Lite ativado!* O conteúdo inapropriado para crianças será filtrado neste grupo.');
          } else {
            await reply('🔞 *Modo Lite desativado!* O conteúdo do menu de brincadeiras será exibido completamente.');
          }
        } catch (e) {
          console.error(e);
          await reply("Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`groupData.hasOwnProperty`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0496 — !modoliteglobal

---
**Comando(s):** `!modoliteglobal`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
````


**Resposta:**

Envio em index.js:29813 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono 💔")
````

Envio em index.js:29823 — `reply`:

````javascript
reply('👶 *Modo Lite ativado globalmente!* O conteúdo inapropriado para crianças será filtrado em todos os grupos (a menos que seja explicitamente desativado em algum grupo).')
````

Envio em index.js:29825 — `reply`:

````javascript
reply('🔞 *Modo Lite desativado globalmente!* O conteúdo do menu de brincadeiras será exibido completamente (a menos que seja explicitamente ativado em algum grupo).')
````

Envio em index.js:29829 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
29813: se (!isOwner)
29816: se (!modoLiteGlobal.status)
29818: se (modoLiteGlobal.hasOwnProperty('forceOff'))
29822: se (modoLiteGlobal.status)
````
Barreiras locais de papel/contexto:

index.js:29813
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
````

**Local:** [index.js:29811](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29811>) até linha 29831.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'modoliteglobal':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
          const modoLiteFile = MODO_LITE_FILE;
          modoLiteGlobal.status = !modoLiteGlobal.status;
          if (!modoLiteGlobal.status) {
            modoLiteGlobal.forceOff = true;
          } else if (modoLiteGlobal.hasOwnProperty('forceOff')) {
            delete modoLiteGlobal.forceOff;
          }
          fs.writeFileSync(modoLiteFile, JSON.stringify(modoLiteGlobal, null, 2));
          if (modoLiteGlobal.status) {
            await reply('👶 *Modo Lite ativado globalmente!* O conteúdo inapropriado para crianças será filtrado em todos os grupos (a menos que seja explicitamente desativado em algum grupo).');
          } else {
            await reply('🔞 *Modo Lite desativado globalmente!* O conteúdo do menu de brincadeiras será exibido completamente (a menos que seja explicitamente ativado em algum grupo).');
          }
        } catch (e) {
          console.error(e);
          await reply("Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`modoLiteGlobal.hasOwnProperty`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0497 — !antilinkgp

---
**Comando(s):** `!antilinkgp`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:29834 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:29835 — `reply`:

````javascript
reply("você precisa ser adm 💔")
````

Envio em index.js:29836 — `reply`:

````javascript
reply("Eu preciso ser adm 💔")
````

Envio em index.js:29845 — `reply`:

````javascript
reply(`${message}`)
````

Envio em index.js:29848 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 29837:
````javascript
groupFilePath = __dirname + `/../database/grupos/${from}.json`
````

Linha 29838:
````javascript
groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
            antilinkgp: false
          }
````

Linha 29844:
````javascript
message = groupData.antilinkgp ? `✅ *Antilinkgp foi ativado com sucesso!*\n\nAgora, se alguém enviar links de outros grupos, será banido automaticamente. Mantenha o grupo seguro! 🛡️` : `✅ *Antilinkgp foi desativado.*\n\nLinks de outros grupos não serão mais bloqueados. Use com cuidado! ⚠️`
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(groupFilePath)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
29834: se (!isGroup)
29835: se (!isGroupAdmin)
29836: se (!isBotAdmin)
````
Barreiras locais de papel/contexto:

index.js:29834
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:29835
````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````

index.js:29836
````javascript
if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
````

**Local:** [index.js:29832](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29832>) até linha 29850.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'antilinkgp':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("você precisa ser adm 💔");
          if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
          const groupFilePath = __dirname + `/../database/grupos/${from}.json`;
          let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
            antilinkgp: false
          };
          
          groupData.antilinkgp = !groupData.antilinkgp;
          fs.writeFileSync(groupFilePath, JSON.stringify(groupData));
          const message = groupData.antilinkgp ? `✅ *Antilinkgp foi ativado com sucesso!*\n\nAgora, se alguém enviar links de outros grupos, será banido automaticamente. Mantenha o grupo seguro! 🛡️` : `✅ *Antilinkgp foi desativado.*\n\nLinks de outros grupos não serão mais bloqueados. Use com cuidado! ⚠️`;
          reply(`${message}`);
        } catch (e) {
          console.error(e);
          reply("ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0498 — !antilinkcanal

---
**Comando(s):** `!antilinkcanal` / `!antilinkch`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:29854 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:29855 — `reply`:

````javascript
reply("você precisa ser adm 💔")
````

Envio em index.js:29856 — `reply`:

````javascript
reply("Eu preciso ser adm 💔")
````

Envio em index.js:29865 — `reply`:

````javascript
reply(`${message}`)
````

Envio em index.js:29868 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 29857:
````javascript
groupFilePath = __dirname + `/../database/grupos/${from}.json`
````

Linha 29858:
````javascript
groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
            antilinkcanal: false
          }
````

Linha 29864:
````javascript
message = groupData.antilinkcanal ? `✅ *Antilinkcanal foi ativado com sucesso!*\n\nAgora, se alguém enviar links de canais do WhatsApp, será banido automaticamente. Mantenha o grupo seguro! 🛡️` : `✅ *Antilinkcanal foi desativado.*\n\nLinks de canais não serão mais bloqueados. Use com cuidado! ⚠️`
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(groupFilePath)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
29854: se (!isGroup)
29855: se (!isGroupAdmin)
29856: se (!isBotAdmin)
````
Barreiras locais de papel/contexto:

index.js:29854
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:29855
````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````

index.js:29856
````javascript
if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
````

**Local:** [index.js:29851](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29851>) até linha 29870.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'antilinkcanal':
      case 'antilinkch':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("você precisa ser adm 💔");
          if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
          const groupFilePath = __dirname + `/../database/grupos/${from}.json`;
          let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
            antilinkcanal: false
          };
          
          groupData.antilinkcanal = !groupData.antilinkcanal;
          fs.writeFileSync(groupFilePath, JSON.stringify(groupData));
          const message = groupData.antilinkcanal ? `✅ *Antilinkcanal foi ativado com sucesso!*\n\nAgora, se alguém enviar links de canais do WhatsApp, será banido automaticamente. Mantenha o grupo seguro! 🛡️` : `✅ *Antilinkcanal foi desativado.*\n\nLinks de canais não serão mais bloqueados. Use com cuidado! ⚠️`;
          reply(`${message}`);
        } catch (e) {
          console.error(e);
          reply("ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0499 — !antilinksoft

---
**Comando(s):** `!antilinksoft`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:29873 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:29874 — `reply`:

````javascript
reply("você precisa ser adm 💔")
````

Envio em index.js:29883 — `reply`:

````javascript
reply(`${message}`)
````

Envio em index.js:29886 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 29875:
````javascript
groupFilePath = __dirname + `/../database/grupos/${from}.json`
````

Linha 29876:
````javascript
groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
            antilinksoft: false
          }
````

Linha 29882:
````javascript
message = groupData.antilinksoft ? `✅ *Antilinksoft foi ativado com sucesso!*\n\nAgora, se alguém enviar links, a mensagem será apagada automaticamente (sem banir o usuário).` : `✅ *Antilinksoft foi desativado.*\n\nLinks não serão mais bloqueados.`
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(groupFilePath)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
29873: se (!isGroup)
29874: se (!isGroupAdmin)
````
Barreiras locais de papel/contexto:

index.js:29873
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:29874
````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````

**Local:** [index.js:29871](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29871>) até linha 29888.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'antilinksoft':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("você precisa ser adm 💔");
          const groupFilePath = __dirname + `/../database/grupos/${from}.json`;
          let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
            antilinksoft: false
          };
          
          groupData.antilinksoft = !groupData.antilinksoft;
          fs.writeFileSync(groupFilePath, JSON.stringify(groupData));
          const message = groupData.antilinksoft ? `✅ *Antilinksoft foi ativado com sucesso!*\n\nAgora, se alguém enviar links, a mensagem será apagada automaticamente (sem banir o usuário).` : `✅ *Antilinksoft foi desativado.*\n\nLinks não serão mais bloqueados.`;
          reply(`${message}`);
        } catch (e) {
          console.error(e);
          reply("ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0500 — !antiporn

---
**Comando(s):** `!antiporn`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:29891 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:29892 — `reply`:

````javascript
reply("você precisa ser adm 💔")
````

Envio em index.js:29893 — `reply`:

````javascript
reply("Eu preciso ser adm 💔")
````

Envio em index.js:29902 — `reply`:

````javascript
reply(`${message}`)
````

Envio em index.js:29905 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 29894:
````javascript
groupFilePath = __dirname + `/../database/grupos/${from}.json`
````

Linha 29895:
````javascript
groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
            antiporn: false
          }
````

Linha 29901:
````javascript
message = groupData.antiporn ? `✅ *Antiporn foi ativado com sucesso!*\n\nAgora, se alguém enviar conteúdo adulto (NSFW), será banido automaticamente. Mantenha o grupo seguro e adequado! 🛡️` : `✅ *Antiporn foi desativado.*\n\nConteúdo adulto não será mais bloqueado. Use com responsabilidade! ⚠️`
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(groupFilePath)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
29891: se (!isGroup)
29892: se (!isGroupAdmin)
29893: se (!isBotAdmin)
````
Barreiras locais de papel/contexto:

index.js:29891
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:29892
````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````

index.js:29893
````javascript
if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
````

**Local:** [index.js:29889](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29889>) até linha 29907.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'antiporn':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("você precisa ser adm 💔");
          if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
          const groupFilePath = __dirname + `/../database/grupos/${from}.json`;
          let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
            antiporn: false
          };
          
          groupData.antiporn = !groupData.antiporn;
          fs.writeFileSync(groupFilePath, JSON.stringify(groupData));
          const message = groupData.antiporn ? `✅ *Antiporn foi ativado com sucesso!*\n\nAgora, se alguém enviar conteúdo adulto (NSFW), será banido automaticamente. Mantenha o grupo seguro e adequado! 🛡️` : `✅ *Antiporn foi desativado.*\n\nConteúdo adulto não será mais bloqueado. Use com responsabilidade! ⚠️`;
          reply(`${message}`);
        } catch (e) {
          console.error(e);
          reply("ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `fs.writeFileSync`, `JSON.stringify`, `console.error`
