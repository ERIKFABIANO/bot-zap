# Catálogo — C0351 a C0400

Parte do inventário estático. Consulte README e REGRAS-GLOBAIS antes de interpretar permissões e condições.

# C0351 — !setitemicon

---
**Comando(s):** `!setitemicon` / `!seticoneitem` / `!setitem`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````


**Resposta:**

Envio em index.js:23932 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono")
````

Envio em index.js:23933 — `reply`:

````javascript
reply(`Uso: ${prefix + command} <emoji/texto>\n\nExemplo: ${prefix + command} •.̇𖥨֗🍓⭟`)
````

Envio em index.js:23939 — `reply`:

````javascript
reply(`✅ Ícone dos itens do menu definido como: ${q}`)
````

Envio em index.js:23941 — `reply`:

````javascript
reply("❌ Erro ao salvar configurações do design do menu.")
````

Envio em index.js:23945 — `reply`:

````javascript
reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes! 🥺")
````



### Retorno de loadMenuDesign — [start/dados/src/utils/database.js:2771](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2771>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 2776:
````javascript
return {
        header: `╭┈⊰ 🌸 『 *{botName}* 』\n┊Olá, {userName}!\n╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯`,
        menuTopBorder: "╭┈",
        bottomBorder: "╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯",
        menuTitleIcon: "🍧ฺꕸ▸",
        menuItemIcon: "•.̇𖥨֗🍓⭟",
        separatorIcon: "❁",
        middleBorder: "┊"
      };
````

Linha 2788:
````javascript
return {
      header: `╭┈⊰ 🌸 『 *{botName}* 』\n┊Olá, {userName}!\n╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯`,
      menuTopBorder: "╭┈",
      bottomBorder: "╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯",
      menuTitleIcon: "🍧ฺꕸ▸",
      menuItemIcon: "•.̇𖥨֗🍓⭟",
      separatorIcon: "❁",
      middleBorder: "┊"
    };
````

### Retorno de saveMenuDesign — [start/dados/src/utils/database.js:2800](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2800>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23932: se (!isOwner)
23933: se (!q)
23938: se (saveMenuDesign(currentDesign))
````
Barreiras locais de papel/contexto:

index.js:23932
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````

**Local:** [index.js:23928](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23928>) até linha 23947.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'setitemicon':
      case 'seticoneitem':
      case 'setitem':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono");
          if (!q) return reply(`Uso: ${prefix + command} <emoji/texto>\n\nExemplo: ${prefix + command} •.̇𖥨֗🍓⭟`);
          
          const currentDesign = loadMenuDesign();
          currentDesign.menuItemIcon = q;
          
          if (saveMenuDesign(currentDesign)) {
            await reply(`✅ Ícone dos itens do menu definido como: ${q}`);
          } else {
            await reply("❌ Erro ao salvar configurações do design do menu.");
          }
        } catch (e) {
          console.error(e);
          await reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes! 🥺");
        }
        break;
````

### Funções vinculadas

- [loadMenuDesign — start/dados/src/utils/database.js:2771](../funcoes/F01338.md)
- [saveMenuDesign — start/dados/src/utils/database.js:2800](../funcoes/F01339.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0352 — !setseparador

---
**Comando(s):** `!setseparador` / `!setseparatoricon` / `!seticoneseparador`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````


**Resposta:**

Envio em index.js:23953 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono")
````

Envio em index.js:23954 — `reply`:

````javascript
reply(`Uso: ${prefix + command} <emoji/texto>\n\nExemplo: ${prefix + command} ❁`)
````

Envio em index.js:23960 — `reply`:

````javascript
reply(`✅ Ícone separador do menu definido como: ${q}`)
````

Envio em index.js:23962 — `reply`:

````javascript
reply("❌ Erro ao salvar configurações do design do menu.")
````

Envio em index.js:23966 — `reply`:

````javascript
reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes! 🥺")
````



### Retorno de loadMenuDesign — [start/dados/src/utils/database.js:2771](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2771>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 2776:
````javascript
return {
        header: `╭┈⊰ 🌸 『 *{botName}* 』\n┊Olá, {userName}!\n╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯`,
        menuTopBorder: "╭┈",
        bottomBorder: "╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯",
        menuTitleIcon: "🍧ฺꕸ▸",
        menuItemIcon: "•.̇𖥨֗🍓⭟",
        separatorIcon: "❁",
        middleBorder: "┊"
      };
````

Linha 2788:
````javascript
return {
      header: `╭┈⊰ 🌸 『 *{botName}* 』\n┊Olá, {userName}!\n╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯`,
      menuTopBorder: "╭┈",
      bottomBorder: "╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯",
      menuTitleIcon: "🍧ฺꕸ▸",
      menuItemIcon: "•.̇𖥨֗🍓⭟",
      separatorIcon: "❁",
      middleBorder: "┊"
    };
````

### Retorno de saveMenuDesign — [start/dados/src/utils/database.js:2800](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2800>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23953: se (!isOwner)
23954: se (!q)
23959: se (saveMenuDesign(currentDesign))
````
Barreiras locais de papel/contexto:

index.js:23953
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````

**Local:** [index.js:23949](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23949>) até linha 23968.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'setseparador':
      case 'setseparatoricon':
      case 'seticoneseparador':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono");
          if (!q) return reply(`Uso: ${prefix + command} <emoji/texto>\n\nExemplo: ${prefix + command} ❁`);
          
          const currentDesign = loadMenuDesign();
          currentDesign.separatorIcon = q;
          
          if (saveMenuDesign(currentDesign)) {
            await reply(`✅ Ícone separador do menu definido como: ${q}`);
          } else {
            await reply("❌ Erro ao salvar configurações do design do menu.");
          }
        } catch (e) {
          console.error(e);
          await reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes! 🥺");
        }
        break;
````

### Funções vinculadas

- [loadMenuDesign — start/dados/src/utils/database.js:2771](../funcoes/F01338.md)
- [saveMenuDesign — start/dados/src/utils/database.js:2800](../funcoes/F01339.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0353 — !settitleicon

---
**Comando(s):** `!settitleicon` / `!seticonetitulo` / `!settitulo`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````


**Resposta:**

Envio em index.js:23974 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono")
````

Envio em index.js:23975 — `reply`:

````javascript
reply(`Uso: ${prefix + command} <emoji/texto>\n\nExemplo: ${prefix + command} 🍧ฺꕸ▸`)
````

Envio em index.js:23981 — `reply`:

````javascript
reply(`✅ Ícone do título do menu definido como: ${q}`)
````

Envio em index.js:23983 — `reply`:

````javascript
reply("❌ Erro ao salvar configurações do design do menu.")
````

Envio em index.js:23987 — `reply`:

````javascript
reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes! 🥺")
````



### Retorno de loadMenuDesign — [start/dados/src/utils/database.js:2771](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2771>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 2776:
````javascript
return {
        header: `╭┈⊰ 🌸 『 *{botName}* 』\n┊Olá, {userName}!\n╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯`,
        menuTopBorder: "╭┈",
        bottomBorder: "╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯",
        menuTitleIcon: "🍧ฺꕸ▸",
        menuItemIcon: "•.̇𖥨֗🍓⭟",
        separatorIcon: "❁",
        middleBorder: "┊"
      };
````

Linha 2788:
````javascript
return {
      header: `╭┈⊰ 🌸 『 *{botName}* 』\n┊Olá, {userName}!\n╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯`,
      menuTopBorder: "╭┈",
      bottomBorder: "╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯",
      menuTitleIcon: "🍧ฺꕸ▸",
      menuItemIcon: "•.̇𖥨֗🍓⭟",
      separatorIcon: "❁",
      middleBorder: "┊"
    };
````

### Retorno de saveMenuDesign — [start/dados/src/utils/database.js:2800](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2800>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23974: se (!isOwner)
23975: se (!q)
23980: se (saveMenuDesign(currentDesign))
````
Barreiras locais de papel/contexto:

index.js:23974
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````

**Local:** [index.js:23970](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23970>) até linha 23989.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'settitleicon':
      case 'seticonetitulo':
      case 'settitulo':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono");
          if (!q) return reply(`Uso: ${prefix + command} <emoji/texto>\n\nExemplo: ${prefix + command} 🍧ฺꕸ▸`);
          
          const currentDesign = loadMenuDesign();
          currentDesign.menuTitleIcon = q;
          
          if (saveMenuDesign(currentDesign)) {
            await reply(`✅ Ícone do título do menu definido como: ${q}`);
          } else {
            await reply("❌ Erro ao salvar configurações do design do menu.");
          }
        } catch (e) {
          console.error(e);
          await reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes! 🥺");
        }
        break;
````

### Funções vinculadas

- [loadMenuDesign — start/dados/src/utils/database.js:2771](../funcoes/F01338.md)
- [saveMenuDesign — start/dados/src/utils/database.js:2800](../funcoes/F01339.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0354 — !setheader

---
**Comando(s):** `!setheader` / `!setcabecalho` / `!setheadermenu`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````


**Resposta:**

Envio em index.js:23995 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono")
````

Envio em index.js:23996 — `reply`:

````javascript
reply(`Uso: ${prefix + command} <texto>\n\nExemplo: ${prefix + command} ╭┈⊰ 🌸 『 *{botName}* 』\\n┊Olá, {userName}!\\n╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯\n\n*Placeholders disponíveis:*\n{botName} - Nome do bot\n{userName} - Nome do usuário`)
````

Envio em index.js:24003 — `reply`:

````javascript
reply(`✅ Cabeçalho do menu definido com sucesso!\n\n*Preview:*\n${currentDesign.header.replace(/{botName}/g, nomebot).replace(/{userName}/g, pushname)}`)
````

Envio em index.js:24005 — `reply`:

````javascript
reply("❌ Erro ao salvar configurações do design do menu.")
````

Envio em index.js:24009 — `reply`:

````javascript
reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes! 🥺")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 23998:
````javascript
currentDesign = loadMenuDesign()
````



### Retorno de loadMenuDesign — [start/dados/src/utils/database.js:2771](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2771>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 2776:
````javascript
return {
        header: `╭┈⊰ 🌸 『 *{botName}* 』\n┊Olá, {userName}!\n╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯`,
        menuTopBorder: "╭┈",
        bottomBorder: "╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯",
        menuTitleIcon: "🍧ฺꕸ▸",
        menuItemIcon: "•.̇𖥨֗🍓⭟",
        separatorIcon: "❁",
        middleBorder: "┊"
      };
````

Linha 2788:
````javascript
return {
      header: `╭┈⊰ 🌸 『 *{botName}* 』\n┊Olá, {userName}!\n╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯`,
      menuTopBorder: "╭┈",
      bottomBorder: "╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯",
      menuTitleIcon: "🍧ฺꕸ▸",
      menuItemIcon: "•.̇𖥨֗🍓⭟",
      separatorIcon: "❁",
      middleBorder: "┊"
    };
````

### Retorno de saveMenuDesign — [start/dados/src/utils/database.js:2800](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2800>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23995: se (!isOwner)
23996: se (!q)
24002: se (saveMenuDesign(currentDesign))
````
Barreiras locais de papel/contexto:

index.js:23995
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````

**Local:** [index.js:23991](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23991>) até linha 24011.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'setheader':
      case 'setcabecalho':
      case 'setheadermenu':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono");
          if (!q) return reply(`Uso: ${prefix + command} <texto>\n\nExemplo: ${prefix + command} ╭┈⊰ 🌸 『 *{botName}* 』\\n┊Olá, {userName}!\\n╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯\n\n*Placeholders disponíveis:*\n{botName} - Nome do bot\n{userName} - Nome do usuário`);
          
          const currentDesign = loadMenuDesign();
          // Processa quebras de linha explícitas
          currentDesign.header = q.replace(/\\n/g, '\n');
          
          if (saveMenuDesign(currentDesign)) {
            await reply(`✅ Cabeçalho do menu definido com sucesso!\n\n*Preview:*\n${currentDesign.header.replace(/{botName}/g, nomebot).replace(/{userName}/g, pushname)}`);
          } else {
            await reply("❌ Erro ao salvar configurações do design do menu.");
          }
        } catch (e) {
          console.error(e);
          await reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes! 🥺");
        }
        break;
````

### Funções vinculadas

- [loadMenuDesign — start/dados/src/utils/database.js:2771](../funcoes/F01338.md)
- [saveMenuDesign — start/dados/src/utils/database.js:2800](../funcoes/F01339.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.replace`, `currentDesign.header.replace(/{botName}/g, nomebot).replace`, `currentDesign.header.replace`, `console.error`


# C0355 — !resetdesign

---
**Comando(s):** `!resetdesign` / `!resetarmenu` / `!resetdesignmenu`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````


**Resposta:**

Envio em index.js:24017 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono")
````

Envio em index.js:24030 — `reply`:

````javascript
reply("✅ Design do menu resetado para o padrão com sucesso!")
````

Envio em index.js:24032 — `reply`:

````javascript
reply("❌ Erro ao resetar o design do menu.")
````

Envio em index.js:24036 — `reply`:

````javascript
reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes! 🥺")
````



### Retorno de saveMenuDesign — [start/dados/src/utils/database.js:2800](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2800>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
24017: se (!isOwner)
24029: se (saveMenuDesign(defaultDesign))
````
Barreiras locais de papel/contexto:

index.js:24017
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````

**Local:** [index.js:24013](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:24013>) até linha 24038.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'resetdesign':
      case 'resetarmenu':
      case 'resetdesignmenu':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono");
          
          const defaultDesign = {
            header: `╭┈⊰ 🌸 『 *{botName}* 』\n┊Olá, {userName}!\n╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯`,
            menuTopBorder: "╭┈",
            bottomBorder: "╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯",
            menuTitleIcon: "🍧ฺꕸ▸",
            menuItemIcon: "•.̇𖥨֗🍓⭟",
            separatorIcon: "❁",
            middleBorder: "┊"
          };
          
          if (saveMenuDesign(defaultDesign)) {
            await reply("✅ Design do menu resetado para o padrão com sucesso!");
          } else {
            await reply("❌ Erro ao resetar o design do menu.");
          }
        } catch (e) {
          console.error(e);
          await reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes! 🥺");
        }
        break;
````

### Funções vinculadas

- [saveMenuDesign — start/dados/src/utils/database.js:2800](../funcoes/F01339.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0356 — !designmenu

---
**Comando(s):** `!designmenu` / `!verdesign` / `!configmenu`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````


**Resposta:**

Envio em index.js:24044 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono")
````

Envio em index.js:24071 — `reply`:

````javascript
reply(designText)
````

Envio em index.js:24074 — `reply`:

````javascript
reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes! 🥺")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 24046:
````javascript
currentDesign = loadMenuDesign()
````

Linha 24047:
````javascript
designText = `╭─⊰ 🎨 *CONFIGURAÇÕES DO DESIGN* 🎨 ⊱─╮
┊
┊ 🔸 *Cabeçalho:*
┊ ${currentDesign.header.replace(/{botName}/g, nomebot).replace(/{userName}/g, pushname)}
┊
┊ 🔸 *Borda Superior:* ${currentDesign.menuTopBorder}
┊ 🔸 *Borda Inferior:* ${currentDesign.bottomBorder}
┊ 🔸 *Borda do Meio:* ${currentDesign.middleBorder}
┊ 🔸 *Ícone do Item:* ${currentDesign.menuItemIcon}
┊ 🔸 *Ícone Separador:* ${currentDesign.separatorIcon}
┊ 🔸 *Ícone do Título:* ${currentDesign.menuTitleIcon}
┊
┊ 📝 *Comandos disponíveis:*
┊ ${prefix}setborda - Alterar borda superior
┊ ${prefix}setbordafim - Alterar borda inferior  
┊ ${prefix}setbordameio - Alterar borda do meio
┊ ${prefix}setitem - Alterar ícone dos itens
┊ ${prefix}setseparador - Alterar ícone separador
┊ ${prefix}settitulo - Alterar ícone do título
┊ ${prefix}setheader - Alterar cabeçalho
┊ ${prefix}resetdesign - Resetar para padrão
┊
╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯`
````



### Retorno de loadMenuDesign — [start/dados/src/utils/database.js:2771](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2771>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 2776:
````javascript
return {
        header: `╭┈⊰ 🌸 『 *{botName}* 』\n┊Olá, {userName}!\n╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯`,
        menuTopBorder: "╭┈",
        bottomBorder: "╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯",
        menuTitleIcon: "🍧ฺꕸ▸",
        menuItemIcon: "•.̇𖥨֗🍓⭟",
        separatorIcon: "❁",
        middleBorder: "┊"
      };
````

Linha 2788:
````javascript
return {
      header: `╭┈⊰ 🌸 『 *{botName}* 』\n┊Olá, {userName}!\n╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯`,
      menuTopBorder: "╭┈",
      bottomBorder: "╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯",
      menuTitleIcon: "🍧ฺꕸ▸",
      menuItemIcon: "•.̇𖥨֗🍓⭟",
      separatorIcon: "❁",
      middleBorder: "┊"
    };
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
24044: se (!isOwner)
````
Barreiras locais de papel/contexto:

index.js:24044
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````

**Local:** [index.js:24040](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:24040>) até linha 24076.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'designmenu':
      case 'verdesign':
      case 'configmenu':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono");
          
          const currentDesign = loadMenuDesign();
          const designText = `╭─⊰ 🎨 *CONFIGURAÇÕES DO DESIGN* 🎨 ⊱─╮
┊
┊ 🔸 *Cabeçalho:*
┊ ${currentDesign.header.replace(/{botName}/g, nomebot).replace(/{userName}/g, pushname)}
┊
┊ 🔸 *Borda Superior:* ${currentDesign.menuTopBorder}
┊ 🔸 *Borda Inferior:* ${currentDesign.bottomBorder}
┊ 🔸 *Borda do Meio:* ${currentDesign.middleBorder}
┊ 🔸 *Ícone do Item:* ${currentDesign.menuItemIcon}
┊ 🔸 *Ícone Separador:* ${currentDesign.separatorIcon}
┊ 🔸 *Ícone do Título:* ${currentDesign.menuTitleIcon}
┊
┊ 📝 *Comandos disponíveis:*
┊ ${prefix}setborda - Alterar borda superior
┊ ${prefix}setbordafim - Alterar borda inferior  
┊ ${prefix}setbordameio - Alterar borda do meio
┊ ${prefix}setitem - Alterar ícone dos itens
┊ ${prefix}setseparador - Alterar ícone separador
┊ ${prefix}settitulo - Alterar ícone do título
┊ ${prefix}setheader - Alterar cabeçalho
┊ ${prefix}resetdesign - Resetar para padrão
┊
╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯`;
          
          await reply(designText);
        } catch (e) {
          console.error(e);
          await reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes! 🥺");
        }
        break;
````

### Funções vinculadas

- [loadMenuDesign — start/dados/src/utils/database.js:2771](../funcoes/F01338.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`currentDesign.header.replace(/{botName}/g, nomebot).replace`, `currentDesign.header.replace`, `console.error`


# C0357 — !listagp

---
**Comando(s):** `!listagp` / `!listgp`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply('⛔ Desculpe, este comando é exclusivo para o meu dono!');
````


**Resposta:**

Envio em index.js:24081 — `reply`:

````javascript
reply('⛔ Desculpe, este comando é exclusivo para o meu dono!')
````

Envio em index.js:24090 — `reply`:

````javascript
reply(teks)
````

Envio em index.js:24093 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 24082:
````javascript
getGroups = await nazu.groupFetchAllParticipating()
````

Linha 24083:
````javascript
groups = Object.entries(getGroups).slice(0).map(entry => entry[1])
````

Linha 24084:
````javascript
sortedGroups = groups.sort((a, b) => a.subject.localeCompare(b.subject))
````

Linha 24085:
````javascript
teks = `🌟 *Lista de Grupos e Comunidades* 🌟\n📊 *Total de Grupos:* ${sortedGroups.length}\n\n`
````

Linha 24086:
````javascript
i = 0
````

Linha 24088:
````javascript
teks += `🔹 *${i + 1}. ${sortedGroups[i].subject}*\n` + `🆔 *ID:* ${sortedGroups[i].id}\n` + `👥 *Participantes:* ${sortedGroups[i].participants.length}\n\n`
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
24081: se (!isOwner)
````
Barreiras locais de papel/contexto:

index.js:24081
````javascript
if (!isOwner) return reply('⛔ Desculpe, este comando é exclusivo para o meu dono!');
````

**Local:** [index.js:24078](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:24078>) até linha 24095.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'listagp':
      case 'listgp':
        try {
          if (!isOwner) return reply('⛔ Desculpe, este comando é exclusivo para o meu dono!');
          const getGroups = await nazu.groupFetchAllParticipating();
          const groups = Object.entries(getGroups).slice(0).map(entry => entry[1]);
          const sortedGroups = groups.sort((a, b) => a.subject.localeCompare(b.subject));
          let teks = `🌟 *Lista de Grupos e Comunidades* 🌟\n📊 *Total de Grupos:* ${sortedGroups.length}\n\n`;
          for (let i = 0; i < sortedGroups.length; i++) {
            
            teks += `🔹 *${i + 1}. ${sortedGroups[i].subject}*\n` + `🆔 *ID:* ${sortedGroups[i].id}\n` + `👥 *Participantes:* ${sortedGroups[i].participants.length}\n\n`;
          }
          await reply(teks);
        } catch (e) {
          console.log(e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`nazu.groupFetchAllParticipating`, `Object.entries(getGroups).slice(0).map`, `Object.entries(getGroups).slice`, `Object.entries`, `groups.sort`, `a.subject.localeCompare`, `console.log`


# C0358 — !listbangp

---
**Comando(s):** `!listbangp`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply('⛔ Desculpe, este comando é exclusivo para o meu dono!');
````


**Resposta:**

Envio em index.js:24098 — `reply`:

````javascript
reply('⛔ Desculpe, este comando é exclusivo para o meu dono!')
````

Envio em index.js:24102 — `reply`:

````javascript
reply('✅ Nenhum grupo banido no momento.')
````

Envio em index.js:24123 — `reply`:

````javascript
reply(teks)
````

Envio em index.js:24126 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 24100:
````javascript
bannedGroups = Object.keys(banGpIds || {}).filter(id => banGpIds[id])
````

Linha 24105:
````javascript
maxItems = 50
````

Linha 24106:
````javascript
teks = `🚫 *Grupos Banidos* (${bannedGroups.length})\n\n`
````

Linha 24108:
````javascript
i = 0
````

Linha 24109:
````javascript
groupId = bannedGroups[i]
````

Linha 24110:
````javascript
subject = 'Desconhecido'
````

Linha 24112:
````javascript
meta = await getCachedGroupMetadata(groupId)
````

Linha 24113:
````javascript
subject = meta?.subject || subject
````

Linha 24116:
````javascript
teks += `${i + 1}. ${subject}\n🆔 ${groupId}\n\n`
````

Linha 24120:
````javascript
teks += `... e mais ${bannedGroups.length - maxItems} grupo(s).`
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

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
24098: se (!isOwner)
24101: se (bannedGroups.length === 0)
24119: se (bannedGroups.length > maxItems)
````
Barreiras locais de papel/contexto:

index.js:24098
````javascript
if (!isOwner) return reply('⛔ Desculpe, este comando é exclusivo para o meu dono!');
````

**Local:** [index.js:24096](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:24096>) até linha 24128.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'listbangp':
        try {
          if (!isOwner) return reply('⛔ Desculpe, este comando é exclusivo para o meu dono!');

          const bannedGroups = Object.keys(banGpIds || {}).filter(id => banGpIds[id]);
          if (bannedGroups.length === 0) {
            return reply('✅ Nenhum grupo banido no momento.');
          }

          const maxItems = 50;
          let teks = `🚫 *Grupos Banidos* (${bannedGroups.length})\n\n`;

          for (let i = 0; i < Math.min(bannedGroups.length, maxItems); i++) {
            const groupId = bannedGroups[i];
            let subject = 'Desconhecido';
            try {
              const meta = await getCachedGroupMetadata(groupId);
              subject = meta?.subject || subject;
            } catch {}

            teks += `${i + 1}. ${subject}\n🆔 ${groupId}\n\n`;
          }

          if (bannedGroups.length > maxItems) {
            teks += `... e mais ${bannedGroups.length - maxItems} grupo(s).`;
          }

          await reply(teks);
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

- [getCachedGroupMetadata — index.js:1088](../funcoes/F00031.md)
- [initializePerformanceOptimizer — index.js:851](../funcoes/F00021.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Object.keys(banGpIds || {}).filter`, `Object.keys`, `Math.min`, `console.error`


# C0359 — !bangp

---
**Comando(s):** `!bangp` / `!unbangp` / `!desbangp`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````


**Resposta:**

Envio em index.js:24133 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:24134 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono")
````

Envio em index.js:24137 — `reply`:

````javascript
reply('🚫 Grupo banido, apenas usuarios premium ou meu dono podem utilizar o bot aqui agora.')
````

Envio em index.js:24139 — `reply`:

````javascript
reply('✅ Grupo desbanido, todos podem utilizar o bot novamente.')
````

Envio em index.js:24144 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
24133: se (!isGroup)
24134: se (!isOwner)
24136: se (banGpIds[from])
````
Barreiras locais de papel/contexto:

index.js:24133
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:24134
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````

**Local:** [index.js:24129](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:24129>) até linha 24146.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'bangp':
      case 'unbangp':
      case 'desbangp':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isOwner) return reply("Este comando é apenas para o meu dono");
          banGpIds[from] = !banGpIds[from];
          if (banGpIds[from]) {
            await reply('🚫 Grupo banido, apenas usuarios premium ou meu dono podem utilizar o bot aqui agora.');
          } else {
            await reply('✅ Grupo desbanido, todos podem utilizar o bot novamente.');
          }
          fs.writeFileSync(__dirname + `/../database/dono/bangp.json`, JSON.stringify(banGpIds));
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

`fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0360 — !addpremium

---
**Comando(s):** `!addpremium` / `!addvip`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````


**Resposta:**

Envio em index.js:24150 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono")
````

Envio em index.js:24151 — `reply`:

````javascript
reply("Marque alguém 🙄")
````

Envio em index.js:24152 — `reply`:

````javascript
reply('O usuário ja esta na lista premium.')
````

Envio em index.js:24154 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            text: `✅ @${getUserName(menc_os2)} foi adicionado(a) a lista premium.`,
            mentions: [menc_os2]
          }, {
            quoted: info
          })
````

Envio em index.js:24163 — `reply`:

````javascript
reply("ocorreu um erro 💔")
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
24150: se (!isOwner)
24151: se (!menc_os2)
24152: se (!!premiumListaZinha[menc_os2])
````
Barreiras locais de papel/contexto:

index.js:24150
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````

**Local:** [index.js:24147](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:24147>) até linha 24165.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'addpremium':
      case 'addvip':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono");
          if (!menc_os2) return reply("Marque alguém 🙄");
          if (!!premiumListaZinha[menc_os2]) return reply('O usuário ja esta na lista premium.');
          premiumListaZinha[menc_os2] = true;
          await nazu.sendMessage(from, {
            text: `✅ @${getUserName(menc_os2)} foi adicionado(a) a lista premium.`,
            mentions: [menc_os2]
          }, {
            quoted: info
          });
          fs.writeFileSync(__dirname + `/../database/dono/premium.json`, JSON.stringify(premiumListaZinha));
        } catch (e) {
          console.error(e);
          reply("ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0361 — !delpremium

---
**Comando(s):** `!delpremium` / `!delvip` / `!rmpremium` / `!rmvip`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````


**Resposta:**

Envio em index.js:24171 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono")
````

Envio em index.js:24172 — `reply`:

````javascript
reply("Marque alguém 🙄")
````

Envio em index.js:24173 — `reply`:

````javascript
reply('O usuário não esta na lista premium.')
````

Envio em index.js:24175 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            text: `🫡 @${getUserName(menc_os2)} foi removido(a) da lista premium.`,
            mentions: [menc_os2]
          }, {
            quoted: info
          })
````

Envio em index.js:24184 — `reply`:

````javascript
reply("ocorreu um erro 💔")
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
24171: se (!isOwner)
24172: se (!menc_os2)
24173: se (!premiumListaZinha[menc_os2])
````
Barreiras locais de papel/contexto:

index.js:24171
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````

**Local:** [index.js:24166](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:24166>) até linha 24186.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'delpremium':
      case 'delvip':
      case 'rmpremium':
      case 'rmvip':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono");
          if (!menc_os2) return reply("Marque alguém 🙄");
          if (!premiumListaZinha[menc_os2]) return reply('O usuário não esta na lista premium.');
          delete premiumListaZinha[menc_os2];
          await nazu.sendMessage(from, {
            text: `🫡 @${getUserName(menc_os2)} foi removido(a) da lista premium.`,
            mentions: [menc_os2]
          }, {
            quoted: info
          });
          fs.writeFileSync(__dirname + `/../database/dono/premium.json`, JSON.stringify(premiumListaZinha));
        } catch (e) {
          console.error(e);
          reply("ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0362 — !addpremiumgp

---
**Comando(s):** `!addpremiumgp` / `!addvipgp`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````


**Resposta:**

Envio em index.js:24190 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono")
````

Envio em index.js:24191 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:24192 — `reply`:

````javascript
reply('O grupo ja esta na lista premium.')
````

Envio em index.js:24194 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            text: `✅ O grupo foi adicionado a lista premium.`
          }, {
            quoted: info
          })
````

Envio em index.js:24202 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
24190: se (!isOwner)
24191: se (!isGroup)
24192: se (!!premiumListaZinha[from])
````
Barreiras locais de papel/contexto:

index.js:24190
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````

index.js:24191
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

**Local:** [index.js:24187](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:24187>) até linha 24204.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'addpremiumgp':
      case 'addvipgp':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono");
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!!premiumListaZinha[from]) return reply('O grupo ja esta na lista premium.');
          premiumListaZinha[from] = true;
          await nazu.sendMessage(from, {
            text: `✅ O grupo foi adicionado a lista premium.`
          }, {
            quoted: info
          });
          fs.writeFileSync(__dirname + `/../database/dono/premium.json`, JSON.stringify(premiumListaZinha));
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

`fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0363 — !delpremiumgp

---
**Comando(s):** `!delpremiumgp` / `!delvipgp` / `!rmpremiumgp` / `!rmvipgp`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````


**Resposta:**

Envio em index.js:24210 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono")
````

Envio em index.js:24211 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:24212 — `reply`:

````javascript
reply('O grupo não esta na lista premium.')
````

Envio em index.js:24214 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            text: `🫡 O grupo foi removido da lista premium.`
          }, {
            quoted: info
          })
````

Envio em index.js:24222 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
24210: se (!isOwner)
24211: se (!isGroup)
24212: se (!premiumListaZinha[from])
````
Barreiras locais de papel/contexto:

index.js:24210
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````

index.js:24211
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

**Local:** [index.js:24205](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:24205>) até linha 24224.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'delpremiumgp':
      case 'delvipgp':
      case 'rmpremiumgp':
      case 'rmvipgp':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono");
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!premiumListaZinha[from]) return reply('O grupo não esta na lista premium.');
          delete premiumListaZinha[from];
          await nazu.sendMessage(from, {
            text: `🫡 O grupo foi removido da lista premium.`
          }, {
            quoted: info
          });
          fs.writeFileSync(__dirname + `/../database/dono/premium.json`, JSON.stringify(premiumListaZinha));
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

`fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0364 — !listapremium

---
**Comando(s):** `!listapremium` / `!listavip` / `!premiumlist` / `!listpremium` / `!listprem`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply('⛔ Desculpe, este comando é exclusivo para o meu dono!');
````


**Resposta:**

Envio em index.js:24231 — `reply`:

````javascript
reply('⛔ Desculpe, este comando é exclusivo para o meu dono!')
````

Envio em index.js:24265 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            text: teks,
            mentions: usersPremium
          }, {
            quoted: info
          })
````

Envio em index.js:24273 — `reply`:

````javascript
reply('😔 Ops, algo deu errado. Tente novamente mais tarde!')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 24232:
````javascript
premiumList = premiumListaZinha || {}
````

Linha 24233:
````javascript
usersPremium = Object.keys(premiumList).filter(id => isUserId(id))
````

Linha 24234:
````javascript
groupsPremium = Object.keys(premiumList).filter(id => id.includes('@g.us'))
````

Linha 24235:
````javascript
teks = `✨ *Lista de Membros Premium* ✨\n\n`
````

Linha 24237:
````javascript
teks += `👤 *Usuários Premium* (${usersPremium.length})\n`
````

Linha 24240:
````javascript
userNumber = getUserName(user)
````

Linha 24242:
````javascript
teks += `🔹 ${i + 1}. @${userNumber}\n`
````

Linha 24246:
````javascript
teks += `   Nenhum usuário premium encontrado.\n`
````

Linha 24249:
````javascript
teks += `\n👥 *Grupos Premium* (${groupsPremium.length})\n`
````

Linha 24251:
````javascript
i = 0
````

Linha 24253:
````javascript
groupInfo = await getCachedGroupMetadata(groupsPremium[i])
````

Linha 24255:
````javascript
teks += `🔹 ${i + 1}. ${groupInfo.subject}\n`
````

Linha 24258:
````javascript
teks += `🔹 ${i + 1}. Grupo ID: ${groupsPremium[i]}\n`
````

Linha 24263:
````javascript
teks += `   Nenhum grupo premium encontrado.\n`
````



### Retorno de isUserId — [start/dados/src/utils/helpers.js:446](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:446>)

### Retorno de getUserName — [start/dados/src/utils/helpers.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:451>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 452:
````javascript
return 'unknown';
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

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
24231: se (!isOwner)
24238: se (usersPremium.length > 0)
24250: se (groupsPremium.length > 0)
````
Barreiras locais de papel/contexto:

index.js:24231
````javascript
if (!isOwner) return reply('⛔ Desculpe, este comando é exclusivo para o meu dono!');
````

**Local:** [index.js:24225](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:24225>) até linha 24275.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'listapremium':
      case 'listavip':
      case 'premiumlist':
      case 'listpremium':
      case 'listprem':
        try {
          if (!isOwner) return reply('⛔ Desculpe, este comando é exclusivo para o meu dono!');
          const premiumList = premiumListaZinha || {};
          const usersPremium = Object.keys(premiumList).filter(id => isUserId(id));
          const groupsPremium = Object.keys(premiumList).filter(id => id.includes('@g.us'));
          let teks = `✨ *Lista de Membros Premium* ✨\n\n`;
          
          teks += `👤 *Usuários Premium* (${usersPremium.length})\n`;
          if (usersPremium.length > 0) {
            usersPremium.forEach((user, i) => {
              const userNumber = getUserName(user);
              
              teks += `🔹 ${i + 1}. @${userNumber}\n`;
            });
          } else {
            
            teks += `   Nenhum usuário premium encontrado.\n`;
          }
          
          teks += `\n👥 *Grupos Premium* (${groupsPremium.length})\n`;
          if (groupsPremium.length > 0) {
            for (let i = 0; i < groupsPremium.length; i++) {
              try {
                const groupInfo = await getCachedGroupMetadata(groupsPremium[i]);
                
                teks += `🔹 ${i + 1}. ${groupInfo.subject}\n`;
              } catch {
                
                teks += `🔹 ${i + 1}. Grupo ID: ${groupsPremium[i]}\n`;
              }
            }
          } else {
            
            teks += `   Nenhum grupo premium encontrado.\n`;
          }
          await nazu.sendMessage(from, {
            text: teks,
            mentions: usersPremium
          }, {
            quoted: info
          });
        } catch (e) {
          console.error(e);
          await reply('😔 Ops, algo deu errado. Tente novamente mais tarde!');
        }
        break;
````

### Funções vinculadas

- [isUserId — start/dados/src/utils/helpers.js:446](../funcoes/F01399.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [getCachedGroupMetadata — index.js:1088](../funcoes/F00031.md)
- [initializePerformanceOptimizer — index.js:851](../funcoes/F00021.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Object.keys(premiumList).filter`, `Object.keys`, `id.includes`, `usersPremium.forEach`, `console.error`


# C0365 — !resetgold

---
**Comando(s):** `!resetgold`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply('⛔ Desculpe, este comando é exclusivo para o meu dono!');
````


**Resposta:**

Envio em index.js:24278 — `reply`:

````javascript
reply('⛔ Desculpe, este comando é exclusivo para o meu dono!')
````

Envio em index.js:24279 — `reply`:

````javascript
reply('Marque alguém 🙄')
````

Envio em index.js:24288 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            text: `🧹 @${getUserName(menc_os2)} teve o gold resetado (carteira e banco).`,
            mentions: [menc_os2]
          }, {
            quoted: info
          })
````

Envio em index.js:24296 — `reply`:

````javascript
reply('❌ Ocorreu um erro interno. Tente novamente em alguns minutos.')
````



### Retorno de loadEconomy — [start/dados/src/utils/database.js:1391](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1391>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1397:
````javascript
return defaultEconomy;
````

Linha 1411:
````javascript
return data;
````

Linha 1414:
````javascript
return defaultEconomy;
````

Montagem dos retornos:

Linha 1392:
````javascript
defaultEconomy = { users: {}, shop: {}, jobCatalog: {}, stockMarket: {}, treasury: 0, auctions: [], lottery: null }
````

Linha 1394:
````javascript
data = loadJsonFileSafe(ECONOMY_FILE, defaultEconomy)
````

### Retorno de getEcoUser — [start/dados/src/utils/database.js:1433](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1433>)

### Retorno de saveEconomy — [start/dados/src/utils/database.js:1418](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1418>)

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
24278: se (!isOwner)
24279: se (!menc_os2)
````
Barreiras locais de papel/contexto:

index.js:24278
````javascript
if (!isOwner) return reply('⛔ Desculpe, este comando é exclusivo para o meu dono!');
````

**Local:** [index.js:24276](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:24276>) até linha 24298.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'resetgold':
        try {
          if (!isOwner) return reply('⛔ Desculpe, este comando é exclusivo para o meu dono!');
          if (!menc_os2) return reply('Marque alguém 🙄');

          const econ = loadEconomy();
          const targetData = getEcoUser(econ, menc_os2);

          targetData.wallet = 0;
          targetData.bank = 0;
          saveEconomy(econ);

          await nazu.sendMessage(from, {
            text: `🧹 @${getUserName(menc_os2)} teve o gold resetado (carteira e banco).`,
            mentions: [menc_os2]
          }, {
            quoted: info
          });
        } catch (e) {
          console.error(e);
          await reply('❌ Ocorreu um erro interno. Tente novamente em alguns minutos.');
        }
        break;
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [saveEconomy — start/dados/src/utils/database.js:1418](../funcoes/F01272.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [loadJsonFileSafe — start/dados/src/utils/helpers.js:716](../funcoes/F01414.md)
- [ensureEconomyDefaults — start/dados/src/utils/database.js:1843](../funcoes/F01288.md)
- [createDefaultEcoUser — start/dados/src/utils/database.js:1466](../funcoes/F01274.md)
- [migrateAndValidateEcoUser — start/dados/src/utils/database.js:1553](../funcoes/F01275.md)
- [saveJsonFileSafe — start/dados/src/utils/helpers.js:796](../funcoes/F01415.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [sanitizeJsonString — start/dados/src/utils/helpers.js:645](../funcoes/F01412.md)
- [recoverFromBackup — start/dados/src/utils/helpers.js:613](../funcoes/F01411.md)
- [validateAndRepairData — start/dados/src/utils/helpers.js:666](../funcoes/F01413.md)
- [createBackup — start/dados/src/utils/helpers.js:576](../funcoes/F01410.md)
- [validateNumber — start/dados/src/utils/database.js:1665](../funcoes/F01280.md)
- [validateObject — start/dados/src/utils/database.js:1563](../funcoes/F01277.md)
- [validateArray — start/dados/src/utils/database.js:1568](../funcoes/F01278.md)
- [migrateAndValidatePet — start/dados/src/utils/database.js:1660](../funcoes/F01279.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0366 — !menuvip

---
**Comando(s):** `!menuvip` / `!vip` / `!vipmenu`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:24305 — `sendMenuWithMedia`:

````javascript
sendMenuWithMedia('vip', async () => {
            const customDesign = getMenuDesignWithDefaults(nomebot, pushname);
            return await menuVIP(prefix, nomebot, pushname, customDesign);
          })
````

Envio em index.js:24311 — `reply`:

````javascript
reply(`❌ Erro ao carregar menu VIP. Use ${prefix}infovip para mais informações.`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 24306:
````javascript
customDesign = getMenuDesignWithDefaults(nomebot, pushname)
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

### Retorno de menuVIP — [start/dados/src/menus/menuvip.js:6](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menuvip.js:6>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 37:
````javascript
return menu;
````

Linha 57:
````javascript
return menu;
````

Linha 60:
````javascript
return `❌ Erro ao carregar menu VIP.`;
````

Montagem dos retornos:

Linha 16:
````javascript
stats = getVipStats()
````

Linha 17:
````javascript
formattedHeader = header.replace(/#user#/g, userName)
````

Linha 19:
````javascript
menu = `${formattedHeader}

${menuTopBorder}${separatorIcon} *📚 INÍCIO*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}tutorial
${bottomBorder}

`
````

Linha 29:
````javascript
menu += `${menuTopBorder}${separatorIcon} *👑 COMANDOS VIP*
${middleBorder}
${middleBorder}📭 Nenhum comando cadastrado
${middleBorder}
${middleBorder}💡 Dono pode adicionar com:
${middleBorder}${menuItemIcon}${prefix}addcmdvip
${bottomBorder}
`
````

Linha 41:
````javascript
menu += `${menuTopBorder}${separatorIcon} *${categoryData.label}*\n${middleBorder}\n`
````

Linha 43:
````javascript
menu += `${middleBorder}${menuItemIcon}${prefix}${cmd.command}\n`
````

Linha 45:
````javascript
menu += `${bottomBorder}\n\n`
````

Linha 48:
````javascript
menu += `${menuTopBorder}${separatorIcon} *ℹ️ INFORMAÇÕES VIP*
${middleBorder}
${middleBorder}• Comandos: ${stats.active}
${middleBorder}• Categorias: ${stats.categories}
${middleBorder}• ${prefix}infovip
${middleBorder}• ${prefix}dono
${bottomBorder}
`
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendMenuWithMedia('vip', async () => {
            const customDesign = getMenuDesignWithDefaults(nomebot, pushname);
            return await menuVIP(prefix, nomebot, pushname, customDesign);
          })
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Valores/expressões de tempo, custo e recompensa:

````javascript
24306: customDesign = getMenuDesignWithDefaults(nomebot, pushname)
````

**Local:** [index.js:24301](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:24301>) até linha 24313.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'menuvip':
      case 'vip':
      case 'vipmenu':
        try {
          await sendMenuWithMedia('vip', async () => {
            const customDesign = getMenuDesignWithDefaults(nomebot, pushname);
            return await menuVIP(prefix, nomebot, pushname, customDesign);
          });
        } catch (error) {
          console.error('Erro ao enviar menu VIP:', error);
          await reply(`❌ Erro ao carregar menu VIP. Use ${prefix}infovip para mais informações.`);
        }
        break;
````

### Funções vinculadas

- [getMenuDesignWithDefaults — start/dados/src/utils/database.js:2811](../funcoes/F01340.md)
- [menuVIP — start/dados/src/menus/menuvip.js:6](../funcoes/F01719.md)
- [loadMenuDesign — start/dados/src/utils/database.js:2771](../funcoes/F01338.md)
- [groupVipCommandsByCategory — start/dados/src/utils/vipCommandsManager.js:194](../funcoes/F01688.md)
- [getVipStats — start/dados/src/utils/vipCommandsManager.js:296](../funcoes/F01692.md)
- [loadVipCommands — start/dados/src/utils/vipCommandsManager.js:41](../funcoes/F01681.md)
- [ensureVipCommandsFile — start/dados/src/utils/vipCommandsManager.js:14](../funcoes/F01680.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0367 — !infovip

---
**Comando(s):** `!infovip` / `!vipinfo`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:24320 — `reply`:

````javascript
reply(infoText)
````

Envio em index.js:24323 — `reply`:

````javascript
reply('❌ Erro ao carregar informações VIP.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 24318:
````javascript
customDesign = getMenuDesignWithDefaults(nomebot, pushname)
````

Linha 24319:
````javascript
infoText = await menuVIP(prefix, nomebot, pushname, customDesign)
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

### Retorno de menuVIP — [start/dados/src/menus/menuvip.js:6](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menuvip.js:6>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 37:
````javascript
return menu;
````

Linha 57:
````javascript
return menu;
````

Linha 60:
````javascript
return `❌ Erro ao carregar menu VIP.`;
````

Montagem dos retornos:

Linha 16:
````javascript
stats = getVipStats()
````

Linha 17:
````javascript
formattedHeader = header.replace(/#user#/g, userName)
````

Linha 19:
````javascript
menu = `${formattedHeader}

${menuTopBorder}${separatorIcon} *📚 INÍCIO*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}tutorial
${bottomBorder}

`
````

Linha 29:
````javascript
menu += `${menuTopBorder}${separatorIcon} *👑 COMANDOS VIP*
${middleBorder}
${middleBorder}📭 Nenhum comando cadastrado
${middleBorder}
${middleBorder}💡 Dono pode adicionar com:
${middleBorder}${menuItemIcon}${prefix}addcmdvip
${bottomBorder}
`
````

Linha 41:
````javascript
menu += `${menuTopBorder}${separatorIcon} *${categoryData.label}*\n${middleBorder}\n`
````

Linha 43:
````javascript
menu += `${middleBorder}${menuItemIcon}${prefix}${cmd.command}\n`
````

Linha 45:
````javascript
menu += `${bottomBorder}\n\n`
````

Linha 48:
````javascript
menu += `${menuTopBorder}${separatorIcon} *ℹ️ INFORMAÇÕES VIP*
${middleBorder}
${middleBorder}• Comandos: ${stats.active}
${middleBorder}• Categorias: ${stats.categories}
${middleBorder}• ${prefix}infovip
${middleBorder}• ${prefix}dono
${bottomBorder}
`
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Valores/expressões de tempo, custo e recompensa:

````javascript
24318: customDesign = getMenuDesignWithDefaults(nomebot, pushname)
````

**Local:** [index.js:24315](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:24315>) até linha 24325.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'infovip':
      case 'vipinfo':
        try {
          const customDesign = getMenuDesignWithDefaults(nomebot, pushname);
          const infoText = await menuVIP(prefix, nomebot, pushname, customDesign);
          await reply(infoText);
        } catch (error) {
          console.error('Erro ao enviar info VIP:', error);
          await reply('❌ Erro ao carregar informações VIP.');
        }
        break;
````

### Funções vinculadas

- [getMenuDesignWithDefaults — start/dados/src/utils/database.js:2811](../funcoes/F01340.md)
- [menuVIP — start/dados/src/menus/menuvip.js:6](../funcoes/F01719.md)
- [loadMenuDesign — start/dados/src/utils/database.js:2771](../funcoes/F01338.md)
- [groupVipCommandsByCategory — start/dados/src/utils/vipCommandsManager.js:194](../funcoes/F01688.md)
- [getVipStats — start/dados/src/utils/vipCommandsManager.js:296](../funcoes/F01692.md)
- [loadVipCommands — start/dados/src/utils/vipCommandsManager.js:41](../funcoes/F01681.md)
- [ensureVipCommandsFile — start/dados/src/utils/vipCommandsManager.js:14](../funcoes/F01680.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0368 — !addcmdvip

---
**Comando(s):** `!addcmdvip` / `!addvipcommand` / `!adicionarcmdvip`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply('🚫 Este comando é apenas para o dono do bot!');
````


**Resposta:**

Envio em index.js:24331 — `reply`:

````javascript
reply('🚫 Este comando é apenas para o dono do bot!')
````

Envio em index.js:24334 — `reply`:

````javascript
reply(`📝 *Como adicionar comandos VIP:*

*Formato:*
${prefix}addcmdvip <comando> | <descrição> | <categoria>

*Categorias disponíveis:*
• download - Downloads
• diversao - Diversão/Jogos
• utilidade - Utilidades
• ia - Inteligência Artificial
• editor - Editores
• info - Informação
• outros - Outros

*Exemplo:*
${prefix}addcmdvip premium_ia | IA avançada exclusiva | ia
${prefix}addcmdvip premium_ia | IA avançada exclusiva | ia | premium_ia <pergunta>

*Adicionar todos de um menu:*
${prefix}addcmdvip <nomeMenu> all

*Exemplos:*
${prefix}addcmdvip menubuscas all
${prefix}addcmdvip menuadm all
${prefix}addcmdvip menudown all`)
````

Envio em index.js:24393 — `reply`:

````javascript
reply(`❌ Menu "${menuName}" não encontrado!\n\n*Menus disponíveis:*\n${Object.keys(menuMap).map(m => `• ${m}`).join('\n')}`)
````

Envio em index.js:24465 — `reply`:

````javascript
reply(`❌ Nenhum comando encontrado no menu "${menuName}"!\n\n*Debug:* Prefixo usado: "${prefix}"\nVerifique o console para mais detalhes.`)
````

Envio em index.js:24493 — `reply`:

````javascript
reply(`✅ *Comandos do menu "${menuName}" adicionados!*

📊 *Resultado:*
• ✅ Adicionados: ${added}
• ⏭️ Já existiam: ${skipped}
• 📦 Total encontrados: ${commandsArray.length}

💡 Use ${prefix}listcmdvip para ver todos os comandos VIP.`)
````

Envio em index.js:24503 — `reply`:

````javascript
reply(`❌ Erro ao processar o menu "${menuName}": ${error.message}`)
````

Envio em index.js:24511 — `reply`:

````javascript
reply('❌ Formato inválido! Use:\n' + prefix + 'addcmdvip <comando> | <descrição> | <categoria>')
````

Envio em index.js:24521 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:24528 — `reply`:

````javascript
reply('❌ Erro ao adicionar comando VIP.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 24362:
````javascript
menuAllMatch = q.toLowerCase().trim().match(/^(\w+)\s+all$/)
````

Linha 24364:
````javascript
menuName = menuAllMatch[1]
````

Linha 24367:
````javascript
menuMap = {
              'menubuscas': menuBuscas,
              'menuadm': menuadm,
              'menudono': menuDono,
              'menu': menu,
              'menudown': menudown,
              'menubn': menubn,
              'menufig': menuSticker,
              'menuia': menuIa,
			  'menutinder': menutinder,
			  'menumlbb': menumlbb,
              'menurpg': menuRPG,
              'menupokemon': menuPokemon,
              'menupoke': menuPokemon,
              'menupk': menuPokemon,
              'pkmenu': menuPokemon,
              'pokemenu': menuPokemon,
              'menuvip': menuVIP,
              'ferramentas': menuFerramentas,
              'alteradores': menuAlterador,
              'menumemb': menuMembros
            }
````

Linha 24390:
````javascript
menuFunction = menuMap[menuName]
````

Linha 24398:
````javascript
customDesign = getMenuDesignWithDefaults(nomebot, pushname)
````

Linha 24399:
````javascript
menuText = await menuFunction(prefix, nomebot, pushname, customDesign)
````

Linha 24403:
````javascript
commands = new Set()
````

Linha 24406:
````javascript
templatePattern = new RegExp(`\\$\\{prefix\\}([a-zA-Z0-9_]+)(?:\\s*<[^>]*>)?`, 'g')
````

Linha 24408:
````javascript
match = templatePattern.exec(menuText)
````

Linha 24417:
````javascript
escapedPrefix = prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
````

Linha 24420:
````javascript
processedPattern = new RegExp(`${escapedPrefix}([a-zA-Z0-9_]+)(?:\\s*<[^>]*>)?`, 'g')
````

Linha 24421:
````javascript
match = processedPattern.exec(menuText)
````

Linha 24429:
````javascript
dotPattern = new RegExp(`${escapedPrefix}([a-zA-Z0-9_]+(?:\\.[a-zA-Z0-9_]+)+)`, 'g')
````

Linha 24430:
````javascript
match = dotPattern.exec(menuText)
````

Linha 24439:
````javascript
genericPattern = new RegExp(`(?:^|\\s|\\n|\\r)${escapedPrefix}([a-zA-Z0-9_]+)(?:\\s*<[^>]*>)?(?:\\s|$|\\n|\\r)`, 'gm')
````

Linha 24440:
````javascript
match = genericPattern.exec(menuText)
````

Linha 24452:
````javascript
templateDotPattern = new RegExp(`\\$\\{prefix\\}([a-zA-Z0-9_]+(?:\\.[a-zA-Z0-9_]+)+)`, 'g')
````

Linha 24453:
````javascript
match = templateDotPattern.exec(menuText)
````

Linha 24468:
````javascript
commandsArray = Array.from(commands).sort()
````

Linha 24469:
````javascript
added = 0
````

Linha 24470:
````javascript
skipped = 0
````

Linha 24478:
````javascript
result = vipCommandsManager.addVipCommand(
                  cmdName,
                  `Comando do menu ${menuName}`,
                  'outros',
                  `${cmdName}`
                )
````

Linha 24508:
````javascript
parts = q.split('|').map(p => p.trim())
````

Linha 24514:
````javascript
cmdName = parts[0]
````

Linha 24515:
````javascript
cmdDesc = parts[1]
````

Linha 24516:
````javascript
cmdCategory = parts[2] || 'outros'
````

Linha 24517:
````javascript
cmdUsage = parts[3] || ''
````

Linha 24519:
````javascript
result = vipCommandsManager.addVipCommand(cmdName, cmdDesc, cmdCategory, cmdUsage)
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

### Retorno de addVipCommand — [start/dados/src/utils/vipCommandsManager.js:73](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/vipCommandsManager.js:73>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 83:
````javascript
return {
      success: false,
      message: `❌ O comando "${normalizedCommand}" já existe na lista VIP!`
    };
````

Linha 107:
````javascript
return {
      success: true,
      message: `✅ Comando VIP "${normalizedCommand}" adicionado com sucesso!`,
      command: newCommand
    };
````

Linha 113:
````javascript
return {
      success: false,
      message: '❌ Erro ao salvar o comando VIP.'
    };
````

Montagem dos retornos:

Linha 77:
````javascript
normalizedCommand = command.toLowerCase().trim()
````

Linha 91:
````javascript
category = 'outros'
````

Linha 95:
````javascript
newCommand = {
    command: normalizedCommand,
    description: description.trim(),
    category: category,
    usage: usage.trim() || `${normalizedCommand}`,
    addedAt: new Date().toISOString(),
    enabled: true
  }
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
24331: se (!isOwner)
24333: se (!q)
24363: se (menuAllMatch)
24392: se (!menuFunction)
24410: se (cmd && cmd.length > 0)
24423: se (cmd && cmd.length > 0 && !cmd.startsWith('menu') && cmd !== 'ferramentas' && cmd !== 'alteradores')
24432: se (cmd && cmd.length > 0)
24442: se (cmd && cmd.length > 0 && 
                    !cmd.startsWith('menu') && 
                    cmd !== 'ferramentas' && 
                    cmd !== 'alteradores' &&
                    cmd.length < 50)
24455: se (cmd && cmd.length > 0)
24460: se (commands.size === 0)
24474: se (cmdName.startsWith('menu') || cmdName === 'ferramentas' || cmdName === 'alteradores')
24485: se (result.success)
24510: se (parts.length < 2)
24523: se (result.success)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
24398: customDesign = getMenuDesignWithDefaults(nomebot, pushname)
````
Barreiras locais de papel/contexto:

index.js:24331
````javascript
if (!isOwner) return reply('🚫 Este comando é apenas para o dono do bot!');
````

**Local:** [index.js:24327](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:24327>) até linha 24530.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'addcmdvip':
      case 'addvipcommand':
      case 'adicionarcmdvip':
        try {
          if (!isOwner) return reply('🚫 Este comando é apenas para o dono do bot!');
          
          if (!q) {
            return reply(`📝 *Como adicionar comandos VIP:*

*Formato:*
${prefix}addcmdvip <comando> | <descrição> | <categoria>

*Categorias disponíveis:*
• download - Downloads
• diversao - Diversão/Jogos
• utilidade - Utilidades
• ia - Inteligência Artificial
• editor - Editores
• info - Informação
• outros - Outros

*Exemplo:*
${prefix}addcmdvip premium_ia | IA avançada exclusiva | ia
${prefix}addcmdvip premium_ia | IA avançada exclusiva | ia | premium_ia <pergunta>

*Adicionar todos de um menu:*
${prefix}addcmdvip <nomeMenu> all

*Exemplos:*
${prefix}addcmdvip menubuscas all
${prefix}addcmdvip menuadm all
${prefix}addcmdvip menudown all`);
          }
          
          // Verifica se é para adicionar todos os comandos de um menu
          const menuAllMatch = q.toLowerCase().trim().match(/^(\w+)\s+all$/);
          if (menuAllMatch) {
            const menuName = menuAllMatch[1];
            
            // Mapeia nomes de menus para suas funções
            const menuMap = {
              'menubuscas': menuBuscas,
              'menuadm': menuadm,
              'menudono': menuDono,
              'menu': menu,
              'menudown': menudown,
              'menubn': menubn,
              'menufig': menuSticker,
              'menuia': menuIa,
			  'menutinder': menutinder,
			  'menumlbb': menumlbb,
              'menurpg': menuRPG,
              'menupokemon': menuPokemon,
              'menupoke': menuPokemon,
              'menupk': menuPokemon,
              'pkmenu': menuPokemon,
              'pokemenu': menuPokemon,
              'menuvip': menuVIP,
              'ferramentas': menuFerramentas,
              'alteradores': menuAlterador,
              'menumemb': menuMembros
            };
            
            const menuFunction = menuMap[menuName];
            
            if (!menuFunction) {
              return reply(`❌ Menu "${menuName}" não encontrado!\n\n*Menus disponíveis:*\n${Object.keys(menuMap).map(m => `• ${m}`).join('\n')}`);
            }
            
            try {
              // Gera o menu para extrair os comandos
              const customDesign = getMenuDesignWithDefaults(nomebot, pushname);
              const menuText = await menuFunction(prefix, nomebot, pushname, customDesign);
              
              // Extrai comandos do menu usando regex
              // O menu já foi processado, então ${prefix} foi substituído pelo prefixo real
              const commands = new Set();
              
              // Padrão 1: Procura por ${prefix}comando (caso ainda não tenha sido substituído)
              const templatePattern = new RegExp(`\\$\\{prefix\\}([a-zA-Z0-9_]+)(?:\\s*<[^>]*>)?`, 'g');
              let match;
              while ((match = templatePattern.exec(menuText)) !== null) {
                const cmd = match[1];
                if (cmd && cmd.length > 0) {
                  commands.add(cmd);
                }
              }
              
              // Padrão 2: Procura por prefixoComando <param> (já processado)
              // Escapa o prefixo para usar na regex
              const escapedPrefix = prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
              
              // Procura por linhas que contenham o prefixo seguido de comando
              const processedPattern = new RegExp(`${escapedPrefix}([a-zA-Z0-9_]+)(?:\\s*<[^>]*>)?`, 'g');
              while ((match = processedPattern.exec(menuText)) !== null) {
                const cmd = match[1];
                if (cmd && cmd.length > 0 && !cmd.startsWith('menu') && cmd !== 'ferramentas' && cmd !== 'alteradores') {
                  commands.add(cmd);
                }
              }
              
              // Padrão 3: Procura por comandos com pontos: prefixoComando.sub
              const dotPattern = new RegExp(`${escapedPrefix}([a-zA-Z0-9_]+(?:\\.[a-zA-Z0-9_]+)+)`, 'g');
              while ((match = dotPattern.exec(menuText)) !== null) {
                const cmd = match[1];
                if (cmd && cmd.length > 0) {
                  commands.add(cmd);
                }
              }
              
              // Padrão 4: Procura por qualquer ocorrência do prefixo seguido de palavra
              // Isso captura comandos mesmo que o formato do menu seja diferente
              const genericPattern = new RegExp(`(?:^|\\s|\\n|\\r)${escapedPrefix}([a-zA-Z0-9_]+)(?:\\s*<[^>]*>)?(?:\\s|$|\\n|\\r)`, 'gm');
              while ((match = genericPattern.exec(menuText)) !== null) {
                const cmd = match[1];
                if (cmd && cmd.length > 0 && 
                    !cmd.startsWith('menu') && 
                    cmd !== 'ferramentas' && 
                    cmd !== 'alteradores' &&
                    cmd.length < 50) { // Evita capturar coisas muito longas
                  commands.add(cmd);
                }
              }
              
              // Padrão 4: Procura por ${prefix}comando.sub (template)
              const templateDotPattern = new RegExp(`\\$\\{prefix\\}([a-zA-Z0-9_]+(?:\\.[a-zA-Z0-9_]+)+)`, 'g');
              while ((match = templateDotPattern.exec(menuText)) !== null) {
                const cmd = match[1];
                if (cmd && cmd.length > 0) {
                  commands.add(cmd);
                }
              }
              
              if (commands.size === 0) {
                // Debug: mostra um trecho do menu para ajudar a identificar o problema
                const menuPreview = menuText.substring(0, 500).replace(/\n/g, '\\n');
                console.log(`[DEBUG] Menu "${menuName}" gerado (primeiros 500 chars):`, menuPreview);
                console.log(`[DEBUG] Prefix usado: "${prefix}"`);
                return reply(`❌ Nenhum comando encontrado no menu "${menuName}"!\n\n*Debug:* Prefixo usado: "${prefix}"\nVerifique o console para mais detalhes.`);
              }
              
              const commandsArray = Array.from(commands).sort();
              let added = 0;
              let skipped = 0;
              
              for (const cmdName of commandsArray) {
                // Pula comandos que são outros menus
                if (cmdName.startsWith('menu') || cmdName === 'ferramentas' || cmdName === 'alteradores') {
                  continue;
                }
                
                const result = vipCommandsManager.addVipCommand(
                  cmdName,
                  `Comando do menu ${menuName}`,
                  'outros',
                  `${cmdName}`
                );
                
                if (result.success) {
                  added++;
                  console.log(`[VIP CMD] Comando "${cmdName}" adicionado por ${pushname} (${sender})`);
                } else {
                  skipped++;
                }
              }
              
              await reply(`✅ *Comandos do menu "${menuName}" adicionados!*

📊 *Resultado:*
• ✅ Adicionados: ${added}
• ⏭️ Já existiam: ${skipped}
• 📦 Total encontrados: ${commandsArray.length}

💡 Use ${prefix}listcmdvip para ver todos os comandos VIP.`);
            } catch (error) {
              console.error(`Erro ao processar menu ${menuName}:`, error);
              return reply(`❌ Erro ao processar o menu "${menuName}": ${error.message}`);
            }
            break;
          }
          
          const parts = q.split('|').map(p => p.trim());
          
          if (parts.length < 2) {
            return reply('❌ Formato inválido! Use:\n' + prefix + 'addcmdvip <comando> | <descrição> | <categoria>');
          }
          
          const cmdName = parts[0];
          const cmdDesc = parts[1];
          const cmdCategory = parts[2] || 'outros';
          const cmdUsage = parts[3] || '';
          
          const result = vipCommandsManager.addVipCommand(cmdName, cmdDesc, cmdCategory, cmdUsage);
          
          await reply(result.message);
          
          if (result.success) {
            console.log(`[VIP CMD] Comando "${cmdName}" adicionado por ${pushname} (${sender})`);
          }
        } catch (error) {
          console.error('Erro ao adicionar comando VIP:', error);
          await reply('❌ Erro ao adicionar comando VIP.');
        }
        break;
````

### Funções vinculadas

- [getMenuDesignWithDefaults — start/dados/src/utils/database.js:2811](../funcoes/F01340.md)
- [addVipCommand — start/dados/src/utils/vipCommandsManager.js:73](../funcoes/F01683.md)
- [loadMenuDesign — start/dados/src/utils/database.js:2771](../funcoes/F01338.md)
- [loadVipCommands — start/dados/src/utils/vipCommandsManager.js:41](../funcoes/F01681.md)
- [saveVipCommands — start/dados/src/utils/vipCommandsManager.js:55](../funcoes/F01682.md)
- [ensureVipCommandsFile — start/dados/src/utils/vipCommandsManager.js:14](../funcoes/F01680.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.toLowerCase().trim().match`, `q.toLowerCase().trim`, `q.toLowerCase`, `Object.keys(menuMap).map(m => `• ${m}`).join`, `Object.keys(menuMap).map`, `Object.keys`, `menuFunction`, `templatePattern.exec`, `commands.add`, `prefix.replace`, `processedPattern.exec`, `cmd.startsWith`, `dotPattern.exec`, `genericPattern.exec`, `templateDotPattern.exec`, `menuText.substring(0, 500).replace`, `menuText.substring`, `console.log`, `Array.from(commands).sort`, `Array.from`, `cmdName.startsWith`, `console.error`, `q.split('|').map`, `q.split`, `p.trim`


# C0369 — !removecmdvip

---
**Comando(s):** `!removecmdvip` / `!removevipcommand` / `!rmcmdvip` / `!delcmdvip`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply('🚫 Este comando é apenas para o dono do bot!');
````


**Resposta:**

Envio em index.js:24537 — `reply`:

````javascript
reply('🚫 Este comando é apenas para o dono do bot!')
````

Envio em index.js:24540 — `reply`:

````javascript
reply(`📝 *Como remover comandos VIP:*

*Formato:*
${prefix}removecmdvip <comando>

*Exemplo:*
${prefix}removecmdvip premium_ia`)
````

Envio em index.js:24552 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:24559 — `reply`:

````javascript
reply('❌ Erro ao remover comando VIP.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 24549:
````javascript
cmdName = q.trim()
````

Linha 24550:
````javascript
result = vipCommandsManager.removeVipCommand(cmdName)
````



### Retorno de removeVipCommand — [start/dados/src/utils/vipCommandsManager.js:124](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/vipCommandsManager.js:124>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 131:
````javascript
return {
      success: false,
      message: `❌ O comando "${normalizedCommand}" não foi encontrado na lista VIP.`
    };
````

Linha 141:
````javascript
return {
      success: true,
      message: `✅ Comando VIP "${normalizedCommand}" removido com sucesso!`,
      command: removedCommand
    };
````

Linha 147:
````javascript
return {
      success: false,
      message: '❌ Erro ao remover o comando VIP.'
    };
````

Montagem dos retornos:

Linha 125:
````javascript
data = loadVipCommands()
````

Linha 126:
````javascript
normalizedCommand = command.toLowerCase().trim()
````

Linha 128:
````javascript
index = data.commands.findIndex(cmd => cmd.command === normalizedCommand)
````

Linha 137:
````javascript
removedCommand = data.commands[index]
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
24537: se (!isOwner)
24539: se (!q)
24554: se (result.success)
````
Barreiras locais de papel/contexto:

index.js:24537
````javascript
if (!isOwner) return reply('🚫 Este comando é apenas para o dono do bot!');
````

**Local:** [index.js:24532](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:24532>) até linha 24561.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'removecmdvip':
      case 'removevipcommand':
      case 'rmcmdvip':
      case 'delcmdvip':
        try {
          if (!isOwner) return reply('🚫 Este comando é apenas para o dono do bot!');
          
          if (!q) {
            return reply(`📝 *Como remover comandos VIP:*

*Formato:*
${prefix}removecmdvip <comando>

*Exemplo:*
${prefix}removecmdvip premium_ia`);
          }
          
          const cmdName = q.trim();
          const result = vipCommandsManager.removeVipCommand(cmdName);
          
          await reply(result.message);
          
          if (result.success) {
            console.log(`[VIP CMD] Comando "${cmdName}" removido por ${pushname} (${sender})`);
          }
        } catch (error) {
          console.error('Erro ao remover comando VIP:', error);
          await reply('❌ Erro ao remover comando VIP.');
        }
        break;
````

### Funções vinculadas

- [removeVipCommand — start/dados/src/utils/vipCommandsManager.js:124](../funcoes/F01684.md)
- [loadVipCommands — start/dados/src/utils/vipCommandsManager.js:41](../funcoes/F01681.md)
- [saveVipCommands — start/dados/src/utils/vipCommandsManager.js:55](../funcoes/F01682.md)
- [ensureVipCommandsFile — start/dados/src/utils/vipCommandsManager.js:14](../funcoes/F01680.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim`, `console.log`, `console.error`


# C0370 — !listcmdvip

---
**Comando(s):** `!listcmdvip` / `!listvipcommands` / `!comandosvip`

**Permissão:** Condicional — Jogador / Admin do grupo / Somente dono.

Há barreiras condicionais. As condições literais abaixo, incluindo subações, são a autoridade; não são equivalentes a uma única permissão.

**Resposta:**

Envio em index.js:24568 — `reply`:

````javascript
reply('🚫 Este comando é apenas para o dono ou usuários VIP!')
````

Envio em index.js:24574 — `reply`:

````javascript
reply(listText)
````

Envio em index.js:24577 — `reply`:

````javascript
reply('❌ Erro ao listar comandos VIP.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 24571:
````javascript
customDesign = getMenuDesignWithDefaults(nomebot, pushname)
````

Linha 24572:
````javascript
listText = await menuVIP(prefix, nomebot, pushname, customDesign)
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

### Retorno de menuVIP — [start/dados/src/menus/menuvip.js:6](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menuvip.js:6>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 37:
````javascript
return menu;
````

Linha 57:
````javascript
return menu;
````

Linha 60:
````javascript
return `❌ Erro ao carregar menu VIP.`;
````

Montagem dos retornos:

Linha 16:
````javascript
stats = getVipStats()
````

Linha 17:
````javascript
formattedHeader = header.replace(/#user#/g, userName)
````

Linha 19:
````javascript
menu = `${formattedHeader}

${menuTopBorder}${separatorIcon} *📚 INÍCIO*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}tutorial
${bottomBorder}

`
````

Linha 29:
````javascript
menu += `${menuTopBorder}${separatorIcon} *👑 COMANDOS VIP*
${middleBorder}
${middleBorder}📭 Nenhum comando cadastrado
${middleBorder}
${middleBorder}💡 Dono pode adicionar com:
${middleBorder}${menuItemIcon}${prefix}addcmdvip
${bottomBorder}
`
````

Linha 41:
````javascript
menu += `${menuTopBorder}${separatorIcon} *${categoryData.label}*\n${middleBorder}\n`
````

Linha 43:
````javascript
menu += `${middleBorder}${menuItemIcon}${prefix}${cmd.command}\n`
````

Linha 45:
````javascript
menu += `${bottomBorder}\n\n`
````

Linha 48:
````javascript
menu += `${menuTopBorder}${separatorIcon} *ℹ️ INFORMAÇÕES VIP*
${middleBorder}
${middleBorder}• Comandos: ${stats.active}
${middleBorder}• Categorias: ${stats.categories}
${middleBorder}• ${prefix}infovip
${middleBorder}• ${prefix}dono
${bottomBorder}
`
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
24567: se (!isOwner && !isPremium)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
24571: customDesign = getMenuDesignWithDefaults(nomebot, pushname)
````
Barreiras locais de papel/contexto:

index.js:24567
````javascript
if (!isOwner && !isPremium) {
            return reply('🚫 Este comando é apenas para o dono ou usuários VIP!');
          }
````

**Local:** [index.js:24563](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:24563>) até linha 24579.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'listcmdvip':
      case 'listvipcommands':
      case 'comandosvip':
        try {
          if (!isOwner && !isPremium) {
            return reply('🚫 Este comando é apenas para o dono ou usuários VIP!');
          }
          
          const customDesign = getMenuDesignWithDefaults(nomebot, pushname);
          const listText = await menuVIP(prefix, nomebot, pushname, customDesign);
          
          await reply(listText);
        } catch (error) {
          console.error('Erro ao listar comandos VIP:', error);
          await reply('❌ Erro ao listar comandos VIP.');
        }
        break;
````

### Funções vinculadas

- [getMenuDesignWithDefaults — start/dados/src/utils/database.js:2811](../funcoes/F01340.md)
- [menuVIP — start/dados/src/menus/menuvip.js:6](../funcoes/F01719.md)
- [loadMenuDesign — start/dados/src/utils/database.js:2771](../funcoes/F01338.md)
- [groupVipCommandsByCategory — start/dados/src/utils/vipCommandsManager.js:194](../funcoes/F01688.md)
- [getVipStats — start/dados/src/utils/vipCommandsManager.js:296](../funcoes/F01692.md)
- [loadVipCommands — start/dados/src/utils/vipCommandsManager.js:41](../funcoes/F01681.md)
- [ensureVipCommandsFile — start/dados/src/utils/vipCommandsManager.js:14](../funcoes/F01680.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0371 — !togglecmdvip

---
**Comando(s):** `!togglecmdvip` / `!ativarcmdvip` / `!desativarcmdvip`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply('🚫 Este comando é apenas para o dono do bot!');
````


**Resposta:**

Envio em index.js:24585 — `reply`:

````javascript
reply('🚫 Este comando é apenas para o dono do bot!')
````

Envio em index.js:24588 — `reply`:

````javascript
reply(`📝 *Como ativar/desativar comandos VIP:*

*Formato:*
${prefix}togglecmdvip <comando> <on/off>

*Exemplo:*
${prefix}togglecmdvip premium_ia on
${prefix}togglecmdvip premium_ia off`)
````

Envio em index.js:24602 — `reply`:

````javascript
reply('❌ Use "on" para ativar ou "off" para desativar!')
````

Envio em index.js:24608 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:24615 — `reply`:

````javascript
reply('❌ Erro ao alternar status do comando VIP.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 24598:
````javascript
cmdName = args[0].trim()
````

Linha 24599:
````javascript
action = args[1].toLowerCase()
````

Linha 24605:
````javascript
enabled = ['on', 'ativar'].includes(action)
````

Linha 24606:
````javascript
result = vipCommandsManager.toggleVipCommand(cmdName, enabled)
````



### Retorno de toggleVipCommand — [start/dados/src/utils/vipCommandsManager.js:228](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/vipCommandsManager.js:228>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 235:
````javascript
return {
      success: false,
      message: `❌ Comando "${normalizedCommand}" não encontrado.`
    };
````

Linha 245:
````javascript
return {
      success: true,
      message: `✅ Comando VIP "${normalizedCommand}" ${status} com sucesso!`
    };
````

Linha 250:
````javascript
return {
      success: false,
      message: '❌ Erro ao atualizar o comando VIP.'
    };
````

Montagem dos retornos:

Linha 230:
````javascript
normalizedCommand = command.toLowerCase().trim()
````

Linha 244:
````javascript
status = enabled ? 'ativado' : 'desativado'
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
24585: se (!isOwner)
24587: se (!args[0] || !args[1])
24601: se (!['on', 'off', 'ativar', 'desativar'].includes(action))
24610: se (result.success)
````
Barreiras locais de papel/contexto:

index.js:24585
````javascript
if (!isOwner) return reply('🚫 Este comando é apenas para o dono do bot!');
````

**Local:** [index.js:24581](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:24581>) até linha 24617.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'togglecmdvip':
      case 'ativarcmdvip':
      case 'desativarcmdvip':
        try {
          if (!isOwner) return reply('🚫 Este comando é apenas para o dono do bot!');
          
          if (!args[0] || !args[1]) {
            return reply(`📝 *Como ativar/desativar comandos VIP:*

*Formato:*
${prefix}togglecmdvip <comando> <on/off>

*Exemplo:*
${prefix}togglecmdvip premium_ia on
${prefix}togglecmdvip premium_ia off`);
          }
          
          const cmdName = args[0].trim();
          const action = args[1].toLowerCase();
          
          if (!['on', 'off', 'ativar', 'desativar'].includes(action)) {
            return reply('❌ Use "on" para ativar ou "off" para desativar!');
          }
          
          const enabled = ['on', 'ativar'].includes(action);
          const result = vipCommandsManager.toggleVipCommand(cmdName, enabled);
          
          await reply(result.message);
          
          if (result.success) {
            console.log(`[VIP CMD] Comando "${cmdName}" ${enabled ? 'ativado' : 'desativado'} por ${pushname} (${sender})`);
          }
        } catch (error) {
          console.error('Erro ao alternar comando VIP:', error);
          await reply('❌ Erro ao alternar status do comando VIP.');
        }
        break;
````

### Funções vinculadas

- [toggleVipCommand — start/dados/src/utils/vipCommandsManager.js:228](../funcoes/F01689.md)
- [loadVipCommands — start/dados/src/utils/vipCommandsManager.js:41](../funcoes/F01681.md)
- [saveVipCommands — start/dados/src/utils/vipCommandsManager.js:55](../funcoes/F01682.md)
- [ensureVipCommandsFile — start/dados/src/utils/vipCommandsManager.js:14](../funcoes/F01680.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args[0].trim`, `args[1].toLowerCase`, `['on', 'off', 'ativar', 'desativar'].includes`, `['on', 'ativar'].includes`, `console.log`, `console.error`


# C0372 — !statsvip

---
**Comando(s):** `!statsvip` / `!vipstats` / `!estatisticasvip`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply('🚫 Este comando é apenas para o dono do bot!');
````


**Resposta:**

Envio em index.js:24623 — `reply`:

````javascript
reply('🚫 Este comando é apenas para o dono do bot!')
````

Envio em index.js:24649 — `reply`:

````javascript
reply(statsText)
````

Envio em index.js:24652 — `reply`:

````javascript
reply('❌ Erro ao obter estatísticas VIP.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 24625:
````javascript
stats = vipCommandsManager.getVipStats()
````

Linha 24627:
````javascript
statsText = `📊 *ESTATÍSTICAS DO SISTEMA VIP*\n\n`
````

Linha 24628:
````javascript
statsText += `╭─────────────────╮\n`
````

Linha 24629:
````javascript
statsText += `│ 📈 *RESUMO GERAL*\n`
````

Linha 24630:
````javascript
statsText += `╰─────────────────╯\n\n`
````

Linha 24631:
````javascript
statsText += `• Total de comandos: ${stats.total}\n`
````

Linha 24632:
````javascript
statsText += `• Comandos ativos: ${stats.active}\n`
````

Linha 24633:
````javascript
statsText += `• Comandos inativos: ${stats.inactive}\n`
````

Linha 24634:
````javascript
statsText += `• Total de categorias: ${stats.categories}\n\n`
````

Linha 24637:
````javascript
statsText += `╭─────────────────╮\n`
````

Linha 24638:
````javascript
statsText += `│ 📂 *POR CATEGORIA*\n`
````

Linha 24639:
````javascript
statsText += `╰─────────────────╯\n\n`
````

Linha 24642:
````javascript
statsText += `• ${cat.category}: ${cat.count}\n`
````

Linha 24646:
````javascript
statsText += `\n━━━━━━━━━━━━━━━━\n\n`
````

Linha 24647:
````javascript
statsText += `💡 Use ${prefix}listcmdvip para ver todos os comandos`
````



### Retorno de getVipStats — [start/dados/src/utils/vipCommandsManager.js:296](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/vipCommandsManager.js:296>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 300:
````javascript
return {
    total: data.commands.length,
    active: data.commands.filter(cmd => cmd.enabled).length,
    inactive: data.commands.filter(cmd => !cmd.enabled).length,
    categories: Object.keys(grouped).length,
    byCategory: Object.entries(grouped).map(([key, value]) => ({
      category: value.label,
      count: value.commands.length
    }))
  };
````

Montagem dos retornos:

Linha 297:
````javascript
data = loadVipCommands()
````

Linha 298:
````javascript
grouped = groupVipCommandsByCategory()
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
24623: se (!isOwner)
24636: se (stats.byCategory && stats.byCategory.length > 0)
````
Barreiras locais de papel/contexto:

index.js:24623
````javascript
if (!isOwner) return reply('🚫 Este comando é apenas para o dono do bot!');
````

**Local:** [index.js:24619](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:24619>) até linha 24654.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'statsvip':
      case 'vipstats':
      case 'estatisticasvip':
        try {
          if (!isOwner) return reply('🚫 Este comando é apenas para o dono do bot!');
          
          const stats = vipCommandsManager.getVipStats();
          
          let statsText = `📊 *ESTATÍSTICAS DO SISTEMA VIP*\n\n`;
          statsText += `╭─────────────────╮\n`;
          statsText += `│ 📈 *RESUMO GERAL*\n`;
          statsText += `╰─────────────────╯\n\n`;
          statsText += `• Total de comandos: ${stats.total}\n`;
          statsText += `• Comandos ativos: ${stats.active}\n`;
          statsText += `• Comandos inativos: ${stats.inactive}\n`;
          statsText += `• Total de categorias: ${stats.categories}\n\n`;
          
          if (stats.byCategory && stats.byCategory.length > 0) {
            statsText += `╭─────────────────╮\n`;
            statsText += `│ 📂 *POR CATEGORIA*\n`;
            statsText += `╰─────────────────╯\n\n`;
            
            stats.byCategory.forEach(cat => {
              statsText += `• ${cat.category}: ${cat.count}\n`;
            });
          }
          
          statsText += `\n━━━━━━━━━━━━━━━━\n\n`;
          statsText += `💡 Use ${prefix}listcmdvip para ver todos os comandos`;
          
          await reply(statsText);
        } catch (error) {
          console.error('Erro ao obter estatísticas VIP:', error);
          await reply('❌ Erro ao obter estatísticas VIP.');
        }
        break;
````

### Funções vinculadas

- [getVipStats — start/dados/src/utils/vipCommandsManager.js:296](../funcoes/F01692.md)
- [loadVipCommands — start/dados/src/utils/vipCommandsManager.js:41](../funcoes/F01681.md)
- [groupVipCommandsByCategory — start/dados/src/utils/vipCommandsManager.js:194](../funcoes/F01688.md)
- [ensureVipCommandsFile — start/dados/src/utils/vipCommandsManager.js:14](../funcoes/F01680.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`stats.byCategory.forEach`, `console.error`


# C0373 — !addindicacao

---
**Comando(s):** `!addindicacao` / `!addindicar` / `!addindica`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("🚫 Este comando é apenas para o dono do bot!");
````


**Resposta:**

Envio em index.js:24661 — `reply`:

````javascript
reply("🚫 Este comando é apenas para o dono do bot!")
````

Envio em index.js:24663 — `reply`:

````javascript
reply("❌ Você precisa marcar alguém para adicionar uma indicação!\n\n💡 Exemplo: " + prefix + "addindicacao @usuario")
````

Envio em index.js:24685 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            text: `✅ *Indicação adicionada com sucesso!*\n\n👤 @${getUserName(menc_os2)} agora tem *${indicacoesData.users[menc_os2].count}* indicação(ões)! 🎉`,
            mentions: [menc_os2]
          }, { quoted: info })
````

Envio em index.js:24692 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao adicionar a indicação.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 24665:
````javascript
indicacoesFile = pathz.join(DATABASE_DIR, 'indicacoes.json')
````

Linha 24666:
````javascript
indicacoesData = loadJsonFile(indicacoesFile, { users: {} })
````



### Retorno de loadJsonFile — [start/dados/src/utils/helpers.js:521](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:521>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 532:
````javascript
return defaultValue;
````

Linha 541:
````javascript
return data;
````

Linha 544:
````javascript
return defaultValue;
````

Montagem dos retornos:

Linha 534:
````javascript
data = JSON.parse(fs.readFileSync(path, 'utf-8'))
````

### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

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
24661: se (!isOwner)
24663: se (!menc_os2)
24668: se (!indicacoesData.users[menc_os2])
````
Barreiras locais de papel/contexto:

index.js:24661
````javascript
if (!isOwner) return reply("🚫 Este comando é apenas para o dono do bot!");
````

**Local:** [index.js:24657](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:24657>) até linha 24694.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'addindicacao':
      case 'addindicar':
      case 'addindica':
        try {
          if (!isOwner) return reply("🚫 Este comando é apenas para o dono do bot!");
          
          if (!menc_os2) return reply("❌ Você precisa marcar alguém para adicionar uma indicação!\n\n💡 Exemplo: " + prefix + "addindicacao @usuario");
          
          const indicacoesFile = pathz.join(DATABASE_DIR, 'indicacoes.json');
          let indicacoesData = loadJsonFile(indicacoesFile, { users: {} });
          
          if (!indicacoesData.users[menc_os2]) {
            indicacoesData.users[menc_os2] = {
              count: 0,
              addedBy: [],
              createdAt: new Date().toISOString()
            };
          }
          
          indicacoesData.users[menc_os2].count += 1;
          indicacoesData.users[menc_os2].addedBy.push({
            by: sender,
            at: new Date().toISOString()
          });
          indicacoesData.users[menc_os2].lastUpdate = new Date().toISOString();
          
          writeJsonFile(indicacoesFile, indicacoesData);
          
          await nazu.sendMessage(from, {
            text: `✅ *Indicação adicionada com sucesso!*\n\n👤 @${getUserName(menc_os2)} agora tem *${indicacoesData.users[menc_os2].count}* indicação(ões)! 🎉`,
            mentions: [menc_os2]
          }, { quoted: info });
          
        } catch (e) {
          console.error('Erro no comando addindicacao:', e);
          reply("❌ Ocorreu um erro ao adicionar a indicação.");
        }
        break;
````

### Funções vinculadas

- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`pathz.join`, `new Date().toISOString`, `indicacoesData.users[menc_os2].addedBy.push`, `console.error`


# C0374 — !topindica

---
**Comando(s):** `!topindica` / `!topindicacao` / `!rankindicacao` / `!rankindicacoes`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:24709 — `reply`:

````javascript
reply("📊 Ainda não há indicações registradas no sistema.")
````

Envio em index.js:24731 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            text: mensagem,
            mentions: mentions
          }, { quoted: info })
````

Envio em index.js:24738 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao buscar o ranking de indicações.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 24701:
````javascript
indicacoesFile = pathz.join(DATABASE_DIR, 'indicacoes.json')
````

Linha 24702:
````javascript
indicacoesData = loadJsonFile(indicacoesFile, { users: {} })
````

Linha 24704:
````javascript
usersArray = Object.entries(indicacoesData.users)
            .map(([userId, data]) => ({ userId, count: data.count }))
            .sort((a, b) => b.count - a.count)
````

Linha 24712:
````javascript
mensagem = '🏆 *TOP INDICAÇÕES DA BOT* 🏆\n\n'
````

Linha 24713:
````javascript
mensagem += '═══════════════════\n\n'
````

Linha 24715:
````javascript
topEmojis = ['🥇', '🥈', '🥉']
````

Linha 24716:
````javascript
maxShow = Math.min(usersArray.length, 10)
````

Linha 24718:
````javascript
i = 0
````

Linha 24719:
````javascript
emoji = i < 3 ? topEmojis[i] : `${i + 1}.`
````

Linha 24720:
````javascript
user = usersArray[i]
````

Linha 24721:
````javascript
mensagem += `${emoji} @${getUserName(user.userId)}\n`
````

Linha 24722:
````javascript
mensagem += `   └─ 📈 *${user.count}* indicação(ões)\n\n`
````

Linha 24725:
````javascript
mensagem += '═══════════════════\n'
````

Linha 24726:
````javascript
mensagem += `📊 Total de usuários: ${usersArray.length}\n`
````

Linha 24727:
````javascript
mensagem += `📊 Total de indicações: ${usersArray.reduce((sum, u) => sum + u.count, 0)}`
````

Linha 24729:
````javascript
mentions = usersArray.slice(0, maxShow).map(u => u.userId)
````



### Retorno de loadJsonFile — [start/dados/src/utils/helpers.js:521](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:521>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 532:
````javascript
return defaultValue;
````

Linha 541:
````javascript
return data;
````

Linha 544:
````javascript
return defaultValue;
````

Montagem dos retornos:

Linha 534:
````javascript
data = JSON.parse(fs.readFileSync(path, 'utf-8'))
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
24708: se (usersArray.length === 0)
````

**Local:** [index.js:24696](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:24696>) até linha 24740.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'topindica':
      case 'topindicacao':
      case 'rankindicacao':
      case 'rankindicacoes':
        try {
          const indicacoesFile = pathz.join(DATABASE_DIR, 'indicacoes.json');
          let indicacoesData = loadJsonFile(indicacoesFile, { users: {} });
          
          const usersArray = Object.entries(indicacoesData.users)
            .map(([userId, data]) => ({ userId, count: data.count }))
            .sort((a, b) => b.count - a.count);
          
          if (usersArray.length === 0) {
            return reply("📊 Ainda não há indicações registradas no sistema.");
          }
          
          let mensagem = '🏆 *TOP INDICAÇÕES DA BOT* 🏆\n\n';
          mensagem += '═══════════════════\n\n';
          
          const topEmojis = ['🥇', '🥈', '🥉'];
          const maxShow = Math.min(usersArray.length, 10);
          
          for (let i = 0; i < maxShow; i++) {
            const emoji = i < 3 ? topEmojis[i] : `${i + 1}.`;
            const user = usersArray[i];
            mensagem += `${emoji} @${getUserName(user.userId)}\n`;
            mensagem += `   └─ 📈 *${user.count}* indicação(ões)\n\n`;
          }
          
          mensagem += '═══════════════════\n';
          mensagem += `📊 Total de usuários: ${usersArray.length}\n`;
          mensagem += `📊 Total de indicações: ${usersArray.reduce((sum, u) => sum + u.count, 0)}`;
          
          const mentions = usersArray.slice(0, maxShow).map(u => u.userId);
          
          await nazu.sendMessage(from, {
            text: mensagem,
            mentions: mentions
          }, { quoted: info });
          
        } catch (e) {
          console.error('Erro no comando topindica:', e);
          reply("❌ Ocorreu um erro ao buscar o ranking de indicações.");
        }
        break;
````

### Funções vinculadas

- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`pathz.join`, `Object.entries(indicacoesData.users)
            .map(([userId, data]) => ({ userId, count: data.count }))
            .sort`, `Object.entries(indicacoesData.users)
            .map`, `Object.entries`, `Math.min`, `usersArray.reduce`, `usersArray.slice(0, maxShow).map`, `usersArray.slice`, `console.error`


# C0375 — !delindicacao

---
**Comando(s):** `!delindicacao` / `!rmindicacao` / `!removerindicacao`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("🚫 Este comando é apenas para o dono do bot!");
````


**Resposta:**

Envio em index.js:24746 — `reply`:

````javascript
reply("🚫 Este comando é apenas para o dono do bot!")
````

Envio em index.js:24748 — `reply`:

````javascript
reply("❌ Você precisa marcar alguém para remover a indicação!\n\n💡 Exemplo: " + prefix + "delindicacao @usuario")
````

Envio em index.js:24754 — `reply`:

````javascript
reply("❌ Este usuário não possui indicações registradas!")
````

Envio em index.js:24772 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            text: finalMsg,
            mentions: [menc_os2]
          }, { quoted: info })
````

Envio em index.js:24779 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao remover a indicação.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 24750:
````javascript
indicacoesFile = pathz.join(DATABASE_DIR, 'indicacoes.json')
````

Linha 24751:
````javascript
indicacoesData = loadJsonFile(indicacoesFile, { users: {} })
````

Linha 24757:
````javascript
countBefore = indicacoesData.users[menc_os2].count
````

Linha 24768:
````javascript
finalMsg = q && !isNaN(q) 
            ? `✅ Removidas *${Math.min(parseInt(q), countBefore)}* indicação(ões) de @${getUserName(menc_os2)}!\n\n📊 Total restante: *${indicacoesData.users[menc_os2]?.count || 0}*`
            : `✅ Todas as indicações de @${getUserName(menc_os2)} foram removidas! (Total: *${countBefore}*)`
````



### Retorno de loadJsonFile — [start/dados/src/utils/helpers.js:521](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:521>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 532:
````javascript
return defaultValue;
````

Linha 541:
````javascript
return data;
````

Linha 544:
````javascript
return defaultValue;
````

Montagem dos retornos:

Linha 534:
````javascript
data = JSON.parse(fs.readFileSync(path, 'utf-8'))
````

### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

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
24746: se (!isOwner)
24748: se (!menc_os2)
24753: se (!indicacoesData.users[menc_os2] || indicacoesData.users[menc_os2].count === 0)
24759: se (q && !isNaN(q))
````
Barreiras locais de papel/contexto:

index.js:24746
````javascript
if (!isOwner) return reply("🚫 Este comando é apenas para o dono do bot!");
````

**Local:** [index.js:24742](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:24742>) até linha 24781.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'delindicacao':
      case 'rmindicacao':
      case 'removerindicacao':
        try {
          if (!isOwner) return reply("🚫 Este comando é apenas para o dono do bot!");
          
          if (!menc_os2) return reply("❌ Você precisa marcar alguém para remover a indicação!\n\n💡 Exemplo: " + prefix + "delindicacao @usuario");
          
          const indicacoesFile = pathz.join(DATABASE_DIR, 'indicacoes.json');
          let indicacoesData = loadJsonFile(indicacoesFile, { users: {} });
          
          if (!indicacoesData.users[menc_os2] || indicacoesData.users[menc_os2].count === 0) {
            return reply("❌ Este usuário não possui indicações registradas!");
          }
          
          const countBefore = indicacoesData.users[menc_os2].count;
          
          if (q && !isNaN(q)) {
            const removeCount = parseInt(q);
            indicacoesData.users[menc_os2].count = Math.max(0, indicacoesData.users[menc_os2].count - removeCount);
          } else {
            delete indicacoesData.users[menc_os2];
          }
          
          writeJsonFile(indicacoesFile, indicacoesData);
          
          const finalMsg = q && !isNaN(q) 
            ? `✅ Removidas *${Math.min(parseInt(q), countBefore)}* indicação(ões) de @${getUserName(menc_os2)}!\n\n📊 Total restante: *${indicacoesData.users[menc_os2]?.count || 0}*`
            : `✅ Todas as indicações de @${getUserName(menc_os2)} foram removidas! (Total: *${countBefore}*)`;
          
          await nazu.sendMessage(from, {
            text: finalMsg,
            mentions: [menc_os2]
          }, { quoted: info });
          
        } catch (e) {
          console.error('Erro no comando delindicacao:', e);
          reply("❌ Ocorreu um erro ao remover a indicação.");
        }
        break;
````

### Funções vinculadas

- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`pathz.join`, `isNaN`, `parseInt`, `Math.max`, `Math.min`, `console.error`


# C0376 — !rvisu

---
**Comando(s):** `!rvisu` / `!open` / `!revelar`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:24798 — `sendMessage`:

````javascript
nazu.sendMessage(from, px, {
              quoted: info
            })
````

Envio em index.js:24807 — `sendMessage`:

````javascript
nazu.sendMessage(from, px, {
              quoted: info
            })
````

Envio em index.js:24816 — `sendMessage`:

````javascript
nazu.sendMessage(from, px, {
              quoted: info
            })
````

Envio em index.js:24820 — `reply`:

````javascript
reply('Por favor, *mencione uma imagem, video ou áudio em visualização única* para executar o comando.')
````

Envio em index.js:24824 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 24788:
````javascript
RSMM = info.message?.extendedTextMessage?.contextInfo?.quotedMessage
````

Linha 24789:
````javascript
boij22 = RSMM?.imageMessage || info.message?.imageMessage || RSMM?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessage?.message?.imageMessage || RSMM?.viewOnceMessage?.message?.imageMessage
````

Linha 24790:
````javascript
boijj = RSMM?.videoMessage || info.message?.videoMessage || RSMM?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessage?.message?.videoMessage || RSMM?.viewOnceMessage?.message?.videoMessage
````

Linha 24791:
````javascript
boij33 = RSMM?.audioMessage || info.message?.audioMessage || RSMM?.viewOnceMessageV2?.message?.audioMessage || info.message?.viewOnceMessageV2?.message?.audioMessage || info.message?.viewOnceMessage?.message?.audioMessage || RSMM?.viewOnceMessage?.message?.audioMessage
````

Linha 24793:
````javascript
px = boijj
````

Linha 24802:
````javascript
px = boij22
````

Linha 24811:
````javascript
px = boij33
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
24792: se (boijj)
24801: se (boij22)
24810: se (boij33)
````

**Local:** [index.js:24784](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:24784>) até linha 24826.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'rvisu':
      case 'open':
      case 'revelar':
        try {
          var RSMM = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
          var boij22 = RSMM?.imageMessage || info.message?.imageMessage || RSMM?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessage?.message?.imageMessage || RSMM?.viewOnceMessage?.message?.imageMessage;
          var boijj = RSMM?.videoMessage || info.message?.videoMessage || RSMM?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessage?.message?.videoMessage || RSMM?.viewOnceMessage?.message?.videoMessage;
          var boij33 = RSMM?.audioMessage || info.message?.audioMessage || RSMM?.viewOnceMessageV2?.message?.audioMessage || info.message?.viewOnceMessageV2?.message?.audioMessage || info.message?.viewOnceMessage?.message?.audioMessage || RSMM?.viewOnceMessage?.message?.audioMessage;
          if (boijj) {
            var px = boijj;
            px.viewOnce = false;
            px.video = {
              url: px.url
            };
            await nazu.sendMessage(from, px, {
              quoted: info
            });
          } else if (boij22) {
            var px = boij22;
            px.viewOnce = false;
            px.image = {
              url: px.url
            };
            await nazu.sendMessage(from, px, {
              quoted: info
            });
          } else if (boij33) {
            var px = boij33;
            px.viewOnce = false;
            px.audio = {
              url: px.url
            };
            await nazu.sendMessage(from, px, {
              quoted: info
            });
          } else {
            return reply('Por favor, *mencione uma imagem, video ou áudio em visualização única* para executar o comando.');
          }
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


# C0377 — !limpardb

---
**Comando(s):** `!limpardb`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Apenas o dono pode limpar o banco de dados.");
````


**Resposta:**

Envio em index.js:24829 — `reply`:

````javascript
reply("Apenas o dono pode limpar o banco de dados.")
````

Envio em index.js:24843 — `reply`:

````javascript
reply(`🧹 Limpeza do DB concluída!\n\nRemovidos ${removedCount} grupos obsoletos:\n${removedGroups.map(id => `• ${id}`).join('\n') || 'Nenhum grupo obsoleto encontrado.'}`)
````

Envio em index.js:24846 — `reply`:

````javascript
reply("Ocorreu um erro ao limpar o DB 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 24833:
````javascript
removedCount = 0
````

Linha 24834:
````javascript
removedGroups = []
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
24829: se (!isOwner)
24837: se (!currentGroupIds.includes(groupId))
````
Barreiras locais de papel/contexto:

index.js:24829
````javascript
if (!isOwner) return reply("Apenas o dono pode limpar o banco de dados.");
````

**Local:** [index.js:24827](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:24827>) até linha 24848.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'limpardb':
        try {
          if (!isOwner) return reply("Apenas o dono pode limpar o banco de dados.");
          const allGroups = await nazu.groupFetchAllParticipating();
          const currentGroupIds = Object.keys(allGroups);
          const groupFiles = fs.readdirSync(GRUPOS_DIR).filter(file => file.endsWith('.json'));
          let removedCount = 0;
          let removedGroups = [];
          groupFiles.forEach(file => {
            const groupId = file.replace('.json', '');
            if (!currentGroupIds.includes(groupId)) {
              fs.unlinkSync(pathz.join(GRUPOS_DIR, file));
              removedCount++;
              removedGroups.push(groupId);
            }
          });
          await reply(`🧹 Limpeza do DB concluída!\n\nRemovidos ${removedCount} grupos obsoletos:\n${removedGroups.map(id => `• ${id}`).join('\n') || 'Nenhum grupo obsoleto encontrado.'}`);
        } catch (e) {
          console.error('Erro no comando limpardb:', e);
          await reply("Ocorreu um erro ao limpar o DB 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`nazu.groupFetchAllParticipating`, `Object.keys`, `fs.readdirSync(GRUPOS_DIR).filter`, `fs.readdirSync`, `file.endsWith`, `groupFiles.forEach`, `file.replace`, `currentGroupIds.includes`, `fs.unlinkSync`, `pathz.join`, `removedGroups.push`, `removedGroups.map(id => `• ${id}`).join`, `removedGroups.map`, `console.error`


# C0378 — !mantercontador

---
**Comando(s):** `!mantercontador` / `!preservarcontador`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem configurar esta opção.");
````


**Resposta:**

Envio em index.js:24852 — `reply`:

````javascript
reply("Este comando só funciona em grupos.")
````

Envio em index.js:24853 — `reply`:

````javascript
reply("Apenas administradores podem configurar esta opção.")
````

Envio em index.js:24872 — `reply`:

````javascript
reply(`${emoji} *Preservação do contador ${status}!*\n\n${groupData.preservarContador ? '🔒 O bot não removerá mais do contador quem sair do grupo.\n📊 Os dados dos membros que saírem serão mantidos no rank de atividade.' : '🔓 O bot voltará a remover do contador quem sair do grupo.\n🧹 Use o comando *limparrank* para limpar usuários ausentes manualmente.'}`)
````

Envio em index.js:24875 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao configurar a preservação do contador. Tente novamente mais tarde.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 24869:
````javascript
status = groupData.preservarContador ? 'ativado' : 'desativado'
````

Linha 24870:
````javascript
emoji = groupData.preservarContador ? '✅' : '❌'
````



### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
24852: se (!isGroup)
24853: se (!isGroupAdmin)
24856: se (groupData.preservarContador === undefined)
24865: se (isGroup)
````
Barreiras locais de papel/contexto:

index.js:24852
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos.");
````

index.js:24853
````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem configurar esta opção.");
````

**Local:** [index.js:24849](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:24849>) até linha 24877.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mantercontador':
      case 'preservarcontador':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos.");
          if (!isGroupAdmin) return reply("Apenas administradores podem configurar esta opção.");
          
          // Inicializa a configuração se não existir
          if (groupData.preservarContador === undefined) {
            groupData.preservarContador = false;
          }
          
          // Alterna o estado
          groupData.preservarContador = !groupData.preservarContador;
          
          // Salva a configuração
          writeJsonFile(groupFile, groupData);
          if (isGroup) {
            optimizer.invalidateGroup(from);
          }
          
          const status = groupData.preservarContador ? 'ativado' : 'desativado';
          const emoji = groupData.preservarContador ? '✅' : '❌';
          
          await reply(`${emoji} *Preservação do contador ${status}!*\n\n${groupData.preservarContador ? '🔒 O bot não removerá mais do contador quem sair do grupo.\n📊 Os dados dos membros que saírem serão mantidos no rank de atividade.' : '🔓 O bot voltará a remover do contador quem sair do grupo.\n🧹 Use o comando *limparrank* para limpar usuários ausentes manualmente.'}`);
        } catch (e) {
          console.error('[MANTER CONTADOR] Erro:', e);
          await reply("❌ Ocorreu um erro ao configurar a preservação do contador. Tente novamente mais tarde.");
        }
        break;
````

### Funções vinculadas

- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`optimizer.invalidateGroup`, `console.error`


# C0379 — !limparrank

---
**Comando(s):** `!limparrank`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem limpar o rank de atividade.");
````


**Resposta:**

Envio em index.js:24880 — `reply`:

````javascript
reply("Este comando só funciona em grupos.")
````

Envio em index.js:24881 — `reply`:

````javascript
reply("Apenas administradores podem limpar o rank de atividade.")
````

Envio em index.js:24887 — `reply`:

````javascript
reply("⚠️ *Preservação do contador ativada!*\n\n🔒 A remoção automática do contador está desativada neste grupo.\n\n💡 Para limpar o rank manualmente, primeiro desative a preservação com:\n*" + prefix + "mantercontador*")
````

Envio em index.js:24941 — `reply`:

````javascript
reply(responseMessage, {
            mentions: removedUsers.map(name => buildUserId(name, config))
          })
````

Envio em index.js:24949 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao limpar o rank. Tente novamente mais tarde.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 24893:
````javascript
removedCount = 0
````

Linha 24894:
````javascript
removedUsers = []
````

Linha 24895:
````javascript
invalidUsers = []
````

Linha 24932:
````javascript
responseMessage = `🧹 Limpeza do rank de atividade concluída!\n\n`
````

Linha 24933:
````javascript
responseMessage += `✅ Removidos ${removedCount} usuários ausentes:\n`
````

Linha 24934:
````javascript
responseMessage += `${removedUsers.map(name => `• @${name}`).join('\n') || 'Nenhum usuário ausente encontrado.'}`
````

Linha 24937:
````javascript
responseMessage += `\n\n⚠️ ${invalidUsers.length} entradas inválidas foram removidas silenciosamente.`
````



### Retorno de getUserName — [start/dados/src/utils/helpers.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:451>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 452:
````javascript
return 'unknown';
````

### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

### Retorno de buildUserId — [start/dados/src/utils/helpers.js:476](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:476>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
24880: se (!isGroup)
24881: se (!isGroupAdmin)
24886: se (preservarContador)
24900: se (!user || !user.id)
24908: se (!isMember)
24927: se (isGroup)
24936: se (invalidUsers.length > 0)
````
Barreiras locais de papel/contexto:

index.js:24880
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos.");
````

index.js:24881
````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem limpar o rank de atividade.");
````

**Local:** [index.js:24878](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:24878>) até linha 24951.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'limparrank':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos.");
          if (!isGroupAdmin) return reply("Apenas administradores podem limpar o rank de atividade.");
          
          // Verifica se a preservação do contador está ativada
          const preservarContador = groupData.preservarContador === true;
          
          if (preservarContador) {
            return reply("⚠️ *Preservação do contador ativada!*\n\n🔒 A remoção automática do contador está desativada neste grupo.\n\n💡 Para limpar o rank manualmente, primeiro desative a preservação com:\n*" + prefix + "mantercontador*");
          }
          
          // Get current group members with proper LID/JID handling
          const currentMembers = AllgroupMembers;
          const oldContador = groupData.contador || [];
          let removedCount = 0;
          let removedUsers = [];
          let invalidUsers = [];
          
          // Enhanced filtering with better error handling
          groupData.contador = oldContador.filter(user => {
            try {
              if (!user || !user.id) {
                invalidUsers.push('Invalid user entry');
                return false;
              }
              
              // Check if user is still in the group
              const isMember = currentMembers.includes(user.id);
              
              if (!isMember) {
                removedCount++;
                const userName = getUserName(user.id);
                removedUsers.push(userName);
                console.log(`[LIMPAR RANK] Removed departed user: ${user.id} (${userName})`);
                return false;
              }
              
              return true;
            } catch (e) {
              console.log(`[LIMPAR RANK] Error processing user ${user?.id}:`, e.message);
              invalidUsers.push(user?.id || 'Unknown');
              return false;
            }
          });
          
          // Save the updated data
    writeJsonFile(groupFile, groupData);
  // Otimização: Invalida cache quando groupData é salvo
  if (isGroup) {
    optimizer.invalidateGroup(from);
  }
          
          // Prepare response message
          let responseMessage = `🧹 Limpeza do rank de atividade concluída!\n\n`;
          responseMessage += `✅ Removidos ${removedCount} usuários ausentes:\n`;
          responseMessage += `${removedUsers.map(name => `• @${name}`).join('\n') || 'Nenhum usuário ausente encontrado.'}`;
          
          if (invalidUsers.length > 0) {
            responseMessage += `\n\n⚠️ ${invalidUsers.length} entradas inválidas foram removidas silenciosamente.`;
          }
          
          // Send response with proper mentions
          await reply(responseMessage, {
            mentions: removedUsers.map(name => buildUserId(name, config))
          });
          
          // Log the action
          console.log(`[LIMPAR RANK] Action completed in group ${from}. Removed ${removedCount} users, ${invalidUsers.length} invalid entries.`);
        } catch (e) {
          console.error('[LIMPAR RANK] Error:', e);
          await reply("❌ Ocorreu um erro ao limpar o rank. Tente novamente mais tarde.");
        }
        break;
````

### Funções vinculadas

- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [buildUserId — start/dados/src/utils/helpers.js:476](../funcoes/F01404.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`oldContador.filter`, `invalidUsers.push`, `currentMembers.includes`, `removedUsers.push`, `console.log`, `optimizer.invalidateGroup`, `removedUsers.map(name => `• @${name}`).join`, `removedUsers.map`, `console.error`


# C0380 — !resetrank

---
**Comando(s):** `!resetrank`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem resetar o rank de atividade.");
````


**Resposta:**

Envio em index.js:24954 — `reply`:

````javascript
reply("Este comando só funciona em grupos.")
````

Envio em index.js:24955 — `reply`:

````javascript
reply("Apenas administradores podem resetar o rank de atividade.")
````

Envio em index.js:24959 — `reply`:

````javascript
reply(`🔄 Reset do rank de atividade concluído!\n\nRemovidas ${oldCount} entradas de usuários. O rank agora está vazio.`)
````

Envio em index.js:24962 — `reply`:

````javascript
reply("Ocorreu um erro ao resetar o rank 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 24956:
````javascript
oldCount = (groupData.contador || []).length
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
24954: se (!isGroup)
24955: se (!isGroupAdmin)
````
Barreiras locais de papel/contexto:

index.js:24954
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos.");
````

index.js:24955
````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem resetar o rank de atividade.");
````

**Local:** [index.js:24952](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:24952>) até linha 24964.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'resetrank':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos.");
          if (!isGroupAdmin) return reply("Apenas administradores podem resetar o rank de atividade.");
          const oldCount = (groupData.contador || []).length;
          groupData.contador = [];
          fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
          await reply(`🔄 Reset do rank de atividade concluído!\n\nRemovidas ${oldCount} entradas de usuários. O rank agora está vazio.`);
        } catch (e) {
          console.error('Erro no comando resetarrank:', e);
          await reply("Ocorreu um erro ao resetar o rank 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0381 — !limparrankg

---
**Comando(s):** `!limparrankg`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Apenas o dono pode limpar os ranks de todos os grupos.");
````


**Resposta:**

Envio em index.js:24967 — `reply`:

````javascript
reply("Apenas o dono pode limpar os ranks de todos os grupos.")
````

Envio em index.js:25103 — `reply`:

````javascript
reply(responseMessage)
````

Envio em index.js:25110 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao limpar ranks de todos os grupos. Tente novamente mais tarde.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 24970:
````javascript
totalRemoved = 0
````

Linha 24971:
````javascript
totalInvalid = 0
````

Linha 24972:
````javascript
summary = []
````

Linha 24973:
````javascript
failedGroups = []
````

Linha 25087:
````javascript
responseMessage = `🧹 Limpeza de ranks em todos os grupos concluída!\n\n`
````

Linha 25088:
````javascript
responseMessage += `✅ Total de usuários removidos: ${totalRemoved}\n`
````

Linha 25089:
````javascript
responseMessage += `⚠️ Entradas inválidas removidas: ${totalInvalid}\n\n`
````

Linha 25092:
````javascript
responseMessage += `📋 Detalhes:\n${summary.join('\n')}\n\n`
````

Linha 25096:
````javascript
responseMessage += `❌ Grupos com problemas (${failedGroups.length}):\n${failedGroups.slice(0, 5).join('\n')}${failedGroups.length > 5 ? '\n... e mais ' + (failedGroups.length - 5) : ''}\n`
````

Linha 25100:
````javascript
responseMessage = `🧹 Limpeza de ranks em todos os grupos concluída!\n\nNenhum usuário ausente ou entrada inválida encontrada em qualquer grupo.`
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

### Retorno de getUserName — [start/dados/src/utils/helpers.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:451>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 452:
````javascript
return 'unknown';
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(groupPath)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
24967: se (!isOwner)
24983: se (!fs.existsSync(groupPath))
25007: se (!metadata)
25022: se (!preservarContadorGrupo)
25025: se (!user || !user.id)
25034: se (!isMember)
25053: se (!user || !user.id)
25070: se (removedInGroup > 0 || invalidInGroup > 0)
25072: se (removedInGroup > 0)
25073: se (invalidInGroup > 0)
25074: se (removedInGroup > 0)
25091: se (summary.length > 0)
25095: se (failedGroups.length > 0)
25099: se (summary.length === 0 && totalRemoved === 0 && totalInvalid === 0)
````
Barreiras locais de papel/contexto:

index.js:24967
````javascript
if (!isOwner) return reply("Apenas o dono pode limpar os ranks de todos os grupos.");
````

**Local:** [index.js:24965](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:24965>) até linha 25112.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'limparrankg':
        try {
          if (!isOwner) return reply("Apenas o dono pode limpar os ranks de todos os grupos.");
          
          const groupFiles = fs.readdirSync(GRUPOS_DIR).filter(file => file.endsWith('.json'));
          let totalRemoved = 0;
          let totalInvalid = 0;
          let summary = [];
          let failedGroups = [];
          
          console.log(`[LIMPAR RANK GLOBAL] Starting cleanup for ${groupFiles.length} groups`);
          
          for (const file of groupFiles) {
            try {
              const groupId = file.replace('.json', '');
              const groupPath = pathz.join(GRUPOS_DIR, file);
              
              // Skip if file doesn't exist or can't be read
              if (!fs.existsSync(groupPath)) {
                console.log(`[LIMPAR RANK GLOBAL] Skipping non-existent file: ${groupPath}`);
                continue;
              }
              
              let gData;
              try {
                gData = JSON.parse(fs.readFileSync(groupPath));
              } catch (parseError) {
                console.log(`[LIMPAR RANK GLOBAL] Error reading group file ${groupId}:`, parseError.message);
                failedGroups.push(`${groupId}: Erro ao ler arquivo`);
                continue;
              }
              
              // Get group metadata with error handling
              let metadata;
              try {
                metadata = await getCachedGroupMetadata(groupId).catch(() => null);
              } catch (metaError) {
                console.log(`[LIMPAR RANK GLOBAL] Error getting metadata for group ${groupId}:`, metaError.message);
                failedGroups.push(`${groupId}: Erro ao obter metadados`);
                continue;
              }
              
              if (!metadata) {
                console.log(`[LIMPAR RANK GLOBAL] No metadata for group ${groupId}, skipping`);
                continue;
              }
              
              // Get current members with proper LID/JID handling
              const currentMembers = metadata.participants?.map(p => p.lid || p.id) || [];
              const oldContador = gData.contador || [];
              let removedInGroup = 0;
              let invalidInGroup = 0;
              
              // Verifica se a preservação do contador está ativada para este grupo
              const preservarContadorGrupo = gData.preservarContador === true;
              
              // Enhanced filtering (apenas se preservação não estiver ativada)
              if (!preservarContadorGrupo) {
                gData.contador = oldContador.filter(user => {
                  try {
                    if (!user || !user.id) {
                      invalidInGroup++;
                      totalInvalid++;
                      return false;
                    }
                    
                    // Check if user is still in the group
                    const isMember = currentMembers.includes(user.id);
                    
                    if (!isMember) {
                      removedInGroup++;
                      totalRemoved++;
                      const userName = getUserName(user.id);
                      console.log(`[LIMPAR RANK GLOBAL] Removed departed user from ${groupId}: ${user.id} (${userName})`);
                      return false;
                    }
                    
                    return true;
                  } catch (e) {
                    console.log(`[LIMPAR RANK GLOBAL] Error processing user ${user?.id} in group ${groupId}:`, e.message);
                    invalidInGroup++;
                    totalInvalid++;
                    return false;
                  }
                });
              } else {
                // Se preservação estiver ativada, apenas conta inválidos, não remove
                oldContador.forEach(user => {
                  if (!user || !user.id) {
                    invalidInGroup++;
                    totalInvalid++;
                  }
                });
              }
              
              // Save updated group data
              try {
                fs.writeFileSync(groupPath, JSON.stringify(gData, null, 2));
              } catch (writeError) {
                console.log(`[LIMPAR RANK GLOBAL] Error writing to group file ${groupId}:`, writeError.message);
                failedGroups.push(`${groupId}: Erro ao salvar arquivo`);
                continue;
              }
              
              // Add to summary if changes were made
              if (removedInGroup > 0 || invalidInGroup > 0) {
                let groupSummary = `${groupId}: `;
                if (removedInGroup > 0) groupSummary += `Removidos ${removedInGroup} usuários ausentes`;
                if (invalidInGroup > 0) {
                  if (removedInGroup > 0) groupSummary += ', ';
                  groupSummary += `${invalidInGroup} entradas inválidas`;
                }
                summary.push(groupSummary);
              }
              
            } catch (groupError) {
              console.log(`[LIMPAR RANK GLOBAL] Error processing group file ${file}:`, groupError.message);
              failedGroups.push(`${file}: Erro inesperado`);
            }
          }
          
          // Prepare response message
          let responseMessage = `🧹 Limpeza de ranks em todos os grupos concluída!\n\n`;
          responseMessage += `✅ Total de usuários removidos: ${totalRemoved}\n`;
          responseMessage += `⚠️ Entradas inválidas removidas: ${totalInvalid}\n\n`;
          
          if (summary.length > 0) {
            responseMessage += `📋 Detalhes:\n${summary.join('\n')}\n\n`;
          }
          
          if (failedGroups.length > 0) {
            responseMessage += `❌ Grupos com problemas (${failedGroups.length}):\n${failedGroups.slice(0, 5).join('\n')}${failedGroups.length > 5 ? '\n... e mais ' + (failedGroups.length - 5) : ''}\n`;
          }
          
          if (summary.length === 0 && totalRemoved === 0 && totalInvalid === 0) {
            responseMessage = `🧹 Limpeza de ranks em todos os grupos concluída!\n\nNenhum usuário ausente ou entrada inválida encontrada em qualquer grupo.`;
          }
          
          await reply(responseMessage);
          
          // Log the action
          console.log(`[LIMPAR RANK GLOBAL] Cleanup completed. Total removed: ${totalRemoved}, Invalid: ${totalInvalid}, Failed: ${failedGroups.length}`);
          
        } catch (e) {
          console.error('[LIMPAR RANK GLOBAL] Error:', e);
          await reply("❌ Ocorreu um erro ao limpar ranks de todos os grupos. Tente novamente mais tarde.");
        }
        break;
````

### Funções vinculadas

- [getCachedGroupMetadata — index.js:1088](../funcoes/F00031.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [initializePerformanceOptimizer — index.js:851](../funcoes/F00021.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.readdirSync(GRUPOS_DIR).filter`, `fs.readdirSync`, `file.endsWith`, `console.log`, `file.replace`, `pathz.join`, `fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `failedGroups.push`, `getCachedGroupMetadata(groupId).catch`, `metadata.participants?.map`, `oldContador.filter`, `currentMembers.includes`, `oldContador.forEach`, `fs.writeFileSync`, `JSON.stringify`, `summary.push`, `summary.join`, `failedGroups.slice(0, 5).join`, `failedGroups.slice`, `console.error`


# C0382 — !rankativos

---
**Comando(s):** `!rankativos` / `!rankativo`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:25116 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:25169 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            text: blad,
            mentions: menc
          }, {
            quoted: info
          })
````

Envio em index.js:25177 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 25122:
````javascript
currentMembers = AllgroupMembers
````

Linha 25123:
````javascript
validUsers = []
````

Linha 25128:
````javascript
userId = user.id
````

Linha 25144:
````javascript
validUsers = (groupData.contador || []).filter(user => {
              const userId = user.id;
              return currentMembers.includes(userId);
            })
````

Linha 25145:
````javascript
userId = user.id
````

Linha 25151:
````javascript
blue67 = validUsers.sort((a, b) => (a.figu == undefined ? a.figu = 0 : a.figu + a.msg + a.cmd) < (b.figu == undefined ? b.figu = 0 : b.figu + b.cmd + b.msg) ? 0 : -1)
````

Linha 25153:
````javascript
menc = []
````

Linha 25155:
````javascript
blad = `*🏆 Rank dos ${blue67.length < 10 ? blue67.length : 10} mais ativos do grupo:*\n`
````

Linha 25156:
````javascript
i6 = 0
````

Linha 25159:
````javascript
blad += `\n*🏅 ${i6 + 1}º Lugar:* @${getUserName(blue67[i6].id)}\n- mensagens encaminhadas: *${blue67[i6].msg}*\n- comandos executados: *${blue67[i6].cmd}*\n- Figurinhas encaminhadas: *${blue67[i6].figu}*\n`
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
25116: se (!isGroup)
25126: se (!preservarContadorRankativo)
25131: se (!isValidMember)
25157: se (blue67[i6].id)
25158: se (i6 != null)
25161: se (!groupData.mark)
25164: se (!['0', 'marca'].includes(groupData.mark[blue67[i6].id]))
````
Barreiras locais de papel/contexto:

index.js:25116
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

**Local:** [index.js:25113](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:25113>) até linha 25179.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'rankativos':
      case 'rankativo':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          
          // Verifica se a preservação do contador está ativada
          const preservarContadorRankativo = groupData.preservarContador === true;
          
          // Verify current group members first
          let currentMembers = AllgroupMembers;
          let validUsers = [];
          
          // Filter out users who have left the group (apenas se preservação não estiver ativada)
          if (!preservarContadorRankativo) {
            groupData.contador = groupData.contador.filter(user => {
              const userId = user.id;
              const isValidMember = currentMembers.includes(userId);
              
              if (!isValidMember) {
                console.log(`[RANKATIVO] Removed departed user: ${userId} (${getUserName(userId)})`);
                return false;
              }
              
              validUsers.push(user);
              return true;
            });
            
            // Save updated data
            fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
          } else {
            // Se preservação estiver ativada, apenas filtra para validUsers sem remover do contador
            validUsers = (groupData.contador || []).filter(user => {
              const userId = user.id;
              return currentMembers.includes(userId);
            });
          }
          
          var blue67;
          blue67 = validUsers.sort((a, b) => (a.figu == undefined ? a.figu = 0 : a.figu + a.msg + a.cmd) < (b.figu == undefined ? b.figu = 0 : b.figu + b.cmd + b.msg) ? 0 : -1);
          var menc;
          menc = [];
          let blad;
          blad = `*🏆 Rank dos ${blue67.length < 10 ? blue67.length : 10} mais ativos do grupo:*\n`;
          for (i6 = 0; i6 < (blue67.length < 10 ? blue67.length : 10); i6++) {
            if (blue67[i6].id) {
              if (i6 != null) {
                blad += `\n*🏅 ${i6 + 1}º Lugar:* @${getUserName(blue67[i6].id)}\n- mensagens encaminhadas: *${blue67[i6].msg}*\n- comandos executados: *${blue67[i6].cmd}*\n- Figurinhas encaminhadas: *${blue67[i6].figu}*\n`;
              }
              if (!groupData.mark) {
                groupData.mark = {};
              }
              if (!['0', 'marca'].includes(groupData.mark[blue67[i6].id])) {
                menc.push(blue67[i6].id);
              }
            }
          }
          await nazu.sendMessage(from, {
            text: blad,
            mentions: menc
          }, {
            quoted: info
          });
        } catch (e) {
          console.error('[RANKATIVO] Erro:', e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`groupData.contador.filter`, `currentMembers.includes`, `console.log`, `validUsers.push`, `fs.writeFileSync`, `JSON.stringify`, `(groupData.contador || []).filter`, `validUsers.sort`, `['0', 'marca'].includes`, `menc.push`, `console.error`


# C0383 — !rankinativos

---
**Comando(s):** `!rankinativos` / `!rankinativo`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:25183 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:25240 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            text: blad,
            mentions: menc
          }, {
            quoted: info
          })
````

Envio em index.js:25248 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 25189:
````javascript
currentMembers = AllgroupMembers
````

Linha 25190:
````javascript
validUsers = []
````

Linha 25195:
````javascript
userId = user.id
````

Linha 25211:
````javascript
validUsers = (groupData.contador || []).filter(user => {
              const userId = user.id;
              return currentMembers.includes(userId);
            })
````

Linha 25212:
````javascript
userId = user.id
````

Linha 25218:
````javascript
blue67 = validUsers.sort((a, b) => {
            const totalA = (a.figu ?? 0) + a.msg + a.cmd;
            const totalB = (b.figu ?? 0) + b.msg + b.cmd;
            return totalA - totalB;
          })
````

Linha 25219:
````javascript
totalA = (a.figu ?? 0) + a.msg + a.cmd
````

Linha 25220:
````javascript
totalB = (b.figu ?? 0) + b.msg + b.cmd
````

Linha 25224:
````javascript
menc = []
````

Linha 25226:
````javascript
blad = `*🗑️ Rank dos ${blue67.length < 10 ? blue67.length : 10} mais inativos do grupo:*\n`
````

Linha 25227:
````javascript
i6 = 0
````

Linha 25231:
````javascript
blad += `\n*🏅 ${i6 + 1}º Lugar:* @${getUserName(blue67[i6].id)}\n- mensagens encaminhadas: *${blue67[i6].msg}*\n- comandos executados: *${blue67[i6].cmd}*\n- Figurinhas encaminhadas: *${blue67[i6].figu}*\n`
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
25183: se (!isGroup)
25193: se (!preservarContador)
25198: se (!isValidMember)
25229: se (i6 != null)
25233: se (!groupData.mark)
25236: se (!['0', 'marca'].includes(groupData.mark[blue67[i6].id]))
````
Barreiras locais de papel/contexto:

index.js:25183
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

**Local:** [index.js:25180](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:25180>) até linha 25250.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'rankinativos':
      case 'rankinativo':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          
          // Verifica se a preservação do contador está ativada
          const preservarContador = groupData.preservarContador === true;
          
          // Verify current group members first
          let currentMembers = AllgroupMembers;
          let validUsers = [];
          
          // Filter out users who have left the group (apenas se preservação não estiver ativada)
          if (!preservarContador) {
            groupData.contador = groupData.contador.filter(user => {
              const userId = user.id;
              const isValidMember = currentMembers.includes(userId);
              
              if (!isValidMember) {
                console.log(`[RANKINATIVO] Removed departed user: ${userId} (${getUserName(userId)})`);
                return false;
              }
              
              validUsers.push(user);
              return true;
            });
            
            // Save updated data
            fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
          } else {
            // Se preservação estiver ativada, apenas filtra para validUsers sem remover do contador
            validUsers = (groupData.contador || []).filter(user => {
              const userId = user.id;
              return currentMembers.includes(userId);
            });
          }
          
          var blue67;
          blue67 = validUsers.sort((a, b) => {
            const totalA = (a.figu ?? 0) + a.msg + a.cmd;
            const totalB = (b.figu ?? 0) + b.msg + b.cmd;
            return totalA - totalB;
          });
          var menc;
          menc = [];
          var blad;
          blad = `*🗑️ Rank dos ${blue67.length < 10 ? blue67.length : 10} mais inativos do grupo:*\n`;
          for (i6 = 0; i6 < (blue67.length < 10 ? blue67.length : 10); i6++) {
            var i6;
            if (i6 != null) {
              var blad;
              blad += `\n*🏅 ${i6 + 1}º Lugar:* @${getUserName(blue67[i6].id)}\n- mensagens encaminhadas: *${blue67[i6].msg}*\n- comandos executados: *${blue67[i6].cmd}*\n- Figurinhas encaminhadas: *${blue67[i6].figu}*\n`;
            }
            if (!groupData.mark) {
              groupData.mark = {};
            }
            if (!['0', 'marca'].includes(groupData.mark[blue67[i6].id])) {
              menc.push(blue67[i6].id);
            }
          }
          await nazu.sendMessage(from, {
            text: blad,
            mentions: menc
          }, {
            quoted: info
          });
        } catch (e) {
          console.error('[RANKINATIVO] Erro:', e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`groupData.contador.filter`, `currentMembers.includes`, `console.log`, `validUsers.push`, `fs.writeFileSync`, `JSON.stringify`, `(groupData.contador || []).filter`, `validUsers.sort`, `['0', 'marca'].includes`, `menc.push`, `console.error`


# C0384 — !checkativo

---
**Comando(s):** `!checkativo`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:25253 — `reply`:

````javascript
reply("Este comando só funciona em grupos.")
````

Envio em index.js:25265 — `reply`:

````javascript
reply("Este usuário não está no grupo.")
````

Envio em index.js:25273 — `reply`:

````javascript
reply(`📊 *Atividade de @${userName}*\n\nNenhum dado encontrado no contador deste grupo.`, {
              mentions: [targetUser]
            })
````

Envio em index.js:25301 — `reply`:

````javascript
reply(checkMessage, {
            mentions: [targetUser]
          })
````

Envio em index.js:25306 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao verificar a atividade. Tente novamente.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 25255:
````javascript
mentionedJids = info.message?.extendedTextMessage?.contextInfo?.mentionedJid || []
````

Linha 25256:
````javascript
targetUser = sender
````

Linha 25260:
````javascript
targetUser = mentionedJids[0]
````

Linha 25269:
````javascript
userData = (groupData.contador || []).find(u => u.id === targetUser)
````

Linha 25270:
````javascript
userName = getUserName(targetUser)
````

Linha 25278:
````javascript
messages = userData.msg || 0
````

Linha 25279:
````javascript
commands = userData.cmd || 0
````

Linha 25280:
````javascript
stickers = userData.figu || 0
````

Linha 25281:
````javascript
total = messages + commands + stickers
````

Linha 25283:
````javascript
lastActivity = userData.lastActivity 
            ? new Date(userData.lastActivity).toLocaleString('pt-BR', {
                timeZone: 'America/Sao_Paulo',
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })
            : 'N/A'
````

Linha 25294:
````javascript
checkMessage = `📊 *Atividade de @${userName}*\n\n` +
            `💬 *Mensagens:* ${messages}\n` +
            `⚒️ *Comandos:* ${commands}\n` +
            `🎨 *Figurinhas:* ${stickers}\n` +
            `📈 *Total:* ${total}\n` +
            `🕐 *Última atividade:* ${lastActivity}`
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
25253: se (!isGroup)
25259: se (mentionedJids.length > 0)
25264: se (!AllgroupMembers.includes(targetUser))
25272: se (!userData)
````
Barreiras locais de papel/contexto:

index.js:25253
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos.");
````

**Local:** [index.js:25251](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:25251>) até linha 25308.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'checkativo':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos.");
          
          const mentionedJids = info.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
          let targetUser = sender;
          
          // Se mencionou alguém, usa o mencionado
          if (mentionedJids.length > 0) {
            targetUser = mentionedJids[0];
          }
          
          // Verifica se o usuário está no grupo
          if (!AllgroupMembers.includes(targetUser)) {
            return reply("Este usuário não está no grupo.");
          }
          
          // Busca os dados do usuário no contador
          const userData = (groupData.contador || []).find(u => u.id === targetUser);
          const userName = getUserName(targetUser);
          
          if (!userData) {
            return reply(`📊 *Atividade de @${userName}*\n\nNenhum dado encontrado no contador deste grupo.`, {
              mentions: [targetUser]
            });
          }
          
          const messages = userData.msg || 0;
          const commands = userData.cmd || 0;
          const stickers = userData.figu || 0;
          const total = messages + commands + stickers;
          
          const lastActivity = userData.lastActivity 
            ? new Date(userData.lastActivity).toLocaleString('pt-BR', {
                timeZone: 'America/Sao_Paulo',
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })
            : 'N/A';
          
          const checkMessage = `📊 *Atividade de @${userName}*\n\n` +
            `💬 *Mensagens:* ${messages}\n` +
            `⚒️ *Comandos:* ${commands}\n` +
            `🎨 *Figurinhas:* ${stickers}\n` +
            `📈 *Total:* ${total}\n` +
            `🕐 *Última atividade:* ${lastActivity}`;
          
          await reply(checkMessage, {
            mentions: [targetUser]
          });
        } catch (e) {
          console.error('[CHECKATIVO] Erro:', e);
          await reply("❌ Ocorreu um erro ao verificar a atividade. Tente novamente.");
        }
        break;
````

### Funções vinculadas

- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`AllgroupMembers.includes`, `(groupData.contador || []).find`, `new Date(userData.lastActivity).toLocaleString`, `console.error`


# C0385 — !atividade

---
**Comando(s):** `!atividade`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:25311 — `reply`:

````javascript
reply("Este comando só funciona em grupos.")
````

Envio em index.js:25329 — `reply`:

````javascript
reply("📊 *Atividade do Grupo*\n\nNenhum usuário no contador ainda.")
````

Envio em index.js:25356 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            text: activityMessage,
            mentions: mentions
          }, {
            quoted: info
          })
````

Envio em index.js:25364 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao mostrar a atividade. Tente novamente.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 25333:
````javascript
sortedUsers = [...groupData.contador].sort((a, b) => {
            const totalA = (a.msg || 0) + (a.cmd || 0) + (a.figu || 0);
            const totalB = (b.msg || 0) + (b.cmd || 0) + (b.figu || 0);
            return totalB - totalA;
          })
````

Linha 25334:
````javascript
totalA = (a.msg || 0) + (a.cmd || 0) + (a.figu || 0)
````

Linha 25335:
````javascript
totalB = (b.msg || 0) + (b.cmd || 0) + (b.figu || 0)
````

Linha 25340:
````javascript
activityMessage = `📊 *Atividade do Grupo*\n\n`
````

Linha 25341:
````javascript
activityMessage += `👥 *Total de usuários:* ${sortedUsers.length}\n\n`
````

Linha 25344:
````javascript
mentions = []
````

Linha 25347:
````javascript
total = (user.msg || 0) + (user.cmd || 0) + (user.figu || 0)
````

Linha 25349:
````javascript
activityMessage += `${index + 1}º @${getUserName(user.id)}\n`
````

Linha 25350:
````javascript
activityMessage += `   💬 Msg: ${user.msg || 0} | ⚒️ Cmd: ${user.cmd || 0} | 🎨 Fig: ${user.figu || 0} | 📈 Total: ${total}\n\n`
````



### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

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
25311: se (!isGroup)
25323: se (isGroup)
25328: se (!groupData.contador || groupData.contador.length === 0)
25346: se (user && user.id)
````
Barreiras locais de papel/contexto:

index.js:25311
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos.");
````

**Local:** [index.js:25309](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:25309>) até linha 25366.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'atividade':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos.");
          
          // Verifica membros atuais do grupo
          const currentMembers = AllgroupMembers;
          
          // Filtra usuários que saíram do grupo
          groupData.contador = (groupData.contador || []).filter(user => {
            return user && user.id && currentMembers.includes(user.id);
          });
          
          // Salva dados atualizados
          writeJsonFile(groupFile, groupData);
          if (isGroup) {
            optimizer.invalidateGroup(from);
          }
          
          // Verifica se há usuários no contador
          if (!groupData.contador || groupData.contador.length === 0) {
            return reply("📊 *Atividade do Grupo*\n\nNenhum usuário no contador ainda.");
          }
          
          // Ordena por atividade total (mensagens + comandos + figurinhas)
          const sortedUsers = [...groupData.contador].sort((a, b) => {
            const totalA = (a.msg || 0) + (a.cmd || 0) + (a.figu || 0);
            const totalB = (b.msg || 0) + (b.cmd || 0) + (b.figu || 0);
            return totalB - totalA;
          });
          
          // Monta a mensagem
          let activityMessage = `📊 *Atividade do Grupo*\n\n`;
          activityMessage += `👥 *Total de usuários:* ${sortedUsers.length}\n\n`;
          
          // Lista todos os usuários com suas estatísticas
          const mentions = [];
          sortedUsers.forEach((user, index) => {
            if (user && user.id) {
              const total = (user.msg || 0) + (user.cmd || 0) + (user.figu || 0);
              
              activityMessage += `${index + 1}º @${getUserName(user.id)}\n`;
              activityMessage += `   💬 Msg: ${user.msg || 0} | ⚒️ Cmd: ${user.cmd || 0} | 🎨 Fig: ${user.figu || 0} | 📈 Total: ${total}\n\n`;
              
              mentions.push(user.id);
            }
          });
          
          await nazu.sendMessage(from, {
            text: activityMessage,
            mentions: mentions
          }, {
            quoted: info
          });
        } catch (e) {
          console.error('[ATIVIDADE] Erro:', e);
          await reply("❌ Ocorreu um erro ao mostrar a atividade. Tente novamente.");
        }
        break;
````

### Funções vinculadas

- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`(groupData.contador || []).filter`, `currentMembers.includes`, `optimizer.invalidateGroup`, `[...groupData.contador].sort`, `sortedUsers.forEach`, `mentions.push`, `console.error`


# C0386 — !totalcmd

---
**Comando(s):** `!totalcmd` / `!totalcomando`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:25373 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                text: `╭〔 🤖 *Meus Comandos* 〕╮\n` + `┣ 📌 Total: *${comandos.length}* comandos\n` + `╰━━━━━━━━━━━━━━━╯`
              }, {
                quoted: info
              })
````

Envio em index.js:25381 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 25372:
````javascript
comandos = [...data.matchAll(/case [`'"](\w+)[`'"]/g)].map(m => m[1])
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFile(__dirname + '/index.js', 'utf8', async (err, data) => {
            if (err) throw err;
            const comandos = [...data.matchAll(/case [`'"](\w+)[`'"]/g)].map(m => m[1]);
            await nazu.sendMessage(from, {
                text: `╭〔 🤖 *Meus Comandos* 〕╮\n` + `┣ 📌 Total: *${comandos.length}* comandos\n` + `╰━━━━━━━━━━━━━━━╯`
              }, {
                quoted: info
              });
          })
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
25371: se (err)
````

**Local:** [index.js:25367](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:25367>) até linha 25383.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'totalcmd':
      case 'totalcomando':
        try {
          fs.readFile(__dirname + '/index.js', 'utf8', async (err, data) => {
            if (err) throw err;
            const comandos = [...data.matchAll(/case [`'"](\w+)[`'"]/g)].map(m => m[1]);
            await nazu.sendMessage(from, {
                text: `╭〔 🤖 *Meus Comandos* 〕╮\n` + `┣ 📌 Total: *${comandos.length}* comandos\n` + `╰━━━━━━━━━━━━━━━╯`
              }, {
                quoted: info
              });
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

`fs.readFile`, `[...data.matchAll(/case [`'"](\w+)[`'"]/g)].map`, `data.matchAll`, `console.error`


# C0387 — !meustatus

---
**Comando(s):** `!meustatus`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:25424 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              image: {
                url: profilePic
              },
              caption: statusMessage,
              mentions: [sender]
            }, {
              quoted: info
            })
````

Envio em index.js:25434 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              text: statusMessage,
              mentions: [sender]
            }, {
              quoted: info
            })
````

Envio em index.js:25443 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 25386:
````javascript
groupMessages = 0
````

Linha 25387:
````javascript
groupCommands = 0
````

Linha 25388:
````javascript
groupStickers = 0
````

Linha 25390:
````javascript
userData = groupData.contador.find(u => u.id === sender)
````

Linha 25392:
````javascript
groupMessages = userData.msg || 0
````

Linha 25393:
````javascript
groupCommands = userData.cmd || 0
````

Linha 25394:
````javascript
groupStickers = userData.figu || 0
````

Linha 25397:
````javascript
totalMessages = 0
````

Linha 25398:
````javascript
totalCommands = 0
````

Linha 25399:
````javascript
totalStickers = 0
````

Linha 25403:
````javascript
groupData = JSON.parse(fs.readFileSync(pathz.join(GRUPOS_DIR, file)))
````

Linha 25405:
````javascript
userData = groupData.contador.find(u => u.id === sender)
````

Linha 25407:
````javascript
totalMessages += userData.msg || 0
````

Linha 25408:
````javascript
totalCommands += userData.cmd || 0
````

Linha 25409:
````javascript
totalStickers += userData.figu || 0
````

Linha 25416:
````javascript
userName = pushname || getUserName(sender)
````

Linha 25417:
````javascript
userStatus = isOwner ? 'Dono' : isPremium ? 'Premium' : isGroupAdmin ? 'Admin' : 'Membro'
````

Linha 25418:
````javascript
profilePic = null
````

Linha 25420:
````javascript
profilePic = await nazu.profilePictureUrl(sender, 'image')
````

Linha 25422:
````javascript
statusMessage = `📊 *Meu Status - ${userName}* 📊\n\n👤 *Nome*: ${userName}\n📱 *Número*: @${getUserName(sender)}\n⭐ *Status*: ${userStatus}\n\n${isGroup ? `\n📌 *No Grupo: ${groupName}*\n💬 Mensagens: ${groupMessages}\n⚒️ Comandos: ${groupCommands}\n🎨 Figurinhas: ${groupStickers}\n` : ''}\n\n🌐 *Geral (Todos os Grupos)*\n💬 Mensagens: ${totalMessages}\n⚒️ Comandos: ${totalCommands}\n🎨 Figurinhas: ${totalStickers}\n\n✨ *Bot*: ${nomebot} by ${nomedono} ✨`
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
fs.readFileSync(pathz.join(GRUPOS_DIR, file))

image: {
                url: profilePic
              } (linha 25425)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
25389: se (isGroup && groupData.contador && Array.isArray(groupData.contador))
25391: se (userData)
25404: se (groupData.contador && Array.isArray(groupData.contador))
25406: se (userData)
25423: se (profilePic)
````

**Local:** [index.js:25384](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:25384>) até linha 25445.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'meustatus':
        try {
          let groupMessages = 0;
          let groupCommands = 0;
          let groupStickers = 0;
          if (isGroup && groupData.contador && Array.isArray(groupData.contador)) {
            const userData = groupData.contador.find(u => u.id === sender);
            if (userData) {
              groupMessages = userData.msg || 0;
              groupCommands = userData.cmd || 0;
              groupStickers = userData.figu || 0;
            }
          }
          let totalMessages = 0;
          let totalCommands = 0;
          let totalStickers = 0;
          const groupFiles = fs.readdirSync(GRUPOS_DIR).filter(file => file.endsWith('.json'));
          for (const file of groupFiles) {
            try {
              const groupData = JSON.parse(fs.readFileSync(pathz.join(GRUPOS_DIR, file)));
              if (groupData.contador && Array.isArray(groupData.contador)) {
                const userData = groupData.contador.find(u => u.id === sender);
                if (userData) {
                  totalMessages += userData.msg || 0;
                  totalCommands += userData.cmd || 0;
                  totalStickers += userData.figu || 0;
                }
              }
            } catch (e) {
              console.error(`Erro ao ler ${file}:`, e);
            }
          }
          const userName = pushname || getUserName(sender);
          const userStatus = isOwner ? 'Dono' : isPremium ? 'Premium' : isGroupAdmin ? 'Admin' : 'Membro';
          let profilePic = null;
          try {
            profilePic = await nazu.profilePictureUrl(sender, 'image');
          } catch (e) {}
          const statusMessage = `📊 *Meu Status - ${userName}* 📊\n\n👤 *Nome*: ${userName}\n📱 *Número*: @${getUserName(sender)}\n⭐ *Status*: ${userStatus}\n\n${isGroup ? `\n📌 *No Grupo: ${groupName}*\n💬 Mensagens: ${groupMessages}\n⚒️ Comandos: ${groupCommands}\n🎨 Figurinhas: ${groupStickers}\n` : ''}\n\n🌐 *Geral (Todos os Grupos)*\n💬 Mensagens: ${totalMessages}\n⚒️ Comandos: ${totalCommands}\n🎨 Figurinhas: ${totalStickers}\n\n✨ *Bot*: ${nomebot} by ${nomedono} ✨`;
          if (profilePic) {
            await nazu.sendMessage(from, {
              image: {
                url: profilePic
              },
              caption: statusMessage,
              mentions: [sender]
            }, {
              quoted: info
            });
          } else {
            await nazu.sendMessage(from, {
              text: statusMessage,
              mentions: [sender]
            }, {
              quoted: info
            });
          }
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Array.isArray`, `groupData.contador.find`, `fs.readdirSync(GRUPOS_DIR).filter`, `fs.readdirSync`, `file.endsWith`, `JSON.parse`, `fs.readFileSync`, `pathz.join`, `console.error`, `nazu.profilePictureUrl`


# C0388 — !infoserver

---
**Comando(s):** `!infoserver`

**Permissão:** Somente dono.

````javascript
if (!isOwner) {
          await reply('🚫 *Ops! Você não tem permissão!* 😅\n\n🌸 *Este comando é só para o dono*\nInformações do servidor são confidenciais! ✨');
          break;
        }
````


**Resposta:**

Envio em index.js:25448 — `reply`:

````javascript
reply('🚫 *Ops! Você não tem permissão!* 😅\n\n🌸 *Este comando é só para o dono*\nInformações do servidor são confidenciais! ✨')
````

Envio em index.js:25633 — `reply`:

````javascript
reply(infoServerMessage)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 25451:
````javascript
serverUptime = process.uptime()
````

Linha 25452:
````javascript
serverUptimeFormatted = formatUptime(serverUptime, true)
````

Linha 25453:
````javascript
serverMemUsage = process.memoryUsage()
````

Linha 25454:
````javascript
serverMemUsed = (serverMemUsage.heapUsed / 1024 / 1024).toFixed(2)
````

Linha 25455:
````javascript
serverMemTotal = (serverMemUsage.heapTotal / 1024 / 1024).toFixed(2)
````

Linha 25456:
````javascript
serverMemRss = (serverMemUsage.rss / 1024 / 1024).toFixed(2)
````

Linha 25457:
````javascript
serverMemExternal = (serverMemUsage.external / 1024 / 1024).toFixed(2)
````

Linha 25458:
````javascript
serverCpuUsage = process.cpuUsage()
````

Linha 25459:
````javascript
serverCpuUser = (serverCpuUsage.user / 1000000).toFixed(2)
````

Linha 25460:
````javascript
serverCpuSystem = (serverCpuUsage.system / 1000000).toFixed(2)
````

Linha 25461:
````javascript
serverOsInfo = {
          platform: os.platform(),
          arch: os.arch(),
          release: os.release(),
          hostname: os.hostname(),
          type: os.type(),
          endianness: os.endianness()
        }
````

Linha 25469:
````javascript
serverFreeMemory = (os.freemem() / 1024 / 1024 / 1024).toFixed(2)
````

Linha 25470:
````javascript
serverTotalMemory = (os.totalmem() / 1024 / 1024 / 1024).toFixed(2)
````

Linha 25471:
````javascript
serverLoadAvg = os.loadavg()
````

Linha 25472:
````javascript
serverCpuCount = os.cpus().length
````

Linha 25473:
````javascript
serverCpuModel = os.cpus()[0]?.model || 'Desconhecido'
````

Linha 25474:
````javascript
serverNetworkInterfaces = os.networkInterfaces()
````

Linha 25475:
````javascript
serverInterfaces = Object.keys(serverNetworkInterfaces).length
````

Linha 25476:
````javascript
currentServerTime = new Date().toLocaleString('pt-BR', {
          timeZone: 'America/Sao_Paulo',
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        })
````

Linha 25485:
````javascript
nodeVersion = process.version
````

Linha 25486:
````javascript
osUptime = (os.uptime() / 3600).toFixed(2)
````

Linha 25487:
````javascript
networkDetails = ''
````

Linha 25490:
````javascript
networkDetails += `├ ${name} (${iface.family}): ${iface.address}\n`
````

Linha 25493:
````javascript
diskInfo = {
          totalGb: 0,
          freeGb: 0,
          usedGb: 0,
          percentUsed: 0
        }
````

Linha 25500:
````javascript
diskInfo = await getDiskSpaceInfo()
````

Linha 25504:
````javascript
diskFree = diskInfo.freeGb
````

Linha 25505:
````javascript
diskTotal = diskInfo.totalGb
````

Linha 25506:
````javascript
diskUsed = diskInfo.usedGb
````

Linha 25507:
````javascript
diskUsagePercent = diskInfo.percentUsed
````

Linha 25508:
````javascript
startUsage = process.cpuUsage()
````

Linha 25510:
````javascript
endUsage = process.cpuUsage(startUsage)
````

Linha 25511:
````javascript
cpuPercent = ((endUsage.user + endUsage.system) / 10000).toFixed(1)
````

Linha 25512:
````javascript
startTime = Date.now()
````

Linha 25513:
````javascript
endTime = Date.now()
````

Linha 25514:
````javascript
latency = endTime - startTime
````

Linha 25515:
````javascript
networkLatency = 'N/A'
````

Linha 25517:
````javascript
startNetworkTest = Date.now()
````

Linha 25526:
````javascript
endNetworkTest = Date.now()
````

Linha 25527:
````javascript
networkLatency = `${endNetworkTest - startNetworkTest}ms`
````

Linha 25529:
````javascript
networkLatency = 'Erro ao testar'
````

Linha 25532:
````javascript
infoServerMessage = `🌸 ═════════════════════ 🌸\n`
````

Linha 25534:
````javascript
infoServerMessage += `    *INFORMAÇÕES DO SERVIDOR*\n`
````

Linha 25536:
````javascript
infoServerMessage += `🌸 ═════════════════════ 🌸\n\n`
````

Linha 25538:
````javascript
infoServerMessage += `🖥️ *Sistema Operacional:* 🏠\n`
````

Linha 25540:
````javascript
infoServerMessage += `├ 🟢 Node.js: ${nodeVersion}\n`
````

Linha 25542:
````javascript
infoServerMessage += `├ 💻 Plataforma: ${serverOsInfo.platform}\n`
````

Linha 25544:
````javascript
infoServerMessage += `├ 🏗️ Arquitetura: ${serverOsInfo.arch}\n`
````

Linha 25546:
````javascript
infoServerMessage += `├ 🔧 Tipo: ${serverOsInfo.type}\n`
````

Linha 25548:
````javascript
infoServerMessage += `├ 📋 Release: ${serverOsInfo.release}\n`
````

Linha 25550:
````javascript
infoServerMessage += `├ 🏷️ Hostname: ${serverOsInfo.hostname}\n`
````

Linha 25552:
````javascript
infoServerMessage += `├ 🔄 Endianness: ${serverOsInfo.endianness}\n`
````

Linha 25554:
````javascript
infoServerMessage += `├ ⏳ Sistema online há: ${osUptime} horas\n`
````

Linha 25556:
````javascript
infoServerMessage += `└ 📅 Hora atual: ${currentServerTime}\n\n`
````

Linha 25558:
````javascript
infoServerMessage += `⚡ *Processador (CPU):* 🧠\n`
````

Linha 25560:
````javascript
infoServerMessage += `├ 🔢 Núcleos: ${serverCpuCount}\n`
````

Linha 25562:
````javascript
infoServerMessage += `├ 🏷️ Modelo: ${serverCpuModel}\n`
````

Linha 25564:
````javascript
infoServerMessage += `├ 👤 Tempo usuário: ${serverCpuUser}s\n`
````

Linha 25566:
````javascript
infoServerMessage += `├ ⚙️ Tempo sistema: ${serverCpuSystem}s\n`
````

Linha 25568:
````javascript
infoServerMessage += `├ 📈 Uso CPU atual: ${cpuPercent}%\n`
````

Linha 25570:
````javascript
infoServerMessage += `├ 📊 Load 1min: ${serverLoadAvg[0].toFixed(2)}\n`
````

Linha 25572:
````javascript
infoServerMessage += `├ 📈 Load 5min: ${serverLoadAvg[1].toFixed(2)}\n`
````

Linha 25574:
````javascript
infoServerMessage += `└ 📉 Load 15min: ${serverLoadAvg[2].toFixed(2)}\n\n`
````

Linha 25575:
````javascript
memoryUsagePercent = ((serverTotalMemory - serverFreeMemory) / serverTotalMemory * 100).toFixed(1)
````

Linha 25576:
````javascript
memoryEmoji = memoryUsagePercent > 80 ? '⚠️' : '✅'
````

Linha 25577:
````javascript
memoryBar = '█'.repeat(memoryUsagePercent / 10) + '-'.repeat(10 - memoryUsagePercent / 10)
````

Linha 25579:
````javascript
infoServerMessage += `💾 *Memória do Sistema:* 🧠\n`
````

Linha 25581:
````javascript
infoServerMessage += `├ 🆓 RAM Livre: ${serverFreeMemory} GB\n`
````

Linha 25583:
````javascript
infoServerMessage += `├ 📊 RAM Total: ${serverTotalMemory} GB\n`
````

Linha 25585:
````javascript
infoServerMessage += `├ 📈 RAM Usada: ${(serverTotalMemory - serverFreeMemory).toFixed(2)} GB\n`
````

Linha 25587:
````javascript
infoServerMessage += `└ ${memoryEmoji} Uso: [${memoryBar}] ${memoryUsagePercent}%\n\n`
````

Linha 25588:
````javascript
botMemoryUsagePercent = (serverMemUsed / serverMemTotal * 100).toFixed(1)
````

Linha 25589:
````javascript
botMemoryEmoji = botMemoryUsagePercent > 80 ? '⚠️' : '✅'
````

Linha 25590:
````javascript
botMemoryBar = '█'.repeat(botMemoryUsagePercent / 10) + '-'.repeat(10 - botMemoryUsagePercent / 10)
````

Linha 25592:
````javascript
infoServerMessage += `🤖 *Memória da ${nomebot}:* 💖\n`
````

Linha 25594:
````javascript
infoServerMessage += `├ 🧠 Heap Usado: ${serverMemUsed} MB\n`
````

Linha 25596:
````javascript
infoServerMessage += `├ 📦 Heap Total: ${serverMemTotal} MB\n`
````

Linha 25598:
````javascript
infoServerMessage += `├ 🏠 RSS: ${serverMemRss} MB\n`
````

Linha 25600:
````javascript
infoServerMessage += `├ 🔗 Externo: ${serverMemExternal} MB\n`
````

Linha 25602:
````javascript
infoServerMessage += `└ ${botMemoryEmoji} Eficiência: [${botMemoryBar}] ${botMemoryUsagePercent}%\n\n`
````

Linha 25604:
````javascript
infoServerMessage += `🌐 *Rede e Conectividade:* 🔗\n`
````

Linha 25606:
````javascript
infoServerMessage += `├ 🔌 Interfaces: ${serverInterfaces}\n`
````

Linha 25608:
````javascript
infoServerMessage += networkDetails
````

Linha 25610:
````javascript
infoServerMessage += `├ 📡 Status: Online\n`
````

Linha 25612:
````javascript
infoServerMessage += `├ ⏱️ Latência de Rede: ${networkLatency}\n`
````

Linha 25614:
````javascript
infoServerMessage += `└ 🛡️ Firewall: Ativo\n\n`
````

Linha 25615:
````javascript
diskEmoji = diskUsagePercent > 80 ? '⚠️' : '✅'
````

Linha 25616:
````javascript
diskBar = '█'.repeat(diskUsagePercent / 10) + '-'.repeat(10 - diskUsagePercent / 10)
````

Linha 25618:
````javascript
infoServerMessage += `💽 *Armazenamento:* 💿\n`
````

Linha 25620:
````javascript
infoServerMessage += `├ 🆓 Livre: ${diskFree} GB\n`
````

Linha 25622:
````javascript
infoServerMessage += `├ 📊 Total: ${diskTotal} GB\n`
````

Linha 25624:
````javascript
infoServerMessage += `├ 📈 Usado: ${diskUsed} GB\n`
````

Linha 25626:
````javascript
infoServerMessage += `└ ${diskEmoji} Uso: [${diskBar}] ${diskUsagePercent}%\n\n`
````

Linha 25628:
````javascript
infoServerMessage += `⏰ *Tempo e Latência:* 🕐\n`
````

Linha 25630:
````javascript
infoServerMessage += `├ ⏱️ Latência do Bot: ${latency}ms\n`
````

Linha 25632:
````javascript
infoServerMessage += `└ 🚀 Bot online há: ${serverUptimeFormatted}\n`
````



### Retorno de formatUptime — [start/dados/src/utils/helpers.js:191](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:191>)

### Retorno de getDiskSpaceInfo — [index.js:34290](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:34290>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 34318:
````javascript
return defaultResult;
````

Linha 34332:
````javascript
return defaultResult;
````

Linha 34336:
````javascript
return defaultResult;
````

Linha 34344:
````javascript
return {
        totalGb,
        freeGb,
        usedGb,
        percentUsed
      };
````

Linha 34355:
````javascript
return defaultResult;
````

Linha 34359:
````javascript
return {
      totalGb: 'N/A',
      freeGb: 'N/A',
      usedGb: 'N/A',
      percentUsed: 'N/A'
    };
````

Montagem dos retornos:

Linha 34293:
````javascript
totalBytes = 0
````

Linha 34294:
````javascript
freeBytes = 0
````

Linha 34295:
````javascript
defaultResult = {
      totalGb: 'N/A',
      freeGb: 'N/A',
      usedGb: 'N/A',
      percentUsed: 'N/A'
    }
````

Linha 34304:
````javascript
driveLetter = pathz.parse(scriptPath).root.charAt(0)
````

Linha 34305:
````javascript
command = `fsutil volume diskfree ${driveLetter}:`
````

Linha 34306:
````javascript
output = execSync(command).toString()
````

Linha 34307:
````javascript
lines = output.split('\n')
````

Linha 34308:
````javascript
freeLine = lines.find(line => line.includes('Total # of free bytes'))
````

Linha 34309:
````javascript
totalLine = lines.find(line => line.includes('Total # of bytes'))
````

Linha 34311:
````javascript
freeBytes = parseFloat(freeLine.split(':')[1].trim().replace(/\./g, ''))
````

Linha 34314:
````javascript
totalBytes = parseFloat(totalLine.split(':')[1].trim().replace(/\./g, ''))
````

Linha 34322:
````javascript
command = 'df -k .'
````

Linha 34323:
````javascript
output = execSync(command).toString()
````

Linha 34324:
````javascript
lines = output.split('\n')
````

Linha 34326:
````javascript
parts = lines[1].split(/\s+/)
````

Linha 34327:
````javascript
totalBytes = parseInt(parts[1]) * 1024
````

Linha 34328:
````javascript
freeBytes = parseInt(parts[3]) * 1024
````

Linha 34339:
````javascript
usedBytes = totalBytes - freeBytes
````

Linha 34340:
````javascript
totalGb = (totalBytes / 1024 / 1024 / 1024).toFixed(2)
````

Linha 34341:
````javascript
freeGb = (freeBytes / 1024 / 1024 / 1024).toFixed(2)
````

Linha 34342:
````javascript
usedGb = (usedBytes / 1024 / 1024 / 1024).toFixed(2)
````

Linha 34343:
````javascript
percentUsed = (usedBytes / totalBytes * 100).toFixed(1) + '%'
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
25447: se (!isOwner)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
25509: setTimeout — intervalo: 1000
25524: setTimeout — intervalo: () => reject(new Error('Timeout'))
````
Barreiras locais de papel/contexto:

index.js:25447
````javascript
if (!isOwner) {
          await reply('🚫 *Ops! Você não tem permissão!* 😅\n\n🌸 *Este comando é só para o dono*\nInformações do servidor são confidenciais! ✨');
          break;
        }
````

**Local:** [index.js:25446](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:25446>) até linha 25634.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'infoserver':
        if (!isOwner) {
          await reply('🚫 *Ops! Você não tem permissão!* 😅\n\n🌸 *Este comando é só para o dono*\nInformações do servidor são confidenciais! ✨');
          break;
        }
        const serverUptime = process.uptime();
        const serverUptimeFormatted = formatUptime(serverUptime, true);
        const serverMemUsage = process.memoryUsage();
        const serverMemUsed = (serverMemUsage.heapUsed / 1024 / 1024).toFixed(2);
        const serverMemTotal = (serverMemUsage.heapTotal / 1024 / 1024).toFixed(2);
        const serverMemRss = (serverMemUsage.rss / 1024 / 1024).toFixed(2);
        const serverMemExternal = (serverMemUsage.external / 1024 / 1024).toFixed(2);
        const serverCpuUsage = process.cpuUsage();
        const serverCpuUser = (serverCpuUsage.user / 1000000).toFixed(2);
        const serverCpuSystem = (serverCpuUsage.system / 1000000).toFixed(2);
        const serverOsInfo = {
          platform: os.platform(),
          arch: os.arch(),
          release: os.release(),
          hostname: os.hostname(),
          type: os.type(),
          endianness: os.endianness()
        };
        const serverFreeMemory = (os.freemem() / 1024 / 1024 / 1024).toFixed(2);
        const serverTotalMemory = (os.totalmem() / 1024 / 1024 / 1024).toFixed(2);
        const serverLoadAvg = os.loadavg();
        const serverCpuCount = os.cpus().length;
        const serverCpuModel = os.cpus()[0]?.model || 'Desconhecido';
        const serverNetworkInterfaces = os.networkInterfaces();
        const serverInterfaces = Object.keys(serverNetworkInterfaces).length;
        const currentServerTime = new Date().toLocaleString('pt-BR', {
          timeZone: 'America/Sao_Paulo',
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        });
        const nodeVersion = process.version;
        const osUptime = (os.uptime() / 3600).toFixed(2);
        let networkDetails = '';
        for (const [name, interfaces] of Object.entries(serverNetworkInterfaces)) {
          interfaces.forEach(iface => {
            networkDetails += `├ ${name} (${iface.family}): ${iface.address}\n`;
          });
        }
        let diskInfo = {
          totalGb: 0,
          freeGb: 0,
          usedGb: 0,
          percentUsed: 0
        };
        try {
          diskInfo = await getDiskSpaceInfo();
        } catch (error) {
          console.error('Erro ao obter informações de disco:', error);
        }
        const diskFree = diskInfo.freeGb;
        const diskTotal = diskInfo.totalGb;
        const diskUsed = diskInfo.usedGb;
        const diskUsagePercent = diskInfo.percentUsed;
        const startUsage = process.cpuUsage();
        await new Promise(resolve => setTimeout(resolve, 1000));
        const endUsage = process.cpuUsage(startUsage);
        const cpuPercent = ((endUsage.user + endUsage.system) / 10000).toFixed(1);
        const startTime = Date.now();
        const endTime = Date.now();
        const latency = endTime - startTime;
        let networkLatency = 'N/A';
        try {
          const startNetworkTest = Date.now();
          await new Promise((resolve, reject) => {
            const req = https.get('https://www.google.com', res => {
              res.on('data', () => {});
              res.on('end', () => resolve());
            });
            req.on('error', err => reject(err));
            req.setTimeout(5000, () => reject(new Error('Timeout')));
          });
          const endNetworkTest = Date.now();
          networkLatency = `${endNetworkTest - startNetworkTest}ms`;
        } catch (error) {
          networkLatency = 'Erro ao testar';
          console.error('Erro ao testar latência de rede:', error);
        }
        let infoServerMessage = `🌸 ═════════════════════ 🌸\n`;
        
        infoServerMessage += `    *INFORMAÇÕES DO SERVIDOR*\n`;
        
        infoServerMessage += `🌸 ═════════════════════ 🌸\n\n`;
        
        infoServerMessage += `🖥️ *Sistema Operacional:* 🏠\n`;
        
        infoServerMessage += `├ 🟢 Node.js: ${nodeVersion}\n`;
        
        infoServerMessage += `├ 💻 Plataforma: ${serverOsInfo.platform}\n`;
        
        infoServerMessage += `├ 🏗️ Arquitetura: ${serverOsInfo.arch}\n`;
        
        infoServerMessage += `├ 🔧 Tipo: ${serverOsInfo.type}\n`;
        
        infoServerMessage += `├ 📋 Release: ${serverOsInfo.release}\n`;
        
        infoServerMessage += `├ 🏷️ Hostname: ${serverOsInfo.hostname}\n`;
        
        infoServerMessage += `├ 🔄 Endianness: ${serverOsInfo.endianness}\n`;
        
        infoServerMessage += `├ ⏳ Sistema online há: ${osUptime} horas\n`;
        
        infoServerMessage += `└ 📅 Hora atual: ${currentServerTime}\n\n`;
        
        infoServerMessage += `⚡ *Processador (CPU):* 🧠\n`;
        
        infoServerMessage += `├ 🔢 Núcleos: ${serverCpuCount}\n`;
        
        infoServerMessage += `├ 🏷️ Modelo: ${serverCpuModel}\n`;
        
        infoServerMessage += `├ 👤 Tempo usuário: ${serverCpuUser}s\n`;
        
        infoServerMessage += `├ ⚙️ Tempo sistema: ${serverCpuSystem}s\n`;
        
        infoServerMessage += `├ 📈 Uso CPU atual: ${cpuPercent}%\n`;
        
        infoServerMessage += `├ 📊 Load 1min: ${serverLoadAvg[0].toFixed(2)}\n`;
        
        infoServerMessage += `├ 📈 Load 5min: ${serverLoadAvg[1].toFixed(2)}\n`;
        
        infoServerMessage += `└ 📉 Load 15min: ${serverLoadAvg[2].toFixed(2)}\n\n`;
        const memoryUsagePercent = ((serverTotalMemory - serverFreeMemory) / serverTotalMemory * 100).toFixed(1);
        const memoryEmoji = memoryUsagePercent > 80 ? '⚠️' : '✅';
        const memoryBar = '█'.repeat(memoryUsagePercent / 10) + '-'.repeat(10 - memoryUsagePercent / 10);
        
        infoServerMessage += `💾 *Memória do Sistema:* 🧠\n`;
        
        infoServerMessage += `├ 🆓 RAM Livre: ${serverFreeMemory} GB\n`;
        
        infoServerMessage += `├ 📊 RAM Total: ${serverTotalMemory} GB\n`;
        
        infoServerMessage += `├ 📈 RAM Usada: ${(serverTotalMemory - serverFreeMemory).toFixed(2)} GB\n`;
        
        infoServerMessage += `└ ${memoryEmoji} Uso: [${memoryBar}] ${memoryUsagePercent}%\n\n`;
        const botMemoryUsagePercent = (serverMemUsed / serverMemTotal * 100).toFixed(1);
        const botMemoryEmoji = botMemoryUsagePercent > 80 ? '⚠️' : '✅';
        const botMemoryBar = '█'.repeat(botMemoryUsagePercent / 10) + '-'.repeat(10 - botMemoryUsagePercent / 10);
        
        infoServerMessage += `🤖 *Memória da ${nomebot}:* 💖\n`;
        
        infoServerMessage += `├ 🧠 Heap Usado: ${serverMemUsed} MB\n`;
        
        infoServerMessage += `├ 📦 Heap Total: ${serverMemTotal} MB\n`;
        
        infoServerMessage += `├ 🏠 RSS: ${serverMemRss} MB\n`;
        
        infoServerMessage += `├ 🔗 Externo: ${serverMemExternal} MB\n`;
        
        infoServerMessage += `└ ${botMemoryEmoji} Eficiência: [${botMemoryBar}] ${botMemoryUsagePercent}%\n\n`;
        
        infoServerMessage += `🌐 *Rede e Conectividade:* 🔗\n`;
        
        infoServerMessage += `├ 🔌 Interfaces: ${serverInterfaces}\n`;
        
        infoServerMessage += networkDetails;
        
        infoServerMessage += `├ 📡 Status: Online\n`;
        
        infoServerMessage += `├ ⏱️ Latência de Rede: ${networkLatency}\n`;
        
        infoServerMessage += `└ 🛡️ Firewall: Ativo\n\n`;
        const diskEmoji = diskUsagePercent > 80 ? '⚠️' : '✅';
        const diskBar = '█'.repeat(diskUsagePercent / 10) + '-'.repeat(10 - diskUsagePercent / 10);
        
        infoServerMessage += `💽 *Armazenamento:* 💿\n`;
        
        infoServerMessage += `├ 🆓 Livre: ${diskFree} GB\n`;
        
        infoServerMessage += `├ 📊 Total: ${diskTotal} GB\n`;
        
        infoServerMessage += `├ 📈 Usado: ${diskUsed} GB\n`;
        
        infoServerMessage += `└ ${diskEmoji} Uso: [${diskBar}] ${diskUsagePercent}%\n\n`;
        
        infoServerMessage += `⏰ *Tempo e Latência:* 🕐\n`;
        
        infoServerMessage += `├ ⏱️ Latência do Bot: ${latency}ms\n`;
        
        infoServerMessage += `└ 🚀 Bot online há: ${serverUptimeFormatted}\n`;
        await reply(infoServerMessage);
        break;
````

### Funções vinculadas

- [formatUptime — start/dados/src/utils/helpers.js:191](../funcoes/F01379.md)
- [getDiskSpaceInfo — index.js:34290](../funcoes/F00129.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`process.uptime`, `process.memoryUsage`, `(serverMemUsage.heapUsed / 1024 / 1024).toFixed`, `(serverMemUsage.heapTotal / 1024 / 1024).toFixed`, `(serverMemUsage.rss / 1024 / 1024).toFixed`, `(serverMemUsage.external / 1024 / 1024).toFixed`, `process.cpuUsage`, `(serverCpuUsage.user / 1000000).toFixed`, `(serverCpuUsage.system / 1000000).toFixed`, `os.platform`, `os.arch`, `os.release`, `os.hostname`, `os.type`, `os.endianness`, `(os.freemem() / 1024 / 1024 / 1024).toFixed`, `os.freemem`, `(os.totalmem() / 1024 / 1024 / 1024).toFixed`, `os.totalmem`, `os.loadavg`, `os.cpus`, `os.networkInterfaces`, `Object.keys`, `new Date().toLocaleString`, `(os.uptime() / 3600).toFixed`, `os.uptime`, `Object.entries`, `interfaces.forEach`, `console.error`, `setTimeout`, `((endUsage.user + endUsage.system) / 10000).toFixed`, `Date.now`, `https.get`, `res.on`, `resolve`, `req.on`, `reject`, `req.setTimeout`, `serverLoadAvg[0].toFixed`, `serverLoadAvg[1].toFixed`, `serverLoadAvg[2].toFixed`, `((serverTotalMemory - serverFreeMemory) / serverTotalMemory * 100).toFixed`, `'█'.repeat`, `'-'.repeat`, `(serverTotalMemory - serverFreeMemory).toFixed`, `(serverMemUsed / serverMemTotal * 100).toFixed`


# C0389 — !statusbot

---
**Comando(s):** `!statusbot` / `!infobot` / `!botinfo`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:25669 — `reply`:

````javascript
reply(lines)
````

Envio em index.js:25672 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 25639:
````javascript
botUptime = formatUptime(process.uptime(), true)
````

Linha 25640:
````javascript
botMemUsage = process.memoryUsage()
````

Linha 25641:
````javascript
memUsed = (botMemUsage.heapUsed / 1024 / 1024).toFixed(2)
````

Linha 25642:
````javascript
memTotal = (botMemUsage.heapTotal / 1024 / 1024).toFixed(2)
````

Linha 25643:
````javascript
allGroups = await nazu.groupFetchAllParticipating()
````

Linha 25644:
````javascript
totalGroups = Object.keys(allGroups).length
````

Linha 25645:
````javascript
totalUsers = 0
````

Linha 25647:
````javascript
totalUsers += group.participants.length
````

Linha 25649:
````javascript
botStatus = botState.status === 'on' ? '✅ Online' : '❌ Offline'
````

Linha 25650:
````javascript
rentalMode = isRentalModeActive() ? '✅ Ativo' : '❌ Desativo'
````

Linha 25651:
````javascript
nodeVersion = process.version
````

Linha 25652:
````javascript
platform = os.platform()
````

Linha 25653:
````javascript
totalCommands = 0
````

Linha 25655:
````javascript
indexContent = fs.readFileSync(__dirname + '/index.js', 'utf-8')
````

Linha 25656:
````javascript
comandos = [...indexContent.matchAll(/case [`'"](\w+)[`'"]/g)].map(m => m[1])
````

Linha 25657:
````javascript
totalCommands = comandos.length
````

Linha 25659:
````javascript
totalCommands = 'N/A'
````

Linha 25661:
````javascript
premiumUsers = Object.keys(premiumListaZinha).filter(key => isUserId(key)).length
````

Linha 25662:
````javascript
premiumGroups = Object.keys(premiumListaZinha).filter(key => key.includes('@g.us')).length
````

Linha 25663:
````javascript
blockedUsers = Object.keys(globalBlocks.users || {}).length
````

Linha 25664:
````javascript
blockedCommands = Object.keys(globalBlocks.commands || {}).length
````

Linha 25665:
````javascript
currentTime = new Date().toLocaleString('pt-BR', {
            timeZone: 'America/Sao_Paulo'
          })
````

Linha 25668:
````javascript
lines = ["╭───🤖 STATUS DO BOT ───╮", `┊ 🏷️ Nome: ${nomebot}`, `┊ 👨‍💻 Dono: ${nomedono}`, `┊ 🆚 Versão: ${botVersion}`, `┊ 🟢 Status: ${botStatus}`, `┊ ⏰ Online há: ${botUptime}`, `┊ 🖥️ Plataforma: ${platform}`, `┊ 🟢 Node.js: ${nodeVersion}`, "┊", "┊ 📊 *Estatísticas:*", `┊ • 👥 Grupos: ${totalGroups}`, `┊ • 👤 Usuários: ${totalUsers}`, `┊ • ⚒️ Comandos: ${totalCommands}`, `┊ • 💎 Users Premium: ${premiumUsers}`, `┊ • 💎 Grupos Premium: ${premiumGroups}`, "┊", "┊ 🛡️ *Segurança:*", `┊ • 🚫 Users Bloqueados: ${blockedUsers}`, `┊ • 🚫 Cmds Bloqueados: ${blockedCommands}`, `┊ • 🏠 Modo Aluguel: ${rentalMode}`, "┊", "┊ 💾 *Sistema:*", `┊ • 🧠 RAM Usada: ${memUsed}MB`, `┊ • 📦 RAM Total: ${memTotal}MB`, `┊ • 🕐 Hora Atual: ${currentTime}`, "╰───────────────╯"].join("\n")
````



### Retorno de formatUptime — [start/dados/src/utils/helpers.js:191](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:191>)

### Retorno de isRentalModeActive — [start/dados/src/utils/database.js:1067](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1067>)

### Retorno de isUserId — [start/dados/src/utils/helpers.js:446](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:446>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(__dirname + '/index.js', 'utf-8')
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:25635](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:25635>) até linha 25674.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'statusbot':
      case 'infobot':
      case 'botinfo':
        try {
          const botUptime = formatUptime(process.uptime(), true);
          const botMemUsage = process.memoryUsage();
          const memUsed = (botMemUsage.heapUsed / 1024 / 1024).toFixed(2);
          const memTotal = (botMemUsage.heapTotal / 1024 / 1024).toFixed(2);
          const allGroups = await nazu.groupFetchAllParticipating();
          const totalGroups = Object.keys(allGroups).length;
          let totalUsers = 0;
          Object.values(allGroups).forEach(group => {
            totalUsers += group.participants.length;
          });
          const botStatus = botState.status === 'on' ? '✅ Online' : '❌ Offline';
          const rentalMode = isRentalModeActive() ? '✅ Ativo' : '❌ Desativo';
          const nodeVersion = process.version;
          const platform = os.platform();
          let totalCommands = 0;
          try {
            const indexContent = fs.readFileSync(__dirname + '/index.js', 'utf-8');
            const comandos = [...indexContent.matchAll(/case [`'"](\w+)[`'"]/g)].map(m => m[1]);
            totalCommands = comandos.length;
          } catch (e) {
            totalCommands = 'N/A';
          }
          const premiumUsers = Object.keys(premiumListaZinha).filter(key => isUserId(key)).length;
          const premiumGroups = Object.keys(premiumListaZinha).filter(key => key.includes('@g.us')).length;
          const blockedUsers = Object.keys(globalBlocks.users || {}).length;
          const blockedCommands = Object.keys(globalBlocks.commands || {}).length;
          const currentTime = new Date().toLocaleString('pt-BR', {
            timeZone: 'America/Sao_Paulo'
          });
          const lines = ["╭───🤖 STATUS DO BOT ───╮", `┊ 🏷️ Nome: ${nomebot}`, `┊ 👨‍💻 Dono: ${nomedono}`, `┊ 🆚 Versão: ${botVersion}`, `┊ 🟢 Status: ${botStatus}`, `┊ ⏰ Online há: ${botUptime}`, `┊ 🖥️ Plataforma: ${platform}`, `┊ 🟢 Node.js: ${nodeVersion}`, "┊", "┊ 📊 *Estatísticas:*", `┊ • 👥 Grupos: ${totalGroups}`, `┊ • 👤 Usuários: ${totalUsers}`, `┊ • ⚒️ Comandos: ${totalCommands}`, `┊ • 💎 Users Premium: ${premiumUsers}`, `┊ • 💎 Grupos Premium: ${premiumGroups}`, "┊", "┊ 🛡️ *Segurança:*", `┊ • 🚫 Users Bloqueados: ${blockedUsers}`, `┊ • 🚫 Cmds Bloqueados: ${blockedCommands}`, `┊ • 🏠 Modo Aluguel: ${rentalMode}`, "┊", "┊ 💾 *Sistema:*", `┊ • 🧠 RAM Usada: ${memUsed}MB`, `┊ • 📦 RAM Total: ${memTotal}MB`, `┊ • 🕐 Hora Atual: ${currentTime}`, "╰───────────────╯"].join("\n");
          await reply(lines);
        } catch (e) {
          console.error("Erro em statusbot:", e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

- [formatUptime — start/dados/src/utils/helpers.js:191](../funcoes/F01379.md)
- [isRentalModeActive — start/dados/src/utils/database.js:1067](../funcoes/F01256.md)
- [isUserId — start/dados/src/utils/helpers.js:446](../funcoes/F01399.md)
- [loadRentalData — start/dados/src/utils/database.js:1049](../funcoes/F01254.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`process.uptime`, `process.memoryUsage`, `(botMemUsage.heapUsed / 1024 / 1024).toFixed`, `(botMemUsage.heapTotal / 1024 / 1024).toFixed`, `nazu.groupFetchAllParticipating`, `Object.keys`, `Object.values(allGroups).forEach`, `Object.values`, `os.platform`, `fs.readFileSync`, `[...indexContent.matchAll(/case [`'"](\w+)[`'"]/g)].map`, `indexContent.matchAll`, `Object.keys(premiumListaZinha).filter`, `key.includes`, `new Date().toLocaleString`, `["╭───🤖 STATUS DO BOT ───╮", `┊ 🏷️ Nome: ${nomebot}`, `┊ 👨‍💻 Dono: ${nomedono}`, `┊ 🆚 Versão: ${botVersion}`, `┊ 🟢 Status: ${botStatus}`, `┊ ⏰ Online há: ${botUptime}`, `┊ 🖥️ Plataforma: ${platform}`, `┊ 🟢 Node.js: ${nodeVersion}`, "┊", "┊ 📊 *Estatísticas:*", `┊ • 👥 Grupos: ${totalGroups}`, `┊ • 👤 Usuários: ${totalUsers}`, `┊ • ⚒️ Comandos: ${totalCommands}`, `┊ • 💎 Users Premium: ${premiumUsers}`, `┊ • 💎 Grupos Premium: ${premiumGroups}`, "┊", "┊ 🛡️ *Segurança:*", `┊ • 🚫 Users Bloqueados: ${blockedUsers}`, `┊ • 🚫 Cmds Bloqueados: ${blockedCommands}`, `┊ • 🏠 Modo Aluguel: ${rentalMode}`, "┊", "┊ 💾 *Sistema:*", `┊ • 🧠 RAM Usada: ${memUsed}MB`, `┊ • 📦 RAM Total: ${memTotal}MB`, `┊ • 🕐 Hora Atual: ${currentTime}`, "╰───────────────╯"].join`, `console.error`


# C0390 — !iaclear

---
**Comando(s):** `!iaclear` / `!limparhist`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:25677 — `reply`:

````javascript
reply("🚫 Apenas donos e subdonos podem limpar o histórico!")
````

Envio em index.js:25680 — `reply`:

````javascript
reply("✅ *Histórico do assistente limpo!*\n\n🗑️ Todas as conversas antigas foram removidas da memória.")
````

Envio em index.js:25683 — `reply`:

````javascript
reply("❌ Erro ao limpar histórico.")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
25677: se (!isOwnerOrSub)
````

**Local:** [index.js:25675](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:25675>) até linha 25685.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'iaclear':
      case 'limparhist':
        if (!isOwnerOrSub) return reply("🚫 Apenas donos e subdonos podem limpar o histórico!");
        try {
          ia.clearOldHistorico(0);
          reply("✅ *Histórico do assistente limpo!*\n\n🗑️ Todas as conversas antigas foram removidas da memória.");
        } catch (e) {
          console.error("Erro em iaclear:", e);
          reply("❌ Erro ao limpar histórico.");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`ia.clearOldHistorico`, `console.error`


# C0391 — !topcmd

---
**Comando(s):** `!topcmd` / `!topcmds` / `!comandosmaisusados`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:25692 — `reply`:

````javascript
reply("Sistema de estatísticas temporariamente indisponível.")
````

Envio em index.js:25701 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            [useVideo ? 'video' : 'image']: mediaBuffer,
            caption: menuText,
            gifPlayback: useVideo,
            mimetype: useVideo ? 'video/mp4' : 'image/jpeg'
          }, {
            quoted: info
          })
````

Envio em index.js:25711 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 25694:
````javascript
topCommands = await commandStats.getMostUsedCommands(10)
````

Linha 25695:
````javascript
menuVideoPath = __dirname + '/../midias/menu.mp4'
````

Linha 25696:
````javascript
menuImagePath = __dirname + '/../midias/menu.jpg'
````

Linha 25697:
````javascript
useVideo = fs.existsSync(menuVideoPath)
````

Linha 25698:
````javascript
mediaPath = useVideo ? menuVideoPath : menuImagePath
````

Linha 25699:
````javascript
mediaBuffer = fs.readFileSync(mediaPath)
````

Linha 25700:
````javascript
menuText = await menuTopCmd(prefix, nomebot, pushname, topCommands)
````



### Retorno de getMostUsedCommands — [start/dados/src/funcs/utils/commandStats.js:50](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/commandStats.js:50>)

### Retorno de menuTopCmd — [start/dados/src/menus/topcmd.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/topcmd.js:1>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 14:
````javascript
return `${formattedHeader}

${menuTopBorder}${separatorIcon} *${topCommandsMenuTitle}*
${middleBorder}
${middleBorder} Nenhum comando foi registrado ainda.
${middleBorder} Use ${prefix}menu para ver a lista
${middleBorder} de comandos disponíveis!
${middleBorder}
${bottomBorder}
`;
````

Linha 28:
````javascript
return `${middleBorder}${emoji} ${position}º: *${prefix}${cmd.name}*\n${middleBorder}   ↳ ${cmd.count} usos por ${cmd.uniqueUsers} usuários`;
````

Linha 30:
````javascript
return `
${formattedHeader}

${menuTopBorder}${separatorIcon} *Top ${topCommands.length} Comandos*
${commandsList}
${middleBorder}
${middleBorder}╭─▸ *${infoSectionTitle}:*
${middleBorder}
${middleBorder}🔍 Use ${prefix}cmdinfo [comando]
${middleBorder}   ↳ Para ver estatísticas detalhadas
${middleBorder}   ↳ Ex: ${prefix}cmdinfo menu
${middleBorder}
${bottomBorder}
`;
````

Montagem dos retornos:

Linha 12:
````javascript
formattedHeader = header.replace(/#user#/g, userName)
````

Linha 25:
````javascript
commandsList = topCommands.map((cmd, index) => {
        const position = index + 1;
        const emoji = position <= 3 ? ['🥇', '🥈', '🥉'][index] : '🏅';
        return `${middleBorder}${emoji} ${position}º: *${prefix}${cmd.name}*\n${middleBorder}   ↳ ${cmd.count} usos por ${cmd.uniqueUsers} usuários`;
    }).join('\n')
````

Linha 26:
````javascript
position = index + 1
````

Linha 27:
````javascript
emoji = position <= 3 ? ['🥇', '🥈', '🥉'][index] : '🏅'
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(mediaPath)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
25690: se (!commandStats || typeof commandStats.getMostUsedCommands !== 'function')
````

**Local:** [index.js:25686](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:25686>) até linha 25713.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'topcmd':
      case 'topcmds':
      case 'comandosmaisusados':
        try {
          if (!commandStats || typeof commandStats.getMostUsedCommands !== 'function') {
            console.warn('[COMMANDSTATS] getMostUsedCommands not available');
            return reply("Sistema de estatísticas temporariamente indisponível.");
          }
          const topCommands = await commandStats.getMostUsedCommands(10);
          const menuVideoPath = __dirname + '/../midias/menu.mp4';
          const menuImagePath = __dirname + '/../midias/menu.jpg';
          const useVideo = fs.existsSync(menuVideoPath);
          const mediaPath = useVideo ? menuVideoPath : menuImagePath;
          const mediaBuffer = fs.readFileSync(mediaPath);
          const menuText = await menuTopCmd(prefix, nomebot, pushname, topCommands);
          await nazu.sendMessage(from, {
            [useVideo ? 'video' : 'image']: mediaBuffer,
            caption: menuText,
            gifPlayback: useVideo,
            mimetype: useVideo ? 'video/mp4' : 'image/jpeg'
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

- [getMostUsedCommands — start/dados/src/funcs/utils/commandStats.js:50](../funcoes/F00858.md)
- [menuTopCmd — start/dados/src/menus/topcmd.js:1](../funcoes/F01722.md)
- [initializeStats — start/dados/src/funcs/utils/commandStats.js:13](../funcoes/F00855.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.warn`, `fs.existsSync`, `fs.readFileSync`, `console.error`


# C0392 — !cmdinfo

---
**Comando(s):** `!cmdinfo` / `!comandoinfo`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:25717 — `reply`:

````javascript
reply(`📊 *Estatísticas de Comandos*\n\n📝 *Como usar:*\n• Especifique o comando após o comando\n• Ex: ${prefix}cmdinfo menu\n• Ex: ${prefix}cmdinfo ping\n\n📈 Visualize estatísticas detalhadas de uso do comando!`)
````

Envio em index.js:25721 — `reply`:

````javascript
reply("Sistema de estatísticas temporariamente indisponível.")
````

Envio em index.js:25725 — `reply`:

````javascript
reply(`❌ Comando *${cmdName}* não encontrado ou nunca foi usado.`)
````

Envio em index.js:25732 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            text: infoMessage,
            mentions: stats.topUsers.map(u => u.userId)
          }, {
            quoted: info
          })
````

Envio em index.js:25740 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 25718:
````javascript
cmdName = q.startsWith(prefix) ? q.slice(prefix.length) : q
````

Linha 25723:
````javascript
stats = await commandStats.getCommandStats(cmdName)
````

Linha 25727:
````javascript
topUsersText = stats.topUsers.length > 0 ? stats.topUsers.map((user, index) => {
            return `${index + 1}º @${getUserName(user.userId)} - ${user.count} usos`;
          }).join('\n') : 'Nenhum usuário registrado'
````

Linha 25730:
````javascript
lastUsed = new Date(stats.lastUsed).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })
````

Linha 25731:
````javascript
infoMessage = `📊 *Estatísticas do Comando: ${prefix}${stats.name}* 📊\n\n` + `📈 *Total de Usos*: ${stats.count}\n` + `👥 *Usuários Únicos*: ${stats.uniqueUsers}\n` + `🕒 *Último Uso*: ${lastUsed}\n\n` + `🏆 *Top Usuários*:\n${topUsersText}\n\n` + `✨ *Bot*: ${nomebot} by ${nomedono} ✨`
````



### Retorno de getCommandStats — [start/dados/src/funcs/utils/commandStats.js:57](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/commandStats.js:57>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 62:
````javascript
return { name: command, count: commandData.count, lastUsed: commandData.lastUsed, uniqueUsers: Object.keys(commandData.users).length, topUsers };
````

Montagem dos retornos:

Linha 59:
````javascript
commandData = statsCache.commands[command]
````

Linha 61:
````javascript
topUsers = Object.entries(commandData.users).map(([userId, count]) => ({ userId, count })).sort((a, b) => b.count - a.count).slice(0, 5)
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
25717: se (!q)
25719: se (!commandStats || typeof commandStats.getCommandStats !== 'function')
25724: se (!stats)
````

**Local:** [index.js:25714](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:25714>) até linha 25742.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'cmdinfo':
      case 'comandoinfo':
        try {
          if (!q) return reply(`📊 *Estatísticas de Comandos*\n\n📝 *Como usar:*\n• Especifique o comando após o comando\n• Ex: ${prefix}cmdinfo menu\n• Ex: ${prefix}cmdinfo ping\n\n📈 Visualize estatísticas detalhadas de uso do comando!`);
          const cmdName = q.startsWith(prefix) ? q.slice(prefix.length) : q;
          if (!commandStats || typeof commandStats.getCommandStats !== 'function') {
            console.warn('[COMMANDSTATS] getCommandStats not available');
            return reply("Sistema de estatísticas temporariamente indisponível.");
          }
          const stats = await commandStats.getCommandStats(cmdName);
          if (!stats) {
            return reply(`❌ Comando *${cmdName}* não encontrado ou nunca foi usado.`);
          }
          const topUsersText = stats.topUsers.length > 0 ? stats.topUsers.map((user, index) => {
            return `${index + 1}º @${getUserName(user.userId)} - ${user.count} usos`;
          }).join('\n') : 'Nenhum usuário registrado';
          const lastUsed = new Date(stats.lastUsed).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' });
          const infoMessage = `📊 *Estatísticas do Comando: ${prefix}${stats.name}* 📊\n\n` + `📈 *Total de Usos*: ${stats.count}\n` + `👥 *Usuários Únicos*: ${stats.uniqueUsers}\n` + `🕒 *Último Uso*: ${lastUsed}\n\n` + `🏆 *Top Usuários*:\n${topUsersText}\n\n` + `✨ *Bot*: ${nomebot} by ${nomedono} ✨`;
          await nazu.sendMessage(from, {
            text: infoMessage,
            mentions: stats.topUsers.map(u => u.userId)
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

- [getCommandStats — start/dados/src/funcs/utils/commandStats.js:57](../funcoes/F00859.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [initializeStats — start/dados/src/funcs/utils/commandStats.js:13](../funcoes/F00855.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.startsWith`, `q.slice`, `console.warn`, `stats.topUsers.map((user, index) => {
            return `${index + 1}º @${getUserName(user.userId)} - ${user.count} usos`;
          }).join`, `stats.topUsers.map`, `new Date(stats.lastUsed).toLocaleString`, `console.error`


# C0393 — !statusgp

---
**Comando(s):** `!statusgp` / `!dadosgp`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:25746 — `reply`:

````javascript
reply("❌ Este comando só funciona em grupos!")
````

Envio em index.js:25850 — `reply`:

````javascript
reply(fullCaption, { mentions: ownerJid !== "Desconhecido" ? [ownerJid] : [] })
````

Envio em index.js:25853 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 25747:
````javascript
meta = await getCachedGroupMetadata(from)
````

Linha 25748:
````javascript
subject = meta.subject || "—"
````

Linha 25749:
````javascript
desc = meta.desc?.toString() || "Sem descrição"
````

Linha 25750:
````javascript
createdAt = meta.creation ? new Date(meta.creation * 1000).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' }) : "Desconhecida"
````

Linha 25751:
````javascript
ownerJid = meta.owner || meta.participants.find(p => p.admin && p.isCreator)?.lid || meta.participants.find(p => p.admin && p.isCreator)?.id || "Desconhecido"
````

Linha 25752:
````javascript
ownerTag = ownerJid !== "Desconhecido" ? `@${getUserName(ownerJid)}` : "Desconhecido"
````

Linha 25753:
````javascript
totalMembers = meta.participants.length
````

Linha 25754:
````javascript
totalAdmins = groupAdmins.length
````

Linha 25755:
````javascript
totalMsgs = 0
````

Linha 25756:
````javascript
totalCmds = 0
````

Linha 25757:
````javascript
totalFigs = 0
````

Linha 25759:
````javascript
totalMsgs += u.msg || 0
````

Linha 25760:
````javascript
totalCmds += u.cmd || 0
````

Linha 25761:
````javascript
totalFigs += u.figu || 0
````

Linha 25763:
````javascript
rentGlob = isRentalModeActive()
````

Linha 25764:
````javascript
rentInfo = getGroupRentalStatus(from)
````

Linha 25765:
````javascript
rentStatus = rentGlob ? rentInfo.active ? `✅ Ativo até ${rentInfo.permanent ? 'Permanente' : new Date(rentInfo.expiresAt).toLocaleDateString('pt-BR')}` : "❌ Expirado" : "❌ Desativado"
````

Linha 25766:
````javascript
isPremGp = !!premiumListaZinha[from] ? "✅" : "❌"
````

Linha 25767:
````javascript
secFlags = [
            ["Antiporn", !!isAntiPorn],
            ["AntiLink GP", !!isAntiLinkGp],
            ["AntiLink Canal", !!isAntiLinkCanal],
            ["AntiLinkHard", !!groupData.antilinkhard],
            ["AntiLinkSoft", !!groupData.antilinksoft],
            ["AntiDoc", !!groupData.antidoc],
            ["AntiLoc", !!groupData.antiloc],
            ["AntiBtn", !!groupData.antibtn],
            ["AntiStatus", !!groupData.antistatus],
            ["AntiDelete", !!groupData.antidel],
            ["AntiSticker", !!(groupData.antifig && groupData.antifig.enabled)],
          ]
````

Linha 25780:
````javascript
resFlags = [
            ["AutoDL", !!groupData.autodl],
            ["AutoSticker", !!groupData.autoSticker],
            ["Assistente", !!groupData.assistente],
            ["AutoRepo", !!groupData.autorepo],
            ["Leveling", !!groupData.levelingEnabled],
            ["Bem-vindo", !!groupData.bemvindo],
            ["X9 (promo/rebaix)", !!groupData.x9],
            ["Modo Lite", !!isModoLite],
            ["Modo Brincadeira", !!isModoBn],
            ["Modo RPG", !!groupData.modorpg]
          ]
````

Linha 25792:
````javascript
admFlags = [["Só Admins", !!groupData.soadm]]
````

Linha 25793:
````javascript
toLines = (pairs) => pairs.filter(([_, v]) => typeof v === 'boolean').map(([k, v]) => `┊   ${v ? '✅' : '❌'} ${k}`)
````

Linha 25794:
````javascript
configsSection = [
            "┊",
            "┊ ⚙️ *Configurações:*",
            "┊ 🔒 Segurança:",
            ...toLines(secFlags),
            "┊ 🧰 Recursos:",
            ...toLines(resFlags),
            "┊ 🛠️ Administração:",
            ...toLines(admFlags)
          ].join('\n')
````

Linha 25804:
````javascript
schedule = groupData.schedule || {}
````

Linha 25805:
````javascript
openTime = schedule.openTime ? schedule.openTime : '—'
````

Linha 25806:
````javascript
closeTime = schedule.closeTime ? schedule.closeTime : '—'
````

Linha 25807:
````javascript
lastOpen = formatScheduleLastRun(schedule.lastRun?.open)
````

Linha 25808:
````javascript
lastClose = formatScheduleLastRun(schedule.lastRun?.close)
````

Linha 25809:
````javascript
linesHeader = [
            "╭───📊 STATUS DO GRUPO ───╮",
            `┊ 📝 Nome: ${subject}`,
            `┊ 🆔 ID: ${getUserName(from)}`,
            `┊ 👑 Dono: ${ownerTag}`,
            `┊ 📅 Criado: ${createdAt}`,
            `┊ 📄 Desc: ${desc.slice(0, 35)}${desc.length > 35 ? '...' : ''}`,
            `┊ 👥 Membros: ${totalMembers}`,
            `┊ 👮 Admins: ${totalAdmins}`,
            `┊ 💎 Premium: ${isPremGp}`,
            `┊ 🏠 Aluguel: ${rentStatus}`,
            "┊",
            "┊ 📊 *Estatísticas:*",
            `┊ • 💬 Mensagens: ${totalMsgs}`,
            `┊ • ⚒️ Comandos: ${totalCmds}`,
            `┊ • 🎨 Figurinhas: ${totalFigs}`,
            "╰───────────────╯"
          ].join('\n')
````

Linha 25827:
````javascript
extrasLines = [
            "\n╭───📌 REGRAS E OUTROS ───╮",
            `┊ 🧩 Prefixo: ${groupPrefix}`,
            `┊ 🧱 Min Legenda: ${groupData.minMessage ? `✅ ON (min ${groupData.minMessage.minDigits}, ação: ${groupData.minMessage.action})` : '❌ OFF'}`,
            `┊ 📉 Limite Msg: ${groupData.messageLimit?.enabled ? `✅ ON (${groupData.messageLimit.limit}/${groupData.messageLimit.interval}s, ação: ${groupData.messageLimit.action})` : '❌ OFF'}`,
            `┊ 🤝 Parcerias: ${parceriasData?.active ? `✅ ON (${Object.keys(parceriasData.partners||{}).length} parceiros)` : '❌ OFF'}`,
            `┊ ⛔ Cmds bloqueados: ${groupData.blockedCommands ? Object.values(groupData.blockedCommands).filter(Boolean).length : 0}`,
            `┊ 🚫 Usuários bloqueados: ${groupData.blockedUsers ? Object.keys(groupData.blockedUsers).length : 0}`,
            `┊ 😴 AFKs ativos: ${groupData.afkUsers ? Object.keys(groupData.afkUsers).length : 0}`,
            `┊ 🧑‍⚖️ Moderadores: ${Array.isArray(groupData.moderators) ? groupData.moderators.length : 0}`,
            "╰───────────────╯"
          ].join('\n')
````

Linha 25839:
````javascript
lines = [linesHeader, configsSection].join('\n')
````

Linha 25840:
````javascript
schedLines = [
            "\n╭───⏰ AGENDAMENTOS ───╮",
            `┊ 🔓 Abrir: ${openTime}`,
            `┊ 🔒 Fechar: ${closeTime}`,
            `┊ 🗓️ Últ. abrir: ${lastOpen}`,
            `┊ 🗓️ Últ. fechar: ${lastClose}`,
            "╰───────────────╯"
          ].join('\n')
````

Linha 25848:
````javascript
fullCaption = (lines + schedLines + '\n' + extrasLines).trim()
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

### Retorno de getUserName — [start/dados/src/utils/helpers.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:451>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 452:
````javascript
return 'unknown';
````

### Retorno de isRentalModeActive — [start/dados/src/utils/database.js:1067](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1067>)

### Retorno de getGroupRentalStatus — [start/dados/src/utils/database.js:1078](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1078>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1082:
````javascript
return {
      active: false,
      expiresAt: null,
      permanent: false
    };
````

Linha 1089:
````javascript
return {
      active: true,
      expiresAt: 'permanent',
      permanent: true
    };
````

Linha 1098:
````javascript
return {
        active: true,
        expiresAt: groupInfo.expiresAt,
        permanent: false
      };
````

Linha 1104:
````javascript
return {
        active: false,
        expiresAt: groupInfo.expiresAt,
        permanent: false
      };
````

Linha 1111:
````javascript
return {
    active: false,
    expiresAt: null,
    permanent: false
  };
````

Montagem dos retornos:

Linha 1079:
````javascript
rentalData = loadRentalData()
````

Linha 1080:
````javascript
groupInfo = rentalData.groups[groupId]
````

### Retorno de toLines — [index.js:25793](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:25793>)

### Retorno de formatScheduleLastRun — [index.js:3146](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3146>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 3147:
````javascript
return '—';
````

Linha 3148:
````javascript
return entry;
````

Linha 3152:
````javascript
return `${date} ${entry.time}`;
````

Linha 3154:
````javascript
return date;
````

Linha 3156:
````javascript
return '—';
````

Montagem dos retornos:

Linha 3150:
````javascript
date = entry.date || '—'
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
25746: se (!isGroup)
````
Barreiras locais de papel/contexto:

index.js:25746
````javascript
if (!isGroup) return reply("❌ Este comando só funciona em grupos!");
````

**Local:** [index.js:25743](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:25743>) até linha 25855.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'statusgp':
      case 'dadosgp':
        try {
          if (!isGroup) return reply("❌ Este comando só funciona em grupos!");
          const meta = await getCachedGroupMetadata(from);
          const subject = meta.subject || "—";
          const desc = meta.desc?.toString() || "Sem descrição";
          const createdAt = meta.creation ? new Date(meta.creation * 1000).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' }) : "Desconhecida";
          const ownerJid = meta.owner || meta.participants.find(p => p.admin && p.isCreator)?.lid || meta.participants.find(p => p.admin && p.isCreator)?.id || "Desconhecido";
          const ownerTag = ownerJid !== "Desconhecido" ? `@${getUserName(ownerJid)}` : "Desconhecido";
          const totalMembers = meta.participants.length;
          const totalAdmins = groupAdmins.length;
          let totalMsgs = 0,
            totalCmds = 0,
            totalFigs = 0;
          (groupData.contador || []).forEach(u => {
            totalMsgs += u.msg || 0;
            totalCmds += u.cmd || 0;
            totalFigs += u.figu || 0;
          });
          const rentGlob = isRentalModeActive();
          const rentInfo = getGroupRentalStatus(from);
          const rentStatus = rentGlob ? rentInfo.active ? `✅ Ativo até ${rentInfo.permanent ? 'Permanente' : new Date(rentInfo.expiresAt).toLocaleDateString('pt-BR')}` : "❌ Expirado" : "❌ Desativado";
          const isPremGp = !!premiumListaZinha[from] ? "✅" : "❌";
          const secFlags = [
            ["Antiporn", !!isAntiPorn],
            ["AntiLink GP", !!isAntiLinkGp],
            ["AntiLink Canal", !!isAntiLinkCanal],
            ["AntiLinkHard", !!groupData.antilinkhard],
            ["AntiLinkSoft", !!groupData.antilinksoft],
            ["AntiDoc", !!groupData.antidoc],
            ["AntiLoc", !!groupData.antiloc],
            ["AntiBtn", !!groupData.antibtn],
            ["AntiStatus", !!groupData.antistatus],
            ["AntiDelete", !!groupData.antidel],
            ["AntiSticker", !!(groupData.antifig && groupData.antifig.enabled)],
          ];
          const resFlags = [
            ["AutoDL", !!groupData.autodl],
            ["AutoSticker", !!groupData.autoSticker],
            ["Assistente", !!groupData.assistente],
            ["AutoRepo", !!groupData.autorepo],
            ["Leveling", !!groupData.levelingEnabled],
            ["Bem-vindo", !!groupData.bemvindo],
            ["X9 (promo/rebaix)", !!groupData.x9],
            ["Modo Lite", !!isModoLite],
            ["Modo Brincadeira", !!isModoBn],
            ["Modo RPG", !!groupData.modorpg]
          ];
          const admFlags = [["Só Admins", !!groupData.soadm]];
          const toLines = (pairs) => pairs.filter(([_, v]) => typeof v === 'boolean').map(([k, v]) => `┊   ${v ? '✅' : '❌'} ${k}`);
          const configsSection = [
            "┊",
            "┊ ⚙️ *Configurações:*",
            "┊ 🔒 Segurança:",
            ...toLines(secFlags),
            "┊ 🧰 Recursos:",
            ...toLines(resFlags),
            "┊ 🛠️ Administração:",
            ...toLines(admFlags)
          ].join('\n');
          const schedule = groupData.schedule || {};
          const openTime = schedule.openTime ? schedule.openTime : '—';
          const closeTime = schedule.closeTime ? schedule.closeTime : '—';
          const lastOpen = formatScheduleLastRun(schedule.lastRun?.open);
          const lastClose = formatScheduleLastRun(schedule.lastRun?.close);
          const linesHeader = [
            "╭───📊 STATUS DO GRUPO ───╮",
            `┊ 📝 Nome: ${subject}`,
            `┊ 🆔 ID: ${getUserName(from)}`,
            `┊ 👑 Dono: ${ownerTag}`,
            `┊ 📅 Criado: ${createdAt}`,
            `┊ 📄 Desc: ${desc.slice(0, 35)}${desc.length > 35 ? '...' : ''}`,
            `┊ 👥 Membros: ${totalMembers}`,
            `┊ 👮 Admins: ${totalAdmins}`,
            `┊ 💎 Premium: ${isPremGp}`,
            `┊ 🏠 Aluguel: ${rentStatus}`,
            "┊",
            "┊ 📊 *Estatísticas:*",
            `┊ • 💬 Mensagens: ${totalMsgs}`,
            `┊ • ⚒️ Comandos: ${totalCmds}`,
            `┊ • 🎨 Figurinhas: ${totalFigs}`,
            "╰───────────────╯"
          ].join('\n');
          const extrasLines = [
            "\n╭───📌 REGRAS E OUTROS ───╮",
            `┊ 🧩 Prefixo: ${groupPrefix}`,
            `┊ 🧱 Min Legenda: ${groupData.minMessage ? `✅ ON (min ${groupData.minMessage.minDigits}, ação: ${groupData.minMessage.action})` : '❌ OFF'}`,
            `┊ 📉 Limite Msg: ${groupData.messageLimit?.enabled ? `✅ ON (${groupData.messageLimit.limit}/${groupData.messageLimit.interval}s, ação: ${groupData.messageLimit.action})` : '❌ OFF'}`,
            `┊ 🤝 Parcerias: ${parceriasData?.active ? `✅ ON (${Object.keys(parceriasData.partners||{}).length} parceiros)` : '❌ OFF'}`,
            `┊ ⛔ Cmds bloqueados: ${groupData.blockedCommands ? Object.values(groupData.blockedCommands).filter(Boolean).length : 0}`,
            `┊ 🚫 Usuários bloqueados: ${groupData.blockedUsers ? Object.keys(groupData.blockedUsers).length : 0}`,
            `┊ 😴 AFKs ativos: ${groupData.afkUsers ? Object.keys(groupData.afkUsers).length : 0}`,
            `┊ 🧑‍⚖️ Moderadores: ${Array.isArray(groupData.moderators) ? groupData.moderators.length : 0}`,
            "╰───────────────╯"
          ].join('\n');
          const lines = [linesHeader, configsSection].join('\n');
          const schedLines = [
            "\n╭───⏰ AGENDAMENTOS ───╮",
            `┊ 🔓 Abrir: ${openTime}`,
            `┊ 🔒 Fechar: ${closeTime}`,
            `┊ 🗓️ Últ. abrir: ${lastOpen}`,
            `┊ 🗓️ Últ. fechar: ${lastClose}`,
            "╰───────────────╯"
          ].join('\n');
          const fullCaption = (lines + schedLines + '\n' + extrasLines).trim();

          await reply(fullCaption, { mentions: ownerJid !== "Desconhecido" ? [ownerJid] : [] });
        } catch (e) {
          console.error("Erro em statusgp:", e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

- [getCachedGroupMetadata — index.js:1088](../funcoes/F00031.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [isRentalModeActive — start/dados/src/utils/database.js:1067](../funcoes/F01256.md)
- [getGroupRentalStatus — start/dados/src/utils/database.js:1078](../funcoes/F01258.md)
- [toLines — index.js:25793](../funcoes/F00122.md)
- [formatScheduleLastRun — index.js:3146](../funcoes/F00066.md)
- [initializePerformanceOptimizer — index.js:851](../funcoes/F00021.md)
- [loadRentalData — start/dados/src/utils/database.js:1049](../funcoes/F01254.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`meta.desc?.toString`, `new Date(meta.creation * 1000).toLocaleString`, `meta.participants.find`, `(groupData.contador || []).forEach`, `new Date(rentInfo.expiresAt).toLocaleDateString`, `pairs.filter(([_, v]) => typeof v === 'boolean').map`, `pairs.filter`, `[
            "┊",
            "┊ ⚙️ *Configurações:*",
            "┊ 🔒 Segurança:",
            ...toLines(secFlags),
            "┊ 🧰 Recursos:",
            ...toLines(resFlags),
            "┊ 🛠️ Administração:",
            ...toLines(admFlags)
          ].join`, `[
            "╭───📊 STATUS DO GRUPO ───╮",
            `┊ 📝 Nome: ${subject}`,
            `┊ 🆔 ID: ${getUserName(from)}`,
            `┊ 👑 Dono: ${ownerTag}`,
            `┊ 📅 Criado: ${createdAt}`,
            `┊ 📄 Desc: ${desc.slice(0, 35)}${desc.length > 35 ? '...' : ''}`,
            `┊ 👥 Membros: ${totalMembers}`,
            `┊ 👮 Admins: ${totalAdmins}`,
            `┊ 💎 Premium: ${isPremGp}`,
            `┊ 🏠 Aluguel: ${rentStatus}`,
            "┊",
            "┊ 📊 *Estatísticas:*",
            `┊ • 💬 Mensagens: ${totalMsgs}`,
            `┊ • ⚒️ Comandos: ${totalCmds}`,
            `┊ • 🎨 Figurinhas: ${totalFigs}`,
            "╰───────────────╯"
          ].join`, `desc.slice`, `[
            "\n╭───📌 REGRAS E OUTROS ───╮",
            `┊ 🧩 Prefixo: ${groupPrefix}`,
            `┊ 🧱 Min Legenda: ${groupData.minMessage ? `✅ ON (min ${groupData.minMessage.minDigits}, ação: ${groupData.minMessage.action})` : '❌ OFF'}`,
            `┊ 📉 Limite Msg: ${groupData.messageLimit?.enabled ? `✅ ON (${groupData.messageLimit.limit}/${groupData.messageLimit.interval}s, ação: ${groupData.messageLimit.action})` : '❌ OFF'}`,
            `┊ 🤝 Parcerias: ${parceriasData?.active ? `✅ ON (${Object.keys(parceriasData.partners||{}).length} parceiros)` : '❌ OFF'}`,
            `┊ ⛔ Cmds bloqueados: ${groupData.blockedCommands ? Object.values(groupData.blockedCommands).filter(Boolean).length : 0}`,
            `┊ 🚫 Usuários bloqueados: ${groupData.blockedUsers ? Object.keys(groupData.blockedUsers).length : 0}`,
            `┊ 😴 AFKs ativos: ${groupData.afkUsers ? Object.keys(groupData.afkUsers).length : 0}`,
            `┊ 🧑‍⚖️ Moderadores: ${Array.isArray(groupData.moderators) ? groupData.moderators.length : 0}`,
            "╰───────────────╯"
          ].join`, `Object.keys`, `Object.values(groupData.blockedCommands).filter`, `Object.values`, `Array.isArray`, `[linesHeader, configsSection].join`, `[
            "\n╭───⏰ AGENDAMENTOS ───╮",
            `┊ 🔓 Abrir: ${openTime}`,
            `┊ 🔒 Fechar: ${closeTime}`,
            `┊ 🗓️ Últ. abrir: ${lastOpen}`,
            `┊ 🗓️ Últ. fechar: ${lastClose}`,
            "╰───────────────╯"
          ].join`, `(lines + schedLines + '\n' + extrasLines).trim`, `console.error`


# C0394 — !dono

---
**Comando(s):** `!dono`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:25865 — `reply`:

````javascript
reply(TextinDonoInfo)
````

Envio em index.js:25868 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 25858:
````javascript
numeroDonoFormatado = numerodono ? String(numerodono).replace(/\D/g, '') : 'Não configurado'
````

Linha 25859:
````javascript
TextinDonoInfo = `╭━━━⊱ 👑 *DONO DO BOT* 👑 ⊱━━━╮
│
│ 👤 *Nome:* ${nomedono}
│ 📱 *Contato:* wa.me/${numeroDonoFormatado}
│
╰━━━━━━━━━━━━━━━━━━━━━━━━╯`
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:25856](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:25856>) até linha 25870.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'dono':
        try {
          const numeroDonoFormatado = numerodono ? String(numerodono).replace(/\D/g, '') : 'Não configurado';
          const TextinDonoInfo = `╭━━━⊱ 👑 *DONO DO BOT* 👑 ⊱━━━╮
│
│ 👤 *Nome:* ${nomedono}
│ 📱 *Contato:* wa.me/${numeroDonoFormatado}
│
╰━━━━━━━━━━━━━━━━━━━━━━━━╯`;
          await reply(TextinDonoInfo);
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

`String(numerodono).replace`, `String`, `console.error`


# C0395 — !criador

---
**Comando(s):** `!criador`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:25882 — `reply`:

````javascript
reply(TextinCriadorInfo)
````

Envio em index.js:25885 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 25874:
````javascript
TextinCriadorInfo = `╭━━━⊱ 👨‍💻 *CRIADOR* 👨‍💻 ⊱━━━╮
│
│ 💎 *Nome:* Kim
│ 📱 *WhatsApp:* wa.me/553391967445
│ 🌐 *GitHub:* github.com/Kimy
│ 📸 *Instagram:* instagram.com/Kimyy_
│
╰━━━━━━━━━━━━━━━━━━━━━━━━╯`
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:25872](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:25872>) até linha 25887.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'criador':
        try {
          const TextinCriadorInfo = `╭━━━⊱ 👨‍💻 *CRIADOR* 👨‍💻 ⊱━━━╮
│
│ 💎 *Nome:* Kim
│ 📱 *WhatsApp:* wa.me/553391967445
│ 🌐 *GitHub:* github.com/Kimy
│ 📸 *Instagram:* instagram.com/Kimyy_
│
╰━━━━━━━━━━━━━━━━━━━━━━━━╯`;
          await reply(TextinCriadorInfo);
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


# C0396 — !diagnosticrpg

---
**Comando(s):** `!diagnosticrpg` / `!repairdb` / `!fixdb`

**Permissão:** Condicional — Jogador / Admin do grupo / Somente dono.

Há barreiras condicionais. As condições literais abaixo, incluindo subações, são a autoridade; não são equivalentes a uma única permissão.

**Resposta:**

Envio em index.js:25892 — `reply`:

````javascript
reply('⚠️ Apenas o dono pode usar este comando!')
````

Envio em index.js:25897 — `reply`:

````javascript
reply('🔍 Iniciando diagnóstico do database...')
````

Envio em index.js:25948 — `reply`:

````javascript
reply(text)
````

Envio em index.js:25951 — `reply`:

````javascript
reply(`❌ Erro ao executar diagnóstico:\n${error.message}`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 25895:
````javascript
econ = loadEconomy()
````

Linha 25899:
````javascript
report = diagnosticDatabase(econ)
````

Linha 25904:
````javascript
text = `╭━━━⊱ 🔧 *DIAGNÓSTICO RPG* 🔧 ⊱━━━╮\n`
````

Linha 25905:
````javascript
text += `│\n`
````

Linha 25906:
````javascript
text += `│ 📊 *ESTATÍSTICAS:*\n`
````

Linha 25907:
````javascript
text += `│ └─ Total de usuários: ${report.totalUsers}\n`
````

Linha 25908:
````javascript
text += `│ └─ Usuários migrados: ${report.usersMigrated}\n`
````

Linha 25909:
````javascript
text += `│ └─ Pets corrigidos: ${report.petsFixed}\n`
````

Linha 25910:
````javascript
text += `│\n`
````

Linha 25913:
````javascript
text += `│ ✅ *ADICIONADO:*\n`
````

Linha 25915:
````javascript
text += `│ └─ ${field}\n`
````

Linha 25917:
````javascript
text += `│\n`
````

Linha 25921:
````javascript
text += `│ ⚠️ *AVISOS:*\n`
````

Linha 25923:
````javascript
text += `│ └─ ${warn}\n`
````

Linha 25925:
````javascript
text += `│\n`
````

Linha 25929:
````javascript
text += `│ ❌ *ERROS:*\n`
````

Linha 25931:
````javascript
text += `│ └─ ${err}\n`
````

Linha 25933:
````javascript
text += `│\n`
````

Linha 25936:
````javascript
totalFixed = report.usersMigrated + report.petsFixed
````

Linha 25938:
````javascript
text += `│ 🎉 *${totalFixed} correções aplicadas!*\n`
````

Linha 25940:
````javascript
text += `│ ✅ *Database OK - Sem problemas!*\n`
````

Linha 25943:
````javascript
text += `│\n`
````

Linha 25944:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 25945:
````javascript
text += `💾 Mudanças salvas automaticamente!\n`
````

Linha 25946:
````javascript
text += `🔄 Sistema de auto-reparo está ativo.`
````



### Retorno de loadEconomy — [start/dados/src/utils/database.js:1391](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1391>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1397:
````javascript
return defaultEconomy;
````

Linha 1411:
````javascript
return data;
````

Linha 1414:
````javascript
return defaultEconomy;
````

Montagem dos retornos:

Linha 1392:
````javascript
defaultEconomy = { users: {}, shop: {}, jobCatalog: {}, stockMarket: {}, treasury: 0, auctions: [], lottery: null }
````

Linha 1394:
````javascript
data = loadJsonFileSafe(ECONOMY_FILE, defaultEconomy)
````

### Retorno de diagnosticDatabase — [start/dados/src/utils/database.js:1719](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1719>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1732:
````javascript
return report;
````

Linha 1777:
````javascript
return report;
````

Montagem dos retornos:

Linha 1720:
````javascript
report = {
    totalUsers: 0,
    usersMigrated: 0,
    petsFixed: 0,
    fieldsAdded: [],
    errors: [],
    warnings: []
  }
````

### Retorno de saveEconomy — [start/dados/src/utils/database.js:1418](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1418>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
25892: se (!isOwner && !isCreator)
25912: se (report.fieldsAdded.length > 0)
25920: se (report.warnings.length > 0)
25928: se (report.errors.length > 0)
25937: se (totalFixed > 0)
````
Barreiras locais de papel/contexto:

index.js:25892
````javascript
if (!isOwner && !isCreator) return reply('⚠️ Apenas o dono pode usar este comando!');
````

**Local:** [index.js:25889](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:25889>) até linha 25954.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'diagnosticrpg':
      case 'repairdb':
      case 'fixdb': {
        if (!isOwner && !isCreator) return reply('⚠️ Apenas o dono pode usar este comando!');
        
        try {
          const econ = loadEconomy();
          
          await reply('🔍 Iniciando diagnóstico do database...');
          
          const report = diagnosticDatabase(econ);
          
          // Salva as correções
          saveEconomy(econ);
          
          let text = `╭━━━⊱ 🔧 *DIAGNÓSTICO RPG* 🔧 ⊱━━━╮\n`;
          text += `│\n`;
          text += `│ 📊 *ESTATÍSTICAS:*\n`;
          text += `│ └─ Total de usuários: ${report.totalUsers}\n`;
          text += `│ └─ Usuários migrados: ${report.usersMigrated}\n`;
          text += `│ └─ Pets corrigidos: ${report.petsFixed}\n`;
          text += `│\n`;
          
          if (report.fieldsAdded.length > 0) {
            text += `│ ✅ *ADICIONADO:*\n`;
            report.fieldsAdded.forEach(field => {
              text += `│ └─ ${field}\n`;
            });
            text += `│\n`;
          }
          
          if (report.warnings.length > 0) {
            text += `│ ⚠️ *AVISOS:*\n`;
            report.warnings.forEach(warn => {
              text += `│ └─ ${warn}\n`;
            });
            text += `│\n`;
          }
          
          if (report.errors.length > 0) {
            text += `│ ❌ *ERROS:*\n`;
            report.errors.forEach(err => {
              text += `│ └─ ${err}\n`;
            });
            text += `│\n`;
          }
          
          const totalFixed = report.usersMigrated + report.petsFixed;
          if (totalFixed > 0) {
            text += `│ 🎉 *${totalFixed} correções aplicadas!*\n`;
          } else {
            text += `│ ✅ *Database OK - Sem problemas!*\n`;
          }
          
          text += `│\n`;
          text += `╰━━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          text += `💾 Mudanças salvas automaticamente!\n`;
          text += `🔄 Sistema de auto-reparo está ativo.`;
          
          return reply(text);
        } catch (error) {
          console.error('Erro no diagnóstico:', error);
          return reply(`❌ Erro ao executar diagnóstico:\n${error.message}`);
        }
        break;
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [diagnosticDatabase — start/dados/src/utils/database.js:1719](../funcoes/F01282.md)
- [saveEconomy — start/dados/src/utils/database.js:1418](../funcoes/F01272.md)
- [loadJsonFileSafe — start/dados/src/utils/helpers.js:716](../funcoes/F01414.md)
- [ensureEconomyDefaults — start/dados/src/utils/database.js:1843](../funcoes/F01288.md)
- [migrateAndValidateEcoUser — start/dados/src/utils/database.js:1553](../funcoes/F01275.md)
- [migrateAndValidatePet — start/dados/src/utils/database.js:1660](../funcoes/F01279.md)
- [saveJsonFileSafe — start/dados/src/utils/helpers.js:796](../funcoes/F01415.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [sanitizeJsonString — start/dados/src/utils/helpers.js:645](../funcoes/F01412.md)
- [recoverFromBackup — start/dados/src/utils/helpers.js:613](../funcoes/F01411.md)
- [validateAndRepairData — start/dados/src/utils/helpers.js:666](../funcoes/F01413.md)
- [createBackup — start/dados/src/utils/helpers.js:576](../funcoes/F01410.md)
- [createDefaultEcoUser — start/dados/src/utils/database.js:1466](../funcoes/F01274.md)
- [validateNumber — start/dados/src/utils/database.js:1665](../funcoes/F01280.md)
- [validateObject — start/dados/src/utils/database.js:1563](../funcoes/F01277.md)
- [validateArray — start/dados/src/utils/database.js:1568](../funcoes/F01278.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`report.fieldsAdded.forEach`, `report.warnings.forEach`, `report.errors.forEach`, `console.error`


# C0397 — !ping

---
**Comando(s):** `!ping`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:26001 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              image: imageBuffer,
              mimetype: 'image/png',
              caption: captionText
            }, { quoted: info })
````

Envio em index.js:26007 — `reply`:

````javascript
reply(captionText)
````

Envio em index.js:26011 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao processar o comando ping")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 25958:
````javascript
timestamp = Date.now()
````

Linha 25959:
````javascript
msgTimestampMs = info.messageTimestamp ? info.messageTimestamp * 1000 : timestamp
````

Linha 25960:
````javascript
pingMs = Math.max(1, Math.round(timestamp - msgTimestampMs))
````

Linha 25961:
````javascript
speedConverted = (pingMs / 1000).toFixed(3)
````

Linha 25962:
````javascript
uptimeBot = formatUptime(process.uptime())
````

Linha 25964:
````javascript
statusEmoji = '🟢'
````

Linha 25965:
````javascript
statusTexto = 'Excelente'
````

Linha 25966:
````javascript
statusCor = '🟩'
````

Linha 25968:
````javascript
statusEmoji = '🟡'
````

Linha 25969:
````javascript
statusTexto = 'Bom'
````

Linha 25970:
````javascript
statusCor = '🟨'
````

Linha 25973:
````javascript
statusEmoji = '🟠'
````

Linha 25974:
````javascript
statusTexto = 'Médio'
````

Linha 25975:
````javascript
statusCor = '🟧'
````

Linha 25978:
````javascript
statusEmoji = '🔴'
````

Linha 25979:
````javascript
statusTexto = 'Ruim'
````

Linha 25980:
````javascript
statusCor = '🟥'
````

Linha 25983:
````javascript
pingText = `${pingMs}ms`
````

Linha 25984:
````javascript
imageBuffer = await generatePingImageBuffer(pingText)
````

Linha 25986:
````javascript
captionText = `╭━━━⊱ ⚡ *STATUS DA CONEXÃO* ⚡ ━━━╮
│
│ 📡 *Informações de Latência*
│ ├─ ${statusEmoji} Velocidade: *${pingMs}ms* (${speedConverted}s)
│ ├─ ${statusCor} Qualidade: *${statusTexto}*
│ └─ 📊 Status: *${pingMs <= 1000 ? 'Ótima' : pingMs <= 3000 ? 'Boa' : pingMs <= 5000 ? 'Regular' : 'Precisa Melhorar'}*
│
│ ⏱️ *Informações do Sistema*
│ ├─ 🟢 Tempo Online: *${uptimeBot}*
│ ├─ 📈 Resposta: *${pingMs <= 500 ? 'Instantânea' : pingMs <= 2000 ? 'Rápida' : 'Lenta'}*
│ └─ 🌐 Servidor: *Online*
│
╰━━━━━━━━━━━━━━━━━━━━━━━━╯`
````



### Retorno de formatUptime — [start/dados/src/utils/helpers.js:191](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:191>)

### Retorno de generatePingImageBuffer — [start/dados/src/utils/pingHelper.js:63](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/pingHelper.js:63>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
image: imageBuffer (linha 26002)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
25967: se (pingMs > 1000)
25972: se (pingMs > 3000)
25977: se (pingMs > 5000)
26000: se (imageBuffer)
````

**Local:** [index.js:25956](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:25956>) até linha 26013.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ping':
        try {
          const timestamp = Date.now();
          const msgTimestampMs = info.messageTimestamp ? info.messageTimestamp * 1000 : timestamp;
          const pingMs = Math.max(1, Math.round(timestamp - msgTimestampMs));
          const speedConverted = (pingMs / 1000).toFixed(3);
          const uptimeBot = formatUptime(process.uptime());
          
          let statusEmoji = '🟢';
          let statusTexto = 'Excelente';
          let statusCor = '🟩';
          if (pingMs > 1000) {
            statusEmoji = '🟡';
            statusTexto = 'Bom';
            statusCor = '🟨';
          }
          if (pingMs > 3000) {
            statusEmoji = '🟠';
            statusTexto = 'Médio';
            statusCor = '🟧';
          }
          if (pingMs > 5000) {
            statusEmoji = '🔴';
            statusTexto = 'Ruim';
            statusCor = '🟥';
          }
          
          const pingText = `${pingMs}ms`;
          const imageBuffer = await generatePingImageBuffer(pingText);
          
          const captionText = `╭━━━⊱ ⚡ *STATUS DA CONEXÃO* ⚡ ━━━╮
│
│ 📡 *Informações de Latência*
│ ├─ ${statusEmoji} Velocidade: *${pingMs}ms* (${speedConverted}s)
│ ├─ ${statusCor} Qualidade: *${statusTexto}*
│ └─ 📊 Status: *${pingMs <= 1000 ? 'Ótima' : pingMs <= 3000 ? 'Boa' : pingMs <= 5000 ? 'Regular' : 'Precisa Melhorar'}*
│
│ ⏱️ *Informações do Sistema*
│ ├─ 🟢 Tempo Online: *${uptimeBot}*
│ ├─ 📈 Resposta: *${pingMs <= 500 ? 'Instantânea' : pingMs <= 2000 ? 'Rápida' : 'Lenta'}*
│ └─ 🌐 Servidor: *Online*
│
╰━━━━━━━━━━━━━━━━━━━━━━━━╯`;

          if (imageBuffer) {
            await nazu.sendMessage(from, {
              image: imageBuffer,
              mimetype: 'image/png',
              caption: captionText
            }, { quoted: info });
          } else {
            await reply(captionText);
          }
        } catch (e) {
          console.error("Erro no comando ping:", e);
          await reply("❌ Ocorreu um erro ao processar o comando ping");
        }
        break;
````

### Funções vinculadas

- [formatUptime — start/dados/src/utils/helpers.js:191](../funcoes/F01379.md)
- [generatePingImageBuffer — start/dados/src/utils/pingHelper.js:63](../funcoes/F01560.md)
- [preloadPingCharacterImages — start/dados/src/utils/pingHelper.js:35](../funcoes/F01559.md)
- [loadBackgroundImage — start/dados/src/utils/pingHelper.js:17](../funcoes/F01558.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Date.now`, `Math.max`, `Math.round`, `(pingMs / 1000).toFixed`, `process.uptime`, `console.error`


# C0398 — !toimg

---
**Comando(s):** `!toimg`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:26015 — `reply`:

````javascript
reply(`╭━━━⊱ 🖼️ *CONVERTER* 🖼️ ⊱━━━╮
│
│ ❌ Marque uma figurinha para
│    converter em imagem!
│
│ 💡 Responda uma figurinha com:
│ ${prefix}toimg
│
╰━━━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:26027 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            image: buff
          }, {
            quoted: info
          })
````

Envio em index.js:26033 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 26026:
````javascript
buff = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.stickerMessage, 'sticker')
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
image: buff (linha 26028)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
26015: se (!isQuotedSticker)
````

**Local:** [index.js:26014](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26014>) até linha 26035.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'toimg':
        if (!isQuotedSticker) return reply(`╭━━━⊱ 🖼️ *CONVERTER* 🖼️ ⊱━━━╮
│
│ ❌ Marque uma figurinha para
│    converter em imagem!
│
│ 💡 Responda uma figurinha com:
│ ${prefix}toimg
│
╰━━━━━━━━━━━━━━━━━━━━━━╯`);
        try {
          var buff;
          buff = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.stickerMessage, 'sticker');
          await nazu.sendMessage(from, {
            image: buff
          }, {
            quoted: info
          });
        } catch (error) {
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)


# C0399 — !rmbg

---
**Comando(s):** `!rmbg` / `!sbg` / `!sfundo`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:26048 — `reply`:

````javascript
reply(`❌ Marque uma imagem para remover o fundo.\n\n💡 Uso: ${prefix}${command}`)
````

Envio em index.js:26051 — `reply`:

````javascript
reply('⏳ Removendo fundo, aguarde...')
````

Envio em index.js:26067 — `sendSticker`:

````javascript
sendSticker(nazu, from, {
              sticker: { url: resultUrl },
              author: `${pushname}\n${nomebot}\n${nomedono}`,
              packname: 'Gameverse Bot - Stickers',
              type: 'image'
            }, {
              quoted: info
            })
````

Envio em index.js:26077 — `sendMessage`:

````javascript
nazu.sendMessage(from, { image: { url: resultUrl } }, { quoted: info })
````

Envio em index.js:26080 — `reply`:

````javascript
reply('❌ Ocorreu um erro interno. Tente novamente em alguns minutos.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 26040:
````javascript
imgMsg = quotedMessageContent?.imageMessage ||
            quotedMessageContent?.viewOnceMessage?.message?.imageMessage ||
            quotedMessageContent?.viewOnceMessageV2?.message?.imageMessage ||
            info.message?.imageMessage ||
            info.message?.viewOnceMessage?.message?.imageMessage ||
            info.message?.viewOnceMessageV2?.message?.imageMessage
````

Linha 26053:
````javascript
imageBuffer = await getFileBuffer(imgMsg, 'image')
````

Linha 26054:
````javascript
imageUrl = await upload(imageBuffer, true)
````

Linha 26058:
````javascript
bgResult = await removeBg(imageUrl)
````

Linha 26064:
````javascript
resultUrl = bgResult.result?.download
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

### Retorno de removeBg — [start/dados/src/funcs/utils/imagetools.js:15](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/imagetools.js:15>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 18:
````javascript
return { ok: false, msg: 'URL da imagem é obrigatória' };
````

Linha 29:
````javascript
return { ok: false, msg: 'Não foi possível remover o fundo da imagem' };
````

Linha 32:
````javascript
return {
      ok: true,
      status: true,
      result: {
        download: response.data.result.download
      }
    };
````

Linha 41:
````javascript
return { ok: false, msg: error.message || 'Erro ao remover fundo da imagem' };
````

Montagem dos retornos:

Linha 23:
````javascript
response = await axios.get(`${API_BASE}/removebg`, {
      params: { url },
      timeout: 120000
    })
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendSticker(nazu, from, {
              sticker: { url: resultUrl },
              author: `${pushname}\n${nomebot}\n${nomedono}`,
              packname: 'Gameverse Bot - Stickers',
              type: 'image'
            }, {
              quoted: info
            })

sticker: { url: resultUrl } (linha 26068)

image: { url: resultUrl } (linha 26077)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
26047: se (!imgMsg)
26056: se (!imageUrl)
26060: se (!bgResult.ok)
26066: se (command === 'sbg' || command === 'sfundo')
````

**Local:** [index.js:26036](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26036>) até linha 26082.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'rmbg':
      case 'sbg':
      case 'sfundo':
        try {
          const imgMsg = quotedMessageContent?.imageMessage ||
            quotedMessageContent?.viewOnceMessage?.message?.imageMessage ||
            quotedMessageContent?.viewOnceMessageV2?.message?.imageMessage ||
            info.message?.imageMessage ||
            info.message?.viewOnceMessage?.message?.imageMessage ||
            info.message?.viewOnceMessageV2?.message?.imageMessage;

          if (!imgMsg) {
            return reply(`❌ Marque uma imagem para remover o fundo.\n\n💡 Uso: ${prefix}${command}`);
          }

          reply('⏳ Removendo fundo, aguarde...');

          const imageBuffer = await getFileBuffer(imgMsg, 'image');
          const imageUrl = await upload(imageBuffer, true);
          
          if (!imageUrl) throw new Error('Falha ao fazer upload da imagem.');
          
          const bgResult = await removeBg(imageUrl);
          
          if (!bgResult.ok) {
            throw new Error(bgResult.msg || 'Não foi possível remover o fundo da imagem.');
          }
          
          const resultUrl = bgResult.result?.download;

          if (command === 'sbg' || command === 'sfundo') {
            return sendSticker(nazu, from, {
              sticker: { url: resultUrl },
              author: `${pushname}\n${nomebot}\n${nomedono}`,
              packname: 'Gameverse Bot - Stickers',
              type: 'image'
            }, {
              quoted: info
            });
          }

          return nazu.sendMessage(from, { image: { url: resultUrl } }, { quoted: info });
        } catch (e) {
          console.error(e);
          return reply('❌ Ocorreu um erro interno. Tente novamente em alguns minutos.');
        }
        break;
````

### Funções vinculadas

- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [upload — start/dados/src/funcs/utils/upload.js:70](../funcoes/F01167.md)
- [upload — start/dados/src/funcs/utils/upload.js:105](../funcoes/F01169.md)
- [upload — start/dados/src/funcs/utils/upload.js:124](../funcoes/F01171.md)
- [removeBg — start/dados/src/funcs/utils/imagetools.js:15](../funcoes/F00964.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0400 — !upscale

---
**Comando(s):** `!upscale`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:26093 — `reply`:

````javascript
reply(`❌ Marque uma imagem para melhorar a qualidade.\n\n💡 Uso: ${prefix}${command}`)
````

Envio em index.js:26096 — `reply`:

````javascript
reply('⏳ Melhorando a imagem, aguarde...')
````

Envio em index.js:26111 — `sendMessage`:

````javascript
nazu.sendMessage(from, { image: { url: resultUrl } }, { quoted: info })
````

Envio em index.js:26114 — `reply`:

````javascript
reply('❌ Ocorreu um erro interno. Tente novamente em alguns minutos.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 26085:
````javascript
upscaleImgMsg = quotedMessageContent?.imageMessage ||
            quotedMessageContent?.viewOnceMessage?.message?.imageMessage ||
            quotedMessageContent?.viewOnceMessageV2?.message?.imageMessage ||
            info.message?.imageMessage ||
            info.message?.viewOnceMessage?.message?.imageMessage ||
            info.message?.viewOnceMessageV2?.message?.imageMessage
````

Linha 26098:
````javascript
imageBuffer = await getFileBuffer(upscaleImgMsg, 'image')
````

Linha 26099:
````javascript
imageUrl = await upload(imageBuffer, true)
````

Linha 26103:
````javascript
upscaleResult = await upscale(imageUrl, 2)
````

Linha 26109:
````javascript
resultUrl = upscaleResult.result?.download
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

### Retorno de upscale — [start/dados/src/funcs/utils/imagetools.js:51](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/imagetools.js:51>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 54:
````javascript
return { ok: false, msg: 'URL da imagem é obrigatória' };
````

Linha 65:
````javascript
return { ok: false, msg: 'Não foi possível melhorar a imagem' };
````

Linha 68:
````javascript
return {
      ok: true,
      status: true,
      result: {
        download: response.data.result.download
      }
    };
````

Linha 77:
````javascript
return { ok: false, msg: error.message || 'Erro ao melhorar imagem' };
````

Montagem dos retornos:

Linha 59:
````javascript
response = await axios.get(`${API_BASE}/upscale`, {
      params: { url, scale },
      timeout: 120000
    })
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
image: { url: resultUrl } (linha 26111)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
26092: se (!upscaleImgMsg)
26101: se (!imageUrl)
26105: se (!upscaleResult.ok)
````

**Local:** [index.js:26083](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26083>) até linha 26116.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'upscale':
        try {
          const upscaleImgMsg = quotedMessageContent?.imageMessage ||
            quotedMessageContent?.viewOnceMessage?.message?.imageMessage ||
            quotedMessageContent?.viewOnceMessageV2?.message?.imageMessage ||
            info.message?.imageMessage ||
            info.message?.viewOnceMessage?.message?.imageMessage ||
            info.message?.viewOnceMessageV2?.message?.imageMessage;

          if (!upscaleImgMsg) {
            return reply(`❌ Marque uma imagem para melhorar a qualidade.\n\n💡 Uso: ${prefix}${command}`);
          }

          reply('⏳ Melhorando a imagem, aguarde...');

          const imageBuffer = await getFileBuffer(upscaleImgMsg, 'image');
          const imageUrl = await upload(imageBuffer, true);
          
          if (!imageUrl) throw new Error('Falha ao fazer upload da imagem.');
          
          const upscaleResult = await upscale(imageUrl, 2);
          
          if (!upscaleResult.ok) {
            throw new Error(upscaleResult.msg || 'Não foi possível melhorar a imagem.');
          }
          
          const resultUrl = upscaleResult.result?.download;

          return nazu.sendMessage(from, { image: { url: resultUrl } }, { quoted: info });
        } catch (e) {
          console.error(e);
          return reply('❌ Ocorreu um erro interno. Tente novamente em alguns minutos.');
        }
        break;
````

### Funções vinculadas

- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [upload — start/dados/src/funcs/utils/upload.js:70](../funcoes/F01167.md)
- [upload — start/dados/src/funcs/utils/upload.js:105](../funcoes/F01169.md)
- [upload — start/dados/src/funcs/utils/upload.js:124](../funcoes/F01171.md)
- [upscale — start/dados/src/funcs/utils/imagetools.js:51](../funcoes/F00965.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`
