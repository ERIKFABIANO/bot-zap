# Catálogo — C0501 a C0550

Parte do inventário estático. Consulte README e REGRAS-GLOBAIS antes de interpretar permissões e condições.

# C0501 — !autosticker

---
**Comando(s):** `!autosticker`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
````


**Resposta:**

Envio em index.js:29910 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:29911 — `reply`:

````javascript
reply("Você precisa ser administrador 💔")
````

Envio em index.js:29917 — `reply`:

````javascript
reply(`✅ Auto figurinhas ${groupData.autoSticker ? 'ativadas' : 'desativadas'}! ${groupData.autoSticker ? 'Todas as imagens e vídeos serão convertidos em figurinhas.' : ''}`)
````

Envio em index.js:29920 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 29912:
````javascript
groupFilePath = __dirname + `/../database/grupos/${from}.json`
````

Linha 29913:
````javascript
groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {}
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
29910: se (!isGroup)
29911: se (!isGroupAdmin)
````
Barreiras locais de papel/contexto:

index.js:29910
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

index.js:29911
````javascript
if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
````

**Local:** [index.js:29908](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29908>) até linha 29922.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'autosticker':
        try {
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
          const groupFilePath = __dirname + `/../database/grupos/${from}.json`;
          let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {};
          
          groupData.autoSticker = !groupData.autoSticker;
          fs.writeFileSync(groupFilePath, JSON.stringify(groupData, null, 2));
          reply(`✅ Auto figurinhas ${groupData.autoSticker ? 'ativadas' : 'desativadas'}! ${groupData.autoSticker ? 'Todas as imagens e vídeos serão convertidos em figurinhas.' : ''}`);
        } catch (e) {
          console.error(e);
          reply("Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0502 — !autorepo

---
**Comando(s):** `!autorepo` / `!autoresposta`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
````


**Resposta:**

Envio em index.js:29926 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:29927 — `reply`:

````javascript
reply("Você precisa ser administrador 💔")
````

Envio em index.js:29933 — `reply`:

````javascript
reply(`✅ Auto resposta ${groupData.autorepo ? 'ativada' : 'desativada'}!`)
````

Envio em index.js:29936 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 29928:
````javascript
groupFilePath = __dirname + `/../database/grupos/${from}.json`
````

Linha 29929:
````javascript
groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {}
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
29926: se (!isGroup)
29927: se (!isGroupAdmin)
````
Barreiras locais de papel/contexto:

index.js:29926
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

index.js:29927
````javascript
if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
````

**Local:** [index.js:29923](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29923>) até linha 29938.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'autorepo':
      case 'autoresposta':
        try {
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
          const groupFilePath = __dirname + `/../database/grupos/${from}.json`;
          let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {};
          
          groupData.autorepo = !groupData.autorepo;
          fs.writeFileSync(groupFilePath, JSON.stringify(groupData, null, 2));
          reply(`✅ Auto resposta ${groupData.autorepo ? 'ativada' : 'desativada'}!`);
        } catch (e) {
          console.error(e);
          reply("Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0503 — !assistente

---
**Comando(s):** `!assistente` / `!assistent`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
````


**Resposta:**

Envio em index.js:29943 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:29944 — `reply`:

````javascript
reply("Você precisa ser administrador 💔")
````

Envio em index.js:29975 — `reply`:

````javascript
reply(statusMsg)
````

Envio em index.js:29982 — `reply`:

````javascript
reply(`❌ *Personalidade inválida!*\n\n` +
              `Escolha uma das opções:\n` +
              `• ${prefix}assistente shaltear - Vampira sádica e maligna\n` +
              `• ${prefix}assistente selena - Híbrida do Abismo provocadora\n` +
              `• ${prefix}assistente layla - Atiradora heróica e otimista\n` +
              `• ${prefix}assistente humana - Age 100% como uma pessoa real\n` +
              `• ${prefix}assistente ia - IA normal e objetiva\n` +
              `• ${prefix}assistente pro - Interpreta comandos em linguagem natural`)
````

Envio em index.js:30007 — `reply`:

````javascript
reply(`✅ *Personalidade alterada!*\n\n` +
            `${personalityNames[personality]}\n\n` +
            `💬 A assistente agora responderá com essa personalidade.\n` +
            `🧠 Cada personalidade mantém memórias separadas.`)
````

Envio em index.js:30014 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 29946:
````javascript
groupFilePath = __dirname + `/../database/grupos/${from}.json`
````

Linha 29947:
````javascript
groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {}
````

Linha 29962:
````javascript
statusMsg = groupData.assistente 
              ? `✅ *Assistente ativada com sucesso!*\n\n` +
                `🤖 *Personalidade atual:* ${groupData.assistentePersonality === 'gameverse' ? 'Shaltear (Padrão)' : groupData.assistentePersonality.charAt(0).toUpperCase() + groupData.assistentePersonality.slice(1)}\n\n` +
                `💡 *Trocar personalidade:*\n` +
                `• ${prefix}assistente shaltear - Vampira sádica e maligna\n` +
                `• ${prefix}assistente selena - Híbrida do Abismo provocadora\n` +
                `• ${prefix}assistente layla - Atiradora heróica e otimista\n` +
                `• ${prefix}assistente humana - Age 100% como humana\n` +
                `• ${prefix}assistente ia - IA normal sem personalidade\n` +
                `• ${prefix}assistente pro - Interpreta comandos em linguagem natural\n\n` +
                `🧠 A IA aprende com base nos padrões de conversa para oferecer respostas mais relevantes.`
              : `❌ *Assistente desativada!*`
````

Linha 29979:
````javascript
personality = q.toLowerCase().trim()
````

Linha 29997:
````javascript
personalityNames = {
            'gameverse': '🦇 *Shaltear* - Vampira sádica, maligna e orgulhosa',
            'shaltear': '🦇 *Shaltear* - Vampira sádica, maligna e orgulhosa',
            'selena': '🌓 *Selena* - Híbrida elfa e Abismo, provocadora e mortal',
            'layla': '🔫 *Layla* - Atiradora heróica, corajosa e otimista',
            'humana': '👤 *Humana* - Age como uma pessoa real, nunca admite ser IA',
            'ia': '🤖 *IA Normal* - Assistente objetiva e direta',
            'pro': '⚡ *Pro* - Interpreta comandos em linguagem natural (não responde, só executa)'
          }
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
29943: se (!isGroup)
29944: se (!isGroupAdmin)
29950: se (!q)
29952: se (!groupData.assistente)
29981: se (!['gameverse', 'shaltear', 'selena', 'layla', 'humana', 'ia', 'pro'].includes(personality))
````
Barreiras locais de papel/contexto:

index.js:29943
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

index.js:29944
````javascript
if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
````

**Local:** [index.js:29939](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:29939>) até linha 30016.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'assistente':
      case 'assistent':
        try {
          
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
          
          const groupFilePath = __dirname + `/../database/grupos/${from}.json`;
          let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {};
          
          // Se não tem argumento, apenas ativa/desativa
          if (!q) {
            groupData.assistente = !groupData.assistente;
            if (!groupData.assistente) {
              // Se desativar, remove a personalidade
              delete groupData.assistentePersonality;
            } else {
              // Se ativar sem especificar, usa padrão
              groupData.astra = false;
              groupData.assistentePersonality = groupData.assistentePersonality || 'gameverse';
            }
            fs.writeFileSync(groupFilePath, JSON.stringify(groupData, null, 2));
            
            const statusMsg = groupData.assistente 
              ? `✅ *Assistente ativada com sucesso!*\n\n` +
                `🤖 *Personalidade atual:* ${groupData.assistentePersonality === 'gameverse' ? 'Shaltear (Padrão)' : groupData.assistentePersonality.charAt(0).toUpperCase() + groupData.assistentePersonality.slice(1)}\n\n` +
                `💡 *Trocar personalidade:*\n` +
                `• ${prefix}assistente shaltear - Vampira sádica e maligna\n` +
                `• ${prefix}assistente selena - Híbrida do Abismo provocadora\n` +
                `• ${prefix}assistente layla - Atiradora heróica e otimista\n` +
                `• ${prefix}assistente humana - Age 100% como humana\n` +
                `• ${prefix}assistente ia - IA normal sem personalidade\n` +
                `• ${prefix}assistente pro - Interpreta comandos em linguagem natural\n\n` +
                `🧠 A IA aprende com base nos padrões de conversa para oferecer respostas mais relevantes.`
              : `❌ *Assistente desativada!*`;
            
            return reply(statusMsg);
          }
          
          // Se tem argumento, define a personalidade
          const personality = q.toLowerCase().trim();
          
          if (!['gameverse', 'shaltear', 'selena', 'layla', 'humana', 'ia', 'pro'].includes(personality)) {
            return reply(`❌ *Personalidade inválida!*\n\n` +
              `Escolha uma das opções:\n` +
              `• ${prefix}assistente shaltear - Vampira sádica e maligna\n` +
              `• ${prefix}assistente selena - Híbrida do Abismo provocadora\n` +
              `• ${prefix}assistente layla - Atiradora heróica e otimista\n` +
              `• ${prefix}assistente humana - Age 100% como uma pessoa real\n` +
              `• ${prefix}assistente ia - IA normal e objetiva\n` +
              `• ${prefix}assistente pro - Interpreta comandos em linguagem natural`);
          }
          
          groupData.assistente = true;
          groupData.astra = false; // Desativar Astra se ativar assistente
          groupData.assistentePersonality = personality;
          fs.writeFileSync(groupFilePath, JSON.stringify(groupData, null, 2));
          
          const personalityNames = {
            'gameverse': '🦇 *Shaltear* - Vampira sádica, maligna e orgulhosa',
            'shaltear': '🦇 *Shaltear* - Vampira sádica, maligna e orgulhosa',
            'selena': '🌓 *Selena* - Híbrida elfa e Abismo, provocadora e mortal',
            'layla': '🔫 *Layla* - Atiradora heróica, corajosa e otimista',
            'humana': '👤 *Humana* - Age como uma pessoa real, nunca admite ser IA',
            'ia': '🤖 *IA Normal* - Assistente objetiva e direta',
            'pro': '⚡ *Pro* - Interpreta comandos em linguagem natural (não responde, só executa)'
          };
          
          reply(`✅ *Personalidade alterada!*\n\n` +
            `${personalityNames[personality]}\n\n` +
            `💬 A assistente agora responderá com essa personalidade.\n` +
            `🧠 Cada personalidade mantém memórias separadas.`);
            
        } catch (e) {
          console.error(e);
          reply("Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `fs.writeFileSync`, `JSON.stringify`, `groupData.assistentePersonality.charAt(0).toUpperCase`, `groupData.assistentePersonality.charAt`, `groupData.assistentePersonality.slice`, `q.toLowerCase().trim`, `q.toLowerCase`, `['gameverse', 'shaltear', 'selena', 'layla', 'humana', 'ia', 'pro'].includes`, `console.error`


# C0504 — !astra

---
**Comando(s):** `!astra`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
````


**Resposta:**

Envio em index.js:30019 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:30020 — `reply`:

````javascript
reply("Você precisa ser administrador 💔")
````

Envio em index.js:30048 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                video: fs.readFileSync(mediaPath),
                caption: statusMsg,
                gifPlayback: true
              }, { quoted: info })
````

Envio em index.js:30056 — `reply`:

````javascript
reply(statusMsg)
````

Envio em index.js:30059 — `reply`:

````javascript
reply("Ocorreu um erro ao ativar a Astra 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 30022:
````javascript
groupFilePath = pathz.join(__dirname, `../database/grupos/${from}.json`)
````

Linha 30023:
````javascript
groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {}
````

Linha 30033:
````javascript
statusMsg = groupData.astra 
            ? `✨ *Astra ativada com sucesso!*\n\n` +
              `🌸 Olá! Eu sou a Astra, sua nova amiga e assistente carinhosa.\n` +
              `💖 Vou cuidar de você com muito amor e atenção!\n\n` +
              `🔎 *O que eu posso fazer:*\n` +
              `• Conversar de forma carinhosa e amorosa\n` +
              `• Lembrar do seu nome e criar apelidos fofos\n` +
              `• Fazer pesquisas na web para você\n` +
              `• Baixar e enviar imagens e vídeos\n\n` +
              `⚠️ *Nota:* A assistente anterior foi desativada para eu poder brilhar! ✨`
            : `❌ *Astra desativada!*`
````

Linha 30046:
````javascript
mediaPath = pathz.join(__dirname, '../midias/astra.mp4')
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(groupFilePath)

video: fs.readFileSync(mediaPath) (linha 30049)

fs.readFileSync(mediaPath)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30019: se (!isGroup)
30020: se (!isGroupAdmin)
30026: se (groupData.astra)
30045: se (groupData.astra)
30047: se (fs.existsSync(mediaPath))
````
Barreiras locais de papel/contexto:

index.js:30019
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

index.js:30020
````javascript
if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
````

**Local:** [index.js:30017](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30017>) até linha 30061.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'astra':
        try {
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
          
          const groupFilePath = pathz.join(__dirname, `../database/grupos/${from}.json`);
          let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {};
          
          groupData.astra = !groupData.astra;
          if (groupData.astra) {
            groupData.assistente = false; // Desativar assistente normal se ativar Astra
            delete groupData.assistentePersonality;
          }
          
          fs.writeFileSync(groupFilePath, JSON.stringify(groupData, null, 2));
          
          const statusMsg = groupData.astra 
            ? `✨ *Astra ativada com sucesso!*\n\n` +
              `🌸 Olá! Eu sou a Astra, sua nova amiga e assistente carinhosa.\n` +
              `💖 Vou cuidar de você com muito amor e atenção!\n\n` +
              `🔎 *O que eu posso fazer:*\n` +
              `• Conversar de forma carinhosa e amorosa\n` +
              `• Lembrar do seu nome e criar apelidos fofos\n` +
              `• Fazer pesquisas na web para você\n` +
              `• Baixar e enviar imagens e vídeos\n\n` +
              `⚠️ *Nota:* A assistente anterior foi desativada para eu poder brilhar! ✨`
            : `❌ *Astra desativada!*`;
          
          if (groupData.astra) {
            const mediaPath = pathz.join(__dirname, '../midias/astra.mp4');
            if (fs.existsSync(mediaPath)) {
              return nazu.sendMessage(from, {
                video: fs.readFileSync(mediaPath),
                caption: statusMsg,
                gifPlayback: true
              }, { quoted: info });
            }
          }
          
          return reply(statusMsg);
        } catch (e) {
          console.error(e);
          reply("Ocorreu um erro ao ativar a Astra 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`pathz.join`, `fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0505 — !antigore

---
**Comando(s):** `!antigore`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:30064 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:30065 — `reply`:

````javascript
reply("você precisa ser adm 💔")
````

Envio em index.js:30066 — `reply`:

````javascript
reply("Eu preciso ser adm 💔")
````

Envio em index.js:30075 — `reply`:

````javascript
reply(`${message}`)
````

Envio em index.js:30078 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 30067:
````javascript
groupFilePath = __dirname + `/../database/grupos/${from}.json`
````

Linha 30068:
````javascript
groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
            antigore: false
          }
````

Linha 30074:
````javascript
message = groupData.antigore ? `✅ *Antigore foi ativado com sucesso!*\n\nAgora, se alguém enviar conteúdo gore, será banido automaticamente. Mantenha o grupo seguro e saudável! 🛡️` : `✅ *Antigore foi desativado.*\n\nConteúdo gore não será mais bloqueado. Use com cuidado! ⚠️`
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
30064: se (!isGroup)
30065: se (!isGroupAdmin)
30066: se (!isBotAdmin)
````
Barreiras locais de papel/contexto:

index.js:30064
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:30065
````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````

index.js:30066
````javascript
if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
````

**Local:** [index.js:30062](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30062>) até linha 30080.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'antigore':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("você precisa ser adm 💔");
          if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
          const groupFilePath = __dirname + `/../database/grupos/${from}.json`;
          let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
            antigore: false
          };
          
          groupData.antigore = !groupData.antigore;
          fs.writeFileSync(groupFilePath, JSON.stringify(groupData));
          const message = groupData.antigore ? `✅ *Antigore foi ativado com sucesso!*\n\nAgora, se alguém enviar conteúdo gore, será banido automaticamente. Mantenha o grupo seguro e saudável! 🛡️` : `✅ *Antigore foi desativado.*\n\nConteúdo gore não será mais bloqueado. Use com cuidado! ⚠️`;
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


# C0506 — !legendabv

---
**Comando(s):** `!legendabv` / `!textbv` / `!welcomemsg`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:30085 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:30086 — `reply`:

````javascript
reply("você precisa ser adm 💔")
````

Envio em index.js:30094 — `reply`:

````javascript
reply(`✅ *Mensagem de boas-vindas configurada com sucesso!*

📌 Nova mensagem:
"${q}"`)
````

Envio em index.js:30098 — `reply`:

````javascript
reply(`✅ *Mensagem de boas-vindas configurada com sucesso!*\n\n📌 Nova mensagem:\n"${groupData.textbv}"`)
````

Envio em index.js:30101 — `reply`:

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
30085: se (!isGroup)
30086: se (!isGroupAdmin)
30089: se (!groupData.welcome)
````
Barreiras locais de papel/contexto:

index.js:30085
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:30086
````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````

**Local:** [index.js:30081](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30081>) até linha 30103.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'legendabv':
      case 'textbv':
      case 'welcomemsg':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("você precisa ser adm 💔");
          const groupFilePath = buildGroupFilePath(from);
          
          if (!groupData.welcome) groupData.welcome = {};
          groupData.textbv = q;
          groupData.welcome.text = q;
          
          writeJsonFile(groupFilePath, groupData);
          reply(`✅ *Mensagem de boas-vindas configurada com sucesso!*

📌 Nova mensagem:
"${q}"`);
          reply(`✅ *Mensagem de boas-vindas configurada com sucesso!*\n\n📌 Nova mensagem:\n"${groupData.textbv}"`);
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


# C0507 — !mute

---
**Comando(s):** `!mute` / `!mutar`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:30107 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:30108 — `reply`:

````javascript
reply("você precisa ser adm 💔")
````

Envio em index.js:30109 — `reply`:

````javascript
reply("Eu preciso ser adm 💔")
````

Envio em index.js:30110 — `reply`:

````javascript
reply("Marque alguém 🙄")
````

Envio em index.js:30123 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            text: `✅ @${getUserName(menc_os2)} foi mutado. Se enviar mensagens, será banido.`,
            mentions: [menc_os2]
          }, {
            quoted: info
          })
````

Envio em index.js:30131 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````



### Retorno de normalizeUserId — [start/dados/src/utils/helpers.js:166](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:166>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 167:
````javascript
return userId;
````

Linha 171:
````javascript
return userId;
````

Linha 180:
````javascript
return userId;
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
fs.readFileSync(groupFilePath)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30107: se (!isGroup)
30108: se (!isGroupAdmin)
30109: se (!isBotAdmin)
30110: se (!menc_os2)
30119: se (targetId !== menc_os2)
````
Barreiras locais de papel/contexto:

index.js:30107
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:30108
````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````

index.js:30109
````javascript
if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
````

**Local:** [index.js:30104](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30104>) até linha 30133.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mute':
      case 'mutar':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("você precisa ser adm 💔");
          if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
          if (!menc_os2) return reply("Marque alguém 🙄");
          const groupFilePath = __dirname + `/../database/grupos/${from}.json`;
          let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
            mutedUsers: {}
          };
          
          groupData.mutedUsers = groupData.mutedUsers || {};
          const targetId = await normalizeUserId(nazu, menc_os2);
          groupData.mutedUsers[targetId] = true;
          if (targetId !== menc_os2) {
            groupData.mutedUsers[menc_os2] = true;
          }
          fs.writeFileSync(groupFilePath, JSON.stringify(groupData));
          await nazu.sendMessage(from, {
            text: `✅ @${getUserName(menc_os2)} foi mutado. Se enviar mensagens, será banido.`,
            mentions: [menc_os2]
          }, {
            quoted: info
          });
        } catch (e) {
          console.error(e);
          reply("ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [normalizeUserId — start/dados/src/utils/helpers.js:166](../funcoes/F01377.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [isValidLid — start/dados/src/utils/helpers.js:447](../funcoes/F01400.md)
- [isValidJid — start/dados/src/utils/helpers.js:448](../funcoes/F01401.md)
- [getLidFromJidCached — start/dados/src/utils/helpers.js:71](../funcoes/F01373.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0508 — !desmute

---
**Comando(s):** `!desmute` / `!desmutar` / `!unmute`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:30138 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:30139 — `reply`:

````javascript
reply("você precisa ser adm 💔")
````

Envio em index.js:30140 — `reply`:

````javascript
reply("Marque alguém 🙄")
````

Envio em index.js:30151 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              text: `✅ @${getUserName(menc_os2)} foi desmutado e pode enviar mensagens novamente.`,
              mentions: [menc_os2]
            }, {
              quoted: info
            })
````

Envio em index.js:30158 — `reply`:

````javascript
reply('❌ Este usuário não está mutado.')
````

Envio em index.js:30162 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````



### Retorno de normalizeUserId — [start/dados/src/utils/helpers.js:166](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:166>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 167:
````javascript
return userId;
````

Linha 171:
````javascript
return userId;
````

Linha 180:
````javascript
return userId;
````

### Retorno de removeUserFromMap — [index.js:2184](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:2184>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 2197:
````javascript
return removed;
````

Montagem dos retornos:

Linha 2186:
````javascript
removed = false
````

Linha 2189:
````javascript
removed = true
````

Linha 2194:
````javascript
removed = true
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
fs.readFileSync(groupFilePath)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30138: se (!isGroup)
30139: se (!isGroupAdmin)
30140: se (!menc_os2)
30149: se (removed)
````
Barreiras locais de papel/contexto:

index.js:30138
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:30139
````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````

**Local:** [index.js:30134](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30134>) até linha 30164.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'desmute':
      case 'desmutar':
      case 'unmute':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("você precisa ser adm 💔");
          if (!menc_os2) return reply("Marque alguém 🙄");
          const groupFilePath = __dirname + `/../database/grupos/${from}.json`;
          let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
            mutedUsers: {}
          };
          
          groupData.mutedUsers = groupData.mutedUsers || {};
          const targetId = await normalizeUserId(nazu, menc_os2);
          const removed = removeUserFromMap(groupData.mutedUsers, targetId) || removeUserFromMap(groupData.mutedUsers, menc_os2);
          if (removed) {
            fs.writeFileSync(groupFilePath, JSON.stringify(groupData));
            await nazu.sendMessage(from, {
              text: `✅ @${getUserName(menc_os2)} foi desmutado e pode enviar mensagens novamente.`,
              mentions: [menc_os2]
            }, {
              quoted: info
            });
          } else {
            reply('❌ Este usuário não está mutado.');
          }
        } catch (e) {
          console.error(e);
          reply("ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [normalizeUserId — start/dados/src/utils/helpers.js:166](../funcoes/F01377.md)
- [removeUserFromMap — index.js:2184](../funcoes/F00049.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [isValidLid — start/dados/src/utils/helpers.js:447](../funcoes/F01400.md)
- [isValidJid — start/dados/src/utils/helpers.js:448](../funcoes/F01401.md)
- [getLidFromJidCached — start/dados/src/utils/helpers.js:71](../funcoes/F01373.md)
- [idsMatch — start/dados/src/utils/helpers.js:135](../funcoes/F01375.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0509 — !mute2

---
**Comando(s):** `!mute2` / `!mutar2`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:30168 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:30169 — `reply`:

````javascript
reply("você precisa ser adm 💔")
````

Envio em index.js:30170 — `reply`:

````javascript
reply("Marque alguém 🙄")
````

Envio em index.js:30183 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            text: `✅ @${getUserName(menc_os2)} foi mutado. Suas mensagens serão apagadas automaticamente.`,
            mentions: [menc_os2]
          }, {
            quoted: info
          })
````

Envio em index.js:30191 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````



### Retorno de normalizeUserId — [start/dados/src/utils/helpers.js:166](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:166>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 167:
````javascript
return userId;
````

Linha 171:
````javascript
return userId;
````

Linha 180:
````javascript
return userId;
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
fs.readFileSync(groupFilePath)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30168: se (!isGroup)
30169: se (!isGroupAdmin)
30170: se (!menc_os2)
30179: se (targetId !== menc_os2)
````
Barreiras locais de papel/contexto:

index.js:30168
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:30169
````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````

**Local:** [index.js:30165](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30165>) até linha 30193.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mute2':
      case 'mutar2':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("você precisa ser adm 💔");
          if (!menc_os2) return reply("Marque alguém 🙄");
          const groupFilePath = __dirname + `/../database/grupos/${from}.json`;
          let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
            mutedUsers2: {}
          };
          
          groupData.mutedUsers2 = groupData.mutedUsers2 || {};
          const targetId = await normalizeUserId(nazu, menc_os2);
          groupData.mutedUsers2[targetId] = true;
          if (targetId !== menc_os2) {
            groupData.mutedUsers2[menc_os2] = true;
          }
          fs.writeFileSync(groupFilePath, JSON.stringify(groupData));
          await nazu.sendMessage(from, {
            text: `✅ @${getUserName(menc_os2)} foi mutado. Suas mensagens serão apagadas automaticamente.`,
            mentions: [menc_os2]
          }, {
            quoted: info
          });
        } catch (e) {
          console.error(e);
          reply("ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [normalizeUserId — start/dados/src/utils/helpers.js:166](../funcoes/F01377.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [isValidLid — start/dados/src/utils/helpers.js:447](../funcoes/F01400.md)
- [isValidJid — start/dados/src/utils/helpers.js:448](../funcoes/F01401.md)
- [getLidFromJidCached — start/dados/src/utils/helpers.js:71](../funcoes/F01373.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0510 — !desmute2

---
**Comando(s):** `!desmute2` / `!desmutar2` / `!unmute2`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:30198 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:30199 — `reply`:

````javascript
reply("você precisa ser adm 💔")
````

Envio em index.js:30200 — `reply`:

````javascript
reply("Marque alguém 🙄")
````

Envio em index.js:30211 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              text: `✅ @${getUserName(menc_os2)} foi desmutado e pode enviar mensagens novamente.`,
              mentions: [menc_os2]
            }, {
              quoted: info
            })
````

Envio em index.js:30218 — `reply`:

````javascript
reply('❌ Este usuário não está mutado.')
````

Envio em index.js:30222 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````



### Retorno de normalizeUserId — [start/dados/src/utils/helpers.js:166](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:166>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 167:
````javascript
return userId;
````

Linha 171:
````javascript
return userId;
````

Linha 180:
````javascript
return userId;
````

### Retorno de removeUserFromMap — [index.js:2184](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:2184>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 2197:
````javascript
return removed;
````

Montagem dos retornos:

Linha 2186:
````javascript
removed = false
````

Linha 2189:
````javascript
removed = true
````

Linha 2194:
````javascript
removed = true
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
fs.readFileSync(groupFilePath)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30198: se (!isGroup)
30199: se (!isGroupAdmin)
30200: se (!menc_os2)
30209: se (removed)
````
Barreiras locais de papel/contexto:

index.js:30198
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:30199
````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````

**Local:** [index.js:30194](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30194>) até linha 30224.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'desmute2':
      case 'desmutar2':
      case 'unmute2':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("você precisa ser adm 💔");
          if (!menc_os2) return reply("Marque alguém 🙄");
          const groupFilePath = __dirname + `/../database/grupos/${from}.json`;
          let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
            mutedUsers2: {}
          };
          
          groupData.mutedUsers2 = groupData.mutedUsers2 || {};
          const targetId = await normalizeUserId(nazu, menc_os2);
          const removed = removeUserFromMap(groupData.mutedUsers2, targetId) || removeUserFromMap(groupData.mutedUsers2, menc_os2);
          if (removed) {
            fs.writeFileSync(groupFilePath, JSON.stringify(groupData));
            await nazu.sendMessage(from, {
              text: `✅ @${getUserName(menc_os2)} foi desmutado e pode enviar mensagens novamente.`,
              mentions: [menc_os2]
            }, {
              quoted: info
            });
          } else {
            reply('❌ Este usuário não está mutado.');
          }
        } catch (e) {
          console.error(e);
          reply("ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [normalizeUserId — start/dados/src/utils/helpers.js:166](../funcoes/F01377.md)
- [removeUserFromMap — index.js:2184](../funcoes/F00049.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [isValidLid — start/dados/src/utils/helpers.js:447](../funcoes/F01400.md)
- [isValidJid — start/dados/src/utils/helpers.js:448](../funcoes/F01401.md)
- [getLidFromJidCached — start/dados/src/utils/helpers.js:71](../funcoes/F01373.md)
- [idsMatch — start/dados/src/utils/helpers.js:135](../funcoes/F01375.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0511 — !blockcmd

---
**Comando(s):** `!blockcmd`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:30227 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:30228 — `reply`:

````javascript
reply("você precisa ser adm 💔")
````

Envio em index.js:30229 — `reply`:

````javascript
reply(`❌ Digite o comando que deseja bloquear. Exemplo: ${prefix}blockcmd sticker`)
````

Envio em index.js:30239 — `reply`:

````javascript
reply(`✅ O comando *${q.trim()}* foi bloqueado e só pode ser usado por administradores.`)
````

Envio em index.js:30242 — `reply`:

````javascript
reply("ocorreu um erro 💔")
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
30227: se (!isGroup)
30228: se (!isGroupAdmin)
30229: se (!q)
````
Barreiras locais de papel/contexto:

index.js:30227
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:30228
````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````

**Local:** [index.js:30225](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30225>) até linha 30244.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'blockcmd':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("você precisa ser adm 💔");
          if (!q) return reply(`❌ Digite o comando que deseja bloquear. Exemplo: ${prefix}blockcmd sticker`);
          const groupFilePath = __dirname + `/../database/grupos/${from}.json`;
          let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
            blockedCommands: {}
          };
          
          groupData.blockedCommands = groupData.blockedCommands || {};
          
          groupData.blockedCommands[q.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replaceAll(prefix, '')] = true;
          fs.writeFileSync(groupFilePath, JSON.stringify(groupData));
          reply(`✅ O comando *${q.trim()}* foi bloqueado e só pode ser usado por administradores.`);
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

`fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `q.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replaceAll`, `q.trim().toLowerCase().normalize('NFD').replace`, `q.trim().toLowerCase().normalize`, `q.trim().toLowerCase`, `q.trim`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0512 — !unblockcmd

---
**Comando(s):** `!unblockcmd`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:30247 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:30248 — `reply`:

````javascript
reply("você precisa ser adm 💔")
````

Envio em index.js:30249 — `reply`:

````javascript
reply(`❌ Digite o comando que deseja desbloquear. Exemplo: ${prefix}unblockcmd sticker`)
````

Envio em index.js:30259 — `reply`:

````javascript
reply(`✅ O comando *${q.trim()}* foi desbloqueado e pode ser usado por todos.`)
````

Envio em index.js:30261 — `reply`:

````javascript
reply('❌ Este comando não está bloqueado.')
````

Envio em index.js:30265 — `reply`:

````javascript
reply("ocorreu um erro 💔")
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
30247: se (!isGroup)
30248: se (!isGroupAdmin)
30249: se (!q)
30256: se (groupData.blockedCommands[q.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replaceAll(prefix, '')])
````
Barreiras locais de papel/contexto:

index.js:30247
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:30248
````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````

**Local:** [index.js:30245](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30245>) até linha 30267.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'unblockcmd':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("você precisa ser adm 💔");
          if (!q) return reply(`❌ Digite o comando que deseja desbloquear. Exemplo: ${prefix}unblockcmd sticker`);
          const groupFilePath = __dirname + `/../database/grupos/${from}.json`;
          let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
            blockedCommands: {}
          };
          
          groupData.blockedCommands = groupData.blockedCommands || {};
          if (groupData.blockedCommands[q.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replaceAll(prefix, '')]) {
            delete groupData.blockedCommands[q.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replaceAll(prefix, '')];
            fs.writeFileSync(groupFilePath, JSON.stringify(groupData));
            reply(`✅ O comando *${q.trim()}* foi desbloqueado e pode ser usado por todos.`);
          } else {
            reply('❌ Este comando não está bloqueado.');
          }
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

`fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `q.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replaceAll`, `q.trim().toLowerCase().normalize('NFD').replace`, `q.trim().toLowerCase().normalize`, `q.trim().toLowerCase`, `q.trim`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0513 — !ttt

---
**Comando(s):** `!ttt` / `!jogodavelha` / `!tictactoe`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:30272 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:30273 — `reply`:

````javascript
reply("Marque alguém 🙄")
````

Envio em index.js:30276 — `reply`:

````javascript
reply("Sistema de jogo da velha temporariamente indisponível.")
````

Envio em index.js:30279 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            text: result.message,
            mentions: result.mentions
          })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 30278:
````javascript
result = await tictactoe.invitePlayer(from, sender, menc_os2)
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30272: se (!isGroup)
30273: se (!menc_os2)
30274: se (!tictactoe || typeof tictactoe.invitePlayer !== 'function')
````
Barreiras locais de papel/contexto:

index.js:30272
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

**Local:** [index.js:30268](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30268>) até linha 30284.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ttt':
      case 'jogodavelha':
      case 'tictactoe':
        {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!menc_os2) return reply("Marque alguém 🙄");
          if (!tictactoe || typeof tictactoe.invitePlayer !== 'function') {
            console.warn('[TICTACTOE] invitePlayer not available');
            return reply("Sistema de jogo da velha temporariamente indisponível.");
          }
          const result = await tictactoe.invitePlayer(from, sender, menc_os2);
          await nazu.sendMessage(from, {
            text: result.message,
            mentions: result.mentions
          });
          break;
        }
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.warn`, `tictactoe.invitePlayer`


# C0514 — !connect4

---
**Comando(s):** `!connect4` / `!c4` / `!ligue4`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:30293 — `reply`:

````javascript
reply("❌ Este comando só pode ser usado em grupos!")
````

Envio em index.js:30295 — `reply`:

````javascript
reply("Sistema Connect4 temporariamente indisponível.")
````

Envio em index.js:30297 — `reply`:

````javascript
reply(`❌ Marque alguém para desafiar!\n\nUso: ${prefix}connect4 @usuario`)
````

Envio em index.js:30299 — `sendMessage`:

````javascript
nazu.sendMessage(from, { text: result.message, mentions: result.mentions })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 30298:
````javascript
result = await connect4.invitePlayer(from, sender, menc_os2)
````



### Retorno de invitePlayer — [start/dados/src/funcs/utils/connect4.js:151](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/connect4.js:151>)

### Retorno de invitePlayer — [start/dados/src/funcs/utils/connect4.js:290](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/connect4.js:290>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30293: se (!isGroup)
30294: se (!connect4 || typeof connect4.invitePlayer !== 'function')
30297: se (!menc_os2)
````
Barreiras locais de papel/contexto:

index.js:30293
````javascript
if (!isGroup) return reply("❌ Este comando só pode ser usado em grupos!");
````

**Local:** [index.js:30289](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30289>) até linha 30301.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'connect4':
      case 'c4':
      case 'ligue4':
        {
          if (!isGroup) return reply("❌ Este comando só pode ser usado em grupos!");
          if (!connect4 || typeof connect4.invitePlayer !== 'function') {
            return reply("Sistema Connect4 temporariamente indisponível.");
          }
          if (!menc_os2) return reply(`❌ Marque alguém para desafiar!\n\nUso: ${prefix}connect4 @usuario`);
          const result = await connect4.invitePlayer(from, sender, menc_os2);
          await nazu.sendMessage(from, { text: result.message, mentions: result.mentions });
          break;
        }
````

### Funções vinculadas

- [invitePlayer — start/dados/src/funcs/utils/connect4.js:151](../funcoes/F00866.md)
- [invitePlayer — start/dados/src/funcs/utils/connect4.js:290](../funcoes/F00872.md)
- [getUserName — start/dados/src/funcs/utils/connect4.js:16](../funcoes/F00860.md)


# C0515 — !uno

---
**Comando(s):** `!uno`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:30307 — `reply`:

````javascript
reply("❌ Este comando só pode ser usado em grupos!")
````

Envio em index.js:30308 — `reply`:

````javascript
reply("Sistema UNO temporariamente indisponível.")
````

Envio em index.js:30313 — `reply`:

````javascript
reply(`🎴 *UNO - Comandos*

${prefix}uno criar - Cria uma nova partida
${prefix}uno entrar - Entra em uma partida
${prefix}uno iniciar - Inicia a partida (criador)
${prefix}uno jogar <n°> - Joga uma carta pelo número
${prefix}uno jogar <n°> <cor> - Joga coringa com cor
${prefix}uno comprar - Compra uma carta
${prefix}uno mao - Ver sua mão (envia no PV)
${prefix}uno uno - Grita UNO!
${prefix}uno status - Ver status da partida
${prefix}uno cancelar - Cancela a partida (host/admin)
${prefix}uno sair - Sair da partida

*Cores:* vermelho/azul/verde/amarelo
*Especiais:* +2, reverso, pular, coringa, +4

⚠️ *Timeout:* 1 minuto por turno
🚨 3 timeouts = expulsão!`)
````

Envio em index.js:30337 — `sendMessage`:

````javascript
nazu.sendMessage(from, { 
              text: timeoutCheck.message, 
              mentions: timeoutCheck.mentions || [] 
            })
````

Envio em index.js:30349 — `reply`:

````javascript
reply(result.message, result.mentions ? { mentions: result.mentions } : undefined)
````

Envio em index.js:30354 — `reply`:

````javascript
reply(result.message, result.mentions ? { mentions: result.mentions } : undefined)
````

Envio em index.js:30360 — `reply`:

````javascript
reply(result.message, result.mentions ? { mentions: result.mentions } : undefined)
````

Envio em index.js:30364 — `sendMessage`:

````javascript
nazu.sendMessage(playerId, { text: `🎴 *Sua mão inicial:*\n${hand}` })
````

Envio em index.js:30368 — `reply`:

````javascript
reply(result.message, result.mentions ? { mentions: result.mentions } : undefined)
````

Envio em index.js:30375 — `reply`:

````javascript
reply(`❌ Especifique a carta!\n\nUso: ${prefix}uno jogar <número>\nExemplo: ${prefix}uno jogar 3\n\nUse "mão" no PV para ver suas cartas numeradas.`)
````

Envio em index.js:30382 — `reply`:

````javascript
reply(`❌ Use o número da carta!\n\nExemplo: ${prefix}uno jogar 3`)
````

Envio em index.js:30386 — `sendMessage`:

````javascript
nazu.sendMessage(from, { text: result.message, mentions: result.mentions || [] })
````

Envio em index.js:30391 — `sendMessage`:

````javascript
nazu.sendMessage(sender, { text: `🎴 *Sua mão:*\n${newHand}` })
````

Envio em index.js:30395 — `reply`:

````javascript
reply(result.message, result.mentions ? { mentions: result.mentions } : undefined)
````

Envio em index.js:30403 — `reply`:

````javascript
reply(result.message, result.mentions ? { mentions: result.mentions } : undefined)
````

Envio em index.js:30406 — `sendMessage`:

````javascript
nazu.sendMessage(sender, { text: `🎴 *Sua mão:*\n${result.newHand}` })
````

Envio em index.js:30410 — `reply`:

````javascript
reply(result.message, result.mentions ? { mentions: result.mentions } : undefined)
````

Envio em index.js:30416 — `reply`:

````javascript
reply(result.message, result.mentions ? { mentions: result.mentions } : undefined)
````

Envio em index.js:30420 — `reply`:

````javascript
reply(result.message, result.mentions ? { mentions: result.mentions } : undefined)
````

Envio em index.js:30428 — `sendMessage`:

````javascript
nazu.sendMessage(sender, { text: `🎴 *Sua mão atual:*\n\n${hand}` })
````

Envio em index.js:30429 — `reply`:

````javascript
reply('✅ Sua mão foi enviada no seu PV!')
````

Envio em index.js:30431 — `reply`:

````javascript
reply('❌ Não consegui enviar no seu PV. Você me bloqueou?')
````

Envio em index.js:30434 — `reply`:

````javascript
reply('❌ Você não está em uma partida de UNO!')
````

Envio em index.js:30440 — `reply`:

````javascript
reply(result.message, result.mentions ? { mentions: result.mentions } : undefined)
````

Envio em index.js:30446 — `reply`:

````javascript
reply(result.message, result.mentions ? { mentions: result.mentions } : undefined)
````

Envio em index.js:30452 — `reply`:

````javascript
reply(result.message, result.mentions ? { mentions: result.mentions } : undefined)
````

Envio em index.js:30454 — `reply`:

````javascript
reply('✅ Nenhum timeout detectado.')
````

Envio em index.js:30457 — `reply`:

````javascript
reply(`❌ Subcomando desconhecido. Use ${prefix}uno ajuda`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 30335:
````javascript
timeoutCheck = uno.checkTimeout(from)
````

Linha 30348:
````javascript
result = uno.createGame(from, sender, pushname)
````

Linha 30353:
````javascript
result = uno.joinGame(from, sender, pushname)
````

Linha 30358:
````javascript
result = uno.startGame(from, sender)
````

Linha 30374:
````javascript
cartaArg = args.slice(1).join(' ').trim()
````

Linha 30378:
````javascript
parts = cartaArg.split(/\s+/)
````

Linha 30379:
````javascript
cardIndex = parseInt(parts[0])
````

Linha 30380:
````javascript
chosenColor = parts[1]?.toLowerCase()
````

Linha 30384:
````javascript
result = uno.playCard(from, sender, cardIndex, chosenColor)
````

Linha 30388:
````javascript
newHand = uno.getPlayerHand(from, sender)
````

Linha 30401:
````javascript
result = uno.drawCard(from, sender)
````

Linha 30415:
````javascript
result = uno.callUno(from, sender)
````

Linha 30419:
````javascript
result = uno.getStatus(from)
````

Linha 30425:
````javascript
hand = uno.getPlayerHand(from, sender)
````

Linha 30439:
````javascript
result = uno.leaveGame(from, sender)
````

Linha 30445:
````javascript
result = uno.cancelGame(from, sender, isGroupAdmin)
````

Linha 30450:
````javascript
result = uno.checkTimeout(from)
````



### Retorno de normalizeCommand — [index.js:2367](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:2367>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 2368:
````javascript
return '';
````

### Retorno de checkTimeout — [start/dados/src/funcs/utils/uno.js:746](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/uno.js:746>)

### Retorno de createGame — [start/dados/src/funcs/utils/uno.js:523](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/uno.js:523>)

### Retorno de joinGame — [start/dados/src/funcs/utils/uno.js:544](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/uno.js:544>)

### Retorno de getStatus — [start/dados/src/funcs/utils/uno.js:786](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/uno.js:786>)

### Retorno de leaveGame — [start/dados/src/funcs/utils/uno.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/uno.js:562>)

### Retorno de cancelGame — [start/dados/src/funcs/utils/uno.js:794](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/uno.js:794>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30307: se (!isGroup)
30308: se (!uno)
30312: se (!subCmdUno || subCmdUno === 'help' || subCmdUno === 'ajuda')
30336: se (timeoutCheck && timeoutCheck.success)
30342: se (timeoutCheck.finished)
30359: se (result.success)
30375: se (!cartaArg)
30382: se (isNaN(cardIndex))
30385: se (result.success)
30389: se (newHand)
30402: se (result.success)
30404: se (result.newHand)
30426: se (hand)
30451: se (result)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
30335: timeoutCheck = uno.checkTimeout(from)
````
Barreiras locais de papel/contexto:

index.js:30307
````javascript
if (!isGroup) return reply("❌ Este comando só pode ser usado em grupos!");
````
Seletores internos (não confundir um estado interno com um comando digitável):

````javascript
[
  {
    "expression": "subCmdUno",
    "line": 30345,
    "cases": [
      "'criar'",
      "'create'",
      "'entrar'",
      "'join'",
      "'iniciar'",
      "'start'",
      "'jogar'",
      "'play'",
      "'comprar'",
      "'draw'",
      "'uno'",
      "'status'",
      "'mao'",
      "'hand'",
      "'cartas'",
      "'sair'",
      "'leave'",
      "'cancelar'",
      "'parar'",
      "'cancel'",
      "'checktimeout'",
      "default"
    ]
  }
]
````

**Local:** [index.js:30306](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30306>) até linha 30459.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'uno':
        if (!isGroup) return reply("❌ Este comando só pode ser usado em grupos!");
        if (!uno) return reply("Sistema UNO temporariamente indisponível.");
        
        const subCmdUno = normalizeCommand(args[0]);
        
        if (!subCmdUno || subCmdUno === 'help' || subCmdUno === 'ajuda') {
            return reply(`🎴 *UNO - Comandos*

${prefix}uno criar - Cria uma nova partida
${prefix}uno entrar - Entra em uma partida
${prefix}uno iniciar - Inicia a partida (criador)
${prefix}uno jogar <n°> - Joga uma carta pelo número
${prefix}uno jogar <n°> <cor> - Joga coringa com cor
${prefix}uno comprar - Compra uma carta
${prefix}uno mao - Ver sua mão (envia no PV)
${prefix}uno uno - Grita UNO!
${prefix}uno status - Ver status da partida
${prefix}uno cancelar - Cancela a partida (host/admin)
${prefix}uno sair - Sair da partida

*Cores:* vermelho/azul/verde/amarelo
*Especiais:* +2, reverso, pular, coringa, +4

⚠️ *Timeout:* 1 minuto por turno
🚨 3 timeouts = expulsão!`);
          }
          
          // Verificação automática de timeout antes de processar comandos
          const timeoutCheck = uno.checkTimeout(from);
          if (timeoutCheck && timeoutCheck.success) {
            nazu.sendMessage(from, { 
              text: timeoutCheck.message, 
              mentions: timeoutCheck.mentions || [] 
            });
            // Se o jogo terminou por timeout, não processar mais comandos
            if (timeoutCheck.finished) return;
          }
          
          switch (subCmdUno) {
            case 'criar':
            case 'create': {
              const result = uno.createGame(from, sender, pushname);
              return reply(result.message, result.mentions ? { mentions: result.mentions } : undefined);
            }
            case 'entrar':
            case 'join': {
              const result = uno.joinGame(from, sender, pushname);
              return reply(result.message, result.mentions ? { mentions: result.mentions } : undefined);
            }
            case 'iniciar':
            case 'start': {
              const result = uno.startGame(from, sender);
              if (result.success) {
                await reply(result.message, result.mentions ? { mentions: result.mentions } : undefined);
                // Envia mão para cada jogador no PV
                for (const [playerId, hand] of Object.entries(result.hands)) {
                  try {
                    await nazu.sendMessage(playerId, { text: `🎴 *Sua mão inicial:*\n${hand}` });
                  } catch (e) { console.error('Erro ao enviar mão:', e); }
                }
              } else {
                return reply(result.message, result.mentions ? { mentions: result.mentions } : undefined);
              }
              break;
            }
            case 'jogar':
            case 'play': {
              const cartaArg = args.slice(1).join(' ').trim();
              if (!cartaArg) return reply(`❌ Especifique a carta!\n\nUso: ${prefix}uno jogar <número>\nExemplo: ${prefix}uno jogar 3\n\nUse "mão" no PV para ver suas cartas numeradas.`);
              
              // Parse: pode ser só número ou número + cor (para coringas)
              const parts = cartaArg.split(/\s+/);
              const cardIndex = parseInt(parts[0]);
              const chosenColor = parts[1]?.toLowerCase();
              
              if (isNaN(cardIndex)) return reply(`❌ Use o número da carta!\n\nExemplo: ${prefix}uno jogar 3`);
              
              const result = uno.playCard(from, sender, cardIndex, chosenColor);
              if (result.success) {
                await nazu.sendMessage(from, { text: result.message, mentions: result.mentions || [] });
                // Envia nova mão no PV
                const newHand = uno.getPlayerHand(from, sender);
                if (newHand) {
                  try {
                    await nazu.sendMessage(sender, { text: `🎴 *Sua mão:*\n${newHand}` });
                  } catch (e) {}
                }
              } else {
                return reply(result.message, result.mentions ? { mentions: result.mentions } : undefined);
              }
              break;
            }
            case 'comprar':
            case 'draw': {
              const result = uno.drawCard(from, sender);
              if (result.success) {
                await reply(result.message, result.mentions ? { mentions: result.mentions } : undefined);
                if (result.newHand) {
                  try {
                    await nazu.sendMessage(sender, { text: `🎴 *Sua mão:*\n${result.newHand}` });
                  } catch (e) {}
                }
              } else {
                return reply(result.message, result.mentions ? { mentions: result.mentions } : undefined);
              }
              break;
            }
            case 'uno': {
              const result = uno.callUno(from, sender);
              return reply(result.message, result.mentions ? { mentions: result.mentions } : undefined);
            }
            case 'status': {
              const result = uno.getStatus(from);
              return reply(result.message, result.mentions ? { mentions: result.mentions } : undefined);
            }
            case 'mao':
            case 'hand':
            case 'cartas': {
              const hand = uno.getPlayerHand(from, sender);
              if (hand) {
                try {
                  await nazu.sendMessage(sender, { text: `🎴 *Sua mão atual:*\n\n${hand}` });
                  return reply('✅ Sua mão foi enviada no seu PV!');
                } catch (e) {
                  return reply('❌ Não consegui enviar no seu PV. Você me bloqueou?');
                }
              } else {
                return reply('❌ Você não está em uma partida de UNO!');
              }
            }
            case 'sair':
            case 'leave': {
              const result = uno.leaveGame(from, sender);
              return reply(result.message, result.mentions ? { mentions: result.mentions } : undefined);
            }
            case 'cancelar':
            case 'parar':
            case 'cancel': {
              const result = uno.cancelGame(from, sender, isGroupAdmin);
              return reply(result.message, result.mentions ? { mentions: result.mentions } : undefined);
            }
            case 'checktimeout': {
              // Comando oculto para verificar timeout manualmente
              const result = uno.checkTimeout(from);
              if (result) {
                return reply(result.message, result.mentions ? { mentions: result.mentions } : undefined);
              }
              return reply('✅ Nenhum timeout detectado.');
            }
            default:
              return reply(`❌ Subcomando desconhecido. Use ${prefix}uno ajuda`);
          }
          break;
````

### Funções vinculadas

- [normalizeCommand — index.js:2367](../funcoes/F00052.md)
- [checkTimeout — start/dados/src/funcs/utils/uno.js:746](../funcoes/F01155.md)
- [createGame — start/dados/src/funcs/utils/uno.js:523](../funcoes/F01146.md)
- [joinGame — start/dados/src/funcs/utils/uno.js:544](../funcoes/F01147.md)
- [getStatus — start/dados/src/funcs/utils/uno.js:786](../funcoes/F01156.md)
- [leaveGame — start/dados/src/funcs/utils/uno.js:562](../funcoes/F01148.md)
- [cancelGame — start/dados/src/funcs/utils/uno.js:794](../funcoes/F01157.md)
- [getUserName — start/dados/src/funcs/utils/uno.js:58](../funcoes/F01126.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`uno.startGame`, `Object.entries`, `console.error`, `args.slice(1).join(' ').trim`, `args.slice(1).join`, `args.slice`, `cartaArg.split`, `parseInt`, `parts[1]?.toLowerCase`, `isNaN`, `uno.playCard`, `uno.getPlayerHand`, `uno.drawCard`, `uno.callUno`


# C0516 — !memoria

---
**Comando(s):** `!memoria` / `!memory`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:30466 — `reply`:

````javascript
reply("❌ Este comando só pode ser usado em grupos!")
````

Envio em index.js:30467 — `reply`:

````javascript
reply("Sistema de memória temporariamente indisponível.")
````

Envio em index.js:30473 — `reply`:

````javascript
reply(ranking)
````

Envio em index.js:30482 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:30484 — `reply`:

````javascript
reply(`🎮 Jogo em andamento! Use um número de 1-16 para revelar uma carta.\nOu ${prefix}memoria sair para desistir.`)
````

Envio em index.js:30489 — `reply`:

````javascript
reply(resultEnd.message)
````

Envio em index.js:30494 — `reply`:

````javascript
reply(resultStart.message)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 30472:
````javascript
ranking = memoria.getRanking(10)
````

Linha 30479:
````javascript
pos = parseInt(args[0])
````

Linha 30481:
````javascript
result = memoria.makeMove(from, sender, pos)
````

Linha 30488:
````javascript
resultEnd = memoria.endGame(from)
````

Linha 30493:
````javascript
resultStart = memoria.startGame(from, sender, pushname)
````



### Retorno de getRanking — [start/dados/src/funcs/utils/memoria.js:379](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/memoria.js:379>)

### Retorno de makeMove — [start/dados/src/funcs/utils/memoria.js:299](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/memoria.js:299>)

### Retorno de endGame — [start/dados/src/funcs/utils/memoria.js:368](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/memoria.js:368>)

### Retorno de startGame — [start/dados/src/funcs/utils/memoria.js:281](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/memoria.js:281>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30466: se (!isGroup)
30467: se (!memoria)
30471: se (subCmdMemory === 'ranking' || subCmdMemory === 'rank')
30477: se (memoria.hasActiveGame(from))
30480: se (!isNaN(pos))
30487: se (subCmdMemory === 'sair')
````
Barreiras locais de papel/contexto:

index.js:30466
````javascript
if (!isGroup) return reply("❌ Este comando só pode ser usado em grupos!");
````

**Local:** [index.js:30464](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30464>) até linha 30495.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'memoria':
      case 'memory':
        if (!isGroup) return reply("❌ Este comando só pode ser usado em grupos!");
        if (!memoria) return reply("Sistema de memória temporariamente indisponível.");
        
        const subCmdMemory = args[0]?.toLowerCase();
        
        if (subCmdMemory === 'ranking' || subCmdMemory === 'rank') {
            const ranking = memoria.getRanking(10);
            return reply(ranking);
          }
          
          // Verifica se tem jogo ativo
          if (memoria.hasActiveGame(from)) {
            // Tentar jogar
            const pos = parseInt(args[0]);
            if (!isNaN(pos)) {
              const result = memoria.makeMove(from, sender, pos);
              return reply(result.message);
            }
          return reply(`🎮 Jogo em andamento! Use um número de 1-16 para revelar uma carta.\nOu ${prefix}memoria sair para desistir.`);
        }
        
        if (subCmdMemory === 'sair') {
          const resultEnd = memoria.endGame(from);
          return reply(resultEnd.message);
        }
          
        // Criar novo jogo
        const resultStart = memoria.startGame(from, sender, pushname);
        return reply(resultStart.message);
        break;
````

### Funções vinculadas

- [getRanking — start/dados/src/funcs/utils/memoria.js:379](../funcoes/F00998.md)
- [makeMove — start/dados/src/funcs/utils/memoria.js:299](../funcoes/F00996.md)
- [endGame — start/dados/src/funcs/utils/memoria.js:368](../funcoes/F00997.md)
- [startGame — start/dados/src/funcs/utils/memoria.js:281](../funcoes/F00995.md)
- [getTopRanking — start/dados/src/funcs/utils/memoria.js:264](../funcoes/F00992.md)
- [getUserName — start/dados/src/funcs/utils/memoria.js:21](../funcoes/F00979.md)
- [addToRanking — start/dados/src/funcs/utils/memoria.js:241](../funcoes/F00991.md)
- [loadRanking — start/dados/src/funcs/utils/memoria.js:218](../funcoes/F00989.md)
- [saveRanking — start/dados/src/funcs/utils/memoria.js:229](../funcoes/F00990.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args[0]?.toLowerCase`, `memoria.hasActiveGame`, `parseInt`, `isNaN`


# C0517 — !conquistasbn

---
**Comando(s):** `!conquistasbn` / `!achievementsbn` / `!medalhasbn`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:30503 — `reply`:

````javascript
reply("Sistema de conquistas temporariamente indisponível.")
````

Envio em index.js:30505 — `reply`:

````javascript
reply(list)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 30504:
````javascript
list = achievements.formatAchievementsList(sender)
````



### Retorno de formatAchievementsList — [start/dados/src/funcs/utils/achievements.js:615](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/achievements.js:615>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 644:
````javascript
return message;
````

Montagem dos retornos:

Linha 618:
````javascript
message = `🏆 *CONQUISTAS* (${unlockedCount}/${total})\n\n`
````

Linha 621:
````javascript
message += `✅ *Desbloqueadas:*\n`
````

Linha 623:
````javascript
message += `${a.icon} ${a.name}\n`
````

Linha 625:
````javascript
message += '\n'
````

Linha 629:
````javascript
message += `🔒 *Bloqueadas:*\n`
````

Linha 631:
````javascript
message += `${a.icon} ???\n`
````

Linha 634:
````javascript
message += `   _... e mais ${locked.length - 10} conquistas_\n`
````

Linha 638:
````javascript
message += `\n📊 *Estatísticas:*\n`
````

Linha 639:
````javascript
message += `💬 Mensagens: ${stats.messages || 0}\n`
````

Linha 640:
````javascript
message += `⌨️ Comandos: ${stats.commands || 0}\n`
````

Linha 641:
````javascript
message += `🎮 Vitórias: ${stats.gamesWon || 0}\n`
````

Linha 642:
````javascript
message += `🔥 Sequência: ${stats.dailyStreak || 0} dias`
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30503: se (!achievements)
````

**Local:** [index.js:30500](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30500>) até linha 30506.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'conquistasbn':
      case 'achievementsbn':
      case 'medalhasbn':
        if (!achievements) return reply("Sistema de conquistas temporariamente indisponível.");
        const list = achievements.formatAchievementsList(sender);
        return reply(list);
        break;
````

### Funções vinculadas

- [formatAchievementsList — start/dados/src/funcs/utils/achievements.js:615](../funcoes/F00783.md)
- [getUserAchievements — start/dados/src/funcs/utils/achievements.js:596](../funcoes/F00782.md)
- [loadAchievements — start/dados/src/funcs/utils/achievements.js:293](../funcoes/F00773.md)
- [getUserData — start/dados/src/funcs/utils/achievements.js:318](../funcoes/F00775.md)


# C0518 — !caixa

---
**Comando(s):** `!caixa` / `!box`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:30513 — `reply`:

````javascript
reply("Sistema de presentes temporariamente indisponível.")
````

Envio em index.js:30517 — `reply`:

````javascript
reply(`🎁 *Sistema de Caixas*

${prefix}caixa diaria - Abre caixa diária grátis
${prefix}caixa rara - Abre caixa rara (500 gold)
${prefix}caixa lendaria - Abre caixa lendária (2000 gold)

Use ${prefix}inventario para ver seus itens!`)
````

Envio em index.js:30533 — `reply`:

````javascript
reply("❌ Você precisa de 500 gold para abrir uma caixa rara!")
````

Envio em index.js:30540 — `reply`:

````javascript
reply("❌ Você precisa de 2000 gold para abrir uma caixa lendária!")
````

Envio em index.js:30547 — `reply`:

````javascript
reply(`❌ Tipo inválido! Use: diaria, rara ou lendaria`)
````

Envio em index.js:30550 — `reply`:

````javascript
reply(resultBox.message)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 30531:
````javascript
resultBox = gifts.openDailyBox(sender)
````

Linha 30534:
````javascript
resultBox = gifts.openBox(sender, 'rara')
````

Linha 30541:
````javascript
resultBox = gifts.openBox(sender, 'lendaria')
````



### Retorno de getEcoUser — [start/dados/src/utils/database.js:1433](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1433>)

### Retorno de openDailyBox — [start/dados/src/funcs/utils/gifts.js:141](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/gifts.js:141>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 153:
````javascript
return {
                success: false,
                message: `⏳ Você já abriu sua caixa diária!\n\n🕐 Próxima em: ${hours}h ${minutes}min`
            };
````

Linha 170:
````javascript
return {
        success: true,
        reward,
        message: `📦 *CAIXA DIÁRIA*\n\n${reward.message}`
    };
````

Montagem dos retornos:

Linha 142:
````javascript
data = loadGifts()
````

Linha 143:
````javascript
user = getUserData(data, userId)
````

Linha 144:
````javascript
now = Date.now()
````

Linha 148:
````javascript
timePassed = now - user.lastDailyBox
````

Linha 150:
````javascript
remaining = GIFT_BOXES.comum.cooldown - timePassed
````

Linha 151:
````javascript
hours = Math.floor(remaining / (60 * 60 * 1000))
````

Linha 152:
````javascript
minutes = Math.floor((remaining % (60 * 60 * 1000)) / (60 * 1000))
````

Linha 161:
````javascript
reward = rollReward(GIFT_BOXES.comum)
````

### Retorno de openBox — [start/dados/src/funcs/utils/gifts.js:178](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/gifts.js:178>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 181:
````javascript
return { success: false, message: '❌ Tipo de caixa inválido!' };
````

Linha 185:
````javascript
return { success: false, message: `❌ Você precisa de ${box.cost} gold para abrir esta caixa!` };
````

Linha 198:
````javascript
return {
        success: true,
        reward,
        cost: box.cost,
        message: `${box.name}\n\n${reward.message}`
    };
````

Montagem dos retornos:

Linha 179:
````javascript
box = GIFT_BOXES[boxType]
````

Linha 190:
````javascript
reward = rollReward(box)
````

### Retorno de saveEconomy — [start/dados/src/utils/database.js:1418](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1418>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30513: se (!gifts)
30516: se (!tipoBox)
30530: se (tipoBox === 'diaria' || tipoBox === 'daily')
30532: se (tipoBox === 'rara' || tipoBox === 'rare')
30533: se (userEco.gold < 500)
30535: se (resultBox.success)
30539: se (tipoBox === 'lendaria' || tipoBox === 'legendary')
30540: se (userEco.gold < 2000)
30542: se (resultBox.success)
````

**Local:** [index.js:30511](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30511>) até linha 30551.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'caixa':
      case 'box':
        if (!gifts) return reply("Sistema de presentes temporariamente indisponível.");
        
        const tipoBox = args[0]?.toLowerCase();
        if (!tipoBox) {
          return reply(`🎁 *Sistema de Caixas*

${prefix}caixa diaria - Abre caixa diária grátis
${prefix}caixa rara - Abre caixa rara (500 gold)
${prefix}caixa lendaria - Abre caixa lendária (2000 gold)

Use ${prefix}inventario para ver seus itens!`);
        }
        
        // Precisa do sistema de economia para caixas pagas
        const userEco = getEcoUser(sender);
        
        let resultBox;
        if (tipoBox === 'diaria' || tipoBox === 'daily') {
          resultBox = gifts.openDailyBox(sender);
        } else if (tipoBox === 'rara' || tipoBox === 'rare') {
          if (userEco.gold < 500) return reply("❌ Você precisa de 500 gold para abrir uma caixa rara!");
          resultBox = gifts.openBox(sender, 'rara');
          if (resultBox.success) {
            userEco.gold -= 500;
            saveEconomy();
          }
        } else if (tipoBox === 'lendaria' || tipoBox === 'legendary') {
          if (userEco.gold < 2000) return reply("❌ Você precisa de 2000 gold para abrir uma caixa lendária!");
          resultBox = gifts.openBox(sender, 'lendaria');
          if (resultBox.success) {
            userEco.gold -= 2000;
            saveEconomy();
          }
        } else {
          return reply(`❌ Tipo inválido! Use: diaria, rara ou lendaria`);
        }
        
        return reply(resultBox.message);
        break;
````

### Funções vinculadas

- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [openDailyBox — start/dados/src/funcs/utils/gifts.js:141](../funcoes/F00902.md)
- [openBox — start/dados/src/funcs/utils/gifts.js:178](../funcoes/F00903.md)
- [saveEconomy — start/dados/src/utils/database.js:1418](../funcoes/F01272.md)
- [createDefaultEcoUser — start/dados/src/utils/database.js:1466](../funcoes/F01274.md)
- [migrateAndValidateEcoUser — start/dados/src/utils/database.js:1553](../funcoes/F01275.md)
- [loadGifts — start/dados/src/funcs/utils/gifts.js:66](../funcoes/F00897.md)
- [getUserData — start/dados/src/funcs/utils/gifts.js:91](../funcoes/F00899.md)
- [rollReward — start/dados/src/funcs/utils/gifts.js:112](../funcoes/F00901.md)
- [saveGifts — start/dados/src/funcs/utils/gifts.js:78](../funcoes/F00898.md)
- [saveJsonFileSafe — start/dados/src/utils/helpers.js:796](../funcoes/F01415.md)
- [validateNumber — start/dados/src/utils/database.js:1665](../funcoes/F01280.md)
- [validateObject — start/dados/src/utils/database.js:1563](../funcoes/F01277.md)
- [validateArray — start/dados/src/utils/database.js:1568](../funcoes/F01278.md)
- [migrateAndValidatePet — start/dados/src/utils/database.js:1660](../funcoes/F01279.md)
- [createBackup — start/dados/src/utils/helpers.js:576](../funcoes/F01410.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args[0]?.toLowerCase`


# C0519 — !presentebn

---
**Comando(s):** `!presentebn` / `!giftbn`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:30555 — `reply`:

````javascript
reply("Sistema de presentes temporariamente indisponível.")
````

Envio em index.js:30556 — `reply`:

````javascript
reply(`❌ Marque alguém para enviar um presente!\n\nUso: ${prefix}presente @user <tipo>\nTipos: rosa, chocolate, anel, coracao, estrela...`)
````

Envio em index.js:30561 — `reply`:

````javascript
reply(`🎁 *Tipos de Presente*\n\n${tipos}\n\nUso: ${prefix}presente @user <tipo>`)
````

Envio em index.js:30566 — `sendMessage`:

````javascript
nazu.sendMessage(from, { text: resultGift.message, mentions: [sender, menc_os2] })
````

Envio em index.js:30568 — `reply`:

````javascript
reply(resultGift.message)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 30558:
````javascript
tipoGift = args[1]?.toLowerCase()
````

Linha 30560:
````javascript
tipos = gifts.getGiftTypes()
````

Linha 30564:
````javascript
resultGift = gifts.sendGift(sender, menc_os2, tipoGift)
````



### Retorno de sendGift — [start/dados/src/funcs/utils/gifts.js:207](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/gifts.js:207>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 209:
````javascript
return { success: false, message: '❌ Você não pode enviar presente para si mesmo!' };
````

Linha 215:
````javascript
return { 
            success: false, 
            message: `❌ Presente inválido!\n\n🎁 *Presentes disponíveis:*\n${available}`
        };
````

Linha 234:
````javascript
return { success: false, message: '❌ Você já enviou 5 presentes hoje! Tente novamente amanhã.' };
````

Linha 257:
````javascript
return {
        success: true,
        gift,
        message: `🎁 *PRESENTE ENVIADO!*\n\n` +
                 `@${getUserName(fromId)} enviou ${gift.message} ${gift.emoji}\n` +
                 `para @${getUserName(toId)}!\n\n` +
                 `💰 Custo: ${gift.cost} gold`,
        mentions: [fromId, toId]
    };
````

Montagem dos retornos:

Linha 212:
````javascript
gift = SENDABLE_GIFTS[giftType.toLowerCase()]
````

Linha 214:
````javascript
available = Object.values(SENDABLE_GIFTS).map(g => `${g.emoji} ${g.name} (${g.cost}g)`).join('\n')
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30555: se (!gifts)
30556: se (!menc_os2)
30559: se (!tipoGift)
30565: se (resultGift.success)
````

**Local:** [index.js:30553](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30553>) até linha 30570.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'presentebn':
      case 'giftbn':
        if (!gifts) return reply("Sistema de presentes temporariamente indisponível.");
        if (!menc_os2) return reply(`❌ Marque alguém para enviar um presente!\n\nUso: ${prefix}presente @user <tipo>\nTipos: rosa, chocolate, anel, coracao, estrela...`);
        
        const tipoGift = args[1]?.toLowerCase();
        if (!tipoGift) {
          const tipos = gifts.getGiftTypes();
          return reply(`🎁 *Tipos de Presente*\n\n${tipos}\n\nUso: ${prefix}presente @user <tipo>`);
        }
        
        const resultGift = gifts.sendGift(sender, menc_os2, tipoGift);
        if (resultGift.success) {
          await nazu.sendMessage(from, { text: resultGift.message, mentions: [sender, menc_os2] });
        } else {
          return reply(resultGift.message);
        }
        break;
````

### Funções vinculadas

- [sendGift — start/dados/src/funcs/utils/gifts.js:207](../funcoes/F00904.md)
- [loadGifts — start/dados/src/funcs/utils/gifts.js:66](../funcoes/F00897.md)
- [getUserData — start/dados/src/funcs/utils/gifts.js:91](../funcoes/F00899.md)
- [saveGifts — start/dados/src/funcs/utils/gifts.js:78](../funcoes/F00898.md)
- [getUserName — start/dados/src/funcs/utils/gifts.js:106](../funcoes/F00900.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args[1]?.toLowerCase`, `gifts.getGiftTypes`


# C0520 — !inventario

---
**Comando(s):** `!inventario` / `!inventory`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:30574 — `reply`:

````javascript
reply("Sistema de presentes temporariamente indisponível.")
````

Envio em index.js:30576 — `reply`:

````javascript
reply(inv)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 30575:
````javascript
inv = gifts.getInventory(sender)
````



### Retorno de getInventory — [start/dados/src/funcs/utils/gifts.js:269](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/gifts.js:269>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 276:
````javascript
return {
            success: true,
            message: `🎒 *SEU INVENTÁRIO*\n\n📭 Vazio!\n\nAbra caixas ou receba presentes para preencher.`
        };
````

Linha 291:
````javascript
return { success: true, message };
````

Montagem dos retornos:

Linha 270:
````javascript
data = loadGifts()
````

Linha 271:
````javascript
user = getUserData(data, userId)
````

Linha 282:
````javascript
message = `🎒 *SEU INVENTÁRIO*\n\n`
````

Linha 284:
````javascript
message += `${item} x${count}\n`
````

Linha 287:
````javascript
message += `\n📊 *Estatísticas:*\n`
````

Linha 288:
````javascript
message += `🎁 Enviados: ${user.giftsSent}\n`
````

Linha 289:
````javascript
message += `📥 Recebidos: ${user.giftsReceived}`
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30574: se (!gifts)
````

**Local:** [index.js:30572](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30572>) até linha 30577.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'inventario':
      case 'inventory':
        if (!gifts) return reply("Sistema de presentes temporariamente indisponível.");
        const inv = gifts.getInventory(sender);
        return reply(inv);
        break;
````

### Funções vinculadas

- [getInventory — start/dados/src/funcs/utils/gifts.js:269](../funcoes/F00905.md)
- [loadGifts — start/dados/src/funcs/utils/gifts.js:66](../funcoes/F00897.md)
- [getUserData — start/dados/src/funcs/utils/gifts.js:91](../funcoes/F00899.md)


# C0521 — !repbn

---
**Comando(s):** `!repbn` / `!reputacaobn`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:30584 — `reply`:

````javascript
reply("Sistema de reputação temporariamente indisponível.")
````

Envio em index.js:30593 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            text: `⭐ *Reputação de ${name}*\n\n${rep}`,
            mentions: menc_os2 ? [menc_os2] : []
          })
````

Envio em index.js:30601 — `reply`:

````javascript
reply(resultRepPlus.message)
````

Envio em index.js:30606 — `reply`:

````javascript
reply(resultRepMinus.message)
````

Envio em index.js:30609 — `reply`:

````javascript
reply(`❌ Uso: ${prefix}rep + @user ou ${prefix}rep - @user`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 30590:
````javascript
target = menc_os2 || sender
````

Linha 30591:
````javascript
rep = reputation.getReputation(target)
````

Linha 30592:
````javascript
name = menc_os2 ? `@${menc_os2.split('@')[0]}` : pushname
````

Linha 30600:
````javascript
resultRepPlus = reputation.giveRep(sender, menc_os2, true)
````

Linha 30605:
````javascript
resultRepMinus = reputation.giveRep(sender, menc_os2, false)
````



### Retorno de giveRep — [start/dados/src/funcs/utils/reputation.js:69](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/reputation.js:69>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 71:
````javascript
return { success: false, message: '❌ Você não pode dar reputação para si mesmo!' };
````

Linha 88:
````javascript
return { 
            success: false, 
            message: `❌ Você já deu ${CONFIG.MAX_REP_PER_DAY} reputações hoje!\n⏳ Tente novamente amanhã.`
        };
````

Linha 101:
````javascript
return {
                success: false,
                message: `❌ Você já deu rep para esta pessoa recentemente!\n⏳ Aguarde: ${hours}h ${minutes}min`
            };
````

Linha 137:
````javascript
return {
        success: true,
        message: `${emoji} *REPUTAÇÃO*\n\n` +
                 `@${getUserName(fromId)} deu reputação ${type} para @${getUserName(toId)}!\n\n` +
                 `📊 Rep de @${getUserName(toId)}: ${total >= 0 ? '+' : ''}${total}\n` +
                 `   👍 ${receiver.positive} | 👎 ${receiver.negative}`,
        mentions: [fromId, toId]
    };
````

Montagem dos retornos:

Linha 74:
````javascript
data = loadReputation()
````

Linha 75:
````javascript
giver = getUserRepData(data, fromId)
````

Linha 76:
````javascript
receiver = getUserRepData(data, toId)
````

Linha 77:
````javascript
now = Date.now()
````

Linha 96:
````javascript
timePassed = now - giver.givenTo[toId]
````

Linha 98:
````javascript
remaining = CONFIG.REP_COOLDOWN_MS - timePassed
````

Linha 99:
````javascript
hours = Math.floor(remaining / (60 * 60 * 1000))
````

Linha 100:
````javascript
minutes = Math.floor((remaining % (60 * 60 * 1000)) / (60 * 1000))
````

Linha 133:
````javascript
total = receiver.positive - receiver.negative
````

Linha 134:
````javascript
emoji = isPositive ? '👍' : '👎'
````

Linha 135:
````javascript
type = isPositive ? 'positiva' : 'negativa'
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30584: se (!reputation)
30588: se (!actionRep || (!menc_os2 && actionRep !== '+' && actionRep !== '-'))
30599: se ((actionRep === '+' || actionRep === 'mais') && menc_os2)
30604: se ((actionRep === '-' || actionRep === 'menos') && menc_os2)
````

**Local:** [index.js:30582](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30582>) até linha 30610.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'repbn':
      case 'reputacaobn':
        if (!reputation) return reply("Sistema de reputação temporariamente indisponível.");
        
        const actionRep = args[0]?.toLowerCase();
        
        if (!actionRep || (!menc_os2 && actionRep !== '+' && actionRep !== '-')) {
          // Ver própria reputação ou de alguém
          const target = menc_os2 || sender;
          const rep = reputation.getReputation(target);
          const name = menc_os2 ? `@${menc_os2.split('@')[0]}` : pushname;
          return nazu.sendMessage(from, {
            text: `⭐ *Reputação de ${name}*\n\n${rep}`,
            mentions: menc_os2 ? [menc_os2] : []
          });
        }
        
        if ((actionRep === '+' || actionRep === 'mais') && menc_os2) {
          const resultRepPlus = reputation.giveRep(sender, menc_os2, true);
          return reply(resultRepPlus.message);
        }
        
        if ((actionRep === '-' || actionRep === 'menos') && menc_os2) {
          const resultRepMinus = reputation.giveRep(sender, menc_os2, false);
          return reply(resultRepMinus.message);
        }
        
        return reply(`❌ Uso: ${prefix}rep + @user ou ${prefix}rep - @user`);
        break;
````

### Funções vinculadas

- [giveRep — start/dados/src/funcs/utils/reputation.js:69](../funcoes/F01067.md)
- [loadReputation — start/dados/src/funcs/utils/reputation.js:30](../funcoes/F01064.md)
- [getUserRepData — start/dados/src/funcs/utils/reputation.js:55](../funcoes/F01066.md)
- [saveReputation — start/dados/src/funcs/utils/reputation.js:42](../funcoes/F01065.md)
- [getUserName — start/dados/src/funcs/utils/reputation.js:22](../funcoes/F01063.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args[0]?.toLowerCase`, `reputation.getReputation`, `menc_os2.split`


# C0522 — !toprep

---
**Comando(s):** `!toprep` / `!rankrep`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:30614 — `reply`:

````javascript
reply("Sistema de reputação temporariamente indisponível.")
````

Envio em index.js:30616 — `reply`:

````javascript
reply(ranking)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 30615:
````javascript
ranking = reputation.getRepRanking(10)
````



### Retorno de getRepRanking — [start/dados/src/funcs/utils/reputation.js:176](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/reputation.js:176>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 193:
````javascript
return { success: true, message: '📊 *RANKING DE REPUTAÇÃO*\n\nNenhum usuário com reputação ainda!' };
````

Linha 203:
````javascript
return { 
        success: true, 
        message,
        mentions: rankings.map(r => r.userId)
    };
````

Montagem dos retornos:

Linha 177:
````javascript
data = loadReputation()
````

Linha 179:
````javascript
rankings = Object.entries(data.users)
        .map(([odIUserId, userData]) => ({
            odIUserId,
            odIUserId: odIUserId,
            userId: odIUserId,
            total: userData.positive - userData.negative,
            positive: userData.positive,
            negative: userData.negative
        }))
        .filter(u => u.total !== 0)
        .sort((a, b) => b.total - a.total)
        .slice(0, limit)
````

Linha 196:
````javascript
message = '📊 *RANKING DE REPUTAÇÃO*\n\n'
````

Linha 198:
````javascript
medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}.`
````

Linha 199:
````javascript
sign = user.total >= 0 ? '+' : ''
````

Linha 200:
````javascript
message += `${medal} @${getUserName(user.userId)} - ${sign}${user.total}\n`
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30614: se (!reputation)
````

**Local:** [index.js:30612](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30612>) até linha 30617.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'toprep':
      case 'rankrep':
        if (!reputation) return reply("Sistema de reputação temporariamente indisponível.");
        const ranking = reputation.getRepRanking(10);
        return reply(ranking);
        break;
````

### Funções vinculadas

- [getRepRanking — start/dados/src/funcs/utils/reputation.js:176](../funcoes/F01069.md)
- [loadReputation — start/dados/src/funcs/utils/reputation.js:30](../funcoes/F01064.md)
- [getUserName — start/dados/src/funcs/utils/reputation.js:22](../funcoes/F01063.md)


# C0523 — !denunciar

---
**Comando(s):** `!denunciar` / `!report`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:30621 — `reply`:

````javascript
reply("Sistema de reputação temporariamente indisponível.")
````

Envio em index.js:30622 — `reply`:

````javascript
reply(`❌ Marque quem você quer denunciar!\n\nUso: ${prefix}denunciar @user <motivo>`)
````

Envio em index.js:30625 — `reply`:

````javascript
reply("❌ Informe o motivo da denúncia!")
````

Envio em index.js:30628 — `reply`:

````javascript
reply(resultReport.message)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 30624:
````javascript
motivoDenuncia = args.slice(1).join(' ')
````

Linha 30627:
````javascript
resultReport = reputation.reportUser(sender, menc_os2, from, motivoDenuncia)
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30621: se (!reputation)
30622: se (!menc_os2)
30625: se (!motivoDenuncia)
````

**Local:** [index.js:30619](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30619>) até linha 30629.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'denunciar':
      case 'report':
        if (!reputation) return reply("Sistema de reputação temporariamente indisponível.");
        if (!menc_os2) return reply(`❌ Marque quem você quer denunciar!\n\nUso: ${prefix}denunciar @user <motivo>`);
        
        const motivoDenuncia = args.slice(1).join(' ');
        if (!motivoDenuncia) return reply("❌ Informe o motivo da denúncia!");
        
        const resultReport = reputation.reportUser(sender, menc_os2, from, motivoDenuncia);
        return reply(resultReport.message);
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args.slice(1).join`, `args.slice`, `reputation.reportUser`


# C0524 — !denuncias

---
**Comando(s):** `!denuncias` / `!reports`

**Permissão:** Condicional — Jogador / Admin do grupo / Somente dono.

Há barreiras condicionais. As condições literais abaixo, incluindo subações, são a autoridade; não são equivalentes a uma única permissão.

**Resposta:**

Envio em index.js:30633 — `reply`:

````javascript
reply("Sistema de reputação temporariamente indisponível.")
````

Envio em index.js:30634 — `reply`:

````javascript
reply("❌ Apenas admins podem ver denúncias!")
````

Envio em index.js:30637 — `reply`:

````javascript
reply(reportsData)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 30636:
````javascript
reportsData = reputation.getReports(from)
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30633: se (!reputation)
30634: se (!isGroupAdmin && !isOwnerOrSub)
````
Barreiras locais de papel/contexto:

index.js:30634
````javascript
if (!isGroupAdmin && !isOwnerOrSub) return reply("❌ Apenas admins podem ver denúncias!");
````

**Local:** [index.js:30631](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30631>) até linha 30638.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'denuncias':
      case 'reports':
        if (!reputation) return reply("Sistema de reputação temporariamente indisponível.");
        if (!isGroupAdmin && !isOwnerOrSub) return reply("❌ Apenas admins podem ver denúncias!");
        
        const reportsData = reputation.getReports(from);
        return reply(reportsData);
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reputation.getReports`


# C0525 — !qrcodebn

---
**Comando(s):** `!qrcodebn` / `!gerarqrbn`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:30645 — `reply`:

````javascript
reply("Sistema de QR Code temporariamente indisponível.")
````

Envio em index.js:30646 — `reply`:

````javascript
reply(`❌ Digite o texto/link para gerar o QR Code!\n\nUso: ${prefix}qrcode <texto ou link>`)
````

Envio em index.js:30650 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            image: { url: resultQRCode.url },
            caption: `📱 *QR Code gerado!*\n\nConteúdo: ${q}`
          }, { quoted: info })
````

Envio em index.js:30655 — `reply`:

````javascript
reply(resultQRCode.message)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 30648:
````javascript
resultQRCode = await qrcode.generateQRCode(q, 300, prefix)
````



### Retorno de generateQRCode — [start/dados/src/funcs/utils/qrcode.js:19](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/qrcode.js:19>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 21:
````javascript
return {
            success: false,
            message: `❌ Forneça um texto para gerar o QR Code!\n\n💡 Uso: ${prefix}qrcode <texto>\n📌 Exemplo: ${prefix}qrcode https://meusite.com`
        };
````

Linha 28:
````javascript
return {
            success: false,
            message: '❌ Texto muito longo! Máximo de 2000 caracteres.'
        };
````

Linha 42:
````javascript
return {
            success: true,
            buffer: Buffer.from(response.data),
            message: `✅ *QR CODE GERADO*\n\n📝 Conteúdo: ${text.slice(0, 100)}${text.length > 100 ? '...' : ''}`
        };
````

Linha 49:
````javascript
return {
            success: false,
            message: '❌ Erro ao gerar QR Code. Tente novamente!'
        };
````

Montagem dos retornos:

Linha 35:
````javascript
url = `${CONFIG.GENERATE_API}?size=${size}x${size}&data=${encodeURIComponent(text)}`
````

Linha 37:
````javascript
response = await axios.get(url, {
            responseType: 'arraybuffer',
            timeout: 120000
        })
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
image: { url: resultQRCode.url } (linha 30651)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30645: se (!qrcode)
30646: se (!q)
30649: se (resultQRCode.success)
````

**Local:** [index.js:30643](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30643>) até linha 30657.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'qrcodebn':
      case 'gerarqrbn':
        if (!qrcode) return reply("Sistema de QR Code temporariamente indisponível.");
        if (!q) return reply(`❌ Digite o texto/link para gerar o QR Code!\n\nUso: ${prefix}qrcode <texto ou link>`);
        
        const resultQRCode = await qrcode.generateQRCode(q, 300, prefix);
        if (resultQRCode.success) {
          await nazu.sendMessage(from, {
            image: { url: resultQRCode.url },
            caption: `📱 *QR Code gerado!*\n\nConteúdo: ${q}`
          }, { quoted: info });
        } else {
          return reply(resultQRCode.message);
        }
        break;
````

### Funções vinculadas

- [generateQRCode — start/dados/src/funcs/utils/qrcode.js:19](../funcoes/F01014.md)


# C0526 — !lerqr

---
**Comando(s):** `!lerqr` / `!readqr` / `!scanqr`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:30662 — `reply`:

````javascript
reply("Sistema de QR Code temporariamente indisponível.")
````

Envio em index.js:30667 — `reply`:

````javascript
reply("❌ Responda a uma imagem com QR Code para ler!")
````

Envio em index.js:30677 — `reply`:

````javascript
reply(resultQR.message)
````

Envio em index.js:30680 — `reply`:

````javascript
reply("❌ Erro ao processar a imagem!")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 30672:
````javascript
chunksQR = []
````

Linha 30674:
````javascript
imageBufferQR = Buffer.concat(chunksQR)
````

Linha 30676:
````javascript
resultQR = await qrcode.readQRCode(imageBufferQR)
````



### Retorno de readQRCode — [start/dados/src/funcs/utils/qrcode.js:73](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/qrcode.js:73>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 96:
````javascript
return {
                success: false,
                message: '❌ Formato de imagem inválido!'
            };
````

Linha 109:
````javascript
return {
                    success: false,
                    message: `❌ Não foi possível ler o QR Code!\n\n📌 Erro: ${symbol.error}`
                };
````

Linha 118:
````javascript
return {
                    success: true,
                    data,
                    message: `✅ *QR CODE LIDO*\n\n📝 *Conteúdo:*\n${data}`
                };
````

Linha 126:
````javascript
return {
            success: false,
            message: '❌ Nenhum QR Code encontrado na imagem!'
        };
````

Linha 132:
````javascript
return {
            success: false,
            message: '❌ Erro ao ler QR Code. Verifique se a imagem contém um QR Code válido!'
        };
````

Montagem dos retornos:

Linha 79:
````javascript
FormData = (await import('form-data')).default
````

Linha 80:
````javascript
form = new FormData()
````

Linha 86:
````javascript
response = await axios.post(CONFIG.READ_API, form, {
                headers: form.getHeaders(),
                timeout: 120000
            })
````

Linha 92:
````javascript
response = await axios.get(`${CONFIG.READ_API}?fileurl=${encodeURIComponent(imageInput)}`, {
                timeout: 120000
            })
````

Linha 103:
````javascript
result = response.data
````

Linha 106:
````javascript
symbol = result[0].symbol[0]
````

Linha 115:
````javascript
data = symbol.data
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30662: se (!qrcode)
30667: se (!hasImageQR)
````

**Local:** [index.js:30659](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30659>) até linha 30682.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'lerqr':
      case 'readqr':
      case 'scanqr':
        if (!qrcode) return reply("Sistema de QR Code temporariamente indisponível.");
        
        const quotedMsgQR = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
        const hasImageQR = type === 'imageMessage' || quotedMsgQR?.imageMessage;
        
        if (!hasImageQR) return reply("❌ Responda a uma imagem com QR Code para ler!");
        
        try {
          const mediaMsgQR = quotedMsgQR?.imageMessage || info.message?.imageMessage;
          const bufferQR = await downloadContentFromMessage(mediaMsgQR, 'image');
          const chunksQR = [];
          for await (const chunk of bufferQR) chunksQR.push(chunk);
          const imageBufferQR = Buffer.concat(chunksQR);
          
          const resultQR = await qrcode.readQRCode(imageBufferQR);
          return reply(resultQR.message);
        } catch (e) {
          console.error('Erro ao ler QR:', e);
          return reply("❌ Erro ao processar a imagem!");
        }
        break;
````

### Funções vinculadas

- [readQRCode — start/dados/src/funcs/utils/qrcode.js:73](../funcoes/F01016.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`downloadContentFromMessage`, `chunksQR.push`, `Buffer.concat`, `console.error`


# C0527 — !nota

---
**Comando(s):** `!nota` / `!note`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:30689 — `reply`:

````javascript
reply("Sistema de notas temporariamente indisponível.")
````

Envio em index.js:30694 — `reply`:

````javascript
reply(`📝 *Sistema de Notas*

${prefix}nota add <texto> - Adiciona uma nota
${prefix}notas - Lista suas notas
${prefix}nota ver <id> - Ver nota específica
${prefix}nota del <id> - Deleta uma nota
${prefix}nota fixar <id> - Fixa/desfixa nota
${prefix}nota buscar <termo> - Busca nas notas`)
````

Envio em index.js:30708 — `reply`:

````javascript
reply("❌ Digite o texto da nota!")
````

Envio em index.js:30710 — `reply`:

````javascript
reply(resultNoteAdd.message)
````

Envio em index.js:30715 — `reply`:

````javascript
reply("❌ Informe o ID da nota!")
````

Envio em index.js:30717 — `reply`:

````javascript
reply(resultNoteView.message)
````

Envio em index.js:30723 — `reply`:

````javascript
reply("❌ Informe o ID da nota!")
````

Envio em index.js:30725 — `reply`:

````javascript
reply(resultNoteDel.message)
````

Envio em index.js:30730 — `reply`:

````javascript
reply("❌ Informe o ID da nota!")
````

Envio em index.js:30732 — `reply`:

````javascript
reply(resultNotePin.message)
````

Envio em index.js:30737 — `reply`:

````javascript
reply("❌ Digite o termo de busca!")
````

Envio em index.js:30739 — `reply`:

````javascript
reply(resultNoteSearch.message)
````

Envio em index.js:30742 — `reply`:

````javascript
reply(`❌ Subcomando desconhecido. Use ${prefix}nota para ver ajuda.`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 30707:
````javascript
texto = args.slice(1).join(' ')
````

Linha 30709:
````javascript
resultNoteAdd = notes.addNote(sender, texto, null, prefix)
````

Linha 30714:
````javascript
id = parseInt(args[1])
````

Linha 30716:
````javascript
resultNoteView = notes.getNote(sender, id, prefix)
````

Linha 30722:
````javascript
id = parseInt(args[1])
````

Linha 30724:
````javascript
resultNoteDel = notes.deleteNote(sender, id)
````

Linha 30729:
````javascript
id = parseInt(args[1])
````

Linha 30731:
````javascript
resultNotePin = notes.togglePin(sender, id)
````

Linha 30736:
````javascript
termo = args.slice(1).join(' ')
````

Linha 30738:
````javascript
resultNoteSearch = notes.searchNotes(sender, termo)
````



### Retorno de addNote — [start/dados/src/funcs/utils/notes.js:63](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/notes.js:63>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 65:
````javascript
return {
            success: false,
            message: `❌ O conteúdo da nota não pode estar vazio!\n\n💡 Uso: ${prefix}nota <texto>\n📌 Exemplo: ${prefix}nota Lembrar de fazer algo`
        };
````

Linha 72:
````javascript
return {
            success: false,
            message: `❌ Nota muito longa! Máximo de ${CONFIG.MAX_NOTE_LENGTH} caracteres.`
        };
````

Linha 84:
````javascript
return {
            success: false,
            message: `❌ Você atingiu o limite de ${CONFIG.MAX_NOTES_PER_USER} notas!\n\n💡 Use ${prefix}nota del <id> para remover notas antigas.`
        };
````

Linha 102:
````javascript
return {
        success: true,
        note,
        message: `📝 *NOTA SALVA*\n\n` +
                 `🆔 ID: \`${note.id}\`\n` +
                 `${note.title ? `📌 Título: ${note.title}\n` : ''}` +
                 `📄 ${note.content.slice(0, 100)}${note.content.length > 100 ? '...' : ''}\n\n` +
                 `📊 Total de notas: ${data.users[userId].length}/${CONFIG.MAX_NOTES_PER_USER}`
    };
````

Montagem dos retornos:

Linha 78:
````javascript
data = loadNotes()
````

Linha 90:
````javascript
note = {
        id: generateNoteId(),
        title: title ? title.slice(0, CONFIG.MAX_TITLE_LENGTH) : null,
        content: content.trim(),
        createdAt: new Date().toISOString(),
        updatedAt: null,
        pinned: false
    }
````

### Retorno de getNote — [start/dados/src/funcs/utils/notes.js:166](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/notes.js:166>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 171:
````javascript
return {
            success: false,
            message: `❌ Nota não encontrada!\n\n💡 Use ${prefix}notas para ver suas notas.`
        };
````

Linha 180:
````javascript
return {
        success: true,
        note,
        message: `📝 *NOTA*\n\n` +
                 `🆔 ID: \`${note.id}\`\n` +
                 `${note.title ? `📌 *${note.title}*\n\n` : ''}` +
                 `${note.content}\n\n` +
                 `━━━━━━━━━━━━━━━━━━\n` +
                 `📅 Criada: ${date}${updated}\n` +
                 `${note.pinned ? '📌 Fixada' : ''}`
    };
````

Montagem dos retornos:

Linha 167:
````javascript
notes = getUserNotes(userId)
````

Linha 168:
````javascript
note = notes.find(n => n.id === noteId || notes.indexOf(n) + 1 === parseInt(noteId))
````

Linha 177:
````javascript
date = new Date(note.createdAt).toLocaleString('pt-BR')
````

Linha 178:
````javascript
updated = note.updatedAt ? `\n📝 Editada: ${new Date(note.updatedAt).toLocaleString('pt-BR')}` : ''
````

### Retorno de deleteNote — [start/dados/src/funcs/utils/notes.js:233](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/notes.js:233>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 239:
````javascript
return {
            success: false,
            message: '❌ Nota não encontrada!'
        };
````

Linha 248:
````javascript
return {
        success: true,
        message: `🗑️ *NOTA APAGADA*\n\n` +
                 `📄 ${deleted.content.slice(0, 50)}${deleted.content.length > 50 ? '...' : ''}\n\n` +
                 `📊 Notas restantes: ${notes.length}`
    };
````

Montagem dos retornos:

Linha 234:
````javascript
data = loadNotes()
````

Linha 235:
````javascript
notes = data.users[userId] || []
````

Linha 236:
````javascript
noteIndex = notes.findIndex(n => n.id === noteId || notes.indexOf(n) + 1 === parseInt(noteId))
````

Linha 245:
````javascript
deleted = notes.splice(noteIndex, 1)[0]
````

### Retorno de searchNotes — [start/dados/src/funcs/utils/notes.js:281](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/notes.js:281>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 283:
````javascript
return {
            success: false,
            message: '❌ Digite pelo menos 2 caracteres para pesquisar!'
        };
````

Linha 298:
````javascript
return {
            success: true,
            message: `🔍 *PESQUISA*\n\nNenhuma nota encontrada para "${query}".`
        };
````

Linha 318:
````javascript
return {
        success: true,
        message,
        results
    };
````

Montagem dos retornos:

Linha 289:
````javascript
notes = getUserNotes(userId)
````

Linha 290:
````javascript
queryLower = query.toLowerCase()
````

Linha 292:
````javascript
results = notes.filter(n => 
        n.content.toLowerCase().includes(queryLower) ||
        (n.title && n.title.toLowerCase().includes(queryLower))
    )
````

Linha 304:
````javascript
message = `🔍 *PESQUISA: "${query}"*\n`
````

Linha 305:
````javascript
message += `📊 ${results.length} resultado(s)\n`
````

Linha 306:
````javascript
message += `━━━━━━━━━━━━━━━━━━\n\n`
````

Linha 309:
````javascript
title = note.title || note.content.slice(0, 30)
````

Linha 310:
````javascript
message += `*${i + 1}.* ${title}${note.content.length > 30 && !note.title ? '...' : ''}\n`
````

Linha 311:
````javascript
message += `   🆔 \`${note.id}\`\n\n`
````

Linha 315:
````javascript
message += `_... e mais ${results.length - 10} resultados_`
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30689: se (!notes)
30693: se (!subCmdNote)
30708: se (!texto)
30715: se (isNaN(id))
30723: se (isNaN(id))
30730: se (isNaN(id))
30737: se (!termo)
````
Seletores internos (não confundir um estado interno com um comando digitável):

````javascript
[
  {
    "expression": "subCmdNote",
    "line": 30704,
    "cases": [
      "'add'",
      "'criar'",
      "'ver'",
      "'view'",
      "'del'",
      "'deletar'",
      "'delete'",
      "'fixar'",
      "'pin'",
      "'buscar'",
      "'search'",
      "default"
    ]
  }
]
````

**Local:** [index.js:30687](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30687>) até linha 30744.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'nota':
      case 'note':
        if (!notes) return reply("Sistema de notas temporariamente indisponível.");
        
        const subCmdNote = args[0]?.toLowerCase();
        
        if (!subCmdNote) {
          return reply(`📝 *Sistema de Notas*

${prefix}nota add <texto> - Adiciona uma nota
${prefix}notas - Lista suas notas
${prefix}nota ver <id> - Ver nota específica
${prefix}nota del <id> - Deleta uma nota
${prefix}nota fixar <id> - Fixa/desfixa nota
${prefix}nota buscar <termo> - Busca nas notas`);
        }
        
        switch (subCmdNote) {
          case 'add':
          case 'criar': {
            const texto = args.slice(1).join(' ');
            if (!texto) return reply("❌ Digite o texto da nota!");
            const resultNoteAdd = notes.addNote(sender, texto, null, prefix);
            return reply(resultNoteAdd.message);
          }
          case 'ver':
          case 'view': {
            const id = parseInt(args[1]);
            if (isNaN(id)) return reply("❌ Informe o ID da nota!");
            const resultNoteView = notes.getNote(sender, id, prefix);
            return reply(resultNoteView.message);
          }
          case 'del':
          case 'deletar':
          case 'delete': {
            const id = parseInt(args[1]);
            if (isNaN(id)) return reply("❌ Informe o ID da nota!");
            const resultNoteDel = notes.deleteNote(sender, id);
            return reply(resultNoteDel.message);
          }
          case 'fixar':
          case 'pin': {
            const id = parseInt(args[1]);
            if (isNaN(id)) return reply("❌ Informe o ID da nota!");
            const resultNotePin = notes.togglePin(sender, id);
            return reply(resultNotePin.message);
          }
          case 'buscar':
          case 'search': {
            const termo = args.slice(1).join(' ');
            if (!termo) return reply("❌ Digite o termo de busca!");
            const resultNoteSearch = notes.searchNotes(sender, termo);
            return reply(resultNoteSearch.message);
          }
          default:
            return reply(`❌ Subcomando desconhecido. Use ${prefix}nota para ver ajuda.`);
        }
        break;
````

### Funções vinculadas

- [addNote — start/dados/src/funcs/utils/notes.js:63](../funcoes/F01006.md)
- [getNote — start/dados/src/funcs/utils/notes.js:166](../funcoes/F01008.md)
- [deleteNote — start/dados/src/funcs/utils/notes.js:233](../funcoes/F01010.md)
- [searchNotes — start/dados/src/funcs/utils/notes.js:281](../funcoes/F01012.md)
- [loadNotes — start/dados/src/funcs/utils/notes.js:24](../funcoes/F01002.md)
- [generateNoteId — start/dados/src/funcs/utils/notes.js:58](../funcoes/F01005.md)
- [saveNotes — start/dados/src/funcs/utils/notes.js:36](../funcoes/F01003.md)
- [getUserNotes — start/dados/src/funcs/utils/notes.js:49](../funcoes/F01004.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args[0]?.toLowerCase`, `args.slice(1).join`, `args.slice`, `parseInt`, `isNaN`, `notes.togglePin`


# C0528 — !notas

---
**Comando(s):** `!notas` / `!notes`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:30748 — `reply`:

````javascript
reply("Sistema de notas temporariamente indisponível.")
````

Envio em index.js:30751 — `reply`:

````javascript
reply(resultNotes.message)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 30749:
````javascript
pageNotes = parseInt(args[0]) || 1
````

Linha 30750:
````javascript
resultNotes = notes.listNotes(sender, pageNotes, 10, prefix)
````



### Retorno de listNotes — [start/dados/src/funcs/utils/notes.js:114](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/notes.js:114>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 118:
````javascript
return {
            success: true,
            message: `📝 *MINHAS NOTAS*\n\n📭 Você não tem nenhuma nota!\n\n💡 Use ${prefix}nota <texto> para criar uma.`
        };
````

Linha 156:
````javascript
return {
        success: true,
        message,
        totalNotes: notes.length,
        totalPages,
        currentPage
    };
````

Montagem dos retornos:

Linha 115:
````javascript
notes = getUserNotes(userId)
````

Linha 125:
````javascript
sorted = [...notes].sort((a, b) => {
        if (a.pinned && !b.pinned) return -1;
        if (!a.pinned && b.pinned) return 1;
        return new Date(b.createdAt) - new Date(a.createdAt);
    })
````

Linha 131:
````javascript
totalPages = Math.ceil(sorted.length / perPage)
````

Linha 132:
````javascript
currentPage = Math.min(Math.max(1, page), totalPages)
````

Linha 133:
````javascript
start = (currentPage - 1) * perPage
````

Linha 136:
````javascript
message = `📝 *MINHAS NOTAS* (${notes.length}/${CONFIG.MAX_NOTES_PER_USER})\n`
````

Linha 137:
````javascript
message += `📄 Página ${currentPage}/${totalPages}\n`
````

Linha 138:
````javascript
message += `━━━━━━━━━━━━━━━━━━\n\n`
````

Linha 141:
````javascript
pin = note.pinned ? '📌 ' : ''
````

Linha 142:
````javascript
title = note.title || note.content.slice(0, 30)
````

Linha 143:
````javascript
date = new Date(note.createdAt).toLocaleDateString('pt-BR')
````

Linha 144:
````javascript
message += `${pin}*${start + i + 1}.* ${title}${note.content.length > 30 && !note.title ? '...' : ''}\n`
````

Linha 145:
````javascript
message += `   🆔 \`${note.id}\` | 📅 ${date}\n\n`
````

Linha 148:
````javascript
message += `━━━━━━━━━━━━━━━━━━\n`
````

Linha 149:
````javascript
message += `💡 ${prefix}nota ver <id> - Ver nota completa\n`
````

Linha 150:
````javascript
message += `💡 ${prefix}nota del <id> - Apagar nota`
````

Linha 153:
````javascript
message += `\n💡 ${prefix}notas <página> - Ver outras páginas`
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30748: se (!notes)
````

**Local:** [index.js:30746](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30746>) até linha 30752.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'notas':
      case 'notes':
        if (!notes) return reply("Sistema de notas temporariamente indisponível.");
        const pageNotes = parseInt(args[0]) || 1;
        const resultNotes = notes.listNotes(sender, pageNotes, 10, prefix);
        return reply(resultNotes.message);
        break;
````

### Funções vinculadas

- [listNotes — start/dados/src/funcs/utils/notes.js:114](../funcoes/F01007.md)
- [getUserNotes — start/dados/src/funcs/utils/notes.js:49](../funcoes/F01004.md)
- [loadNotes — start/dados/src/funcs/utils/notes.js:24](../funcoes/F01002.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`parseInt`


# C0529 — !calc

---
**Comando(s):** `!calc` / `!calcular` / `!calculadora`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:30760 — `reply`:

````javascript
reply("Sistema de calculadora temporariamente indisponível.")
````

Envio em index.js:30763 — `reply`:

````javascript
reply(`🧮 *Calculadora Científica*

${prefix}calc <expressão> - Calcula expressão
${prefix}calc converter <valor> <de> <para>

*Operadores:* + - * / ^ % !
*Funções:* sin, cos, tan, sqrt, log, abs, ceil, floor
*Constantes:* pi, e, phi

*Exemplos:*
${prefix}calc 2+2*3
${prefix}calc sqrt(144)
${prefix}calc sin(45)
${prefix}calc 5!
${prefix}calc converter 100 km mi`)
````

Envio em index.js:30785 — `reply`:

````javascript
reply(`❌ Uso: ${prefix}calc converter <valor> <de> <para>\nExemplo: ${prefix}calc converter 100 km mi`)
````

Envio em index.js:30788 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:30792 — `reply`:

````javascript
reply(resultCalc.message)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 30781:
````javascript
valor = parseFloat(args[1])
````

Linha 30782:
````javascript
de = args[2]?.toLowerCase()
````

Linha 30783:
````javascript
para = args[3]?.toLowerCase()
````

Linha 30787:
````javascript
result = calculator.convert(valor, de, para)
````

Linha 30791:
````javascript
resultCalc = calculator.calculate(q, prefix)
````



### Retorno de convert — [start/dados/src/funcs/utils/calculator.js:387](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/calculator.js:387>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 433:
````javascript
return {
            success: false,
            message: `❌ Conversão não suportada!\n\n📐 *Conversões disponíveis:*\n${available}`
        };
````

Linha 441:
````javascript
return {
        success: true,
        result: parseFloat(result.toFixed(6)),
        message: `📐 *CONVERSÃO*\n\n` +
                 `${value} ${from.toUpperCase()} = ${parseFloat(result.toFixed(6))} ${to.toUpperCase()}`
    };
````

Montagem dos retornos:

Linha 388:
````javascript
conversions = {
        // Temperatura
        'c-f': (v) => v * 9/5 + 32,
        'f-c': (v) => (v - 32) * 5/9,
        'c-k': (v) => v + 273.15,
        'k-c': (v) => v - 273.15,
        
        // Distância
        'km-mi': (v) => v * 0.621371,
        'mi-km': (v) => v * 1.60934,
        'm-ft': (v) => v * 3.28084,
        'ft-m': (v) => v * 0.3048,
        'cm-in': (v) => v * 0.393701,
        'in-cm': (v) => v * 2.54,
        
        // Peso
        'kg-lb': (v) => v * 2.20462,
        'lb-kg': (v) => v * 0.453592,
        'g-oz': (v) => v * 0.035274,
        'oz-g': (v) => v * 28.3495,
        
        // Área
        'm2-ft2': (v) => v * 10.7639,
        'ft2-m2': (v) => v * 0.092903,
        
        // Volume
        'l-gal': (v) => v * 0.264172,
        'gal-l': (v) => v * 3.78541,
        'ml-oz': (v) => v * 0.033814,
        'oz-ml': (v) => v * 29.5735,
        
        // Dados
        'kb-mb': (v) => v / 1024,
        'mb-gb': (v) => v / 1024,
        'gb-tb': (v) => v / 1024,
        'mb-kb': (v) => v * 1024,
        'gb-mb': (v) => v * 1024,
        'tb-gb': (v) => v * 1024
    }
````

Linha 428:
````javascript
key = `${from.toLowerCase()}-${to.toLowerCase()}`
````

Linha 429:
````javascript
converter = conversions[key]
````

Linha 432:
````javascript
available = Object.keys(conversions).map(k => k.replace('-', ' → ')).join('\n')
````

Linha 439:
````javascript
result = converter(parseFloat(value))
````

### Retorno de calculate — [start/dados/src/funcs/utils/calculator.js:313](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/calculator.js:313>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 315:
````javascript
return {
            success: false,
            message: `🧮 *CALCULADORA*\n\n❌ Digite uma expressão!\n\n` +
                     `💡 Uso: ${prefix}calcular <expressão>\n` +
                     `📌 Exemplo: ${prefix}calcular 2+2*5\n\n` +
                     `📐 *Funções disponíveis:*\n` +
                     `• sin, cos, tan, asin, acos, atan\n` +
                     `• log, ln, sqrt, cbrt, pow\n` +
                     `• abs, ceil, floor, round\n` +
                     `• fact (fatorial), rad, deg\n\n` +
                     `📊 *Constantes:*\n` +
                     `• pi (π), e, phi (φ)`
        };
````

Linha 339:
````javascript
return {
            success: false,
            message: `❌ Expressão muito longa! Máximo de ${CONFIG.MAX_EXPRESSION_LENGTH} caracteres.`
        };
````

Linha 353:
````javascript
return { success: false, message: '❌ Resultado indefinido (NaN)' };
````

Linha 355:
````javascript
return { success: true, result: result > 0 ? '∞' : '-∞', expression: expr };
````

Linha 359:
````javascript
return { success: false, message: '❌ Resultado muito grande!' };
````

Linha 370:
````javascript
return {
            success: true,
            result: formattedResult,
            expression: expr,
            message: `🧮 *CALCULADORA*\n\n` +
                     `📝 ${expr}\n\n` +
                     `📊 *Resultado:* ${formattedResult}`
        };
````

Linha 379:
````javascript
return {
            success: false,
            message: `🧮 *CALCULADORA*\n\n❌ Erro: ${err.message}\n\n💡 Verifique a expressão e tente novamente.`
        };
````

Montagem dos retornos:

Linha 331:
````javascript
expr = expression.trim()
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/,/g, '.')
        .replace(/\^/g, '^')
        .replace(/\*\*/g, '^')
````

Linha 346:
````javascript
tokens = tokenize(expr)
````

Linha 347:
````javascript
ast = parse(tokens)
````

Linha 348:
````javascript
result = evaluate(ast)
````

Linha 365:
````javascript
formattedResult = result.toString()
````

Linha 367:
````javascript
formattedResult = parseFloat(result.toFixed(CONFIG.MAX_RESULT_DECIMALS)).toString()
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30760: se (!calculator)
30762: se (!q)
30780: se (args[0]?.toLowerCase() === 'converter' || args[0]?.toLowerCase() === 'convert')
30784: se (isNaN(valor) || !de || !para)
````

**Local:** [index.js:30757](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30757>) até linha 30793.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'calc':
      case 'calcular':
      case 'calculadora':
        if (!calculator) return reply("Sistema de calculadora temporariamente indisponível.");
          
          if (!q) {
            return reply(`🧮 *Calculadora Científica*

${prefix}calc <expressão> - Calcula expressão
${prefix}calc converter <valor> <de> <para>

*Operadores:* + - * / ^ % !
*Funções:* sin, cos, tan, sqrt, log, abs, ceil, floor
*Constantes:* pi, e, phi

*Exemplos:*
${prefix}calc 2+2*3
${prefix}calc sqrt(144)
${prefix}calc sin(45)
${prefix}calc 5!
${prefix}calc converter 100 km mi`);
          }
          
          if (args[0]?.toLowerCase() === 'converter' || args[0]?.toLowerCase() === 'convert') {
            const valor = parseFloat(args[1]);
            const de = args[2]?.toLowerCase();
            const para = args[3]?.toLowerCase();
            if (isNaN(valor) || !de || !para) {
              return reply(`❌ Uso: ${prefix}calc converter <valor> <de> <para>\nExemplo: ${prefix}calc converter 100 km mi`);
            }
            const result = calculator.convert(valor, de, para);
            return reply(result.message);
          }
        
        const resultCalc = calculator.calculate(q, prefix);
        return reply(resultCalc.message);
        break;
````

### Funções vinculadas

- [convert — start/dados/src/funcs/utils/calculator.js:387](../funcoes/F00825.md)
- [calculate — start/dados/src/funcs/utils/calculator.js:313](../funcoes/F00824.md)
- [tokenize — start/dados/src/funcs/utils/calculator.js:76](../funcoes/F00814.md)
- [parse — start/dados/src/funcs/utils/calculator.js:162](../funcoes/F00815.md)
- [evaluate — start/dados/src/funcs/utils/calculator.js:277](../funcoes/F00823.md)
- [term — start/dados/src/funcs/utils/calculator.js:182](../funcoes/F00819.md)
- [peek — start/dados/src/funcs/utils/calculator.js:165](../funcoes/F00816.md)
- [consume — start/dados/src/funcs/utils/calculator.js:166](../funcoes/F00817.md)
- [power — start/dados/src/funcs/utils/calculator.js:195](../funcoes/F00820.md)
- [unary — start/dados/src/funcs/utils/calculator.js:208](../funcoes/F00821.md)
- [factor — start/dados/src/funcs/utils/calculator.js:218](../funcoes/F00822.md)
- [expression — start/dados/src/funcs/utils/calculator.js:169](../funcoes/F00818.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args[0]?.toLowerCase`, `parseFloat`, `args[2]?.toLowerCase`, `args[3]?.toLowerCase`, `isNaN`


# C0530 — !cortaraudio

---
**Comando(s):** `!cortaraudio` / `!cutaudio`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:30800 — `reply`:

````javascript
reply("Sistema de edição de áudio temporariamente indisponível.")
````

Envio em index.js:30805 — `reply`:

````javascript
reply("❌ Responda a um áudio para cortar!")
````

Envio em index.js:30809 — `reply`:

````javascript
reply(`❌ Informe início e fim!\n\nUso: ${prefix}cortaraudio <inicio> <fim>\nExemplo: ${prefix}cortaraudio 0:10 0:30`)
````

Envio em index.js:30820 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              audio: resultCut.buffer,
              mimetype: 'audio/mpeg',
              ptt: false
            }, { quoted: info })
````

Envio em index.js:30826 — `reply`:

````javascript
reply(resultCut.message)
````

Envio em index.js:30830 — `reply`:

````javascript
reply("❌ Erro ao processar o áudio!")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 30807:
````javascript
inicioCut = args[0]
````

Linha 30808:
````javascript
fimCut = args[1]
````

Linha 30814:
````javascript
chunksCut = []
````

Linha 30816:
````javascript
audioBufferCut = Buffer.concat(chunksCut)
````

Linha 30818:
````javascript
resultCut = await audioEdit.cutAudio(audioBufferCut, inicioCut, fimCut, prefix)
````



### Retorno de cutAudio — [start/dados/src/funcs/utils/audioEdit.js:98](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/audioEdit.js:98>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 103:
````javascript
return {
            success: false,
            message: `❌ Formato de tempo inválido!\n\n` +
                     `💡 Formatos aceitos:\n` +
                     `• Segundos: 30\n` +
                     `• MM:SS: 1:30\n` +
                     `• HH:MM:SS: 0:01:30\n\n` +
                     `📌 Uso: ${prefix}cortar <início> <fim>\n` +
                     `📌 Exemplo: ${prefix}cortar 0:10 0:30`
        };
````

Linha 116:
````javascript
return { success: false, message: '❌ Os tempos não podem ser negativos!' };
````

Linha 120:
````javascript
return { success: false, message: '❌ O tempo inicial deve ser menor que o final!' };
````

Linha 125:
````javascript
return { success: false, message: `❌ O corte não pode ter mais de ${CONFIG.MAX_DURATION} segundos!` };
````

Linha 129:
````javascript
return { success: false, message: `❌ O corte deve ter pelo menos ${CONFIG.MIN_DURATION} segundo!` };
````

Linha 143:
````javascript
return {
                success: false,
                message: `❌ O tempo final (${formatTime(end)}) excede a duração do áudio (${formatTime(originalDuration)})!`
            };
````

Linha 161:
````javascript
return {
            success: true,
            buffer: resultBuffer,
            message: `✂️ *ÁUDIO CORTADO*\n\n` +
                     `⏱️ De: ${formatTime(start)}\n` +
                     `⏱️ Até: ${formatTime(end)}\n` +
                     `📊 Duração: ${formatTime(duration)}`
        };
````

Linha 173:
````javascript
return {
            success: false,
            message: '❌ Erro ao cortar áudio. Verifique se o arquivo é válido!'
        };
````

Montagem dos retornos:

Linha 99:
````javascript
start = parseTime(startTime)
````

Linha 100:
````javascript
end = parseTime(endTime)
````

Linha 123:
````javascript
duration = end - start
````

Linha 132:
````javascript
inputPath = generateTempPath('input')
````

Linha 133:
````javascript
outputPath = generateTempPath('mp3')
````

Linha 140:
````javascript
originalDuration = await getAudioDuration(inputPath)
````

Linha 155:
````javascript
resultBuffer = fs.readFileSync(outputPath)
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
audio: resultCut.buffer (linha 30821)

ptt: false (linha 30823)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30800: se (!audioEdit)
30805: se (!hasAudioCut)
30809: se (!inicioCut || !fimCut)
30819: se (resultCut.success)
````

**Local:** [index.js:30798](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30798>) até linha 30832.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'cortaraudio':
      case 'cutaudio':
        if (!audioEdit) return reply("Sistema de edição de áudio temporariamente indisponível.");
        
        const quotedMsgCut = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
        const hasAudioCut = type === 'audioMessage' || quotedMsgCut?.audioMessage;
        
        if (!hasAudioCut) return reply("❌ Responda a um áudio para cortar!");
        
        const inicioCut = args[0];
        const fimCut = args[1];
        if (!inicioCut || !fimCut) return reply(`❌ Informe início e fim!\n\nUso: ${prefix}cortaraudio <inicio> <fim>\nExemplo: ${prefix}cortaraudio 0:10 0:30`);
        
        try {
          const mediaMsgCut = quotedMsgCut?.audioMessage || info.message?.audioMessage;
          const bufferCut = await downloadContentFromMessage(mediaMsgCut, 'audio');
          const chunksCut = [];
          for await (const chunk of bufferCut) chunksCut.push(chunk);
          const audioBufferCut = Buffer.concat(chunksCut);
          
          const resultCut = await audioEdit.cutAudio(audioBufferCut, inicioCut, fimCut, prefix);
          if (resultCut.success) {
            await nazu.sendMessage(from, {
              audio: resultCut.buffer,
              mimetype: 'audio/mpeg',
              ptt: false
            }, { quoted: info });
          } else {
            return reply(resultCut.message);
          }
        } catch (e) {
          console.error('Erro ao cortar áudio:', e);
          return reply("❌ Erro ao processar o áudio!");
        }
        break;
````

### Funções vinculadas

- [cutAudio — start/dados/src/funcs/utils/audioEdit.js:98](../funcoes/F00805.md)
- [parseTime — start/dados/src/funcs/utils/audioEdit.js:58](../funcoes/F00803.md)
- [generateTempPath — start/dados/src/funcs/utils/audioEdit.js:32](../funcoes/F00800.md)
- [getAudioDuration — start/dados/src/funcs/utils/audioEdit.js:77](../funcoes/F00804.md)
- [cleanupTemp — start/dados/src/funcs/utils/audioEdit.js:39](../funcoes/F00801.md)
- [formatTime — start/dados/src/funcs/utils/audioEdit.js:50](../funcoes/F00802.md)
- [ensureTempDir — start/dados/src/funcs/utils/audioEdit.js:25](../funcoes/F00799.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`downloadContentFromMessage`, `chunksCut.push`, `Buffer.concat`, `console.error`


# C0531 — !velocidade

---
**Comando(s):** `!velocidade` / `!speed`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:30836 — `reply`:

````javascript
reply("Sistema de edição de áudio temporariamente indisponível.")
````

Envio em index.js:30841 — `reply`:

````javascript
reply("❌ Responda a um áudio para alterar velocidade!")
````

Envio em index.js:30844 — `reply`:

````javascript
reply(`❌ Velocidade inválida!\n\nUso: ${prefix}velocidade <0.5-3.0>\nExemplo: ${prefix}velocidade 1.5`)
````

Envio em index.js:30855 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              audio: resultSpeed.buffer,
              mimetype: 'audio/mpeg',
              ptt: false
            }, { quoted: info })
````

Envio em index.js:30861 — `reply`:

````javascript
reply(resultSpeed.message)
````

Envio em index.js:30865 — `reply`:

````javascript
reply("❌ Erro ao processar o áudio!")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 30843:
````javascript
vel = parseFloat(args[0])
````

Linha 30849:
````javascript
chunksSpeed = []
````

Linha 30851:
````javascript
audioBufferSpeed = Buffer.concat(chunksSpeed)
````

Linha 30853:
````javascript
resultSpeed = await audioEdit.changeSpeed(audioBufferSpeed, vel)
````



### Retorno de changeSpeed — [start/dados/src/funcs/utils/audioEdit.js:188](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/audioEdit.js:188>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 192:
````javascript
return {
            success: false,
            message: `❌ Velocidade inválida!\n\n` +
                     `💡 Use um valor entre ${CONFIG.MIN_SPEED} e ${CONFIG.MAX_SPEED}\n\n` +
                     `📌 Exemplos:\n` +
                     `• 0.5 = 50% (mais lento)\n` +
                     `• 1.0 = 100% (normal)\n` +
                     `• 1.5 = 150% (mais rápido)\n` +
                     `• 2.0 = 200% (2x mais rápido)`
        };
````

Linha 205:
````javascript
return {
            success: false,
            message: `❌ Velocidade deve estar entre ${CONFIG.MIN_SPEED} e ${CONFIG.MAX_SPEED}!`
        };
````

Linha 222:
````javascript
return {
                success: false,
                message: `❌ O áudio resultante seria muito longo! Máximo: ${CONFIG.MAX_DURATION} segundos.`
            };
````

Linha 261:
````javascript
return {
            success: true,
            buffer: resultBuffer,
            message: `${emoji} *VELOCIDADE ALTERADA*\n\n` +
                     `📊 Velocidade: ${(speedValue * 100).toFixed(0)}%\n` +
                     `${newDuration ? `⏱️ Nova duração: ${formatTime(newDuration)}` : ''}`
        };
````

Linha 272:
````javascript
return {
            success: false,
            message: '❌ Erro ao alterar velocidade. Verifique se o arquivo é válido!'
        };
````

Montagem dos retornos:

Linha 189:
````javascript
speedValue = parseFloat(speed)
````

Linha 211:
````javascript
inputPath = generateTempPath('input')
````

Linha 212:
````javascript
outputPath = generateTempPath('mp3')
````

Linha 219:
````javascript
originalDuration = await getAudioDuration(inputPath)
````

Linha 250:
````javascript
resultBuffer = fs.readFileSync(outputPath)
````

Linha 253:
````javascript
newDuration = originalDuration ? originalDuration / speedValue : null
````

Linha 259:
````javascript
emoji = speedValue > 1 ? '⏩' : speedValue < 1 ? '⏪' : '▶️'
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
audio: resultSpeed.buffer (linha 30856)

ptt: false (linha 30858)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30836: se (!audioEdit)
30841: se (!hasAudioSpeed)
30844: se (isNaN(vel) || vel < 0.5 || vel > 3)
30854: se (resultSpeed.success)
````

**Local:** [index.js:30834](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30834>) até linha 30867.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'velocidade':
      case 'speed':
        if (!audioEdit) return reply("Sistema de edição de áudio temporariamente indisponível.");
        
        const quotedMsgSpeed = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
        const hasAudioSpeed = type === 'audioMessage' || quotedMsgSpeed?.audioMessage;
        
        if (!hasAudioSpeed) return reply("❌ Responda a um áudio para alterar velocidade!");
        
        const vel = parseFloat(args[0]);
        if (isNaN(vel) || vel < 0.5 || vel > 3) return reply(`❌ Velocidade inválida!\n\nUso: ${prefix}velocidade <0.5-3.0>\nExemplo: ${prefix}velocidade 1.5`);
        
        try {
          const mediaMsgSpeed = quotedMsgSpeed?.audioMessage || info.message?.audioMessage;
          const bufferSpeed = await downloadContentFromMessage(mediaMsgSpeed, 'audio');
          const chunksSpeed = [];
          for await (const chunk of bufferSpeed) chunksSpeed.push(chunk);
          const audioBufferSpeed = Buffer.concat(chunksSpeed);
          
          const resultSpeed = await audioEdit.changeSpeed(audioBufferSpeed, vel);
          if (resultSpeed.success) {
            await nazu.sendMessage(from, {
              audio: resultSpeed.buffer,
              mimetype: 'audio/mpeg',
              ptt: false
            }, { quoted: info });
          } else {
            return reply(resultSpeed.message);
          }
        } catch (e) {
          console.error('Erro ao alterar velocidade:', e);
          return reply("❌ Erro ao processar o áudio!");
        }
        break;
````

### Funções vinculadas

- [changeSpeed — start/dados/src/funcs/utils/audioEdit.js:188](../funcoes/F00806.md)
- [generateTempPath — start/dados/src/funcs/utils/audioEdit.js:32](../funcoes/F00800.md)
- [getAudioDuration — start/dados/src/funcs/utils/audioEdit.js:77](../funcoes/F00804.md)
- [cleanupTemp — start/dados/src/funcs/utils/audioEdit.js:39](../funcoes/F00801.md)
- [formatTime — start/dados/src/funcs/utils/audioEdit.js:50](../funcoes/F00802.md)
- [ensureTempDir — start/dados/src/funcs/utils/audioEdit.js:25](../funcoes/F00799.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`parseFloat`, `isNaN`, `downloadContentFromMessage`, `chunksSpeed.push`, `Buffer.concat`, `console.error`


# C0532 — !reversobn

---
**Comando(s):** `!reversobn` / `!reversebn`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:30871 — `reply`:

````javascript
reply("Sistema de edição de áudio temporariamente indisponível.")
````

Envio em index.js:30876 — `reply`:

````javascript
reply("❌ Responda a um áudio para reverter!")
````

Envio em index.js:30887 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              audio: resultReverse.buffer,
              mimetype: 'audio/mpeg',
              ptt: false
            }, { quoted: info })
````

Envio em index.js:30893 — `reply`:

````javascript
reply(resultReverse.message)
````

Envio em index.js:30897 — `reply`:

````javascript
reply("❌ Erro ao processar o áudio!")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 30881:
````javascript
chunksReverse = []
````

Linha 30883:
````javascript
audioBufferReverse = Buffer.concat(chunksReverse)
````

Linha 30885:
````javascript
resultReverse = await audioEdit.reverseAudio(audioBufferReverse)
````



### Retorno de reverseAudio — [start/dados/src/funcs/utils/audioEdit.js:286](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/audioEdit.js:286>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 296:
````javascript
return {
                success: false,
                message: `❌ Áudio muito longo! Máximo: ${CONFIG.MAX_DURATION} segundos.`
            };
````

Linha 311:
````javascript
return {
            success: true,
            buffer: resultBuffer,
            message: `🔄 *ÁUDIO REVERTIDO*\n\n` +
                     `O áudio agora toca ao contrário!`
        };
````

Linha 321:
````javascript
return {
            success: false,
            message: '❌ Erro ao reverter áudio!'
        };
````

Montagem dos retornos:

Linha 288:
````javascript
outputPath = generateTempPath('mp3')
````

Linha 306:
````javascript
resultBuffer = fs.readFileSync(outputPath)
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
audio: resultReverse.buffer (linha 30888)

ptt: false (linha 30890)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30871: se (!audioEdit)
30876: se (!hasAudioReverse)
30886: se (resultReverse.success)
````

**Local:** [index.js:30869](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30869>) até linha 30899.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'reversobn':
      case 'reversebn':
        if (!audioEdit) return reply("Sistema de edição de áudio temporariamente indisponível.");
        
        const quotedMsgReverse = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
        const hasAudioReverse = type === 'audioMessage' || quotedMsgReverse?.audioMessage;
        
        if (!hasAudioReverse) return reply("❌ Responda a um áudio para reverter!");
        
        try {
          const mediaMsgReverse = quotedMsgReverse?.audioMessage || info.message?.audioMessage;
          const bufferReverse = await downloadContentFromMessage(mediaMsgReverse, 'audio');
          const chunksReverse = [];
          for await (const chunk of bufferReverse) chunksReverse.push(chunk);
          const audioBufferReverse = Buffer.concat(chunksReverse);
          
          const resultReverse = await audioEdit.reverseAudio(audioBufferReverse);
          if (resultReverse.success) {
            await nazu.sendMessage(from, {
              audio: resultReverse.buffer,
              mimetype: 'audio/mpeg',
              ptt: false
            }, { quoted: info });
          } else {
            return reply(resultReverse.message);
          }
        } catch (e) {
          console.error('Erro ao reverter áudio:', e);
          return reply("❌ Erro ao processar o áudio!");
        }
        break;
````

### Funções vinculadas

- [reverseAudio — start/dados/src/funcs/utils/audioEdit.js:286](../funcoes/F00807.md)
- [generateTempPath — start/dados/src/funcs/utils/audioEdit.js:32](../funcoes/F00800.md)
- [getAudioDuration — start/dados/src/funcs/utils/audioEdit.js:77](../funcoes/F00804.md)
- [cleanupTemp — start/dados/src/funcs/utils/audioEdit.js:39](../funcoes/F00801.md)
- [ensureTempDir — start/dados/src/funcs/utils/audioEdit.js:25](../funcoes/F00799.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`downloadContentFromMessage`, `chunksReverse.push`, `Buffer.concat`, `console.error`


# C0533 — !bassbn

---
**Comando(s):** `!bassbn` / `!bassboostbn`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:30903 — `reply`:

````javascript
reply("Sistema de edição de áudio temporariamente indisponível.")
````

Envio em index.js:30908 — `reply`:

````javascript
reply("❌ Responda a um áudio para adicionar bass!")
````

Envio em index.js:30911 — `reply`:

````javascript
reply(`❌ Nível de bass inválido!\n\nUso: ${prefix}bass <1-20>\nExemplo: ${prefix}bass 15`)
````

Envio em index.js:30922 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              audio: resultBass.buffer,
              mimetype: 'audio/mpeg',
              ptt: false
            }, { quoted: info })
````

Envio em index.js:30928 — `reply`:

````javascript
reply(resultBass.message)
````

Envio em index.js:30932 — `reply`:

````javascript
reply("❌ Erro ao processar o áudio!")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 30910:
````javascript
levelBass = parseInt(args[0]) || 10
````

Linha 30916:
````javascript
chunksBass = []
````

Linha 30918:
````javascript
audioBufferBass = Buffer.concat(chunksBass)
````

Linha 30920:
````javascript
resultBass = await audioEdit.bassBoost(audioBufferBass, levelBass)
````



### Retorno de bassBoost — [start/dados/src/funcs/utils/audioEdit.js:336](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/audioEdit.js:336>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 354:
````javascript
return {
            success: true,
            buffer: resultBuffer,
            message: `🔊 *BASS BOOST*\n\n` +
                     `📊 Ganho: +${gainValue} dB`
        };
````

Linha 364:
````javascript
return {
            success: false,
            message: '❌ Erro ao aplicar bass boost!'
        };
````

Montagem dos retornos:

Linha 337:
````javascript
gainValue = Math.min(20, Math.max(1, parseInt(gain) || 10))
````

Linha 340:
````javascript
outputPath = generateTempPath('mp3')
````

Linha 349:
````javascript
resultBuffer = fs.readFileSync(outputPath)
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
audio: resultBass.buffer (linha 30923)

ptt: false (linha 30925)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30903: se (!audioEdit)
30908: se (!hasAudioBass)
30911: se (levelBass < 1 || levelBass > 20)
30921: se (resultBass.success)
````

**Local:** [index.js:30901](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30901>) até linha 30934.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'bassbn':
      case 'bassboostbn':
        if (!audioEdit) return reply("Sistema de edição de áudio temporariamente indisponível.");
        
        const quotedMsgBass = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
        const hasAudioBass = type === 'audioMessage' || quotedMsgBass?.audioMessage;
        
        if (!hasAudioBass) return reply("❌ Responda a um áudio para adicionar bass!");
        
        const levelBass = parseInt(args[0]) || 10;
        if (levelBass < 1 || levelBass > 20) return reply(`❌ Nível de bass inválido!\n\nUso: ${prefix}bass <1-20>\nExemplo: ${prefix}bass 15`);
        
        try {
          const mediaMsgBass = quotedMsgBass?.audioMessage || info.message?.audioMessage;
          const bufferBass = await downloadContentFromMessage(mediaMsgBass, 'audio');
          const chunksBass = [];
          for await (const chunk of bufferBass) chunksBass.push(chunk);
          const audioBufferBass = Buffer.concat(chunksBass);
          
          const resultBass = await audioEdit.bassBoost(audioBufferBass, levelBass);
          if (resultBass.success) {
            await nazu.sendMessage(from, {
              audio: resultBass.buffer,
              mimetype: 'audio/mpeg',
              ptt: false
            }, { quoted: info });
          } else {
            return reply(resultBass.message);
          }
        } catch (e) {
          console.error('Erro ao adicionar bass:', e);
          return reply("❌ Erro ao processar o áudio!");
        }
        break;
````

### Funções vinculadas

- [bassBoost — start/dados/src/funcs/utils/audioEdit.js:336](../funcoes/F00808.md)
- [generateTempPath — start/dados/src/funcs/utils/audioEdit.js:32](../funcoes/F00800.md)
- [cleanupTemp — start/dados/src/funcs/utils/audioEdit.js:39](../funcoes/F00801.md)
- [ensureTempDir — start/dados/src/funcs/utils/audioEdit.js:25](../funcoes/F00799.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`parseInt`, `downloadContentFromMessage`, `chunksBass.push`, `Buffer.concat`, `console.error`


# C0534 — !normalizar

---
**Comando(s):** `!normalizar` / `!normalize`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:30938 — `reply`:

````javascript
reply("Sistema de edição de áudio temporariamente indisponível.")
````

Envio em index.js:30943 — `reply`:

````javascript
reply("❌ Responda a um áudio para normalizar!")
````

Envio em index.js:30954 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              audio: resultNorm.buffer,
              mimetype: 'audio/mpeg',
              ptt: false
            }, { quoted: info })
````

Envio em index.js:30960 — `reply`:

````javascript
reply(resultNorm.message)
````

Envio em index.js:30964 — `reply`:

````javascript
reply("❌ Erro ao processar o áudio!")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 30948:
````javascript
chunksNorm = []
````

Linha 30950:
````javascript
audioBufferNorm = Buffer.concat(chunksNorm)
````

Linha 30952:
````javascript
resultNorm = await audioEdit.normalizeAudio(audioBufferNorm)
````



### Retorno de normalizeAudio — [start/dados/src/funcs/utils/audioEdit.js:378](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/audioEdit.js:378>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 394:
````javascript
return {
            success: true,
            buffer: resultBuffer,
            message: `🔊 *VOLUME NORMALIZADO*\n\n` +
                     `O volume foi ajustado para um nível padrão.`
        };
````

Linha 404:
````javascript
return {
            success: false,
            message: '❌ Erro ao normalizar volume!'
        };
````

Montagem dos retornos:

Linha 380:
````javascript
outputPath = generateTempPath('mp3')
````

Linha 389:
````javascript
resultBuffer = fs.readFileSync(outputPath)
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
audio: resultNorm.buffer (linha 30955)

ptt: false (linha 30957)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30938: se (!audioEdit)
30943: se (!hasAudioNorm)
30953: se (resultNorm.success)
````

**Local:** [index.js:30936](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30936>) até linha 30966.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'normalizar':
      case 'normalize':
        if (!audioEdit) return reply("Sistema de edição de áudio temporariamente indisponível.");
        
        const quotedMsgNorm = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
        const hasAudioNorm = type === 'audioMessage' || quotedMsgNorm?.audioMessage;
        
        if (!hasAudioNorm) return reply("❌ Responda a um áudio para normalizar!");
        
        try {
          const mediaMsgNorm = quotedMsgNorm?.audioMessage || info.message?.audioMessage;
          const bufferNorm = await downloadContentFromMessage(mediaMsgNorm, 'audio');
          const chunksNorm = [];
          for await (const chunk of bufferNorm) chunksNorm.push(chunk);
          const audioBufferNorm = Buffer.concat(chunksNorm);
          
          const resultNorm = await audioEdit.normalizeAudio(audioBufferNorm);
          if (resultNorm.success) {
            await nazu.sendMessage(from, {
              audio: resultNorm.buffer,
              mimetype: 'audio/mpeg',
              ptt: false
            }, { quoted: info });
          } else {
            return reply(resultNorm.message);
          }
        } catch (e) {
          console.error('Erro ao normalizar áudio:', e);
          return reply("❌ Erro ao processar o áudio!");
        }
        break;
````

### Funções vinculadas

- [normalizeAudio — start/dados/src/funcs/utils/audioEdit.js:378](../funcoes/F00809.md)
- [generateTempPath — start/dados/src/funcs/utils/audioEdit.js:32](../funcoes/F00800.md)
- [cleanupTemp — start/dados/src/funcs/utils/audioEdit.js:39](../funcoes/F00801.md)
- [ensureTempDir — start/dados/src/funcs/utils/audioEdit.js:25](../funcoes/F00799.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`downloadContentFromMessage`, `chunksNorm.push`, `Buffer.concat`, `console.error`


# C0535 — !cortarvideo

---
**Comando(s):** `!cortarvideo` / `!cortarvid` / `!cutvideo`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:30978 — `reply`:

````javascript
reply("❌ Responda a um vídeo para cortar!")
````

Envio em index.js:30983 — `reply`:

````javascript
reply(`❌ Informe início e fim!\n\nUso: ${prefix}cortarvideo <inicio> <fim>\nExemplo: ${prefix}cortarvideo 0:10 0:30`)
````

Envio em index.js:30986 — `reply`:

````javascript
reply('🎬 Cortando vídeo... Por favor, aguarde alguns segundos.')
````

Envio em index.js:31001 — `reply`:

````javascript
reply('❌ Erro ao cortar vídeo! Verifique o formato de tempo (HH:MM:SS ou MM:SS).')
````

Envio em index.js:31005 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              video: bufferVideoCut,
              mimetype: 'video/mp4'
            }, { quoted: info })
````

Envio em index.js:31013 — `reply`:

````javascript
reply("❌ Erro ao processar o vídeo!")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 30993:
````javascript
ranVideoCut = __dirname + `/../database/tmp/${Math.random()}_cut.mp4`
````

Linha 31004:
````javascript
bufferVideoCut = fs.readFileSync(ranVideoCut)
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

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(ranVideoCut)

video: bufferVideoCut (linha 31006)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
30978: se (!hasVideoCut)
30982: se (!inicioVid || !fimVid)
30999: se (err)
````

**Local:** [index.js:30971](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:30971>) até linha 31015.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'cortarvideo':
      case 'cortarvid':
      case 'cutvideo':
        try {
          const quotedMsgVideoCut = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
          const hasVideoCut = type === 'videoMessage' || quotedMsgVideoCut?.videoMessage;
          
          if (!hasVideoCut) return reply("❌ Responda a um vídeo para cortar!");
          
          const inicioVid = args[0];
          const fimVid = args[1];
          if (!inicioVid || !fimVid) {
            return reply(`❌ Informe início e fim!\n\nUso: ${prefix}cortarvideo <inicio> <fim>\nExemplo: ${prefix}cortarvideo 0:10 0:30`);
          }
          
          await reply('🎬 Cortando vídeo... Por favor, aguarde alguns segundos.');
          
          const encmediaVideoCut = quotedMsgVideoCut?.videoMessage || info.message.videoMessage;
          const raneVideoCut = __dirname + `/../database/tmp/${Math.random()}.mp4`;
          const buffimgVideoCut = await getFileBuffer(encmediaVideoCut, 'video');
          fs.writeFileSync(raneVideoCut, buffimgVideoCut);
          
          const ranVideoCut = __dirname + `/../database/tmp/${Math.random()}_cut.mp4`;
          // Recodifica o vídeo para garantir que a imagem seja preservada
          const ffmpegCmdCut = `ffmpeg -ss ${inicioVid} -i ${raneVideoCut} -to ${fimVid} -c:v libx264 -preset fast -crf 23 -c:a aac -b:a 128k ${ranVideoCut}`;
          
          exec(ffmpegCmdCut, async (err) => {
            await fs.unlinkSync(raneVideoCut);
            if (err) {
              console.error('FFMPEG Error (Cortar Vídeo):', err);
              return reply('❌ Erro ao cortar vídeo! Verifique o formato de tempo (HH:MM:SS ou MM:SS).');
            }
            
            const bufferVideoCut = fs.readFileSync(ranVideoCut);
            await nazu.sendMessage(from, {
              video: bufferVideoCut,
              mimetype: 'video/mp4'
            }, { quoted: info });
            await fs.unlinkSync(ranVideoCut);
          });
        } catch (e) {
          console.error('Erro ao cortar vídeo:', e);
          return reply("❌ Erro ao processar o vídeo!");
        }
        break;
````

### Funções vinculadas

- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Math.random`, `fs.writeFileSync`, `exec`, `fs.unlinkSync`, `console.error`, `fs.readFileSync`


# C0536 — !horoscopo

---
**Comando(s):** `!horoscopo` / `!signo`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:31022 — `reply`:

````javascript
reply("Sistema de horóscopo temporariamente indisponível.")
````

Envio em index.js:31023 — `reply`:

````javascript
reply("❌ Sistema de IA não disponível no momento.")
````

Envio em index.js:31027 — `reply`:

````javascript
reply(`🔮 *Horóscopo - Signos*

${prefix}horoscopo <signo>

*Signos disponíveis:*
♈ Áries | ♉ Touro | ♊ Gêmeos
♋ Câncer | ♌ Leão | ♍ Virgem
♎ Libra | ♏ Escorpião | ♐ Sagitário
♑ Capricórnio | ♒ Aquário | ♓ Peixes`)
````

Envio em index.js:31038 — `reply`:

````javascript
reply("🔮 Consultando as estrelas...")
````

Envio em index.js:31047 — `reply`:

````javascript
reply(resultHoroscope.message)
````

Envio em index.js:31049 — `reply`:

````javascript
reply('❌ Erro ao gerar horóscopo. Tente novamente!')
````



### Retorno de makeCognimaRequest — [start/dados/src/funcs/private/ia.js:186](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/ia.js:186>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 218:
````javascript
return textReply;
````

Montagem dos retornos:

Linha 187:
````javascript
messages = buildCleanMessages(systemPrompt, historicoMsg, texto)
````

Linha 188:
````javascript
formattedPrompt = formatMessagesToInputPrompt(messages)
````

Linha 193:
````javascript
response = await axios.post(
      OPENCODE_API_URL,
      {
        model: OPENCODE_MODEL,
        stream: false,
        reasoning: {
          effort: 'medium'
        },
        input: formattedPrompt
      },
      {
        headers: {
          'Authorization': `Bearer ${OPENCODE_API_KEY}`,
          'Content-Type': 'application/json',
          'User-Agent': 'GameverseBot/1.0'
        },
        timeout: API_TIMEOUT
      }
    )
````

Linha 213:
````javascript
msgObj = response.data?.output?.find(o => o.type === 'message')
````

Linha 214:
````javascript
textReply = msgObj?.content?.[0]?.text
````

Linha 230:
````javascript
key = getNextGroqKey()
````

Linha 233:
````javascript
response = await axios.post(
        GROQ_API_URL,
        {
          messages: messages,
          model: GROQ_MODEL,
          temperature: 0.7,
          max_tokens: 1024
        },
        {
          headers: {
            'Authorization': `Bearer ${key}`,
            'Content-Type': 'application/json'
          },
          timeout: API_TIMEOUT
        }
      )
````

### Retorno de generateHoroscope — [start/dados/src/funcs/private/iaExpanded.js:83](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/iaExpanded.js:83>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 88:
````javascript
return {
            success: false,
            message: `❌ Signo inválido!\n\n🔮 *SIGNOS DISPONÍVEIS:*\n${listaSignos}\n\n💡 Uso: ${prefix}horoscopo <signo>`
        };
````

Linha 97:
````javascript
return {
            success: false,
            message: '❌ Função de IA não disponível!'
        };
````

Linha 112:
````javascript
return {
            success: true,
            message: header + response
        };
````

Linha 118:
````javascript
return {
            success: false,
            message: '❌ Erro ao gerar horóscopo. Tente novamente!'
        };
````

Montagem dos retornos:

Linha 84:
````javascript
signoKey = SIGNO_ALIASES[signoInput.toLowerCase()]
````

Linha 87:
````javascript
listaSignos = Object.values(SIGNOS).map(s => `${s.emoji} ${s.nome}`).join('\n')
````

Linha 94:
````javascript
signo = SIGNOS[signoKey]
````

Linha 104:
````javascript
prompt = getHoroscopePrompt(signoKey)
````

Linha 105:
````javascript
response = await aiFunction(prompt)
````

Linha 107:
````javascript
today = new Date().toLocaleDateString('pt-BR')
````

Linha 108:
````javascript
header = `${signo.emoji} *HORÓSCOPO DE ${signo.nome.toUpperCase()}*\n` +
                       `📅 ${today} | ${signo.elemento}\n` +
                       `━━━━━━━━━━━━━━━━━━\n\n`
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
31022: se (!iaExpanded)
31023: se (!ia || !KeyCog)
31026: se (!signoHoroscopo)
````

**Local:** [index.js:31020](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:31020>) até linha 31051.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'horoscopo':
      case 'signo':
        if (!iaExpanded) return reply("Sistema de horóscopo temporariamente indisponível.");
        if (!ia || !KeyCog) return reply("❌ Sistema de IA não disponível no momento.");
        
        const signoHoroscopo = args[0]?.toLowerCase();
        if (!signoHoroscopo) {
          return reply(`🔮 *Horóscopo - Signos*

${prefix}horoscopo <signo>

*Signos disponíveis:*
♈ Áries | ♉ Touro | ♊ Gêmeos
♋ Câncer | ♌ Leão | ♍ Virgem
♎ Libra | ♏ Escorpião | ♐ Sagitário
♑ Capricórnio | ♒ Aquário | ♓ Peixes`);
        }
        
        reply("🔮 Consultando as estrelas...");
        
        // Função wrapper para a IA
        const aiFunctionHoroscope = (prompt) => {
          return ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null)
            .then(response => response?.data?.choices?.[0]?.message?.content || '');
        };
        
        iaExpanded.generateHoroscope(signoHoroscopo, aiFunctionHoroscope, prefix).then(resultHoroscope => {
          reply(resultHoroscope.message);
        }).catch(err => {
          reply('❌ Erro ao gerar horóscopo. Tente novamente!');
        });
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [generateHoroscope — start/dados/src/funcs/private/iaExpanded.js:83](../funcoes/F00737.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [getHoroscopePrompt — start/dados/src/funcs/private/iaExpanded.js:46](../funcoes/F00736.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args[0]?.toLowerCase`, `ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null)
            .then`, `iaExpanded.generateHoroscope(signoHoroscopo, aiFunctionHoroscope, prefix).then(resultHoroscope => {
          reply(resultHoroscope.message);
        }).catch`, `iaExpanded.generateHoroscope(signoHoroscopo, aiFunctionHoroscope, prefix).then`


# C0537 — !signos

---
**Comando(s):** `!signos`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:31054 — `reply`:

````javascript
reply(`🔮 *Signos do Zodíaco*

♈ *Áries* (21/03 - 19/04)
♉ *Touro* (20/04 - 20/05)
♊ *Gêmeos* (21/05 - 20/06)
♋ *Câncer* (21/06 - 22/07)
♌ *Leão* (23/07 - 22/08)
♍ *Virgem* (23/08 - 22/09)
♎ *Libra* (23/09 - 22/10)
♏ *Escorpião* (23/10 - 21/11)
♐ *Sagitário* (22/11 - 21/12)
♑ *Capricórnio* (22/12 - 19/01)
♒ *Aquário* (20/01 - 18/02)
♓ *Peixes* (19/02 - 20/03)

Use ${prefix}horoscopo <signo> para ver a previsão!`)
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:31053](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:31053>) até linha 31070.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'signos':
        return reply(`🔮 *Signos do Zodíaco*

♈ *Áries* (21/03 - 19/04)
♉ *Touro* (20/04 - 20/05)
♊ *Gêmeos* (21/05 - 20/06)
♋ *Câncer* (21/06 - 22/07)
♌ *Leão* (23/07 - 22/08)
♍ *Virgem* (23/08 - 22/09)
♎ *Libra* (23/09 - 22/10)
♏ *Escorpião* (23/10 - 21/11)
♐ *Sagitário* (22/11 - 21/12)
♑ *Capricórnio* (22/12 - 19/01)
♒ *Aquário* (20/01 - 18/02)
♓ *Peixes* (19/02 - 20/03)

Use ${prefix}horoscopo <signo> para ver a previsão!`);
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.


# C0538 — !debater

---
**Comando(s):** `!debater` / `!debate`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:31077 — `reply`:

````javascript
reply("Sistema de debate temporariamente indisponível.")
````

Envio em index.js:31078 — `reply`:

````javascript
reply("❌ Sistema de IA não disponível no momento.")
````

Envio em index.js:31079 — `reply`:

````javascript
reply(`💬 *Debater*\n\nUso: ${prefix}debater <tema>\n\nExemplo: ${prefix}debater redes sociais fazem bem ou mal`)
````

Envio em index.js:31081 — `reply`:

````javascript
reply("💬 Analisando argumentos...")
````

Envio em index.js:31090 — `reply`:

````javascript
reply(resultDebate.message)
````

Envio em index.js:31092 — `reply`:

````javascript
reply('❌ Erro ao gerar debate. Tente novamente!')
````



### Retorno de makeCognimaRequest — [start/dados/src/funcs/private/ia.js:186](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/ia.js:186>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 218:
````javascript
return textReply;
````

Montagem dos retornos:

Linha 187:
````javascript
messages = buildCleanMessages(systemPrompt, historicoMsg, texto)
````

Linha 188:
````javascript
formattedPrompt = formatMessagesToInputPrompt(messages)
````

Linha 193:
````javascript
response = await axios.post(
      OPENCODE_API_URL,
      {
        model: OPENCODE_MODEL,
        stream: false,
        reasoning: {
          effort: 'medium'
        },
        input: formattedPrompt
      },
      {
        headers: {
          'Authorization': `Bearer ${OPENCODE_API_KEY}`,
          'Content-Type': 'application/json',
          'User-Agent': 'GameverseBot/1.0'
        },
        timeout: API_TIMEOUT
      }
    )
````

Linha 213:
````javascript
msgObj = response.data?.output?.find(o => o.type === 'message')
````

Linha 214:
````javascript
textReply = msgObj?.content?.[0]?.text
````

Linha 230:
````javascript
key = getNextGroqKey()
````

Linha 233:
````javascript
response = await axios.post(
        GROQ_API_URL,
        {
          messages: messages,
          model: GROQ_MODEL,
          temperature: 0.7,
          max_tokens: 1024
        },
        {
          headers: {
            'Authorization': `Bearer ${key}`,
            'Content-Type': 'application/json'
          },
          timeout: API_TIMEOUT
        }
      )
````

### Retorno de generateDebate — [start/dados/src/funcs/private/iaExpanded.js:158](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/iaExpanded.js:158>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 160:
````javascript
return {
            success: false,
            message: `❌ Por favor, forneça um tema para o debate!\n\n💡 Uso: ${prefix}debater <tema>\n📌 Exemplo: ${prefix}debater redes sociais`
        };
````

Linha 167:
````javascript
return {
            success: false,
            message: '❌ Função de IA não disponível!'
        };
````

Linha 177:
````javascript
return {
            success: true,
            message: response
        };
````

Linha 183:
````javascript
return {
            success: false,
            message: '❌ Erro ao gerar debate. Tente novamente!'
        };
````

Montagem dos retornos:

Linha 174:
````javascript
prompt = getDebatePrompt(tema)
````

Linha 175:
````javascript
response = await aiFunction(prompt)
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
31077: se (!iaExpanded)
31078: se (!ia || !KeyCog)
31079: se (!q)
````

**Local:** [index.js:31075](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:31075>) até linha 31094.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'debater':
      case 'debate':
        if (!iaExpanded) return reply("Sistema de debate temporariamente indisponível.");
        if (!ia || !KeyCog) return reply("❌ Sistema de IA não disponível no momento.");
        if (!q) return reply(`💬 *Debater*\n\nUso: ${prefix}debater <tema>\n\nExemplo: ${prefix}debater redes sociais fazem bem ou mal`);
        
        reply("💬 Analisando argumentos...");
        
        // Função wrapper para a IA
        const aiFunctionDebate = (prompt) => {
          return ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null)
            .then(response => response?.data?.choices?.[0]?.message?.content || '');
        };
        
        iaExpanded.generateDebate(q, aiFunctionDebate, prefix).then(resultDebate => {
          reply(resultDebate.message);
        }).catch(err => {
          reply('❌ Erro ao gerar debate. Tente novamente!');
        });
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [generateDebate — start/dados/src/funcs/private/iaExpanded.js:158](../funcoes/F00739.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [getDebatePrompt — start/dados/src/funcs/private/iaExpanded.js:127](../funcoes/F00738.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null)
            .then`, `iaExpanded.generateDebate(q, aiFunctionDebate, prefix).then(resultDebate => {
          reply(resultDebate.message);
        }).catch`, `iaExpanded.generateDebate(q, aiFunctionDebate, prefix).then`


# C0539 — !historiainterativa

---
**Comando(s):** `!historiainterativa` / `!storyinteractive` / `!aventura`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:31102 — `reply`:

````javascript
reply("Sistema de história temporariamente indisponível.")
````

Envio em index.js:31103 — `reply`:

````javascript
reply("❌ Sistema de IA não disponível no momento.")
````

Envio em index.js:31114 — `reply`:

````javascript
reply(`📖 *História Interativa*

${prefix}aventura <gênero> - Inicia uma história
${prefix}aventura escolha <1/2/3> - Faz uma escolha
${prefix}aventura status - Ver status atual
${prefix}aventura sair - Abandona a história

*Gêneros:* fantasia, terror, romance, aventura, ficção, mistério`)
````

Envio em index.js:31129 — `reply`:

````javascript
reply("❌ Escolha inválida! Use 1, 2 ou 3.")
````

Envio em index.js:31131 — `reply`:

````javascript
reply("📖 Continuando a história...")
````

Envio em index.js:31133 — `reply`:

````javascript
reply(resultStory.message)
````

Envio em index.js:31135 — `reply`:

````javascript
reply('❌ Erro ao continuar história. Tente novamente!')
````

Envio em index.js:31141 — `reply`:

````javascript
reply(resultStatus.message)
````

Envio em index.js:31146 — `reply`:

````javascript
reply(resultQuit.message)
````

Envio em index.js:31153 — `reply`:

````javascript
reply(`❌ Gênero inválido!\n\nGêneros: fantasia, terror, romance, aventura, ficção, mistério`)
````

Envio em index.js:31155 — `reply`:

````javascript
reply("📖 Criando sua história...")
````

Envio em index.js:31157 — `reply`:

````javascript
reply(resultStory.message)
````

Envio em index.js:31159 — `reply`:

````javascript
reply('❌ Erro ao criar história. Tente novamente!')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 31140:
````javascript
resultStatus = iaExpanded.getStoryStatus(sender)
````

Linha 31145:
````javascript
resultQuit = iaExpanded.cancelStory(sender)
````



### Retorno de makeCognimaRequest — [start/dados/src/funcs/private/ia.js:186](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/ia.js:186>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 218:
````javascript
return textReply;
````

Montagem dos retornos:

Linha 187:
````javascript
messages = buildCleanMessages(systemPrompt, historicoMsg, texto)
````

Linha 188:
````javascript
formattedPrompt = formatMessagesToInputPrompt(messages)
````

Linha 193:
````javascript
response = await axios.post(
      OPENCODE_API_URL,
      {
        model: OPENCODE_MODEL,
        stream: false,
        reasoning: {
          effort: 'medium'
        },
        input: formattedPrompt
      },
      {
        headers: {
          'Authorization': `Bearer ${OPENCODE_API_KEY}`,
          'Content-Type': 'application/json',
          'User-Agent': 'GameverseBot/1.0'
        },
        timeout: API_TIMEOUT
      }
    )
````

Linha 213:
````javascript
msgObj = response.data?.output?.find(o => o.type === 'message')
````

Linha 214:
````javascript
textReply = msgObj?.content?.[0]?.text
````

Linha 230:
````javascript
key = getNextGroqKey()
````

Linha 233:
````javascript
response = await axios.post(
        GROQ_API_URL,
        {
          messages: messages,
          model: GROQ_MODEL,
          temperature: 0.7,
          max_tokens: 1024
        },
        {
          headers: {
            'Authorization': `Bearer ${key}`,
            'Content-Type': 'application/json'
          },
          timeout: API_TIMEOUT
        }
      )
````

### Retorno de continueStory — [start/dados/src/funcs/private/iaExpanded.js:331](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/iaExpanded.js:331>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 336:
````javascript
return {
            success: false,
            message: `📚 *HISTÓRIA INTERATIVA*\n\n❌ Nenhuma história em andamento!\n\n💡 Use /historia <gênero> para começar`
        };
````

Linha 344:
````javascript
return {
            success: false,
            message: '❌ Escolha inválida! Use 1, 2 ou 3.'
        };
````

Linha 351:
````javascript
return { success: false, message: '❌ Função de IA não disponível!' };
````

Linha 376:
````javascript
return {
            success: true,
            message: header + response,
            finished: story.chapter >= 5
        };
````

Linha 383:
````javascript
return { success: false, message: '❌ Erro ao continuar história. Tente novamente!' };
````

Montagem dos retornos:

Linha 332:
````javascript
data = loadStories()
````

Linha 333:
````javascript
story = data.active[groupId]
````

Linha 359:
````javascript
prompt = getStoryPrompt(story.genre, story.choices, story.chapter)
````

Linha 360:
````javascript
response = await aiFunction(prompt)
````

Linha 373:
````javascript
genreData = STORY_GENRES[story.genre]
````

Linha 374:
````javascript
header = `${genreData.emoji} *HISTÓRIA INTERATIVA - ${genreData.name.toUpperCase()}*\n\n`
````

### Retorno de getStoryStatus — [start/dados/src/funcs/private/iaExpanded.js:406](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/iaExpanded.js:406>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 414:
````javascript
return {
            success: true,
            active: false,
            message: `📚 *HISTÓRIA INTERATIVA*\n\n❌ Nenhuma história ativa.\n\n🎭 Gêneros: ${genres}\n\n💡 Use /historia <gênero> para começar!`
        };
````

Linha 422:
````javascript
return {
        success: true,
        active: true,
        message: `📚 *HISTÓRIA INTERATIVA*\n\n` +
                 `${genreData.emoji} Gênero: ${genreData.name}\n` +
                 `📖 Capítulo: ${story.chapter}/5\n` +
                 `🎭 Escolhas: ${story.choices.join(' → ') || 'Nenhuma ainda'}\n\n` +
                 `💡 Use /historia escolher <1-3> para continuar`
    };
````

Montagem dos retornos:

Linha 407:
````javascript
data = loadStories()
````

Linha 408:
````javascript
story = data.active[groupId]
````

Linha 411:
````javascript
genres = Object.entries(STORY_GENRES)
            .map(([key, g]) => `${g.emoji} ${g.name}`)
            .join(' | ')
````

Linha 421:
````javascript
genreData = STORY_GENRES[story.genre]
````

### Retorno de cancelStory — [start/dados/src/funcs/private/iaExpanded.js:387](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/iaExpanded.js:387>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 391:
````javascript
return {
            success: false,
            message: '❌ Nenhuma história em andamento!'
        };
````

Linha 400:
````javascript
return {
        success: true,
        message: '📚 História cancelada!'
    };
````

### Retorno de startStory — [start/dados/src/funcs/private/iaExpanded.js:279](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/iaExpanded.js:279>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 286:
````javascript
return {
            success: false,
            message: `📚 *HISTÓRIA INTERATIVA*\n\n❌ Gênero inválido!\n\n🎭 *Gêneros disponíveis:*\n${genres}\n\n💡 Uso: ${prefix}historia <gênero>`
        };
````

Linha 295:
````javascript
return {
            success: false,
            message: `📚 *HISTÓRIA INTERATIVA*\n\n⚠️ Já existe uma história em andamento!\n\n💡 Use /historia escolher <1-3> para continuar\n💡 Use /historia cancelar para encerrar`
        };
````

Linha 302:
````javascript
return { success: false, message: '❌ Função de IA não disponível!' };
````

Linha 321:
````javascript
return {
            success: true,
            message: header + response
        };
````

Linha 327:
````javascript
return { success: false, message: '❌ Erro ao iniciar história. Tente novamente!' };
````

Montagem dos retornos:

Linha 280:
````javascript
genreKey = genre.toLowerCase()
````

Linha 283:
````javascript
genres = Object.entries(STORY_GENRES)
            .map(([key, g]) => `${g.emoji} *${g.name}* - ${g.desc}`)
            .join('\n')
````

Linha 306:
````javascript
prompt = getStoryPrompt(genreKey)
````

Linha 307:
````javascript
response = await aiFunction(prompt)
````

Linha 318:
````javascript
genreData = STORY_GENRES[genreKey]
````

Linha 319:
````javascript
header = `${genreData.emoji} *HISTÓRIA INTERATIVA - ${genreData.name.toUpperCase()}*\n\n`
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
31102: se (!iaExpanded)
31103: se (!ia || !KeyCog)
31113: se (!subCmdStory)
31128: se (isNaN(escolha) || escolha < 1 || escolha > 3)
31152: se (!generos.some(g => g.startsWith(genero)))
````
Seletores internos (não confundir um estado interno com um comando digitável):

````javascript
[
  {
    "expression": "subCmdStory",
    "line": 31124,
    "cases": [
      "'escolha'",
      "'choice'",
      "'status'",
      "'sair'",
      "'quit'",
      "default"
    ]
  }
]
````

**Local:** [index.js:31099](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:31099>) até linha 31164.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'historiainterativa':
      case 'storyinteractive':
      case 'aventura':
        if (!iaExpanded) return reply("Sistema de história temporariamente indisponível.");
        if (!ia || !KeyCog) return reply("❌ Sistema de IA não disponível no momento.");
        
        const subCmdStory = args[0]?.toLowerCase();
        
        // Função wrapper para a IA
        const aiFunctionStory = (prompt) => {
          return ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null)
            .then(response => response?.data?.choices?.[0]?.message?.content || '');
        };
        
        if (!subCmdStory) {
          return reply(`📖 *História Interativa*

${prefix}aventura <gênero> - Inicia uma história
${prefix}aventura escolha <1/2/3> - Faz uma escolha
${prefix}aventura status - Ver status atual
${prefix}aventura sair - Abandona a história

*Gêneros:* fantasia, terror, romance, aventura, ficção, mistério`);
        }
        
        switch (subCmdStory) {
          case 'escolha':
          case 'choice': {
            const escolha = parseInt(args[1]);
            if (isNaN(escolha) || escolha < 1 || escolha > 3) {
              return reply("❌ Escolha inválida! Use 1, 2 ou 3.");
            }
            reply("📖 Continuando a história...");
            iaExpanded.continueStory(sender, escolha, aiFunctionStory).then(resultStory => {
              reply(resultStory.message);
            }).catch(err => {
              reply('❌ Erro ao continuar história. Tente novamente!');
            });
            break;
          }
          case 'status': {
            const resultStatus = iaExpanded.getStoryStatus(sender);
            return reply(resultStatus.message);
          }
          case 'sair':
          case 'quit': {
            const resultQuit = iaExpanded.cancelStory(sender);
            return reply(resultQuit.message);
          }
          default: {
            // Tenta iniciar história com o gênero
            const generos = ['fantasia', 'terror', 'romance', 'aventura', 'ficção', 'ficcao', 'mistério', 'misterio'];
            const genero = subCmdStory;
            if (!generos.some(g => g.startsWith(genero))) {
              return reply(`❌ Gênero inválido!\n\nGêneros: fantasia, terror, romance, aventura, ficção, mistério`);
            }
            reply("📖 Criando sua história...");
            iaExpanded.startStory(sender, genero, aiFunctionStory, prefix).then(resultStory => {
              reply(resultStory.message);
            }).catch(err => {
              reply('❌ Erro ao criar história. Tente novamente!');
            });
            break;
          }
        }
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [continueStory — start/dados/src/funcs/private/iaExpanded.js:331](../funcoes/F00744.md)
- [getStoryStatus — start/dados/src/funcs/private/iaExpanded.js:406](../funcoes/F00746.md)
- [cancelStory — start/dados/src/funcs/private/iaExpanded.js:387](../funcoes/F00745.md)
- [startStory — start/dados/src/funcs/private/iaExpanded.js:279](../funcoes/F00743.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [loadStories — start/dados/src/funcs/private/iaExpanded.js:192](../funcoes/F00740.md)
- [getStoryPrompt — start/dados/src/funcs/private/iaExpanded.js:224](../funcoes/F00742.md)
- [saveStories — start/dados/src/funcs/private/iaExpanded.js:203](../funcoes/F00741.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args[0]?.toLowerCase`, `ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null)
            .then`, `parseInt`, `isNaN`, `iaExpanded.continueStory(sender, escolha, aiFunctionStory).then(resultStory => {
              reply(resultStory.message);
            }).catch`, `iaExpanded.continueStory(sender, escolha, aiFunctionStory).then`, `generos.some`, `g.startsWith`, `iaExpanded.startStory(sender, genero, aiFunctionStory, prefix).then(resultStory => {
              reply(resultStory.message);
            }).catch`, `iaExpanded.startStory(sender, genero, aiFunctionStory, prefix).then`


# C0540 — !antitoxic

---
**Comando(s):** `!antitoxic` / `!antitóxico`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("❌ Apenas admins podem configurar o antitoxic!");
````


**Resposta:**

Envio em index.js:31171 — `reply`:

````javascript
reply("❌ Este comando só pode ser usado em grupos!")
````

Envio em index.js:31172 — `reply`:

````javascript
reply("❌ Apenas admins podem configurar o antitoxic!")
````

Envio em index.js:31173 — `reply`:

````javascript
reply("Sistema antitoxic temporariamente indisponível.")
````

Envio em index.js:31179 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:31184 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:31190 — `reply`:

````javascript
reply(`❌ Ação inválida!\n\nUso: ${prefix}antitoxic config <avisar/apagar/mute>`)
````

Envio em index.js:31193 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:31199 — `reply`:

````javascript
reply(`❌ Nível inválido!\n\nUso: ${prefix}antitoxic sensibilidade <0-100>\nMenor = mais sensível`)
````

Envio em index.js:31202 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:31205 — `reply`:

````javascript
reply(`⚠️ *Antitoxic - Configuração*

${prefix}antitoxic on - Ativa
${prefix}antitoxic off - Desativa
${prefix}antitoxic config <ação> - Define ação (avisar/apagar/mute)
${prefix}antitoxic sensibilidade <0-100> - Define sensibilidade

⚠️ Este sistema usa IA e pode cometer erros!`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 31178:
````javascript
result = antitoxic.enableAntitoxic(from)
````

Linha 31183:
````javascript
result = antitoxic.disableAntitoxic(from)
````

Linha 31188:
````javascript
acao = args[1]?.toLowerCase()
````

Linha 31192:
````javascript
result = antitoxic.setAntitoxicAction(from, acao)
````

Linha 31197:
````javascript
nivel = parseInt(args[1])
````

Linha 31201:
````javascript
result = antitoxic.setAntitoxicThreshold(from, nivel)
````



### Retorno de enableAntitoxic — [start/dados/src/funcs/private/antitoxic.js:64](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/antitoxic.js:64>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 79:
````javascript
return {
        success: true,
        message: `🛡️ *ANTITOXIC ATIVADO*\n\n` +
                 `⚠️ *AVISO IMPORTANTE:*\n` +
                 `Este sistema usa IA para detectar mensagens tóxicas e *pode cometer erros*. ` +
                 `Nem toda mensagem marcada é realmente ofensiva, e algumas ofensas podem passar despercebidas.\n\n` +
                 `📌 *Configuração:*\n` +
                 `• Ação: ${action}\n` +
                 `• Sensibilidade: ${CONFIG.THRESHOLD}%\n\n` +
                 `💡 Use /antitoxic off para desativar.`
    };
````

Montagem dos retornos:

Linha 66:
````javascript
action = CONFIG.DEFAULT_ACTION
````

### Retorno de disableAntitoxic — [start/dados/src/funcs/private/antitoxic.js:92](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/antitoxic.js:92>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 99:
````javascript
return {
        success: true,
        message: `🛡️ *ANTITOXIC DESATIVADO*\n\n` +
                 `O sistema de detecção de toxicidade foi desativado neste grupo.`
    };
````

### Retorno de setAntitoxicAction — [start/dados/src/funcs/private/antitoxic.js:106](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/antitoxic.js:106>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 108:
````javascript
return {
            success: false,
            message: `❌ Ação inválida!\n\nAções disponíveis: ${CONFIG.ACTIONS.join(', ')}`
        };
````

Linha 116:
````javascript
return { success: false, message: '❌ O antitoxic não está ativado neste grupo!' };
````

Linha 122:
````javascript
return {
        success: true,
        message: `🛡️ *ANTITOXIC*\n\nAção alterada para: *${action}*`
    };
````

### Retorno de setAntitoxicThreshold — [start/dados/src/funcs/private/antitoxic.js:128](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/antitoxic.js:128>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 131:
````javascript
return { success: false, message: '❌ Sensibilidade deve ser entre 1 e 100!' };
````

Linha 136:
````javascript
return { success: false, message: '❌ O antitoxic não está ativado neste grupo!' };
````

Linha 142:
````javascript
return {
        success: true,
        message: `🛡️ *ANTITOXIC*\n\nSensibilidade alterada para: *${value}%*\n\n` +
                 `💡 Quanto maior, menos mensagens serão marcadas.`
    };
````

Montagem dos retornos:

Linha 129:
````javascript
value = parseInt(threshold)
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
31171: se (!isGroup)
31172: se (!isGroupAdmin)
31173: se (!antitoxic)
31177: se (!subCmdToxic || subCmdToxic === 'on')
31182: se (subCmdToxic === 'off')
31187: se (subCmdToxic === 'config')
31189: se (!acao || !['avisar', 'apagar', 'mute'].includes(acao))
31196: se (subCmdToxic === 'sensibilidade' || subCmdToxic === 'threshold')
31198: se (isNaN(nivel) || nivel < 0 || nivel > 100)
````
Barreiras locais de papel/contexto:

index.js:31171
````javascript
if (!isGroup) return reply("❌ Este comando só pode ser usado em grupos!");
````

index.js:31172
````javascript
if (!isGroupAdmin) return reply("❌ Apenas admins podem configurar o antitoxic!");
````

**Local:** [index.js:31169](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:31169>) até linha 31213.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'antitoxic':
      case 'antitóxico':
        if (!isGroup) return reply("❌ Este comando só pode ser usado em grupos!");
        if (!isGroupAdmin) return reply("❌ Apenas admins podem configurar o antitoxic!");
        if (!antitoxic) return reply("Sistema antitoxic temporariamente indisponível.");
        
        const subCmdToxic = args[0]?.toLowerCase();
        
        if (!subCmdToxic || subCmdToxic === 'on') {
            const result = antitoxic.enableAntitoxic(from);
            return reply(result.message);
          }
        
        if (subCmdToxic === 'off') {
            const result = antitoxic.disableAntitoxic(from);
            return reply(result.message);
          }
        
        if (subCmdToxic === 'config') {
            const acao = args[1]?.toLowerCase();
            if (!acao || !['avisar', 'apagar', 'mute'].includes(acao)) {
              return reply(`❌ Ação inválida!\n\nUso: ${prefix}antitoxic config <avisar/apagar/mute>`);
            }
            const result = antitoxic.setAntitoxicAction(from, acao);
            return reply(result.message);
          }
        
        if (subCmdToxic === 'sensibilidade' || subCmdToxic === 'threshold') {
          const nivel = parseInt(args[1]);
          if (isNaN(nivel) || nivel < 0 || nivel > 100) {
            return reply(`❌ Nível inválido!\n\nUso: ${prefix}antitoxic sensibilidade <0-100>\nMenor = mais sensível`);
          }
          const result = antitoxic.setAntitoxicThreshold(from, nivel);
          return reply(result.message);
        }
        
        return reply(`⚠️ *Antitoxic - Configuração*

${prefix}antitoxic on - Ativa
${prefix}antitoxic off - Desativa
${prefix}antitoxic config <ação> - Define ação (avisar/apagar/mute)
${prefix}antitoxic sensibilidade <0-100> - Define sensibilidade

⚠️ Este sistema usa IA e pode cometer erros!`);
        break;
````

### Funções vinculadas

- [enableAntitoxic — start/dados/src/funcs/private/antitoxic.js:64](../funcoes/F00697.md)
- [disableAntitoxic — start/dados/src/funcs/private/antitoxic.js:92](../funcoes/F00698.md)
- [setAntitoxicAction — start/dados/src/funcs/private/antitoxic.js:106](../funcoes/F00699.md)
- [setAntitoxicThreshold — start/dados/src/funcs/private/antitoxic.js:128](../funcoes/F00700.md)
- [loadAntitoxic — start/dados/src/funcs/private/antitoxic.js:39](../funcoes/F00695.md)
- [saveAntitoxic — start/dados/src/funcs/private/antitoxic.js:50](../funcoes/F00696.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args[0]?.toLowerCase`, `args[1]?.toLowerCase`, `['avisar', 'apagar', 'mute'].includes`, `parseInt`, `isNaN`


# C0541 — !antipalavra

---
**Comando(s):** `!antipalavra` / `!antiword`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("❌ Apenas administradores podem usar este comando!");
````


**Resposta:**

Envio em index.js:31220 — `reply`:

````javascript
reply("❌ Este comando só pode ser usado em grupos!")
````

Envio em index.js:31221 — `reply`:

````javascript
reply("❌ Apenas administradores podem usar este comando!")
````

Envio em index.js:31222 — `reply`:

````javascript
reply("❌ Sistema antipalavra temporariamente indisponível.")
````

Envio em index.js:31229 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:31235 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:31242 — `reply`:

````javascript
reply(`❌ Você precisa especificar a palavra!\n\nUso: ${prefix}antipalavra add <palavra>`)
````

Envio em index.js:31245 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:31252 — `reply`:

````javascript
reply(`❌ Você precisa especificar a palavra!\n\nUso: ${prefix}antipalavra del <palavra>`)
````

Envio em index.js:31255 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:31261 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:31267 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:31287 — `reply`:

````javascript
reply(msg)
````

Envio em index.js:31291 — `reply`:

````javascript
reply(`🚫 *ANTIPALAVRA - SISTEMA DE BLACKLIST*

*Comandos disponíveis:*

${prefix}antipalavra on
└ Ativa o sistema

${prefix}antipalavra off
└ Desativa o sistema

${prefix}antipalavra add <palavra>
└ Adiciona palavra à blacklist

${prefix}antipalavra del <palavra>
└ Remove palavra da blacklist

${prefix}antipalavra list
└ Lista todas as palavras

${prefix}antipalavra clear
└ Limpa toda a blacklist

${prefix}antipalavra stats
└ Mostra estatísticas

⚠️ *IMPORTANTE:*
Membros que falarem palavras da blacklist serão BANIDOS AUTOMATICAMENTE do grupo!

💡 *Dica:* O sistema ignora acentos e maiúsculas/minúsculas na detecção.`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 31228:
````javascript
result = antipalavra.enableAntipalavra(from)
````

Linha 31234:
````javascript
result = antipalavra.disableAntipalavra(from)
````

Linha 31240:
````javascript
palavra = args.slice(1).join(' ').trim()
````

Linha 31244:
````javascript
result = antipalavra.addPalavraBlacklist(from, palavra)
````

Linha 31250:
````javascript
palavra = args.slice(1).join(' ').trim()
````

Linha 31254:
````javascript
result = antipalavra.removePalavraBlacklist(from, palavra)
````

Linha 31260:
````javascript
result = antipalavra.listPalavrasBlacklist(from)
````

Linha 31266:
````javascript
result = antipalavra.clearBlacklist(from)
````

Linha 31272:
````javascript
stats = antipalavra.getStats(from)
````

Linha 31273:
````javascript
msg = `📊 *ANTIPALAVRA - ESTATÍSTICAS*\n`
````

Linha 31274:
````javascript
msg += `━━━━━━━━━━━━━━━━━━━━━\n`
````

Linha 31275:
````javascript
msg += `📊 Status: ${stats.enabled ? '✅ Ativo' : '❌ Desativado'}\n`
````

Linha 31276:
````javascript
msg += `🔢 Palavras na blacklist: ${stats.totalWords}\n`
````

Linha 31277:
````javascript
msg += `🚫 Total de bans: ${stats.totalBans}\n`
````

Linha 31278:
````javascript
msg += `🔍 Total de detecções: ${stats.totalDetections}\n`
````

Linha 31281:
````javascript
msg += `\n🔝 *Top 5 palavras mais detectadas:*\n`
````

Linha 31283:
````javascript
msg += `${index + 1}. "${item.palavra}" - ${item.detections}x\n`
````



### Retorno de enableAntipalavra — [start/dados/src/funcs/private/antipalavra.js:98](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/antipalavra.js:98>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 103:
````javascript
return {
            success: false,
            message: '⚠️ O sistema antipalavra já está ativo neste grupo!'
        };
````

Linha 113:
````javascript
return {
            success: true,
            message: '✅ Sistema antipalavra ativado! Use comandos para adicionar palavras à blacklist.'
        };
````

Linha 119:
````javascript
return {
        success: false,
        message: '❌ Erro ao ativar o sistema antipalavra.'
    };
````

### Retorno de disableAntipalavra — [start/dados/src/funcs/private/antipalavra.js:128](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/antipalavra.js:128>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 133:
````javascript
return {
            success: false,
            message: '⚠️ O sistema antipalavra já está desativado neste grupo!'
        };
````

Linha 143:
````javascript
return {
            success: true,
            message: '✅ Sistema antipalavra desativado! A blacklist foi mantida.'
        };
````

Linha 149:
````javascript
return {
        success: false,
        message: '❌ Erro ao desativar o sistema antipalavra.'
    };
````

### Retorno de addPalavraBlacklist — [start/dados/src/funcs/private/antipalavra.js:158](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/antipalavra.js:158>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 160:
````javascript
return {
            success: false,
            message: '❌ Palavra inválida!'
        };
````

Linha 171:
````javascript
return {
            success: false,
            message: '❌ A palavra não pode estar vazia!'
        };
````

Linha 183:
````javascript
return {
            success: false,
            message: '⚠️ Esta palavra já está na blacklist!'
        };
````

Linha 200:
````javascript
return {
            success: true,
            message: `✅ Palavra "${palavra}" adicionada à blacklist!\n📊 Total de palavras: ${config.blacklist.length}`
        };
````

Linha 206:
````javascript
return {
        success: false,
        message: '❌ Erro ao adicionar palavra à blacklist.'
    };
````

Montagem dos retornos:

Linha 166:
````javascript
groupData = loadGroupData(groupId)
````

Linha 167:
````javascript
config = getAntipalavraConfig(groupData)
````

### Retorno de removePalavraBlacklist — [start/dados/src/funcs/private/antipalavra.js:215](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/antipalavra.js:215>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 217:
````javascript
return {
            success: false,
            message: '❌ Palavra inválida!'
        };
````

Linha 233:
````javascript
return {
            success: false,
            message: '⚠️ Esta palavra não está na blacklist!'
        };
````

Linha 242:
````javascript
return {
            success: true,
            message: `✅ Palavra "${palavra}" removida da blacklist!\n📊 Total de palavras: ${config.blacklist.length}`
        };
````

Linha 248:
````javascript
return {
        success: false,
        message: '❌ Erro ao remover palavra da blacklist.'
    };
````

Montagem dos retornos:

Linha 223:
````javascript
groupData = loadGroupData(groupId)
````

Linha 224:
````javascript
config = getAntipalavraConfig(groupData)
````

### Retorno de listPalavrasBlacklist — [start/dados/src/funcs/private/antipalavra.js:257](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/antipalavra.js:257>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 262:
````javascript
return {
            success: true,
            message: '📋 A blacklist está vazia. Use o comando para adicionar palavras.',
            blacklist: []
        };
````

Linha 286:
````javascript
return {
        success: true,
        message: message.trim(),
        blacklist: sorted
    };
````

Montagem dos retornos:

Linha 258:
````javascript
groupData = loadGroupData(groupId)
````

Linha 259:
````javascript
config = getAntipalavraConfig(groupData)
````

Linha 270:
````javascript
sorted = [...config.blacklist].sort((a, b) => b.detections - a.detections)
````

Linha 272:
````javascript
message = `📋 *BLACKLIST DE PALAVRAS*\n`
````

Linha 273:
````javascript
message += `━━━━━━━━━━━━━━━━━━━━━\n`
````

Linha 274:
````javascript
message += `📊 Status: ${config.enabled ? '✅ Ativo' : '❌ Desativado'}\n`
````

Linha 275:
````javascript
message += `🔢 Total de palavras: ${config.blacklist.length}\n`
````

Linha 276:
````javascript
message += `🚫 Total de bans: ${config.stats.totalBans}\n`
````

Linha 277:
````javascript
message += `🔍 Total de detecções: ${config.stats.totalDetections}\n`
````

Linha 278:
````javascript
message += `━━━━━━━━━━━━━━━━━━━━━\n\n`
````

Linha 281:
````javascript
message += `${index + 1}. "${item.palavra}"\n`
````

Linha 282:
````javascript
message += `   ├ 🔍 Detecções: ${item.detections}\n`
````

Linha 283:
````javascript
message += `   └ 📅 Adicionada: ${new Date(item.addedAt).toLocaleDateString('pt-BR')}\n\n`
````

### Retorno de clearBlacklist — [start/dados/src/funcs/private/antipalavra.js:296](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/antipalavra.js:296>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 301:
````javascript
return {
            success: false,
            message: '⚠️ A blacklist já está vazia!'
        };
````

Linha 312:
````javascript
return {
            success: true,
            message: `✅ Blacklist limpa! ${count} palavra(s) removida(s).`
        };
````

Linha 318:
````javascript
return {
        success: false,
        message: '❌ Erro ao limpar blacklist.'
    };
````

Montagem dos retornos:

Linha 297:
````javascript
groupData = loadGroupData(groupId)
````

Linha 298:
````javascript
config = getAntipalavraConfig(groupData)
````

Linha 307:
````javascript
count = config.blacklist.length
````

### Retorno de getStats — [start/dados/src/funcs/private/antipalavra.js:398](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/antipalavra.js:398>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 402:
````javascript
return {
        enabled: config.enabled,
        totalWords: config.blacklist.length,
        totalBans: config.stats.totalBans,
        totalDetections: config.stats.totalDetections,
        lastUpdate: config.stats.lastUpdate,
        topWords: config.blacklist
            .sort((a, b) => b.detections - a.detections)
            .slice(0, 5)
            .map(item => ({
                palavra: item.palavra,
                detections: item.detections
            }))
    };
````

Montagem dos retornos:

Linha 399:
````javascript
groupData = loadGroupData(groupId)
````

Linha 400:
````javascript
config = getAntipalavraConfig(groupData)
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
31220: se (!isGroup)
31221: se (!isGroupAdmin)
31222: se (!antipalavra)
31227: se (subCmdAntipalavra === 'on' || subCmdAntipalavra === 'ativar')
31233: se (subCmdAntipalavra === 'off' || subCmdAntipalavra === 'desativar')
31239: se (subCmdAntipalavra === 'add' || subCmdAntipalavra === 'adicionar')
31241: se (!palavra)
31249: se (subCmdAntipalavra === 'del' || subCmdAntipalavra === 'remover' || subCmdAntipalavra === 'remove')
31251: se (!palavra)
31259: se (subCmdAntipalavra === 'list' || subCmdAntipalavra === 'lista' || subCmdAntipalavra === 'listar')
31265: se (subCmdAntipalavra === 'clear' || subCmdAntipalavra === 'limpar')
31271: se (subCmdAntipalavra === 'stats' || subCmdAntipalavra === 'estatisticas')
31280: se (stats.topWords && stats.topWords.length > 0)
````
Barreiras locais de papel/contexto:

index.js:31220
````javascript
if (!isGroup) return reply("❌ Este comando só pode ser usado em grupos!");
````

index.js:31221
````javascript
if (!isGroupAdmin) return reply("❌ Apenas administradores podem usar este comando!");
````

**Local:** [index.js:31218](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:31218>) até linha 31320.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'antipalavra':
      case 'antiword':
        if (!isGroup) return reply("❌ Este comando só pode ser usado em grupos!");
        if (!isGroupAdmin) return reply("❌ Apenas administradores podem usar este comando!");
        if (!antipalavra) return reply("❌ Sistema antipalavra temporariamente indisponível.");
        
        const subCmdAntipalavra = args[0]?.toLowerCase();
        
        // Ativa o sistema
        if (subCmdAntipalavra === 'on' || subCmdAntipalavra === 'ativar') {
          const result = antipalavra.enableAntipalavra(from);
          return reply(result.message);
        }
        
        // Desativa o sistema
        if (subCmdAntipalavra === 'off' || subCmdAntipalavra === 'desativar') {
          const result = antipalavra.disableAntipalavra(from);
          return reply(result.message);
        }
        
        // Adiciona palavra à blacklist
        if (subCmdAntipalavra === 'add' || subCmdAntipalavra === 'adicionar') {
            const palavra = args.slice(1).join(' ').trim();
            if (!palavra) {
              return reply(`❌ Você precisa especificar a palavra!\n\nUso: ${prefix}antipalavra add <palavra>`);
            }
            const result = antipalavra.addPalavraBlacklist(from, palavra);
            return reply(result.message);
          }
          
        // Remove palavra da blacklist
        if (subCmdAntipalavra === 'del' || subCmdAntipalavra === 'remover' || subCmdAntipalavra === 'remove') {
          const palavra = args.slice(1).join(' ').trim();
            if (!palavra) {
            return reply(`❌ Você precisa especificar a palavra!\n\nUso: ${prefix}antipalavra del <palavra>`);
          }
          const result = antipalavra.removePalavraBlacklist(from, palavra);
          return reply(result.message);
        }
        
        // Lista todas as palavras
        if (subCmdAntipalavra === 'list' || subCmdAntipalavra === 'lista' || subCmdAntipalavra === 'listar') {
          const result = antipalavra.listPalavrasBlacklist(from);
          return reply(result.message);
        }
        
        // Limpa a blacklist
        if (subCmdAntipalavra === 'clear' || subCmdAntipalavra === 'limpar') {
          const result = antipalavra.clearBlacklist(from);
          return reply(result.message);
        }
        
        // Estatísticas
        if (subCmdAntipalavra === 'stats' || subCmdAntipalavra === 'estatisticas') {
          const stats = antipalavra.getStats(from);
          let msg = `📊 *ANTIPALAVRA - ESTATÍSTICAS*\n`;
          msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
          msg += `📊 Status: ${stats.enabled ? '✅ Ativo' : '❌ Desativado'}\n`;
          msg += `🔢 Palavras na blacklist: ${stats.totalWords}\n`;
          msg += `🚫 Total de bans: ${stats.totalBans}\n`;
          msg += `🔍 Total de detecções: ${stats.totalDetections}\n`;
          
          if (stats.topWords && stats.topWords.length > 0) {
            msg += `\n🔝 *Top 5 palavras mais detectadas:*\n`;
            stats.topWords.forEach((item, index) => {
              msg += `${index + 1}. "${item.palavra}" - ${item.detections}x\n`;
            });
          }
          
          return reply(msg);
        }
        
        // Menu de ajuda
        return reply(`🚫 *ANTIPALAVRA - SISTEMA DE BLACKLIST*

*Comandos disponíveis:*

${prefix}antipalavra on
└ Ativa o sistema

${prefix}antipalavra off
└ Desativa o sistema

${prefix}antipalavra add <palavra>
└ Adiciona palavra à blacklist

${prefix}antipalavra del <palavra>
└ Remove palavra da blacklist

${prefix}antipalavra list
└ Lista todas as palavras

${prefix}antipalavra clear
└ Limpa toda a blacklist

${prefix}antipalavra stats
└ Mostra estatísticas

⚠️ *IMPORTANTE:*
Membros que falarem palavras da blacklist serão BANIDOS AUTOMATICAMENTE do grupo!

💡 *Dica:* O sistema ignora acentos e maiúsculas/minúsculas na detecção.`);
        break;
````

### Funções vinculadas

- [enableAntipalavra — start/dados/src/funcs/private/antipalavra.js:98](../funcoes/F00684.md)
- [disableAntipalavra — start/dados/src/funcs/private/antipalavra.js:128](../funcoes/F00685.md)
- [addPalavraBlacklist — start/dados/src/funcs/private/antipalavra.js:158](../funcoes/F00686.md)
- [removePalavraBlacklist — start/dados/src/funcs/private/antipalavra.js:215](../funcoes/F00687.md)
- [listPalavrasBlacklist — start/dados/src/funcs/private/antipalavra.js:257](../funcoes/F00688.md)
- [clearBlacklist — start/dados/src/funcs/private/antipalavra.js:296](../funcoes/F00689.md)
- [getStats — start/dados/src/funcs/private/antipalavra.js:398](../funcoes/F00692.md)
- [loadGroupData — start/dados/src/funcs/private/antipalavra.js:30](../funcoes/F00681.md)
- [getAntipalavraConfig — start/dados/src/funcs/private/antipalavra.js:65](../funcoes/F00683.md)
- [saveGroupData — start/dados/src/funcs/private/antipalavra.js:47](../funcoes/F00682.md)
- [normalizeText — start/dados/src/funcs/private/antipalavra.js:18](../funcoes/F00680.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args[0]?.toLowerCase`, `args.slice(1).join(' ').trim`, `args.slice(1).join`, `args.slice`, `stats.topWords.forEach`


# C0542 — !chance

---
**Comando(s):** `!chance`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:31324 — `reply`:

````javascript
reply("🎮 Ops! Esse comando só funciona em grupos! Chama a galera! 👥�")
````

Envio em index.js:31325 — `reply`:

````javascript
reply('❌ O modo brincadeira está off nesse grupo! Pede pro admin ativar a diversão! 🎉')
````

Envio em index.js:31326 — `reply`:

````javascript
reply(`🎲 Me conta algo para eu calcular as chances! 📊

📝 *Exemplo:* ${prefix}chance chover pizza hoje
🚀 *Exemplo:* ${prefix}chance eu virar milionário
💖 *Exemplo:* ${prefix}chance encontrar o amor`)
````

Envio em index.js:31339 — `reply`:

````javascript
reply(`${emoji} *${comentario}*

🎯 A chance de "${q}" acontecer é: *${chance}%*!

${chance >= 80 ? '🚀 Uau! Apostaria minhas fichas nisso!' : chance >= 60 ? '😎 Chances promissoras!' : chance >= 40 ? '🤔 Meio termo, pode rolar!' : chance >= 20 ? '😅 Hmm... complicado!' : '😂 Melhor sonhar com outra coisa!'}`)
````

Envio em index.js:31346 — `reply`:

````javascript
reply("😵 Minha bola de cristal bugou! Tenta de novo! 🔮�")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 31331:
````javascript
chance = Math.floor(Math.random() * 101)
````

Linha 31332:
````javascript
emojis = ['🎯', '📊', '🎲', '✨', '🔮', '🍀', '🎆']
````

Linha 31333:
````javascript
emoji = emojis[Math.floor(Math.random() * emojis.length)]
````

Linha 31334:
````javascript
comentarios = [
            'As estrelas sussurraram...', 'Minha bola de cristal revelou...', 'Calculei usando matemática quântica...', 
            'Consultei os oráculos...', 'Analisei todas as possibilidades...', 'O universo me contou...'
          ]
````

Linha 31338:
````javascript
comentario = comentarios[Math.floor(Math.random() * comentarios.length)]
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
31324: se (!isGroup)
31325: se (!isModoBn)
31326: se (!q)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
31331: chance = Math.floor(Math.random() * 101)
````
Barreiras locais de papel/contexto:

index.js:31324
````javascript
if (!isGroup) return reply("🎮 Ops! Esse comando só funciona em grupos! Chama a galera! 👥�");
````

**Local:** [index.js:31322](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:31322>) até linha 31348.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'chance':
        try {
          if (!isGroup) return reply("🎮 Ops! Esse comando só funciona em grupos! Chama a galera! 👥�");
          if (!isModoBn) return reply('❌ O modo brincadeira está off nesse grupo! Pede pro admin ativar a diversão! 🎉');
          if (!q) return reply(`🎲 Me conta algo para eu calcular as chances! 📊

📝 *Exemplo:* ${prefix}chance chover pizza hoje
🚀 *Exemplo:* ${prefix}chance eu virar milionário
💖 *Exemplo:* ${prefix}chance encontrar o amor`);
          const chance = Math.floor(Math.random() * 101);
          const emojis = ['🎯', '📊', '🎲', '✨', '🔮', '🍀', '🎆'];
          const emoji = emojis[Math.floor(Math.random() * emojis.length)];
          const comentarios = [
            'As estrelas sussurraram...', 'Minha bola de cristal revelou...', 'Calculei usando matemática quântica...', 
            'Consultei os oráculos...', 'Analisei todas as possibilidades...', 'O universo me contou...'
          ];
          const comentario = comentarios[Math.floor(Math.random() * comentarios.length)];
          await reply(`${emoji} *${comentario}*

🎯 A chance de "${q}" acontecer é: *${chance}%*!

${chance >= 80 ? '🚀 Uau! Apostaria minhas fichas nisso!' : chance >= 60 ? '😎 Chances promissoras!' : chance >= 40 ? '🤔 Meio termo, pode rolar!' : chance >= 20 ? '😅 Hmm... complicado!' : '😂 Melhor sonhar com outra coisa!'}`);
        } catch (e) {
          console.error(e);
          await reply("😵 Minha bola de cristal bugou! Tenta de novo! 🔮�");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Math.floor`, `Math.random`, `console.error`


# C0543 — !quando

---
**Comando(s):** `!quando`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:31351 — `reply`:

````javascript
reply("🕰️ Esse comando só funciona em grupos! Vem com a galera! �✨")
````

Envio em index.js:31352 — `reply`:

````javascript
reply('❌ O modo brincadeira está dormindo nesse grupo! Acorda ele! 😴🎉')
````

Envio em index.js:31353 — `reply`:

````javascript
reply(`🔮 Me conta o que você quer que eu preveja! 🌠

📝 *Exemplos:*
• ${prefix}quando vou ficar rico
• ${prefix}quando vou encontrar o amor
• ${prefix}quando vou viajar
• ${prefix}quando vou ser famoso`)
````

Envio em index.js:31373 — `reply`:

````javascript
reply(`${prefixo}...

�️ "${q}" vai acontecer: *${tempo}*!

${tempo.includes('nunca') ? '😂 Brincadeira! Nunca desista dos seus sonhos!' : '🍀 Boa sorte na espera!'}`)
````

Envio em index.js:31380 — `reply`:

````javascript
reply("🔮 Minha máquina do tempo pifou! Tenta de novo! ⏰�")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 31360:
````javascript
tempos = [
            'hoje à noite 🌙', 'amanhã de manhã 🌅', 'na próxima semana 📅', 
            'no próximo mês 🌕', 'no próximo ano 🎆', 'em 2025 🚀',
            'quando você menos esperar ✨', 'em uma terça-feira chuvosa 🌧️',
            'depois do carnaval 🎡', 'nunca 😅', 'já aconteceu e você não viu 🤯',
            'numa sexta-feira 13 😈', 'quando os santos ajudarem 😇'
          ]
````

Linha 31367:
````javascript
tempo = tempos[Math.floor(Math.random() * tempos.length)]
````

Linha 31368:
````javascript
prefixos = [
            '🔮 Minha visão revela que', '✨ As energias indicam que', '🌠 Consultei as estrelas e',
            '💫 O universo sussurra que', '🧙‍♂️ Pelos poderes que me foram concedidos'
          ]
````

Linha 31372:
````javascript
prefixo = prefixos[Math.floor(Math.random() * prefixos.length)]
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
31351: se (!isGroup)
31352: se (!isModoBn)
31353: se (!q)
````
Barreiras locais de papel/contexto:

index.js:31351
````javascript
if (!isGroup) return reply("🕰️ Esse comando só funciona em grupos! Vem com a galera! �✨");
````

**Local:** [index.js:31349](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:31349>) até linha 31382.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'quando':
        try {
          if (!isGroup) return reply("🕰️ Esse comando só funciona em grupos! Vem com a galera! �✨");
          if (!isModoBn) return reply('❌ O modo brincadeira está dormindo nesse grupo! Acorda ele! 😴🎉');
          if (!q) return reply(`🔮 Me conta o que você quer que eu preveja! 🌠

📝 *Exemplos:*
• ${prefix}quando vou ficar rico
• ${prefix}quando vou encontrar o amor
• ${prefix}quando vou viajar
• ${prefix}quando vou ser famoso`);
          const tempos = [
            'hoje à noite 🌙', 'amanhã de manhã 🌅', 'na próxima semana 📅', 
            'no próximo mês 🌕', 'no próximo ano 🎆', 'em 2025 🚀',
            'quando você menos esperar ✨', 'em uma terça-feira chuvosa 🌧️',
            'depois do carnaval 🎡', 'nunca 😅', 'já aconteceu e você não viu 🤯',
            'numa sexta-feira 13 😈', 'quando os santos ajudarem 😇'
          ];
          const tempo = tempos[Math.floor(Math.random() * tempos.length)];
          const prefixos = [
            '🔮 Minha visão revela que', '✨ As energias indicam que', '🌠 Consultei as estrelas e',
            '💫 O universo sussurra que', '🧙‍♂️ Pelos poderes que me foram concedidos'
          ];
          const prefixo = prefixos[Math.floor(Math.random() * prefixos.length)];
          await reply(`${prefixo}...

�️ "${q}" vai acontecer: *${tempo}*!

${tempo.includes('nunca') ? '😂 Brincadeira! Nunca desista dos seus sonhos!' : '🍀 Boa sorte na espera!'}`);
        } catch (e) {
          console.error(e);
          await reply("🔮 Minha máquina do tempo pifou! Tenta de novo! ⏰�");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Math.floor`, `Math.random`, `tempo.includes`, `console.error`


# C0544 — !brincadeira

---
**Comando(s):** `!brincadeira`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:31385 — `reply`:

````javascript
reply('⚠️ Esse pedido só pode ser feito em grupos.')
````

Envio em index.js:31389 — `reply`:

````javascript
reply('❌ O modo brincadeira está desligado neste grupo.')
````

Envio em index.js:31393 — `reply`:

````javascript
reply('❌ Marque a pessoa que você quer chamar para uma brincadeira.')
````

Envio em index.js:31397 — `reply`:

````javascript
reply('❌ Você não pode enviar um pedido para você mesmo.')
````

Envio em index.js:31403 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              text: requestResult.message,
              mentions: requestResult.mentions
            }, { quoted: info })
````

Envio em index.js:31408 — `reply`:

````javascript
reply(requestResult.message)
````

Envio em index.js:31412 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
          text: requestResult.message,
          mentions: requestResult.mentions || [sender, menc_os2]
        })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 31400:
````javascript
requestResult = relationshipManager.createRequest('brincadeira', from, sender, menc_os2)
````



### Retorno de createRequest — [start/dados/src/funcs/utils/relationships.js:106](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/relationships.js:106>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 109:
````javascript
return { success: false, message: 'Tipo de pedido inválido.' };
````

Linha 115:
````javascript
return { success: false, message: 'Participantes inválidos.' };
````

Linha 118:
````javascript
return { success: false, message: 'Você não pode enviar um pedido para você mesmo.' };
````

Linha 124:
````javascript
return {
        success: false,
        message: `Já existe um pedido de ${config?.label?.toLowerCase() || 'relacionamento'} aguardando resposta neste grupo.`
      };
````

Linha 135:
````javascript
return {
        success: false,
        message: `❌ Você já está em ${currentConfig.inviteLabel} com @${partnerName}. Termine esse relacionamento primeiro!`,
        mentions: [requesterActivePair.partnerId]
      };
````

Linha 148:
````javascript
return {
        success: false,
        message: `❌ @${targetName} já está em ${currentConfig.inviteLabel} com @${partnerName}!`,
        mentions: [targetId, targetActivePair.partnerId]
      };
````

Linha 157:
````javascript
return { success: false, message: 'Não foi possível registrar o pedido.' };
````

Linha 164:
````javascript
return { success: false, message: validation.message };
````

Linha 183:
````javascript
return {
      success: true,
      message: this._buildInvitationMessage(request),
      mentions: [requesterId, targetId],
      request
    };
````

Montagem dos retornos:

Linha 107:
````javascript
normalizedType = this._normalizeType(type)
````

Linha 112:
````javascript
requester = this._normalizeId(requesterId)
````

Linha 113:
````javascript
target = this._normalizeId(targetId)
````

Linha 122:
````javascript
pending = this.pendingRequests.get(groupId)
````

Linha 123:
````javascript
config = TYPE_CONFIG[pending.type]
````

Linha 131:
````javascript
requesterActivePair = this.getActivePairForUser(requesterId)
````

Linha 133:
````javascript
partnerName = getUserName(requesterActivePair.partnerId)
````

Linha 134:
````javascript
currentConfig = TYPE_CONFIG[requesterActivePair.pair.status]
````

Linha 143:
````javascript
targetActivePair = this.getActivePairForUser(targetId)
````

Linha 145:
````javascript
partnerName = getUserName(targetActivePair.partnerId)
````

Linha 146:
````javascript
targetName = getUserName(targetId)
````

Linha 147:
````javascript
currentConfig = TYPE_CONFIG[targetActivePair.pair.status]
````

Linha 155:
````javascript
pairKey = this._getPairKey(requesterId, targetId)
````

Linha 160:
````javascript
data = this._loadData()
````

Linha 161:
````javascript
existingPair = data.pairs[pairKey]
````

Linha 162:
````javascript
validation = this._validateNewRequest(normalizedType, existingPair)
````

Linha 167:
````javascript
now = Date.now()
````

Linha 168:
````javascript
request = {
      id: `${groupId}:${now}`,
      type: normalizedType,
      groupId,
      requester,
      target,
      requesterRaw: requesterId,
      targetRaw: targetId,
      createdAt: now,
      expiresAt: now + REQUEST_TIMEOUT_MS,
      context
    }
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
31384: se (!isGroup)
31388: se (!isModoBn)
31392: se (!menc_os2)
31396: se (menc_os2 === sender)
31401: se (!requestResult.success)
31402: se (requestResult.mentions && requestResult.mentions.length > 0)
````
Barreiras locais de papel/contexto:

index.js:31384
````javascript
if (!isGroup) {
          await reply('⚠️ Esse pedido só pode ser feito em grupos.');
          break;
        }
````

**Local:** [index.js:31383](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:31383>) até linha 31417.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'brincadeira': {
        if (!isGroup) {
          await reply('⚠️ Esse pedido só pode ser feito em grupos.');
          break;
        }
        if (!isModoBn) {
          await reply('❌ O modo brincadeira está desligado neste grupo.');
          break;
        }
        if (!menc_os2) {
          await reply('❌ Marque a pessoa que você quer chamar para uma brincadeira.');
          break;
        }
        if (menc_os2 === sender) {
          await reply('❌ Você não pode enviar um pedido para você mesmo.');
          break;
        }
        const requestResult = relationshipManager.createRequest('brincadeira', from, sender, menc_os2);
        if (!requestResult.success) {
          if (requestResult.mentions && requestResult.mentions.length > 0) {
            await nazu.sendMessage(from, {
              text: requestResult.message,
              mentions: requestResult.mentions
            }, { quoted: info });
          } else {
            await reply(requestResult.message);
          }
          break;
        }
        await nazu.sendMessage(from, {
          text: requestResult.message,
          mentions: requestResult.mentions || [sender, menc_os2]
        });
        break;
      }
````

### Funções vinculadas

- [createRequest — start/dados/src/funcs/utils/relationships.js:106](../funcoes/F01030.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)


# C0545 — !namoro

---
**Comando(s):** `!namoro` / `!namorar`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:31421 — `reply`:

````javascript
reply('⚠️ Esse pedido só pode ser feito em grupos.')
````

Envio em index.js:31425 — `reply`:

````javascript
reply('❌ O modo brincadeira está desligado neste grupo.')
````

Envio em index.js:31429 — `reply`:

````javascript
reply('❌ Marque a pessoa que você quer pedir em namoro.')
````

Envio em index.js:31433 — `reply`:

````javascript
reply('❌ Você não pode enviar um pedido para você mesmo.')
````

Envio em index.js:31439 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              text: requestResult.message,
              mentions: requestResult.mentions
            }, { quoted: info })
````

Envio em index.js:31444 — `reply`:

````javascript
reply(requestResult.message)
````

Envio em index.js:31448 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
          text: requestResult.message,
          mentions: requestResult.mentions || [sender, menc_os2]
        })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 31436:
````javascript
requestResult = relationshipManager.createRequest('namoro', from, sender, menc_os2)
````



### Retorno de createRequest — [start/dados/src/funcs/utils/relationships.js:106](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/relationships.js:106>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 109:
````javascript
return { success: false, message: 'Tipo de pedido inválido.' };
````

Linha 115:
````javascript
return { success: false, message: 'Participantes inválidos.' };
````

Linha 118:
````javascript
return { success: false, message: 'Você não pode enviar um pedido para você mesmo.' };
````

Linha 124:
````javascript
return {
        success: false,
        message: `Já existe um pedido de ${config?.label?.toLowerCase() || 'relacionamento'} aguardando resposta neste grupo.`
      };
````

Linha 135:
````javascript
return {
        success: false,
        message: `❌ Você já está em ${currentConfig.inviteLabel} com @${partnerName}. Termine esse relacionamento primeiro!`,
        mentions: [requesterActivePair.partnerId]
      };
````

Linha 148:
````javascript
return {
        success: false,
        message: `❌ @${targetName} já está em ${currentConfig.inviteLabel} com @${partnerName}!`,
        mentions: [targetId, targetActivePair.partnerId]
      };
````

Linha 157:
````javascript
return { success: false, message: 'Não foi possível registrar o pedido.' };
````

Linha 164:
````javascript
return { success: false, message: validation.message };
````

Linha 183:
````javascript
return {
      success: true,
      message: this._buildInvitationMessage(request),
      mentions: [requesterId, targetId],
      request
    };
````

Montagem dos retornos:

Linha 107:
````javascript
normalizedType = this._normalizeType(type)
````

Linha 112:
````javascript
requester = this._normalizeId(requesterId)
````

Linha 113:
````javascript
target = this._normalizeId(targetId)
````

Linha 122:
````javascript
pending = this.pendingRequests.get(groupId)
````

Linha 123:
````javascript
config = TYPE_CONFIG[pending.type]
````

Linha 131:
````javascript
requesterActivePair = this.getActivePairForUser(requesterId)
````

Linha 133:
````javascript
partnerName = getUserName(requesterActivePair.partnerId)
````

Linha 134:
````javascript
currentConfig = TYPE_CONFIG[requesterActivePair.pair.status]
````

Linha 143:
````javascript
targetActivePair = this.getActivePairForUser(targetId)
````

Linha 145:
````javascript
partnerName = getUserName(targetActivePair.partnerId)
````

Linha 146:
````javascript
targetName = getUserName(targetId)
````

Linha 147:
````javascript
currentConfig = TYPE_CONFIG[targetActivePair.pair.status]
````

Linha 155:
````javascript
pairKey = this._getPairKey(requesterId, targetId)
````

Linha 160:
````javascript
data = this._loadData()
````

Linha 161:
````javascript
existingPair = data.pairs[pairKey]
````

Linha 162:
````javascript
validation = this._validateNewRequest(normalizedType, existingPair)
````

Linha 167:
````javascript
now = Date.now()
````

Linha 168:
````javascript
request = {
      id: `${groupId}:${now}`,
      type: normalizedType,
      groupId,
      requester,
      target,
      requesterRaw: requesterId,
      targetRaw: targetId,
      createdAt: now,
      expiresAt: now + REQUEST_TIMEOUT_MS,
      context
    }
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
31420: se (!isGroup)
31424: se (!isModoBn)
31428: se (!menc_os2)
31432: se (menc_os2 === sender)
31437: se (!requestResult.success)
31438: se (requestResult.mentions && requestResult.mentions.length > 0)
````
Barreiras locais de papel/contexto:

index.js:31420
````javascript
if (!isGroup) {
          await reply('⚠️ Esse pedido só pode ser feito em grupos.');
          break;
        }
````

**Local:** [index.js:31418](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:31418>) até linha 31453.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'namoro':
      case 'namorar': {
        if (!isGroup) {
          await reply('⚠️ Esse pedido só pode ser feito em grupos.');
          break;
        }
        if (!isModoBn) {
          await reply('❌ O modo brincadeira está desligado neste grupo.');
          break;
        }
        if (!menc_os2) {
          await reply('❌ Marque a pessoa que você quer pedir em namoro.');
          break;
        }
        if (menc_os2 === sender) {
          await reply('❌ Você não pode enviar um pedido para você mesmo.');
          break;
        }
        const requestResult = relationshipManager.createRequest('namoro', from, sender, menc_os2);
        if (!requestResult.success) {
          if (requestResult.mentions && requestResult.mentions.length > 0) {
            await nazu.sendMessage(from, {
              text: requestResult.message,
              mentions: requestResult.mentions
            }, { quoted: info });
          } else {
            await reply(requestResult.message);
          }
          break;
        }
        await nazu.sendMessage(from, {
          text: requestResult.message,
          mentions: requestResult.mentions || [sender, menc_os2]
        });
        break;
      }
````

### Funções vinculadas

- [createRequest — start/dados/src/funcs/utils/relationships.js:106](../funcoes/F01030.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)


# C0546 — !casamento

---
**Comando(s):** `!casamento` / `!casar`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:31457 — `reply`:

````javascript
reply('⚠️ Esse pedido só pode ser feito em grupos.')
````

Envio em index.js:31461 — `reply`:

````javascript
reply('❌ O modo brincadeira está desligado neste grupo.')
````

Envio em index.js:31465 — `reply`:

````javascript
reply('❌ Marque a pessoa que você quer pedir em casamento.')
````

Envio em index.js:31469 — `reply`:

````javascript
reply('❌ Você não pode enviar um pedido para você mesmo.')
````

Envio em index.js:31475 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              text: requestResult.message,
              mentions: requestResult.mentions
            }, { quoted: info })
````

Envio em index.js:31480 — `reply`:

````javascript
reply(requestResult.message)
````

Envio em index.js:31484 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
          text: requestResult.message,
          mentions: requestResult.mentions || [sender, menc_os2]
        })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 31472:
````javascript
requestResult = relationshipManager.createRequest('casamento', from, sender, menc_os2)
````



### Retorno de createRequest — [start/dados/src/funcs/utils/relationships.js:106](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/relationships.js:106>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 109:
````javascript
return { success: false, message: 'Tipo de pedido inválido.' };
````

Linha 115:
````javascript
return { success: false, message: 'Participantes inválidos.' };
````

Linha 118:
````javascript
return { success: false, message: 'Você não pode enviar um pedido para você mesmo.' };
````

Linha 124:
````javascript
return {
        success: false,
        message: `Já existe um pedido de ${config?.label?.toLowerCase() || 'relacionamento'} aguardando resposta neste grupo.`
      };
````

Linha 135:
````javascript
return {
        success: false,
        message: `❌ Você já está em ${currentConfig.inviteLabel} com @${partnerName}. Termine esse relacionamento primeiro!`,
        mentions: [requesterActivePair.partnerId]
      };
````

Linha 148:
````javascript
return {
        success: false,
        message: `❌ @${targetName} já está em ${currentConfig.inviteLabel} com @${partnerName}!`,
        mentions: [targetId, targetActivePair.partnerId]
      };
````

Linha 157:
````javascript
return { success: false, message: 'Não foi possível registrar o pedido.' };
````

Linha 164:
````javascript
return { success: false, message: validation.message };
````

Linha 183:
````javascript
return {
      success: true,
      message: this._buildInvitationMessage(request),
      mentions: [requesterId, targetId],
      request
    };
````

Montagem dos retornos:

Linha 107:
````javascript
normalizedType = this._normalizeType(type)
````

Linha 112:
````javascript
requester = this._normalizeId(requesterId)
````

Linha 113:
````javascript
target = this._normalizeId(targetId)
````

Linha 122:
````javascript
pending = this.pendingRequests.get(groupId)
````

Linha 123:
````javascript
config = TYPE_CONFIG[pending.type]
````

Linha 131:
````javascript
requesterActivePair = this.getActivePairForUser(requesterId)
````

Linha 133:
````javascript
partnerName = getUserName(requesterActivePair.partnerId)
````

Linha 134:
````javascript
currentConfig = TYPE_CONFIG[requesterActivePair.pair.status]
````

Linha 143:
````javascript
targetActivePair = this.getActivePairForUser(targetId)
````

Linha 145:
````javascript
partnerName = getUserName(targetActivePair.partnerId)
````

Linha 146:
````javascript
targetName = getUserName(targetId)
````

Linha 147:
````javascript
currentConfig = TYPE_CONFIG[targetActivePair.pair.status]
````

Linha 155:
````javascript
pairKey = this._getPairKey(requesterId, targetId)
````

Linha 160:
````javascript
data = this._loadData()
````

Linha 161:
````javascript
existingPair = data.pairs[pairKey]
````

Linha 162:
````javascript
validation = this._validateNewRequest(normalizedType, existingPair)
````

Linha 167:
````javascript
now = Date.now()
````

Linha 168:
````javascript
request = {
      id: `${groupId}:${now}`,
      type: normalizedType,
      groupId,
      requester,
      target,
      requesterRaw: requesterId,
      targetRaw: targetId,
      createdAt: now,
      expiresAt: now + REQUEST_TIMEOUT_MS,
      context
    }
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
31456: se (!isGroup)
31460: se (!isModoBn)
31464: se (!menc_os2)
31468: se (menc_os2 === sender)
31473: se (!requestResult.success)
31474: se (requestResult.mentions && requestResult.mentions.length > 0)
````
Barreiras locais de papel/contexto:

index.js:31456
````javascript
if (!isGroup) {
          await reply('⚠️ Esse pedido só pode ser feito em grupos.');
          break;
        }
````

**Local:** [index.js:31454](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:31454>) até linha 31489.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'casamento':
      case 'casar': {
        if (!isGroup) {
          await reply('⚠️ Esse pedido só pode ser feito em grupos.');
          break;
        }
        if (!isModoBn) {
          await reply('❌ O modo brincadeira está desligado neste grupo.');
          break;
        }
        if (!menc_os2) {
          await reply('❌ Marque a pessoa que você quer pedir em casamento.');
          break;
        }
        if (menc_os2 === sender) {
          await reply('❌ Você não pode enviar um pedido para você mesmo.');
          break;
        }
        const requestResult = relationshipManager.createRequest('casamento', from, sender, menc_os2);
        if (!requestResult.success) {
          if (requestResult.mentions && requestResult.mentions.length > 0) {
            await nazu.sendMessage(from, {
              text: requestResult.message,
              mentions: requestResult.mentions
            }, { quoted: info });
          } else {
            await reply(requestResult.message);
          }
          break;
        }
        await nazu.sendMessage(from, {
          text: requestResult.message,
          mentions: requestResult.mentions || [sender, menc_os2]
        });
        break;
      }
````

### Funções vinculadas

- [createRequest — start/dados/src/funcs/utils/relationships.js:106](../funcoes/F01030.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)


# C0547 — !relacionamento

---
**Comando(s):** `!relacionamento`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:31505 — `reply`:

````javascript
reply('❌ Você não marcou ninguém e não possui relacionamento ativo no momento.')
````

Envio em index.js:31512 — `reply`:

````javascript
reply('❌ Selecione pessoas diferentes para consultar.')
````

Envio em index.js:31518 — `reply`:

````javascript
reply(summary.message)
````

Envio em index.js:31522 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
          text: summary.message,
          mentions: summary.mentions || [userOne, userTwo]
        }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 31492:
````javascript
userOne = null
````

Linha 31493:
````javascript
userTwo = null
````

Linha 31498:
````javascript
userOne = sender
````

Linha 31499:
````javascript
userTwo = menc_os2
````

Linha 31503:
````javascript
activePair = relationshipManager.getActivePairForUser(sender)
````

Linha 31508:
````javascript
userOne = sender
````

Linha 31509:
````javascript
userTwo = activePair.partnerId
````

Linha 31516:
````javascript
summary = relationshipManager.getRelationshipSummary(userOne, userTwo)
````



### Retorno de getActivePairForUser — [start/dados/src/funcs/utils/relationships.js:573](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/relationships.js:573>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 588:
````javascript
return {
        key,
        pair,
        partnerId,
        userId: pair.users[index]
      };
````

Montagem dos retornos:

Linha 574:
````javascript
normalized = this._normalizeId(userId)
````

Linha 580:
````javascript
users = pair.users.map(u => this._normalizeId(u))
````

Linha 581:
````javascript
index = users.indexOf(normalized)
````

Linha 584:
````javascript
partnerIndex = index === 0 ? 1 : 0
````

Linha 585:
````javascript
partnerId = pair.users[partnerIndex]
````

### Retorno de getRelationshipSummary — [start/dados/src/funcs/utils/relationships.js:495](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/relationships.js:495>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return {
        success: false,
        message: 'Não foi possível identificar essa dupla.'
      };
````

Linha 507:
````javascript
return {
        success: false,
        message: 'Nenhum relacionamento ativo registrado entre essas pessoas.'
      };
````

Linha 545:
````javascript
return `${config.emoji} ${config.label}: ${formatted || 'data desconhecida'}${duration ? ` (há ${duration})` : ''}`;
````

Linha 566:
````javascript
return {
      success: true,
      message: lines.join('\n'),
      mentions: [userA, userB]
    };
````

Montagem dos retornos:

Linha 496:
````javascript
key = this._getPairKey(userA, userB)
````

Linha 504:
````javascript
data = this._loadData()
````

Linha 505:
````javascript
pair = data.pairs[key]
````

Linha 513:
````javascript
partnerA = getUserName(userA)
````

Linha 514:
````javascript
partnerB = getUserName(userB)
````

Linha 515:
````javascript
lines = [
      '💞 *RELACIONAMENTO*',
      '',
      `👥 Parceiros: @${partnerA} & @${partnerB}`
    ]
````

Linha 525:
````javascript
statusSince = pair.stages?.[pair.status]?.since
````

Linha 527:
````javascript
formatted = this._formatDate(statusSince)
````

Linha 528:
````javascript
sinceTimestamp = Date.parse(statusSince)
````

Linha 529:
````javascript
duration = Number.isNaN(sinceTimestamp) ? null : this._formatDuration(Date.now() - sinceTimestamp)
````

Linha 540:
````javascript
config = TYPE_CONFIG[stage]
````

Linha 541:
````javascript
since = pair.stages[stage].since
````

Linha 542:
````javascript
formatted = this._formatDate(since)
````

Linha 543:
````javascript
sinceTimestamp = Date.parse(since)
````

Linha 544:
````javascript
duration = Number.isNaN(sinceTimestamp) ? null : this._formatDuration(Date.now() - sinceTimestamp)
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
31495: se (mentionedList.length >= 2)
31497: se (menc_os2)
31502: se (!userOne || !userTwo)
31504: se (!activePair)
31511: se (userOne === userTwo)
31517: se (!summary.success)
````

**Local:** [index.js:31490](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:31490>) até linha 31527.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'relacionamento': {
        const mentionedList = Array.isArray(menc_jid2) ? menc_jid2 : [];
        let userOne = null;
        let userTwo = null;

        if (mentionedList.length >= 2) {
          [userOne, userTwo] = mentionedList;
        } else if (menc_os2) {
          userOne = sender;
          userTwo = menc_os2;
        }

        if (!userOne || !userTwo) {
          const activePair = relationshipManager.getActivePairForUser(sender);
          if (!activePair) {
            await reply('❌ Você não marcou ninguém e não possui relacionamento ativo no momento.');
            break;
          }
          userOne = sender;
          userTwo = activePair.partnerId;
        }
        if (userOne === userTwo) {
          await reply('❌ Selecione pessoas diferentes para consultar.');
          break;
        }

        const summary = relationshipManager.getRelationshipSummary(userOne, userTwo);
        if (!summary.success) {
          await reply(summary.message);
          break;
        }

        await nazu.sendMessage(from, {
          text: summary.message,
          mentions: summary.mentions || [userOne, userTwo]
        }, { quoted: info });
        break;
      }
````

### Funções vinculadas

- [getActivePairForUser — start/dados/src/funcs/utils/relationships.js:573](../funcoes/F01038.md)
- [getRelationshipSummary — start/dados/src/funcs/utils/relationships.js:495](../funcoes/F01037.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Array.isArray`


# C0548 — !casais

---
**Comando(s):** `!casais` / `!couples` / `!listacasais`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:31533 — `reply`:

````javascript
reply('⚠️ Este comando só pode ser usado em grupos.')
````

Envio em index.js:31545 — `reply`:

````javascript
reply('💔 Não há casais neste grupo ainda!\n\n💡 Use ' + prefix + 'casar @pessoa para se casar!')
````

Envio em index.js:31565 — `sendMessage`:

````javascript
nazu.sendMessage(from, { text, mentions }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 31537:
````javascript
allRelationships = relationshipManager.getAllRelationships ? relationshipManager.getAllRelationships() : []
````

Linha 31538:
````javascript
groupCouples = allRelationships.filter(rel => 
          rel.type === 'casamento' && 
          AllgroupMembers.includes(rel.user1) && 
          AllgroupMembers.includes(rel.user2)
        )
````

Linha 31549:
````javascript
text = `╭━━━⊱ 💕 *CASAIS DO GRUPO* ⊱━━━╮\n│\n`
````

Linha 31550:
````javascript
mentions = []
````

Linha 31553:
````javascript
user1Name = couple.user1.split('@')[0]
````

Linha 31554:
````javascript
user2Name = couple.user2.split('@')[0]
````

Linha 31555:
````javascript
startDate = couple.startDate ? new Date(couple.startDate).toLocaleDateString('pt-BR') : 'N/A'
````

Linha 31557:
````javascript
text += `│ ${i + 1}. @${user1Name} 💍 @${user2Name}\n`
````

Linha 31558:
````javascript
text += `│    📅 Desde: ${startDate}\n│\n`
````

Linha 31562:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━━━╯\n`
````

Linha 31563:
````javascript
text += `\n💕 Total: ${groupCouples.length} casal(is)`
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
31532: se (!isGroup)
31544: se (groupCouples.length === 0)
````
Barreiras locais de papel/contexto:

index.js:31532
````javascript
if (!isGroup) {
          await reply('⚠️ Este comando só pode ser usado em grupos.');
          break;
        }
````

**Local:** [index.js:31529](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:31529>) até linha 31567.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'casais':
      case 'couples':
      case 'listacasais': {
        if (!isGroup) {
          await reply('⚠️ Este comando só pode ser usado em grupos.');
          break;
        }
        
        const allRelationships = relationshipManager.getAllRelationships ? relationshipManager.getAllRelationships() : [];
        const groupCouples = allRelationships.filter(rel => 
          rel.type === 'casamento' && 
          AllgroupMembers.includes(rel.user1) && 
          AllgroupMembers.includes(rel.user2)
        );
        
        if (groupCouples.length === 0) {
          await reply('💔 Não há casais neste grupo ainda!\n\n💡 Use ' + prefix + 'casar @pessoa para se casar!');
          break;
        }
        
        let text = `╭━━━⊱ 💕 *CASAIS DO GRUPO* ⊱━━━╮\n│\n`;
        const mentions = [];
        
        groupCouples.forEach((couple, i) => {
          const user1Name = couple.user1.split('@')[0];
          const user2Name = couple.user2.split('@')[0];
          const startDate = couple.startDate ? new Date(couple.startDate).toLocaleDateString('pt-BR') : 'N/A';
          
          text += `│ ${i + 1}. @${user1Name} 💍 @${user2Name}\n`;
          text += `│    📅 Desde: ${startDate}\n│\n`;
          mentions.push(couple.user1, couple.user2);
        });
        
        text += `╰━━━━━━━━━━━━━━━━━━━━━━╯\n`;
        text += `\n💕 Total: ${groupCouples.length} casal(is)`;
        
        await nazu.sendMessage(from, { text, mentions }, { quoted: info });
        break;
      }
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`relationshipManager.getAllRelationships`, `allRelationships.filter`, `AllgroupMembers.includes`, `groupCouples.forEach`, `couple.user1.split`, `couple.user2.split`, `new Date(couple.startDate).toLocaleDateString`, `mentions.push`


# C0549 — !divorciar

---
**Comando(s):** `!divorciar` / `!divorcio` / `!terminar` / `!termino` / `!terminarelacionamento`

**Permissão:** Condicional — Jogador / Admin do grupo / Somente dono.

Há barreiras condicionais. As condições literais abaixo, incluindo subações, são a autoridade; não são equivalentes a uma única permissão.

**Resposta:**

Envio em index.js:31575 — `reply`:

````javascript
reply('⚠️ Esse comando só pode ser usado em grupos.')
````

Envio em index.js:31591 — `reply`:

````javascript
reply('❌ Você não marcou ninguém e não possui relacionamento ativo para encerrar.')
````

Envio em index.js:31599 — `reply`:

````javascript
reply('❌ Informe o casal que deseja encerrar.')
````

Envio em index.js:31604 — `reply`:

````javascript
reply('❌ Selecione pessoas diferentes para encerrar o relacionamento.')
````

Envio em index.js:31611 — `reply`:

````javascript
reply('🚫 Apenas os envolvidos ou um administrador podem encerrar o relacionamento de terceiros.')
````

Envio em index.js:31617 — `reply`:

````javascript
reply(endResult.message)
````

Envio em index.js:31621 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
          text: endResult.message,
          mentions: endResult.mentions || participants
        })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 31580:
````javascript
userOne = null
````

Linha 31581:
````javascript
userTwo = null
````

Linha 31586:
````javascript
userOne = sender
````

Linha 31587:
````javascript
userTwo = menc_os2
````

Linha 31589:
````javascript
activePair = relationshipManager.getActivePairForUser(sender)
````

Linha 31594:
````javascript
userOne = sender
````

Linha 31595:
````javascript
userTwo = activePair.partnerId
````

Linha 31608:
````javascript
participants = [userOne, userTwo]
````

Linha 31615:
````javascript
endResult = relationshipManager.endRelationship(userOne, userTwo, sender)
````



### Retorno de getActivePairForUser — [start/dados/src/funcs/utils/relationships.js:573](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/relationships.js:573>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 588:
````javascript
return {
        key,
        pair,
        partnerId,
        userId: pair.users[index]
      };
````

Montagem dos retornos:

Linha 574:
````javascript
normalized = this._normalizeId(userId)
````

Linha 580:
````javascript
users = pair.users.map(u => this._normalizeId(u))
````

Linha 581:
````javascript
index = users.indexOf(normalized)
````

Linha 584:
````javascript
partnerIndex = index === 0 ? 1 : 0
````

Linha 585:
````javascript
partnerId = pair.users[partnerIndex]
````

### Retorno de endRelationship — [start/dados/src/funcs/utils/relationships.js:599](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/relationships.js:599>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 602:
````javascript
return {
        success: false,
        message: '❌ Não foi possível identificar essa dupla.'
      };
````

Linha 611:
````javascript
return {
        success: false,
        message: '❌ Não existe um relacionamento ativo entre essas pessoas.'
      };
````

Linha 667:
````javascript
return {
      success: true,
      message: lines.join('\n'),
      mentions: Array.from(new Set([userA, userB, triggeredBy].filter(Boolean)))
    };
````

Montagem dos retornos:

Linha 600:
````javascript
key = this._getPairKey(userA, userB)
````

Linha 608:
````javascript
data = this._loadData()
````

Linha 609:
````javascript
pair = data.pairs[key]
````

Linha 617:
````javascript
status = pair.status
````

Linha 618:
````javascript
config = TYPE_CONFIG[status]
````

Linha 651:
````javascript
lines = [
      '💔 *Relacionamento encerrado!*',
      '',
      `${config.emoji} Status encerrado: ${config.label}`
    ]
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
31574: se (!isGroup)
31583: se (mentionedList.length >= 2)
31585: se (menc_os2)
31590: se (!activePair)
31598: se (!userOne || !userTwo)
31603: se (userOne === userTwo)
31610: se (!isParticipant && !isGroupAdmin && !isOwner)
31616: se (!endResult.success)
````
Barreiras locais de papel/contexto:

index.js:31574
````javascript
if (!isGroup) {
          await reply('⚠️ Esse comando só pode ser usado em grupos.');
          break;
        }
````

index.js:31610
````javascript
if (!isParticipant && !isGroupAdmin && !isOwner) {
          await reply('🚫 Apenas os envolvidos ou um administrador podem encerrar o relacionamento de terceiros.');
          break;
        }
````

**Local:** [index.js:31569](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:31569>) até linha 31626.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'divorciar':
      case 'divorcio':
      case 'terminar':
      case 'termino':
      case 'terminarelacionamento': {
        if (!isGroup) {
          await reply('⚠️ Esse comando só pode ser usado em grupos.');
          break;
        }

        const mentionedList = Array.isArray(menc_jid2) ? menc_jid2 : [];
        let userOne = null;
        let userTwo = null;

        if (mentionedList.length >= 2) {
          [userOne, userTwo] = mentionedList;
        } else if (menc_os2) {
          userOne = sender;
          userTwo = menc_os2;
        } else {
          const activePair = relationshipManager.getActivePairForUser(sender);
          if (!activePair) {
            await reply('❌ Você não marcou ninguém e não possui relacionamento ativo para encerrar.');
            break;
          }
          userOne = sender;
          userTwo = activePair.partnerId;
        }

        if (!userOne || !userTwo) {
          await reply('❌ Informe o casal que deseja encerrar.');
          break;
        }

        if (userOne === userTwo) {
          await reply('❌ Selecione pessoas diferentes para encerrar o relacionamento.');
          break;
        }

        const participants = [userOne, userTwo];
        const isParticipant = participants.includes(sender);
        if (!isParticipant && !isGroupAdmin && !isOwner) {
          await reply('🚫 Apenas os envolvidos ou um administrador podem encerrar o relacionamento de terceiros.');
          break;
        }

        const endResult = relationshipManager.endRelationship(userOne, userTwo, sender);
        if (!endResult.success) {
          await reply(endResult.message);
          break;
        }

        await nazu.sendMessage(from, {
          text: endResult.message,
          mentions: endResult.mentions || participants
        });
        break;
      }
````

### Funções vinculadas

- [getActivePairForUser — start/dados/src/funcs/utils/relationships.js:573](../funcoes/F01038.md)
- [endRelationship — start/dados/src/funcs/utils/relationships.js:599](../funcoes/F01039.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Array.isArray`, `participants.includes`


# C0550 — !trair

---
**Comando(s):** `!trair` / `!traicao`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:31631 — `reply`:

````javascript
reply('⚠️ Esse comando só pode ser usado em grupos.')
````

Envio em index.js:31635 — `reply`:

````javascript
reply('❌ O modo brincadeira não está ativo nesse grupo.')
````

Envio em index.js:31640 — `reply`:

````javascript
reply('❌ Você precisa marcar alguém para trair! Exemplo: ' + groupPrefix + 'trair @pessoa')
````

Envio em index.js:31645 — `reply`:

````javascript
reply('❌ Você não pode trair a si mesmo... isso não faz sentido! 🤨')
````

Envio em index.js:31652 — `reply`:

````javascript
reply(betrayalResult.message, { mentions: betrayalResult.mentions || [] })
````

Envio em index.js:31656 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
          text: betrayalResult.message,
          mentions: betrayalResult.mentions || [sender, menc_os2]
        })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 31650:
````javascript
betrayalResult = relationshipManager.createBetrayalRequest(sender, menc_os2, from, groupPrefix)
````



### Retorno de createBetrayalRequest — [start/dados/src/funcs/utils/relationships.js:743](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/relationships.js:743>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 747:
````javascript
return {
        success: false,
        message: '❌ Você não está em um relacionamento ativo!',
        mentions: []
      };
````

Linha 758:
````javascript
return {
        success: false,
        message: '❌ Você não pode trair seu parceiro com ele mesmo!',
        mentions: [partnerId]
      };
````

Linha 767:
````javascript
return {
        success: false,
        message: '❌ Você não pode trair a si mesmo!',
        mentions: []
      };
````

Linha 777:
````javascript
return {
          success: false,
          message: '⏳ Já existe um pedido de traição aguardando resposta neste grupo.',
          mentions: []
        };
````

Linha 804:
````javascript
return {
      success: true,
      message: `😈 *PROPOSTA DE TRAIÇÃO*\n\n@${traitorName} quer trair @${victimName} com você, @${targetName}!\n\n✅ Aceitar: "sim"\n❌ Recusar: "não"\n\n⏳ Expira em ${this._formatDuration(REQUEST_TIMEOUT_MS)}.`,
      mentions: [userId, targetId, partnerId]
    };
````

Montagem dos retornos:

Linha 744:
````javascript
userActivePair = this.getActivePairForUser(userId)
````

Linha 754:
````javascript
partnerId = userActivePair.partnerId
````

Linha 800:
````javascript
traitorName = getUserName(userId)
````

Linha 801:
````javascript
targetName = getUserName(targetId)
````

Linha 802:
````javascript
victimName = getUserName(partnerId)
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
31630: se (!isGroup)
31634: se (!isModoBn)
31639: se (!menc_os2)
31644: se (menc_os2 === sender)
31651: se (!betrayalResult.success)
````
Barreiras locais de papel/contexto:

index.js:31630
````javascript
if (!isGroup) {
          await reply('⚠️ Esse comando só pode ser usado em grupos.');
          break;
        }
````

**Local:** [index.js:31628](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:31628>) até linha 31661.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'trair':
      case 'traicao': {
        if (!isGroup) {
          await reply('⚠️ Esse comando só pode ser usado em grupos.');
          break;
        }
        if (!isModoBn) {
          await reply('❌ O modo brincadeira não está ativo nesse grupo.');
          break;
        }

        if (!menc_os2) {
          await reply('❌ Você precisa marcar alguém para trair! Exemplo: ' + groupPrefix + 'trair @pessoa');
          break;
        }

        if (menc_os2 === sender) {
          await reply('❌ Você não pode trair a si mesmo... isso não faz sentido! 🤨');
          break;
        }

        // Cria pedido de traição (precisa ser aceito pelo alvo)
        const betrayalResult = relationshipManager.createBetrayalRequest(sender, menc_os2, from, groupPrefix);
        if (!betrayalResult.success) {
          await reply(betrayalResult.message, { mentions: betrayalResult.mentions || [] });
          break;
        }

        await nazu.sendMessage(from, {
          text: betrayalResult.message,
          mentions: betrayalResult.mentions || [sender, menc_os2]
        });
        break;
      }
````

### Funções vinculadas

- [createBetrayalRequest — start/dados/src/funcs/utils/relationships.js:743](../funcoes/F01043.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
