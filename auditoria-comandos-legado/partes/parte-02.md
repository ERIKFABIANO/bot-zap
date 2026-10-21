# Catálogo — C0051 a C0100

Parte do inventário estático. Consulte README e REGRAS-GLOBAIS antes de interpretar permissões e condições.

# C0051 — !mlbbcounter

---
**Comando(s):** `!mlbbcounter`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbCounter — [start/dados/src/funcs/mlbb.js:777](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:777>)

Envio em start/dados/src/funcs/mlbb.js:779 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Forneça o nome de um herói.\n*Exemplo:* `!mlbbcounter Wanwan`" }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:781 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `🔍 Buscando counters de *${heroName}*...` }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:788 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `⚔️ *Counters de ${local.hero.name}* (dados locais)\n\n${local.hero.counter}` }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:789 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `❌ Counters não encontrados para *${heroName}*.` }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:817 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:819 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `❌ Erro ao buscar counters de *${heroName}*.` }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 778:
````javascript
heroName = args.join(' ').trim()
````

Linha 787:
````javascript
local = encontrarHeroiLocal(heroName)
````

Linha 792:
````javascript
nomeHeroi = countersData.main_hero?.data?.name || heroName
````

Linha 793:
````javascript
winRate = countersData.main_hero_win_rate || 0
````

Linha 797:
````javascript
text = `⚔️ *Counters de ${nomeHeroi}*\n📊 Taxa de Vitória Geral: ${(winRate * 100).toFixed(1)}%\n${'─'.repeat(30)}\n\n`
````

Linha 800:
````javascript
text += `✅ *Forte Contra:*\n`
````

Linha 802:
````javascript
n = idMap[c.heroid] || `Herói #${c.heroid}`
````

Linha 803:
````javascript
diff = (Math.abs(c.increase_win_rate) * 100).toFixed(1)
````

Linha 804:
````javascript
text += `  • *${n}* — (+${diff}% de vantagem para você)\n`
````

Linha 809:
````javascript
text += `\n❌ *Fraco Contra (Counters):*\n`
````

Linha 811:
````javascript
n = idMap[c.heroid] || `Herói #${c.heroid}`
````

Linha 812:
````javascript
diff = (Math.abs(c.increase_win_rate) * 100).toFixed(1)
````

Linha 813:
````javascript
text += `  • *${n}* — (+${diff}% de vantagem para o inimigo)\n`
````


### Retorno de mlbbCounter — [start/dados/src/funcs/mlbb.js:777](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:777>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbCounter:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6684](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6684>) até linha 6686.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbcounter':
        await mlbbCounter(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbCounter — start/dados/src/funcs/mlbb.js:777](../funcoes/F00279.md)
- [fetchHeroCounters — start/dados/src/funcs/mlbb.js:314](../funcoes/F00251.md)
- [getHeroIdMap — start/dados/src/funcs/mlbb.js:119](../funcoes/F00247.md)
- [encontrarHeroiLocal — start/dados/src/funcs/mlbb.js:383](../funcoes/F00257.md)
- [getCache — start/dados/src/funcs/mlbb.js:64](../funcoes/F00244.md)
- [fetchApi — start/dados/src/funcs/mlbb.js:83](../funcoes/F00246.md)
- [setCache — start/dados/src/funcs/mlbb.js:74](../funcoes/F00245.md)
- [loadHeroes — start/dados/src/funcs/mlbb.js:40](../funcoes/F00237.md)
- [normalizarNome — start/dados/src/funcs/mlbb.js:377](../funcoes/F00256.md)
- [ensureCacheDir — start/dados/src/funcs/mlbb.js:61](../funcoes/F00243.md)


# C0052 — !mlbbdicas

---
**Comando(s):** `!mlbbdicas`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbDicas — [start/dados/src/funcs/mlbb.js:857](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:857>)

Envio em start/dados/src/funcs/mlbb.js:859 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Forneça o nome de um herói.\n*Exemplo:* `!mlbbdicas Layla`" }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:861 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `❌ Herói *${heroName}* não encontrado.` }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:865 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 858:
````javascript
heroName = args.join(' ').trim()
````

Linha 860:
````javascript
local = encontrarHeroiLocal(heroName)
````

Linha 862:
````javascript
h = local.hero
````

Linha 863:
````javascript
text = `💡 *Dicas para jogar com ${h.name}*\n\n⚔️ *Função:* ${h.role}\n\n📌 *Dicas:*\n${h.dicas || 'Sem dicas disponíveis.'}\n\n`
````

Linha 864:
````javascript
text += `💥 *Combo:*\n${h.combo}`
````


### Retorno de mlbbDicas — [start/dados/src/funcs/mlbb.js:857](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:857>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbDicas:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6687](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6687>) até linha 6689.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbdicas':
        await mlbbDicas(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbDicas — start/dados/src/funcs/mlbb.js:857](../funcoes/F00281.md)
- [encontrarHeroiLocal — start/dados/src/funcs/mlbb.js:383](../funcoes/F00257.md)
- [loadHeroes — start/dados/src/funcs/mlbb.js:40](../funcoes/F00237.md)
- [normalizarNome — start/dados/src/funcs/mlbb.js:377](../funcoes/F00256.md)


# C0053 — !mlbbtier

---
**Comando(s):** `!mlbbtier`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbTier — [start/dados/src/funcs/mlbb.js:880](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:880>)

Envio em start/dados/src/funcs/mlbb.js:898 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 885:
````javascript
t = h.tier || 'A'
````

Linha 890:
````javascript
text = `📊 *TIER LIST MOBILE LEGENDS — META ATUAL* 📊\n${'─'.repeat(32)}\n\n`
````

Linha 893:
````javascript
emoji = t === 'SS' ? '🔥' : t === 'S' ? '⭐' : t === 'A' ? '💪' : '👍'
````

Linha 894:
````javascript
text += `${emoji} *TIER ${t}:*\n`
````

Linha 895:
````javascript
text += list.slice(0, 10).map(item => `  • ${item}`).join('\n') + '\n\n'
````


### Retorno de mlbbTier — [start/dados/src/funcs/mlbb.js:880](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:880>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbTier:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6690](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6690>) até linha 6692.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbtier':
        await mlbbTier(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbTier — start/dados/src/funcs/mlbb.js:880](../funcoes/F00283.md)
- [loadHeroes — start/dados/src/funcs/mlbb.js:40](../funcoes/F00237.md)


# C0054 — !mlbbreset

---
**Comando(s):** `!mlbbreset`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbReset — [start/dados/src/funcs/mlbb.js:1048](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:1048>)

Envio em start/dados/src/funcs/mlbb.js:1049 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "📅 *Reset de Temporada*\n\nO reset de temporada ocorre mensalmente.\nMantenha seu rank atualizado com `!mlbbrank [rank]`." }, { quoted: info })
````


### Retorno de mlbbReset — [start/dados/src/funcs/mlbb.js:1048](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:1048>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbReset:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6693](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6693>) até linha 6695.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbreset':
        await mlbbReset(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbReset — start/dados/src/funcs/mlbb.js:1048](../funcoes/F00300.md)


# C0055 — !mlbbmeta

---
**Comando(s):** `!mlbbmeta`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbMeta — [start/dados/src/funcs/mlbb.js:906](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:906>)

Envio em start/dados/src/funcs/mlbb.js:925 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 908:
````javascript
metaPicks = []
````

Linha 909:
````javascript
metaBans = []
````

Linha 920:
````javascript
text = `🔥 *META PICKS & BANS — MOBILE LEGENDS* 🔥\n${'─'.repeat(35)}\n\n`
````

Linha 921:
````javascript
text += `🏆 *TOP ESCOLHAS DO META:*\n` + metaPicks.slice(0, 10).map(p => `  ${p}`).join('\n') + '\n\n'
````

Linha 922:
````javascript
text += `🚫 *BANIMENTOS RECOMENDADOS:*\n` + metaBans.slice(0, 5).map(b => `  ${b}`).join('\n') + '\n\n'
````

Linha 923:
````javascript
text += `💡 _Dica: Use !draftfacil para analisar counters 1v1 da partida!_`
````


### Retorno de mlbbMeta — [start/dados/src/funcs/mlbb.js:906](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:906>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbMeta:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6696](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6696>) até linha 6698.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbmeta':
        await mlbbMeta(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbMeta — start/dados/src/funcs/mlbb.js:906](../funcoes/F00285.md)
- [loadHeroes — start/dados/src/funcs/mlbb.js:40](../funcoes/F00237.md)


# C0056 — !mlbbtierlist

---
**Comando(s):** `!mlbbtierlist`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbTier — [start/dados/src/funcs/mlbb.js:880](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:880>)

Envio em start/dados/src/funcs/mlbb.js:898 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 885:
````javascript
t = h.tier || 'A'
````

Linha 890:
````javascript
text = `📊 *TIER LIST MOBILE LEGENDS — META ATUAL* 📊\n${'─'.repeat(32)}\n\n`
````

Linha 893:
````javascript
emoji = t === 'SS' ? '🔥' : t === 'S' ? '⭐' : t === 'A' ? '💪' : '👍'
````

Linha 894:
````javascript
text += `${emoji} *TIER ${t}:*\n`
````

Linha 895:
````javascript
text += list.slice(0, 10).map(item => `  • ${item}`).join('\n') + '\n\n'
````


### Retorno de mlbbTierList — [start/dados/src/funcs/mlbb.js:901](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:901>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbTier:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6699](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6699>) até linha 6701.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbtierlist':
        await mlbbTierList(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbTierList — start/dados/src/funcs/mlbb.js:901](../funcoes/F00284.md)
- [mlbbTier — start/dados/src/funcs/mlbb.js:880](../funcoes/F00283.md)
- [loadHeroes — start/dados/src/funcs/mlbb.js:40](../funcoes/F00237.md)


# C0057 — !mlbbsorte

---
**Comando(s):** `!mlbbsorte`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbSorte — [start/dados/src/funcs/mlbb.js:980](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:980>)

Envio em start/dados/src/funcs/mlbb.js:983 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `🍀 *Sorte do Dia MLBB*\n\n${s}% de sorte\n${msg}` }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 981:
````javascript
s = Math.floor(Math.random() * 101)
````

Linha 982:
````javascript
msg = s >= 80 ? '🔥 Dia de Savage!' : s >= 60 ? '⭐ Vai dar bom!' : s >= 40 ? '🎯 Dia neutro.' : s >= 20 ? '⚠️ Cuidado hoje.' : '💀 Fique no banco.'
````


### Retorno de mlbbSorte — [start/dados/src/funcs/mlbb.js:980](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:980>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbSorte:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6702](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6702>) até linha 6704.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbsorte':
        await mlbbSorte(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbSorte — start/dados/src/funcs/mlbb.js:980](../funcoes/F00290.md)


# C0058 — !mlbbpick

---
**Comando(s):** `!mlbbpick`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbPick — [start/dados/src/funcs/mlbb.js:986](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:986>)

Envio em start/dados/src/funcs/mlbb.js:988 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Nenhum herói cadastrado." }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:990 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `🎮 *Herói Sorteado:* ${r.name}\n⚔️ *Função:* ${r.role}` }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 987:
````javascript
heroes = Object.values(loadHeroes())
````

Linha 989:
````javascript
r = heroes[Math.floor(Math.random() * heroes.length)]
````


### Retorno de mlbbPick — [start/dados/src/funcs/mlbb.js:986](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:986>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbPick:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6705](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6705>) até linha 6707.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbpick':
        await mlbbPick(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbPick — start/dados/src/funcs/mlbb.js:986](../funcoes/F00291.md)
- [loadHeroes — start/dados/src/funcs/mlbb.js:40](../funcoes/F00237.md)


# C0059 — !mlbblane

---
**Comando(s):** `!mlbblane`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbLane — [start/dados/src/funcs/mlbb.js:993](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:993>)

Envio em start/dados/src/funcs/mlbb.js:995 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `🛣️ *Lane Sorteada:*\n${lanes[Math.floor(Math.random() * lanes.length)]}` }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 994:
````javascript
lanes = ['🥇 Rota do Ouro', '⚔️ Rota de EXP', '🔮 Rota do Meio', '🛡️ Roam', '🌿 Selva']
````


### Retorno de mlbbLane — [start/dados/src/funcs/mlbb.js:993](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:993>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbLane:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6708](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6708>) até linha 6710.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbblane':
        await mlbbLane(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbLane — start/dados/src/funcs/mlbb.js:993](../funcoes/F00292.md)


# C0060 — !mlbbdesafio

---
**Comando(s):** `!mlbbdesafio`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbDesafio — [start/dados/src/funcs/mlbb.js:998](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:998>)

Envio em start/dados/src/funcs/mlbb.js:1000 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `🎯 *Desafio MLBB do Dia:*\n\n${desafios[Math.floor(Math.random() * desafios.length)]}\n\n_Você aceita o desafio?_` }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 999:
````javascript
desafios = ['Jogue sem morrer nenhuma vez.', 'Faça um Savage com qualquer herói.', 'Vença com um herói aleatório.', 'Jogue apenas com ataques básicos.', 'Faça 10 assists em uma partida.', 'Vença sem usar nenhum item de defesa.', 'Jogue com o herói menos usado do meta.', 'Faça um Maniac e vença a partida.', 'Jogue sem usar feitiço de batalha.', 'Vença em menos de 15 minutos.']
````


### Retorno de mlbbDesafio — [start/dados/src/funcs/mlbb.js:998](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:998>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbDesafio:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6711](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6711>) até linha 6713.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbdesafio':
        await mlbbDesafio(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbDesafio — start/dados/src/funcs/mlbb.js:998](../funcoes/F00293.md)


# C0061 — !mlbbcombo

---
**Comando(s):** `!mlbbcombo`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbCombo — [start/dados/src/funcs/mlbb.js:868](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:868>)

Envio em start/dados/src/funcs/mlbb.js:870 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Forneça o nome de um herói.\n*Exemplo:* `!mlbbcombo Gusion`" }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:872 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `❌ Herói *${heroName}* não encontrado.` }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:874 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `💥 *Combo de ${h.name}*\n\n${h.combo || 'Combo não disponível para este herói.'}` }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 869:
````javascript
heroName = args.join(' ').trim()
````

Linha 871:
````javascript
local = encontrarHeroiLocal(heroName)
````

Linha 873:
````javascript
h = local.hero
````


### Retorno de mlbbCombo — [start/dados/src/funcs/mlbb.js:868](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:868>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbCombo:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6714](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6714>) até linha 6716.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbcombo':
        await mlbbCombo(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbCombo — start/dados/src/funcs/mlbb.js:868](../funcoes/F00282.md)
- [encontrarHeroiLocal — start/dados/src/funcs/mlbb.js:383](../funcoes/F00257.md)
- [loadHeroes — start/dados/src/funcs/mlbb.js:40](../funcoes/F00237.md)
- [normalizarNome — start/dados/src/funcs/mlbb.js:377](../funcoes/F00256.md)


# C0062 — !mlbbcampeonato

---
**Comando(s):** `!mlbbcampeonato`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbCampeonato — [start/dados/src/funcs/mlbb.js:1044](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:1044>)

Envio em start/dados/src/funcs/mlbb.js:1045 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "🏆 *Campeonatos MLBB*\n\nEm breve: organize campeonatos no grupo!\n\n_Fique atento às novidades._" }, { quoted: info })
````


### Retorno de mlbbCampeonato — [start/dados/src/funcs/mlbb.js:1044](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:1044>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbCampeonato:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6717](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6717>) até linha 6719.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbcampeonato':
        await mlbbCampeonato(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbCampeonato — start/dados/src/funcs/mlbb.js:1044](../funcoes/F00299.md)


# C0063 — !mlbbgrupo

---
**Comando(s):** `!mlbbgrupo`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbGrupo — [start/dados/src/funcs/mlbb.js:1030](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:1030>)

Envio em start/dados/src/funcs/mlbb.js:1033 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Nenhum jogador registrado no grupo." }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:1041 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1031:
````javascript
db = loadDb()
````

Linha 1032:
````javascript
players = Object.values(db.players)
````

Linha 1034:
````javascript
totalP = players.reduce((s, p) => s + (p.win_rate_matches || 0), 0)
````

Linha 1035:
````javascript
totalV = players.reduce((s, p) => s + (p.win_rate_wins || 0), 0)
````

Linha 1036:
````javascript
wr = totalP > 0 ? ((totalV / totalP) * 100).toFixed(1) : 'N/A'
````

Linha 1039:
````javascript
text = `📊 *Estatísticas do Grupo MLBB*\n\n👥 *Jogadores:* ${players.length}\n🎮 *Total de Partidas:* ${totalP}\n🏆 *Total de Vitórias:* ${totalV}\n📈 *Taxa de Vitória Geral:* ${wr}%\n\n🏅 *Distribuição de Ranks:*\n`
````

Linha 1040:
````javascript
text += `  • ${rank}: ${count} jogador(es)\n`
````


### Retorno de mlbbGrupo — [start/dados/src/funcs/mlbb.js:1030](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:1030>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbGrupo:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6720](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6720>) até linha 6722.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbgrupo':
        await mlbbGrupo(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbGrupo — start/dados/src/funcs/mlbb.js:1030](../funcoes/F00298.md)
- [loadDb — start/dados/src/funcs/mlbb.js:33](../funcoes/F00235.md)


# C0064 — !mlbbduo

---
**Comando(s):** `!mlbbduo`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbDuo — [start/dados/src/funcs/mlbb.js:1010](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:1010>)

Envio em start/dados/src/funcs/mlbb.js:1013 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `🎮 *Procurando Duo!*\n\n@${sender.split('@')[0]} está procurando duo!\n🏆 Rank: ${player?.rank || 'Qualquer rank'}\n\n_Responda esta mensagem para jogar junto!_`, mentions: [sender] }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1011:
````javascript
db = loadDb()
````

Linha 1012:
````javascript
player = db.players[sender]
````


### Retorno de mlbbDuo — [start/dados/src/funcs/mlbb.js:1010](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:1010>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbDuo:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6723](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6723>) até linha 6725.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbduo':
        await mlbbDuo(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbDuo — start/dados/src/funcs/mlbb.js:1010](../funcoes/F00295.md)
- [loadDb — start/dados/src/funcs/mlbb.js:33](../funcoes/F00235.md)


# C0065 — !mlbbsquad

---
**Comando(s):** `!mlbbsquad`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbSquad — [start/dados/src/funcs/mlbb.js:1016](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:1016>)

Envio em start/dados/src/funcs/mlbb.js:1019 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `🔥 *Procurando Squad!*\n\n@${sender.split('@')[0]} está montando um squad!\n🏆 Rank: ${player?.rank || 'Qualquer rank'}\n\n_Responda esta mensagem para entrar no squad!_`, mentions: [sender] }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1017:
````javascript
db = loadDb()
````

Linha 1018:
````javascript
player = db.players[sender]
````


### Retorno de mlbbSquad — [start/dados/src/funcs/mlbb.js:1016](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:1016>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbSquad:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6726](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6726>) até linha 6728.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbsquad':
        await mlbbSquad(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbSquad — start/dados/src/funcs/mlbb.js:1016](../funcoes/F00296.md)
- [loadDb — start/dados/src/funcs/mlbb.js:33](../funcoes/F00235.md)


# C0066 — !mlbbrecrutar

---
**Comando(s):** `!mlbbrecrutar`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbRecrutar — [start/dados/src/funcs/mlbb.js:1022](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:1022>)

Envio em start/dados/src/funcs/mlbb.js:1025 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Registre seu perfil primeiro com `!mlbbregistrar`." }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:1027 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `📣 *Recrutamento MLBB*\n\n@${sender.split('@')[0]} está recrutando!\n🏆 Rank: ${player.rank || 'N/A'}\n🦸 Herói: ${player.favorite_hero || 'N/A'}\n🛣️ Função: ${player.favorite_role || 'N/A'}\n\n💬 ${msg}`, mentions: [sender] }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1023:
````javascript
db = loadDb()
````

Linha 1024:
````javascript
player = db.players[sender]
````

Linha 1026:
````javascript
msg = args.join(' ') || 'Procurando jogadores para o time!'
````


### Retorno de mlbbRecrutar — [start/dados/src/funcs/mlbb.js:1022](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:1022>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbRecrutar:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6729](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6729>) até linha 6731.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbrecrutar':
        await mlbbRecrutar(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbRecrutar — start/dados/src/funcs/mlbb.js:1022](../funcoes/F00297.md)
- [loadDb — start/dados/src/funcs/mlbb.js:33](../funcoes/F00235.md)


# C0067 — !mlbbcomunidades

---
**Comando(s):** `!mlbbcomunidades`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbComunidades — [start/dados/src/funcs/mlbb.js:1055](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:1055>)

Envio em start/dados/src/funcs/mlbb.js:1058 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Nenhuma comunidade cadastrada ainda.\n\nAdmins podem usar `!mlbbadmin addcomunidade [nome] | [link]`" }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:1063 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1059:
````javascript
text = `🌐 *Comunidades MLBB*\n\n`
````

Linha 1061:
````javascript
text += `${i+1}. *${c.nome}*\n   📝 ${c.descricao || 'Comunidade de MLBB'}\n   🔗 ${c.link}\n\n`
````


### Retorno de mlbbComunidades — [start/dados/src/funcs/mlbb.js:1055](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:1055>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbComunidades:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6732](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6732>) até linha 6734.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbcomunidades':
        await mlbbComunidades(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbComunidades — start/dados/src/funcs/mlbb.js:1055](../funcoes/F00301.md)
- [loadComunidades — start/dados/src/funcs/mlbb.js:47](../funcoes/F00239.md)


# C0068 — !draftfacil

---
**Comando(s):** `!draftfacil` / `!mlbbdraftfacil`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbDraftFacil — [start/dados/src/funcs/mlbb_draft.js:335](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb_draft.js:335>)

Envio em start/dados/src/funcs/mlbb_draft.js:340 — `sendMessage`:

````javascript
nazu.sendMessage(chatId, {
            text: `🎮 *Draft Fácil Hero x Hero (Estatísticas e IA)*\n\n` +
                  `Diga como está o seu time e o deles. Posso dar Picks Perfeitos detalhados se você disser quem eles tem, ou apontar suas Ameaças Absolutas e Bans se disser apenas o que você pegou.\n\n` +
                  `*Exemplos:*\n` +
                  `• _!draftfacil meu time tem Grock e Julian. Inimigo pegou Fanny e Chou._ (Devolve Picks 1v1 Precisos)\n` +
                  `• _!draftfacil só meu time tem tigreal e moskov_ (Devolve alertas de Maiores Ameaças e quem Banir)\n\n` +
                  `Picks Baseados em Análise Direta de 10.000+ Jogos do Meta Atual! 🤖📈`
        }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb_draft.js:350 — `sendMessage`:

````javascript
nazu.sendMessage(chatId, { text: '🔎 *Calculando cruzamentos diretos Hero vs Hero na API Oficial...*' }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb_draft.js:365 — `sendMessage`:

````javascript
nazu.sendMessage(chatId, { text: "❌ Desculpe, não consegui identificar corretamente os heróis nas estatísticas para formular o draft preciso. Fale o nome deles claramente." }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb_draft.js:415 — `sendMessage`:

````javascript
nazu.sendMessage(chatId, { text }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb_draft.js:419 — `sendMessage`:

````javascript
nazu.sendMessage(chatId, {
            text: `❌ Falhou na comunicação de dados de Batalhas! Tente em instantes.`
        }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 368:
````javascript
nomeAliados = validAliados.map(v => v.name).join(', ') || 'Nenhum explicitado'
````

Linha 369:
````javascript
nomeInimigos = validInimigos.map(v => v.name).join(', ') || 'Nenhum explicitado'
````

Linha 371:
````javascript
finalPrompt = ""
````

Linha 374:
````javascript
picksDetail = results.slice(0, 5).map(h => `- **${h.name}**: ${h.interactions.slice(0, 3).join(' e ') || 'Um pick muito seguro no atual Meta Global.'}`).join('\n')
````

Linha 375:
````javascript
finalPrompt = `Você é o Estrategista Analítico Mobile Legends. Nossa equipe matemática checou embates diretos e levantou as respostas irrefutáveis contra eles.

SITUAÇÃO DA PARTIDA MUNDIAL:
- Nosso Time: ${nomeAliados}
- Time Deles Opondo-se: ${nomeInimigos}

🎯 EXATOS 5 MELHORES HERÓIS DO JOGO ATUAL CONTRA ELES:
${picksDetail}

Dê um parecer focado ao usuário! Siga o roteiro:
- Inicie mandando uma mensagem de sucesso como: "✅ COMPOSIÇÃO IDEAL: Peguem os heróis abaixo para anular o Draft deles!"
- Relacione amigavelmente o "Por que" de cada um desses 5 heróis baseado NAS TAXAS que informei (exalte as pontuações e vantagens diretas X contra Y como justificação pesada!). Faça na forma de uma lista bonita para os 5 (usando Emojis representativos).
- Dê uma instrução final tática.
Responda de forma entusiástica em pt-BR padrão WhatsApp.`
````

Linha 390:
````javascript
threatsDetail = results.slice(0, 5).map(h => `- **${h.name}**: ${h.interactions.slice(0, 3).join(' e ') || 'Força assustadora contra todas composições do Meta.'}`).join('\n')
````

Linha 391:
````javascript
finalPrompt = `Você é o Coach Analista de Elite do Mobile Legends. O usuário listou o time que já montou sem dizer os adversários, a inteligência matemática foi instanciada e achou grandes buracos revelando QUEM MASSACRA ELE DIRETAMENTE.

SITUAÇÃO DO TIME:
- Composição Montada Deles: ${nomeAliados}
- Oponentes: (Desconhecido até agora, por isso estamos prevenidos).

⚠️ MAIORES AMEAÇAS / BANS OBRIGATÓRIOS (QUEM ACABA COM O TIME DELE VERIFICADO):
${threatsDetail}

Dê um alerta tático urgente! Siga o roteiro:
- Inicie gravemente: "⚠️ ATENÇÃO E CUIDADO: Sua formação atual é bastante penalizada por..." ou "⚠️ Não use essa comp de jeito nenhum se constar... Dê Ban neles:"
- Liste esses 5 grandes terrores da formação e exponha o MOTIVO usando estritamente as provas em porcentagem (Taxa WR de X contra seu Personagem que listei no dado). Formate em lista de advertência.
- Finalize o argumento sendo analista dizendo pra focarem nos bans corretos ou tentarem repassar papéis. 
Responda seriamente (mas informalmente pra zap) em pt-BR de Coach.`
````

Linha 407:
````javascript
iaResponse = await callGroqAI([
            { role: 'system', content: 'Você é um Analista Estrategista Profissional de Draft em Mobile Legends. Suas explicações táticas com dados 1v1 dão luz às estratégias perfeitas.' },
            { role: 'user', content: finalPrompt }
        ], 700)
````

Linha 412:
````javascript
text = `🎮 *Draft Híbrido: Herói x Herói ${scenario === 'picks' ? '✅' : '⚠️'}*\n${'─'.repeat(30)}\n\n`
````

Linha 413:
````javascript
text += iaResponse
````


### Retorno de mlbbDraftFacil — [start/dados/src/funcs/mlbb_draft.js:335](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb_draft.js:335>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbDraftFacil:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6737](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6737>) até linha 6740.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'draftfacil':
      case 'mlbbdraftfacil':
        await mlbbDraftFacil(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbDraftFacil — start/dados/src/funcs/mlbb_draft.js:335](../funcoes/F00317.md)
- [callGroqAI — start/dados/src/funcs/mlbb_draft.js:213](../funcoes/F00315.md)
- [processDraftAlgorithm — start/dados/src/funcs/mlbb_draft.js:261](../funcoes/F00316.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/mlbb_draft.js:198](../funcoes/F00314.md)
- [postApi — start/dados/src/funcs/mlbb_draft.js:100](../funcoes/F00306.md)
- [getNextGroqKey — start/dados/src/funcs/mlbb_draft.js:26](../funcoes/F00303.md)
- [loadHeroesLocal — start/dados/src/funcs/mlbb_scraper.js:18](../funcoes/F00319.md)
- [normalizarNome — start/dados/src/funcs/mlbb_draft.js:192](../funcoes/F00313.md)


# C0069 — !drafttime

---
**Comando(s):** `!drafttime` / `!mlbbdrafttime`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbDraftTime — [start/dados/src/funcs/mlbb_draft.js:425](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb_draft.js:425>)

Envio em start/dados/src/funcs/mlbb_draft.js:430 — `sendMessage`:

````javascript
nazu.sendMessage(chatId, {
            text: `🎮 *Draft de Time Completo (Estatísticas e IA)*\n\n` +
                  `Me diga os inimigos que estão do outro lado, e eu montarei e justificarei o Time de 5 Perfeito, dividindo em cada Lane!\n\n` +
                  `*Exemplo:*\n` +
                  `• _!drafttime o time inimigo tem johnson e odette_\n\n` +
                  `Vou caçar os 15 maiores Counters e montar a composição ideal baseada em papéis. 🤖📈`
        }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb_draft.js:439 — `sendMessage`:

````javascript
nazu.sendMessage(chatId, { text: '🔎 *Selecionando os 15 Maiores Counters da API e encaixando Rotas...*' }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb_draft.js:453 — `sendMessage`:

````javascript
nazu.sendMessage(chatId, { text: "❌ Não identifiquei nenhum herói para basear o time. Tente escrever nomes válidos!" }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb_draft.js:518 — `sendMessage`:

````javascript
nazu.sendMessage(chatId, { text }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb_draft.js:522 — `sendMessage`:

````javascript
nazu.sendMessage(chatId, {
            text: `❌ Falha ao montar o time e distribuir as rotas! Tente em instantes.`
        }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 456:
````javascript
nomeAliados = validAliados.map(v => v.name).join(', ') || 'Nenhum explicitado'
````

Linha 457:
````javascript
nomeInimigos = validInimigos.map(v => v.name).join(', ') || 'Nenhum explícito'
````

Linha 459:
````javascript
picksPool = results.map(h => `[${h.name}] (ROTA: ${getHeroLane(h.name)}): ${h.interactions.slice(0, 2).join(' e ')}`).join('\n')
````

Linha 460:
````javascript
finalPrompt = ""
````

Linha 463:
````javascript
finalPrompt = `Você é o Arquiteto de Composições (Pro-Player Coach) de Mobile Legends. 
O servidor separou OS 15 MELHORES COUNTERS ABSOLUTOS estatisticamente perfeitos contra o time inimigo. 

Inimigos Lidos: ${nomeInimigos}
Nossos Aliados prévios (Se houver): ${nomeAliados}

🏆 POOL DE HERÓIS ELEGÍVEIS (TOP 15 COUNTERS MATEMÁTICOS):
${picksPool}

**SUA TAREFA OBRIGATÓRIA**:
Você deve criar UM TIME INTEIRO de 5 Escolhas para enfrentar os inimigos.
Sua regra absoluta de ROLES (Rotas):
1. **Respeite ESTREITAMENTE a Rota (ROTA:) indicada ao lado do nome de cada herói na Pool**. Se o herói está marcado como Mid Lane, ele deve ser escalado como Mid Lane. Não mude a função do herói!
2. Priorize usar **Apenas heróis desta Pool Matemática**. CONTUDO, se a Pool não tiver um herói válido para uma certa rota (Ex: não há nenhum Atirador/Gold Lane na Pool), você deve escolher 1 herói meta do jogo que preencha essa vaga perfeitamente.
3. Forme 1 Herói para CADA ROTA:
 - 🗡️ EXP Lane (Lutador/Tank)
 - 🏹 Gold Lane (Atirador)
 - 🪄 Mid Lane (Mago)
 - 🌲 Jungle (Assassino/Lutador)
 - 🛡️ Roam (Suporte/Tank)

Responda listando Rota por Rota e justificando cada pick com as % enviadas. Descreva a sinergia.`
````

Linha 486:
````javascript
finalPrompt = `Você é o Arquiteto do TIME INIMIGO de Mobile Legends (A Mente Mestra Contra o Usuário). 
O nosso servidor extraiu DA API OFICIAL DE DADOS os 15 PIORES PESADELOS MATEMÁTICOS contra a formação que o usuário escolheu usar.

Alvos a Serem Esmagados (Time do Usuário): ${nomeAliados}
Nossos Aliados: (Não Aplicável, você construirá o inimigo do zero)

☠️ POOL DE AMEAÇAS ELEGÍVEIS (TOP 15 MAIORES ALGOZES MATEMÁTICOS DA API):
${picksPool}

**SUA TAREFA OBRIGATÓRIA**:
Você formará a Composição INIMIGA Perfeita contendo 5 Heróis (projetada unicamente para obliterar os alvos citados).
Sua regra absoluta de ROLES (Rotas):
1. **Respeite ESTREITAMENTE a Rota (ROTA:) indicada** para cada herói. Use cada herói apenas em sua função nativa.
2. Priorize brutalmente o uso de **Apenas ameaças desta Pool Matemática**. Se faltar algum papel, escolha 1 herói counter do meta externo para completar as 5 lanes.
3. Forme 1 Herói por função Inimiga:
 - 🗡️ EXP Lane Inimiga
 - 🏹 Gold Lane Inimiga
 - 🪄 Mid Lane Inimiga
 - 🌲 Jungle Inimiga
 - 🛡️ Roam Inimigo

Sua resposta começará dizendo agressivamente: "☠️ Aqui está a Composição Anti-Time definitiva!". Liste e justifique os dados da matriz enviada. Avalie no fim como essa Comp Destrói o Usuário!`
````

Linha 510:
````javascript
iaResponse = await callGroqAI([
            { role: 'system', content: 'Você é um Arquiteto de Draft (Composição e Macro) do MLBB. Monte as Lanes com sinergia e respeite estritamente os 15 heróis da Pool Matemática.' },
            { role: 'user', content: finalPrompt }
        ], 1000)
````

Linha 515:
````javascript
text = `🎮 *Composição Team Draft Completa ✅*\n${'─'.repeat(30)}\n\n`
````

Linha 516:
````javascript
text += iaResponse
````


### Retorno de mlbbDraftTime — [start/dados/src/funcs/mlbb_draft.js:425](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb_draft.js:425>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbDraftTime:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6741](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6741>) até linha 6744.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'drafttime':
      case 'mlbbdrafttime':
        await mlbbDraftTime(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbDraftTime — start/dados/src/funcs/mlbb_draft.js:425](../funcoes/F00318.md)
- [callGroqAI — start/dados/src/funcs/mlbb_draft.js:213](../funcoes/F00315.md)
- [processDraftAlgorithm — start/dados/src/funcs/mlbb_draft.js:261](../funcoes/F00316.md)
- [getHeroLane — start/dados/src/funcs/mlbb_draft.js:69](../funcoes/F00304.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/mlbb_draft.js:198](../funcoes/F00314.md)
- [postApi — start/dados/src/funcs/mlbb_draft.js:100](../funcoes/F00306.md)
- [getNextGroqKey — start/dados/src/funcs/mlbb_draft.js:26](../funcoes/F00303.md)
- [loadHeroesLocal — start/dados/src/funcs/mlbb_scraper.js:18](../funcoes/F00319.md)
- [normalizarNome — start/dados/src/funcs/mlbb_draft.js:192](../funcoes/F00313.md)


# C0070 — !seguir

---
**Comando(s):** `!seguir`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### seguirT — [start/dados/src/funcs/tinderT.js:356](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/tinderT.js:356>)

Envio em start/dados/src/funcs/tinderT.js:362 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Crie um perfil primeiro com `!perfil criar`." }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:377 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, {
            text: "❌ Marque alguém com @menção ou responda a uma mensagem para seguir.\n\n💡 *Exemplo:* !seguir @usuario"
        }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:387 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Você não pode seguir a si mesmo." }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:393 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Este usuário não possui um perfil no Tinder." }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:401 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Você já segue esta pessoa." }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:421 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, {
            text: `💘 *É UM MATCH!* 💘\n\n` +
                  `@${senderChave.split('@')[0]} e @${alvoChave.split('@')[0]} agora são um par! 🎉\n\n` +
                  `💌 Vocês se seguem mutuamente!`,
            mentions: [senderChave, alvoChave]
        }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:430 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, {
        text: `❤️ Você começou a seguir @${alvoChave.split('@')[0]}!\n\n💡 Se ele(a) te seguir de volta, vocês farão um match! 💘`,
        mentions: [alvoChave]
    }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 357:
````javascript
perfis = carregarPerfis()
````

Linha 360:
````javascript
senderResult = encontrarPerfil(perfis, sender)
````

Linha 366:
````javascript
mentioned = info.message?.extendedTextMessage?.contextInfo?.mentionedJid
````

Linha 367:
````javascript
quoted = info.message?.extendedTextMessage?.contextInfo?.participant
````

Linha 369:
````javascript
alvo = null
````

Linha 371:
````javascript
alvo = mentioned[0]
````

Linha 373:
````javascript
alvo = quoted
````

Linha 383:
````javascript
alvo = await normalizeUserId(nazu, alvo)
````

Linha 391:
````javascript
alvoResult = encontrarPerfil(perfis, alvo)
````

Linha 396:
````javascript
senderChave = senderResult.chave
````

Linha 397:
````javascript
alvoChave = alvoResult.chave
````


### Retorno de seguirT — [start/dados/src/funcs/tinderT.js:356](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/tinderT.js:356>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função seguirT:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6747](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6747>) até linha 6749.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'seguir':
        await seguirT(nazu, info, sender)
        break
````

### Funções vinculadas

- [seguirT — start/dados/src/funcs/tinderT.js:356](../funcoes/F00766.md)
- [carregarPerfis — start/dados/src/funcs/tinderT.js:23](../funcoes/F00760.md)
- [encontrarPerfil — start/dados/src/funcs/tinderT.js:74](../funcoes/F00763.md)
- [normalizeUserId — start/dados/src/utils/helpers.js:166](../funcoes/F01377.md)
- [idsMatch — start/dados/src/utils/helpers.js:135](../funcoes/F01375.md)
- [idInArray — start/dados/src/utils/helpers.js:149](../funcoes/F01376.md)
- [salvarPerfis — start/dados/src/funcs/tinderT.js:51](../funcoes/F00761.md)
- [isValidLid — start/dados/src/utils/helpers.js:447](../funcoes/F01400.md)
- [isValidJid — start/dados/src/utils/helpers.js:448](../funcoes/F01401.md)
- [getLidFromJidCached — start/dados/src/utils/helpers.js:71](../funcoes/F01373.md)


# C0071 — !pararseguir

---
**Comando(s):** `!pararseguir`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### pararSeguirT — [start/dados/src/funcs/tinderT.js:440](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/tinderT.js:440>)

Envio em start/dados/src/funcs/tinderT.js:445 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Você não possui perfil. Crie um com `!perfil criar`." }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:460 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, {
            text: "❌ Marque alguém com @menção ou responda a uma mensagem para parar de seguir.\n\n💡 *Exemplo:* !pararseguir @usuario"
        }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:470 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Este usuário não possui um perfil no Tinder." }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:478 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Você não segue esta pessoa." }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:490 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, {
        text: `💔 Você parou de seguir @${alvoChave.split('@')[0]}.`,
        mentions: [alvoChave]
    }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 441:
````javascript
perfis = carregarPerfis()
````

Linha 449:
````javascript
mentioned = info.message?.extendedTextMessage?.contextInfo?.mentionedJid
````

Linha 450:
````javascript
quoted = info.message?.extendedTextMessage?.contextInfo?.participant
````

Linha 452:
````javascript
alvo = null
````

Linha 454:
````javascript
alvo = mentioned[0]
````

Linha 456:
````javascript
alvo = quoted
````

Linha 466:
````javascript
alvo = await normalizeUserId(nazu, alvo)
````

Linha 468:
````javascript
alvoResult = encontrarPerfil(perfis, alvo)
````

Linha 474:
````javascript
alvoChave = alvoResult.chave
````


### Retorno de pararSeguirT — [start/dados/src/funcs/tinderT.js:440](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/tinderT.js:440>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função pararSeguirT:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6751](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6751>) até linha 6753.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'pararseguir':
        await pararSeguirT(nazu, info, sender)
        break
````

### Funções vinculadas

- [pararSeguirT — start/dados/src/funcs/tinderT.js:440](../funcoes/F00767.md)
- [carregarPerfis — start/dados/src/funcs/tinderT.js:23](../funcoes/F00760.md)
- [encontrarPerfil — start/dados/src/funcs/tinderT.js:74](../funcoes/F00763.md)
- [normalizeUserId — start/dados/src/utils/helpers.js:166](../funcoes/F01377.md)
- [idInArray — start/dados/src/utils/helpers.js:149](../funcoes/F01376.md)
- [idsMatch — start/dados/src/utils/helpers.js:135](../funcoes/F01375.md)
- [salvarPerfis — start/dados/src/funcs/tinderT.js:51](../funcoes/F00761.md)
- [isValidLid — start/dados/src/utils/helpers.js:447](../funcoes/F01400.md)
- [isValidJid — start/dados/src/utils/helpers.js:448](../funcoes/F01401.md)
- [getLidFromJidCached — start/dados/src/utils/helpers.js:71](../funcoes/F01373.md)


# C0072 — !toptinder

---
**Comando(s):** `!toptinder`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### topTinderT — [start/dados/src/funcs/tinderT.js:540](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/tinderT.js:540>)

Envio em start/dados/src/funcs/tinderT.js:547 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, {
            text: "╭┈⊰ 🏆 『 *TOP TINDER* 』 🏆\n┊ 💔 *Nenhum perfil no ranking!*\n╰─┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈─╯\n\n✨ Seja o primeiro! Crie seu perfil agora:\n👉 *!perfil criar*"
        }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:652 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, interactiveMsg, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:659 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, {
            text: texto,
            footer: '💘 Tinder do Grupo • Ranking de Populares',
            interactiveButtons,
            mentions: mentionsJids
        }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:667 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, {
            text: texto,
            mentions: mentionsJids
        }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 541:
````javascript
perfis = carregarPerfis()
````

Linha 542:
````javascript
lista = Object.values(perfis)
        .filter(p => p.nome || (p.totalSeguidores && p.totalSeguidores > 0))
        .sort((a, b) => (b.totalSeguidores || 0) - (a.totalSeguidores || 0))
````

Linha 552:
````javascript
top5 = lista.slice(0, 5)
````

Linha 553:
````javascript
maxSeguidores = Math.max(...top5.map(p => p.totalSeguidores || 0), 1)
````

Linha 554:
````javascript
medalhas = ['🥇 𝟭º', '🥈 𝟮º', '🥉 𝟯º', '✨ 𝟰º', '✨ 𝟱º']
````

Linha 556:
````javascript
texto = "╭┈⊰ 🏆 『 *TOP TINDER* 』 🏆\n"
````

Linha 557:
````javascript
texto += "┊ 💖 *Perfis Mais Populares*\n"
````

Linha 558:
````javascript
texto += "╰─┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈─╯\n\n"
````

Linha 559:
````javascript
texto += "🔥 *TOP 5 CRUSHES:*\n"
````

Linha 560:
````javascript
texto += "───────────────\n\n"
````

Linha 563:
````javascript
medalha = medalhas[i] || `✨ ${i + 1}º`
````

Linha 564:
````javascript
nome = p.nome ? `*${p.nome}*` : `@${p.id.split('@')[0]}`
````

Linha 565:
````javascript
idade = p.idade ? ` ${p.idade} anos` : ' 18 anos'
````

Linha 566:
````javascript
cidade = p.cidade ? ` • 📍 ${p.cidade}` : ''
````

Linha 567:
````javascript
seguidores = p.totalSeguidores || 0
````

Linha 568:
````javascript
matchesCount = (p.matches || []).length
````

Linha 570:
````javascript
perc = Math.round((seguidores / maxSeguidores) * 6)
````

Linha 571:
````javascript
bar = '💖'.repeat(Math.max(1, Math.min(6, perc))) + '🖤'.repeat(Math.max(0, 6 - Math.max(1, Math.min(6, perc))))
````

Linha 573:
````javascript
texto += `${medalha} — ${nome}\n`
````

Linha 574:
````javascript
texto += `👤 @${p.id.split('@')[0]}\n`
````

Linha 575:
````javascript
texto += `🎂${idade}${cidade}\n`
````

Linha 576:
````javascript
texto += `❤️ *${seguidores} Crushes* • 💕 *${matchesCount} Matches*\n`
````

Linha 577:
````javascript
texto += `📊 [${bar}]\n\n`
````

Linha 580:
````javascript
texto += "───────────────\n"
````

Linha 581:
````javascript
texto += "💡 _Clique no botão abaixo para escolher e ver um perfil!_\n"
````

Linha 584:
````javascript
listRows = top5.map((p, i) => {
        const medalha = medalhas[i] || `✨ ${i + 1}º`;
        const nome = p.nome ? p.nome : `@${p.id.split('@')[0]}`;
        return {
            header: `${medalha} Lugar`,
            title: nome.substring(0, 24),
            description: `Ver perfil do ${i + 1}º colocado`,
            id: `!perfil ver ${i + 1}`
        };
    })
````

Linha 585:
````javascript
medalha = medalhas[i] || `✨ ${i + 1}º`
````

Linha 586:
````javascript
nome = p.nome ? p.nome : `@${p.id.split('@')[0]}`
````

Linha 602:
````javascript
interactiveButtons = [
        {
            name: 'single_select',
            buttonParamsJson: JSON.stringify({
                title: '👁️ Ver Perfil',
                sections: [
                    {
                        title: '🏆 TOP 5 CRUSHES DO GRUPO',
                        rows: listRows
                    }
                ]
            })
        }
    ]
````

Linha 618:
````javascript
mentionsJids = []
````

Linha 630:
````javascript
imageBuffer = await gerarTopTinderCanvas(lista)
````

Linha 634:
````javascript
media = await prepareWAMessageMedia({ image: imageBuffer }, { upload: nazu.waUploadToServer })
````

Linha 635:
````javascript
interactiveMsg = {
                interactiveMessage: {
                    header: {
                        hasMediaAttachment: true,
                        imageMessage: media.imageMessage
                    },
                    body: { text: texto },
                    footer: { text: '💘 Tinder do Grupo • Ranking de Populares' },
                    nativeFlowMessage: {
                        messageVersion: 1,
                        buttons: interactiveButtons
                    },
                    contextInfo: {
                        mentionedJid: mentionsJids
                    }
                }
            }
````


### Retorno de topTinderT — [start/dados/src/funcs/tinderT.js:540](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/tinderT.js:540>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 587:
````javascript
return {
            header: `${medalha} Lugar`,
            title: nome.substring(0, 24),
            description: `Ver perfil do ${i + 1}º colocado`,
            id: `!perfil ver ${i + 1}`
        };
````

Montagem dos retornos:

Linha 554:
````javascript
medalhas = ['🥇 𝟭º', '🥈 𝟮º', '🥉 𝟯º', '✨ 𝟰º', '✨ 𝟱º']
````

Linha 563:
````javascript
medalha = medalhas[i] || `✨ ${i + 1}º`
````

Linha 564:
````javascript
nome = p.nome ? `*${p.nome}*` : `@${p.id.split('@')[0]}`
````

Linha 585:
````javascript
medalha = medalhas[i] || `✨ ${i + 1}º`
````

Linha 586:
````javascript
nome = p.nome ? p.nome : `@${p.id.split('@')[0]}`
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função topTinderT:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sections: [
                    {
                        title: '🏆 TOP 5 CRUSHES DO GRUPO',
                        rows: listRows
                    }
                ] (linha 607)

prepareWAMessageMedia({ image: imageBuffer }, { upload: nazu.waUploadToServer })

image: imageBuffer (linha 634)

interactiveMessage: {
                    header: {
                        hasMediaAttachment: true,
                        imageMessage: media.imageMessage
                    },
                    body: { text: texto },
                    footer: { text: '💘 Tinder do Grupo • Ranking de Populares' },
                    nativeFlowMessage: {
                        messageVersion: 1,
                        buttons: interactiveButtons
                    },
                    contextInfo: {
                        mentionedJid: mentionsJids
                    }
                } (linha 636)

nativeFlowMessage: {
                        messageVersion: 1,
                        buttons: interactiveButtons
                    } (linha 643)

buttons: interactiveButtons (linha 645)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6755](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6755>) até linha 6757.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'toptinder':
        await topTinderT(nazu, info)
        break
````

### Funções vinculadas

- [topTinderT — start/dados/src/funcs/tinderT.js:540](../funcoes/F00769.md)
- [carregarPerfis — start/dados/src/funcs/tinderT.js:23](../funcoes/F00760.md)
- [normalizeUserId — start/dados/src/utils/helpers.js:166](../funcoes/F01377.md)
- [gerarTopTinderCanvas — start/dados/src/funcs/tinderT.js:765](../funcoes/F00772.md)
- [isValidLid — start/dados/src/utils/helpers.js:447](../funcoes/F01400.md)
- [isValidJid — start/dados/src/utils/helpers.js:448](../funcoes/F01401.md)
- [getLidFromJidCached — start/dados/src/utils/helpers.js:71](../funcoes/F01373.md)


# C0073 — !meusmatches

---
**Comando(s):** `!meusmatches`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### meusMatchesT — [start/dados/src/funcs/tinderT.js:499](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/tinderT.js:499>)

Envio em start/dados/src/funcs/tinderT.js:504 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Você não possui perfil. Crie um com `!perfil criar`." }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:510 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, {
            text: "💔 Você ainda não tem matches.\n\n💡 Use `!seguir @usuario` para começar!"
        }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:531 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, {
        text: texto,
        mentions: matchIds
    }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 500:
````javascript
perfis = carregarPerfis()
````

Linha 502:
````javascript
senderResult = encontrarPerfil(perfis, sender)
````

Linha 507:
````javascript
perfil = senderResult.perfil
````

Linha 515:
````javascript
texto = `💘 *SEUS MATCHES* 💘\n\n`
````

Linha 516:
````javascript
matchIds = []
````

Linha 519:
````javascript
matchResult = encontrarPerfil(perfis, id)
````

Linha 520:
````javascript
nome = matchResult?.perfil?.nome || ''
````

Linha 521:
````javascript
cidade = matchResult?.perfil?.cidade || ''
````

Linha 522:
````javascript
idade = matchResult?.perfil?.idade ? ` • ${matchResult.perfil.idade} anos` : ''
````

Linha 523:
````javascript
infoExtra = cidade ? ` • ${cidade}` : ''
````

Linha 525:
````javascript
texto += `${i + 1}° @${id.split('@')[0]}${nome ? ` *(${nome})*` : ''}${idade}${infoExtra}\n`
````

Linha 529:
````javascript
texto += `\n💡 Use \`!perfil ver @usuario\` para ver o perfil completo!`
````


### Retorno de meusMatchesT — [start/dados/src/funcs/tinderT.js:499](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/tinderT.js:499>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função meusMatchesT:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6759](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6759>) até linha 6761.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'meusmatches':
        await meusMatchesT(nazu, info, sender)
        break
````

### Funções vinculadas

- [meusMatchesT — start/dados/src/funcs/tinderT.js:499](../funcoes/F00768.md)
- [carregarPerfis — start/dados/src/funcs/tinderT.js:23](../funcoes/F00760.md)
- [encontrarPerfil — start/dados/src/funcs/tinderT.js:74](../funcoes/F00763.md)
- [idsMatch — start/dados/src/utils/helpers.js:135](../funcoes/F01375.md)


# C0074 — !resetartinder

---
**Comando(s):** `!resetartinder`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### resetarTinderT — [start/dados/src/funcs/tinderT.js:677](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/tinderT.js:677>)

Envio em start/dados/src/funcs/tinderT.js:679 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "🚫 Apenas o dono do bot pode resetar o Tinder." }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:684 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, {
            text: "⚠️ *ATENÇÃO!* Isso irá apagar TODOS os perfis do Tinder!\n\nPara confirmar, use:\n`!resetartinder confirmar`"
        }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:696 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, {
        text: "✅ *Tinder resetado com sucesso!*\nTodos os perfis foram removidos."
    }, { quoted: info })
````


### Retorno de resetarTinderT — [start/dados/src/funcs/tinderT.js:677](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/tinderT.js:677>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função resetarTinderT:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6763](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6763>) até linha 6765.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'resetartinder':
        await resetarTinderT(nazu, info, sender, args, isOwner)
        break
````

### Funções vinculadas

- [resetarTinderT — start/dados/src/funcs/tinderT.js:677](../funcoes/F00770.md)
- [salvarPerfis — start/dados/src/funcs/tinderT.js:51](../funcoes/F00761.md)


# C0075 — !removerperfil

---
**Comando(s):** `!removerperfil`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### removerPerfilT — [start/dados/src/funcs/tinderT.js:704](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/tinderT.js:704>)

Envio em start/dados/src/funcs/tinderT.js:706 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "🚫 Apenas o dono do bot pode remover perfis." }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:722 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, {
            text: "❌ Marque ou responda alguém para remover o perfil."
        }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:731 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Este usuário não possui um perfil no Tinder." }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:754 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, {
        text: `🗑️ Perfil de @${alvoChave.split('@')[0]} removido com sucesso.`,
        mentions: [alvoChave]
    }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 709:
````javascript
perfis = carregarPerfis()
````

Linha 711:
````javascript
mentioned = info.message?.extendedTextMessage?.contextInfo?.mentionedJid
````

Linha 712:
````javascript
quoted = info.message?.extendedTextMessage?.contextInfo?.participant
````

Linha 714:
````javascript
alvo = null
````

Linha 716:
````javascript
alvo = mentioned[0]
````

Linha 718:
````javascript
alvo = quoted
````

Linha 727:
````javascript
alvo = await normalizeUserId(nazu, alvo)
````

Linha 729:
````javascript
resultado = encontrarPerfil(perfis, alvo)
````

Linha 734:
````javascript
alvoChave = resultado.chave
````


### Retorno de removerPerfilT — [start/dados/src/funcs/tinderT.js:704](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/tinderT.js:704>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função removerPerfilT:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6767](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6767>) até linha 6769.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'removerperfil':
        await removerPerfilT(nazu, info, sender, isOwner)
        break
````

### Funções vinculadas

- [removerPerfilT — start/dados/src/funcs/tinderT.js:704](../funcoes/F00771.md)
- [carregarPerfis — start/dados/src/funcs/tinderT.js:23](../funcoes/F00760.md)
- [normalizeUserId — start/dados/src/utils/helpers.js:166](../funcoes/F01377.md)
- [encontrarPerfil — start/dados/src/funcs/tinderT.js:74](../funcoes/F00763.md)
- [idsMatch — start/dados/src/utils/helpers.js:135](../funcoes/F01375.md)
- [salvarPerfis — start/dados/src/funcs/tinderT.js:51](../funcoes/F00761.md)
- [isValidLid — start/dados/src/utils/helpers.js:447](../funcoes/F01400.md)
- [isValidJid — start/dados/src/utils/helpers.js:448](../funcoes/F01401.md)
- [getLidFromJidCached — start/dados/src/utils/helpers.js:71](../funcoes/F01373.md)


# C0076 — !role.criar

---
**Comando(s):** `!role.criar`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) {
            await reply('🚫 Apenas administradores podem criar rolês.');
            break;
          }
````


**Resposta:**

Envio em index.js:6774 — `reply`:

````javascript
reply('⚠️ Este comando só pode ser usado em grupos.')
````

Envio em index.js:6778 — `reply`:

````javascript
reply('🚫 Apenas administradores podem criar rolês.')
````

Envio em index.js:6784 — `reply`:

````javascript
reply(`📋 Formato esperado:\n${groupPrefix}role.criar CODIGO | Título/Descrição\n\n*Opcional:* CODIGO | Título | Data/Horário | Local | Observações`)
````

Envio em index.js:6790 — `reply`:

````javascript
reply('❌ Informe um código alfanumérico para o rolê.')
````

Envio em index.js:6794 — `reply`:

````javascript
reply('❌ Já existe um rolê cadastrado com esse código.')
````

Envio em index.js:6859 — `sendMessage`:

````javascript
nazu.sendMessage(from, payload)
````

Envio em index.js:6861 — `sendMessage`:

````javascript
nazu.sendMessage(from, { text: announcementText })
````

Envio em index.js:6886 — `reply`:

````javascript
reply(sentMessage ? `✅ Rolê *${code}* cadastrado e divulgado!` : `⚠️ Rolê *${code}* salvo, mas não consegui enviar a divulgação automaticamente. Use ${groupPrefix}roles para compartilhar.`)
````

Envio em index.js:6889 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao criar o rolê.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 6782:
````javascript
parts = parsePipeArgs(q)
````

Linha 6788:
````javascript
code = sanitizeRoleCode(parts.shift())
````

Linha 6818:
````javascript
lines = [
            '🪩 *Novo rolê confirmado!*',
            `🎫 Código: *${code}*`
          ]
````

Linha 6829:
````javascript
announcementText = lines.join('\n')
````

Linha 6831:
````javascript
sentMessage = null
````

Linha 6837:
````javascript
payload = {
                caption: announcementText
              }
````

Linha 6859:
````javascript
sentMessage = await nazu.sendMessage(from, payload)
````

Linha 6861:
````javascript
sentMessage = await nazu.sendMessage(from, { text: announcementText })
````



### Retorno de parsePipeArgs — [index.js:3037](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3037>)

### Retorno de sanitizeRoleCode — [index.js:3038](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3038>)

### Retorno de ensureRoleParticipants — [index.js:1959](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:1959>)

### Retorno de getMediaInfo — [index.js:3962](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3962>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 3964:
````javascript
return {
        media: message.imageMessage,
        type: 'image'
      };
````

Linha 3968:
````javascript
return {
        media: message.videoMessage,
        type: 'video'
      };
````

Linha 3972:
````javascript
return {
        media: message.viewOnceMessage.message.imageMessage,
        type: 'image'
      };
````

Linha 3976:
````javascript
return {
        media: message.viewOnceMessage.message.videoMessage,
        type: 'video'
      };
````

Linha 3980:
````javascript
return {
        media: message.viewOnceMessageV2.message.imageMessage,
        type: 'image'
      };
````

Linha 3984:
````javascript
return {
        media: message.viewOnceMessageV2.message.videoMessage,
        type: 'video'
      };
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

### Retorno de persistGroupData — [index.js:2153](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:2153>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
6773: se (!isGroup)
6777: se (!isGroupAdmin)
6783: se (parts.length < 1)
6789: se (!code)
6793: se (groupData.roles[code])
6822: se (title)
6823: se (when)
6824: se (where)
6825: se (description)
6835: se (mediaInfo && (mediaInfo.type === 'image' || mediaInfo.type === 'video'))
6849: se (mediaInfo.type === 'image')
6855: se (mediaData.gifPlayback)
6867: se (sentMessage?.key?.id)
6879: se (mediaData)
````
Barreiras locais de papel/contexto:

index.js:6773
````javascript
if (!isGroup) {
            await reply('⚠️ Este comando só pode ser usado em grupos.');
            break;
          }
````

index.js:6777
````javascript
if (!isGroupAdmin) {
            await reply('🚫 Apenas administradores podem criar rolês.');
            break;
          }
````

**Local:** [index.js:6771](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6771>) até linha 6892.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'role.criar': {
        try {
          if (!isGroup) {
            await reply('⚠️ Este comando só pode ser usado em grupos.');
            break;
          }
          if (!isGroupAdmin) {
            await reply('🚫 Apenas administradores podem criar rolês.');
            break;
          }

          const parts = parsePipeArgs(q);
          if (parts.length < 1) {
            await reply(`📋 Formato esperado:\n${groupPrefix}role.criar CODIGO | Título/Descrição\n\n*Opcional:* CODIGO | Título | Data/Horário | Local | Observações`);
            break;
          }

          const code = sanitizeRoleCode(parts.shift());
          if (!code) {
            await reply('❌ Informe um código alfanumérico para o rolê.');
            break;
          }
          if (groupData.roles[code]) {
            await reply('❌ Já existe um rolê cadastrado com esse código.');
            break;
          }

          const title = parts[0] || '';
          const when = parts[1] || '';
          const where = parts[2] || '';
          const description = parts.slice(3).join(' | ') || '';

          const roleData = {
            code,
            title,
            when,
            where,
            description,
            createdAt: new Date().toISOString(),
            createdBy: sender,
            participants: {
              going: [],
              notGoing: []
            }
          };
          ensureRoleParticipants(roleData);

          const lines = [
            '🪩 *Novo rolê confirmado!*',
            `🎫 Código: *${code}*`
          ];
          if (title) lines.push(`📛 Título: ${title}`);
          if (when) lines.push(`🗓️ Quando: ${when}`);
          if (where) lines.push(`📍 Onde: ${where}`);
          if (description) lines.push(`📝 Descrição: ${description}`);
          lines.push('');
          lines.push(`🙋 Reaja com ${ROLE_GOING_BASE} ou use ${groupPrefix}role.vou ${code}`);
          lines.push(`🤷 Reaja com ${ROLE_NOT_GOING_BASE} ou use ${groupPrefix}role.nvou ${code}`);
          const announcementText = lines.join('\n');

          let sentMessage = null;
          let mediaData = null;
          try {
            const mediaInfo = getMediaInfo(info.message);
            if (mediaInfo && (mediaInfo.type === 'image' || mediaInfo.type === 'video')) {
              const buffer = await getFileBuffer(mediaInfo.media, mediaInfo.type);
              const payload = {
                caption: announcementText
              };
              
              // Salva informações da mídia para uso posterior
              mediaData = {
                type: mediaInfo.type,
                buffer: buffer.toString('base64'),
                mimetype: mediaInfo.media.mimetype || (mediaInfo.type === 'image' ? 'image/jpeg' : 'video/mp4'),
                gifPlayback: mediaInfo.type === 'video' && mediaInfo.media.gifPlayback
              };
              
              if (mediaInfo.type === 'image') {
                payload.image = buffer;
                payload.mimetype = mediaData.mimetype;
              } else {
                payload.video = buffer;
                payload.mimetype = mediaData.mimetype;
                if (mediaData.gifPlayback) {
                  payload.gifPlayback = true;
                }
              }
              sentMessage = await nazu.sendMessage(from, payload);
            } else {
              sentMessage = await nazu.sendMessage(from, { text: announcementText });
            }
          } catch (sendError) {
            console.error('Erro ao divulgar rolê:', sendError);
          }

          if (sentMessage?.key?.id) {
            roleData.announcementKey = {
              id: sentMessage.key.id,
              fromMe: sentMessage.key.fromMe ?? true,
              participant: sentMessage.key.participant || null
            };
            groupData.roleMessages[sentMessage.key.id] = code;
          } else {
            roleData.announcementKey = null;
          }
          
          // Salva a mídia no roleData
          if (mediaData) {
            roleData.media = mediaData;
          }

          groupData.roles[code] = roleData;
          persistGroupData();

          await reply(sentMessage ? `✅ Rolê *${code}* cadastrado e divulgado!` : `⚠️ Rolê *${code}* salvo, mas não consegui enviar a divulgação automaticamente. Use ${groupPrefix}roles para compartilhar.`);
        } catch (e) {
          console.error('Erro em role.criar:', e);
          await reply('❌ Ocorreu um erro ao criar o rolê.');
        }
        break;
      }
````

### Funções vinculadas

- [parsePipeArgs — index.js:3037](../funcoes/F00057.md)
- [sanitizeRoleCode — index.js:3038](../funcoes/F00058.md)
- [ensureRoleParticipants — index.js:1959](../funcoes/F00043.md)
- [getMediaInfo — index.js:3962](../funcoes/F00090.md)
- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [persistGroupData — index.js:2153](../funcoes/F00046.md)
- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)
- [writeJsonFileAsync — index.js:623](../funcoes/F00012.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`parts.shift`, `parts.slice(3).join`, `parts.slice`, `new Date().toISOString`, `lines.push`, `lines.join`, `buffer.toString`, `console.error`


# C0077 — !role.alterar

---
**Comando(s):** `!role.alterar`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) {
            await reply('🚫 Apenas administradores podem alterar rolês.');
            break;
          }
````


**Resposta:**

Envio em index.js:6897 — `reply`:

````javascript
reply('⚠️ Este comando só pode ser usado em grupos.')
````

Envio em index.js:6901 — `reply`:

````javascript
reply('🚫 Apenas administradores podem alterar rolês.')
````

Envio em index.js:6907 — `reply`:

````javascript
reply(`📋 Formato esperado:\n${groupPrefix}role.alterar CODIGO | Novo título | Novo horário | Novo local | Nova descrição`)
````

Envio em index.js:6913 — `reply`:

````javascript
reply('❌ Informe um código válido para o rolê.')
````

Envio em index.js:6919 — `reply`:

````javascript
reply('❌ Não encontrei nenhum rolê com esse código.')
````

Envio em index.js:6925 — `reply`:

````javascript
reply('ℹ️ Informe pelo menos um campo para atualização ou envie uma nova mídia.')
````

Envio em index.js:6943 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                delete: {
                  remoteJid: from,
                  fromMe: roleData.announcementKey.fromMe !== undefined ? roleData.announcementKey.fromMe : true,
                  id: roleData.announcementKey.id,
                  participant: roleData.announcementKey.participant || undefined
                }
              })
````

Envio em index.js:6986 — `sendMessage`:

````javascript
nazu.sendMessage(from, payload)
````

Envio em index.js:6988 — `sendMessage`:

````javascript
nazu.sendMessage(from, { text: announcementText })
````

Envio em index.js:7007 — `reply`:

````javascript
reply(`✅ Rolê *${code}* atualizado.`)
````

Envio em index.js:7010 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao alterar o rolê.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 6905:
````javascript
parts = parsePipeArgs(q)
````

Linha 6911:
````javascript
code = sanitizeRoleCode(parts.shift())
````

Linha 6917:
````javascript
roleData = groupData.roles[code]
````

Linha 6956:
````javascript
lines = [
            '🛠️ *Rolê atualizado!*',
            `🎫 Código: *${code}*`
          ]
````

Linha 6967:
````javascript
announcementText = lines.join('\n')
````

Linha 6973:
````javascript
payload = {
                caption: announcementText
              }
````



### Retorno de parsePipeArgs — [index.js:3037](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3037>)

### Retorno de sanitizeRoleCode — [index.js:3038](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3038>)

### Retorno de getMediaInfo — [index.js:3962](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3962>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 3964:
````javascript
return {
        media: message.imageMessage,
        type: 'image'
      };
````

Linha 3968:
````javascript
return {
        media: message.videoMessage,
        type: 'video'
      };
````

Linha 3972:
````javascript
return {
        media: message.viewOnceMessage.message.imageMessage,
        type: 'image'
      };
````

Linha 3976:
````javascript
return {
        media: message.viewOnceMessage.message.videoMessage,
        type: 'video'
      };
````

Linha 3980:
````javascript
return {
        media: message.viewOnceMessageV2.message.imageMessage,
        type: 'image'
      };
````

Linha 3984:
````javascript
return {
        media: message.viewOnceMessageV2.message.videoMessage,
        type: 'video'
      };
````

### Retorno de ensureRoleParticipants — [index.js:1959](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:1959>)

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

### Retorno de persistGroupData — [index.js:2153](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:2153>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
6896: se (!isGroup)
6900: se (!isGroupAdmin)
6906: se (!parts.length)
6912: se (!code)
6918: se (!roleData)
6924: se (!parts.length && !mediaInfo)
6929: se (parts[0])
6930: se (parts[1])
6931: se (parts[2])
6932: se (parts.length > 3)
6940: se (roleData.announcementKey?.id)
6960: se (roleData.title)
6961: se (roleData.when)
6962: se (roleData.where)
6963: se (roleData.description)
6971: se (mediaInfo && (mediaInfo.type === 'image' || mediaInfo.type === 'video'))
6976: se (mediaInfo.type === 'image')
6982: se (mediaInfo.media.gifPlayback)
6994: se (sentMessage?.key?.id)
````
Barreiras locais de papel/contexto:

index.js:6896
````javascript
if (!isGroup) {
            await reply('⚠️ Este comando só pode ser usado em grupos.');
            break;
          }
````

index.js:6900
````javascript
if (!isGroupAdmin) {
            await reply('🚫 Apenas administradores podem alterar rolês.');
            break;
          }
````

**Local:** [index.js:6894](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6894>) até linha 7013.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'role.alterar': {
        try {
          if (!isGroup) {
            await reply('⚠️ Este comando só pode ser usado em grupos.');
            break;
          }
          if (!isGroupAdmin) {
            await reply('🚫 Apenas administradores podem alterar rolês.');
            break;
          }

          const parts = parsePipeArgs(q);
          if (!parts.length) {
            await reply(`📋 Formato esperado:\n${groupPrefix}role.alterar CODIGO | Novo título | Novo horário | Novo local | Nova descrição`);
            break;
          }

          const code = sanitizeRoleCode(parts.shift());
          if (!code) {
            await reply('❌ Informe um código válido para o rolê.');
            break;
          }

          const roleData = groupData.roles[code];
          if (!roleData) {
            await reply('❌ Não encontrei nenhum rolê com esse código.');
            break;
          }

          const mediaInfo = getMediaInfo(info.message);
          if (!parts.length && !mediaInfo) {
            await reply('ℹ️ Informe pelo menos um campo para atualização ou envie uma nova mídia.');
            break;
          }

          if (parts[0]) roleData.title = parts[0];
          if (parts[1]) roleData.when = parts[1];
          if (parts[2]) roleData.where = parts[2];
          if (parts.length > 3) {
            roleData.description = parts.slice(3).join(' | ');
          }

          roleData.updatedAt = new Date().toISOString();
          roleData.updatedBy = sender;
          ensureRoleParticipants(roleData);

          if (roleData.announcementKey?.id) {
            delete groupData.roleMessages[roleData.announcementKey.id];
            try {
              await nazu.sendMessage(from, {
                delete: {
                  remoteJid: from,
                  fromMe: roleData.announcementKey.fromMe !== undefined ? roleData.announcementKey.fromMe : true,
                  id: roleData.announcementKey.id,
                  participant: roleData.announcementKey.participant || undefined
                }
              });
            } catch (deleteErr) {
              console.warn('Não consegui remover a divulgação antiga do rolê:', deleteErr.message || deleteErr);
            }
          }

          const lines = [
            '🛠️ *Rolê atualizado!*',
            `🎫 Código: *${code}*`
          ];
          if (roleData.title) lines.push(`📛 Título: ${roleData.title}`);
          if (roleData.when) lines.push(`🗓️ Quando: ${roleData.when}`);
          if (roleData.where) lines.push(`📍 Onde: ${roleData.where}`);
          if (roleData.description) lines.push(`📝 Descrição: ${roleData.description}`);
          lines.push('');
          lines.push(`🙋 Reaja com ${ROLE_GOING_BASE} ou use ${groupPrefix}role.vou ${code}`);
          lines.push(`🤷 Reaja com ${ROLE_NOT_GOING_BASE} ou use ${groupPrefix}role.nvou ${code}`);
          const announcementText = lines.join('\n');

          let sentMessage = null;
          try {
            if (mediaInfo && (mediaInfo.type === 'image' || mediaInfo.type === 'video')) {
              const buffer = await getFileBuffer(mediaInfo.media, mediaInfo.type);
              const payload = {
                caption: announcementText
              };
              if (mediaInfo.type === 'image') {
                payload.image = buffer;
                payload.mimetype = mediaInfo.media.mimetype || 'image/jpeg';
              } else {
                payload.video = buffer;
                payload.mimetype = mediaInfo.media.mimetype || 'video/mp4';
                if (mediaInfo.media.gifPlayback) {
                  payload.gifPlayback = true;
                }
              }
              sentMessage = await nazu.sendMessage(from, payload);
            } else {
              sentMessage = await nazu.sendMessage(from, { text: announcementText });
            }
          } catch (updateErr) {
            console.error('Erro ao reenviar divulgação do rolê:', updateErr);
          }

          if (sentMessage?.key?.id) {
            roleData.announcementKey = {
              id: sentMessage.key.id,
              fromMe: sentMessage.key.fromMe ?? true,
              participant: sentMessage.key.participant || null
            };
            groupData.roleMessages[sentMessage.key.id] = code;
          } else {
            roleData.announcementKey = null;
          }

          groupData.roles[code] = roleData;
          persistGroupData();
          await reply(`✅ Rolê *${code}* atualizado.`);
        } catch (e) {
          console.error('Erro em role.alterar:', e);
          await reply('❌ Ocorreu um erro ao alterar o rolê.');
        }
        break;
      }
````

### Funções vinculadas

- [parsePipeArgs — index.js:3037](../funcoes/F00057.md)
- [sanitizeRoleCode — index.js:3038](../funcoes/F00058.md)
- [getMediaInfo — index.js:3962](../funcoes/F00090.md)
- [ensureRoleParticipants — index.js:1959](../funcoes/F00043.md)
- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [persistGroupData — index.js:2153](../funcoes/F00046.md)
- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)
- [writeJsonFileAsync — index.js:623](../funcoes/F00012.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`parts.shift`, `parts.slice(3).join`, `parts.slice`, `new Date().toISOString`, `console.warn`, `lines.push`, `lines.join`, `console.error`


# C0078 — !role.excluir

---
**Comando(s):** `!role.excluir`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) {
            await reply('🚫 Apenas administradores podem excluir rolês.');
            break;
          }
````


**Resposta:**

Envio em index.js:7018 — `reply`:

````javascript
reply('⚠️ Este comando só pode ser usado em grupos.')
````

Envio em index.js:7022 — `reply`:

````javascript
reply('🚫 Apenas administradores podem excluir rolês.')
````

Envio em index.js:7028 — `reply`:

````javascript
reply(`📋 Informe o código do rolê. Exemplo: ${groupPrefix}role.excluir CODIGO`)
````

Envio em index.js:7034 — `reply`:

````javascript
reply('❌ Não encontrei nenhum rolê com esse código.')
````

Envio em index.js:7041 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                delete: {
                  remoteJid: from,
                  fromMe: roleData.announcementKey.fromMe !== undefined ? roleData.announcementKey.fromMe : true,
                  id: roleData.announcementKey.id,
                  participant: roleData.announcementKey.participant || undefined
                }
              })
````

Envio em index.js:7056 — `reply`:

````javascript
reply(`🗑️ Rolê *${code}* removido.`)
````

Envio em index.js:7059 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao excluir o rolê.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 7026:
````javascript
code = sanitizeRoleCode(q || args[0] || '')
````

Linha 7032:
````javascript
roleData = groupData.roles[code]
````



### Retorno de sanitizeRoleCode — [index.js:3038](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3038>)

### Retorno de persistGroupData — [index.js:2153](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:2153>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
7017: se (!isGroup)
7021: se (!isGroupAdmin)
7027: se (!code)
7033: se (!roleData)
7038: se (roleData.announcementKey?.id)
````
Barreiras locais de papel/contexto:

index.js:7017
````javascript
if (!isGroup) {
            await reply('⚠️ Este comando só pode ser usado em grupos.');
            break;
          }
````

index.js:7021
````javascript
if (!isGroupAdmin) {
            await reply('🚫 Apenas administradores podem excluir rolês.');
            break;
          }
````

**Local:** [index.js:7015](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:7015>) até linha 7062.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'role.excluir': {
        try {
          if (!isGroup) {
            await reply('⚠️ Este comando só pode ser usado em grupos.');
            break;
          }
          if (!isGroupAdmin) {
            await reply('🚫 Apenas administradores podem excluir rolês.');
            break;
          }

          const code = sanitizeRoleCode(q || args[0] || '');
          if (!code) {
            await reply(`📋 Informe o código do rolê. Exemplo: ${groupPrefix}role.excluir CODIGO`);
            break;
          }

          const roleData = groupData.roles[code];
          if (!roleData) {
            await reply('❌ Não encontrei nenhum rolê com esse código.');
            break;
          }

          if (roleData.announcementKey?.id) {
            delete groupData.roleMessages[roleData.announcementKey.id];
            try {
              await nazu.sendMessage(from, {
                delete: {
                  remoteJid: from,
                  fromMe: roleData.announcementKey.fromMe !== undefined ? roleData.announcementKey.fromMe : true,
                  id: roleData.announcementKey.id,
                  participant: roleData.announcementKey.participant || undefined
                }
              });
            } catch (deleteErr) {
              console.warn('Não consegui remover a divulgação do rolê:', deleteErr.message || deleteErr);
            }
          }

          delete groupData.roles[code];
          persistGroupData();
          await reply(`🗑️ Rolê *${code}* removido.`);
        } catch (e) {
          console.error('Erro em role.excluir:', e);
          await reply('❌ Ocorreu um erro ao excluir o rolê.');
        }
        break;
      }
````

### Funções vinculadas

- [sanitizeRoleCode — index.js:3038](../funcoes/F00058.md)
- [persistGroupData — index.js:2153](../funcoes/F00046.md)
- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)
- [writeJsonFileAsync — index.js:623](../funcoes/F00012.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.warn`, `console.error`


# C0079 — !role.vou

---
**Comando(s):** `!role.vou`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:7067 — `reply`:

````javascript
reply('⚠️ Este comando só pode ser usado em grupos.')
````

Envio em index.js:7073 — `reply`:

````javascript
reply(`📋 Informe o código do rolê. Exemplo: ${groupPrefix}role.vou CODIGO`)
````

Envio em index.js:7079 — `reply`:

````javascript
reply('❌ Não encontrei nenhum rolê com esse código.')
````

Envio em index.js:7085 — `reply`:

````javascript
reply(`🙋 Você já confirmou presença no rolê *${roleData.title || code}*.`)
````

Envio em index.js:7096 — `reply`:

````javascript
reply(`✅ Presença confirmada no rolê *${roleData.title || code}*.`)
````

Envio em index.js:7101 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao confirmar sua presença.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 7071:
````javascript
code = sanitizeRoleCode(args[0] || '')
````

Linha 7077:
````javascript
roleData = groupData.roles[code]
````


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### refreshRoleAnnouncement — [index.js:2011](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:2011>)

Envio em index.js:2015 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            delete: {
              remoteJid: from,
              fromMe: roleData.announcementKey.fromMe !== undefined ? roleData.announcementKey.fromMe : true,
              id: roleData.announcementKey.id,
              participant: roleData.announcementKey.participant || undefined
            }
          })
````

Envio em index.js:2033 — `sendMessage`:

````javascript
nazu.sendMessage(from, { text: announcementText, mentions })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 2026:
````javascript
announcementText = buildRoleAnnouncementText(code, roleData, prefix)
````

Linha 2027:
````javascript
goingList = roleData.participants?.going || []
````

Linha 2028:
````javascript
notGoingList = roleData.participants?.notGoing || []
````

Linha 2029:
````javascript
mentions = [
          ...goingList.slice(0, MAX_MENTIONS_IN_ANNOUNCE),
          ...notGoingList.slice(0, MAX_MENTIONS_IN_ANNOUNCE)
        ]
````


### Retorno de sanitizeRoleCode — [index.js:3038](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3038>)

### Retorno de ensureRoleParticipants — [index.js:1959](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:1959>)

### Retorno de persistGroupData — [index.js:2153](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:2153>)

### Retorno de refreshRoleAnnouncement — [index.js:2011](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:2011>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função refreshRoleAnnouncement:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
7066: se (!isGroup)
7072: se (!code)
7078: se (!roleData)
7084: se (participants.going.includes(sender))
````
Barreiras locais de papel/contexto:

index.js:7066
````javascript
if (!isGroup) {
            await reply('⚠️ Este comando só pode ser usado em grupos.');
            break;
          }
````

**Local:** [index.js:7064](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:7064>) até linha 7104.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'role.vou': {
        try {
          if (!isGroup) {
            await reply('⚠️ Este comando só pode ser usado em grupos.');
            break;
          }

          const code = sanitizeRoleCode(args[0] || '');
          if (!code) {
            await reply(`📋 Informe o código do rolê. Exemplo: ${groupPrefix}role.vou CODIGO`);
            break;
          }

          const roleData = groupData.roles[code];
          if (!roleData) {
            await reply('❌ Não encontrei nenhum rolê com esse código.');
            break;
          }

          const participants = ensureRoleParticipants(roleData);
          if (participants.going.includes(sender)) {
            await reply(`🙋 Você já confirmou presença no rolê *${roleData.title || code}*.`);
            break;
          }

          participants.going.push(sender);
          participants.notGoing = participants.notGoing.filter(id => id !== sender);
          participants.updatedAt = new Date().toISOString();

          groupData.roles[code] = roleData;
          persistGroupData();

          await reply(`✅ Presença confirmada no rolê *${roleData.title || code}*.`);
          // Atualiza anúncio principal
          await refreshRoleAnnouncement(code, roleData);
        } catch (e) {
          console.error('Erro em role.vou:', e);
          await reply('❌ Ocorreu um erro ao confirmar sua presença.');
        }
        break;
      }
````

### Funções vinculadas

- [sanitizeRoleCode — index.js:3038](../funcoes/F00058.md)
- [ensureRoleParticipants — index.js:1959](../funcoes/F00043.md)
- [persistGroupData — index.js:2153](../funcoes/F00046.md)
- [refreshRoleAnnouncement — index.js:2011](../funcoes/F00045.md)
- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)
- [writeJsonFileAsync — index.js:623](../funcoes/F00012.md)
- [buildRoleAnnouncementText — index.js:1974](../funcoes/F00044.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`participants.going.includes`, `participants.going.push`, `participants.notGoing.filter`, `new Date().toISOString`, `console.error`


# C0080 — !role.nvou

---
**Comando(s):** `!role.nvou`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:7109 — `reply`:

````javascript
reply('⚠️ Este comando só pode ser usado em grupos.')
````

Envio em index.js:7115 — `reply`:

````javascript
reply(`📋 Informe o código do rolê. Exemplo: ${groupPrefix}role.nvou CODIGO`)
````

Envio em index.js:7121 — `reply`:

````javascript
reply('❌ Não encontrei nenhum rolê com esse código.')
````

Envio em index.js:7137 — `reply`:

````javascript
reply(wasGoing ? `🤷 Presença removida do rolê *${roleData.title || code}*.` : `🤷 Você já estava marcado como ausente para o rolê *${roleData.title || code}*.`)
````

Envio em index.js:7142 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao atualizar sua presença.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 7113:
````javascript
code = sanitizeRoleCode(args[0] || '')
````

Linha 7119:
````javascript
roleData = groupData.roles[code]
````

Linha 7125:
````javascript
participants = ensureRoleParticipants(roleData)
````

Linha 7126:
````javascript
wasGoing = participants.going.includes(sender)
````


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### refreshRoleAnnouncement — [index.js:2011](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:2011>)

Envio em index.js:2015 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            delete: {
              remoteJid: from,
              fromMe: roleData.announcementKey.fromMe !== undefined ? roleData.announcementKey.fromMe : true,
              id: roleData.announcementKey.id,
              participant: roleData.announcementKey.participant || undefined
            }
          })
````

Envio em index.js:2033 — `sendMessage`:

````javascript
nazu.sendMessage(from, { text: announcementText, mentions })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 2026:
````javascript
announcementText = buildRoleAnnouncementText(code, roleData, prefix)
````

Linha 2027:
````javascript
goingList = roleData.participants?.going || []
````

Linha 2028:
````javascript
notGoingList = roleData.participants?.notGoing || []
````

Linha 2029:
````javascript
mentions = [
          ...goingList.slice(0, MAX_MENTIONS_IN_ANNOUNCE),
          ...notGoingList.slice(0, MAX_MENTIONS_IN_ANNOUNCE)
        ]
````


### Retorno de sanitizeRoleCode — [index.js:3038](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3038>)

### Retorno de ensureRoleParticipants — [index.js:1959](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:1959>)

### Retorno de persistGroupData — [index.js:2153](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:2153>)

### Retorno de refreshRoleAnnouncement — [index.js:2011](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:2011>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função refreshRoleAnnouncement:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
7108: se (!isGroup)
7114: se (!code)
7120: se (!roleData)
7129: se (!participants.notGoing.includes(sender))
````
Barreiras locais de papel/contexto:

index.js:7108
````javascript
if (!isGroup) {
            await reply('⚠️ Este comando só pode ser usado em grupos.');
            break;
          }
````

**Local:** [index.js:7106](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:7106>) até linha 7145.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'role.nvou': {
        try {
          if (!isGroup) {
            await reply('⚠️ Este comando só pode ser usado em grupos.');
            break;
          }

          const code = sanitizeRoleCode(args[0] || '');
          if (!code) {
            await reply(`📋 Informe o código do rolê. Exemplo: ${groupPrefix}role.nvou CODIGO`);
            break;
          }

          const roleData = groupData.roles[code];
          if (!roleData) {
            await reply('❌ Não encontrei nenhum rolê com esse código.');
            break;
          }

          const participants = ensureRoleParticipants(roleData);
          const wasGoing = participants.going.includes(sender);

          participants.going = participants.going.filter(id => id !== sender);
          if (!participants.notGoing.includes(sender)) {
            participants.notGoing.push(sender);
          }
          participants.updatedAt = new Date().toISOString();

          groupData.roles[code] = roleData;
          persistGroupData();

          await reply(wasGoing ? `🤷 Presença removida do rolê *${roleData.title || code}*.` : `🤷 Você já estava marcado como ausente para o rolê *${roleData.title || code}*.`);
          // Atualiza anúncio principal
          await refreshRoleAnnouncement(code, roleData);
        } catch (e) {
          console.error('Erro em role.nvou:', e);
          await reply('❌ Ocorreu um erro ao atualizar sua presença.');
        }
        break;
      }
````

### Funções vinculadas

- [sanitizeRoleCode — index.js:3038](../funcoes/F00058.md)
- [ensureRoleParticipants — index.js:1959](../funcoes/F00043.md)
- [persistGroupData — index.js:2153](../funcoes/F00046.md)
- [refreshRoleAnnouncement — index.js:2011](../funcoes/F00045.md)
- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)
- [writeJsonFileAsync — index.js:623](../funcoes/F00012.md)
- [buildRoleAnnouncementText — index.js:1974](../funcoes/F00044.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`participants.going.includes`, `participants.going.filter`, `participants.notGoing.includes`, `participants.notGoing.push`, `new Date().toISOString`, `console.error`


# C0081 — !role

---
**Comando(s):** `!role` / `!role.confirmados` / `!role.participantes` / `!role.info`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:7153 — `reply`:

````javascript
reply('⚠️ Este comando só pode ser usado em grupos.')
````

Envio em index.js:7158 — `reply`:

````javascript
reply(`📋 Informe o código do rolê. Exemplo: ${groupPrefix}role CODIGO`)
````

Envio em index.js:7163 — `reply`:

````javascript
reply('❌ Não encontrei nenhum rolê com esse código.')
````

Envio em index.js:7202 — `sendMessage`:

````javascript
nazu.sendMessage(from, payload, { quoted: info })
````

Envio em index.js:7206 — `sendMessage`:

````javascript
nazu.sendMessage(from, { text: lines.join('\n'), mentions: [...going, ...notGoing] }, { quoted: info })
````

Envio em index.js:7210 — `sendMessage`:

````javascript
nazu.sendMessage(from, { text: lines.join('\n'), mentions: [...going, ...notGoing] }, { quoted: info })
````

Envio em index.js:7214 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao buscar informações do rolê.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 7156:
````javascript
code = sanitizeRoleCode(args[0] || '')
````

Linha 7161:
````javascript
roleData = groupData.roles[code]
````

Linha 7166:
````javascript
parts = ensureRoleParticipants(roleData)
````

Linha 7167:
````javascript
going = parts.going || []
````

Linha 7168:
````javascript
notGoing = parts.notGoing || []
````

Linha 7169:
````javascript
lines = []
````

Linha 7186:
````javascript
payload = {
                caption: lines.join('\n'),
                mentions: [...going, ...notGoing]
              }
````



### Retorno de sanitizeRoleCode — [index.js:3038](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3038>)

### Retorno de ensureRoleParticipants — [index.js:1959](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:1959>)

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
7152: se (!isGroup)
7157: se (!code)
7162: se (!roleData)
7172: se (roleData.when)
7173: se (roleData.where)
7174: se (roleData.description)
7183: se (roleData.media)
7191: se (roleData.media.type === 'image')
7194: se (roleData.media.type === 'video')
7197: se (roleData.media.gifPlayback)
````
Barreiras locais de papel/contexto:

index.js:7152
````javascript
if (!isGroup) {
            await reply('⚠️ Este comando só pode ser usado em grupos.');
            break;
          }
````

**Local:** [index.js:7147](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:7147>) até linha 7217.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'role':
      case 'role.confirmados':
      case 'role.participantes':
      case 'role.info': {
        try {
          if (!isGroup) {
            await reply('⚠️ Este comando só pode ser usado em grupos.');
            break;
          }
          const code = sanitizeRoleCode(args[0] || '');
          if (!code) {
            await reply(`📋 Informe o código do rolê. Exemplo: ${groupPrefix}role CODIGO`);
            break;
          }
          const roleData = groupData.roles[code];
          if (!roleData) {
            await reply('❌ Não encontrei nenhum rolê com esse código.');
            break;
          }
          const parts = ensureRoleParticipants(roleData);
          const going = parts.going || [];
          const notGoing = parts.notGoing || [];
          const lines = [];
          lines.push(`🪩 *${roleData.title || code}*`);
          lines.push(`🎫 Código: ${code}`);
          if (roleData.when) lines.push(`🗓️ Quando: ${roleData.when}`);
          if (roleData.where) lines.push(`📍 Onde: ${roleData.where}`);
          if (roleData.description) lines.push(`📝 Descrição: ${roleData.description}`);
          lines.push('');
          lines.push(`🙋 Confirmados (${going.length}):`);
          lines.push(going.length ? going.map(id => `• @${getUserName(id)}`).join('\n') : '• —');
          lines.push('');
          lines.push(`🤷 Desistiram (${notGoing.length}):`);
          lines.push(notGoing.length ? notGoing.map(id => `• @${getUserName(id)}`).join('\n') : '• —');
          
          // Envia com a mídia salva se disponível
          if (roleData.media) {
            try {
              const buffer = Buffer.from(roleData.media.buffer, 'base64');
              const payload = {
                caption: lines.join('\n'),
                mentions: [...going, ...notGoing]
              };
              
              if (roleData.media.type === 'image') {
                payload.image = buffer;
                payload.mimetype = roleData.media.mimetype;
              } else if (roleData.media.type === 'video') {
                payload.video = buffer;
                payload.mimetype = roleData.media.mimetype;
                if (roleData.media.gifPlayback) {
                  payload.gifPlayback = true;
                }
              }
              
              await nazu.sendMessage(from, payload, { quoted: info });
            } catch (mediaError) {
              console.log('Erro ao enviar mídia do rolê:', mediaError.message);
              // Se falhar, envia apenas texto
              await nazu.sendMessage(from, { text: lines.join('\n'), mentions: [...going, ...notGoing] }, { quoted: info });
            }
          } else {
            // Se não tiver mídia, envia apenas texto
            await nazu.sendMessage(from, { text: lines.join('\n'), mentions: [...going, ...notGoing] }, { quoted: info });
          }
        } catch (e) {
          console.error('Erro em role.info:', e);
          await reply('❌ Ocorreu um erro ao buscar informações do rolê.');
        }
        break;
      }
````

### Funções vinculadas

- [sanitizeRoleCode — index.js:3038](../funcoes/F00058.md)
- [ensureRoleParticipants — index.js:1959](../funcoes/F00043.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`lines.push`, `going.map(id => `• @${getUserName(id)}`).join`, `going.map`, `notGoing.map(id => `• @${getUserName(id)}`).join`, `notGoing.map`, `Buffer.from`, `lines.join`, `console.log`, `console.error`


# C0082 — !menurpg

---
**Comando(s):** `!menurpg` / `!rpg`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:7229 — `reply`:

````javascript
reply('❌ Arquivo de mídia do menu RPG não encontrado em /midias/')
````

Envio em index.js:7235 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
      [useVideo ? 'video' : 'image']: mediaBuffer,
      caption: menuText,
      gifPlayback: useVideo,
      mimetype: useVideo ? 'video/mp4' : undefined
    }, { quoted: info })
````

Envio em index.js:7244 — `reply`:

````javascript
reply('❌ Erro ao carregar o menu RPG.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 7222:
````javascript
menuImagePath = __dirname + '/../midias/menurpg.jpg'
````

Linha 7223:
````javascript
menuVideoPath = __dirname + '/../midias/menurpg.mp4'
````

Linha 7225:
````javascript
useVideo = fs.existsSync(menuVideoPath)
````

Linha 7226:
````javascript
mediaPath = useVideo ? menuVideoPath : menuImagePath
````

Linha 7232:
````javascript
mediaBuffer = fs.readFileSync(mediaPath)
````

Linha 7233:
````javascript
menuText = await menuRPG(prefix, nomebot, pushname)
````



### Retorno de menurpg — [start/dados/src/menus/menurpg.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menurpg.js:1>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 29:
````javascript
return `${h} 

${menuTopBorder}${separatorIcon} *📚 INÍCIO*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}tutorial
${bottomBorder}


${menuTopBorder}${separatorIcon} *${profileMenuTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}perfilrpg
${middleBorder}${menuItemIcon}${prefix}carteira
${middleBorder}${menuItemIcon}${prefix}toprpg
${middleBorder}${menuItemIcon}${prefix}rankglobal
${middleBorder}${menuItemIcon}${prefix}ranklvl
${middleBorder}${menuItemIcon}${prefix}inv
${middleBorder}${menuItemIcon}${prefix}equipamentos
${middleBorder}${menuItemIcon}${prefix}conquistas
${bottomBorder}

${menuTopBorder}${separatorIcon} *${evolutionMenuTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}evoluir
${middleBorder}${menuItemIcon}${prefix}prestige
${middleBorder}${menuItemIcon}${prefix}streak
${middleBorder}${menuItemIcon}${prefix}reivindicar
${middleBorder}${menuItemIcon}${prefix}speedup
${bottomBorder}

${menuTopBorder}${separatorIcon} *${economyMenuTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}dep <valor|all>
${middleBorder}${menuItemIcon}${prefix}sacar <valor|all>
${middleBorder}${menuItemIcon}${prefix}pix @user <valor>
${middleBorder}${menuItemIcon}${prefix}loja
${middleBorder}${menuItemIcon}${prefix}comprar <item>
${middleBorder}${menuItemIcon}${prefix}vender <item> <qtd>
${middleBorder}${menuItemIcon}${prefix}vagas
${middleBorder}${menuItemIcon}${prefix}emprego <vaga>
${middleBorder}${menuItemIcon}${prefix}demitir
${middleBorder}${menuItemIcon}${prefix}habilidades
${middleBorder}${menuItemIcon}${prefix}desafiosemanal
${middleBorder}${menuItemIcon}${prefix}desafiomensal
${bottomBorder}

${menuTopBorder}${separatorIcon} *${investmentMenuTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}investir
${middleBorder}${menuItemIcon}${prefix}investir <ação> <qtd>
${middleBorder}${menuItemIcon}${prefix}sell <ação> <qtd>
${bottomBorder}

${menuTopBorder}${separatorIcon} *${gamblingMenuTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}dados <valor>
${middleBorder}${menuItemIcon}${prefix}coinflip <cara|coroa> <valor>
${middleBorder}${menuItemIcon}${prefix}crash <valor>
${middleBorder}${menuItemIcon}${prefix}slots <valor>
${middleBorder}${menuItemIcon}${prefix}apostar <valor>
${middleBorder}${menuItemIcon}${prefix}roleta <valor> <cor>
${middleBorder}${menuItemIcon}${prefix}blackjack <valor>
${middleBorder}${menuItemIcon}${prefix}loteria
${middleBorder}${menuItemIcon}${prefix}loteria comprar <qtd>
${middleBorder}${menuItemIcon}${prefix}corrida <valor> <cavalo>
${middleBorder}${menuItemIcon}${prefix}leilao
${middleBorder}${menuItemIcon}${prefix}topriqueza
${bottomBorder}

${menuTopBorder}${separatorIcon} *${activitiesMenuTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}diario
${middleBorder}${menuItemIcon}${prefix}work
${middleBorder}${menuItemIcon}${prefix}mine
${middleBorder}${menuItemIcon}${prefix}fish
${middleBorder}${menuItemIcon}${prefix}coletar
${middleBorder}${menuItemIcon}${prefix}colher
${middleBorder}${menuItemIcon}${prefix}caçar
${middleBorder}${menuItemIcon}${prefix}plantar <planta>
${middleBorder}${menuItemIcon}${prefix}cultivar <planta>
${middleBorder}${menuItemIcon}${prefix}plantacao
${middleBorder}${menuItemIcon}${prefix}cook <receita>
${middleBorder}${menuItemIcon}${prefix}receitas
${middleBorder}${menuItemIcon}${prefix}ingredientes
${middleBorder}${menuItemIcon}${prefix}eat <comida>
${middleBorder}${menuItemIcon}${prefix}vendercomida <item>
${middleBorder}${menuItemIcon}${prefix}sementes
${bottomBorder}

${menuTopBorder}${separatorIcon} *${adventureMenuTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}explore
${middleBorder}${menuItemIcon}${prefix}masmorra
${middleBorder}${menuItemIcon}${prefix}bossrpg
${middleBorder}${menuItemIcon}${prefix}eventos
${bottomBorder}

${menuTopBorder}${separatorIcon} *🏰 DUNGEONS & RAIDS*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}dungeon - Listar dungeons
${middleBorder}${menuItemIcon}${prefix}dungeon criar <tipo>
${middleBorder}${menuItemIcon}${prefix}dungeon entrar <id>
${middleBorder}${menuItemIcon}${prefix}dungeon iniciar
${middleBorder}${menuItemIcon}${prefix}dungeon sair
${bottomBorder}

${menuTopBorder}${separatorIcon} *⚔️ CLASSES & PROFISSÕES*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}class - Ver classes
${middleBorder}${menuItemIcon}${prefix}class <nome> - Escolher
${bottomBorder}

${menuTopBorder}${separatorIcon} *🏠 HOUSING*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}casa - Ver sua casa
${middleBorder}${menuItemIcon}${prefix}casa comprar <tipo>
${middleBorder}${menuItemIcon}${prefix}casa coletar
${middleBorder}${menuItemIcon}${prefix}casa decorar <item>
${bottomBorder}

${menuTopBorder}${separatorIcon} *🛒 MERCADO DE JOGADORES*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}auction - Ver itens
${middleBorder}${menuItemIcon}${prefix}auction vender <item> <preço>
${middleBorder}${menuItemIcon}${prefix}auction comprar <nº>
${middleBorder}${menuItemIcon}${prefix}auction meus
${middleBorder}${menuItemIcon}${prefix}auction cancelar <nº>
${middleBorder}
${middleBorder}${menuTitleIcon} *MERCADO GERAL* ${menuTitleIcon}
${middleBorder}${menuItemIcon}${prefix}mercado
${middleBorder}${menuItemIcon}${prefix}listar <item> <preço>
${middleBorder}${menuItemIcon}${prefix}cmerc <nº>
${middleBorder}${menuItemIcon}${prefix}meusan
${middleBorder}${menuItemIcon}${prefix}cancelar <nº>
${bottomBorder}

${menuTopBorder}${separatorIcon} *${combatMenuTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}duelrpg @user
${middleBorder}${menuItemIcon}${prefix}arena
${middleBorder}${menuItemIcon}${prefix}torneio
${middleBorder}${menuItemIcon}${prefix}assaltar @user
${middleBorder}${menuItemIcon}${prefix}crime
${middleBorder}${menuItemIcon}${prefix}guerra
${middleBorder}${menuItemIcon}${prefix}desafio
${bottomBorder}

${menuTopBorder}${separatorIcon} *${craftingMenuTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}forge <item>
${middleBorder}${menuItemIcon}${prefix}enchant
${middleBorder}${menuItemIcon}${prefix}dismantle <item>
${middleBorder}${menuItemIcon}${prefix}reparar <item>
${middleBorder}${menuItemIcon}${prefix}materiais
${middleBorder}${menuItemIcon}${prefix}precos
${bottomBorder}

${menuTopBorder}${separatorIcon} *${socialMenuTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}casar @user
${middleBorder}${menuItemIcon}${prefix}divorciar
${middleBorder}${menuItemIcon}${prefix}namorar @user
${middleBorder}${menuItemIcon}${prefix}terminar
${middleBorder}${menuItemIcon}${prefix}relacionamento
${middleBorder}${menuItemIcon}${prefix}casais
${middleBorder}${menuItemIcon}${prefix}abracarrpg @user
${middleBorder}${menuItemIcon}${prefix}beijarrpg @user
${middleBorder}${menuItemIcon}${prefix}baterrpg @user
${middleBorder}${menuItemIcon}${prefix}proteger @user
${bottomBorder}

${menuTopBorder}${separatorIcon} *${familyMenuTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}familia
${middleBorder}${menuItemIcon}${prefix}adotaruser @user
${middleBorder}${menuItemIcon}${prefix}deserdar @user
${middleBorder}${menuItemIcon}${prefix}arvore
${bottomBorder}

${menuTopBorder}${separatorIcon} *${guildMenuTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}criarcla <nome>
${middleBorder}${menuItemIcon}${prefix}cla
${middleBorder}${menuItemIcon}${prefix}convidar @user
${middleBorder}${menuItemIcon}${prefix}sair
${middleBorder}${menuItemIcon}${prefix}aceitarconvite <clanId|nome>
${middleBorder}${menuItemIcon}${prefix}recusarconvite <clanId|nome>
${middleBorder}${menuItemIcon}${prefix}expulsar @user
${middleBorder}${menuItemIcon}${prefix}rmconvite @user
${bottomBorder}

${menuTopBorder}${separatorIcon} *${questMenuTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}missoes
${middleBorder}${menuItemIcon}${prefix}conquistas
${bottomBorder}

${menuTopBorder}${separatorIcon} *${petsMenuTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}pets
${middleBorder}${menuItemIcon}${prefix}adotar <pet>
${middleBorder}${menuItemIcon}${prefix}feed <nº>
${middleBorder}${menuItemIcon}${prefix}train <nº>
${middleBorder}${menuItemIcon}${prefix}evolve <nº>
${middleBorder}${menuItemIcon}${prefix}petbattle <nº>
${middleBorder}${menuItemIcon}${prefix}renamepet <nº> <nome>
${middleBorder}${menuItemIcon}${prefix}petbet <valor> <nº> @user
${middleBorder}${menuItemIcon}${prefix}equippet <nº> <nome do item>
${middleBorder}${menuItemIcon}${prefix}unequippet <nº> <slot?>
${bottomBorder}

${menuTopBorder}${separatorIcon} *${reputationMenuTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}rep
${middleBorder}${menuItemIcon}${prefix}vote @user
${bottomBorder}

${menuTopBorder}${separatorIcon} *${eventsMenuTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}eventos
${bottomBorder}

${menuTopBorder}${separatorIcon} *${premiumMenuTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}lojapremium
${middleBorder}${menuItemIcon}${prefix}comprarpremium <item>
${middleBorder}${menuItemIcon}${prefix}boost
${middleBorder}${menuItemIcon}${prefix}propriedades
${middleBorder}${menuItemIcon}${prefix}cprop <id>
${middleBorder}${menuItemIcon}${prefix}cprops
${middleBorder}${menuItemIcon}${prefix}tributos
${middleBorder}${menuItemIcon}${prefix}meustats
${middleBorder}${menuItemIcon}${prefix}doar <valor>
${middleBorder}${menuItemIcon}${prefix}presente @user <item>
${bottomBorder}

${menuTopBorder}${separatorIcon} *${adminMenuTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}rpgadd @user <valor>
${middleBorder}${menuItemIcon}${prefix}rpgremove @user <valor>
${middleBorder}${menuItemIcon}${prefix}rpgsetlevel @user <nivel>
${middleBorder}${menuItemIcon}${prefix}rpgadditem @user <item> <qtd>
${middleBorder}${menuItemIcon}${prefix}rpgremoveitem @user <item> <qtd>
${middleBorder}${menuItemIcon}${prefix}rpgresetplayer @user
${middleBorder}${menuItemIcon}${prefix}rpgresetglobal confirmar
${middleBorder}${menuItemIcon}${prefix}rpgstats
${bottomBorder}`
````

Montagem dos retornos:

Linha 28:
````javascript
h = header.replace(/#user#/g, userName)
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
7228: se (!fs.existsSync(mediaPath))
````

**Local:** [index.js:7219](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:7219>) até linha 7247.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'menurpg':
case 'rpg': {
  try {
    const menuImagePath = __dirname + '/../midias/menurpg.jpg';
    const menuVideoPath = __dirname + '/../midias/menurpg.mp4';

    const useVideo = fs.existsSync(menuVideoPath);
    const mediaPath = useVideo ? menuVideoPath : menuImagePath;

    if (!fs.existsSync(mediaPath)) {
      return reply('❌ Arquivo de mídia do menu RPG não encontrado em /midias/');
    }

    const mediaBuffer = fs.readFileSync(mediaPath);
    const menuText = await menuRPG(prefix, nomebot, pushname);

    await nazu.sendMessage(from, {
      [useVideo ? 'video' : 'image']: mediaBuffer,
      caption: menuText,
      gifPlayback: useVideo,
      mimetype: useVideo ? 'video/mp4' : undefined
    }, { quoted: info });

  } catch (e) {
    console.error('Erro no menuRPG:', e);
    reply('❌ Erro ao carregar o menu RPG.');
  }
}
break;
````

### Funções vinculadas

- [menurpg — start/dados/src/menus/menurpg.js:1](../funcoes/F01717.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.existsSync`, `fs.readFileSync`, `console.error`


# C0083 — !lembrete

---
**Comando(s):** `!lembrete` / `!lembrar`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:7254 — `reply`:

````javascript
reply(`📅 *Como usar o comando lembrete:*\n\n💡 *Exemplos:*\n• ${prefix}lembrete em 30m beber água\n• ${prefix}lembrete 15/09 18:30 reunião\n• ${prefix}lembrete amanhã 08:00 acordar`)
````

Envio em index.js:7256 — `reply`:

````javascript
reply('❌ Não consegui entender a data/hora. Exemplos:\n- em 10m tomar remédio\n- 25/12 09:00 ligar para a família\n- hoje 21:15 estudar')
````

Envio em index.js:7259 — `reply`:

````javascript
reply('⏳ Escolha um horário pelo menos 10 segundos à frente.')
````

Envio em index.js:7288 — `reply`:

````javascript
reply(`✅ Lembrete agendado para ${tzFormat(at)}.\n📝 Mensagem: ${message}`)
````

Envio em index.js:7291 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao agendar seu lembrete.')
````



### Retorno de parseReminderInput — [index.js:3225](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3225>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 3231:
````javascript
return { at: relTs, message: msg || 'Seu lembrete!' };
````

Linha 3240:
````javascript
return { at: ts, message: msg || 'Seu lembrete!' };
````

Linha 3248:
````javascript
return { at: ts, message: msg || 'Seu lembrete!' };
````

Montagem dos retornos:

Linha 3227:
````javascript
relTs = parseRelative(text)
````

Linha 3229:
````javascript
after = text.toLowerCase().replace(/\bem\s+\d{1,5}\s*(m|min|mins|minutos?|h|hora?s?|d|dias?)\b\s*/,'')
````

Linha 3230:
````javascript
msg = after.trim()
````

Linha 3233:
````javascript
m = text.toLowerCase().replace(/\s+às\s+/g, ' ').match(/(\d{1,2}[\/]\d{1,2}(?:[\/]\d{2,4})?\s+\d{1,2}:\d{2})/)
````

Linha 3234:
````javascript
m = text.toLowerCase().match(/(\d{1,2}:\d{2}\s+\d{1,2}[\/]\d{1,2}(?:[\/]\d{2,4})?)/)
````

Linha 3236:
````javascript
hm = text.toLowerCase().match(/(hoje\s*\d{1,2}:\d{2}|amanh[ãa]\s*\d{1,2}:\d{2})/)
````

Linha 3238:
````javascript
ts = parseAbsoluteDateTime(hm[1])
````

Linha 3239:
````javascript
msg = text.toLowerCase().replace(hm[1], '').replace(/\s+às\s+/g, ' ').trim()
````

Linha 3244:
````javascript
whenStr = m[1]
````

Linha 3245:
````javascript
ts = parseAbsoluteDateTime(whenStr)
````

Linha 3247:
````javascript
msg = text.toLowerCase().replace(whenStr, '').replace(/\s+às\s+/g, ' ').trim()
````

### Retorno de loadReminders — [start/dados/src/utils/database.js:814](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:814>)

### Retorno de saveReminders — [start/dados/src/utils/database.js:818](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:818>)

### Retorno de tzFormat — [index.js:3174](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3174>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
7254: se (!q)
7256: se (!parsed)
7259: se (at - Date.now() < minDelay)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
7258: minDelay = 10 * 1000
````

**Local:** [index.js:7251](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:7251>) até linha 7294.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'lembrete':
      case 'lembrar': {
        try {
          if (!q) return reply(`📅 *Como usar o comando lembrete:*\n\n💡 *Exemplos:*\n• ${prefix}lembrete em 30m beber água\n• ${prefix}lembrete 15/09 18:30 reunião\n• ${prefix}lembrete amanhã 08:00 acordar`);
          const parsed = parseReminderInput(q);
          if (!parsed) return reply('❌ Não consegui entender a data/hora. Exemplos:\n- em 10m tomar remédio\n- 25/12 09:00 ligar para a família\n- hoje 21:15 estudar');
          const { at, message } = parsed;
          const minDelay = 10 * 1000;
          if (at - Date.now() < minDelay) return reply('⏳ Escolha um horário pelo menos 10 segundos à frente.');
          const newReminder = {
            id: (() => {
              try {
                return crypto.randomBytes(6).toString('hex');
              } catch (error) {
                return Math.random().toString(16).substring(2, 14);
              }
            })(),
            userId: sender,
            chatId: from,
            createdByName: pushname || '',
            createdAt: new Date().toISOString(),
            at,
            message: message,
            status: 'pending'
          };
          // Otimização: Cache de reminders
          const list = await optimizer.memoize(
            'reminders:all',
            () => Promise.resolve(loadReminders()),
            5000 // 5 segundos
          );
          list.push(newReminder);
          saveReminders(list);
          // Invalida cache após salvar
          optimizer.clearStatic('reminders:all');
          // Invalida cache após salvar
          optimizer.clearStatic('reminders:all');
          await reply(`✅ Lembrete agendado para ${tzFormat(at)}.\n📝 Mensagem: ${message}`);
        } catch (e) {
          console.error('Erro ao agendar lembrete:', e);
          await reply('❌ Ocorreu um erro ao agendar seu lembrete.');
        }
        break;
      }
````

### Funções vinculadas

- [parseReminderInput — index.js:3225](../funcoes/F00072.md)
- [loadReminders — start/dados/src/utils/database.js:814](../funcoes/F01240.md)
- [saveReminders — start/dados/src/utils/database.js:818](../funcoes/F01241.md)
- [tzFormat — index.js:3174](../funcoes/F00069.md)
- [parseRelative — index.js:3212](../funcoes/F00071.md)
- [parseAbsoluteDateTime — index.js:3175](../funcoes/F00070.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Date.now`, `() => {
              try {
                return crypto.randomBytes(6).toString('hex');
              } catch (error) {
                return Math.random().toString(16).substring(2, 14);
              }
            }`, `crypto.randomBytes(6).toString`, `crypto.randomBytes`, `Math.random().toString(16).substring`, `Math.random().toString`, `Math.random`, `new Date().toISOString`, `optimizer.memoize`, `Promise.resolve`, `list.push`, `optimizer.clearStatic`, `console.error`


# C0084 — !meuslembretes

---
**Comando(s):** `!meuslembretes` / `!listalembretes`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:7305 — `reply`:

````javascript
reply('📭 Você não tem lembretes pendentes.')
````

Envio em index.js:7309 — `reply`:

````javascript
reply(`🗓️ Seus lembretes pendentes:\n\n${lines.join('\n')}`)
````

Envio em index.js:7312 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao listar seus lembretes.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 7299:
````javascript
allReminders = await optimizer.memoize(
            'reminders:all',
            () => Promise.resolve(loadReminders()),
            5000 // 5 segundos
          )
````

Linha 7304:
````javascript
list = allReminders.filter(r => r.userId === sender && r.status !== 'sent')
````

Linha 7306:
````javascript
lines = list
            .sort((a,b)=>a.at-b.at)
            .map((r,i)=>`${i+1}. [${r.id.slice(0,6)}] ${tzFormat(r.at)} — ${r.message}`)
````



### Retorno de loadReminders — [start/dados/src/utils/database.js:814](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:814>)

### Retorno de tzFormat — [index.js:3174](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3174>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
7305: se (!list.length)
````

**Local:** [index.js:7295](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:7295>) até linha 7315.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'meuslembretes':
      case 'listalembretes': {
        try {
          // Otimização: Cache de reminders
          const allReminders = await optimizer.memoize(
            'reminders:all',
            () => Promise.resolve(loadReminders()),
            5000 // 5 segundos
          );
          const list = allReminders.filter(r => r.userId === sender && r.status !== 'sent');
          if (!list.length) return reply('📭 Você não tem lembretes pendentes.');
          const lines = list
            .sort((a,b)=>a.at-b.at)
            .map((r,i)=>`${i+1}. [${r.id.slice(0,6)}] ${tzFormat(r.at)} — ${r.message}`);
          await reply(`🗓️ Seus lembretes pendentes:\n\n${lines.join('\n')}`);
        } catch (e) {
          console.error('Erro ao listar lembretes:', e);
          await reply('❌ Ocorreu um erro ao listar seus lembretes.');
        }
        break;
      }
````

### Funções vinculadas

- [loadReminders — start/dados/src/utils/database.js:814](../funcoes/F01240.md)
- [tzFormat — index.js:3174](../funcoes/F00069.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`optimizer.memoize`, `Promise.resolve`, `allReminders.filter`, `list
            .sort((a,b)=>a.at-b.at)
            .map`, `list
            .sort`, `r.id.slice`, `lines.join`, `console.error`


# C0085 — !apagalembrete

---
**Comando(s):** `!apagalembrete` / `!removerlembrete`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:7320 — `reply`:

````javascript
reply(`🗑️ *Uso do comando apagalembrete:*\n\n📝 *Formato:* ${prefix}apagalembrete <id|tudo>\n\n💡 *Exemplos:*\n• ${prefix}apagalembrete 123456\n• ${prefix}apagalembrete tudo`)
````

Envio em index.js:7334 — `reply`:

````javascript
reply(`🗑️ Removidos ${removed} lembrete(s) pendente(s).`)
````

Envio em index.js:7337 — `reply`:

````javascript
reply('❌ Lembrete não encontrado ou já enviado. Dica: use o ID mostrado em "meuslembretes".')
````

Envio em index.js:7342 — `reply`:

````javascript
reply(`🗑️ Lembrete removido: ${removed.message}`)
````

Envio em index.js:7345 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao remover seu lembrete.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 7319:
````javascript
idArg = (q||'').trim()
````

Linha 7322:
````javascript
list = await optimizer.memoize(
            'reminders:all',
            () => Promise.resolve(loadReminders()),
            5000 // 5 segundos
          )
````

Linha 7328:
````javascript
before = list.length
````

Linha 7329:
````javascript
list = list.filter(r => !(r.userId === sender && r.status !== 'sent'))
````

Linha 7330:
````javascript
removed = before - list.length
````

Linha 7336:
````javascript
idx = list.findIndex(r => r.id.startsWith(idArg) && r.userId === sender && r.status !== 'sent')
````

Linha 7338:
````javascript
removed = list.splice(idx,1)[0]
````



### Retorno de loadReminders — [start/dados/src/utils/database.js:814](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:814>)

### Retorno de saveReminders — [start/dados/src/utils/database.js:818](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:818>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
7320: se (!idArg)
7327: se (['tudo','todos','all'].includes(idArg.toLowerCase()))
7337: se (idx === -1)
````

**Local:** [index.js:7316](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:7316>) até linha 7348.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'apagalembrete':
      case 'removerlembrete': {
        try {
          const idArg = (q||'').trim();
          if (!idArg) return reply(`🗑️ *Uso do comando apagalembrete:*\n\n📝 *Formato:* ${prefix}apagalembrete <id|tudo>\n\n💡 *Exemplos:*\n• ${prefix}apagalembrete 123456\n• ${prefix}apagalembrete tudo`);
          // Otimização: Cache de reminders
          let list = await optimizer.memoize(
            'reminders:all',
            () => Promise.resolve(loadReminders()),
            5000 // 5 segundos
          );
          if (['tudo','todos','all'].includes(idArg.toLowerCase())) {
            const before = list.length;
            list = list.filter(r => !(r.userId === sender && r.status !== 'sent'));
            const removed = before - list.length;
            saveReminders(list);
          // Invalida cache após salvar
          optimizer.clearStatic('reminders:all');
            return reply(`🗑️ Removidos ${removed} lembrete(s) pendente(s).`);
          }
          const idx = list.findIndex(r => r.id.startsWith(idArg) && r.userId === sender && r.status !== 'sent');
          if (idx === -1) return reply('❌ Lembrete não encontrado ou já enviado. Dica: use o ID mostrado em "meuslembretes".');
          const removed = list.splice(idx,1)[0];
          saveReminders(list);
          // Invalida cache após salvar
          optimizer.clearStatic('reminders:all');
          await reply(`🗑️ Lembrete removido: ${removed.message}`);
        } catch (e) {
          console.error('Erro ao apagar lembrete:', e);
          await reply('❌ Ocorreu um erro ao remover seu lembrete.');
        }
        break;
      }
````

### Funções vinculadas

- [loadReminders — start/dados/src/utils/database.js:814](../funcoes/F01240.md)
- [saveReminders — start/dados/src/utils/database.js:818](../funcoes/F01241.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`(q||'').trim`, `optimizer.memoize`, `Promise.resolve`, `['tudo','todos','all'].includes`, `idArg.toLowerCase`, `list.filter`, `optimizer.clearStatic`, `list.findIndex`, `r.id.startsWith`, `list.splice`, `console.error`


# C0086 — !modorpg

---
**Comando(s):** `!modorpg` / `!rpgmode`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply('Apenas administradores podem usar este comando.');
````


**Resposta:**

Envio em index.js:7352 — `reply`:

````javascript
reply('Este comando só funciona em grupos.')
````

Envio em index.js:7353 — `reply`:

````javascript
reply('Apenas administradores podem usar este comando.')
````

Envio em index.js:7360 — `reply`:

````javascript
reply(`⚔️ Modo RPG ${groupData.modorpg ? 'ATIVADO' : 'DESATIVADO'} neste grupo.\n\n${groupData.modorpg ? '🎮 Agora os membros podem usar todos os comandos RPG!' : '🔒 Comandos RPG desativados.'}`)
````



### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
7352: se (!isGroup)
7353: se (!isGroupAdmin)
7357: se (isGroup)
````
Barreiras locais de papel/contexto:

index.js:7352
````javascript
if (!isGroup) return reply('Este comando só funciona em grupos.');
````

index.js:7353
````javascript
if (!isGroupAdmin) return reply('Apenas administradores podem usar este comando.');
````

**Local:** [index.js:7350](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:7350>) até linha 7362.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'modorpg':
      case 'rpgmode': {
        if (!isGroup) return reply('Este comando só funciona em grupos.');
        if (!isGroupAdmin) return reply('Apenas administradores podem usar este comando.');
        groupData.modorpg = !groupData.modorpg;
  writeJsonFile(groupFile, groupData);
  // Otimização: Invalida cache quando groupData é salvo
  if (isGroup) {
    optimizer.invalidateGroup(from);
  }
        await reply(`⚔️ Modo RPG ${groupData.modorpg ? 'ATIVADO' : 'DESATIVADO'} neste grupo.\n\n${groupData.modorpg ? '🎮 Agora os membros podem usar todos os comandos RPG!' : '🔒 Comandos RPG desativados.'}`);
        break;
      }
````

### Funções vinculadas

- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`optimizer.invalidateGroup`


# C0087 — !perfilrpg

---
**Comando(s):** `!perfilrpg` / `!carteira` / `!banco` / `!depositar` / `!dep` / `!sacar` / `!saque` / `!transferir` / `!pix` / `!loja` / `!lojarps` / `!comprar` / `!buy` / `!inventario` / `!inv` / `!apostar` / `!bet` / `!slots` / `!minerar` / `!mine` / `!trabalhar` / `!work` / `!emprego` / `!vagas` / `!demitir` / `!pescar` / `!fish` / `!explorar` / `!explore` / `!cacar` / `!caçar` / `!hunt` / `!mercado` / `!listar` / `!comprarmercado` / `!cmerc` / `!meusanuncios` / `!meusan` / `!cancelar` / `!propriedades` / `!comprarpropriedade` / `!cprop` / `!coletarpropriedades` / `!cprops` / `!habilidades` / `!desafiosemanal` / `!desafiomensal` / `!materiais` / `!precos` / `!preços` / `!vender` / `!reparar` / `!desafio` / `!forjar` / `!forge` / `!crime` / `!assaltar` / `!roubar` / `!cozinhar` / `!cook` / `!receitas` / `!plantar` / `!cultivar` / `!plant` / `!farm` / `!colher` / `!coletar` / `!harvest` / `!plantacao` / `!plantação` / `!horta` / `!comer` / `!eat` / `!vendercomida` / `!ingredientes` / `!sementes` / `!toprpg` / `!ranklevel` / `!ranklvl` / `!rankinglevel` / `!levels` / `!toplevels` / `!diario` / `!daily` / `!resetrpg`

**Permissão:** Condicional — Jogador / Admin do grupo / Somente dono.

Há barreiras condicionais. As condições literais abaixo, incluindo subações, são a autoridade; não são equivalentes a uma única permissão.

**Resposta:**

Envio em index.js:7450 — `reply`:

````javascript
reply('⚔️ Os comandos RPG funcionam apenas em grupos.')
````

Envio em index.js:7451 — `reply`:

````javascript
reply(`⚔️ *Modo RPG desativado!*\n\n🔒 Este recurso está disponível apenas quando o Modo RPG está ativado.\n🔐 *Administradores* podem ativar com: ${prefix}modorpg\n\n💡 Use ${prefix}menurpg para ver todos os comandos!`)
````

Envio em index.js:7465 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:7469 — `reply`:

````javascript
reply('📊 Nenhum usuário do grupo encontrado no sistema de levels.')
````

Envio em index.js:7488 — `reply`:

````javascript
reply(text, { mentions })
````

Envio em index.js:7497 — `reply`:

````javascript
reply(rankMessage, { mentions: mentionsG })
````

Envio em index.js:7502 — `reply`:

````javascript
reply('Apenas o Dono principal pode resetar usuários.')
````

Envio em index.js:7511 — `reply`:

````javascript
reply(`✅ Resetado os dados RPG de ${count} membros do grupo.`)
````

Envio em index.js:7513 — `reply`:

````javascript
reply('Marque um usuário para resetar ou use "all".')
````

Envio em index.js:7516 — `reply`:

````javascript
reply(`✅ Dados RPG resetados para @${getUserName(target)}.`, { mentions:[target] })
````

Envio em index.js:7665 — `reply`:

````javascript
reply(text, mentions.length > 0 ? { mentions } : undefined)
````

Envio em index.js:7670 — `reply`:

````javascript
reply(`╭━━━⊱ 👤 *PERFIL FINANCEIRO* 👤 ⊱━━━╮
│
│ � *Carteira:* ${fmt(me.wallet)}
│ 🏦 *Banco:* ${fmt(me.bank)}
│ � *Total:* ${fmt(total)}
│
│ 💼 *Emprego:* ${me.job ? econ.jobCatalog[me.job]?.name || me.job : 'Desempregado(a)'}
│
╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:7682 — `reply`:

````javascript
reply(`╭━━━⊱ 🏦 *BANCO* 🏦 ⊱━━━╮
│
│ 💰 *Saldo:* ${fmt(me.bank)}
│ 📦 *Capacidade:* ${cap === '∞' ? 'Ilimitada' : fmt(cap)}
│
╰━━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:7692 — `reply`:

````javascript
reply('❌ Informe um valor válido (ou "all").')
````

Envio em index.js:7693 — `reply`:

````javascript
reply('❌ Você não tem tudo isso na carteira.')
````

Envio em index.js:7696 — `reply`:

````javascript
reply('⚠️ Seu banco está cheio. Compre um Cofre na loja para aumentar a capacidade.')
````

Envio em index.js:7700 — `reply`:

````javascript
reply(`╭━━━⊱ 💰 *DEPÓSITO* 💰 ⊱━━━╮
│
│ ✅ Depositado: ${fmt(toDep)}
│
│ 🏦 Banco: ${fmt(me.bank)}
│ 💼 Carteira: ${fmt(me.wallet)}
│
╰━━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:7711 — `reply`:

````javascript
reply('❌ Informe um valor válido (ou "all").')
````

Envio em index.js:7712 — `reply`:

````javascript
reply('❌ Saldo insuficiente no banco.')
````

Envio em index.js:7719 — `reply`:

````javascript
reply(`╭━━━⊱ 💳 *SAQUE* 💳 ⊱━━━╮
│
│ 💰 Valor sacado: ${fmt(amount)}
│ 💸 Taxa (5%): ${fmt(taxa)}
│ ✅ Recebido: ${fmt(received)}
│
│ 🏦 Banco: ${fmt(me.bank)}
│ 💼 Carteira: ${fmt(me.wallet)}
│
╰━━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:7732 — `reply`:

````javascript
reply(`╭━━━⊱ 💸 *TRANSFERÊNCIA* 💸 ⊱━━━╮
│
│ 👥 Marque um usuário e informe
│    o valor a transferir
│
│ ⚠️ *Taxa de transferência: 15%*
│
│ 📝 *Exemplo:*
│ ${prefix}${sub} @user 100
│
╰━━━━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:7744 — `reply`:

````javascript
reply('❌ Informe um valor válido.')
````

Envio em index.js:7748 — `reply`:

````javascript
reply(`❌ Você não tem saldo suficiente.\n💰 Valor: ${fmt(amount)}\n💸 Taxa (15%): ${fmt(taxa)}\n📊 Total necessário: ${fmt(totalNeeded)}\n💼 Seu saldo: ${fmt(me.wallet)}`)
````

Envio em index.js:7750 — `reply`:

````javascript
reply('❌ Você não pode transferir para si mesmo.')
````

Envio em index.js:7754 — `reply`:

````javascript
reply(`╭━━━⊱ ✅ *TRANSFERÊNCIA* ✅ ⊱━━━╮
│
│ 💸 Transferido: ${fmt(amount)}
│ 💰 Taxa (15%): ${fmt(taxa)}
│ 📊 Total debitado: ${fmt(totalNeeded)}
│ 👤 Para: @${getUserName(mentioned)}
│
╰━━━━━━━━━━━━━━━━━━━━━━━━╯`, { mentions:[mentioned] })
````

Envio em index.js:7766 — `reply`:

````javascript
reply('❌ A loja está vazia no momento.')
````

Envio em index.js:7772 — `reply`:

````javascript
reply(text)
````

Envio em index.js:7776 — `reply`:

````javascript
reply(`╭━━━⊱ 🛒 *COMPRAR* 🛒 ⊱━━━╮
│
│ ❌ Informe o item desejado
│
│ 📝 *Exemplo:*
│ ${prefix}comprar pickaxe_bronze
│
│ 🛍️ Ver loja: ${prefix}loja
│
╰━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:7789 — `reply`:

````javascript
reply(`❌ Item não encontrado.\n\n🛍️ Veja a loja com ${prefix}loja`)
````

Envio em index.js:7790 — `reply`:

````javascript
reply('❌ Saldo insuficiente na carteira.')
````

Envio em index.js:7797 — `reply`:

````javascript
reply(`╭━━━⊱ ✅ *COMPRA* ✅ ⊱━━━╮
│
│ 🛠️ Você comprou e equipou:
│ ${it.name}
│
│ ⚙️ Durabilidade: ${it.durability}
│
╰━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:7809 — `reply`:

````javascript
reply(`╭━━━⊱ ✅ *COMPRA* ✅ ⊱━━━╮
│
│ 🎒 Você comprou:
│ ${it.name}
│
│ 💰 Preço: ${fmt(it.price)}
│
╰━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:7842 — `reply`:

````javascript
reply(text)
````

Envio em index.js:7849 — `reply`:

````javascript
reply('╭━━━⊱ ⛏️ *MATERIAIS* ⛏️ ⊱━━━╮\n│\n│ 📭 Você não possui materiais\n│\n│ ⛏️ Mine para coletar!\n│ Use: '+prefix+'minerar\n│\n╰━━━━━━━━━━━━━━━━━━━━━━╯')
````

Envio em index.js:7853 — `reply`:

````javascript
reply(text)
````

Envio em index.js:7871 — `reply`:

````javascript
reply(text)
````

Envio em index.js:7875 — `reply`:

````javascript
reply(`╭━━━⊱ 💰 *VENDER MATERIAIS* 💰 ⊱━━━╮
│
│ 📝 *Uso:*
│ ${prefix}vender <material> <qtd|all>
│
│ 💡 *Exemplo:*
│ ${prefix}vender ferro 10
│ ${prefix}vender ouro all
│
│ 💱 Ver preços: ${prefix}precos
│
╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:7888 — `reply`:

````javascript
reply(`❌ Material inválido.\n\n💱 Veja preços com ${prefix}precos`)
````

Envio em index.js:7890 — `reply`:

````javascript
reply('❌ Você não possui esse material.')
````

Envio em index.js:7893 — `reply`:

````javascript
reply('❌ Quantidade inválida.')
````

Envio em index.js:7898 — `reply`:

````javascript
reply(`╭━━━⊱ ✅ *VENDA* ✅ ⊱━━━╮
│
│ � Vendeu: ${qty}x ${matKey}
│ 💰 Ganhou: ${fmt(gain)}
│
╰━━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:7907 — `reply`:

````javascript
reply(`╭━━━⊱ 🛠️ *REPARAR* 🛠️ ⊱━━━╮
│
│ ❌ Você não tem picareta equipada
│
│ 🛍️ Compre uma: ${prefix}loja
│
╰━━━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:7915 — `reply`:

````javascript
reply(`╭━━━⊱ 🔧 *KIT DE REPAROS* 🔧 ⊱━━━╮
│
│ ❌ Você não tem Kit de Reparos
│
│ 🛒 Compre com:
│ ${prefix}comprar repairkit
│
╰━━━━━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:7930 — `reply`:

````javascript
reply(`╭━━━⊱ 🛠️ *REPARADO!* 🛠️ ⊱━━━╮
│
│ ⛏️ Picareta reparada
│ 📊 ${before} ➜ ${pk.dur}/${max}
│
│ 🔧 Kits restantes: ${kits - 1}
│
╰━━━━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:7943 — `reply`:

````javascript
reply('❌ Você já coletou a recompensa de hoje.')
````

Envio em index.js:7944 — `reply`:

````javascript
reply('❌ Complete todas as tarefas diárias para coletar.')
````

Envio em index.js:7948 — `reply`:

````javascript
reply(`╭━━━⊱ 🎉 *RECOMPENSA!* 🎉 ⊱━━━╮
│
│ ✅ Desafio diário concluído!
│ 💰 Recompensa: ${fmt(ch.reward)}
│
╰━━━━━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:7966 — `reply`:

````javascript
reply(text)
````

Envio em index.js:7971 — `reply`:

````javascript
reply(`⏳ Aguarde ${timeLeft(cdBet)} para apostar novamente.`)
````

Envio em index.js:7973 — `reply`:

````javascript
reply('Valor inválido.')
````

Envio em index.js:7974 — `reply`:

````javascript
reply('Saldo insuficiente.')
````

Envio em index.js:7981 — `reply`:

````javascript
reply(`╭───⊃⊱ 🍀 *VITÓRIA RARA!* 🍀 ⊃⊱───╮\n│\n│ 💰 Ganhou: *+${fmt(Math.floor(amount * 0.8))}*\n│ 🎰 Sorte incrível!\n│\n╰─────────────────────╯`)
````

Envio em index.js:7986 — `reply`:

````javascript
reply(`╭───⊃⊱ 💥 *PERDEU!* 💥 ⊃⊱───╮\n│\n│ 💸 Perdeu: *-${fmt(amount)}*\n│ 🎰 A casa sempre ganha...\n│\n╰─────────────────────╯`)
````

Envio em index.js:7990 — `reply`:

````javascript
reply(`⏳ Aguarde ${timeLeft(cdSlots)} para jogar slots novamente.`)
````

Envio em index.js:7992 — `reply`:

````javascript
reply('Valor inválido.')
````

Envio em index.js:7993 — `reply`:

````javascript
reply('Saldo insuficiente.')
````

Envio em index.js:8039 — `reply`:

````javascript
reply(slotText)
````

Envio em index.js:8059 — `reply`:

````javascript
reply(txt)
````

Envio em index.js:8063 — `reply`:

````javascript
reply(`╭━━━⊱ 💼 *EMPREGO* 💼 ⊱━━━╮
│
│ ❌ Informe a vaga desejada
│
│ 📋 Ver vagas: ${prefix}vagas
│
│ 💡 Exemplo:
│ ${prefix}emprego vendedor
│
╰━━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:8085 — `reply`:

````javascript
reply('❌ Vaga inexistente. Use ' + prefix + 'vagas para ver disponíveis.')
````

Envio em index.js:8094 — `reply`:

````javascript
reply(`╭━━━⊱ ✅ *CONTRATADO!* ✅ ⊱━━━╮
│
│ 💼 Emprego: ${job.name}
│ 💰 Ganhos: ${fmt(job.min)}-${fmt(job.max)}
│
│ 🏢 Use ${prefix}trabalhar
│    para receber seu salário!
│
╰━━━━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:8107 — `reply`:

````javascript
reply(`╭━━━⊱ 👋 *DEMISSÃO* 👋 ⊱━━━╮
│
│ ✅ Você pediu demissão
│
│ 💼 Veja novas vagas: ${prefix}vagas
│
╰━━━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:8117 — `reply`:

````javascript
reply(`⏳ Aguarde ${timeLeft(cd)} para pescar novamente.`)
````

Envio em index.js:8146 — `reply`:

````javascript
reply(fishText)
````

Envio em index.js:8151 — `reply`:

````javascript
reply(`⏳ Aguarde ${timeLeft(cd)} para explorar novamente.`)
````

Envio em index.js:8189 — `reply`:

````javascript
reply(exploreText)
````

Envio em index.js:8193 — `reply`:

````javascript
reply(`⏳ Aguarde ${timeLeft(cd)} para caçar novamente.`)
````

Envio em index.js:8226 — `reply`:

````javascript
reply(huntText)
````

Envio em index.js:8260 — `reply`:

````javascript
reply(text)
````

Envio em index.js:8271 — `reply`:

````javascript
reply(`Faltam materiais: ${mk} x${mq}. Veja ${prefix}materiais.`)
````

Envio em index.js:8275 — `reply`:

````javascript
reply(`Você precisa de ${fmt(goldCost)} para forjar.`)
````

Envio em index.js:8283 — `reply`:

````javascript
reply(`⚒️ Você forjou e equipou ${item.name}! Durabilidade ${item.durability}.`)
````

Envio em index.js:8288 — `reply`:

````javascript
reply(`⚒️ Você forjou ${item?.name||craftKey}!`)
````

Envio em index.js:8291 — `reply`:

````javascript
reply(`⏳ Aguarde ${timeLeft(cd)} para forjar novamente.`)
````

Envio em index.js:8292 — `reply`:

````javascript
reply(`Você precisa de ${fmt(cost)} para materiais.`)
````

Envio em index.js:8299 — `reply`:

````javascript
reply(`⚒️ Forja bem-sucedida! Lucro ${fmt(total)} ${bonus>0?`(bônus ${fmt(bonus)})`:''}.`)
````

Envio em index.js:8302 — `reply`:

````javascript
reply(`🔥 A forja falhou e os materiais foram perdidos.`)
````

Envio em index.js:8308 — `reply`:

````javascript
reply(`⏳ Aguarde ${timeLeft(cd)} para tentar de novo.`)
````

Envio em index.js:8323 — `reply`:

````javascript
reply(`╭━━━⊱ 🕵️ *CRIME* 🕵️ ⊱━━━╮
│
│ ✅ Crime bem-sucedido!
│ 💰 Lucrou: ${fmt(gain)}
│
│ ⚠️ Cuidado para não ser pego!
│
╰━━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:8337 — `reply`:

````javascript
reply(`╭━━━⊱ 🚔 *PEGO!* 🚔 ⊱━━━╮
│
│ ❌ Você foi pego pela polícia!
│ 💸 Multa: ${fmt(pay)}
│
╰━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:8374 — `reply`:

````javascript
reply(text)
````

Envio em index.js:8395 — `reply`:

````javascript
reply(`👨‍🍳 *SISTEMA DE COZINHA*\n\n📖 Veja as receitas disponíveis: ${prefix}receitas\n🍳 Cozinhar: ${prefix}cozinhar <receita>\n\n💡 Exemplo: ${prefix}cozinhar pao`)
````

Envio em index.js:8400 — `reply`:

````javascript
reply(`❌ Receita não encontrada! Use ${prefix}receitas para ver todas as receitas disponíveis.`)
````

Envio em index.js:8406 — `reply`:

````javascript
reply(`⏳ Você ainda está cozinhando! Aguarde ${timeLeft(cd)}.`)
````

Envio em index.js:8411 — `reply`:

````javascript
reply(`💰 Você precisa de ${fmt(recipe.gold)} para cozinhar ${recipe.name}. Saldo atual: ${fmt(me.wallet)}`)
````

Envio em index.js:8418 — `reply`:

````javascript
reply(`📦 Ingredientes insuficientes! Você precisa de ${ing} x${qty}, mas tem apenas x${me.ingredients[ing] || 0}.\n\n🌱 Plante ingredientes com ${prefix}plantar`)
````

Envio em index.js:8445 — `reply`:

````javascript
reply(`👨‍🍳 *COZINHA CONCLUÍDA!*\n\n${recipe.name} preparado com sucesso!\n⚡ Energia: +${recipe.energy}\n💵 Valor de venda: ${fmt(recipe.sellPrice)}\n\n🍴 Use ${prefix}comer ${recipeKey} para consumir\n💰 Use ${prefix}vendercomida ${recipeKey} para vender`)
````

Envio em index.js:8481 — `reply`:

````javascript
reply(text)
````

Envio em index.js:8517 — `reply`:

````javascript
reply(text)
````

Envio em index.js:8522 — `reply`:

````javascript
reply(`❌ Semente não encontrada! Use ${prefix}plantar para ver as sementes disponíveis.`)
````

Envio em index.js:8530 — `reply`:

````javascript
reply(`🌾 Todos os seus terrenos estão ocupados! Aguarde a colheita ou expanda sua fazenda.\n\n🌾 Use ${prefix}colher para colher plantas prontas`)
````

Envio em index.js:8535 — `reply`:

````javascript
reply(`💰 Você precisa de ${fmt(seed.cost)} para plantar ${seed.name}. Saldo: ${fmt(me.wallet)}`)
````

Envio em index.js:8555 — `reply`:

````javascript
reply(`🌱 ${seed.name} plantado com sucesso!\n\n⏱️ Estará pronto para colher em ${mins} minutos.\n🌾 Terrenos ocupados: ${me.farm.plots.length}/${me.farm.maxPlots}\n\n💡 Use ${prefix}horta para ver suas plantações`)
````

Envio em index.js:8562 — `reply`:

````javascript
reply(`🌾 Você não tem nada plantado!\n\n🌱 Use ${prefix}plantar <semente> para começar a cultivar.`)
````

Envio em index.js:8571 — `reply`:

````javascript
reply(`⏳ Nenhuma planta está pronta para colher ainda.\n\n🕐 Próxima colheita em: ${timeLeft} minuto(s)\n\n💡 Use ${prefix}horta para ver o status de todas as plantações`)
````

Envio em index.js:8605 — `reply`:

````javascript
reply(`🌾 *COLHEITA CONCLUÍDA!*\n\n✅ Plantas colhidas: ${readyPlots.length}\n📦 Ingredientes obtidos:\n${harvestedText}\n\n💵 Valor estimado: ${fmt(totalValue)}\n🌱 Terrenos livres: ${me.farm.maxPlots - me.farm.plots.length}/${me.farm.maxPlots}\n\n👨‍🍳 Use ${prefix}receitas para ver o que pode cozinhar!`)
````

Envio em index.js:8614 — `reply`:

````javascript
reply(`📦 *INGREDIENTES*\n\nVocê não possui ingredientes.\n\n🌱 Plante com ${prefix}plantar para conseguir ingredientes!`)
````

Envio em index.js:8622 — `reply`:

````javascript
reply(text)
````

Envio em index.js:8633 — `reply`:

````javascript
reply(`🍽️ Você não tem comida preparada.\n\n👨‍🍳 Cozinhe algo com ${prefix}cozinhar`)
````

Envio em index.js:8647 — `reply`:

````javascript
reply(text)
````

Envio em index.js:8651 — `reply`:

````javascript
reply(`❌ Você não tem ${foodKey} preparado.\n\n👨‍🍳 Cozinhe com ${prefix}cozinhar ${foodKey}`)
````

Envio em index.js:8656 — `reply`:

````javascript
reply('❌ Receita não encontrada.')
````

Envio em index.js:8670 — `reply`:

````javascript
reply(`😋 *DELICIOSO!*\n\nVocê comeu ${recipe.name}!\n⚡ Energia: +${recipe.energy}\n💪 Energia total: ${me.energy}\n\n💡 Quanto mais energia, mais bônus você recebe!`)
````

Envio em index.js:8679 — `reply`:

````javascript
reply(`💰 *VENDER COMIDA*\n\nUse: ${prefix}vendercomida <comida>\n\n💡 Veja suas comidas com ${prefix}comer`)
````

Envio em index.js:8685 — `reply`:

````javascript
reply(`❌ Você não tem ${qty}x ${foodKey}.\n\n🍽️ Você tem: ${me.cookedFood[foodKey] || 0}`)
````

Envio em index.js:8690 — `reply`:

````javascript
reply('❌ Receita não encontrada.')
````

Envio em index.js:8699 — `reply`:

````javascript
reply(`💰 *VENDA CONCLUÍDA!*\n\nVocê vendeu ${qty}x ${recipe.name}\n💵 Ganhou: ${fmt(totalValue)}\n💼 Carteira: ${fmt(me.wallet)}`)
````

Envio em index.js:8729 — `reply`:

````javascript
reply(text)
````

Envio em index.js:8734 — `reply`:

````javascript
reply(`⏳ Aguarde ${timeLeft(cd)} para minerar novamente.`)
````

Envio em index.js:8736 — `reply`:

````javascript
reply(`⛏️ Você precisa de uma picareta para minerar. Compre na ${prefix}loja (ex: ${prefix}comprar pickaxe_bronze) ou repare com ${prefix}reparar.`)
````

Envio em index.js:8770 — `reply`:

````javascript
reply(`⛏️ Você minerou e ganhou ${fmt(total)} ${bonus>0?`(bônus ${fmt(bonus)})`:''}!\n📦 Drops: ${dropTxt||'—'}\n🛠️ Picareta: ${pk.dur}/${me.tools.pickaxe.max}${broke?' — quebrou!':''}`)
````

Envio em index.js:8775 — `reply`:

````javascript
reply(`⏳ Aguarde ${timeLeft(cd)} para trabalhar novamente.`)
````

Envio em index.js:8788 — `reply`:

````javascript
reply(`💼 Você trabalhou e recebeu ${fmt(total)} ${bonus>0?`(bônus ${fmt(bonus)})`:''}!`)
````

Envio em index.js:8794 — `reply`:

````javascript
reply('🛒 O mercado está vazio. Use listar para anunciar algo.')
````

Envio em index.js:8799 — `reply`:

````javascript
reply(text, { mentions: (items.map(i=>i.seller)) })
````

Envio em index.js:8804 — `reply`:

````javascript
reply(`Use: ${prefix}listar item <key> <qtd> <preco> | ${prefix}listar mat <material> <qtd> <preco>`)
````

Envio em index.js:8806 — `reply`:

````javascript
reply('Quantidade e preço inválidos.')
````

Envio em index.js:8809 — `reply`:

````javascript
reply('Você não possui itens suficientes.')
````

Envio em index.js:8814 — `reply`:

````javascript
reply(`📢 Anúncio #${id} criado: ${key} x${qty} por ${fmt(price)}.`)
````

Envio em index.js:8817 — `reply`:

````javascript
reply('Você não possui materiais suficientes.')
````

Envio em index.js:8822 — `reply`:

````javascript
reply(`📢 Anúncio #${id} criado: ${mat} x${qty} por ${fmt(price)}.`)
````

Envio em index.js:8827 — `reply`:

````javascript
reply('Você não tem anúncios.')
````

Envio em index.js:8830 — `reply`:

````javascript
reply(text)
````

Envio em index.js:8833 — `reply`:

````javascript
reply('Informe o ID do anúncio.')
````

Envio em index.js:8835 — `reply`:

````javascript
reply('Anúncio não encontrado.')
````

Envio em index.js:8837 — `reply`:

````javascript
reply('Apenas o vendedor pode cancelar.')
````

Envio em index.js:8841 — `reply`:

````javascript
reply(`❌ Anúncio #${id} cancelado e itens devolvidos.`)
````

Envio em index.js:8844 — `reply`:

````javascript
reply('Informe o ID do anúncio.')
````

Envio em index.js:8846 — `reply`:

````javascript
reply('Anúncio não encontrado.')
````

Envio em index.js:8847 — `reply`:

````javascript
reply('Você não pode comprar seu próprio anúncio.')
````

Envio em index.js:8849 — `reply`:

````javascript
reply('Saldo insuficiente.')
````

Envio em index.js:8856 — `reply`:

````javascript
reply(`🛒 Compra realizada! Taxa de ${fmt(tax)} aplicada. Vendedor recebeu ${fmt(ofr.price - tax)}.`)
````

Envio em index.js:8879 — `reply`:

````javascript
reply(text)
````

Envio em index.js:8882 — `reply`:

````javascript
reply(`Use: ${prefix}comprarpropriedade <tipo>`)
````

Envio em index.js:8883 — `reply`:

````javascript
reply('Propriedade inexistente.')
````

Envio em index.js:8884 — `reply`:

````javascript
reply('Você já possui essa propriedade.')
````

Envio em index.js:8885 — `reply`:

````javascript
reply('Saldo insuficiente.')
````

Envio em index.js:8889 — `reply`:

````javascript
reply(`🏠 Você comprou ${prop.name}!`)
````

Envio em index.js:8893 — `reply`:

````javascript
reply('Você não possui propriedades.')
````

Envio em index.js:8898 — `reply`:

````javascript
reply(`Saldo insuficiente para pagar manutenção de ${meta.name} (${fmt(upkeep)}).`)
````

Envio em index.js:8911 — `reply`:

````javascript
reply(msg)
````

Envio em index.js:8922 — `reply`:

````javascript
reply(text)
````

Envio em index.js:8933 — `reply`:

````javascript
reply('Você já coletou este prêmio.')
````

Envio em index.js:8934 — `reply`:

````javascript
reply('Complete todas as tarefas para coletar.')
````

Envio em index.js:8936 — `reply`:

````javascript
reply(`🎉 Você coletou ${fmt(show.reward)} do ${sub==='desafiosemanal'?'desafio semanal':'desafio mensal'}!`)
````

Envio em index.js:8938 — `reply`:

````javascript
reply(text)
````

Envio em index.js:8942 — `reply`:

````javascript
reply('Marque alguém para assaltar.')
````

Envio em index.js:8943 — `reply`:

````javascript
reply('Você não pode assaltar a si mesmo.')
````

Envio em index.js:8945 — `reply`:

````javascript
reply(`⏳ Aguarde ${timeLeft(cd)} para tentar novamente.`)
````

Envio em index.js:8952 — `reply`:

````javascript
reply('A vítima está sem dinheiro na carteira. Roubo falhou.')
````

Envio em index.js:8959 — `reply`:

````javascript
reply(`🦹 Sucesso! Você roubou ${fmt(amt)} de @${getUserName(mentioned)}.`, { mentions:[mentioned] })
````

Envio em index.js:8966 — `reply`:

````javascript
reply(`🚨 Você foi pego! Pagou ${fmt(pay)} de multa para @${getUserName(mentioned)}.`, { mentions:[mentioned] })
````

Envio em index.js:8975 — `reply`:

````javascript
reply(`⏳ Você já coletou hoje!\n\n🕐 Volte em: ${timeLeft(cd)}`)
````

Envio em index.js:9069 — `reply`:

````javascript
reply(text)
````

Envio em index.js:9074 — `reply`:

````javascript
reply('Sem dados suficientes para ranking.')
````

Envio em index.js:9083 — `reply`:

````javascript
reply(text, { mentions })
````

Envio em index.js:9088 — `reply`:

````javascript
reply('Comando RPG inválido. Use '+prefix+'menurpg para ver todos os comandos.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 7452:
````javascript
econ = loadEconomy()
````

Linha 7454:
````javascript
me = getEcoUser(econ, sender)
````

Linha 7459:
````javascript
sub = command
````

Linha 7460:
````javascript
args = q ? q.trim().toLowerCase().split(/\s+/) : []
````

Linha 7476:
````javascript
text = '🏆 *RANKING DE LEVELS DO GRUPO* 🏆\n\n'
````

Linha 7479:
````javascript
medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i+1}.`
````

Linha 7480:
````javascript
userName = user.id.split('@')[0]
````

Linha 7481:
````javascript
xpNeeded = (user.level * 100) - (user.level - 1) * 100
````

Linha 7482:
````javascript
progress = user.xp > 0 ? ` (${user.xp}/${xpNeeded} XP)` : ''
````

Linha 7483:
````javascript
text += `${medal} @${userName} — *Level ${user.level}*${progress}\n`
````

Linha 7484:
````javascript
text += `   🏅 ${user.patent} | 💬 ${user.messages} msgs | ⚡ ${user.commands} cmds\n`
````

Linha 7487:
````javascript
text += '\n✨ Continue jogando e interagindo para subir no ranking!'
````

Linha 7494:
````javascript
rankMessage = '🏆 *Ranking Global de Níveis*\n\n'
````

Linha 7496:
````javascript
rankMessage += `${index+1}. @${getUserName(userId)} - Nível ${data?.level || 1} (XP: ${data?.xp || 0})\n`
````

Linha 7499:
````javascript
mentioned = (menc_jid2 && menc_jid2[0]) || (q.includes('@') ? q.split(' ')[0].replace('@','') : null)
````

Linha 7503:
````javascript
target = (menc_jid2 && menc_jid2[0]) || null
````

Linha 7506:
````javascript
count = 0
````

Linha 7521:
````javascript
total = (me.wallet||0) + (me.bank||0)
````

Linha 7522:
````javascript
level = me.level || 1
````

Linha 7523:
````javascript
exp = me.exp || 0
````

Linha 7524:
````javascript
nextLevelXp = 100 * Math.pow(1.5, level - 1)
````

Linha 7525:
````javascript
expProgress = `${exp}/${Math.floor(nextLevelXp)}`
````

Linha 7526:
````javascript
expPercent = Math.min(100, Math.floor((exp / nextLevelXp) * 100))
````

Linha 7530:
````javascript
topSkills = SKILL_LIST.map(sk => ({ name: sk, level: me.skills[sk]?.level || 1 }))
            .sort((a,b) => b.level - a.level).slice(0, 3)
````

Linha 7534:
````javascript
battlesWon = me.battlesWon || 0
````

Linha 7535:
````javascript
battlesLost = me.battlesLost || 0
````

Linha 7536:
````javascript
totalBattles = battlesWon + battlesLost
````

Linha 7537:
````javascript
winRate = totalBattles > 0 ? Math.floor((battlesWon / totalBattles) * 100) : 0
````

Linha 7539:
````javascript
achievements = Object.keys(me.achievements || {}).length
````

Linha 7540:
````javascript
pets = (me.pets || []).length
````

Linha 7541:
````javascript
premiumItems = Object.keys(me.premiumItems || {}).length
````

Linha 7544:
````javascript
prestigeLevel = me.prestige?.level || 0
````

Linha 7545:
````javascript
prestigeMultiplier = me.prestige?.bonusMultiplier || 1
````

Linha 7548:
````javascript
reputation = me.reputation?.points || 0
````

Linha 7549:
````javascript
karma = me.reputation?.karma || 0
````

Linha 7552:
````javascript
streak = me.streak?.count || 0
````

Linha 7555:
````javascript
classes = {
            'guerreiro': { emoji: '⚔️', name: 'Guerreiro' },
            'mago': { emoji: '🧙', name: 'Mago' },
            'arqueiro': { emoji: '🏹', name: 'Arqueiro' },
            'curandeiro': { emoji: '💚', name: 'Curandeiro' },
            'ladino': { emoji: '🗡️', name: 'Ladino' },
            'paladino': { emoji: '🛡️', name: 'Paladino' }
          }
````

Linha 7563:
````javascript
classeInfo = me.classe ? `${classes[me.classe]?.emoji} ${classes[me.classe]?.name}` : 'Nenhuma'
````

Linha 7566:
````javascript
clanInfo = 'Nenhum'
````

Linha 7568:
````javascript
myClan = econ.clans[me.clan]
````

Linha 7569:
````javascript
clanInfo = myClan.name || 'Sem nome'
````

Linha 7573:
````javascript
casas = {
            'barraca': { emoji: '⛺', name: 'Barraca' },
            'cabana': { emoji: '🏚️', name: 'Cabana' },
            'casa': { emoji: '🏠', name: 'Casa' },
            'mansao': { emoji: '🏰', name: 'Mansão' },
            'castelo': { emoji: '🏯', name: 'Castelo' }
          }
````

Linha 7580:
````javascript
houseInfo = me.house?.type ? `${casas[me.house.type]?.emoji || ''} ${casas[me.house.type]?.name || me.house.type}` : 'Nenhuma'
````

Linha 7584:
````javascript
familyChildren = (me.family.children || []).length
````

Linha 7587:
````javascript
familySpouse = 'Solteiro(a)'
````

Linha 7588:
````javascript
relationshipType = ''
````

Linha 7589:
````javascript
relationshipEmoji = ''
````

Linha 7592:
````javascript
activePair = relationshipManager.getActivePairForUser(sender)
````

Linha 7594:
````javascript
familySpouse = `@${activePair.partnerId.split('@')[0]}`
````

Linha 7599:
````javascript
relationshipType = 'Casado(a)'
````

Linha 7600:
````javascript
relationshipEmoji = '💍'
````

Linha 7602:
````javascript
relationshipType = 'Namorando'
````

Linha 7603:
````javascript
relationshipEmoji = '💞'
````

Linha 7605:
````javascript
relationshipType = 'Brincadeira'
````

Linha 7606:
````javascript
relationshipEmoji = '🎈'
````

Linha 7610:
````javascript
text = `╭━━━⊱ ⚔️ *PERFIL RPG* ⚔️ ⊱━━━╮\n`
````

Linha 7611:
````javascript
text += `│ ${pushname}\n`
````

Linha 7612:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 7614:
````javascript
text += `📊 *NÍVEL & EXPERIÊNCIA*\n`
````

Linha 7615:
````javascript
text += `├ Level: ${level}\n`
````

Linha 7616:
````javascript
text += `├ XP: ${expProgress} (${expPercent}%)\n`
````

Linha 7617:
````javascript
text += `├ Prestige: ${prestigeLevel}x (${prestigeMultiplier.toFixed(2)}x)\n`
````

Linha 7618:
````javascript
text += `└ Streak: ${streak} dia${streak !== 1 ? 's' : ''}\n\n`
````

Linha 7620:
````javascript
text += `💰 *FINANÇAS*\n`
````

Linha 7621:
````javascript
text += `├ Carteira: ${fmt(me.wallet)}\n`
````

Linha 7622:
````javascript
text += `├ Banco: ${fmt(me.bank)}\n`
````

Linha 7623:
````javascript
text += `├ Total: ${fmt(total)}\n`
````

Linha 7624:
````javascript
text += `└ Emprego: ${me.job ? econ.jobCatalog[me.job]?.name || me.job : 'Desempregado(a)'}\n\n`
````

Linha 7626:
````javascript
text += `🎭 *PERSONALIZAÇÃO*\n`
````

Linha 7627:
````javascript
text += `├ Classe: ${classeInfo}\n`
````

Linha 7628:
````javascript
text += `├ Clã: ${clanInfo}\n`
````

Linha 7629:
````javascript
text += `└ Casa: ${houseInfo}\n\n`
````

Linha 7631:
````javascript
text += `⚔️ *COMBATE*\n`
````

Linha 7632:
````javascript
text += `├ Vitórias: ${battlesWon}\n`
````

Linha 7633:
````javascript
text += `├ Derrotas: ${battlesLost}\n`
````

Linha 7634:
````javascript
text += `├ Win Rate: ${winRate}%\n`
````

Linha 7635:
````javascript
text += `└ Poder: ${me.power || 100}\n\n`
````

Linha 7637:
````javascript
text += `🛠️ *HABILIDADES (TOP 3)*\n`
````

Linha 7639:
````javascript
prefixChar = i === topSkills.length - 1 ? '└' : '├'
````

Linha 7640:
````javascript
skillName = sk.name.charAt(0).toUpperCase() + sk.name.slice(1)
````

Linha 7641:
````javascript
text += `${prefixChar} ${skillName}: Lv.${sk.level}\n`
````

Linha 7643:
````javascript
text += `\n`
````

Linha 7645:
````javascript
text += `👨‍👩‍👧‍👦 *FAMÍLIA & RELACIONAMENTO*\n`
````

Linha 7647:
````javascript
text += `├ ${relationshipEmoji} Status: ${relationshipType}\n`
````

Linha 7648:
````javascript
text += `├ Parceiro(a): ${familySpouse}\n`
````

Linha 7650:
````javascript
text += `├ 💔 Status: Solteiro(a)\n`
````

Linha 7652:
````javascript
text += `└ Filhos: ${familyChildren}\n\n`
````

Linha 7654:
````javascript
text += `🏆 *COLECIONÁVEIS*\n`
````

Linha 7655:
````javascript
text += `├ Conquistas: ${achievements}\n`
````

Linha 7656:
````javascript
text += `├ Pets: ${pets}\n`
````

Linha 7657:
````javascript
text += `└ Itens Premium: ${premiumItems}\n\n`
````

Linha 7659:
````javascript
text += `⭐ *REPUTAÇÃO*\n`
````

Linha 7660:
````javascript
text += `├ Pontos: ${reputation}\n`
````

Linha 7661:
````javascript
text += `└ Karma: ${karma}\n\n`
````

Linha 7663:
````javascript
text += `💎 Use ${prefix}meustats para ver estatísticas detalhadas`
````

Linha 7669:
````javascript
total = (me.wallet||0) + (me.bank||0)
````

Linha 7681:
````javascript
cap = isFinite(bankCapacity) ? bankCapacity : '∞'
````

Linha 7691:
````javascript
amount = parseAmount(q.split(' ')[0], me.wallet)
````

Linha 7694:
````javascript
cap = isFinite(bankCapacity) ? bankCapacity : Infinity
````

Linha 7695:
````javascript
space = cap - me.bank
````

Linha 7697:
````javascript
toDep = Math.min(amount, space)
````

Linha 7710:
````javascript
amount = parseAmount(q.split(' ')[0], me.bank)
````

Linha 7714:
````javascript
taxa = Math.floor(amount * 0.05)
````

Linha 7715:
````javascript
received = amount - taxa
````

Linha 7743:
````javascript
amount = parseAmount(args.slice(-1)[0], me.wallet)
````

Linha 7746:
````javascript
taxa = Math.floor(amount * 0.15)
````

Linha 7747:
````javascript
totalNeeded = amount + taxa
````

Linha 7767:
````javascript
text = '╭━━━⊱ 🛍️ *LOJA DE ITENS* 🛍️ ⊱━━━╮\n│\n'
````

Linha 7769:
````javascript
text += `│ 🔹 *${k}*\n│   ${it.name} — ${fmt(it.price)}\n│\n`
````

Linha 7771:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n💡 Compre com: ${prefix}comprar <item>`
````

Linha 7775:
````javascript
rawKey = (args[0]||'')
````

Linha 7787:
````javascript
key = findKeyIgnoringAccents(econ.shop || {}, rawKey) || normalizeParam(rawKey).replace(/\s+/g, '_')
````

Linha 7788:
````javascript
it = (econ.shop||{})[key]
````

Linha 7820:
````javascript
entries = Object.entries(me.inventory||{}).filter(([,q])=>q>0)
````

Linha 7821:
````javascript
text = '╭━━━⊱ 🎒 *INVENTÁRIO* 🎒 ⊱━━━╮\n│\n'
````

Linha 7824:
````javascript
it = (econ.shop||{})[k]
````

Linha 7825:
````javascript
text += `│ 📦 ${it?.name || k} x${q}\n`
````

Linha 7828:
````javascript
text += '│ 📭 (vazio)\n'
````

Linha 7830:
````javascript
text += '│\n'
````

Linha 7832:
````javascript
pk = me.tools?.pickaxe
````

Linha 7833:
````javascript
text += '╠━━━⊱ 🛠️ *FERRAMENTAS* 🛠️ ⊱━━━╣\n│\n'
````

Linha 7835:
````javascript
tierName = pk.tier || 'desconhecida'
````

Linha 7836:
````javascript
dur = pk.dur ?? 0
````

Linha 7836:
````javascript
max = pk.max ?? (pk.tier==='bronze'?20:pk.tier==='ferro'?60:pk.tier==='diamante'?150:0)
````

Linha 7837:
````javascript
text += `│ ⛏️ Picareta ${tierName}\n│    Durabilidade: ${dur}/${max}\n`
````

Linha 7839:
````javascript
text += '│ ⛏️ Picareta — nenhuma\n'
````

Linha 7841:
````javascript
text += '│\n╰━━━━━━━━━━━━━━━━━━━━━━━━╯'
````

Linha 7847:
````javascript
mats = me.materials || {}
````

Linha 7848:
````javascript
keys = Object.keys(mats).filter(k=>mats[k]>0)
````

Linha 7850:
````javascript
text = '╭━━━⊱ ⛏️ *MATERIAIS* ⛏️ ⊱━━━╮\n│\n'
````

Linha 7851:
````javascript
text += `│ 💎 ${k}: ${mats[k]}\n`
````

Linha 7852:
````javascript
text += '│\n╰━━━━━━━━━━━━━━━━━━━━━━╯'
````

Linha 7857:
````javascript
text = '╭━━━⊱ 💱 *PREÇOS* 💱 ⊱━━━╮\n│\n│ 💎 *MATERIAIS (unidade)*\n│\n'
````

Linha 7858:
````javascript
text += `│ 🔸 ${k}: ${fmt(v)}\n`
````

Linha 7860:
````javascript
r = econ.recipes || {}
````

Linha 7862:
````javascript
text += '│\n│ 📜 *RECEITAS*\n│\n'
````

Linha 7864:
````javascript
shopItem = econ.shop?.[key]
````

Linha 7865:
````javascript
name = shopItem?.name || key
````

Linha 7866:
````javascript
req = Object.entries(rec.requires||{}).map(([mk,mq])=>`${mk} x${mq}`).join(', ')
````

Linha 7867:
````javascript
text += `│ 🔨 ${name}\n│    ${req} + ${fmt(rec.gold||0)}\n`
````

Linha 7870:
````javascript
text += '│\n╰━━━━━━━━━━━━━━━━━━━━━━━━╯'
````

Linha 7874:
````javascript
matKey = (args[0]||'').toLowerCase()
````

Linha 7887:
````javascript
price = (econ.materialsPrices||{})[matKey]
````

Linha 7889:
````javascript
have = me.materials?.[matKey] || 0
````

Linha 7891:
````javascript
qtyArg = args[1]||'all'
````

Linha 7892:
````javascript
qty = ['all','tudo','max'].includes((qtyArg||'').toLowerCase()) ? have : parseAmount(qtyArg, have)
````

Linha 7894:
````javascript
gain = qty * price
````

Linha 7906:
````javascript
pk = getActivePickaxe(me) || me.tools?.pickaxe
````

Linha 7914:
````javascript
kits = me.inventory?.repairkit || 0
````

Linha 7924:
````javascript
max = pk.max ?? (pk.tier==='bronze'?20:pk.tier==='ferro'?60:pk.tier==='diamante'?150:pk.dur)
````

Linha 7925:
````javascript
before = pk.dur
````

Linha 7941:
````javascript
ch = me.challenge
````

Linha 7955:
````javascript
labels = {
            mine: 'Minerações', work:'Trabalhos', fish:'Pescarias', explore:'Explorações', hunt:'Caçadas', crimeSuccess:'Crimes bem-sucedidos'
          }
````

Linha 7958:
````javascript
text = '╭━━━⊱ 🏅 *DESAFIO DIÁRIO* 🏅 ⊱━━━╮\n│\n'
````

Linha 7960:
````javascript
text += `│ 📋 ${labels[t.type]||t.type}\n│    ${t.progress||0}/${t.target}\n`
````

Linha 7962:
````javascript
text += `│\n│ 🎁 Prêmio: ${fmt(ch.reward)}\n`
````

Linha 7963:
````javascript
text += `│ ✅ (coletado)\n`
````

Linha 7964:
````javascript
text += '│\n╰━━━━━━━━━━━━━━━━━━━━━━━━╯'
````

Linha 7965:
````javascript
text += `\n\n💡 Use: ${prefix}desafio coletar`
````

Linha 7970:
````javascript
cdBet = me.cooldowns?.bet || 0
````

Linha 7972:
````javascript
amount = parseAmount(args[0], me.wallet)
````

Linha 7989:
````javascript
cdSlots = me.cooldowns?.slots || 0
````

Linha 7991:
````javascript
amount = parseAmount(args[0]||'100', me.wallet)
````

Linha 7995:
````javascript
symbols = ['🍒','🍋','🍉','⭐','🔔','🍇','🍊','🍓']
````

Linha 7997:
````javascript
getSlot = (idx) => {
            // Cada posição tem preferência por símbolos diferentes
            const weights = [30, 20, 15, 12, 10, 6, 4, 3];
            const shifted = [...weights.slice(idx * 2), ...weights.slice(0, idx * 2)];
            const total = shifted.reduce((a,b) => a+b, 0);
            let rand = Math.random() * total;
            for (let i = 0; i < symbols.length; i++) {
              rand -= shifted[i];
              if (rand <= 0) return symbols[i];
            }
            return symbols[0];
          }
````

Linha 7999:
````javascript
weights = [30, 20, 15, 12, 10, 6, 4, 3]
````

Linha 8000:
````javascript
shifted = [...weights.slice(idx * 2), ...weights.slice(0, idx * 2)]
````

Linha 8001:
````javascript
total = shifted.reduce((a,b) => a+b, 0)
````

Linha 8002:
````javascript
rand = Math.random() * total
````

Linha 8003:
````javascript
i = 0
````

Linha 8004:
````javascript
rand -= shifted[i]
````

Linha 8009:
````javascript
r = [getSlot(0), getSlot(1), getSlot(2)]
````

Linha 8010:
````javascript
mult = 0
````

Linha 8012:
````javascript
mult = 2
````

Linha 8013:
````javascript
mult = 1.2
````

Linha 8019:
````javascript
slotText = `╭━━━⊱ 🎰 *SLOTS* 🎰 ⊱━━━╮\n`
````

Linha 8020:
````javascript
slotText += `│\n`
````

Linha 8021:
````javascript
slotText += `│ ${r.join(' | ')}\n`
````

Linha 8022:
````javascript
slotText += `│\n`
````

Linha 8023:
````javascript
slotText += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 8026:
````javascript
slotText += `╭━━━⊱ 🎉 *GANHOU!* 🎉 ⊱━━━╮\n`
````

Linha 8027:
````javascript
slotText += `│\n`
````

Linha 8028:
````javascript
slotText += `│ 💰 Ganhou: *+${fmt(Math.floor(amount*(mult-1)))}*\n`
````

Linha 8029:
````javascript
slotText += `│\n`
````

Linha 8030:
````javascript
slotText += `╰━━━━━━━━━━━━━━━━━━━━╯`
````

Linha 8032:
````javascript
slotText += `╭━━━⊱ 💸 *PERDEU!* 💸 ⊱━━━╮\n`
````

Linha 8033:
````javascript
slotText += `│\n`
````

Linha 8034:
````javascript
slotText += `│ 💔 Perdeu: *-${fmt(amount)}*\n`
````

Linha 8035:
````javascript
slotText += `│\n`
````

Linha 8036:
````javascript
slotText += `╰━━━━━━━━━━━━━━━━━━━━╯`
````

Linha 8054:
````javascript
txt = '╭━━━⊱ 💼 *VAGAS DE EMPREGO* 💼 ⊱━━━╮\n│\n'
````

Linha 8056:
````javascript
txt += `│ 🔹 *${k}*\n│   ${j.name}\n│   💰 ${fmt(j.min)}-${fmt(j.max)}\n│\n`
````

Linha 8058:
````javascript
txt += `╰━━━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n💡 Use: ${prefix}emprego <vaga>`
````

Linha 8062:
````javascript
rawKey = (args[0]||'')
````

Linha 8074:
````javascript
defaultJobs = {
            "estagiario": { name: "Estagiário", min: 80, max: 140 },
            "designer": { name: "Designer", min: 150, max: 250 },
            "programador": { name: "Programador", min: 200, max: 350 },
            "gerente": { name: "Gerente", min: 260, max: 420 }
          }
````

Linha 8081:
````javascript
jobCatalog = (econ.jobCatalog && Object.keys(econ.jobCatalog).length) ? econ.jobCatalog : defaultJobs
````

Linha 8083:
````javascript
key = findKeyIgnoringAccents(jobCatalog, rawKey) || normalizeParam(rawKey)
````

Linha 8084:
````javascript
job = jobCatalog[key]
````

Linha 8117:
````javascript
cd = me.cooldowns?.fish || 0
````

Linha 8118:
````javascript
base = 80 + Math.floor(Math.random()*121)
````

Linha 8119:
````javascript
skillB = getSkillBonus(me,'fishing')
````

Linha 8120:
````javascript
bonus = Math.floor(base * ((fishBonus||0) + skillB))
````

Linha 8120:
````javascript
total = base + bonus
````

Linha 8126:
````javascript
fishQty = 2 + Math.floor(Math.random()*3)
````

Linha 8136:
````javascript
fishText = `╭━━━⊱ 🎣 *PESCOU!* 🎣 ⊱━━━╮\n`
````

Linha 8137:
````javascript
fishText += `│\n`
````

Linha 8138:
````javascript
fishText += `│ 💰 Ganhou: *${fmt(total)}*\n`
````

Linha 8140:
````javascript
fishText += `│ ✨ Bônus: *+${fmt(bonus)}*\n`
````

Linha 8142:
````javascript
fishText += `│ 🐟 Peixe: *+${fishQty}*\n`
````

Linha 8143:
````javascript
fishText += `│\n`
````

Linha 8144:
````javascript
fishText += `╰━━━━━━━━━━━━━━━━━━━━━╯`
````

Linha 8150:
````javascript
cd = me.cooldowns?.explore || 0
````

Linha 8152:
````javascript
base = 100 + Math.floor(Math.random()*151)
````

Linha 8153:
````javascript
skillB = getSkillBonus(me,'exploring')
````

Linha 8154:
````javascript
bonus = Math.floor(base * ((exploreBonus||0) + skillB))
````

Linha 8155:
````javascript
total = base + bonus
````

Linha 8167:
````javascript
matsGain = {}
````

Linha 8177:
````javascript
exploreText = `╭━━━⊱ 🧭 *EXPLOROU!* 🧭 ⊱━━━╮\n`
````

Linha 8178:
````javascript
exploreText += `│\n`
````

Linha 8179:
````javascript
exploreText += `│ 💰 Ganhou: *${fmt(total)}*\n`
````

Linha 8181:
````javascript
exploreText += `│ ✨ Bônus: *+${fmt(bonus)}*\n`
````

Linha 8184:
````javascript
exploreText += `│ 📦 Materiais: ` + Object.entries(matsGain).map(([k,q])=>`${k} x${q}`).join(', ') + `\n`
````

Linha 8186:
````javascript
exploreText += `│\n`
````

Linha 8187:
````javascript
exploreText += `╰━━━━━━━━━━━━━━━━━━━━━╯`
````

Linha 8193:
````javascript
cd = me.cooldowns?.hunt || 0
````

Linha 8194:
````javascript
base = 22 + Math.floor(Math.random()*34)
````

Linha 8195:
````javascript
skillB = getSkillBonus(me,'hunting')
````

Linha 8196:
````javascript
bonus = Math.floor(base * ((huntBonus||0) + skillB) * 0.4)
````

Linha 8196:
````javascript
total = base + bonus
````

Linha 8202:
````javascript
meatQty = 1 + (Math.random() < 0.25 ? 1 : 0)
````

Linha 8206:
````javascript
huntMats = {}
````

Linha 8213:
````javascript
huntText = `╭━━━⊱ 🏹 *CAÇOU!* 🏹 ⊱━━━╮\n`
````

Linha 8214:
````javascript
huntText += `│\n`
````

Linha 8215:
````javascript
huntText += `│ 💰 Ganhou: *${fmt(total)}*\n`
````

Linha 8217:
````javascript
huntText += `│ ✨ Bônus: *+${fmt(bonus)}*\n`
````

Linha 8219:
````javascript
huntText += `│ 🥩 Carne: *+${meatQty}*\n`
````

Linha 8221:
````javascript
huntText += `│ 📦 Materiais: ` + Object.entries(huntMats).map(([k,q])=>`${k} x${q}`).join(', ') + `\n`
````

Linha 8223:
````javascript
huntText += `│\n`
````

Linha 8224:
````javascript
huntText += `╰━━━━━━━━━━━━━━━━━━━━━╯`
````

Linha 8233:
````javascript
rawCraftKey = (args[0]||'')
````

Linha 8235:
````javascript
text = `╭━━━⊱ ⚒️ *RECEITAS DE FORJA* ⊱━━━╮\n`
````

Linha 8236:
````javascript
text += `│ 💰 Seu gold: ${fmt(me.wallet)}\n`
````

Linha 8237:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 8239:
````javascript
recipes = econ.recipes || {}
````

Linha 8241:
````javascript
text += `❌ Nenhuma receita disponível no momento.`
````

Linha 8243:
````javascript
text += `📜 *RECEITAS DISPONÍVEIS*\n\n`
````

Linha 8245:
````javascript
item = econ.shop[key]
````

Linha 8248:
````javascript
text += `🔸 *${item.name || key}*\n`
````

Linha 8249:
````javascript
text += `   💰 Custo: ${fmt(recipe.gold || 0)}\n`
````

Linha 8252:
````javascript
materials = Object.entries(recipe.requires).map(([mat, qty]) => `${mat} x${qty}`).join(', ')
````

Linha 8253:
````javascript
text += `   📦 Materiais: ${materials}\n`
````

Linha 8255:
````javascript
text += `   💡 Forjar: ${prefix}forjar ${key}\n\n`
````

Linha 8259:
````javascript
text += `💡 *Dica:* Use ${prefix}materiais para ver seus materiais disponíveis`
````

Linha 8265:
````javascript
craftKey = findKeyIgnoringAccents(econ.recipes || {}, rawCraftKey) || normalizeParam(rawCraftKey)
````

Linha 8267:
````javascript
rec = econ.recipes[craftKey]
````

Linha 8274:
````javascript
goldCost = rec.gold || 0
````

Linha 8279:
````javascript
item = (econ.shop||{})[craftKey]
````

Linha 8291:
````javascript
cd = me.cooldowns?.forge || 0
````

Linha 8292:
````javascript
cost = 150
````

Linha 8296:
````javascript
gain = 80 + Math.floor(Math.random()*101)
````

Linha 8297:
````javascript
bonus = Math.floor(gain * (forgeBonus||0) * 0.5)
````

Linha 8297:
````javascript
total = gain + bonus
````

Linha 8307:
````javascript
cd = me.cooldowns?.crime || 0
````

Linha 8311:
````javascript
base = 40 + Math.floor(Math.random()*61)
````

Linha 8312:
````javascript
skillB = getSkillBonus(me,'crime')
````

Linha 8313:
````javascript
gain = Math.floor(base * (1 + skillB * 0.3))
````

Linha 8332:
````javascript
fine = 200 + Math.floor(Math.random()*401)
````

Linha 8333:
````javascript
pay = Math.min(me.wallet, fine)
````

Linha 8363:
````javascript
text = '📖 *RECEITAS CULINÁRIAS*\n\n'
````

Linha 8365:
````javascript
ingredients = Object.entries(rec.requires).map(([ing, qty]) => `${ing} x${qty}`).join(', ')
````

Linha 8366:
````javascript
text += `${rec.name}\n`
````

Linha 8367:
````javascript
text += `  📦 Ingredientes: ${ingredients}\n`
````

Linha 8368:
````javascript
text += `  💰 Custo: ${fmt(rec.gold)}\n`
````

Linha 8369:
````javascript
text += `  💵 Venda: ${fmt(rec.sellPrice)}\n`
````

Linha 8370:
````javascript
text += `  ⚡ Energia: +${rec.energy}\n`
````

Linha 8371:
````javascript
text += `  🍳 Cozinhar: ${prefix}cozinhar ${key}\n\n`
````

Linha 8373:
````javascript
text += `💡 *Dica:* Plante ingredientes com ${prefix}plantar`
````

Linha 8378:
````javascript
recipeKey = (args[0] || '').toLowerCase()
````

Linha 8398:
````javascript
recipe = econ.cookingRecipes[recipeKey]
````

Linha 8404:
````javascript
cd = me.cooldowns?.cook || 0
````

Linha 8452:
````javascript
now = Date.now()
````

Linha 8453:
````javascript
text = '🌾 *MINHA PLANTAÇÃO*\n\n'
````

Linha 8454:
````javascript
text += `📊 Terrenos: ${me.farm.plots.length}/${me.farm.maxPlots}\n\n`
````

Linha 8457:
````javascript
text += '🌱 Sua plantação está vazia!\n\n'
````

Linha 8460:
````javascript
timeLeft = plot.readyAt - now
````

Linha 8462:
````javascript
seed = econ.seeds?.[plot.seed] || { name: plot.seed, growTime: 600000, yield: { [plot.seed]: 1 } }
````

Linha 8464:
````javascript
text += `🌱 *Terreno ${idx + 1}*\n`
````

Linha 8465:
````javascript
text += `  Semente: ${seed.name}\n`
````

Linha 8467:
````javascript
text += `  ✅ Pronto para colher!\n`
````

Linha 8469:
````javascript
mins = Math.ceil(timeLeft / 60000)
````

Linha 8470:
````javascript
text += `  ⏳ Pronto em: ${mins} min\n`
````

Linha 8472:
````javascript
text += `\n`
````

Linha 8476:
````javascript
text += `\n💡 *Comandos:*\n`
````

Linha 8477:
````javascript
text += `🌱 Plantar: ${prefix}plantar <semente>\n`
````

Linha 8478:
````javascript
text += `🌾 Colher: ${prefix}colher\n`
````

Linha 8479:
````javascript
text += `📦 Sementes: ${prefix}sementes\n`
````

Linha 8485:
````javascript
seedKey = (args[0] || '').toLowerCase()
````

Linha 8505:
````javascript
text = '🌱 *SISTEMA DE PLANTAÇÃO*\n\n'
````

Linha 8506:
````javascript
text += '📦 *Sementes Disponíveis:*\n\n'
````

Linha 8508:
````javascript
mins = Math.floor(seed.growTime / 60000)
````

Linha 8509:
````javascript
yieldText = Object.entries(seed.yield).map(([k, v]) => `${k} x${v}`).join(', ')
````

Linha 8510:
````javascript
text += `${seed.name}\n`
````

Linha 8511:
````javascript
text += `  💰 Custo: ${fmt(seed.cost)}\n`
````

Linha 8512:
````javascript
text += `  ⏱️ Tempo: ${mins} min\n`
````

Linha 8513:
````javascript
text += `  🌾 Colheita: ${yieldText}\n\n`
````

Linha 8515:
````javascript
text += `🌱 Plantar: ${prefix}plantar <semente>\n`
````

Linha 8516:
````javascript
text += `💡 Exemplo: ${prefix}plantar trigo`
````

Linha 8520:
````javascript
seed = econ.seeds[seedKey]
````

Linha 8540:
````javascript
now = Date.now()
````

Linha 8554:
````javascript
mins = Math.floor(seed.growTime / 60000)
````

Linha 8565:
````javascript
now = Date.now()
````

Linha 8566:
````javascript
readyPlots = me.farm.plots.filter(plot => plot.readyAt <= now)
````

Linha 8569:
````javascript
nextReady = Math.min(...me.farm.plots.map(p => p.readyAt))
````

Linha 8570:
````javascript
timeLeft = Math.ceil((nextReady - now) / 60000)
````

Linha 8576:
````javascript
harvestedText = ''
````

Linha 8577:
````javascript
totalValue = 0
````

Linha 8580:
````javascript
seed = econ.seeds?.[plot.seed]
````

Linha 8584:
````javascript
harvestedText += `${ingredient} x${qty}, `
````

Linha 8585:
````javascript
totalValue += qty * 10
````

Linha 8603:
````javascript
harvestedText = harvestedText.slice(0, -2)
````

Linha 8611:
````javascript
entries = Object.entries(me.ingredients).filter(([, qty]) => qty > 0)
````

Linha 8617:
````javascript
text = '📦 *MEUS INGREDIENTES*\n\n'
````

Linha 8619:
````javascript
text += `• ${ing}: x${qty}\n`
````

Linha 8621:
````javascript
text += `\n👨‍🍳 Use ${prefix}receitas para ver o que pode cozinhar`
````

Linha 8626:
````javascript
foodKey = (args[0] || '').toLowerCase()
````

Linha 8631:
````javascript
entries = Object.entries(me.cookedFood).filter(([, qty]) => qty > 0)
````

Linha 8636:
````javascript
text = '🍽️ *COMIDAS PREPARADAS*\n\n'
````

Linha 8638:
````javascript
recipe = econ.cookingRecipes?.[key]
````

Linha 8640:
````javascript
text += `${recipe.name} x${qty}\n`
````

Linha 8641:
````javascript
text += `  ⚡ Energia: +${recipe.energy}\n`
````

Linha 8642:
````javascript
text += `  💵 Valor: ${fmt(recipe.sellPrice)}\n\n`
````

Linha 8645:
````javascript
text += `🍴 Comer: ${prefix}comer <comida>\n`
````

Linha 8646:
````javascript
text += `💰 Vender: ${prefix}vendercomida <comida>`
````

Linha 8654:
````javascript
recipe = econ.cookingRecipes?.[foodKey]
````

Linha 8674:
````javascript
foodKey = (args[0] || '').toLowerCase()
````

Linha 8682:
````javascript
qty = parseInt(args[1]) || 1
````

Linha 8688:
````javascript
recipe = econ.cookingRecipes?.[foodKey]
````

Linha 8693:
````javascript
totalValue = recipe.sellPrice * qty
````

Linha 8718:
````javascript
text = '🌱 *CATÁLOGO DE SEMENTES*\n\n'
````

Linha 8720:
````javascript
mins = Math.floor(seed.growTime / 60000)
````

Linha 8721:
````javascript
yieldText = Object.entries(seed.yield).map(([k, v]) => `${k} x${v}`).join(', ')
````

Linha 8722:
````javascript
text += `${seed.name}\n`
````

Linha 8723:
````javascript
text += `  💰 Custo: ${fmt(seed.cost)}\n`
````

Linha 8724:
````javascript
text += `  ⏱️ Crescimento: ${mins} min\n`
````

Linha 8725:
````javascript
text += `  🌾 Colheita: ${yieldText}\n`
````

Linha 8726:
````javascript
text += `  🌱 Plantar: ${prefix}plantar ${key}\n\n`
````

Linha 8728:
````javascript
text += `💡 *Dica:* Use ${prefix}horta para ver suas plantações`
````

Linha 8733:
````javascript
cd = me.cooldowns?.mine || 0
````

Linha 8735:
````javascript
pk = getActivePickaxe(me)
````

Linha 8738:
````javascript
tierMult = PICKAXE_TIER_MULT[pk.tier] || 1.0
````

Linha 8739:
````javascript
base = 100 + Math.floor(Math.random()*101)
````

Linha 8740:
````javascript
skillB = getSkillBonus(me,'mining')
````

Linha 8741:
````javascript
raw = Math.floor(base * tierMult)
````

Linha 8742:
````javascript
bonus = Math.floor(raw * ((mineBonus||0) + skillB))
````

Linha 8743:
````javascript
total = raw + bonus
````

Linha 8746:
````javascript
drops = { pedra: 2 + Math.floor(Math.random()*3) }
````

Linha 8759:
````javascript
before = pk.dur
````

Linha 8768:
````javascript
dropTxt = Object.entries(drops).filter(([,q])=>q>0).map(([k,q])=>`${k} x${q}`).join(', ')
````

Linha 8769:
````javascript
broke = pk.dur===0 && before>0
````

Linha 8774:
````javascript
cd = me.cooldowns?.work || 0
````

Linha 8776:
````javascript
base = 150 + Math.floor(Math.random()*151)
````

Linha 8777:
````javascript
skillB = getSkillBonus(me,'working')
````

Linha 8778:
````javascript
bonus = Math.floor(base * (workBonus + skillB))
````

Linha 8779:
````javascript
total = base + bonus
````

Linha 8795:
````javascript
text = '🛒 Mercado (ofertas abertas)\n\n'
````

Linha 8797:
````javascript
text += `#${ofr.id} • ${ofr.type==='item'?`${ofr.key} x${ofr.qty}`:`${ofr.mat} x${ofr.qty}`} — ${fmt(ofr.price)} | Vendedor: @${ofr.seller.split('@')[0]}\n`
````

Linha 8805:
````javascript
qty = parseInt(args[2])
````

Linha 8805:
````javascript
price = parseInt(args[3])
````

Linha 8808:
````javascript
key = (args[1]||'').toLowerCase()
````

Linha 8811:
````javascript
id = econ.marketCounter++
````

Linha 8816:
````javascript
mat = (args[1]||'').toLowerCase()
````

Linha 8819:
````javascript
id = econ.marketCounter++
````

Linha 8826:
````javascript
mine = (econ.market||[]).filter(o=>o.seller===sender)
````

Linha 8828:
````javascript
text='📋 Seus anúncios\n\n'
````

Linha 8829:
````javascript
text += `#${ofr.id} • ${ofr.type==='item'?`${ofr.key} x${ofr.qty}`:`${ofr.mat} x${ofr.qty}`} — ${fmt(ofr.price)}\n`
````

Linha 8833:
````javascript
id = parseInt(args[0])
````

Linha 8834:
````javascript
idx = (econ.market||[]).findIndex(o=>o.id===id)
````

Linha 8836:
````javascript
ofr = econ.market[idx]
````

Linha 8844:
````javascript
id = parseInt(args[0])
````

Linha 8845:
````javascript
ofr = (econ.market||[]).find(o=>o.id===id)
````

Linha 8848:
````javascript
tax = Math.floor(ofr.price * 0.05)
````

Linha 8850:
````javascript
seller = getEcoUser(econ, ofr.seller)
````

Linha 8861:
````javascript
keys = Object.keys(econ.propertiesCatalog||{})
````

Linha 8862:
````javascript
text = '🏠 Propriedades disponíveis\n\n'
````

Linha 8864:
````javascript
p = econ.propertiesCatalog[k]
````

Linha 8865:
````javascript
upkeep = p.upkeepPerDay || 0
````

Linha 8865:
````javascript
incGold = p.incomeGoldPerDay||0
````

Linha 8865:
````javascript
incMat = p.incomeMaterialsPerDay||{}
````

Linha 8866:
````javascript
mats = Object.entries(incMat).map(([mk,mq])=>`${mk} x${mq}/dia`).join(', ')
````

Linha 8867:
````javascript
text += `• ${k} — ${p.name} — Preço: ${fmt(p.price)} — Manutenção: ${fmt(upkeep)}/dia — Renda: ${incGold>0?`${fmt(incGold)} gold/dia`:''}${mats?`${incGold>0?' e ':''}${mats}`:''}\n`
````

Linha 8870:
````javascript
mine = me.properties||{}
````

Linha 8870:
````javascript
owned = Object.keys(mine).filter(k=>mine[k]?.owned)
````

Linha 8872:
````javascript
text += '\n📦 Suas propriedades:\n'
````

Linha 8874:
````javascript
o = mine[k]
````

Linha 8875:
````javascript
last = o.lastCollect ? new Date(o.lastCollect).toLocaleDateString('pt-BR') : '—'
````

Linha 8876:
````javascript
text += `• ${econ.propertiesCatalog[k]?.name||k} — desde ${last}\n`
````

Linha 8882:
````javascript
key = (args[0]||'').toLowerCase()
````

Linha 8883:
````javascript
prop = (econ.propertiesCatalog||{})[key]
````

Linha 8892:
````javascript
keys = Object.keys(props).filter(k=>props[k].owned)
````

Linha 8892:
````javascript
props = me.properties || {}
````

Linha 8894:
````javascript
matsGain = {}
````

Linha 8894:
````javascript
totalGold = 0
````

Linha 8896:
````javascript
meta = (econ.propertiesCatalog||{})[k]
````

Linha 8897:
````javascript
days = Math.max(1, Math.ceil((Date.now() - (props[k].lastCollect||Date.now())) / (24*60*60*1000)))
````

Linha 8898:
````javascript
upkeep = (meta.upkeepPerDay||0) * days
````

Linha 8900:
````javascript
totalGold += meta.incomeGoldPerDay * days
````

Linha 8909:
````javascript
msg = `🏡 Coleta concluída! +${fmt(totalGold)} gold`
````

Linha 8910:
````javascript
msg += ` | Materiais: `+Object.entries(matsGain).map(([k,q])=>`${k} x${q}`).join(', ')
````

Linha 8917:
````javascript
text = '📚 Habilidades\n\n'
````

Linha 8919:
````javascript
sk = me.skills[s]
````

Linha 8920:
````javascript
text += `• ${s}: Nível ${sk.level} (${sk.xp}/${skillXpForNext(sk.level)})\n`
````

Linha 8926:
````javascript
show = sub==='desafiosemanal' ? me.weeklyChallenge : me.monthlyChallenge
````

Linha 8927:
````javascript
labels = { mine:'Minerações', work:'Trabalhos', fish:'Pescarias', explore:'Explorações', hunt:'Caçadas', crimeSuccess:'Crimes OK' }
````

Linha 8928:
````javascript
text = `🏅 Desafio ${sub==='desafiosemanal'?'Semanal':'Mensal'}\n\n`
````

Linha 8929:
````javascript
text += `• ${labels[t.type]||t.type}: ${t.progress||0}/${t.target}\n`
````

Linha 8930:
````javascript
text += `\nPrêmio: ${fmt(show.reward)} ${show.claimed?'(coletado)':''}`
````

Linha 8931:
````javascript
text += `\nUse: ${prefix}${sub} coletar`
````

Linha 8944:
````javascript
cd = me.cooldowns?.rob || 0
````

Linha 8946:
````javascript
target = getEcoUser(econ, mentioned)
````

Linha 8948:
````javascript
maxSteal = Math.min(target.wallet, 300)
````

Linha 8955:
````javascript
amt = 50 + Math.floor(Math.random() * Math.max(1, maxSteal-49))
````

Linha 8961:
````javascript
multa = 80 + Math.floor(Math.random()*121)
````

Linha 8962:
````javascript
pay = Math.min(me.wallet, multa)
````

Linha 8971:
````javascript
cd = me.cooldowns?.daily || 0
````

Linha 8972:
````javascript
now = Date.now()
````

Linha 9003:
````javascript
baseReward = 150
````

Linha 9004:
````javascript
streakBonus = Math.min(me.streak.count * 10, 300)
````

Linha 9005:
````javascript
totalReward = baseReward + streakBonus
````

Linha 9008:
````javascript
extraBonus = 0
````

Linha 9009:
````javascript
bonusMessage = ''
````

Linha 9011:
````javascript
extraBonus = 500
````

Linha 9012:
````javascript
bonusMessage = '\n🎉 *BÔNUS DE 7 DIAS:* +500!'
````

Linha 9017:
````javascript
extraBonus += 2000
````

Linha 9018:
````javascript
bonusMessage += '\n🏆 *BÔNUS DE 30 DIAS:* +2000!'
````

Linha 9021:
````javascript
finalReward = totalReward + extraBonus
````

Linha 9028:
````javascript
xpGain = 50 + (me.streak.count * 5)
````

Linha 9032:
````javascript
level = me.level || 1
````

Linha 9033:
````javascript
nextLevelXp = 100 * Math.pow(1.5, level - 1)
````

Linha 9043:
````javascript
text = `╭━━━⊱ 🎁 *RECOMPENSA DIÁRIA* ⊱━━━╮\n`
````

Linha 9044:
````javascript
text += `│\n`
````

Linha 9045:
````javascript
text += `│ 💰 Base: +${fmt(baseReward)}\n`
````

Linha 9046:
````javascript
text += `│ 🔥 Streak (${me.streak.count}x): +${fmt(streakBonus)}\n`
````

Linha 9048:
````javascript
text += `│ ✨ Bônus: +${fmt(extraBonus)}\n`
````

Linha 9050:
````javascript
text += `│ ━━━━━━━━━━━━━━\n`
````

Linha 9051:
````javascript
text += `│ 💵 Total: *${fmt(finalReward)}*\n`
````

Linha 9052:
````javascript
text += `│ ⚡ XP: +${xpGain}\n`
````

Linha 9053:
````javascript
text += `│\n`
````

Linha 9054:
````javascript
text += `│ 🔥 Sequência: *${me.streak.count} dia${me.streak.count !== 1 ? 's' : ''}*\n`
````

Linha 9055:
````javascript
text += `│ 🏆 Recorde: ${me.streak.record} dia${me.streak.record !== 1 ? 's' : ''}\n`
````

Linha 9056:
````javascript
text += `│\n`
````

Linha 9057:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━━━━━━━╯`
````

Linha 9060:
````javascript
text += bonusMessage
````

Linha 9064:
````javascript
text += `\n\n⚡ *LEVEL UP!* Agora você é level ${me.level}!`
````

Linha 9067:
````javascript
text += `\n\n💡 Volte amanhã para manter a sequência!`
````

Linha 9075:
````javascript
text = '⚔️ 🏆 *RANKING RPG* 🏆 ⚔️\n\n'
````

Linha 9078:
````javascript
medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i+1}.`
````

Linha 9079:
````javascript
text += `${medal} @${id.split('@')[0]} — 💰 ${fmt(total)}\n`
````

Linha 9082:
````javascript
text += `\n✨ Continue jogando para subir no rank!`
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

### Retorno de ensureEconomyDefaults — [start/dados/src/utils/database.js:1843](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1843>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1990:
````javascript
return changed;
````

Montagem dos retornos:

Linha 1844:
````javascript
changed = false
````

Linha 1857:
````javascript
changed = true
````

Linha 1871:
````javascript
changed=true
````

Linha 1915:
````javascript
changed = true
````

Linha 1919:
````javascript
changed = true
````

Linha 1932:
````javascript
changed = true
````

Linha 1936:
````javascript
changed = true
````

Linha 1943:
````javascript
changed = true
````

Linha 1956:
````javascript
changed = true
````

Linha 1962:
````javascript
changed = true
````

Linha 1986:
````javascript
changed = true
````

### Retorno de getEcoUser — [start/dados/src/utils/database.js:1433](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1433>)

### Retorno de ensureUserChallenge — [start/dados/src/utils/database.js:2007](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2007>)

### Retorno de applyShopBonuses — [start/dados/src/utils/database.js:1798](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1798>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1813:
````javascript
return { mineBonus, workBonus, bankCapacity, fishBonus, exploreBonus, huntBonus, forgeBonus };
````

Montagem dos retornos:

Linha 1800:
````javascript
shop = econ.shop || {}
````

Linha 1801:
````javascript
mineBonus = 0
````

Linha 1801:
````javascript
workBonus = 0
````

Linha 1801:
````javascript
bankCapacity = 10000
````

Linha 1801:
````javascript
fishBonus = 0
````

Linha 1801:
````javascript
exploreBonus = 0
````

Linha 1801:
````javascript
huntBonus = 0
````

Linha 1801:
````javascript
forgeBonus = 0
````

Linha 1804:
````javascript
eff = shop[key].effect || {}
````

Linha 1805:
````javascript
mineBonus += eff.mineBonus * qty
````

Linha 1806:
````javascript
workBonus += eff.workBonus * qty
````

Linha 1807:
````javascript
bankCapacity = bankCapacity + eff.bankCapacity * qty
````

Linha 1808:
````javascript
fishBonus += eff.fishBonus * qty
````

Linha 1809:
````javascript
exploreBonus += eff.exploreBonus * qty
````

Linha 1810:
````javascript
huntBonus += eff.huntBonus * qty
````

Linha 1811:
````javascript
forgeBonus += eff.forgeBonus * qty
````

### Retorno de saveEconomy — [start/dados/src/utils/database.js:1418](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1418>)

### Retorno de loadLevelingSafe — [start/dados/src/utils/database.js:2165](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2165>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 2172:
````javascript
return { ...DEFAULT_LEVELING_STRUCTURE };
````

Linha 2195:
````javascript
return data;
````

Linha 2198:
````javascript
return { ...DEFAULT_LEVELING_STRUCTURE };
````

Montagem dos retornos:

Linha 2167:
````javascript
data = loadJsonFileSafe(LEVELING_FILE, DEFAULT_LEVELING_STRUCTURE, DEFAULT_LEVELING_STRUCTURE)
````

### Retorno de getUserName — [start/dados/src/utils/helpers.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:451>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 452:
````javascript
return 'unknown';
````

### Retorno de ensureUserSkills — [start/dados/src/utils/database.js:2054](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2054>)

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

### Retorno de fmt — [start/dados/src/utils/database.js:1788](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1788>)

### Retorno de parseAmount — [start/dados/src/utils/database.js:1780](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1780>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1781:
````javascript
return NaN;
````

Linha 1783:
````javascript
return maxValue;
````

### Retorno de findKeyIgnoringAccents — [start/dados/src/utils/helpers.js:287](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:287>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 293:
````javascript
return searchKey;
````

Linha 294:
````javascript
return normalizedSearch;
````

Linha 299:
````javascript
return key;
````

Montagem dos retornos:

Linha 290:
````javascript
normalizedSearch = normalizeParam(searchKey)
````

### Retorno de normalizeParam — [start/dados/src/utils/helpers.js:265](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:265>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 266:
````javascript
return '';
````

### Retorno de getActivePickaxe — [start/dados/src/utils/database.js:1837](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1837>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1840:
````javascript
return pk;
````

Montagem dos retornos:

Linha 1838:
````javascript
pk = user.tools?.pickaxe
````

### Retorno de isChallengeCompleted — [start/dados/src/utils/database.js:2025](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2025>)

### Retorno de timeLeft — [start/dados/src/utils/database.js:1790](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1790>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1792:
````javascript
return '0s';
````

### Retorno de getSlot — [index.js:7997](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:7997>)

### Retorno de getSkillBonus — [start/dados/src/utils/database.js:2079](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2079>)

### Retorno de addSkillXP — [start/dados/src/utils/database.js:2065](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2065>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 2076:
````javascript
return leveled;
````

Montagem dos retornos:

Linha 2070:
````javascript
leveled = 0
````

### Retorno de updateChallenge — [start/dados/src/utils/database.js:2014](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2014>)

### Retorno de updatePeriodChallenge — [start/dados/src/utils/database.js:2120](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2120>)

### Retorno de giveMaterial — [start/dados/src/utils/database.js:1993](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1993>)

### Retorno de updateQuestProgress — [start/dados/src/utils/database.js:2031](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2031>)

### Retorno de skillXpForNext — [start/dados/src/utils/database.js:2061](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2061>)

### Retorno de ensureUserPeriodChallenges — [start/dados/src/utils/database.js:2114](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2114>)

### Retorno de isPeriodCompleted — [start/dados/src/utils/database.js:2133](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2133>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
7450: se (!isGroup)
7451: se (!groupData.modorpg)
7457: se (changedEconomy)
7462: se (['ranklevel','ranklvl','rankinglevel','levels','toplevels'].includes(sub))
7464: se (isGroup)
7465: se (!groupData.modorpg)
7469: se (groupUsers.length === 0)
7501: se (sub === 'resetrpg')
7502: se (!(isOwner && !isSubOwner && (sender === nmrdn || isBotSender)))
7505: se (scope.includes('all') || scope.includes('todos'))
7508: se (econ.users[p])
7513: se (!target)
7519: se (sub === 'perfilrpg')
7567: se (me.clan && econ.clans[me.clan])
7583: se (!me.family)
7593: se (activePair && activePair.partnerId)
7598: se (activePair.pair?.status === 'casamento')
7601: se (activePair.pair?.status === 'namoro')
7604: se (activePair.pair?.status === 'brincadeira')
7646: se (relationshipEmoji)
7668: se (sub === 'carteira')
7680: se (sub === 'banco')
7690: se (sub === 'depositar' || sub === 'dep')
7692: se (!isFinite(amount) || amount <= 0)
7693: se (amount > me.wallet)
7696: se (space <= 0)
7709: se (sub === 'sacar' || sub === 'saque')
7711: se (!isFinite(amount) || amount <= 0)
7712: se (amount > me.bank)
7731: se (sub === 'transferir' || sub === 'pix')
7732: se (!mentioned)
7744: se (!isFinite(amount) || amount <= 0)
7748: se (totalNeeded > me.wallet)
7750: se (mentioned === sender)
7764: se (sub === 'loja' || sub === 'lojarps')
7766: se (items.length === 0)
7774: se (sub === 'comprar' || sub === 'buy')
7776: se (!rawKey)
7789: se (!it)
7790: se (me.wallet < it.price)
7793: se (it.type === 'tool' && it.toolType === 'pickaxe')
7819: se (sub === 'inventario' || sub === 'inv')
7822: se (entries.length>0)
7834: se (pk)
7846: se (sub === 'materiais')
7849: se (keys.length===0)
7855: se (sub === 'precos' || sub === 'preços')
7861: se (Object.keys(r).length>0)
7873: se (sub === 'vender')
7875: se (!matKey)
7888: se (!price)
7890: se (have<=0)
7893: se (!isFinite(qty) || qty<=0)
7905: se (sub === 'reparar')
7907: se (!pk)
7915: se (kits<=0)
7939: se (sub === 'desafio')
7942: se ((args[0]||'').toLowerCase()==='coletar')
7943: se (ch.claimed)
7944: se (!isChallengeCompleted(me))
7963: se (ch.claimed)
7965: se (isChallengeCompleted(me) && !ch.claimed)
7969: se (sub === 'apostar' || sub === 'bet')
7971: se (Date.now() < cdBet)
7973: se (!isFinite(amount) || amount <= 0)
7974: se (amount > me.wallet)
7977: se (win)
7988: se (sub === 'slots')
7990: se (Date.now() < cdSlots)
7992: se (!isFinite(amount) || amount <= 0)
7993: se (amount > me.wallet)
8005: se (rand <= 0)
8012: se (r[0]===r[1] && r[1]===r[2])
8013: se (r[0]===r[1] || r[1]===r[2] || r[0]===r[2])
8025: se (mult > 1)
8042: se (sub === 'vagas')
8045: se (!jobs || Object.keys(jobs).length === 0)
8061: se (sub === 'emprego')
8063: se (!rawKey)
8085: se (!job)
8088: se (!econ.jobCatalog || Object.keys(econ.jobCatalog).length === 0)
8104: se (sub === 'demitir')
8116: se (sub === 'pescar' || sub === 'fish')
8117: se (Date.now()<cd)
8130: se (!me.stats)
8139: se (bonus > 0)
8149: se (sub === 'explorar' || sub === 'explore')
8151: se (Date.now()<cd)
8162: se (!me.stats)
8168: se (Math.random() < 0.6)
8169: se (Math.random() < 0.3)
8170: se (Math.random() < 0.4)
8171: se (Math.random() < 0.2)
8180: se (bonus > 0)
8183: se (Object.keys(matsGain).length > 0)
8192: se (sub === 'cacar' || sub === 'caçar' || sub === 'hunt')
8193: se (Date.now()<cd)
8207: se (Math.random() < 0.5)
8216: se (bonus > 0)
8220: se (Object.keys(huntMats).length > 0)
8229: se (sub === 'forjar' || sub === 'forge')
8230: se (!me.materials)
8231: se (!me.inventory)
8234: se (!rawCraftKey)
8240: se (Object.keys(recipes).length === 0)
8246: se (!item)
8251: se (recipe.requires && Object.keys(recipe.requires).length > 0)
8266: se (craftKey && (econ.recipes||{})[craftKey])
8271: se ((me.materials?.[mk]||0) < mq)
8275: se (me.wallet < goldCost)
8280: se (item?.type==='tool' && item.toolType==='pickaxe')
8291: se (Date.now()<cd)
8292: se (me.wallet < cost)
8295: se (success)
8306: se (sub === 'crime')
8308: se (Date.now()<cd)
8310: se (success)
8320: se (!me.stats)
8347: se (sub === 'receitas')
8349: se (!econ.cookingRecipes)
8377: se (sub === 'cozinhar' || sub === 'cook')
8381: se (!econ.cookingRecipes)
8394: se (!recipeKey)
8399: se (!recipe)
8405: se (Date.now() < cd)
8410: se (me.wallet < recipe.gold)
8417: se ((me.ingredients[ing] || 0) < qty)
8449: se (sub === 'plantacao' || sub === 'plantação' || sub === 'horta')
8456: se (me.farm.plots.length === 0)
8466: se (isReady)
8484: se (sub === 'plantar' || sub === 'plant' || sub === 'farm')
8488: se (!econ.seeds)
8504: se (!seedKey)
8521: se (!seed)
8529: se (me.farm.plots.length >= me.farm.maxPlots)
8534: se (me.wallet < seed.cost)
8558: se (sub === 'colher' || sub === 'harvest')
8561: se (me.farm.plots.length === 0)
8568: se (readyPlots.length === 0)
8581: se (seed && seed.yield)
8609: se (sub === 'ingredientes')
8613: se (entries.length === 0)
8625: se (sub === 'comer' || sub === 'eat')
8630: se (!foodKey)
8632: se (entries.length === 0)
8639: se (recipe)
8650: se (!me.cookedFood[foodKey] || me.cookedFood[foodKey] <= 0)
8655: se (!recipe)
8673: se (sub === 'vendercomida')
8678: se (!foodKey)
8684: se (!me.cookedFood[foodKey] || me.cookedFood[foodKey] < qty)
8689: se (!recipe)
8702: se (sub === 'sementes')
8704: se (!econ.seeds)
8732: se (sub === 'minerar' || sub === 'mine')
8734: se (Date.now() < cd)
8736: se (!pk)
8747: se (pk.tier==='ferro' || pk.tier==='diamante')
8751: se (pk.tier==='diamante')
8755: se (Math.random()<0.1)
8757: se (mq>0)
8764: se (!me.stats)
8773: se (sub === 'trabalhar' || sub === 'work')
8775: se (Date.now() < cd)
8784: se (!me.stats)
8792: se (sub === 'mercado')
8794: se (items.length===0)
8801: se (sub === 'listar')
8804: se (!['item','mat','material'].includes(kind))
8806: se (!isFinite(qty)||qty<=0||!isFinite(price)||price<=0)
8807: se (kind==='item')
8809: se ((me.inventory?.[key]||0) < qty)
8817: se ((me.materials?.[mat]||0) < qty)
8825: se (sub === 'meusanuncios' || sub === 'meusan')
8827: se (mine.length===0)
8832: se (sub === 'cancelar')
8833: se (!isFinite(id))
8835: se (idx<0)
8837: se (ofr.seller!==sender)
8839: se (ofr.type==='item')
8843: se (sub === 'comprarmercado' || sub === 'cmerc')
8844: se (!isFinite(id))
8846: se (!ofr)
8847: se (ofr.seller===sender)
8849: se (me.wallet < ofr.price)
8853: se (ofr.type==='item')
8860: se (sub === 'propriedades')
8871: se (owned.length>0)
8881: se (sub === 'comprarpropriedade' || sub === 'cprop')
8882: se (!key)
8883: se (!prop)
8884: se (me.properties?.[key]?.owned)
8885: se (me.wallet < prop.price)
8891: se (sub === 'coletarpropriedades' || sub === 'cprops')
8893: se (keys.length===0)
8896: se (!meta)
8898: se (me.wallet < upkeep)
8900: se (meta.incomeGoldPerDay)
8901: se (meta.incomeMaterialsPerDay)
8910: se (Object.keys(matsGain).length>0)
8915: se (sub === 'habilidades')
8924: se (sub === 'desafiosemanal' || sub === 'desafiomensal')
8931: se (isPeriodCompleted(show) && !show.claimed)
8932: se ((args[0]||'').toLowerCase()==='coletar')
8933: se (show.claimed)
8934: se (!isPeriodCompleted(show))
8941: se (sub === 'assaltar' || sub === 'roubar')
8942: se (!mentioned)
8943: se (mentioned === sender)
8945: se (Date.now() < cd)
8949: se (maxSteal <= 0)
8954: se (chance < 0.5)
8970: se (sub === 'diario' || sub === 'daily')
8974: se (now < cd)
8979: se (!me.streak)
8988: se (timeSinceLastClaim <= twoDaysMs && timeSinceLastClaim >= oneDayMs)
8990: se (timeSinceLastClaim > twoDaysMs)
8998: se (me.streak.count > me.streak.record)
9010: se (me.streak.count % 7 === 0)
9016: se (me.streak.count % 30 === 0)
9047: se (extraBonus > 0)
9059: se (bonusMessage)
9063: se (leveledUp)
9072: se (sub === 'toprpg')
9074: se (arr.length===0)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
7714: taxa = Math.floor(amount * 0.05)
7746: taxa = Math.floor(amount * 0.15)
7887: price = (econ.materialsPrices||{})[matKey]
8274: goldCost = rec.gold || 0
8292: cost = 150
8805: price = parseInt(args[3])
8848: tax = Math.floor(ofr.price * 0.05)
8947: chance = Math.random()
9003: baseReward = 150
9005: totalReward = baseReward + streakBonus
9021: finalReward = totalReward + extraBonus
````
**Precedência Pokémon:** `!farm` passam primeiro pelo roteador Pokémon; o significado pode depender de ModoPoke ou retornar ao switch. Ver [rotas](../ROTAS-POKEMON.md).

Barreiras locais de papel/contexto:

index.js:7450
````javascript
if (!isGroup) return reply('⚔️ Os comandos RPG funcionam apenas em grupos.');
````

index.js:7464
````javascript
if (isGroup) {
            if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
            const levelingData = loadLevelingSafe();
            const userEntries = Object.entries(levelingData.users || {});
            const groupUsers = userEntries.filter(([id, data]) => AllgroupMembers.includes(id));
            if (groupUsers.length === 0) return reply('📊 Nenhum usuário do grupo encontrado no sistema de levels.');

            const sortedUsers = groupUsers
              .map(([id, userData]) => ({ id, level: userData?.level || 1, xp: userData?.xp || 0, messages: userData?.messages || 0, commands: userData?.commands || 0, patent: userData?.patent || 'Iniciante' }))
              .sort((a, b) => (b.level !== a.level ? b.level - a.level : b.xp - a.xp))
              .slice(0, 15);

            let text = '🏆 *RANKING DE LEVELS DO GRUPO* 🏆\n\n';
            const mentions = [];
            sortedUsers.forEach((user, i) => {
              const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i+1}.`;
              const userName = user.id.split('@')[0];
              const xpNeeded = (user.level * 100) - (user.level - 1) * 100;
              const progress = user.xp > 0 ? ` (${user.xp}/${xpNeeded} XP)` : '';
              text += `${medal} @${userName} — *Level ${user.level}*${progress}\n`;
              text += `   🏅 ${user.patent} | 💬 ${user.messages} msgs | ⚡ ${user.commands} cmds\n`;
              mentions.push(user.id);
            });
            text += '\n✨ Continue jogando e interagindo para subir no ranking!';
            return reply(text, { mentions });
          }
````

index.js:7502
````javascript
if (!(isOwner && !isSubOwner && (sender === nmrdn || isBotSender))) return reply('Apenas o Dono principal pode resetar usuários.');
````

**Local:** [index.js:7364](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:7364>) até linha 9089.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'perfilrpg':
      case 'carteira':
      case 'banco':
      case 'depositar':
      case 'dep':
      case 'sacar':
      case 'saque':
      case 'transferir':
      case 'pix':
      case 'loja':
      case 'lojarps':
      case 'comprar':
      case 'buy':
  case 'inventario':
  case 'inv':
  case 'apostar':
  case 'bet':
  case 'slots':
      case 'minerar':
      case 'mine':
      case 'trabalhar':
      case 'work':
  case 'emprego':
  case 'vagas':
  case 'demitir':
  case 'pescar':
  case 'fish':
  case 'explorar':
  case 'explore':
  case 'cacar':
  case 'caçar':
  case 'hunt':
  case 'mercado':
  case 'listar':
  case 'comprarmercado':
  case 'cmerc':
  case 'meusanuncios':
  case 'meusan':
  case 'cancelar':
  case 'propriedades':
  case 'comprarpropriedade':
  case 'cprop':
  case 'coletarpropriedades':
  case 'cprops':
  case 'habilidades':
  case 'desafiosemanal':
  case 'desafiomensal':
  case 'materiais':
  case 'precos':
  case 'preços':
  case 'vender':
  case 'reparar':
  case 'desafio':
  case 'forjar':
  case 'forge':
  case 'crime':
      case 'assaltar':
      case 'roubar':
      case 'cozinhar':
      case 'cook':
      case 'receitas':
      case 'plantar':
      case 'cultivar':
      case 'plant':
      case 'farm':
      case 'colher':
      case 'coletar':
      case 'harvest':
      case 'plantacao':
      case 'plantação':
      case 'horta':
      case 'comer':
      case 'eat':
      case 'vendercomida':
      case 'ingredientes':
      case 'sementes':
      case 'toprpg':
      case 'ranklevel':
      case 'ranklvl':
      case 'rankinglevel':
      case 'levels':
      case 'toplevels':
      case 'diario':
      case 'daily':
      case 'resetrpg':
      {
        if (!isGroup) return reply('⚔️ Os comandos RPG funcionam apenas em grupos.');
  if (!groupData.modorpg) return reply(`⚔️ *Modo RPG desativado!*\n\n🔒 Este recurso está disponível apenas quando o Modo RPG está ativado.\n🔐 *Administradores* podem ativar com: ${prefix}modorpg\n\n💡 Use ${prefix}menurpg para ver todos os comandos!`);
    const econ = loadEconomy();
    const changedEconomy = ensureEconomyDefaults(econ);
  const me = getEcoUser(econ, sender);
  ensureUserChallenge(me);
  const { mineBonus, workBonus, bankCapacity, fishBonus, exploreBonus, huntBonus, forgeBonus } = applyShopBonuses(me, econ);
  if (changedEconomy) saveEconomy(econ);

        const sub = command;
        const args = q ? q.trim().toLowerCase().split(/\s+/) : [];
        // Tratamento especial para ranklevel/ranklvl/levels etc.
        if (['ranklevel','ranklvl','rankinglevel','levels','toplevels'].includes(sub)) {
          // Se estiver em grupo, usamos o ranking do grupo (RPG)
          if (isGroup) {
            if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
            const levelingData = loadLevelingSafe();
            const userEntries = Object.entries(levelingData.users || {});
            const groupUsers = userEntries.filter(([id, data]) => AllgroupMembers.includes(id));
            if (groupUsers.length === 0) return reply('📊 Nenhum usuário do grupo encontrado no sistema de levels.');

            const sortedUsers = groupUsers
              .map(([id, userData]) => ({ id, level: userData?.level || 1, xp: userData?.xp || 0, messages: userData?.messages || 0, commands: userData?.commands || 0, patent: userData?.patent || 'Iniciante' }))
              .sort((a, b) => (b.level !== a.level ? b.level - a.level : b.xp - a.xp))
              .slice(0, 15);

            let text = '🏆 *RANKING DE LEVELS DO GRUPO* 🏆\n\n';
            const mentions = [];
            sortedUsers.forEach((user, i) => {
              const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i+1}.`;
              const userName = user.id.split('@')[0];
              const xpNeeded = (user.level * 100) - (user.level - 1) * 100;
              const progress = user.xp > 0 ? ` (${user.xp}/${xpNeeded} XP)` : '';
              text += `${medal} @${userName} — *Level ${user.level}*${progress}\n`;
              text += `   🏅 ${user.patent} | 💬 ${user.messages} msgs | ⚡ ${user.commands} cmds\n`;
              mentions.push(user.id);
            });
            text += '\n✨ Continue jogando e interagindo para subir no ranking!';
            return reply(text, { mentions });
          }

          // Se não for grupo, serve como ranking global
          const levelingDataRank = loadLevelingSafe();
          const sortedUsers = Object.entries(levelingDataRank.users || {}).sort((a,b)=> (b[1]?.level || 1) - (a[1]?.level || 1) || (b[1]?.xp || 0) - (a[1]?.xp || 0) ).slice(0, 15);
          let rankMessage = '🏆 *Ranking Global de Níveis*\n\n';
          const mentionsG = [];
          sortedUsers.forEach(([userId,data],index)=>{ rankMessage += `${index+1}. @${getUserName(userId)} - Nível ${data?.level || 1} (XP: ${data?.xp || 0})\n`; mentionsG.push(userId); });
          return reply(rankMessage, { mentions: mentionsG });
        }
        const mentioned = (menc_jid2 && menc_jid2[0]) || (q.includes('@') ? q.split(' ')[0].replace('@','') : null);

        if (sub === 'resetrpg') {
          if (!(isOwner && !isSubOwner && (sender === nmrdn || isBotSender))) return reply('Apenas o Dono principal pode resetar usuários.');
          const target = (menc_jid2 && menc_jid2[0]) || null;
          const scope = (q||'').toLowerCase();
          if (scope.includes('all') || scope.includes('todos')) {
            let count = 0;
            for (const p of (AllgroupMembers||[])) {
              if (econ.users[p]) { delete econ.users[p]; count++; }
            }
            saveEconomy(econ);
            return reply(`✅ Resetado os dados RPG de ${count} membros do grupo.`);
          }
          if (!target) return reply('Marque um usuário para resetar ou use "all".');
          delete econ.users[target];
          saveEconomy(econ);
          return reply(`✅ Dados RPG resetados para @${getUserName(target)}.`, { mentions:[target] });
        }

        if (sub === 'perfilrpg') {
          // Perfil completo do RPG
          const total = (me.wallet||0) + (me.bank||0);
          const level = me.level || 1;
          const exp = me.exp || 0;
          const nextLevelXp = 100 * Math.pow(1.5, level - 1);
          const expProgress = `${exp}/${Math.floor(nextLevelXp)}`;
          const expPercent = Math.min(100, Math.floor((exp / nextLevelXp) * 100));
          
          // Skills
          ensureUserSkills(me);
          const topSkills = SKILL_LIST.map(sk => ({ name: sk, level: me.skills[sk]?.level || 1 }))
            .sort((a,b) => b.level - a.level).slice(0, 3);
          
          // Estatísticas gerais
          const battlesWon = me.battlesWon || 0;
          const battlesLost = me.battlesLost || 0;
          const totalBattles = battlesWon + battlesLost;
          const winRate = totalBattles > 0 ? Math.floor((battlesWon / totalBattles) * 100) : 0;
          
          const achievements = Object.keys(me.achievements || {}).length;
          const pets = (me.pets || []).length;
          const premiumItems = Object.keys(me.premiumItems || {}).length;
          
          // Progresso de prestige
          const prestigeLevel = me.prestige?.level || 0;
          const prestigeMultiplier = me.prestige?.bonusMultiplier || 1;
          
          // Reputação
          const reputation = me.reputation?.points || 0;
          const karma = me.reputation?.karma || 0;
          
          // Streak diário
          const streak = me.streak?.count || 0;
          
          // Classe
          const classes = {
            'guerreiro': { emoji: '⚔️', name: 'Guerreiro' },
            'mago': { emoji: '🧙', name: 'Mago' },
            'arqueiro': { emoji: '🏹', name: 'Arqueiro' },
            'curandeiro': { emoji: '💚', name: 'Curandeiro' },
            'ladino': { emoji: '🗡️', name: 'Ladino' },
            'paladino': { emoji: '🛡️', name: 'Paladino' }
          };
          const classeInfo = me.classe ? `${classes[me.classe]?.emoji} ${classes[me.classe]?.name}` : 'Nenhuma';
          
          // Clã
          let clanInfo = 'Nenhum';
          if (me.clan && econ.clans[me.clan]) {
            const myClan = econ.clans[me.clan];
            clanInfo = myClan.name || 'Sem nome';
          }
          
          // Casa
          const casas = {
            'barraca': { emoji: '⛺', name: 'Barraca' },
            'cabana': { emoji: '🏚️', name: 'Cabana' },
            'casa': { emoji: '🏠', name: 'Casa' },
            'mansao': { emoji: '🏰', name: 'Mansão' },
            'castelo': { emoji: '🏯', name: 'Castelo' }
          };
          const houseInfo = me.house?.type ? `${casas[me.house.type]?.emoji || ''} ${casas[me.house.type]?.name || me.house.type}` : 'Nenhuma';
          
          // Família e Relacionamento
          if (!me.family) me.family = { spouse: null, children: [], parents: [], siblings: [] };
          const familyChildren = (me.family.children || []).length;
          
          // Buscar relacionamento ativo do sistema de relacionamentos
          let familySpouse = 'Solteiro(a)';
          let relationshipType = '';
          let relationshipEmoji = '';
          const mentions = [];
          
          const activePair = relationshipManager.getActivePairForUser(sender);
          if (activePair && activePair.partnerId) {
            familySpouse = `@${activePair.partnerId.split('@')[0]}`;
            mentions.push(activePair.partnerId);
            
            // Determinar tipo de relacionamento
            if (activePair.pair?.status === 'casamento') {
              relationshipType = 'Casado(a)';
              relationshipEmoji = '💍';
            } else if (activePair.pair?.status === 'namoro') {
              relationshipType = 'Namorando';
              relationshipEmoji = '💞';
            } else if (activePair.pair?.status === 'brincadeira') {
              relationshipType = 'Brincadeira';
              relationshipEmoji = '🎈';
            }
          }
          
          let text = `╭━━━⊱ ⚔️ *PERFIL RPG* ⚔️ ⊱━━━╮\n`;
          text += `│ ${pushname}\n`;
          text += `╰━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          
          text += `📊 *NÍVEL & EXPERIÊNCIA*\n`;
          text += `├ Level: ${level}\n`;
          text += `├ XP: ${expProgress} (${expPercent}%)\n`;
          text += `├ Prestige: ${prestigeLevel}x (${prestigeMultiplier.toFixed(2)}x)\n`;
          text += `└ Streak: ${streak} dia${streak !== 1 ? 's' : ''}\n\n`;
          
          text += `💰 *FINANÇAS*\n`;
          text += `├ Carteira: ${fmt(me.wallet)}\n`;
          text += `├ Banco: ${fmt(me.bank)}\n`;
          text += `├ Total: ${fmt(total)}\n`;
          text += `└ Emprego: ${me.job ? econ.jobCatalog[me.job]?.name || me.job : 'Desempregado(a)'}\n\n`;
          
          text += `🎭 *PERSONALIZAÇÃO*\n`;
          text += `├ Classe: ${classeInfo}\n`;
          text += `├ Clã: ${clanInfo}\n`;
          text += `└ Casa: ${houseInfo}\n\n`;
          
          text += `⚔️ *COMBATE*\n`;
          text += `├ Vitórias: ${battlesWon}\n`;
          text += `├ Derrotas: ${battlesLost}\n`;
          text += `├ Win Rate: ${winRate}%\n`;
          text += `└ Poder: ${me.power || 100}\n\n`;
          
          text += `🛠️ *HABILIDADES (TOP 3)*\n`;
          topSkills.forEach((sk, i) => {
            const prefixChar = i === topSkills.length - 1 ? '└' : '├';
            const skillName = sk.name.charAt(0).toUpperCase() + sk.name.slice(1);
            text += `${prefixChar} ${skillName}: Lv.${sk.level}\n`;
          });
          text += `\n`;
          
          text += `👨‍👩‍👧‍👦 *FAMÍLIA & RELACIONAMENTO*\n`;
          if (relationshipEmoji) {
            text += `├ ${relationshipEmoji} Status: ${relationshipType}\n`;
            text += `├ Parceiro(a): ${familySpouse}\n`;
          } else {
            text += `├ 💔 Status: Solteiro(a)\n`;
          }
          text += `└ Filhos: ${familyChildren}\n\n`;
          
          text += `🏆 *COLECIONÁVEIS*\n`;
          text += `├ Conquistas: ${achievements}\n`;
          text += `├ Pets: ${pets}\n`;
          text += `└ Itens Premium: ${premiumItems}\n\n`;
          
          text += `⭐ *REPUTAÇÃO*\n`;
          text += `├ Pontos: ${reputation}\n`;
          text += `└ Karma: ${karma}\n\n`;
          
          text += `💎 Use ${prefix}meustats para ver estatísticas detalhadas`;
          
          return reply(text, mentions.length > 0 ? { mentions } : undefined);
        }
        
        if (sub === 'carteira') {
          const total = (me.wallet||0) + (me.bank||0);
          return reply(`╭━━━⊱ 👤 *PERFIL FINANCEIRO* 👤 ⊱━━━╮
│
│ � *Carteira:* ${fmt(me.wallet)}
│ 🏦 *Banco:* ${fmt(me.bank)}
│ � *Total:* ${fmt(total)}
│
│ 💼 *Emprego:* ${me.job ? econ.jobCatalog[me.job]?.name || me.job : 'Desempregado(a)'}
│
╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`);
        }
        if (sub === 'banco') {
          const cap = isFinite(bankCapacity) ? bankCapacity : '∞';
          return reply(`╭━━━⊱ 🏦 *BANCO* 🏦 ⊱━━━╮
│
│ 💰 *Saldo:* ${fmt(me.bank)}
│ 📦 *Capacidade:* ${cap === '∞' ? 'Ilimitada' : fmt(cap)}
│
╰━━━━━━━━━━━━━━━━━━━━━╯`);
        }

        if (sub === 'depositar' || sub === 'dep') {
          const amount = parseAmount(q.split(' ')[0], me.wallet);
          if (!isFinite(amount) || amount <= 0) return reply('❌ Informe um valor válido (ou "all").');
          if (amount > me.wallet) return reply('❌ Você não tem tudo isso na carteira.');
          const cap = isFinite(bankCapacity) ? bankCapacity : Infinity;
          const space = cap - me.bank;
          if (space <= 0) return reply('⚠️ Seu banco está cheio. Compre um Cofre na loja para aumentar a capacidade.');
          const toDep = Math.min(amount, space);
          me.wallet -= toDep; me.bank += toDep;
          saveEconomy(econ);
          return reply(`╭━━━⊱ 💰 *DEPÓSITO* 💰 ⊱━━━╮
│
│ ✅ Depositado: ${fmt(toDep)}
│
│ 🏦 Banco: ${fmt(me.bank)}
│ 💼 Carteira: ${fmt(me.wallet)}
│
╰━━━━━━━━━━━━━━━━━━━━━╯`);
        }
        if (sub === 'sacar' || sub === 'saque') {
          const amount = parseAmount(q.split(' ')[0], me.bank);
          if (!isFinite(amount) || amount <= 0) return reply('❌ Informe um valor válido (ou "all").');
          if (amount > me.bank) return reply('❌ Saldo insuficiente no banco.');
          // TAXA DE SAQUE: 5%
          const taxa = Math.floor(amount * 0.05);
          const received = amount - taxa;
          me.bank -= amount; 
          me.wallet += received;
          saveEconomy(econ);
          return reply(`╭━━━⊱ 💳 *SAQUE* 💳 ⊱━━━╮
│
│ 💰 Valor sacado: ${fmt(amount)}
│ 💸 Taxa (5%): ${fmt(taxa)}
│ ✅ Recebido: ${fmt(received)}
│
│ 🏦 Banco: ${fmt(me.bank)}
│ 💼 Carteira: ${fmt(me.wallet)}
│
╰━━━━━━━━━━━━━━━━━━━━━╯`);
        }

        if (sub === 'transferir' || sub === 'pix') {
          if (!mentioned) return reply(`╭━━━⊱ 💸 *TRANSFERÊNCIA* 💸 ⊱━━━╮
│
│ 👥 Marque um usuário e informe
│    o valor a transferir
│
│ ⚠️ *Taxa de transferência: 15%*
│
│ 📝 *Exemplo:*
│ ${prefix}${sub} @user 100
│
╰━━━━━━━━━━━━━━━━━━━━━━━╯`);
          const amount = parseAmount(args.slice(-1)[0], me.wallet);
          if (!isFinite(amount) || amount <= 0) return reply('❌ Informe um valor válido.');
          // TAXA DE TRANSFERÊNCIA: 15%
          const taxa = Math.floor(amount * 0.15);
          const totalNeeded = amount + taxa;
          if (totalNeeded > me.wallet) return reply(`❌ Você não tem saldo suficiente.\n💰 Valor: ${fmt(amount)}\n💸 Taxa (15%): ${fmt(taxa)}\n📊 Total necessário: ${fmt(totalNeeded)}\n💼 Seu saldo: ${fmt(me.wallet)}`);
          const other = getEcoUser(econ, mentioned);
          if (mentioned === sender) return reply('❌ Você não pode transferir para si mesmo.');
          me.wallet -= totalNeeded; // Desconta valor + taxa
          other.wallet += amount; // Destinatário recebe valor sem taxa
          saveEconomy(econ);
          return reply(`╭━━━⊱ ✅ *TRANSFERÊNCIA* ✅ ⊱━━━╮
│
│ 💸 Transferido: ${fmt(amount)}
│ 💰 Taxa (15%): ${fmt(taxa)}
│ 📊 Total debitado: ${fmt(totalNeeded)}
│ 👤 Para: @${getUserName(mentioned)}
│
╰━━━━━━━━━━━━━━━━━━━━━━━━╯`, { mentions:[mentioned] });
        }

        if (sub === 'loja' || sub === 'lojarps') {
          const items = Object.entries(econ.shop||{});
          if (items.length === 0) return reply('❌ A loja está vazia no momento.');
          let text = '╭━━━⊱ 🛍️ *LOJA DE ITENS* 🛍️ ⊱━━━╮\n│\n';
          for (const [k, it] of items) {
            text += `│ 🔹 *${k}*\n│   ${it.name} — ${fmt(it.price)}\n│\n`;
          }
          text += `╰━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n💡 Compre com: ${prefix}comprar <item>`;
          return reply(text);
        }
        if (sub === 'comprar' || sub === 'buy') {
          const rawKey = (args[0]||'');
          if (!rawKey) return reply(`╭━━━⊱ 🛒 *COMPRAR* 🛒 ⊱━━━╮
│
│ ❌ Informe o item desejado
│
│ 📝 *Exemplo:*
│ ${prefix}comprar pickaxe_bronze
│
│ 🛍️ Ver loja: ${prefix}loja
│
╰━━━━━━━━━━━━━━━━━━━━╯`);
          // Normaliza a busca do item ignorando acentos e underscores
          const key = findKeyIgnoringAccents(econ.shop || {}, rawKey) || normalizeParam(rawKey).replace(/\s+/g, '_');
          const it = (econ.shop||{})[key];
          if (!it) return reply(`❌ Item não encontrado.\n\n🛍️ Veja a loja com ${prefix}loja`);
          if (me.wallet < it.price) return reply('❌ Saldo insuficiente na carteira.');
          me.wallet -= it.price;
          // Se for ferramenta (picareta), equipa automaticamente
          if (it.type === 'tool' && it.toolType === 'pickaxe') {
            me.tools = me.tools || {};
            me.tools.pickaxe = { tier: it.tier, dur: it.durability, max: it.durability, key };
            saveEconomy(econ);
            return reply(`╭━━━⊱ ✅ *COMPRA* ✅ ⊱━━━╮
│
│ 🛠️ Você comprou e equipou:
│ ${it.name}
│
│ ⚙️ Durabilidade: ${it.durability}
│
╰━━━━━━━━━━━━━━━━━━━━╯`);
          }
          // Caso contrário, vai para o inventário
          me.inventory[key] = (me.inventory[key]||0)+1;
          saveEconomy(econ);
          return reply(`╭━━━⊱ ✅ *COMPRA* ✅ ⊱━━━╮
│
│ 🎒 Você comprou:
│ ${it.name}
│
│ 💰 Preço: ${fmt(it.price)}
│
╰━━━━━━━━━━━━━━━━━━━━╯`);
        }

        if (sub === 'inventario' || sub === 'inv') {
          const entries = Object.entries(me.inventory||{}).filter(([,q])=>q>0);
          let text = '╭━━━⊱ 🎒 *INVENTÁRIO* 🎒 ⊱━━━╮\n│\n';
          if (entries.length>0) {
            for (const [k,q] of entries) {
              const it = (econ.shop||{})[k];
              text += `│ 📦 ${it?.name || k} x${q}\n`;
            }
          } else {
            text += '│ 📭 (vazio)\n';
          }
          text += '│\n';
          // Ferramentas
          const pk = me.tools?.pickaxe;
          text += '╠━━━⊱ 🛠️ *FERRAMENTAS* 🛠️ ⊱━━━╣\n│\n';
          if (pk) {
            const tierName = pk.tier || 'desconhecida';
            const dur = pk.dur ?? 0; const max = pk.max ?? (pk.tier==='bronze'?20:pk.tier==='ferro'?60:pk.tier==='diamante'?150:0);
            text += `│ ⛏️ Picareta ${tierName}\n│    Durabilidade: ${dur}/${max}\n`;
          } else {
            text += '│ ⛏️ Picareta — nenhuma\n';
          }
          text += '│\n╰━━━━━━━━━━━━━━━━━━━━━━━━╯';
          return reply(text);
        }

        // Materiais e preços
        if (sub === 'materiais') {
          const mats = me.materials || {};
          const keys = Object.keys(mats).filter(k=>mats[k]>0);
          if (keys.length===0) return reply('╭━━━⊱ ⛏️ *MATERIAIS* ⛏️ ⊱━━━╮\n│\n│ 📭 Você não possui materiais\n│\n│ ⛏️ Mine para coletar!\n│ Use: '+prefix+'minerar\n│\n╰━━━━━━━━━━━━━━━━━━━━━━╯');
          let text = '╭━━━⊱ ⛏️ *MATERIAIS* ⛏️ ⊱━━━╮\n│\n';
          for (const k of keys) text += `│ 💎 ${k}: ${mats[k]}\n`;
          text += '│\n╰━━━━━━━━━━━━━━━━━━━━━━╯';
          return reply(text);
        }
        if (sub === 'precos' || sub === 'preços') {
          const mp = econ.materialsPrices || {};
          let text = '╭━━━⊱ 💱 *PREÇOS* 💱 ⊱━━━╮\n│\n│ 💎 *MATERIAIS (unidade)*\n│\n';
          for (const [k,v] of Object.entries(mp)) text += `│ 🔸 ${k}: ${fmt(v)}\n`;
          // Receitas básicas
          const r = econ.recipes || {};
          if (Object.keys(r).length>0) {
            text += '│\n│ 📜 *RECEITAS*\n│\n';
            for (const [key,rec] of Object.entries(r)) {
              const shopItem = econ.shop?.[key];
              const name = shopItem?.name || key;
              const req = Object.entries(rec.requires||{}).map(([mk,mq])=>`${mk} x${mq}`).join(', ');
              text += `│ 🔨 ${name}\n│    ${req} + ${fmt(rec.gold||0)}\n`;
            }
          }
          text += '│\n╰━━━━━━━━━━━━━━━━━━━━━━━━╯';
          return reply(text);
        }
        if (sub === 'vender') {
          const matKey = (args[0]||'').toLowerCase();
          if (!matKey) return reply(`╭━━━⊱ 💰 *VENDER MATERIAIS* 💰 ⊱━━━╮
│
│ 📝 *Uso:*
│ ${prefix}vender <material> <qtd|all>
│
│ 💡 *Exemplo:*
│ ${prefix}vender ferro 10
│ ${prefix}vender ouro all
│
│ 💱 Ver preços: ${prefix}precos
│
╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`);
          const price = (econ.materialsPrices||{})[matKey];
          if (!price) return reply(`❌ Material inválido.\n\n💱 Veja preços com ${prefix}precos`);
          const have = me.materials?.[matKey] || 0;
          if (have<=0) return reply('❌ Você não possui esse material.');
          const qtyArg = args[1]||'all';
          const qty = ['all','tudo','max'].includes((qtyArg||'').toLowerCase()) ? have : parseAmount(qtyArg, have);
          if (!isFinite(qty) || qty<=0) return reply('❌ Quantidade inválida.');
          const gain = qty * price;
          me.materials[matKey] = have - qty;
          me.wallet += gain;
          saveEconomy(econ);
          return reply(`╭━━━⊱ ✅ *VENDA* ✅ ⊱━━━╮
│
│ � Vendeu: ${qty}x ${matKey}
│ 💰 Ganhou: ${fmt(gain)}
│
╰━━━━━━━━━━━━━━━━━━━━━╯`);
        }
        if (sub === 'reparar') {
          const pk = getActivePickaxe(me) || me.tools?.pickaxe;
          if (!pk) return reply(`╭━━━⊱ 🛠️ *REPARAR* 🛠️ ⊱━━━╮
│
│ ❌ Você não tem picareta equipada
│
│ 🛍️ Compre uma: ${prefix}loja
│
╰━━━━━━━━━━━━━━━━━━━━━━╯`);
          const kits = me.inventory?.repairkit || 0;
          if (kits<=0) return reply(`╭━━━⊱ 🔧 *KIT DE REPAROS* 🔧 ⊱━━━╮
│
│ ❌ Você não tem Kit de Reparos
│
│ 🛒 Compre com:
│ ${prefix}comprar repairkit
│
╰━━━━━━━━━━━━━━━━━━━━━━━━╯`);
          const repair = econ.shop?.repairkit?.effect?.repair || 40;
          const max = pk.max ?? (pk.tier==='bronze'?20:pk.tier==='ferro'?60:pk.tier==='diamante'?150:pk.dur);
          const before = pk.dur;
          pk.dur = Math.min(max, pk.dur + repair);
          me.inventory.repairkit = kits - 1;
          me.tools.pickaxe = { ...pk, max };
          saveEconomy(econ);
          return reply(`╭━━━⊱ 🛠️ *REPARADO!* 🛠️ ⊱━━━╮
│
│ ⛏️ Picareta reparada
│ 📊 ${before} ➜ ${pk.dur}/${max}
│
│ 🔧 Kits restantes: ${kits - 1}
│
╰━━━━━━━━━━━━━━━━━━━━━━━╯`);
        }
        if (sub === 'desafio') {
          ensureUserChallenge(me);
          const ch = me.challenge;
          if ((args[0]||'').toLowerCase()==='coletar') {
            if (ch.claimed) return reply('❌ Você já coletou a recompensa de hoje.');
            if (!isChallengeCompleted(me)) return reply('❌ Complete todas as tarefas diárias para coletar.');
            me.wallet += ch.reward;
            ch.claimed = true;
            saveEconomy(econ);
            return reply(`╭━━━⊱ 🎉 *RECOMPENSA!* 🎉 ⊱━━━╮
│
│ ✅ Desafio diário concluído!
│ 💰 Recompensa: ${fmt(ch.reward)}
│
╰━━━━━━━━━━━━━━━━━━━━━━━━╯`);
          }
          const labels = {
            mine: 'Minerações', work:'Trabalhos', fish:'Pescarias', explore:'Explorações', hunt:'Caçadas', crimeSuccess:'Crimes bem-sucedidos'
          };
          let text = '╭━━━⊱ 🏅 *DESAFIO DIÁRIO* 🏅 ⊱━━━╮\n│\n';
          for (const t of ch.tasks||[]) {
            text += `│ 📋 ${labels[t.type]||t.type}\n│    ${t.progress||0}/${t.target}\n`;
          }
          text += `│\n│ 🎁 Prêmio: ${fmt(ch.reward)}\n`;
          if (ch.claimed) text += `│ ✅ (coletado)\n`;
          text += '│\n╰━━━━━━━━━━━━━━━━━━━━━━━━╯';
          if (isChallengeCompleted(me) && !ch.claimed) text += `\n\n💡 Use: ${prefix}desafio coletar`;
          return reply(text);
        }

        if (sub === 'apostar' || sub === 'bet') {
          const cdBet = me.cooldowns?.bet || 0;
          if (Date.now() < cdBet) return reply(`⏳ Aguarde ${timeLeft(cdBet)} para apostar novamente.`);
          const amount = parseAmount(args[0], me.wallet);
          if (!isFinite(amount) || amount <= 0) return reply('Valor inválido.');
          if (amount > me.wallet) return reply('Saldo insuficiente.');
          // CASSINO NERFADO: 3% de chance de ganhar (era 47%)
          const win = Math.random() < 0.03;
          if (win) { 
            me.wallet += Math.floor(amount * 0.8); // ganha apenas 80% do apostado
            me.cooldowns.bet = Date.now() + 10*60*1000; // 10 minutos (era 3)
            saveEconomy(econ); 
            return reply(`╭───⊃⊱ 🍀 *VITÓRIA RARA!* 🍀 ⊃⊱───╮\n│\n│ 💰 Ganhou: *+${fmt(Math.floor(amount * 0.8))}*\n│ 🎰 Sorte incrível!\n│\n╰─────────────────────╯`); 
          }
          me.wallet -= amount; 
          me.cooldowns.bet = Date.now() + 10*60*1000; // 10 minutos (era 3)
          saveEconomy(econ); 
          return reply(`╭───⊃⊱ 💥 *PERDEU!* 💥 ⊃⊱───╮\n│\n│ 💸 Perdeu: *-${fmt(amount)}*\n│ 🎰 A casa sempre ganha...\n│\n╰─────────────────────╯`);
        }
        if (sub === 'slots') {
          const cdSlots = me.cooldowns?.slots || 0;
          if (Date.now() < cdSlots) return reply(`⏳ Aguarde ${timeLeft(cdSlots)} para jogar slots novamente.`);
          const amount = parseAmount(args[0]||'100', me.wallet);
          if (!isFinite(amount) || amount <= 0) return reply('Valor inválido.');
          if (amount > me.wallet) return reply('Saldo insuficiente.');
          // SLOTS NERFADO: símbolos com pesos para quase nunca combinar
          const symbols = ['🍒','🍋','🍉','⭐','🔔','🍇','🍊','🍓']; // mais símbolos = menos chance
          // Cada slot é independente e viciado para não combinar
          const getSlot = (idx) => {
            // Cada posição tem preferência por símbolos diferentes
            const weights = [30, 20, 15, 12, 10, 6, 4, 3];
            const shifted = [...weights.slice(idx * 2), ...weights.slice(0, idx * 2)];
            const total = shifted.reduce((a,b) => a+b, 0);
            let rand = Math.random() * total;
            for (let i = 0; i < symbols.length; i++) {
              rand -= shifted[i];
              if (rand <= 0) return symbols[i];
            }
            return symbols[0];
          };
          const r = [getSlot(0), getSlot(1), getSlot(2)];
          let mult = 0;
          // Jackpot quase impossível (~0.5% real)
          if (r[0]===r[1] && r[1]===r[2]) mult = 2; // multiplicador reduzido (era 3)
          else if (r[0]===r[1] || r[1]===r[2] || r[0]===r[2]) mult = 1.2; // par paga menos (era 1.5)
          const delta = Math.floor(amount * (mult-1));
          me.wallet += delta; // delta pode ser negativo
          saveEconomy(econ);
          me.cooldowns.slots = Date.now() + 8*60*1000; // 8 minutos (era 2)
          
          let slotText = `╭━━━⊱ 🎰 *SLOTS* 🎰 ⊱━━━╮\n`;
          slotText += `│\n`;
          slotText += `│ ${r.join(' | ')}\n`;
          slotText += `│\n`;
          slotText += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          
          if (mult > 1) {
            slotText += `╭━━━⊱ 🎉 *GANHOU!* 🎉 ⊱━━━╮\n`;
            slotText += `│\n`;
            slotText += `│ 💰 Ganhou: *+${fmt(Math.floor(amount*(mult-1)))}*\n`;
            slotText += `│\n`;
            slotText += `╰━━━━━━━━━━━━━━━━━━━━╯`;
          } else {
            slotText += `╭━━━⊱ 💸 *PERDEU!* 💸 ⊱━━━╮\n`;
            slotText += `│\n`;
            slotText += `│ 💔 Perdeu: *-${fmt(amount)}*\n`;
            slotText += `│\n`;
            slotText += `╰━━━━━━━━━━━━━━━━━━━━╯`;
          }
          
          return reply(slotText);
        }

        if (sub === 'vagas') {
          let jobs = econ.jobCatalog || {};
          // Se não houver vagas no arquivo de economia, usar catálogo padrão embutido
          if (!jobs || Object.keys(jobs).length === 0) {
            jobs = {
              "estagiario": { name: "Estagiário", min: 80, max: 140 },
              "designer": { name: "Designer", min: 150, max: 250 },
              "programador": { name: "Programador", min: 200, max: 350 },
              "gerente": { name: "Gerente", min: 260, max: 420 }
            };
          }

          let txt = '╭━━━⊱ 💼 *VAGAS DE EMPREGO* 💼 ⊱━━━╮\n│\n';
          Object.entries(jobs).forEach(([k, j]) => {
            txt += `│ 🔹 *${k}*\n│   ${j.name}\n│   💰 ${fmt(j.min)}-${fmt(j.max)}\n│\n`;
          });
          txt += `╰━━━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n💡 Use: ${prefix}emprego <vaga>`;
          return reply(txt);
        }
        if (sub === 'emprego') {
          const rawKey = (args[0]||'');
          if (!rawKey) return reply(`╭━━━⊱ 💼 *EMPREGO* 💼 ⊱━━━╮
│
│ ❌ Informe a vaga desejada
│
│ 📋 Ver vagas: ${prefix}vagas
│
│ 💡 Exemplo:
│ ${prefix}emprego vendedor
│
╰━━━━━━━━━━━━━━━━━━━━━╯`);

          const defaultJobs = {
            "estagiario": { name: "Estagiário", min: 80, max: 140 },
            "designer": { name: "Designer", min: 150, max: 250 },
            "programador": { name: "Programador", min: 200, max: 350 },
            "gerente": { name: "Gerente", min: 260, max: 420 }
          };

          const jobCatalog = (econ.jobCatalog && Object.keys(econ.jobCatalog).length) ? econ.jobCatalog : defaultJobs;
          // Normaliza a busca da vaga ignorando acentos
          const key = findKeyIgnoringAccents(jobCatalog, rawKey) || normalizeParam(rawKey);
          const job = jobCatalog[key];
          if (!job) return reply('❌ Vaga inexistente. Use ' + prefix + 'vagas para ver disponíveis.');

          // If economy file had no jobCatalog, persist defaults so future queries find them
          if (!econ.jobCatalog || Object.keys(econ.jobCatalog).length === 0) {
            econ.jobCatalog = jobCatalog;
          }

          me.job = key;
          saveEconomy(econ);
          return reply(`╭━━━⊱ ✅ *CONTRATADO!* ✅ ⊱━━━╮
│
│ 💼 Emprego: ${job.name}
│ 💰 Ganhos: ${fmt(job.min)}-${fmt(job.max)}
│
│ 🏢 Use ${prefix}trabalhar
│    para receber seu salário!
│
╰━━━━━━━━━━━━━━━━━━━━━━━╯`);
        }
        if (sub === 'demitir') { 
          me.job = null; 
          saveEconomy(econ); 
          return reply(`╭━━━⊱ 👋 *DEMISSÃO* 👋 ⊱━━━╮
│
│ ✅ Você pediu demissão
│
│ 💼 Veja novas vagas: ${prefix}vagas
│
╰━━━━━━━━━━━━━━━━━━━━━━╯`); 
        }

        if (sub === 'pescar' || sub === 'fish') {
          const cd = me.cooldowns?.fish || 0; if (Date.now()<cd) return reply(`⏳ Aguarde ${timeLeft(cd)} para pescar novamente.`);
          const base = 80 + Math.floor(Math.random()*121); // 80-200 (BALANCEADO)
          const skillB = getSkillBonus(me,'fishing');
          const bonus = Math.floor(base * ((fishBonus||0) + skillB)); const total = base + bonus;
          me.wallet += total; me.cooldowns.fish = Date.now() + 12*60*1000; // 12 min
          addSkillXP(me,'fishing',1); updateChallenge(me,'fish',1,true); updatePeriodChallenge(me,'fish',1,true);
          
          // Adiciona peixe como ingrediente
          me.ingredients = me.ingredients || {};
          const fishQty = 2 + Math.floor(Math.random()*3); // 2-4 peixes
          me.ingredients.peixe = (me.ingredients.peixe || 0) + fishQty;
          
          // Rastrear stats
          if (!me.stats) me.stats = {};
          me.stats.totalFish = (me.stats.totalFish || 0) + 1;
          me.stats.fishCount = (me.stats.fishCount || 0) + 1;
          
          saveEconomy(econ);
          
          let fishText = `╭━━━⊱ 🎣 *PESCOU!* 🎣 ⊱━━━╮\n`;
          fishText += `│\n`;
          fishText += `│ 💰 Ganhou: *${fmt(total)}*\n`;
          if (bonus > 0) {
            fishText += `│ ✨ Bônus: *+${fmt(bonus)}*\n`;
          }
          fishText += `│ 🐟 Peixe: *+${fishQty}*\n`;
          fishText += `│\n`;
          fishText += `╰━━━━━━━━━━━━━━━━━━━━━╯`;
          
          return reply(fishText);
        }

        if (sub === 'explorar' || sub === 'explore') {
          const cd = me.cooldowns?.explore || 0; 
          if (Date.now()<cd) return reply(`⏳ Aguarde ${timeLeft(cd)} para explorar novamente.`);
          const base = 100 + Math.floor(Math.random()*151); // 100-250 (BALANCEADO)
          const skillB = getSkillBonus(me,'exploring');
          const bonus = Math.floor(base * ((exploreBonus||0) + skillB));
          const total = base + bonus;
          me.wallet += total; 
          me.cooldowns.explore = Date.now() + 15*60*1000; // 15 min
          addSkillXP(me,'exploring',1); 
          updateChallenge(me,'explore',1,true); 
          updatePeriodChallenge(me,'explore',1,true);
          // Rastrear stats
          if (!me.stats) me.stats = {};
          me.stats.totalExplore = (me.stats.totalExplore || 0) + 1;
          me.stats.exploreCount = (me.stats.exploreCount || 0) + 1;
          
          // Adiciona materiais da exploração
          const matsGain = {};
          if (Math.random() < 0.6) matsGain.madeira = 1 + Math.floor(Math.random() * 3); // 60% chance, 1-3 madeira
          if (Math.random() < 0.3) matsGain.corda = 1; // 30% chance, 1 corda
          if (Math.random() < 0.4) matsGain.linha = 1 + Math.floor(Math.random() * 2); // 40% chance, 1-2 linha
          if (Math.random() < 0.2) matsGain.cristal = 1; // 20% chance, 1 cristal (raro)
          
          for (const [mk,mq] of Object.entries(matsGain)) giveMaterial(me, mk, mq);
          
          saveEconomy(econ);
          
          let exploreText = `╭━━━⊱ 🧭 *EXPLOROU!* 🧭 ⊱━━━╮\n`;
          exploreText += `│\n`;
          exploreText += `│ 💰 Ganhou: *${fmt(total)}*\n`;
          if (bonus > 0) {
            exploreText += `│ ✨ Bônus: *+${fmt(bonus)}*\n`;
          }
          if (Object.keys(matsGain).length > 0) {
            exploreText += `│ 📦 Materiais: ` + Object.entries(matsGain).map(([k,q])=>`${k} x${q}`).join(', ') + `\n`;
          }
          exploreText += `│\n`;
          exploreText += `╰━━━━━━━━━━━━━━━━━━━━━╯`;
          
          return reply(exploreText);
        }

        if (sub === 'cacar' || sub === 'caçar' || sub === 'hunt') {
          const cd = me.cooldowns?.hunt || 0; if (Date.now()<cd) return reply(`⏳ Aguarde ${timeLeft(cd)} para caçar novamente.`);
          const base = 22 + Math.floor(Math.random()*34); // 22-55 (era 45-120)
          const skillB = getSkillBonus(me,'hunting');
          const bonus = Math.floor(base * ((huntBonus||0) + skillB) * 0.4); const total = base + bonus; // bônus reduzido 60%
          me.wallet += total; me.cooldowns.hunt = Date.now() + 22*60*1000; // 22 min (era 6 min)
          addSkillXP(me,'hunting',1); updateChallenge(me,'hunt',1,true); updatePeriodChallenge(me,'hunt',1,true);
          
          // Adiciona carne como ingrediente
          me.ingredients = me.ingredients || {};
          const meatQty = 1 + (Math.random() < 0.25 ? 1 : 0); // 1-2 carnes (25% chance de pegar 2)
          me.ingredients.carne = (me.ingredients.carne || 0) + meatQty;
          
          // Adiciona materiais da caça
          const huntMats = {};
          if (Math.random() < 0.5) huntMats.couro = 1 + Math.floor(Math.random() * 2); // 50% chance, 1-2 couro
          
          for (const [mk,mq] of Object.entries(huntMats)) giveMaterial(me, mk, mq);
          
          saveEconomy(econ);
          
          let huntText = `╭━━━⊱ 🏹 *CAÇOU!* 🏹 ⊱━━━╮\n`;
          huntText += `│\n`;
          huntText += `│ 💰 Ganhou: *${fmt(total)}*\n`;
          if (bonus > 0) {
            huntText += `│ ✨ Bônus: *+${fmt(bonus)}*\n`;
          }
          huntText += `│ 🥩 Carne: *+${meatQty}*\n`;
          if (Object.keys(huntMats).length > 0) {
            huntText += `│ 📦 Materiais: ` + Object.entries(huntMats).map(([k,q])=>`${k} x${q}`).join(', ') + `\n`;
          }
          huntText += `│\n`;
          huntText += `╰━━━━━━━━━━━━━━━━━━━━━╯`;
          
          return reply(huntText);
        }

        if (sub === 'forjar' || sub === 'forge') {
          if (!me.materials) me.materials = {};
          if (!me.inventory) me.inventory = {};
          // Mostra receitas disponíveis se não especificar item
          const rawCraftKey = (args[0]||'');
          if (!rawCraftKey) {
            let text = `╭━━━⊱ ⚒️ *RECEITAS DE FORJA* ⊱━━━╮\n`;
            text += `│ 💰 Seu gold: ${fmt(me.wallet)}\n`;
            text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
            
            const recipes = econ.recipes || {};
            if (Object.keys(recipes).length === 0) {
              text += `❌ Nenhuma receita disponível no momento.`;
            } else {
              text += `📜 *RECEITAS DISPONÍVEIS*\n\n`;
              for (const [key, recipe] of Object.entries(recipes)) {
                const item = econ.shop[key];
                if (!item) continue;
                
                text += `🔸 *${item.name || key}*\n`;
                text += `   💰 Custo: ${fmt(recipe.gold || 0)}\n`;
                
                if (recipe.requires && Object.keys(recipe.requires).length > 0) {
                  const materials = Object.entries(recipe.requires).map(([mat, qty]) => `${mat} x${qty}`).join(', ');
                  text += `   📦 Materiais: ${materials}\n`;
                }
                text += `   💡 Forjar: ${prefix}forjar ${key}\n\n`;
              }
            }
            
            text += `💡 *Dica:* Use ${prefix}materiais para ver seus materiais disponíveis`;
            return reply(text);
          }
          
          // Modo 1: craft a partir de receitas
          // Normaliza o nome da receita ignorando acentos
          const craftKey = findKeyIgnoringAccents(econ.recipes || {}, rawCraftKey) || normalizeParam(rawCraftKey);
          if (craftKey && (econ.recipes||{})[craftKey]) {
            const rec = econ.recipes[craftKey];
            const reqs = rec.requires || {};
            // Verifica materiais
            for (const [mk,mq] of Object.entries(reqs)) {
              if ((me.materials?.[mk]||0) < mq) return reply(`Faltam materiais: ${mk} x${mq}. Veja ${prefix}materiais.`);
            }
            // Verifica gold
            const goldCost = rec.gold || 0;
            if (me.wallet < goldCost) return reply(`Você precisa de ${fmt(goldCost)} para forjar.`);
            // Consome
            for (const [mk,mq] of Object.entries(reqs)) { me.materials[mk] -= mq; }
            me.wallet -= goldCost;
            const item = (econ.shop||{})[craftKey];
            if (item?.type==='tool' && item.toolType==='pickaxe') {
              me.tools.pickaxe = { tier: item.tier, dur: item.durability, max: item.durability, key: craftKey };
              saveEconomy(econ);
              return reply(`⚒️ Você forjou e equipou ${item.name}! Durabilidade ${item.durability}.`);
            }
            // Senão, adiciona ao inventário
            me.inventory[craftKey] = (me.inventory[craftKey]||0)+1;
            saveEconomy(econ);
            return reply(`⚒️ Você forjou ${item?.name||craftKey}!`);
          }
          // Modo 2: minigame de forja (antigo) - NERFADO
          const cd = me.cooldowns?.forge || 0; if (Date.now()<cd) return reply(`⏳ Aguarde ${timeLeft(cd)} para forjar novamente.`);
          const cost = 150; if (me.wallet < cost) return reply(`Você precisa de ${fmt(cost)} para materiais.`); // custo aumentado (era 100)
          me.wallet -= cost;
          const success = Math.random()<0.35; // 35% chance (era 60%)
          if (success) {
            const gain = 80 + Math.floor(Math.random()*101); // 80-180 (era 180-400)
            const bonus = Math.floor(gain * (forgeBonus||0) * 0.5); const total = gain + bonus; // bônus reduzido
            me.wallet += total; me.cooldowns.forge = Date.now()+25*60*1000; saveEconomy(econ); // 25 min (era 6 min)
            return reply(`⚒️ Forja bem-sucedida! Lucro ${fmt(total)} ${bonus>0?`(bônus ${fmt(bonus)})`:''}.`);
          } else {
            me.cooldowns.forge = Date.now()+25*60*1000; saveEconomy(econ); // 25 min (era 6 min)
            return reply(`🔥 A forja falhou e os materiais foram perdidos.`);
          }
        }

    if (sub === 'crime') {
          const cd = me.cooldowns?.crime || 0; 
          if (Date.now()<cd) return reply(`⏳ Aguarde ${timeLeft(cd)} para tentar de novo.`);
          const success = Math.random() < 0.18; // 18% sucesso (era 35%)
          if (success) {
            const base = 40 + Math.floor(Math.random()*61); // 40-100 (era 90-230)
            const skillB = getSkillBonus(me,'crime');
            const gain = Math.floor(base * (1 + skillB * 0.3)); // skill bônus reduzido
            me.wallet += gain; 
            me.cooldowns.crime = Date.now()+30*60*1000; // 30 min
            addSkillXP(me,'crime',1); 
            updateChallenge(me,'crimeSuccess',1,true); 
            updatePeriodChallenge(me,'crimeSuccess',1,true);
            // Rastrear stats
            if (!me.stats) me.stats = {};
            me.stats.totalCrimes = (me.stats.totalCrimes || 0) + 1;
            saveEconomy(econ);
            return reply(`╭━━━⊱ 🕵️ *CRIME* 🕵️ ⊱━━━╮
│
│ ✅ Crime bem-sucedido!
│ 💰 Lucrou: ${fmt(gain)}
│
│ ⚠️ Cuidado para não ser pego!
│
╰━━━━━━━━━━━━━━━━━━━━━╯`);
          } else {
            const fine = 200 + Math.floor(Math.random()*401); // multa maior: 200-600 (era 120-320)
            const pay = Math.min(me.wallet, fine); 
            me.wallet -= pay; 
            me.cooldowns.crime = Date.now()+30*60*1000; // 30 min (era 10 min)
            saveEconomy(econ);
            return reply(`╭━━━⊱ 🚔 *PEGO!* 🚔 ⊱━━━╮
│
│ ❌ Você foi pego pela polícia!
│ 💸 Multa: ${fmt(pay)}
│
╰━━━━━━━━━━━━━━━━━━━━╯`);
          }
        }

        // ===== SISTEMA DE COZINHAR =====
        if (sub === 'receitas') {
          // Inicializa receitas culinárias se não existir
          if (!econ.cookingRecipes) {
            econ.cookingRecipes = {
              pao: { name: '🍞 Pão', requires: { trigo: 3 }, gold: 10, sellPrice: 50, energy: 10 },
              sopa: { name: '🍲 Sopa', requires: { cenoura: 2, batata: 2 }, gold: 15, sellPrice: 80, energy: 20 },
              salada: { name: '🥗 Salada', requires: { alface: 2, tomate: 2 }, gold: 12, sellPrice: 60, energy: 15 },
              bolo: { name: '🍰 Bolo', requires: { trigo: 5, ovo: 3 }, gold: 25, sellPrice: 120, energy: 30 },
              pizza: { name: '🍕 Pizza', requires: { trigo: 4, tomate: 3, queijo: 2 }, gold: 35, sellPrice: 150, energy: 40 },
              hamburguer: { name: '🍔 Hambúrguer', requires: { carne: 2, trigo: 3, alface: 1 }, gold: 40, sellPrice: 180, energy: 50 },
              sushi: { name: '🍣 Sushi', requires: { peixe: 4, arroz: 3 }, gold: 50, sellPrice: 200, energy: 45 },
              macarrao: { name: '🍝 Macarrão', requires: { trigo: 3, tomate: 2 }, gold: 20, sellPrice: 90, energy: 25 }
            };
            saveEconomy(econ);
          }

          let text = '📖 *RECEITAS CULINÁRIAS*\n\n';
          for (const [key, rec] of Object.entries(econ.cookingRecipes)) {
            const ingredients = Object.entries(rec.requires).map(([ing, qty]) => `${ing} x${qty}`).join(', ');
            text += `${rec.name}\n`;
            text += `  📦 Ingredientes: ${ingredients}\n`;
            text += `  💰 Custo: ${fmt(rec.gold)}\n`;
            text += `  💵 Venda: ${fmt(rec.sellPrice)}\n`;
            text += `  ⚡ Energia: +${rec.energy}\n`;
            text += `  🍳 Cozinhar: ${prefix}cozinhar ${key}\n\n`;
          }
          text += `💡 *Dica:* Plante ingredientes com ${prefix}plantar`;
          return reply(text);
        }

        if (sub === 'cozinhar' || sub === 'cook') {
          const recipeKey = (args[0] || '').toLowerCase();
          
          // Inicializa receitas se não existir
          if (!econ.cookingRecipes) {
            econ.cookingRecipes = {
              pao: { name: '🍞 Pão', requires: { trigo: 3 }, gold: 10, sellPrice: 50, energy: 10 },
              sopa: { name: '🍲 Sopa', requires: { cenoura: 2, batata: 2 }, gold: 15, sellPrice: 80, energy: 20 },
              salada: { name: '🥗 Salada', requires: { alface: 2, tomate: 2 }, gold: 12, sellPrice: 60, energy: 15 },
              bolo: { name: '🍰 Bolo', requires: { trigo: 5, ovo: 3 }, gold: 25, sellPrice: 120, energy: 30 },
              pizza: { name: '🍕 Pizza', requires: { trigo: 4, tomate: 3, queijo: 2 }, gold: 35, sellPrice: 150, energy: 40 },
              hamburguer: { name: '🍔 Hambúrguer', requires: { carne: 2, trigo: 3, alface: 1 }, gold: 40, sellPrice: 180, energy: 50 },
              sushi: { name: '🍣 Sushi', requires: { peixe: 4, arroz: 3 }, gold: 50, sellPrice: 200, energy: 45 },
              macarrao: { name: '🍝 Macarrão', requires: { trigo: 3, tomate: 2 }, gold: 20, sellPrice: 90, energy: 25 }
            };
          }

          if (!recipeKey) {
            return reply(`👨‍🍳 *SISTEMA DE COZINHA*\n\n📖 Veja as receitas disponíveis: ${prefix}receitas\n🍳 Cozinhar: ${prefix}cozinhar <receita>\n\n💡 Exemplo: ${prefix}cozinhar pao`);
          }

          const recipe = econ.cookingRecipes[recipeKey];
          if (!recipe) {
            return reply(`❌ Receita não encontrada! Use ${prefix}receitas para ver todas as receitas disponíveis.`);
          }

          // Verifica cooldown
          const cd = me.cooldowns?.cook || 0;
          if (Date.now() < cd) {
            return reply(`⏳ Você ainda está cozinhando! Aguarde ${timeLeft(cd)}.`);
          }

          // Verifica gold
          if (me.wallet < recipe.gold) {
            return reply(`💰 Você precisa de ${fmt(recipe.gold)} para cozinhar ${recipe.name}. Saldo atual: ${fmt(me.wallet)}`);
          }

          // Verifica ingredientes
          me.ingredients = me.ingredients || {};
          for (const [ing, qty] of Object.entries(recipe.requires)) {
            if ((me.ingredients[ing] || 0) < qty) {
              return reply(`📦 Ingredientes insuficientes! Você precisa de ${ing} x${qty}, mas tem apenas x${me.ingredients[ing] || 0}.\n\n🌱 Plante ingredientes com ${prefix}plantar`);
            }
          }

          // Consome recursos
          me.wallet -= recipe.gold;
          for (const [ing, qty] of Object.entries(recipe.requires)) {
            me.ingredients[ing] -= qty;
          }

          // Adiciona comida ao inventário
          me.cookedFood = me.cookedFood || {};
          me.cookedFood[recipeKey] = (me.cookedFood[recipeKey] || 0) + 1;

          // Skill e desafios
          addSkillXP(me, 'cooking', 2);
          updateChallenge(me, 'cook', 1, true);
          updatePeriodChallenge(me, 'cook', 1, true);
          
          // Atualiza progresso de missões diárias
          updateQuestProgress(me, 'cook', 1);

          // Cooldown de 3 minutos
          me.cooldowns.cook = Date.now() + 3 * 60 * 1000;
          
          saveEconomy(econ);

          return reply(`👨‍🍳 *COZINHA CONCLUÍDA!*\n\n${recipe.name} preparado com sucesso!\n⚡ Energia: +${recipe.energy}\n💵 Valor de venda: ${fmt(recipe.sellPrice)}\n\n🍴 Use ${prefix}comer ${recipeKey} para consumir\n💰 Use ${prefix}vendercomida ${recipeKey} para vender`);
        }

        // ===== SISTEMA DE PLANTAÇÃO =====
        if (sub === 'plantacao' || sub === 'plantação' || sub === 'horta') {
          me.farm = me.farm || { plots: [], maxPlots: 4, lastExpansion: 0 };
          
          const now = Date.now();
          let text = '🌾 *MINHA PLANTAÇÃO*\n\n';
          text += `📊 Terrenos: ${me.farm.plots.length}/${me.farm.maxPlots}\n\n`;

          if (me.farm.plots.length === 0) {
            text += '🌱 Sua plantação está vazia!\n\n';
          } else {
            me.farm.plots.forEach((plot, idx) => {
              const timeLeft = plot.readyAt - now;
              const isReady = timeLeft <= 0;
              const seed = econ.seeds?.[plot.seed] || { name: plot.seed, growTime: 600000, yield: { [plot.seed]: 1 } };
              
              text += `🌱 *Terreno ${idx + 1}*\n`;
              text += `  Semente: ${seed.name}\n`;
              if (isReady) {
                text += `  ✅ Pronto para colher!\n`;
              } else {
                const mins = Math.ceil(timeLeft / 60000);
                text += `  ⏳ Pronto em: ${mins} min\n`;
              }
              text += `\n`;
            });
          }

          text += `\n💡 *Comandos:*\n`;
          text += `🌱 Plantar: ${prefix}plantar <semente>\n`;
          text += `🌾 Colher: ${prefix}colher\n`;
          text += `📦 Sementes: ${prefix}sementes\n`;

          return reply(text);
        }

        if (sub === 'plantar' || sub === 'plant' || sub === 'farm') {
          const seedKey = (args[0] || '').toLowerCase();
          
          // Inicializa sistema de sementes
          if (!econ.seeds) {
            econ.seeds = {
              trigo: { name: '🌾 Trigo', cost: 20, growTime: 5 * 60 * 1000, yield: { trigo: 3 } },
              cenoura: { name: '🥕 Cenoura', cost: 15, growTime: 4 * 60 * 1000, yield: { cenoura: 2 } },
              batata: { name: '🥔 Batata', cost: 15, growTime: 4 * 60 * 1000, yield: { batata: 2 } },
              tomate: { name: '🍅 Tomate', cost: 18, growTime: 6 * 60 * 1000, yield: { tomate: 3 } },
              alface: { name: '🥬 Alface', cost: 12, growTime: 3 * 60 * 1000, yield: { alface: 2 } },
              milho: { name: '🌽 Milho', cost: 25, growTime: 7 * 60 * 1000, yield: { milho: 4 } },
              arroz: { name: '🌾 Arroz', cost: 22, growTime: 8 * 60 * 1000, yield: { arroz: 4 } },
              cana: { name: '🌿 Cana-de-açúcar', cost: 30, growTime: 10 * 60 * 1000, yield: { acucar: 5 } },
              galinha: { name: '🐔 Galinha', cost: 35, growTime: 15 * 60 * 1000, yield: { ovo: 2 } },
              vaca: { name: '🐄 Vaca', cost: 50, growTime: 20 * 60 * 1000, yield: { queijo: 3 } }
            };
            saveEconomy(econ);
          }

          if (!seedKey) {
            let text = '🌱 *SISTEMA DE PLANTAÇÃO*\n\n';
            text += '📦 *Sementes Disponíveis:*\n\n';
            for (const [key, seed] of Object.entries(econ.seeds)) {
              const mins = Math.floor(seed.growTime / 60000);
              const yieldText = Object.entries(seed.yield).map(([k, v]) => `${k} x${v}`).join(', ');
              text += `${seed.name}\n`;
              text += `  💰 Custo: ${fmt(seed.cost)}\n`;
              text += `  ⏱️ Tempo: ${mins} min\n`;
              text += `  🌾 Colheita: ${yieldText}\n\n`;
            }
            text += `🌱 Plantar: ${prefix}plantar <semente>\n`;
            text += `💡 Exemplo: ${prefix}plantar trigo`;
            return reply(text);
          }

          const seed = econ.seeds[seedKey];
          if (!seed) {
            return reply(`❌ Semente não encontrada! Use ${prefix}plantar para ver as sementes disponíveis.`);
          }

          // Inicializa fazenda do usuário
          me.farm = me.farm || { plots: [], maxPlots: 4, lastExpansion: 0 };

          // Verifica se tem espaço
          if (me.farm.plots.length >= me.farm.maxPlots) {
            return reply(`🌾 Todos os seus terrenos estão ocupados! Aguarde a colheita ou expanda sua fazenda.\n\n🌾 Use ${prefix}colher para colher plantas prontas`);
          }

          // Verifica gold
          if (me.wallet < seed.cost) {
            return reply(`💰 Você precisa de ${fmt(seed.cost)} para plantar ${seed.name}. Saldo: ${fmt(me.wallet)}`);
          }

          // Planta
          me.wallet -= seed.cost;
          const now = Date.now();
          me.farm.plots.push({
            seed: seedKey,
            plantedAt: now,
            readyAt: now + seed.growTime
          });

          // Skill
          addSkillXP(me, 'farming', 1);
          updateChallenge(me, 'plant', 1, true);
          updatePeriodChallenge(me, 'plant', 1, true);

          saveEconomy(econ);

          const mins = Math.floor(seed.growTime / 60000);
          return reply(`🌱 ${seed.name} plantado com sucesso!\n\n⏱️ Estará pronto para colher em ${mins} minutos.\n🌾 Terrenos ocupados: ${me.farm.plots.length}/${me.farm.maxPlots}\n\n💡 Use ${prefix}horta para ver suas plantações`);
        }

        if (sub === 'colher' || sub === 'harvest') {
          me.farm = me.farm || { plots: [], maxPlots: 4, lastExpansion: 0 };

          if (me.farm.plots.length === 0) {
            return reply(`🌾 Você não tem nada plantado!\n\n🌱 Use ${prefix}plantar <semente> para começar a cultivar.`);
          }

          const now = Date.now();
          const readyPlots = me.farm.plots.filter(plot => plot.readyAt <= now);

          if (readyPlots.length === 0) {
            const nextReady = Math.min(...me.farm.plots.map(p => p.readyAt));
            const timeLeft = Math.ceil((nextReady - now) / 60000);
            return reply(`⏳ Nenhuma planta está pronta para colher ainda.\n\n🕐 Próxima colheita em: ${timeLeft} minuto(s)\n\n💡 Use ${prefix}horta para ver o status de todas as plantações`);
          }

          // Colhe todas as plantas prontas
          me.ingredients = me.ingredients || {};
          let harvestedText = '';
          let totalValue = 0;

          readyPlots.forEach(plot => {
            const seed = econ.seeds?.[plot.seed];
            if (seed && seed.yield) {
              for (const [ingredient, qty] of Object.entries(seed.yield)) {
                me.ingredients[ingredient] = (me.ingredients[ingredient] || 0) + qty;
                harvestedText += `${ingredient} x${qty}, `;
                totalValue += qty * 10; // Valor estimado
              }
            }
          });

          // Remove plantas colhidas
          me.farm.plots = me.farm.plots.filter(plot => plot.readyAt > now);

          // Skill e desafios
          addSkillXP(me, 'farming', readyPlots.length * 2);
          updateChallenge(me, 'harvest', readyPlots.length, true);
          updatePeriodChallenge(me, 'harvest', readyPlots.length, true);
          
          // Atualiza progresso de missões diárias (coletar recursos)
          updateQuestProgress(me, 'gather', readyPlots.length);

          saveEconomy(econ);

          harvestedText = harvestedText.slice(0, -2); // Remove última vírgula

          return reply(`🌾 *COLHEITA CONCLUÍDA!*\n\n✅ Plantas colhidas: ${readyPlots.length}\n📦 Ingredientes obtidos:\n${harvestedText}\n\n💵 Valor estimado: ${fmt(totalValue)}\n🌱 Terrenos livres: ${me.farm.maxPlots - me.farm.plots.length}/${me.farm.maxPlots}\n\n👨‍🍳 Use ${prefix}receitas para ver o que pode cozinhar!`);
        }

        // ===== COMANDOS COMPLEMENTARES DE COZINHA =====
        if (sub === 'ingredientes') {
          me.ingredients = me.ingredients || {};
          const entries = Object.entries(me.ingredients).filter(([, qty]) => qty > 0);
          
          if (entries.length === 0) {
            return reply(`📦 *INGREDIENTES*\n\nVocê não possui ingredientes.\n\n🌱 Plante com ${prefix}plantar para conseguir ingredientes!`);
          }

          let text = '📦 *MEUS INGREDIENTES*\n\n';
          for (const [ing, qty] of entries) {
            text += `• ${ing}: x${qty}\n`;
          }
          text += `\n👨‍🍳 Use ${prefix}receitas para ver o que pode cozinhar`;
          return reply(text);
        }

        if (sub === 'comer' || sub === 'eat') {
          const foodKey = (args[0] || '').toLowerCase();
          
          me.cookedFood = me.cookedFood || {};
          
          if (!foodKey) {
            const entries = Object.entries(me.cookedFood).filter(([, qty]) => qty > 0);
            if (entries.length === 0) {
              return reply(`🍽️ Você não tem comida preparada.\n\n👨‍🍳 Cozinhe algo com ${prefix}cozinhar`);
            }
            
            let text = '🍽️ *COMIDAS PREPARADAS*\n\n';
            for (const [key, qty] of entries) {
              const recipe = econ.cookingRecipes?.[key];
              if (recipe) {
                text += `${recipe.name} x${qty}\n`;
                text += `  ⚡ Energia: +${recipe.energy}\n`;
                text += `  💵 Valor: ${fmt(recipe.sellPrice)}\n\n`;
              }
            }
            text += `🍴 Comer: ${prefix}comer <comida>\n`;
            text += `💰 Vender: ${prefix}vendercomida <comida>`;
            return reply(text);
          }

          if (!me.cookedFood[foodKey] || me.cookedFood[foodKey] <= 0) {
            return reply(`❌ Você não tem ${foodKey} preparado.\n\n👨‍🍳 Cozinhe com ${prefix}cozinhar ${foodKey}`);
          }

          const recipe = econ.cookingRecipes?.[foodKey];
          if (!recipe) {
            return reply('❌ Receita não encontrada.');
          }

          // Consome a comida
          me.cookedFood[foodKey] -= 1;
          
          // Adiciona energia (pode ser usado para reduzir cooldowns ou dar bônus)
          me.energy = (me.energy || 0) + recipe.energy;
          
          // Skill
          addSkillXP(me, 'cooking', 1);
          
          saveEconomy(econ);

          return reply(`😋 *DELICIOSO!*\n\nVocê comeu ${recipe.name}!\n⚡ Energia: +${recipe.energy}\n💪 Energia total: ${me.energy}\n\n💡 Quanto mais energia, mais bônus você recebe!`);
        }

        if (sub === 'vendercomida') {
          const foodKey = (args[0] || '').toLowerCase();
          
          me.cookedFood = me.cookedFood || {};
          
          if (!foodKey) {
            return reply(`💰 *VENDER COMIDA*\n\nUse: ${prefix}vendercomida <comida>\n\n💡 Veja suas comidas com ${prefix}comer`);
          }

          const qty = parseInt(args[1]) || 1;
          
          if (!me.cookedFood[foodKey] || me.cookedFood[foodKey] < qty) {
            return reply(`❌ Você não tem ${qty}x ${foodKey}.\n\n🍽️ Você tem: ${me.cookedFood[foodKey] || 0}`);
          }

          const recipe = econ.cookingRecipes?.[foodKey];
          if (!recipe) {
            return reply('❌ Receita não encontrada.');
          }

          const totalValue = recipe.sellPrice * qty;
          me.cookedFood[foodKey] -= qty;
          me.wallet += totalValue;
          
          saveEconomy(econ);

          return reply(`💰 *VENDA CONCLUÍDA!*\n\nVocê vendeu ${qty}x ${recipe.name}\n💵 Ganhou: ${fmt(totalValue)}\n💼 Carteira: ${fmt(me.wallet)}`);
        }

        if (sub === 'sementes') {
          // Inicializa sementes se não existir
          if (!econ.seeds) {
            econ.seeds = {
              trigo: { name: '🌾 Trigo', cost: 20, growTime: 5 * 60 * 1000, yield: { trigo: 3 } },
              cenoura: { name: '🥕 Cenoura', cost: 15, growTime: 4 * 60 * 1000, yield: { cenoura: 2 } },
              batata: { name: '🥔 Batata', cost: 15, growTime: 4 * 60 * 1000, yield: { batata: 2 } },
              tomate: { name: '🍅 Tomate', cost: 18, growTime: 6 * 60 * 1000, yield: { tomate: 3 } },
              alface: { name: '🥬 Alface', cost: 12, growTime: 3 * 60 * 1000, yield: { alface: 2 } },
              milho: { name: '🌽 Milho', cost: 25, growTime: 7 * 60 * 1000, yield: { milho: 4 } },
              arroz: { name: '🌾 Arroz', cost: 22, growTime: 8 * 60 * 1000, yield: { arroz: 4 } },
              cana: { name: '🌿 Cana-de-açúcar', cost: 30, growTime: 10 * 60 * 1000, yield: { acucar: 5 } }
            };
            saveEconomy(econ);
          }

          let text = '🌱 *CATÁLOGO DE SEMENTES*\n\n';
          for (const [key, seed] of Object.entries(econ.seeds)) {
            const mins = Math.floor(seed.growTime / 60000);
            const yieldText = Object.entries(seed.yield).map(([k, v]) => `${k} x${v}`).join(', ');
            text += `${seed.name}\n`;
            text += `  💰 Custo: ${fmt(seed.cost)}\n`;
            text += `  ⏱️ Crescimento: ${mins} min\n`;
            text += `  🌾 Colheita: ${yieldText}\n`;
            text += `  🌱 Plantar: ${prefix}plantar ${key}\n\n`;
          }
          text += `💡 *Dica:* Use ${prefix}horta para ver suas plantações`;
          return reply(text);
        }

        if (sub === 'minerar' || sub === 'mine') {
          const cd = me.cooldowns?.mine || 0;
          if (Date.now() < cd) return reply(`⏳ Aguarde ${timeLeft(cd)} para minerar novamente.`);
          const pk = getActivePickaxe(me);
          if (!pk) return reply(`⛏️ Você precisa de uma picareta para minerar. Compre na ${prefix}loja (ex: ${prefix}comprar pickaxe_bronze) ou repare com ${prefix}reparar.`);
          // Cálculo de ouro com base na picareta e bônus (BALANCEADO)
          const tierMult = PICKAXE_TIER_MULT[pk.tier] || 1.0;
          const base = 100 + Math.floor(Math.random()*101); // 100-200 (AUMENTADO)
          const skillB = getSkillBonus(me,'mining');
          const raw = Math.floor(base * tierMult);
          const bonus = Math.floor(raw * ((mineBonus||0) + skillB));
          const total = raw + bonus;
          me.wallet += total;
          // Quedas de materiais (chances balanceadas)
          let drops = { pedra: 2 + Math.floor(Math.random()*3) }; // 2-4
          if (pk.tier==='ferro' || pk.tier==='diamante') {
            drops.ferro = (drops.ferro||0) + 1 + Math.floor(Math.random()*2); // 1-2
            drops.carvao = (drops.carvao||0) + (Math.random() < 0.4 ? 1 : 0); // 40% chance
          }
          if (pk.tier==='diamante') {
            drops.ferro = (drops.ferro||0) + (Math.random() < 0.7 ? 1 : 0); // 70% chance de +1
            drops.ouro = (drops.ouro||0) + (Math.random() < 0.3 ? 1 : 0); // 30% chance
            drops.carvao = (drops.carvao||0) + (Math.random() < 0.6 ? 1 : 0); // 60% chance
            if (Math.random()<0.1) drops.diamante = (drops.diamante||0) + 1; // 10% chance
          }
          for (const [mk,mq] of Object.entries(drops)) if (mq>0) giveMaterial(me, mk, mq);
          // Durabilidade
          const before = pk.dur; pk.dur = Math.max(0, pk.dur - 1);
          me.tools.pickaxe = { ...pk, max: pk.max ?? (pk.tier==='bronze'?20:pk.tier==='ferro'?60:pk.tier==='diamante'?150:pk.dur) };
          me.cooldowns.mine = Date.now() + 10*60*1000; // 10 min
          addSkillXP(me,'mining',1); updateChallenge(me,'mine',1,true); updatePeriodChallenge(me,'mine',1,true);
          // Rastrear stats
          if (!me.stats) me.stats = {};
          me.stats.totalMine = (me.stats.totalMine || 0) + 1;
          me.stats.mineCount = (me.stats.mineCount || 0) + 1;
          saveEconomy(econ);
          let dropTxt = Object.entries(drops).filter(([,q])=>q>0).map(([k,q])=>`${k} x${q}`).join(', ');
          const broke = pk.dur===0 && before>0;
          return reply(`⛏️ Você minerou e ganhou ${fmt(total)} ${bonus>0?`(bônus ${fmt(bonus)})`:''}!\n📦 Drops: ${dropTxt||'—'}\n🛠️ Picareta: ${pk.dur}/${me.tools.pickaxe.max}${broke?' — quebrou!':''}`);
        }

        if (sub === 'trabalhar' || sub === 'work') {
          const cd = me.cooldowns?.work || 0;
          if (Date.now() < cd) return reply(`⏳ Aguarde ${timeLeft(cd)} para trabalhar novamente.`);
          const base = 150 + Math.floor(Math.random()*151); // 150-300 (AUMENTADO para economia balanceada)
          const skillB = getSkillBonus(me,'working');
          const bonus = Math.floor(base * (workBonus + skillB));
          const total = base + bonus;
          me.wallet += total;
          me.cooldowns.work = Date.now() + 15*60*1000; // 15 min
          addSkillXP(me,'working',1); updateChallenge(me,'work',1,true); updatePeriodChallenge(me,'work',1,true);
          // Rastrear stats
          if (!me.stats) me.stats = {};
          me.stats.totalWork = (me.stats.totalWork || 0) + 1;
          me.stats.workCount = (me.stats.workCount || 0) + 1;
          saveEconomy(econ);
          return reply(`💼 Você trabalhou e recebeu ${fmt(total)} ${bonus>0?`(bônus ${fmt(bonus)})`:''}!`);
        }

        // ===== Mercado entre usuários =====
        if (sub === 'mercado') {
          const items = econ.market || [];
          if (items.length===0) return reply('🛒 O mercado está vazio. Use listar para anunciar algo.');
          let text = '🛒 Mercado (ofertas abertas)\n\n';
          for (const ofr of items) {
            text += `#${ofr.id} • ${ofr.type==='item'?`${ofr.key} x${ofr.qty}`:`${ofr.mat} x${ofr.qty}`} — ${fmt(ofr.price)} | Vendedor: @${ofr.seller.split('@')[0]}\n`;
          }
          return reply(text, { mentions: (items.map(i=>i.seller)) });
        }
        if (sub === 'listar') {
          // listar item <key> <qtd> <preco> | listar mat <material> <qtd> <preco>
          const kind = (args[0]||'').toLowerCase();
          if (!['item','mat','material'].includes(kind)) return reply(`Use: ${prefix}listar item <key> <qtd> <preco> | ${prefix}listar mat <material> <qtd> <preco>`);
          const qty = parseInt(args[2]); const price = parseInt(args[3]);
          if (!isFinite(qty)||qty<=0||!isFinite(price)||price<=0) return reply('Quantidade e preço inválidos.');
          if (kind==='item') {
            const key = (args[1]||'').toLowerCase();
            if ((me.inventory?.[key]||0) < qty) return reply('Você não possui itens suficientes.');
            me.inventory[key] -= qty;
            const id = econ.marketCounter++;
            econ.market.push({ id, type:'item', key, qty, price, seller: sender });
            saveEconomy(econ);
            return reply(`📢 Anúncio #${id} criado: ${key} x${qty} por ${fmt(price)}.`);
          } else {
            const mat = (args[1]||'').toLowerCase();
            if ((me.materials?.[mat]||0) < qty) return reply('Você não possui materiais suficientes.');
            me.materials[mat] -= qty;
            const id = econ.marketCounter++;
            econ.market.push({ id, type:'mat', mat, qty, price, seller: sender });
            saveEconomy(econ);
            return reply(`📢 Anúncio #${id} criado: ${mat} x${qty} por ${fmt(price)}.`);
          }
        }
        if (sub === 'meusanuncios' || sub === 'meusan') {
          const mine = (econ.market||[]).filter(o=>o.seller===sender);
          if (mine.length===0) return reply('Você não tem anúncios.');
          let text='📋 Seus anúncios\n\n';
          for (const ofr of mine) text += `#${ofr.id} • ${ofr.type==='item'?`${ofr.key} x${ofr.qty}`:`${ofr.mat} x${ofr.qty}`} — ${fmt(ofr.price)}\n`;
          return reply(text);
        }
        if (sub === 'cancelar') {
          const id = parseInt(args[0]); if (!isFinite(id)) return reply('Informe o ID do anúncio.');
          const idx = (econ.market||[]).findIndex(o=>o.id===id);
          if (idx<0) return reply('Anúncio não encontrado.');
          const ofr = econ.market[idx];
          if (ofr.seller!==sender) return reply('Apenas o vendedor pode cancelar.');
          // devolve ao vendedor
          if (ofr.type==='item') me.inventory[ofr.key] = (me.inventory[ofr.key]||0) + ofr.qty; else me.materials[ofr.mat]=(me.materials[ofr.mat]||0)+ofr.qty;
          econ.market.splice(idx,1); saveEconomy(econ);
          return reply(`❌ Anúncio #${id} cancelado e itens devolvidos.`);
        }
        if (sub === 'comprarmercado' || sub === 'cmerc') {
          const id = parseInt(args[0]); if (!isFinite(id)) return reply('Informe o ID do anúncio.');
          const ofr = (econ.market||[]).find(o=>o.id===id);
          if (!ofr) return reply('Anúncio não encontrado.');
          if (ofr.seller===sender) return reply('Você não pode comprar seu próprio anúncio.');
          const tax = Math.floor(ofr.price * 0.05);
          if (me.wallet < ofr.price) return reply('Saldo insuficiente.');
          const seller = getEcoUser(econ, ofr.seller);
          me.wallet -= ofr.price;
          seller.wallet += (ofr.price - tax); // taxa de 5%
          if (ofr.type==='item') me.inventory[ofr.key] = (me.inventory[ofr.key]||0) + ofr.qty; else me.materials[ofr.mat]=(me.materials[ofr.mat]||0)+ofr.qty;
          econ.market = (econ.market||[]).filter(o=>o.id!==id);
          saveEconomy(econ);
          return reply(`🛒 Compra realizada! Taxa de ${fmt(tax)} aplicada. Vendedor recebeu ${fmt(ofr.price - tax)}.`);
        }

        // ===== Propriedades =====
        if (sub === 'propriedades') {
          const keys = Object.keys(econ.propertiesCatalog||{});
          let text = '🏠 Propriedades disponíveis\n\n';
          for (const k of keys) {
            const p = econ.propertiesCatalog[k];
            const upkeep = p.upkeepPerDay || 0; const incGold = p.incomeGoldPerDay||0; const incMat = p.incomeMaterialsPerDay||{};
            const mats = Object.entries(incMat).map(([mk,mq])=>`${mk} x${mq}/dia`).join(', ');
            text += `• ${k} — ${p.name} — Preço: ${fmt(p.price)} — Manutenção: ${fmt(upkeep)}/dia — Renda: ${incGold>0?`${fmt(incGold)} gold/dia`:''}${mats?`${incGold>0?' e ':''}${mats}`:''}\n`;
          }
          // minhas propriedades
          const mine = me.properties||{}; const owned = Object.keys(mine).filter(k=>mine[k]?.owned);
          if (owned.length>0){
            text += '\n📦 Suas propriedades:\n';
            for (const k of owned) {
              const o = mine[k];
              const last = o.lastCollect ? new Date(o.lastCollect).toLocaleDateString('pt-BR') : '—';
              text += `• ${econ.propertiesCatalog[k]?.name||k} — desde ${last}\n`;
            }
          }
          return reply(text);
        }
        if (sub === 'comprarpropriedade' || sub === 'cprop') {
          const key = (args[0]||'').toLowerCase(); if (!key) return reply(`Use: ${prefix}comprarpropriedade <tipo>`);
          const prop = (econ.propertiesCatalog||{})[key]; if (!prop) return reply('Propriedade inexistente.');
          if (me.properties?.[key]?.owned) return reply('Você já possui essa propriedade.');
          if (me.wallet < prop.price) return reply('Saldo insuficiente.');
          me.wallet -= prop.price;
          me.properties[key] = { owned: true, lastCollect: Date.now() };
          saveEconomy(econ);
          return reply(`🏠 Você comprou ${prop.name}!`);
        }
        if (sub === 'coletarpropriedades' || sub === 'cprops') {
          const props = me.properties || {}; const keys = Object.keys(props).filter(k=>props[k].owned);
          if (keys.length===0) return reply('Você não possui propriedades.');
          let totalGold = 0; const matsGain = {};
          for (const k of keys) {
            const meta = (econ.propertiesCatalog||{})[k]; if (!meta) continue;
            const days = Math.max(1, Math.ceil((Date.now() - (props[k].lastCollect||Date.now())) / (24*60*60*1000)));
            const upkeep = (meta.upkeepPerDay||0) * days; if (me.wallet < upkeep) return reply(`Saldo insuficiente para pagar manutenção de ${meta.name} (${fmt(upkeep)}).`);
            me.wallet -= upkeep;
            if (meta.incomeGoldPerDay) totalGold += meta.incomeGoldPerDay * days;
            if (meta.incomeMaterialsPerDay){
              for (const [mk,mq] of Object.entries(meta.incomeMaterialsPerDay)) matsGain[mk]=(matsGain[mk]||0)+(mq*days);
            }
            props[k].lastCollect = Date.now();
          }
          me.wallet += totalGold;
          for (const [mk,mq] of Object.entries(matsGain)) giveMaterial(me, mk, mq);
          saveEconomy(econ);
          let msg = `🏡 Coleta concluída! +${fmt(totalGold)} gold`;
          if (Object.keys(matsGain).length>0) msg += ` | Materiais: `+Object.entries(matsGain).map(([k,q])=>`${k} x${q}`).join(', ');
          return reply(msg);
        }

        // ===== Habilidades & Desafios Periódicos (visualização) =====
        if (sub === 'habilidades') {
          ensureUserSkills(me);
          let text = '📚 Habilidades\n\n';
          for (const s of SKILL_LIST){
            const sk = me.skills[s];
            text += `• ${s}: Nível ${sk.level} (${sk.xp}/${skillXpForNext(sk.level)})\n`;
          }
          return reply(text);
        }
        if (sub === 'desafiosemanal' || sub === 'desafiomensal') {
          ensureUserPeriodChallenges(me);
          const show = sub==='desafiosemanal' ? me.weeklyChallenge : me.monthlyChallenge;
          const labels = { mine:'Minerações', work:'Trabalhos', fish:'Pescarias', explore:'Explorações', hunt:'Caçadas', crimeSuccess:'Crimes OK' };
          let text = `🏅 Desafio ${sub==='desafiosemanal'?'Semanal':'Mensal'}\n\n`;
          for (const t of (show.tasks||[])) text += `• ${labels[t.type]||t.type}: ${t.progress||0}/${t.target}\n`;
          text += `\nPrêmio: ${fmt(show.reward)} ${show.claimed?'(coletado)':''}`;
          if (isPeriodCompleted(show) && !show.claimed) text += `\nUse: ${prefix}${sub} coletar`;
          if ((args[0]||'').toLowerCase()==='coletar'){
            if (show.claimed) return reply('Você já coletou este prêmio.');
            if (!isPeriodCompleted(show)) return reply('Complete todas as tarefas para coletar.');
            me.wallet += show.reward; show.claimed = true; saveEconomy(econ);
            return reply(`🎉 Você coletou ${fmt(show.reward)} do ${sub==='desafiosemanal'?'desafio semanal':'desafio mensal'}!`);
          }
          return reply(text);
        }

        if (sub === 'assaltar' || sub === 'roubar') {
          if (!mentioned) return reply('Marque alguém para assaltar.');
          if (mentioned === sender) return reply('Você não pode assaltar a si mesmo.');
          const cd = me.cooldowns?.rob || 0;
          if (Date.now() < cd) return reply(`⏳ Aguarde ${timeLeft(cd)} para tentar novamente.`);
          const target = getEcoUser(econ, mentioned);
          const chance = Math.random();
          const maxSteal = Math.min(target.wallet, 300);
          if (maxSteal <= 0) {
            me.cooldowns.rob = Date.now() + 10*60*1000; // 10 min
            saveEconomy(econ);
            return reply('A vítima está sem dinheiro na carteira. Roubo falhou.');
          }
          if (chance < 0.5) {
            const amt = 50 + Math.floor(Math.random() * Math.max(1, maxSteal-49));
            target.wallet -= amt; me.wallet += amt;
            me.cooldowns.rob = Date.now() + 10*60*1000;
            saveEconomy(econ);
            return reply(`🦹 Sucesso! Você roubou ${fmt(amt)} de @${getUserName(mentioned)}.`, { mentions:[mentioned] });
          } else {
            const multa = 80 + Math.floor(Math.random()*121); // 80-200
            const pay = Math.min(me.wallet, multa);
            me.wallet -= pay; target.wallet += pay;
            me.cooldowns.rob = Date.now() + 10*60*1000;
            saveEconomy(econ);
            return reply(`🚨 Você foi pego! Pagou ${fmt(pay)} de multa para @${getUserName(mentioned)}.`, { mentions:[mentioned] });
          }
        }

        if (sub === 'diario' || sub === 'daily') {
          const cd = me.cooldowns?.daily || 0;
          const now = Date.now();
          
          if (now < cd) {
            return reply(`⏳ Você já coletou hoje!\n\n🕐 Volte em: ${timeLeft(cd)}`);
          }
          
          // Sistema de Streak (sequência diária)
          if (!me.streak) {
            me.streak = { count: 0, lastClaim: 0, record: 0 };
          }
          
          const oneDayMs = 24 * 60 * 60 * 1000;
          const twoDaysMs = 48 * 60 * 60 * 1000;
          const timeSinceLastClaim = now - me.streak.lastClaim;
          
          // Verifica se manteve a sequência (coletou no dia seguinte)
          if (timeSinceLastClaim <= twoDaysMs && timeSinceLastClaim >= oneDayMs) {
            me.streak.count += 1;
          } else if (timeSinceLastClaim > twoDaysMs) {
            // Quebrou a sequência
            me.streak.count = 1;
          } else {
            me.streak.count = 1;
          }
          
          // Atualiza recorde
          if (me.streak.count > me.streak.record) {
            me.streak.record = me.streak.count;
          }
          
          // Calcula recompensa baseada no streak
          const baseReward = 150;
          const streakBonus = Math.min(me.streak.count * 10, 300); // Máx +300
          const totalReward = baseReward + streakBonus;
          
          // Bônus especial a cada 7 dias
          let extraBonus = 0;
          let bonusMessage = '';
          if (me.streak.count % 7 === 0) {
            extraBonus = 500;
            bonusMessage = '\n🎉 *BÔNUS DE 7 DIAS:* +500!';
          }
          
          // Bônus especial a cada 30 dias
          if (me.streak.count % 30 === 0) {
            extraBonus += 2000;
            bonusMessage += '\n🏆 *BÔNUS DE 30 DIAS:* +2000!';
          }
          
          const finalReward = totalReward + extraBonus;
          
          me.wallet += finalReward;
          me.streak.lastClaim = now;
          me.cooldowns.daily = now + oneDayMs;
          
          // Adiciona XP
          const xpGain = 50 + (me.streak.count * 5);
          me.exp = (me.exp || 0) + xpGain;
          
          // Verifica level up
          const level = me.level || 1;
          const nextLevelXp = 100 * Math.pow(1.5, level - 1);
          let leveledUp = false;
          while (me.exp >= nextLevelXp) {
            me.exp -= nextLevelXp;
            me.level += 1;
            leveledUp = true;
          }
          
          saveEconomy(econ);
          
          let text = `╭━━━⊱ 🎁 *RECOMPENSA DIÁRIA* ⊱━━━╮\n`;
          text += `│\n`;
          text += `│ 💰 Base: +${fmt(baseReward)}\n`;
          text += `│ 🔥 Streak (${me.streak.count}x): +${fmt(streakBonus)}\n`;
          if (extraBonus > 0) {
            text += `│ ✨ Bônus: +${fmt(extraBonus)}\n`;
          }
          text += `│ ━━━━━━━━━━━━━━\n`;
          text += `│ 💵 Total: *${fmt(finalReward)}*\n`;
          text += `│ ⚡ XP: +${xpGain}\n`;
          text += `│\n`;
          text += `│ 🔥 Sequência: *${me.streak.count} dia${me.streak.count !== 1 ? 's' : ''}*\n`;
          text += `│ 🏆 Recorde: ${me.streak.record} dia${me.streak.record !== 1 ? 's' : ''}\n`;
          text += `│\n`;
          text += `╰━━━━━━━━━━━━━━━━━━━━━━━━━━╯`;
          
          if (bonusMessage) {
            text += bonusMessage;
          }
          
          if (leveledUp) {
            text += `\n\n⚡ *LEVEL UP!* Agora você é level ${me.level}!`;
          }
          
          text += `\n\n💡 Volte amanhã para manter a sequência!`;
          
          return reply(text);
        }

        if (sub === 'toprpg') {
          const arr = Object.entries(econ.users).map(([id,u])=>[id,(u.wallet||0)+(u.bank||0)]).sort((a,b)=>b[1]-a[1]).slice(0,10);
          if (arr.length===0) return reply('Sem dados suficientes para ranking.');
          let text = '⚔️ 🏆 *RANKING RPG* 🏆 ⚔️\n\n';
          const mentions = [];
          arr.forEach(([id,total],i)=>{
            const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i+1}.`;
            text += `${medal} @${id.split('@')[0]} — 💰 ${fmt(total)}\n`;
            mentions.push(id);
          });
          text += `\n✨ Continue jogando para subir no rank!`;
          return reply(text, { mentions });
        }

        

        return reply('Comando RPG inválido. Use '+prefix+'menurpg para ver todos os comandos.');
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [ensureEconomyDefaults — start/dados/src/utils/database.js:1843](../funcoes/F01288.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [ensureUserChallenge — start/dados/src/utils/database.js:2007](../funcoes/F01292.md)
- [applyShopBonuses — start/dados/src/utils/database.js:1798](../funcoes/F01286.md)
- [saveEconomy — start/dados/src/utils/database.js:1418](../funcoes/F01272.md)
- [loadLevelingSafe — start/dados/src/utils/database.js:2165](../funcoes/F01307.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [ensureUserSkills — start/dados/src/utils/database.js:2054](../funcoes/F01296.md)
- [getActivePairForUser — start/dados/src/funcs/utils/relationships.js:573](../funcoes/F01038.md)
- [fmt — start/dados/src/utils/database.js:1788](../funcoes/F01284.md)
- [parseAmount — start/dados/src/utils/database.js:1780](../funcoes/F01283.md)
- [findKeyIgnoringAccents — start/dados/src/utils/helpers.js:287](../funcoes/F01394.md)
- [normalizeParam — start/dados/src/utils/helpers.js:265](../funcoes/F01392.md)
- [getActivePickaxe — start/dados/src/utils/database.js:1837](../funcoes/F01287.md)
- [isChallengeCompleted — start/dados/src/utils/database.js:2025](../funcoes/F01294.md)
- [timeLeft — start/dados/src/utils/database.js:1790](../funcoes/F01285.md)
- [getSlot — index.js:7997](../funcoes/F00097.md)
- [getSkillBonus — start/dados/src/utils/database.js:2079](../funcoes/F01299.md)
- [addSkillXP — start/dados/src/utils/database.js:2065](../funcoes/F01298.md)
- [updateChallenge — start/dados/src/utils/database.js:2014](../funcoes/F01293.md)
- [updatePeriodChallenge — start/dados/src/utils/database.js:2120](../funcoes/F01305.md)
- [giveMaterial — start/dados/src/utils/database.js:1993](../funcoes/F01289.md)
- [updateQuestProgress — start/dados/src/utils/database.js:2031](../funcoes/F01295.md)
- [skillXpForNext — start/dados/src/utils/database.js:2061](../funcoes/F01297.md)
- [ensureUserPeriodChallenges — start/dados/src/utils/database.js:2114](../funcoes/F01304.md)
- [isPeriodCompleted — start/dados/src/utils/database.js:2133](../funcoes/F01306.md)
- [loadJsonFileSafe — start/dados/src/utils/helpers.js:716](../funcoes/F01414.md)
- [migrateAndValidateEcoUser — start/dados/src/utils/database.js:1553](../funcoes/F01275.md)
- [createDefaultEcoUser — start/dados/src/utils/database.js:1466](../funcoes/F01274.md)
- [generateDailyChallenge — start/dados/src/utils/database.js:1997](../funcoes/F01290.md)
- [saveJsonFileSafe — start/dados/src/utils/helpers.js:796](../funcoes/F01415.md)
- [validateLevelingUser — start/dados/src/utils/helpers.js:869](../funcoes/F01416.md)
- [generateWeeklyChallenge — start/dados/src/utils/database.js:2100](../funcoes/F01302.md)
- [generateMonthlyChallenge — start/dados/src/utils/database.js:2107](../funcoes/F01303.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [sanitizeJsonString — start/dados/src/utils/helpers.js:645](../funcoes/F01412.md)
- [recoverFromBackup — start/dados/src/utils/helpers.js:613](../funcoes/F01411.md)
- [validateAndRepairData — start/dados/src/utils/helpers.js:666](../funcoes/F01413.md)
- [createBackup — start/dados/src/utils/helpers.js:576](../funcoes/F01410.md)
- [validateNumber — start/dados/src/utils/database.js:1665](../funcoes/F01280.md)
- [validateObject — start/dados/src/utils/database.js:1563](../funcoes/F01277.md)
- [validateArray — start/dados/src/utils/database.js:1568](../funcoes/F01278.md)
- [migrateAndValidatePet — start/dados/src/utils/database.js:1660](../funcoes/F01279.md)
- [pick — start/dados/src/utils/database.js:2000](../funcoes/F01291.md)
- [endOfWeekTimestamp — start/dados/src/utils/database.js:2085](../funcoes/F01300.md)
- [endOfMonthTimestamp — start/dados/src/utils/database.js:2095](../funcoes/F01301.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim().toLowerCase().split`, `q.trim().toLowerCase`, `q.trim`, `['ranklevel','ranklvl','rankinglevel','levels','toplevels'].includes`, `Object.entries`, `userEntries.filter`, `AllgroupMembers.includes`, `groupUsers
              .map(([id, userData]) => ({ id, level: userData?.level || 1, xp: userData?.xp || 0, messages: userData?.messages || 0, commands: userData?.commands || 0, patent: userData?.patent || 'Iniciante' }))
              .sort((a, b) => (b.level !== a.level ? b.level - a.level : b.xp - a.xp))
              .slice`, `groupUsers
              .map(([id, userData]) => ({ id, level: userData?.level || 1, xp: userData?.xp || 0, messages: userData?.messages || 0, commands: userData?.commands || 0, patent: userData?.patent || 'Iniciante' }))
              .sort`, `groupUsers
              .map`, `sortedUsers.forEach`, `user.id.split`, `mentions.push`, `Object.entries(levelingDataRank.users || {}).sort((a,b)=> (b[1]?.level || 1) - (a[1]?.level || 1) || (b[1]?.xp || 0) - (a[1]?.xp || 0) ).slice`, `Object.entries(levelingDataRank.users || {}).sort`, `mentionsG.push`, `q.includes`, `q.split(' ')[0].replace`, `q.split`, `(q||'').toLowerCase`, `scope.includes`, `Math.pow`, `Math.floor`, `Math.min`, `SKILL_LIST.map(sk => ({ name: sk, level: me.skills[sk]?.level || 1 }))
            .sort((a,b) => b.level - a.level).slice`, `SKILL_LIST.map(sk => ({ name: sk, level: me.skills[sk]?.level || 1 }))
            .sort`, `SKILL_LIST.map`, `Object.keys`, `activePair.partnerId.split`, `prestigeMultiplier.toFixed`, `topSkills.forEach`, `sk.name.charAt(0).toUpperCase`, `sk.name.charAt`, `sk.name.slice`, `isFinite`, `args.slice`, `normalizeParam(rawKey).replace`, `Object.entries(me.inventory||{}).filter`, `Object.keys(mats).filter`, `Object.entries(rec.requires||{}).map(([mk,mq])=>`${mk} x${mq}`).join`, `Object.entries(rec.requires||{}).map`, `(args[0]||'').toLowerCase`, `['all','tudo','max'].includes`, `(qtyArg||'').toLowerCase`, `Date.now`, `Math.random`, `weights.slice`, `shifted.reduce`, `r.join`, `Object.entries(jobs).forEach`, `Object.entries(matsGain).map(([k,q])=>`${k} x${q}`).join`, `Object.entries(matsGain).map`, `Object.entries(huntMats).map(([k,q])=>`${k} x${q}`).join`, `Object.entries(huntMats).map`, `Object.entries(recipe.requires).map(([mat, qty]) => `${mat} x${qty}`).join`, `Object.entries(recipe.requires).map`, `Object.entries(rec.requires).map(([ing, qty]) => `${ing} x${qty}`).join`, `Object.entries(rec.requires).map`, `(args[0] || '').toLowerCase`, `me.farm.plots.forEach`, `Math.ceil`, `Object.entries(seed.yield).map(([k, v]) => `${k} x${v}`).join`, `Object.entries(seed.yield).map`, `me.farm.plots.push`, `me.farm.plots.filter`, `me.farm.plots.map`, `readyPlots.forEach`, `harvestedText.slice`, `Object.entries(me.ingredients).filter`, `Object.entries(me.cookedFood).filter`, `parseInt`, `Math.max`, `Object.entries(drops).filter(([,q])=>q>0).map(([k,q])=>`${k} x${q}`).join`, `Object.entries(drops).filter(([,q])=>q>0).map`, `Object.entries(drops).filter`, `ofr.seller.split`, `items.map`, `['item','mat','material'].includes`, `(args[1]||'').toLowerCase`, `econ.market.push`, `(econ.market||[]).filter`, `(econ.market||[]).findIndex`, `econ.market.splice`, `(econ.market||[]).find`, `Object.entries(incMat).map(([mk,mq])=>`${mk} x${mq}/dia`).join`, `Object.entries(incMat).map`, `Object.keys(mine).filter`, `new Date(o.lastCollect).toLocaleDateString`, `Object.keys(props).filter`, `Object.entries(econ.users).map(([id,u])=>[id,(u.wallet||0)+(u.bank||0)]).sort((a,b)=>b[1]-a[1]).slice`, `Object.entries(econ.users).map(([id,u])=>[id,(u.wallet||0)+(u.bank||0)]).sort`, `Object.entries(econ.users).map`, `arr.forEach`, `id.split`


# C0088 — !equipamentos

---
**Comando(s):** `!equipamentos` / `!gear` / `!equip`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:9097 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:9098 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:9128 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 9100:
````javascript
econ = loadEconomy()
````

Linha 9101:
````javascript
me = getEcoUser(econ, sender)
````

Linha 9105:
````javascript
eq = me.equipment
````

Linha 9109:
````javascript
text = `╭━━━⊱ ⚔️ *EQUIPAMENTOS* ⊱━━━╮\n`
````

Linha 9110:
````javascript
text += `│ 👤 Aventureiro: *${pushname}*\n`
````

Linha 9111:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 9112:
````javascript
text += `🗡️ *Arma:* ${eq.weapon || '❌ Nenhuma'}\n`
````

Linha 9113:
````javascript
text += `🛡️ *Armadura:* ${eq.armor || '❌ Nenhuma'}\n`
````

Linha 9114:
````javascript
text += `⛑️ *Capacete:* ${eq.helmet || '❌ Nenhum'}\n`
````

Linha 9115:
````javascript
text += `👢 *Botas:* ${eq.boots || '❌ Nenhuma'}\n`
````

Linha 9116:
````javascript
text += `🛡️ *Escudo:* ${eq.shield || '❌ Nenhum'}\n`
````

Linha 9117:
````javascript
text += `💍 *Acessório:* ${eq.accessory || '❌ Nenhum'}\n\n`
````

Linha 9118:
````javascript
text += `╭━━━⊱ 📊 *ESTATÍSTICAS* ⊱━━━╮\n`
````

Linha 9119:
````javascript
text += `│ ⚔️ Poder de Ataque: +${me.attackBonus || 0}\n`
````

Linha 9120:
````javascript
text += `│ 🛡️ Poder de Defesa: +${me.defenseBonus || 0}\n`
````

Linha 9121:
````javascript
text += `│ ✨ Poder Total: ${me.power || 100}\n`
````

Linha 9122:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 9123:
````javascript
text += `💡 *Dicas:*\n`
````

Linha 9124:
````javascript
text += `• Use ${prefix}forjar para criar equipamentos\n`
````

Linha 9125:
````javascript
text += `• Use ${prefix}encantar para melhorar\n`
````

Linha 9126:
````javascript
text += `• Use ${prefix}inventario para ver itens`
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

### Retorno de recalcEquipmentBonuses — [start/dados/src/utils/equipment.js:5](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/equipment.js:5>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
9097: se (!isGroup)
9098: se (!groupData.modorpg)
9103: se (!me.equipment)
````
Barreiras locais de papel/contexto:

index.js:9097
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:9094](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:9094>) até linha 9129.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'equipamentos':
      case 'gear':
      case 'equip': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        if (!me.equipment) me.equipment = { weapon: null, armor: null, helmet: null, boots: null, shield: null, accessory: null };
        
        const eq = me.equipment;
        // Recalcula os bônus a partir dos itens equipados
        recalcEquipmentBonuses(me, econ.shop);

        let text = `╭━━━⊱ ⚔️ *EQUIPAMENTOS* ⊱━━━╮\n`;
        text += `│ 👤 Aventureiro: *${pushname}*\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        text += `🗡️ *Arma:* ${eq.weapon || '❌ Nenhuma'}\n`;
        text += `🛡️ *Armadura:* ${eq.armor || '❌ Nenhuma'}\n`;
        text += `⛑️ *Capacete:* ${eq.helmet || '❌ Nenhum'}\n`;
        text += `👢 *Botas:* ${eq.boots || '❌ Nenhuma'}\n`;
        text += `🛡️ *Escudo:* ${eq.shield || '❌ Nenhum'}\n`;
        text += `💍 *Acessório:* ${eq.accessory || '❌ Nenhum'}\n\n`;
        text += `╭━━━⊱ 📊 *ESTATÍSTICAS* ⊱━━━╮\n`;
        text += `│ ⚔️ Poder de Ataque: +${me.attackBonus || 0}\n`;
        text += `│ 🛡️ Poder de Defesa: +${me.defenseBonus || 0}\n`;
        text += `│ ✨ Poder Total: ${me.power || 100}\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        text += `💡 *Dicas:*\n`;
        text += `• Use ${prefix}forjar para criar equipamentos\n`;
        text += `• Use ${prefix}encantar para melhorar\n`;
        text += `• Use ${prefix}inventario para ver itens`;
        
        return reply(text);
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [recalcEquipmentBonuses — start/dados/src/utils/equipment.js:5](../funcoes/F01369.md)
- [loadJsonFileSafe — start/dados/src/utils/helpers.js:716](../funcoes/F01414.md)
- [ensureEconomyDefaults — start/dados/src/utils/database.js:1843](../funcoes/F01288.md)
- [saveEconomy — start/dados/src/utils/database.js:1418](../funcoes/F01272.md)
- [createDefaultEcoUser — start/dados/src/utils/database.js:1466](../funcoes/F01274.md)
- [migrateAndValidateEcoUser — start/dados/src/utils/database.js:1553](../funcoes/F01275.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [sanitizeJsonString — start/dados/src/utils/helpers.js:645](../funcoes/F01412.md)
- [recoverFromBackup — start/dados/src/utils/helpers.js:613](../funcoes/F01411.md)
- [validateAndRepairData — start/dados/src/utils/helpers.js:666](../funcoes/F01413.md)
- [createBackup — start/dados/src/utils/helpers.js:576](../funcoes/F01410.md)
- [saveJsonFileSafe — start/dados/src/utils/helpers.js:796](../funcoes/F01415.md)
- [validateNumber — start/dados/src/utils/database.js:1665](../funcoes/F01280.md)
- [validateObject — start/dados/src/utils/database.js:1563](../funcoes/F01277.md)
- [validateArray — start/dados/src/utils/database.js:1568](../funcoes/F01278.md)
- [migrateAndValidatePet — start/dados/src/utils/database.js:1660](../funcoes/F01279.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)


# C0089 — !conquistas

---
**Comando(s):** `!conquistas` / `!achievements` / `!medalhas`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:9135 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:9136 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:9180 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 9138:
````javascript
econ = loadEconomy()
````

Linha 9139:
````javascript
me = getEcoUser(econ, sender)
````

Linha 9144:
````javascript
achievements = [
          { id: 'minerador', name: '⛏️ Minerador', desc: 'Minere 100 vezes', req: me.stats.totalMine >= 100, progress: `${me.stats.totalMine || 0}/100` },
          { id: 'trabalhador', name: '💼 Trabalhador', desc: 'Trabalhe 50 vezes', req: me.stats.totalWork >= 50, progress: `${me.stats.totalWork || 0}/50` },
          { id: 'pescador', name: '🎣 Pescador', desc: 'Pesque 75 vezes', req: me.stats.totalFish >= 75, progress: `${me.stats.totalFish || 0}/75` },
          { id: 'cacador', name: '🏹 Caçador', desc: 'Cace 50 vezes', req: me.stats.totalHunt >= 50, progress: `${me.stats.totalHunt || 0}/50` },
          { id: 'explorador', name: '🗺️ Explorador', desc: 'Explore 100 vezes', req: me.stats.totalExplore >= 100, progress: `${me.stats.totalExplore || 0}/100` },
          { id: 'gladiador', name: '⚔️ Gladiador', desc: 'Vença 25 batalhas', req: me.stats.totalWins >= 25, progress: `${me.stats.totalWins || 0}/25` },
          { id: 'milionario', name: '💰 Milionário', desc: 'Tenha 500K no banco', req: (me.bank || 0) >= 500000, progress: `${(me.bank || 0).toLocaleString()}/500.000` },
          { id: 'veterano', name: '🏆 Veterano', desc: 'Alcance nível 50', req: (me.level || 1) >= 50, progress: `${me.level || 1}/50` },
          { id: 'colecionador', name: '🐾 Colecionador', desc: 'Tenha 5 pets', req: (me.pets?.length || 0) >= 5, progress: `${me.pets?.length || 0}/5` },
          { id: 'criminoso', name: '🦹 Criminoso', desc: 'Cometa 30 crimes', req: me.stats.totalCrimes >= 30, progress: `${me.stats.totalCrimes || 0}/30` }
        ]
````

Linha 9157:
````javascript
unlockedCount = 0
````

Linha 9158:
````javascript
text = `╭━━━⊱ 🏅 *CONQUISTAS* ⊱━━━╮\n`
````

Linha 9159:
````javascript
text += `│ Aventureiro: *${pushname}*\n`
````

Linha 9160:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 9163:
````javascript
unlocked = ach.req
````

Linha 9169:
````javascript
status = unlocked ? '✅' : '🔒'
````

Linha 9170:
````javascript
text += `${status} ${ach.name}\n`
````

Linha 9171:
````javascript
text += `   ${ach.desc}\n`
````

Linha 9172:
````javascript
text += `   📊 Progresso: ${ach.progress}\n\n`
````

Linha 9175:
````javascript
text += `╭━━━━━━━━━━━━━━━━━━━━╮\n`
````

Linha 9176:
````javascript
text += `│ 🏆 Total: ${unlockedCount}/${achievements.length} conquistas\n`
````

Linha 9177:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯`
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

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
9135: se (!isGroup)
9136: se (!groupData.modorpg)
9164: se (unlocked && !me.achievements[ach.id])
9167: se (unlocked)
````
Barreiras locais de papel/contexto:

index.js:9135
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:9132](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:9132>) até linha 9181.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'conquistas':
      case 'achievements':
      case 'medalhas': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        me.achievements = me.achievements || {};
        me.stats = me.stats || { totalMine: 0, totalWork: 0, totalFish: 0, totalHunt: 0, totalExplore: 0, totalBattles: 0, totalWins: 0, totalCrimes: 0 };
        
        const achievements = [
          { id: 'minerador', name: '⛏️ Minerador', desc: 'Minere 100 vezes', req: me.stats.totalMine >= 100, progress: `${me.stats.totalMine || 0}/100` },
          { id: 'trabalhador', name: '💼 Trabalhador', desc: 'Trabalhe 50 vezes', req: me.stats.totalWork >= 50, progress: `${me.stats.totalWork || 0}/50` },
          { id: 'pescador', name: '🎣 Pescador', desc: 'Pesque 75 vezes', req: me.stats.totalFish >= 75, progress: `${me.stats.totalFish || 0}/75` },
          { id: 'cacador', name: '🏹 Caçador', desc: 'Cace 50 vezes', req: me.stats.totalHunt >= 50, progress: `${me.stats.totalHunt || 0}/50` },
          { id: 'explorador', name: '🗺️ Explorador', desc: 'Explore 100 vezes', req: me.stats.totalExplore >= 100, progress: `${me.stats.totalExplore || 0}/100` },
          { id: 'gladiador', name: '⚔️ Gladiador', desc: 'Vença 25 batalhas', req: me.stats.totalWins >= 25, progress: `${me.stats.totalWins || 0}/25` },
          { id: 'milionario', name: '💰 Milionário', desc: 'Tenha 500K no banco', req: (me.bank || 0) >= 500000, progress: `${(me.bank || 0).toLocaleString()}/500.000` },
          { id: 'veterano', name: '🏆 Veterano', desc: 'Alcance nível 50', req: (me.level || 1) >= 50, progress: `${me.level || 1}/50` },
          { id: 'colecionador', name: '🐾 Colecionador', desc: 'Tenha 5 pets', req: (me.pets?.length || 0) >= 5, progress: `${me.pets?.length || 0}/5` },
          { id: 'criminoso', name: '🦹 Criminoso', desc: 'Cometa 30 crimes', req: me.stats.totalCrimes >= 30, progress: `${me.stats.totalCrimes || 0}/30` }
        ];
        
        let unlockedCount = 0;
        let text = `╭━━━⊱ 🏅 *CONQUISTAS* ⊱━━━╮\n`;
        text += `│ Aventureiro: *${pushname}*\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        
        for (const ach of achievements) {
          const unlocked = ach.req;
          if (unlocked && !me.achievements[ach.id]) {
            me.achievements[ach.id] = Date.now();
          }
          if (unlocked) unlockedCount++;
          
          const status = unlocked ? '✅' : '🔒';
          text += `${status} ${ach.name}\n`;
          text += `   ${ach.desc}\n`;
          text += `   📊 Progresso: ${ach.progress}\n\n`;
        }
        
        text += `╭━━━━━━━━━━━━━━━━━━━━╮\n`;
        text += `│ 🏆 Total: ${unlockedCount}/${achievements.length} conquistas\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯`;
        
        saveEconomy(econ);
        return reply(text);
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [saveEconomy — start/dados/src/utils/database.js:1418](../funcoes/F01272.md)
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

`(me.bank || 0).toLocaleString`, `Date.now`


# C0090 — !pets

---
**Comando(s):** `!pets` / `!meuspets`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:9186 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:9187 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:9211 — `reply`:

````javascript
reply(text)
````

Envio em index.js:9281 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 9189:
````javascript
econ = loadEconomy()
````

Linha 9190:
````javascript
me = getEcoUser(econ, sender)
````

Linha 9201:
````javascript
text = `╭━━━⊱ 🐾 *SISTEMA DE PETS* ⊱━━━╮\n`
````

Linha 9202:
````javascript
text += `│ Você ainda não tem companheiros!\n`
````

Linha 9203:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 9204:
````javascript
text += `🦊 *PETS DISPONÍVEIS:*\n\n`
````

Linha 9205:
````javascript
text += `� *Lobo* - Veloz e leal\n`
````

Linha 9206:
````javascript
text += `🐉 *Dragão* - Poderoso e raro\n`
````

Linha 9207:
````javascript
text += `🔥 *Fênix* - Imortal e místico\n`
````

Linha 9208:
````javascript
text += `🐯 *Tigre* - Feroz e forte\n`
````

Linha 9209:
````javascript
text += `🦅 *Águia* - Ágil e preciso\n\n`
````

Linha 9210:
````javascript
text += `💡 Use ${prefix}adotar <nome> para começar!`
````

Linha 9214:
````javascript
text = `╭━━━⊱ 🐾 *MEUS PETS* ⊱━━━╮\n`
````

Linha 9215:
````javascript
text += `│ Treinador: *${pushname}*\n`
````

Linha 9216:
````javascript
text += `│ Total de Pets: ${me.pets.length}/5\n`
````

Linha 9217:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 9221:
````javascript
hungerBar = '█'.repeat(Math.floor(pet.hunger / 10)) + '░'.repeat(10 - Math.floor(pet.hunger / 10))
````

Linha 9222:
````javascript
moodBar = '█'.repeat(Math.floor(pet.mood / 10)) + '░'.repeat(10 - Math.floor(pet.mood / 10))
````

Linha 9225:
````javascript
statusEmoji = ''
````

Linha 9227:
````javascript
statusEmoji = ' ⚠️ FOME CRÍTICA'
````

Linha 9230:
````javascript
statusEmoji = ' 🍖 Com fome'
````

Linha 9234:
````javascript
statusEmoji += ' 😢 TRISTE'
````

Linha 9239:
````javascript
evolutionText = ''
````

Linha 9241:
````javascript
evolutionText = ` ${'⭐'.repeat(pet.evolutions)}`
````

Linha 9244:
````javascript
text += `${i + 1}. ${pet.emoji} *${pet.name}*${evolutionText}${statusEmoji}\n`
````

Linha 9245:
````javascript
text += `┌─────────────────\n`
````

Linha 9246:
````javascript
text += `│ 📊 Level ${pet.level} | 💫 ${pet.exp}/${pet.level * 100} EXP\n`
````

Linha 9247:
````javascript
text += `│ ❤️ HP: ${pet.hp}/${pet.maxHp}\n`
````

Linha 9248:
````javascript
text += `│ ⚔️ ATK: ${pet.attack} | 🛡️ DEF: ${pet.defense}\n`
````

Linha 9249:
````javascript
text += `│ ⚡ SPD: ${pet.speed}\n`
````

Linha 9250:
````javascript
text += `│ 🏆 ${pet.wins || 0}V | 💀 ${pet.losses || 0}D\n`
````

Linha 9254:
````javascript
text += `│ 📦 Equipado:\n`
````

Linha 9256:
````javascript
item = SHOP_ITEMS[itemId]
````

Linha 9258:
````javascript
slotIcon = slot === 'weapon' ? '⚔️' : slot === 'armor' ? '🛡️' : slot === 'shield' ? '🛡️' : slot === 'accessory' ? '💍' : '🧪'
````

Linha 9259:
````javascript
text += `│   ${slotIcon} ${item.name}\n`
````

Linha 9264:
````javascript
text += `│ 🍖 Fome: ${hungerBar} ${pet.hunger}%\n`
````

Linha 9265:
````javascript
text += `│ 😊 Humor: ${moodBar} ${pet.mood}%\n`
````

Linha 9266:
````javascript
text += `└─────────────────\n\n`
````

Linha 9270:
````javascript
text += `⚠️ *ATENÇÃO:* Alguns pets precisam de cuidados!\n\n`
````

Linha 9273:
````javascript
text += `🎮 *COMANDOS DISPONÍVEIS:*\n`
````

Linha 9274:
````javascript
text += `• ${prefix}alimentar <número>\n`
````

Linha 9275:
````javascript
text += `• ${prefix}treinar <número>\n`
````

Linha 9276:
````javascript
text += `• ${prefix}evoluir <número>\n`
````

Linha 9277:
````javascript
text += `• ${prefix}renomear <número> <nome>\n`
````

Linha 9278:
````javascript
text += `• ${prefix}batalha <número> @user\n\n`
````

Linha 9279:
````javascript
text += `💡 Seus pets perdem fome e humor com o tempo!`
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

### Retorno de applyPetDegradation — [index.js:1116](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:1116>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1117:
````javascript
return { changed: false };
````

Linha 1166:
````javascript
return { changed };
````

Montagem dos retornos:

Linha 1123:
````javascript
changed = false
````

Linha 1129:
````javascript
changed = true
````

Linha 1162:
````javascript
changed = true
````

### Retorno de saveEconomy — [start/dados/src/utils/database.js:1418](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1418>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
9186: se (!isGroup)
9187: se (!groupData.modorpg)
9192: se (!me.pets)
9196: se (degradation.changed)
9200: se (me.pets.length === 0)
9226: se (pet.hunger < 20)
9229: se (pet.hunger < 40)
9233: se (pet.mood < 20)
9240: se (pet.evolutions && pet.evolutions > 0)
9249: se (pet.speed)
9253: se (pet.equipment && Object.keys(pet.equipment).length > 0)
9257: se (item)
9269: se (hasWarnings)
````
Barreiras locais de papel/contexto:

index.js:9186
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:9184](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:9184>) até linha 9283.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'pets':
      case 'meuspets': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        if (!me.pets) me.pets = [];
        
        // Aplica degradação automática
        const degradation = applyPetDegradation(me.pets);
        if (degradation.changed) {
          saveEconomy(econ);
        }
        
        if (me.pets.length === 0) {
          let text = `╭━━━⊱ 🐾 *SISTEMA DE PETS* ⊱━━━╮\n`;
          text += `│ Você ainda não tem companheiros!\n`;
          text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          text += `🦊 *PETS DISPONÍVEIS:*\n\n`;
          text += `� *Lobo* - Veloz e leal\n`;
          text += `🐉 *Dragão* - Poderoso e raro\n`;
          text += `🔥 *Fênix* - Imortal e místico\n`;
          text += `🐯 *Tigre* - Feroz e forte\n`;
          text += `🦅 *Águia* - Ágil e preciso\n\n`;
          text += `💡 Use ${prefix}adotar <nome> para começar!`;
          return reply(text);
        }
        
        let text = `╭━━━⊱ 🐾 *MEUS PETS* ⊱━━━╮\n`;
        text += `│ Treinador: *${pushname}*\n`;
        text += `│ Total de Pets: ${me.pets.length}/5\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        
        let hasWarnings = false;
        me.pets.forEach((pet, i) => {
          const hungerBar = '█'.repeat(Math.floor(pet.hunger / 10)) + '░'.repeat(10 - Math.floor(pet.hunger / 10));
          const moodBar = '█'.repeat(Math.floor(pet.mood / 10)) + '░'.repeat(10 - Math.floor(pet.mood / 10));
          
          // Status de alerta
          let statusEmoji = '';
          if (pet.hunger < 20) {
            statusEmoji = ' ⚠️ FOME CRÍTICA';
            hasWarnings = true;
          } else if (pet.hunger < 40) {
            statusEmoji = ' 🍖 Com fome';
          }
          
          if (pet.mood < 20) {
            statusEmoji += ' 😢 TRISTE';
            hasWarnings = true;
          }
          
          // Mostra evolução atual
          let evolutionText = '';
          if (pet.evolutions && pet.evolutions > 0) {
            evolutionText = ` ${'⭐'.repeat(pet.evolutions)}`;
          }
          
          text += `${i + 1}. ${pet.emoji} *${pet.name}*${evolutionText}${statusEmoji}\n`;
          text += `┌─────────────────\n`;
          text += `│ 📊 Level ${pet.level} | 💫 ${pet.exp}/${pet.level * 100} EXP\n`;
          text += `│ ❤️ HP: ${pet.hp}/${pet.maxHp}\n`;
          text += `│ ⚔️ ATK: ${pet.attack} | 🛡️ DEF: ${pet.defense}\n`;
          if (pet.speed) text += `│ ⚡ SPD: ${pet.speed}\n`;
          text += `│ 🏆 ${pet.wins || 0}V | 💀 ${pet.losses || 0}D\n`;
          
          // Mostra equipamentos
          if (pet.equipment && Object.keys(pet.equipment).length > 0) {
            text += `│ 📦 Equipado:\n`;
            Object.entries(pet.equipment).forEach(([slot, itemId]) => {
              const item = SHOP_ITEMS[itemId];
              if (item) {
                const slotIcon = slot === 'weapon' ? '⚔️' : slot === 'armor' ? '🛡️' : slot === 'shield' ? '🛡️' : slot === 'accessory' ? '💍' : '🧪';
                text += `│   ${slotIcon} ${item.name}\n`;
              }
            });
          }
          
          text += `│ 🍖 Fome: ${hungerBar} ${pet.hunger}%\n`;
          text += `│ 😊 Humor: ${moodBar} ${pet.mood}%\n`;
          text += `└─────────────────\n\n`;
        });
        
        if (hasWarnings) {
          text += `⚠️ *ATENÇÃO:* Alguns pets precisam de cuidados!\n\n`;
        }
        
        text += `🎮 *COMANDOS DISPONÍVEIS:*\n`;
        text += `• ${prefix}alimentar <número>\n`;
        text += `• ${prefix}treinar <número>\n`;
        text += `• ${prefix}evoluir <número>\n`;
        text += `• ${prefix}renomear <número> <nome>\n`;
        text += `• ${prefix}batalha <número> @user\n\n`;
        text += `💡 Seus pets perdem fome e humor com o tempo!`;
        
        return reply(text);
        break;
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [applyPetDegradation — index.js:1116](../funcoes/F00032.md)
- [saveEconomy — start/dados/src/utils/database.js:1418](../funcoes/F01272.md)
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

`me.pets.forEach`, `'█'.repeat`, `Math.floor`, `'░'.repeat`, `'⭐'.repeat`, `Object.keys`, `Object.entries(pet.equipment).forEach`, `Object.entries`


# C0091 — !adotar

---
**Comando(s):** `!adotar` / `!adopt`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:9287 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:9288 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:9294 — `reply`:

````javascript
reply('🐾 Você já tem o máximo de 5 pets!')
````

Envio em index.js:9325 — `reply`:

````javascript
reply(text)
````

Envio em index.js:9330 — `reply`:

````javascript
reply(`💰 Você precisa de *${pet.cost.toLocaleString()}* moedas!\n\n💸 Você tem: ${me.wallet.toLocaleString()}\n❌ Faltam: ${(pet.cost - me.wallet).toLocaleString()}`)
````

Envio em index.js:9360 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 9290:
````javascript
econ = loadEconomy()
````

Linha 9291:
````javascript
me = getEcoUser(econ, sender)
````

Linha 9296:
````javascript
petTypes = {
          lobo: { emoji: '🐺', name: 'Lobo', type: 'lobo', hp: 100, attack: 15, defense: 10, speed: 18, cost: 5000, desc: 'Veloz e leal', element: 'normal' },
          dragao: { emoji: '🐉', name: 'Dragão', type: 'dragao', hp: 150, attack: 25, defense: 15, speed: 12, cost: 15000, desc: 'Poderoso e raro', element: 'fire' },
          fenix: { emoji: '🔥', name: 'Fênix', type: 'fenix', hp: 120, attack: 20, defense: 12, speed: 20, cost: 10000, desc: 'Imortal e místico', element: 'fire' },
          tigre: { emoji: '🐯', name: 'Tigre', type: 'tigre', hp: 110, attack: 18, defense: 11, speed: 16, cost: 7000, desc: 'Feroz e forte', element: 'normal' },
          aguia: { emoji: '🦅', name: 'Águia', type: 'aguia', hp: 90, attack: 22, defense: 8, speed: 25, cost: 6000, desc: 'Ágil e preciso', element: 'wind' }
        }
````

Linha 9305:
````javascript
inputType = (q || '').trim()
````

Linha 9306:
````javascript
type = matchParam(inputType, petTypes) || findKeyIgnoringAccents(petTypes, inputType)
````

Linha 9309:
````javascript
text = `╭━━━⊱ 🐾 *LOJA DE PETS* ⊱━━━╮\n`
````

Linha 9310:
````javascript
text += `│ Escolha seu companheiro!\n`
````

Linha 9311:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 9314:
````javascript
text += `${pet.emoji} *${pet.name}*\n`
````

Linha 9315:
````javascript
text += `┌─────────────────\n`
````

Linha 9316:
````javascript
text += `│ 📝 ${pet.desc}\n`
````

Linha 9317:
````javascript
text += `│ � Preço: ${pet.cost.toLocaleString()}\n`
````

Linha 9318:
````javascript
text += `│ ❤️ HP: ${pet.hp}\n`
````

Linha 9319:
````javascript
text += `│ ⚔️ ATK: ${pet.attack}\n`
````

Linha 9320:
````javascript
text += `│ 🛡️ DEF: ${pet.defense}\n`
````

Linha 9321:
````javascript
text += `└─────────────────\n\n`
````

Linha 9324:
````javascript
text += `�💡 Use ${prefix}adotar <nome> para adotar`
````

Linha 9328:
````javascript
pet = petTypes[type]
````

Linha 9350:
````javascript
text = `╭━━━⊱ 🎉 *ADOÇÃO REALIZADA!* ⊱━━━╮\n`
````

Linha 9351:
````javascript
text += `│\n`
````

Linha 9352:
````javascript
text += `│ Você adotou ${pet.emoji} *${pet.name}*!\n`
````

Linha 9353:
````javascript
text += `│\n`
````

Linha 9354:
````javascript
text += `│ ${pet.desc}\n`
````

Linha 9355:
````javascript
text += `│\n`
````

Linha 9356:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 9357:
````javascript
text += `💡 Use ${prefix}pets para ver seus companheiros\n`
````

Linha 9358:
````javascript
text += `⚠️ Lembre-se: seus pets precisam de cuidados regulares!`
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

### Retorno de matchParam — [start/dados/src/utils/helpers.js:418](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:418>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 429:
````javascript
return option;
````

Linha 436:
````javascript
return key;
````

### Retorno de findKeyIgnoringAccents — [start/dados/src/utils/helpers.js:287](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:287>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 293:
````javascript
return searchKey;
````

Linha 294:
````javascript
return normalizedSearch;
````

Linha 299:
````javascript
return key;
````

Montagem dos retornos:

Linha 290:
````javascript
normalizedSearch = normalizeParam(searchKey)
````

### Retorno de saveEconomy — [start/dados/src/utils/database.js:1418](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1418>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
9287: se (!isGroup)
9288: se (!groupData.modorpg)
9293: se (!me.pets)
9294: se (me.pets.length >= 5)
9308: se (!type || !petTypes[type])
9329: se (me.wallet < pet.cost)
````
Barreiras locais de papel/contexto:

index.js:9287
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:9285](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:9285>) até linha 9362.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'adotar':
      case 'adopt': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        if (!me.pets) me.pets = [];
        if (me.pets.length >= 5) return reply('🐾 Você já tem o máximo de 5 pets!');
        
        const petTypes = {
          lobo: { emoji: '🐺', name: 'Lobo', type: 'lobo', hp: 100, attack: 15, defense: 10, speed: 18, cost: 5000, desc: 'Veloz e leal', element: 'normal' },
          dragao: { emoji: '🐉', name: 'Dragão', type: 'dragao', hp: 150, attack: 25, defense: 15, speed: 12, cost: 15000, desc: 'Poderoso e raro', element: 'fire' },
          fenix: { emoji: '🔥', name: 'Fênix', type: 'fenix', hp: 120, attack: 20, defense: 12, speed: 20, cost: 10000, desc: 'Imortal e místico', element: 'fire' },
          tigre: { emoji: '🐯', name: 'Tigre', type: 'tigre', hp: 110, attack: 18, defense: 11, speed: 16, cost: 7000, desc: 'Feroz e forte', element: 'normal' },
          aguia: { emoji: '🦅', name: 'Águia', type: 'aguia', hp: 90, attack: 22, defense: 8, speed: 25, cost: 6000, desc: 'Ágil e preciso', element: 'wind' }
        };
        
        // Normaliza o parâmetro ignorando acentos
        const inputType = (q || '').trim();
        const type = matchParam(inputType, petTypes) || findKeyIgnoringAccents(petTypes, inputType);
        
        if (!type || !petTypes[type]) {
          let text = `╭━━━⊱ 🐾 *LOJA DE PETS* ⊱━━━╮\n`;
          text += `│ Escolha seu companheiro!\n`;
          text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          
          Object.entries(petTypes).forEach(([key, pet]) => {
            text += `${pet.emoji} *${pet.name}*\n`;
            text += `┌─────────────────\n`;
            text += `│ 📝 ${pet.desc}\n`;
            text += `│ � Preço: ${pet.cost.toLocaleString()}\n`;
            text += `│ ❤️ HP: ${pet.hp}\n`;
            text += `│ ⚔️ ATK: ${pet.attack}\n`;
            text += `│ 🛡️ DEF: ${pet.defense}\n`;
            text += `└─────────────────\n\n`;
          });
          
          text += `�💡 Use ${prefix}adotar <nome> para adotar`;
          return reply(text);
        }
        
        const pet = petTypes[type];
        if (me.wallet < pet.cost) {
          return reply(`💰 Você precisa de *${pet.cost.toLocaleString()}* moedas!\n\n💸 Você tem: ${me.wallet.toLocaleString()}\n❌ Faltam: ${(pet.cost - me.wallet).toLocaleString()}`);
        }
        
        me.wallet -= pet.cost;
        me.pets.push({
          ...pet,
          level: 1,
          maxHp: pet.hp,
          exp: 0,
          hunger: 100,
          mood: 100,
          wins: 0,
          losses: 0,
          equipment: {},
          evolutions: 0,
          lastUpdate: Date.now()
        });
        
        saveEconomy(econ);
        
        let text = `╭━━━⊱ 🎉 *ADOÇÃO REALIZADA!* ⊱━━━╮\n`;
        text += `│\n`;
        text += `│ Você adotou ${pet.emoji} *${pet.name}*!\n`;
        text += `│\n`;
        text += `│ ${pet.desc}\n`;
        text += `│\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        text += `💡 Use ${prefix}pets para ver seus companheiros\n`;
        text += `⚠️ Lembre-se: seus pets precisam de cuidados regulares!`;
        
        return reply(text);
        break;
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [matchParam — start/dados/src/utils/helpers.js:418](../funcoes/F01397.md)
- [findKeyIgnoringAccents — start/dados/src/utils/helpers.js:287](../funcoes/F01394.md)
- [saveEconomy — start/dados/src/utils/database.js:1418](../funcoes/F01272.md)
- [loadJsonFileSafe — start/dados/src/utils/helpers.js:716](../funcoes/F01414.md)
- [ensureEconomyDefaults — start/dados/src/utils/database.js:1843](../funcoes/F01288.md)
- [createDefaultEcoUser — start/dados/src/utils/database.js:1466](../funcoes/F01274.md)
- [migrateAndValidateEcoUser — start/dados/src/utils/database.js:1553](../funcoes/F01275.md)
- [normalizeParam — start/dados/src/utils/helpers.js:265](../funcoes/F01392.md)
- [resolveParamAlias — start/dados/src/utils/helpers.js:398](../funcoes/F01396.md)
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

`(q || '').trim`, `Object.entries(petTypes).forEach`, `Object.entries`, `pet.cost.toLocaleString`, `me.wallet.toLocaleString`, `(pet.cost - me.wallet).toLocaleString`, `me.pets.push`, `Date.now`


# C0092 — !alimentar

---
**Comando(s):** `!alimentar` / `!feed`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:9366 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:9367 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:9372 — `reply`:

````javascript
reply('🐾 Você não tem pets para alimentar!')
````

Envio em index.js:9379 — `reply`:

````javascript
reply(`❌ Pet inválido! Use ${prefix}pets para ver seus pets e escolha um número.`)
````

Envio em index.js:9385 — `reply`:

````javascript
reply(`💰 Você precisa de ${foodCost} moedas para comprar comida!`)
````

Envio em index.js:9386 — `reply`:

````javascript
reply(`🍖 ${pet.emoji} *${pet.name}* já está satisfeito!`)
````

Envio em index.js:9412 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 9369:
````javascript
econ = loadEconomy()
````

Linha 9370:
````javascript
me = getEcoUser(econ, sender)
````

Linha 9377:
````javascript
index = parseInt(q) - 1
````

Linha 9382:
````javascript
pet = me.pets[index]
````

Linha 9383:
````javascript
foodCost = 100
````

Linha 9389:
````javascript
hungerGain = 30 + Math.floor(Math.random() * 20)
````

Linha 9402:
````javascript
text = `╭━━━⊱ 🍖 *ALIMENTAÇÃO* ⊱━━━╮\n`
````

Linha 9403:
````javascript
text += `│ ${pet.emoji} *${pet.name}* comeu!\n`
````

Linha 9404:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 9405:
````javascript
text += `😊 Humor: ${pet.mood}/100 (+10)\n`
````

Linha 9406:
````javascript
text += `🍖 Fome: ${pet.hunger}/100 (+${hungerGain})\n`
````

Linha 9408:
````javascript
text += `❤️ HP: ${pet.hp}/${pet.maxHp} (recuperando)\n`
````

Linha 9410:
````javascript
text += `\n💸 Custo: -${foodCost} moedas`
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

### Retorno de applyPetDegradation — [index.js:1116](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:1116>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1117:
````javascript
return { changed: false };
````

Linha 1166:
````javascript
return { changed };
````

Montagem dos retornos:

Linha 1123:
````javascript
changed = false
````

Linha 1129:
````javascript
changed = true
````

Linha 1162:
````javascript
changed = true
````

### Retorno de saveEconomy — [start/dados/src/utils/database.js:1418](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1418>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
9366: se (!isGroup)
9367: se (!groupData.modorpg)
9372: se (!me.pets || me.pets.length === 0)
9378: se (isNaN(index) || index < 0 || index >= me.pets.length)
9385: se (me.wallet < foodCost)
9386: se (pet.hunger >= 100)
9395: se (pet.hp < pet.maxHp)
9407: se (pet.hp < pet.maxHp)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
9383: foodCost = 100
9396: hpRecover = Math.floor(pet.maxHp * 0.1)
````
Barreiras locais de papel/contexto:

index.js:9366
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:9364](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:9364>) até linha 9414.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'alimentar':
      case 'feed': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        if (!me.pets || me.pets.length === 0) return reply('🐾 Você não tem pets para alimentar!');
        
        // Aplica degradação antes de alimentar
        applyPetDegradation(me.pets);
        
        const index = parseInt(q) - 1;
        if (isNaN(index) || index < 0 || index >= me.pets.length) {
          return reply(`❌ Pet inválido! Use ${prefix}pets para ver seus pets e escolha um número.`);
        }
        
        const pet = me.pets[index];
        const foodCost = 100;
        
        if (me.wallet < foodCost) return reply(`💰 Você precisa de ${foodCost} moedas para comprar comida!`);
        if (pet.hunger >= 100) return reply(`🍖 ${pet.emoji} *${pet.name}* já está satisfeito!`);
        
        me.wallet -= foodCost;
        const hungerGain = 30 + Math.floor(Math.random() * 20);
        pet.hunger = Math.min(100, pet.hunger + hungerGain);
        pet.mood = Math.min(100, pet.mood + 10);
        pet.lastUpdate = Date.now(); // Atualiza timestamp
        
        // Recupera HP se estava perdendo
        if (pet.hp < pet.maxHp) {
          const hpRecover = Math.floor(pet.maxHp * 0.1);
          pet.hp = Math.min(pet.maxHp, pet.hp + hpRecover);
        }
        
        saveEconomy(econ);
        
        let text = `╭━━━⊱ 🍖 *ALIMENTAÇÃO* ⊱━━━╮\n`;
        text += `│ ${pet.emoji} *${pet.name}* comeu!\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        text += `😊 Humor: ${pet.mood}/100 (+10)\n`;
        text += `🍖 Fome: ${pet.hunger}/100 (+${hungerGain})\n`;
        if (pet.hp < pet.maxHp) {
          text += `❤️ HP: ${pet.hp}/${pet.maxHp} (recuperando)\n`;
        }
        text += `\n💸 Custo: -${foodCost} moedas`;
        
        return reply(text);
        break;
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [applyPetDegradation — index.js:1116](../funcoes/F00032.md)
- [saveEconomy — start/dados/src/utils/database.js:1418](../funcoes/F01272.md)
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

`parseInt`, `isNaN`, `Math.floor`, `Math.random`, `Math.min`, `Date.now`


# C0093 — !treinar

---
**Comando(s):** `!treinar` / `!train`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:9418 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:9419 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:9424 — `reply`:

````javascript
reply('🐾 Você não tem pets para treinar!')
````

Envio em index.js:9431 — `reply`:

````javascript
reply(`❌ Pet inválido! Use ${prefix}pets para ver seus pets.`)
````

Envio em index.js:9435 — `reply`:

````javascript
reply(`🍖 ${pet.emoji} *${pet.name}* está com muita fome! Alimente-o primeiro.`)
````

Envio em index.js:9440 — `reply`:

````javascript
reply(`⏰ ${pet.emoji} *${pet.name}* está cansado!\n\n🕐 Aguarde *${remaining} minutos*`)
````

Envio em index.js:9481 — `reply`:

````javascript
reply(text)
````

Envio em index.js:9490 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 9421:
````javascript
econ = loadEconomy()
````

Linha 9422:
````javascript
me = getEcoUser(econ, sender)
````

Linha 9429:
````javascript
index = parseInt(q) - 1
````

Linha 9434:
````javascript
pet = me.pets[index]
````

Linha 9437:
````javascript
now = Date.now()
````

Linha 9439:
````javascript
remaining = Math.ceil((3600000 - (now - pet.lastTrain)) / 60000)
````

Linha 9443:
````javascript
expGain = 50 + Math.floor(Math.random() * 30)
````

Linha 9451:
````javascript
text = `╭━━━⊱ 💪 *TREINAMENTO* ⊱━━━╮\n`
````

Linha 9452:
````javascript
text += `│ ${pet.emoji} *${pet.name}* treinou!\n`
````

Linha 9453:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 9457:
````javascript
atkGain = 2 + Math.floor(Math.random() * 3)
````

Linha 9458:
````javascript
defGain = 1 + Math.floor(Math.random() * 2)
````

Linha 9459:
````javascript
hpGain = 10 + Math.floor(Math.random() * 10)
````

Linha 9467:
````javascript
text += `╭━━━⊱ � *PET EVOLUIU!* � ⊱━━━╮\n`
````

Linha 9468:
````javascript
text += `│\n`
````

Linha 9469:
````javascript
text += `│ 🐾 *${pet.name}* ${pet.emoji}\n`
````

Linha 9470:
````javascript
text += `│\n`
````

Linha 9471:
````javascript
text += `│ 📊 *Nível:* ${pet.level - 1} ➜ *${pet.level}*\n`
````

Linha 9472:
````javascript
text += `│\n`
````

Linha 9473:
````javascript
text += `│ ⚔️ *ATK:* ${pet.attack - atkGain} ➜ *${pet.attack}* *(+${atkGain})*\n`
````

Linha 9474:
````javascript
text += `│ 🛡️ *DEF:* ${pet.defense - defGain} ➜ *${pet.defense}* *(+${defGain})*\n`
````

Linha 9475:
````javascript
text += `│ ❤️ *HP:* ${pet.maxHp - hpGain} ➜ *${pet.maxHp}* *(+${hpGain})*\n`
````

Linha 9476:
````javascript
text += `│\n`
````

Linha 9477:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━━━━╯\n`
````

Linha 9478:
````javascript
text += `\n✨ *Seu pet ficou mais forte!* ✨`
````

Linha 9484:
````javascript
text += `✨ EXP: +${expGain}\n`
````

Linha 9485:
````javascript
text += `📊 Progresso: ${pet.exp}/${pet.level * 100}\n`
````

Linha 9486:
````javascript
text += `🍖 Fome: ${pet.hunger}/100\n\n`
````

Linha 9487:
````javascript
text += `💡 ${pet.exp} de ${pet.level * 100} para o próximo nível`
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

### Retorno de applyPetDegradation — [index.js:1116](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:1116>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1117:
````javascript
return { changed: false };
````

Linha 1166:
````javascript
return { changed };
````

Montagem dos retornos:

Linha 1123:
````javascript
changed = false
````

Linha 1129:
````javascript
changed = true
````

Linha 1162:
````javascript
changed = true
````

### Retorno de updateQuestProgress — [start/dados/src/utils/database.js:2031](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2031>)

### Retorno de saveEconomy — [start/dados/src/utils/database.js:1418](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1418>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
9418: se (!isGroup)
9419: se (!groupData.modorpg)
9424: se (!me.pets || me.pets.length === 0)
9430: se (isNaN(index) || index < 0 || index >= me.pets.length)
9435: se (pet.hunger < 30)
9438: se (pet.lastTrain && (now - pet.lastTrain) < 3600000)
9455: se (pet.exp >= pet.level * 100)
````
Barreiras locais de papel/contexto:

index.js:9418
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:9416](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:9416>) até linha 9492.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'treinar':
      case 'train': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        if (!me.pets || me.pets.length === 0) return reply('🐾 Você não tem pets para treinar!');
        
        // Aplica degradação antes de treinar
        applyPetDegradation(me.pets);
        
        const index = parseInt(q) - 1;
        if (isNaN(index) || index < 0 || index >= me.pets.length) {
          return reply(`❌ Pet inválido! Use ${prefix}pets para ver seus pets.`);
        }
        
        const pet = me.pets[index];
        if (pet.hunger < 30) return reply(`🍖 ${pet.emoji} *${pet.name}* está com muita fome! Alimente-o primeiro.`);
        
        const now = Date.now();
        if (pet.lastTrain && (now - pet.lastTrain) < 3600000) {
          const remaining = Math.ceil((3600000 - (now - pet.lastTrain)) / 60000);
          return reply(`⏰ ${pet.emoji} *${pet.name}* está cansado!\n\n🕐 Aguarde *${remaining} minutos*`);
        }
        
        const expGain = 50 + Math.floor(Math.random() * 30);
        pet.exp = (pet.exp || 0) + expGain;
        pet.hunger = Math.max(0, pet.hunger - 20);
        pet.lastTrain = now;
        
        // Atualiza missão de treinar pet
        updateQuestProgress(me, 'train_pet', 1);
        
        let text = `╭━━━⊱ 💪 *TREINAMENTO* ⊱━━━╮\n`;
        text += `│ ${pet.emoji} *${pet.name}* treinou!\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        
        if (pet.exp >= pet.level * 100) {
          pet.level++;
          const atkGain = 2 + Math.floor(Math.random() * 3);
          const defGain = 1 + Math.floor(Math.random() * 2);
          const hpGain = 10 + Math.floor(Math.random() * 10);
          
          pet.attack += atkGain;
          pet.defense += defGain;
          pet.maxHp += hpGain;
          pet.hp = pet.maxHp;
          pet.exp = 0;
          
          text += `╭━━━⊱ � *PET EVOLUIU!* � ⊱━━━╮\n`;
          text += `│\n`;
          text += `│ 🐾 *${pet.name}* ${pet.emoji}\n`;
          text += `│\n`;
          text += `│ 📊 *Nível:* ${pet.level - 1} ➜ *${pet.level}*\n`;
          text += `│\n`;
          text += `│ ⚔️ *ATK:* ${pet.attack - atkGain} ➜ *${pet.attack}* *(+${atkGain})*\n`;
          text += `│ 🛡️ *DEF:* ${pet.defense - defGain} ➜ *${pet.defense}* *(+${defGain})*\n`;
          text += `│ ❤️ *HP:* ${pet.maxHp - hpGain} ➜ *${pet.maxHp}* *(+${hpGain})*\n`;
          text += `│\n`;
          text += `╰━━━━━━━━━━━━━━━━━━━━━━━╯\n`;
          text += `\n✨ *Seu pet ficou mais forte!* ✨`;
          
          saveEconomy(econ);
          return reply(text);
        }
        
        text += `✨ EXP: +${expGain}\n`;
        text += `📊 Progresso: ${pet.exp}/${pet.level * 100}\n`;
        text += `🍖 Fome: ${pet.hunger}/100\n\n`;
        text += `💡 ${pet.exp} de ${pet.level * 100} para o próximo nível`;
        
        saveEconomy(econ);
        return reply(text);
        break;
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [applyPetDegradation — index.js:1116](../funcoes/F00032.md)
- [updateQuestProgress — start/dados/src/utils/database.js:2031](../funcoes/F01295.md)
- [saveEconomy — start/dados/src/utils/database.js:1418](../funcoes/F01272.md)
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

`parseInt`, `isNaN`, `Date.now`, `Math.ceil`, `Math.floor`, `Math.random`, `Math.max`


# C0094 — !evoluirpet

---
**Comando(s):** `!evoluirpet` / `!evolve`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:9496 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:9497 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:9502 — `reply`:

````javascript
reply('🐾 Você não tem pets para evoluir!')
````

Envio em index.js:9507 — `reply`:

````javascript
reply(`❌ Pet inválido! Use ${prefix}pets para ver seus pets.`)
````

Envio em index.js:9544 — `reply`:

````javascript
reply(`❌ ${pet.emoji} *${pet.name}* já atingiu sua forma máxima!`)
````

Envio em index.js:9551 — `reply`:

````javascript
reply(`❌ ${pet.emoji} *${pet.name}* precisa estar no nível ${nextEvolution.reqLevel}!\n\n📊 Nível atual: ${pet.level}`)
````

Envio em index.js:9559 — `reply`:

````javascript
reply(`❌ Você precisa de uma *Pedra da Evolução* para evoluir seu pet!\n\n🛒 Compre na ${prefix}loja ou ganhe em batalhas de pets.`)
````

Envio em index.js:9611 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 9499:
````javascript
econ = loadEconomy()
````

Linha 9500:
````javascript
me = getEcoUser(econ, sender)
````

Linha 9505:
````javascript
index = parseInt(q) - 1
````

Linha 9510:
````javascript
pet = me.pets[index]
````

Linha 9514:
````javascript
evolutionData = {
          lobo: [
            { name: 'Lobo Alpha', emoji: '🐺⭐', reqLevel: 10, atkBonus: 15, defBonus: 8, hpBonus: 50, spdBonus: 10 },
            { name: 'Lobo Lunar', emoji: '🌙🐺', reqLevel: 25, atkBonus: 30, defBonus: 18, hpBonus: 120, spdBonus: 25 },
            { name: 'Fenrir Despertado', emoji: '🐺💫', reqLevel: 50, atkBonus: 60, defBonus: 40, hpBonus: 250, spdBonus: 50 }
          ],
          dragao: [
            { name: 'Dragão de Fogo', emoji: '🐲🔥', reqLevel: 15, atkBonus: 25, defBonus: 15, hpBonus: 80, spdBonus: 5 },
            { name: 'Dragão Ancião', emoji: '🐉⚡', reqLevel: 30, atkBonus: 50, defBonus: 35, hpBonus: 180, spdBonus: 15 },
            { name: 'Dragão Despertado', emoji: '🐉💥', reqLevel: 60, atkBonus: 100, defBonus: 70, hpBonus: 400, spdBonus: 30 }
          ],
          fenix: [
            { name: 'Fênix Flamejante', emoji: '🔥⭐', reqLevel: 12, atkBonus: 20, defBonus: 10, hpBonus: 60, spdBonus: 15 },
            { name: 'Fênix Imortal', emoji: '🔥💫', reqLevel: 28, atkBonus: 40, defBonus: 25, hpBonus: 150, spdBonus: 35 },
            { name: 'Fênix Celestial', emoji: '🔥👑', reqLevel: 55, atkBonus: 80, defBonus: 50, hpBonus: 320, spdBonus: 70 }
          ],
          tigre: [
            { name: 'Tigre Real', emoji: '🐯👑', reqLevel: 10, atkBonus: 18, defBonus: 10, hpBonus: 55, spdBonus: 12 },
            { name: 'Tigre de Jade', emoji: '🐯💚', reqLevel: 25, atkBonus: 35, defBonus: 22, hpBonus: 130, spdBonus: 28 },
            { name: 'Tigre Divino', emoji: '🐯⚡', reqLevel: 50, atkBonus: 70, defBonus: 45, hpBonus: 280, spdBonus: 55 }
          ],
          aguia: [
            { name: 'Águia Majestosa', emoji: '🦅⭐', reqLevel: 10, atkBonus: 22, defBonus: 7, hpBonus: 45, spdBonus: 20 },
            { name: 'Águia Dourada', emoji: '🦅👑', reqLevel: 25, atkBonus: 45, defBonus: 15, hpBonus: 110, spdBonus: 45 },
            { name: 'Grifo Lendário', emoji: '🦅💫', reqLevel: 50, atkBonus: 90, defBonus: 35, hpBonus: 240, spdBonus: 90 }
          ]
        }
````

Linha 9542:
````javascript
petEvolutions = evolutionData[pet.type]
````

Linha 9547:
````javascript
nextEvolution = petEvolutions[pet.evolutions]
````

Linha 9569:
````javascript
oldName = pet.name
````

Linha 9570:
````javascript
oldEmoji = pet.emoji
````

Linha 9571:
````javascript
oldStats = {
          attack: pet.attack,
          defense: pet.defense,
          maxHp: pet.maxHp,
          speed: pet.speed || 0
        }
````

Linha 9589:
````javascript
text = `╭━━━⊱ ✨ *EVOLUÇÃO CONCLUÍDA!* ✨ ⊱━━━╮\n`
````

Linha 9590:
````javascript
text += `│\n`
````

Linha 9591:
````javascript
text += `│ ${oldEmoji} ➜ ${pet.emoji}\n`
````

Linha 9592:
````javascript
text += `│\n`
````

Linha 9593:
````javascript
text += `│ 🎉 *${oldName}* evoluiu para\n`
````

Linha 9594:
````javascript
text += `│ 🌟 *${pet.name}*!\n`
````

Linha 9595:
````javascript
text += `│\n`
````

Linha 9596:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 9597:
````javascript
text += `📊 *NOVOS ATRIBUTOS:*\n\n`
````

Linha 9598:
````javascript
text += `⚔️ *ATK:* ${oldStats.attack} ➜ ${pet.attack} *(+${nextEvolution.atkBonus})*\n`
````

Linha 9599:
````javascript
text += `🛡️ *DEF:* ${oldStats.defense} ➜ ${pet.defense} *(+${nextEvolution.defBonus})*\n`
````

Linha 9600:
````javascript
text += `❤️ *HP:* ${oldStats.maxHp} ➜ ${pet.maxHp} *(+${nextEvolution.hpBonus})*\n`
````

Linha 9601:
````javascript
text += `⚡ *SPD:* ${oldStats.speed} ➜ ${pet.speed} *(+${nextEvolution.spdBonus})*\n\n`
````

Linha 9604:
````javascript
next = petEvolutions[pet.evolutions]
````

Linha 9605:
````javascript
text += `🔮 *Próxima Evolução:* ${next.name} ${next.emoji}\n`
````

Linha 9606:
````javascript
text += `📊 *Requisito:* Nível ${next.reqLevel}\n`
````

Linha 9608:
````javascript
text += `👑 *${pet.name}* atingiu sua FORMA FINAL!`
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

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
9496: se (!isGroup)
9497: se (!groupData.modorpg)
9502: se (!me.pets || me.pets.length === 0)
9503: se (!me.items)
9506: se (isNaN(index) || index < 0 || index >= me.pets.length)
9511: se (!pet.evolutions)
9543: se (!petEvolutions || pet.evolutions >= petEvolutions.length)
9550: se (pet.level < nextEvolution.reqLevel)
9558: se (!hasStoneInInventory && !hasStoneInItems)
9563: se (hasStoneInInventory)
9603: se (pet.evolutions < petEvolutions.length)
````
Barreiras locais de papel/contexto:

index.js:9496
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:9494](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:9494>) até linha 9613.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'evoluirpet':
      case 'evolve': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        if (!me.pets || me.pets.length === 0) return reply('🐾 Você não tem pets para evoluir!');
        if (!me.items) me.items = {};
        
        const index = parseInt(q) - 1;
        if (isNaN(index) || index < 0 || index >= me.pets.length) {
          return reply(`❌ Pet inválido! Use ${prefix}pets para ver seus pets.`);
        }
        
        const pet = me.pets[index];
        if (!pet.evolutions) pet.evolutions = 0;
        
        // Sistema de evoluções: cada pet pode evoluir 3 vezes
        const evolutionData = {
          lobo: [
            { name: 'Lobo Alpha', emoji: '🐺⭐', reqLevel: 10, atkBonus: 15, defBonus: 8, hpBonus: 50, spdBonus: 10 },
            { name: 'Lobo Lunar', emoji: '🌙🐺', reqLevel: 25, atkBonus: 30, defBonus: 18, hpBonus: 120, spdBonus: 25 },
            { name: 'Fenrir Despertado', emoji: '🐺💫', reqLevel: 50, atkBonus: 60, defBonus: 40, hpBonus: 250, spdBonus: 50 }
          ],
          dragao: [
            { name: 'Dragão de Fogo', emoji: '🐲🔥', reqLevel: 15, atkBonus: 25, defBonus: 15, hpBonus: 80, spdBonus: 5 },
            { name: 'Dragão Ancião', emoji: '🐉⚡', reqLevel: 30, atkBonus: 50, defBonus: 35, hpBonus: 180, spdBonus: 15 },
            { name: 'Dragão Despertado', emoji: '🐉💥', reqLevel: 60, atkBonus: 100, defBonus: 70, hpBonus: 400, spdBonus: 30 }
          ],
          fenix: [
            { name: 'Fênix Flamejante', emoji: '🔥⭐', reqLevel: 12, atkBonus: 20, defBonus: 10, hpBonus: 60, spdBonus: 15 },
            { name: 'Fênix Imortal', emoji: '🔥💫', reqLevel: 28, atkBonus: 40, defBonus: 25, hpBonus: 150, spdBonus: 35 },
            { name: 'Fênix Celestial', emoji: '🔥👑', reqLevel: 55, atkBonus: 80, defBonus: 50, hpBonus: 320, spdBonus: 70 }
          ],
          tigre: [
            { name: 'Tigre Real', emoji: '🐯👑', reqLevel: 10, atkBonus: 18, defBonus: 10, hpBonus: 55, spdBonus: 12 },
            { name: 'Tigre de Jade', emoji: '🐯💚', reqLevel: 25, atkBonus: 35, defBonus: 22, hpBonus: 130, spdBonus: 28 },
            { name: 'Tigre Divino', emoji: '🐯⚡', reqLevel: 50, atkBonus: 70, defBonus: 45, hpBonus: 280, spdBonus: 55 }
          ],
          aguia: [
            { name: 'Águia Majestosa', emoji: '🦅⭐', reqLevel: 10, atkBonus: 22, defBonus: 7, hpBonus: 45, spdBonus: 20 },
            { name: 'Águia Dourada', emoji: '🦅👑', reqLevel: 25, atkBonus: 45, defBonus: 15, hpBonus: 110, spdBonus: 45 },
            { name: 'Grifo Lendário', emoji: '🦅💫', reqLevel: 50, atkBonus: 90, defBonus: 35, hpBonus: 240, spdBonus: 90 }
          ]
        };
        
        const petEvolutions = evolutionData[pet.type];
        if (!petEvolutions || pet.evolutions >= petEvolutions.length) {
          return reply(`❌ ${pet.emoji} *${pet.name}* já atingiu sua forma máxima!`);
        }
        
        const nextEvolution = petEvolutions[pet.evolutions];
        
        // Verifica requisitos
        if (pet.level < nextEvolution.reqLevel) {
          return reply(`❌ ${pet.emoji} *${pet.name}* precisa estar no nível ${nextEvolution.reqLevel}!\n\n📊 Nível atual: ${pet.level}`);
        }
        
        // Verifica pedra da evolução (verifica em inventory e items)
        const hasStoneInInventory = me.inventory?.evolution_stone && me.inventory.evolution_stone >= 1;
        const hasStoneInItems = me.items?.evolution_stone && me.items.evolution_stone >= 1;
        
        if (!hasStoneInInventory && !hasStoneInItems) {
          return reply(`❌ Você precisa de uma *Pedra da Evolução* para evoluir seu pet!\n\n🛒 Compre na ${prefix}loja ou ganhe em batalhas de pets.`);
        }
        
        // Consome a pedra (verifica onde está)
        if (hasStoneInInventory) {
          me.inventory.evolution_stone--;
        } else {
          me.items.evolution_stone--;
        }
        
        const oldName = pet.name;
        const oldEmoji = pet.emoji;
        const oldStats = {
          attack: pet.attack,
          defense: pet.defense,
          maxHp: pet.maxHp,
          speed: pet.speed || 0
        };
        
        pet.name = nextEvolution.name;
        pet.emoji = nextEvolution.emoji;
        pet.attack += nextEvolution.atkBonus;
        pet.defense += nextEvolution.defBonus;
        pet.maxHp += nextEvolution.hpBonus;
        pet.speed = (pet.speed || 0) + nextEvolution.spdBonus;
        pet.hp = pet.maxHp;
        pet.evolutions++;
        
        saveEconomy(econ);
        
        let text = `╭━━━⊱ ✨ *EVOLUÇÃO CONCLUÍDA!* ✨ ⊱━━━╮\n`;
        text += `│\n`;
        text += `│ ${oldEmoji} ➜ ${pet.emoji}\n`;
        text += `│\n`;
        text += `│ 🎉 *${oldName}* evoluiu para\n`;
        text += `│ 🌟 *${pet.name}*!\n`;
        text += `│\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        text += `📊 *NOVOS ATRIBUTOS:*\n\n`;
        text += `⚔️ *ATK:* ${oldStats.attack} ➜ ${pet.attack} *(+${nextEvolution.atkBonus})*\n`;
        text += `🛡️ *DEF:* ${oldStats.defense} ➜ ${pet.defense} *(+${nextEvolution.defBonus})*\n`;
        text += `❤️ *HP:* ${oldStats.maxHp} ➜ ${pet.maxHp} *(+${nextEvolution.hpBonus})*\n`;
        text += `⚡ *SPD:* ${oldStats.speed} ➜ ${pet.speed} *(+${nextEvolution.spdBonus})*\n\n`;
        
        if (pet.evolutions < petEvolutions.length) {
          const next = petEvolutions[pet.evolutions];
          text += `🔮 *Próxima Evolução:* ${next.name} ${next.emoji}\n`;
          text += `📊 *Requisito:* Nível ${next.reqLevel}\n`;
        } else {
          text += `👑 *${pet.name}* atingiu sua FORMA FINAL!`;
        }
        
        return reply(text);
        break;
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [saveEconomy — start/dados/src/utils/database.js:1418](../funcoes/F01272.md)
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

`parseInt`, `isNaN`


# C0095 — !renomearpet

---
**Comando(s):** `!renomearpet` / `!renamepet`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:9617 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:9618 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:9623 — `reply`:

````javascript
reply('🐾 Você não tem pets!')
````

Envio em index.js:9630 — `reply`:

````javascript
reply(`❌ Pet inválido!`)
````

Envio em index.js:9634 — `reply`:

````javascript
reply(`❌ Nome muito curto! Mínimo 2 caracteres.`)
````

Envio em index.js:9638 — `reply`:

````javascript
reply(`❌ Nome muito longo! Máximo 20 caracteres.`)
````

Envio em index.js:9646 — `reply`:

````javascript
reply(`💰 Renomear custa ${cost} moedas!`)
````

Envio em index.js:9653 — `reply`:

````javascript
reply(`✏️ ${pet.emoji} *${oldName}* agora se chama *${pet.name}*!\n\n💸 Custo: -${cost} moedas`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 9620:
````javascript
econ = loadEconomy()
````

Linha 9621:
````javascript
me = getEcoUser(econ, sender)
````

Linha 9625:
````javascript
args = q.split(' ')
````

Linha 9626:
````javascript
index = parseInt(args[0]) - 1
````

Linha 9641:
````javascript
pet = me.pets[index]
````

Linha 9642:
````javascript
oldName = pet.name
````

Linha 9643:
````javascript
cost = 500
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

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
9617: se (!isGroup)
9618: se (!groupData.modorpg)
9623: se (!me.pets || me.pets.length === 0)
9629: se (isNaN(index) || index < 0 || index >= me.pets.length)
9633: se (!newName || newName.length < 2)
9637: se (newName.length > 20)
9645: se (me.wallet < cost)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
9643: cost = 500
````
Barreiras locais de papel/contexto:

index.js:9617
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:9615](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:9615>) até linha 9655.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'renomearpet':
      case 'renamepet': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        if (!me.pets || me.pets.length === 0) return reply('🐾 Você não tem pets!');
        
        const args = q.split(' ');
        const index = parseInt(args[0]) - 1;
        const newName = args.slice(1).join(' ');
        
        if (isNaN(index) || index < 0 || index >= me.pets.length) {
          return reply(`❌ Pet inválido!`);
        }
        
        if (!newName || newName.length < 2) {
          return reply(`❌ Nome muito curto! Mínimo 2 caracteres.`);
        }
        
        if (newName.length > 20) {
          return reply(`❌ Nome muito longo! Máximo 20 caracteres.`);
        }
        
        const pet = me.pets[index];
        const oldName = pet.name;
        const cost = 500;
        
        if (me.wallet < cost) {
          return reply(`💰 Renomear custa ${cost} moedas!`);
        }
        
        me.wallet -= cost;
        pet.name = newName.substring(0, 20);
        
        saveEconomy(econ);
        return reply(`✏️ ${pet.emoji} *${oldName}* agora se chama *${pet.name}*!\n\n💸 Custo: -${cost} moedas`);
        break;
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [saveEconomy — start/dados/src/utils/database.js:1418](../funcoes/F01272.md)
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

`q.split`, `parseInt`, `args.slice(1).join`, `args.slice`, `isNaN`, `newName.substring`


# C0096 — !batalhapet

---
**Comando(s):** `!batalhapet` / `!petbattle`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:9659 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:9660 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:9670 — `reply`:

````javascript
reply(`⏰ Você acabou de batalhar. Aguarde *${remaining} minutos*.`)
````

Envio em index.js:9673 — `reply`:

````javascript
reply(`❌ Marque alguém para batalhar!\n\n💡 Uso: ${prefix}batalha <número> @user`)
````

Envio em index.js:9674 — `reply`:

````javascript
reply('❌ Você não pode batalhar contra si mesmo!')
````

Envio em index.js:9678 — `reply`:

````javascript
reply('🐾 Você não tem pets!')
````

Envio em index.js:9680 — `reply`:

````javascript
reply('❌ Seu oponente não tem pets!')
````

Envio em index.js:9687 — `reply`:

````javascript
reply(`❌ Pet inválido! Use ${prefix}pets para ver.`)
````

Envio em index.js:9871 — `reply`:

````javascript
reply(battleLog, { mentions: [target] })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 9662:
````javascript
econ = loadEconomy()
````

Linha 9663:
````javascript
me = getEcoUser(econ, sender)
````

Linha 9664:
````javascript
target = (menc_jid2 && menc_jid2[0]) || null
````

Linha 9665:
````javascript
now = Date.now()
````

Linha 9667:
````javascript
PET_BATTLE_COOLDOWN = 10 * 60 * 1000
````

Linha 9669:
````javascript
remaining = Math.ceil((PET_BATTLE_COOLDOWN - (now - me.lastPetBattle)) / 60000)
````

Linha 9676:
````javascript
opponent = getEcoUser(econ, target)
````

Linha 9683:
````javascript
args = q.split(' ')
````

Linha 9684:
````javascript
myIndex = parseInt(args[0]) - 1
````

Linha 9690:
````javascript
myPet = me.pets[myIndex]
````

Linha 9691:
````javascript
oppPet = opponent.pets[Math.floor(Math.random() * opponent.pets.length)]
````

Linha 9699:
````javascript
calcStats = (pet) => {
          let totalAtk = pet.attack;
          let totalDef = pet.defense;
          let totalSpd = pet.speed || 0;
          let critBonus = 0;
          let advantage = null;
          
          Object.entries(pet.equipment || {}).forEach(([slot, itemId]) => {
            const item = SHOP_ITEMS[itemId];
            if (item) {
              totalAtk += item.stats?.attack || 0;
              totalDef += item.stats?.defense || 0;
              totalSpd += item.stats?.speed || 0;
              critBonus += item.stats?.critBonus || 0;
              if (item.advantage) advantage = item.advantage;
            }
          });
          
          return { totalAtk, totalDef, totalSpd, critBonus, advantage };
        }
````

Linha 9700:
````javascript
totalAtk = pet.attack
````

Linha 9701:
````javascript
totalDef = pet.defense
````

Linha 9702:
````javascript
totalSpd = pet.speed || 0
````

Linha 9703:
````javascript
critBonus = 0
````

Linha 9704:
````javascript
advantage = null
````

Linha 9707:
````javascript
item = SHOP_ITEMS[itemId]
````

Linha 9709:
````javascript
totalAtk += item.stats?.attack || 0
````

Linha 9710:
````javascript
totalDef += item.stats?.defense || 0
````

Linha 9711:
````javascript
totalSpd += item.stats?.speed || 0
````

Linha 9712:
````javascript
critBonus += item.stats?.critBonus || 0
````

Linha 9713:
````javascript
advantage = item.advantage
````

Linha 9720:
````javascript
myStats = calcStats(myPet)
````

Linha 9721:
````javascript
oppStats = calcStats(oppPet)
````

Linha 9724:
````javascript
hasAdvantage = myStats.advantage === oppPet.type
````

Linha 9725:
````javascript
oppHasAdvantage = oppStats.advantage === myPet.type
````

Linha 9731:
````javascript
myHp = myPet.hp
````

Linha 9732:
````javascript
oppHp = oppPet.hp
````

Linha 9733:
````javascript
turn = 0
````

Linha 9736:
````javascript
battleLog = `╭━━━⊱ ⚔️ *BATALHA DE PETS!* ⚔️ ⊱━━━╮\n\n`
````

Linha 9737:
````javascript
battleLog += `${myPet.emoji} *${myPet.name}* (Lv.${myPet.level})\n`
````

Linha 9738:
````javascript
battleLog += `❤️ ${myHp}/${myPet.maxHp} | ⚔️ ${myStats.totalAtk} | 🛡️ ${myStats.totalDef} | ⚡ ${myStats.totalSpd}\n`
````

Linha 9739:
````javascript
battleLog += `✨ *VANTAGEM DE TIPO!*\n`
````

Linha 9740:
````javascript
battleLog += `\n🆚\n\n`
````

Linha 9741:
````javascript
battleLog += `${oppPet.emoji} *${oppPet.name}* (Lv.${oppPet.level})\n`
````

Linha 9742:
````javascript
battleLog += `❤️ ${oppHp}/${oppPet.maxHp} | ⚔️ ${oppStats.totalAtk} | 🛡️ ${oppStats.totalDef} | ⚡ ${oppStats.totalSpd}\n`
````

Linha 9743:
````javascript
battleLog += `✨ *VANTAGEM DE TIPO!*\n`
````

Linha 9744:
````javascript
battleLog += `\n╰━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 9745:
````javascript
battleLog += `⚡ *INÍCIO DA BATALHA!*\n\n`
````

Linha 9749:
````javascript
battleLog += `━━━ *Turno ${turn}* ━━━\n`
````

Linha 9758:
````javascript
defender = attacker.isMe ? 
              { pet: oppPet, stats: oppStats, hp: oppHp, isMe: false } :
              { pet: myPet, stats: myStats, hp: myHp, isMe: true }
````

Linha 9762:
````javascript
advantage = attacker.isMe ? hasAdvantage : oppHasAdvantage
````

Linha 9765:
````javascript
baseDmg = Math.max(1, attacker.stats.totalAtk - Math.floor(defender.stats.totalDef / 2))
````

Linha 9766:
````javascript
variance = Math.floor(Math.random() * 11) - 5
````

Linha 9767:
````javascript
baseDmg += variance
````

Linha 9771:
````javascript
baseDmg = Math.floor(baseDmg * 1.5)
````

Linha 9778:
````javascript
baseDmg = Math.floor(baseDmg * 1.8)
````

Linha 9783:
````javascript
oppHp -= baseDmg
````

Linha 9784:
````javascript
battleLog += `⚔️ ${attacker.pet.emoji} ${attacker.pet.name} atacou!\n`
````

Linha 9785:
````javascript
battleLog += `   ✨ *SUPER EFETIVO!*\n`
````

Linha 9786:
````javascript
battleLog += `   💥 *CRÍTICO!*\n`
````

Linha 9787:
````javascript
battleLog += `   💔 Dano: ${baseDmg}\n`
````

Linha 9788:
````javascript
battleLog += `   ❤️ HP Oponente: ${Math.max(0, oppHp)}/${oppPet.maxHp}\n`
````

Linha 9790:
````javascript
myHp -= baseDmg
````

Linha 9791:
````javascript
battleLog += `🛡️ ${attacker.pet.emoji} ${attacker.pet.name} contra-atacou!\n`
````

Linha 9792:
````javascript
battleLog += `   ✨ *SUPER EFETIVO!*\n`
````

Linha 9793:
````javascript
battleLog += `   💥 *CRÍTICO!*\n`
````

Linha 9794:
````javascript
battleLog += `   💔 Dano: ${baseDmg}\n`
````

Linha 9795:
````javascript
battleLog += `   ❤️ Seu HP: ${Math.max(0, myHp)}/${myPet.maxHp}\n`
````

Linha 9799:
````javascript
battleLog += `\n`
````

Linha 9803:
````javascript
reward = 0
````

Linha 9804:
````javascript
expGain = 0
````

Linha 9805:
````javascript
itemDropped = null
````

Linha 9809:
````javascript
reward = 1000 + (oppPet.level * 150)
````

Linha 9810:
````javascript
expGain = 75 + (oppPet.level * 5)
````

Linha 9822:
````javascript
item = SHOP_ITEMS[itemId]
````

Linha 9825:
````javascript
itemDropped = item.name
````

Linha 9831:
````javascript
battleLog += `╭━━━⊱ 🏆 *VITÓRIA!* 🏆 ⊱━━━╮\n`
````

Linha 9832:
````javascript
battleLog += `│ ${myPet.emoji} *${myPet.name}* venceu!\n`
````

Linha 9833:
````javascript
battleLog += `╰━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 9834:
````javascript
battleLog += `📊 *RECOMPENSAS:*\n`
````

Linha 9835:
````javascript
battleLog += `💰 Moedas: +${reward.toLocaleString()}\n`
````

Linha 9836:
````javascript
battleLog += `✨ EXP: +${expGain}\n`
````

Linha 9838:
````javascript
battleLog += `🎁 Item dropado: *${itemDropped}*\n`
````

Linha 9844:
````javascript
atkGain = 2 + Math.floor(Math.random() * 3)
````

Linha 9845:
````javascript
defGain = 1 + Math.floor(Math.random() * 2)
````

Linha 9846:
````javascript
hpGain = 10 + Math.floor(Math.random() * 10)
````

Linha 9854:
````javascript
battleLog += `\n╭━━━⊱ ⭐ *LEVEL UP!* ⭐ ⊱━━━╮\n`
````

Linha 9855:
````javascript
battleLog += `│ ${myPet.emoji} ${myPet.name} → Lv.${myPet.level}\n`
````

Linha 9856:
````javascript
battleLog += `│ ⚔️ ATK +${atkGain} | 🛡️ DEF +${defGain} | ❤️ HP +${hpGain}\n`
````

Linha 9857:
````javascript
battleLog += `╰━━━━━━━━━━━━━━━━━━━━━━━╯`
````

Linha 9863:
````javascript
battleLog += `╭━━━⊱ 💀 *DERROTA!* 💀 ⊱━━━╮\n`
````

Linha 9864:
````javascript
battleLog += `│ ${oppPet.emoji} *${oppPet.name}* venceu!\n`
````

Linha 9865:
````javascript
battleLog += `╰━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 9866:
````javascript
battleLog += `💪 Continue treinando para melhorar!`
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

### Retorno de calcStats — [index.js:9699](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:9699>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 9717:
````javascript
return { totalAtk, totalDef, totalSpd, critBonus, advantage };
````

Montagem dos retornos:

Linha 9700:
````javascript
totalAtk = pet.attack
````

Linha 9701:
````javascript
totalDef = pet.defense
````

Linha 9702:
````javascript
totalSpd = pet.speed || 0
````

Linha 9703:
````javascript
critBonus = 0
````

Linha 9704:
````javascript
advantage = null
````

Linha 9707:
````javascript
item = SHOP_ITEMS[itemId]
````

Linha 9709:
````javascript
totalAtk += item.stats?.attack || 0
````

Linha 9710:
````javascript
totalDef += item.stats?.defense || 0
````

Linha 9711:
````javascript
totalSpd += item.stats?.speed || 0
````

Linha 9712:
````javascript
critBonus += item.stats?.critBonus || 0
````

Linha 9713:
````javascript
advantage = item.advantage
````

### Retorno de saveEconomy — [start/dados/src/utils/database.js:1418](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1418>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
9659: se (!isGroup)
9660: se (!groupData.modorpg)
9668: se (me.lastPetBattle && (now - me.lastPetBattle) < PET_BATTLE_COOLDOWN)
9673: se (!target)
9674: se (target === sender)
9678: se (!me.pets || me.pets.length === 0)
9679: se (!opponent.pets || opponent.pets.length === 0)
9686: se (isNaN(myIndex) || myIndex < 0 || myIndex >= me.pets.length)
9693: se (!me.items)
9694: se (!opponent.items)
9695: se (!myPet.equipment)
9696: se (!oppPet.equipment)
9708: se (item)
9713: se (item.advantage)
9739: se (hasAdvantage)
9743: se (oppHasAdvantage)
9756: se (myHp <= 0 || oppHp <= 0)
9770: se (advantage)
9777: se (isCrit)
9782: se (attacker.isMe)
9785: se (advantage)
9786: se (isCrit)
9792: se (advantage)
9793: se (isCrit)
9807: se (won)
9818: se (Math.random() < 0.3)
9820: se (oppEquipment.length > 0)
9824: se (item)
9837: se (itemDropped)
9842: se (myPet.exp >= myPet.level * 100)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
9667: PET_BATTLE_COOLDOWN = 10 * 60 * 1000
9775: critChance = 10 + (attacker.stats.critBonus || 0)
9803: reward = 0
````
Barreiras locais de papel/contexto:

index.js:9659
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:9657](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:9657>) até linha 9873.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'batalhapet':
      case 'petbattle': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        const target = (menc_jid2 && menc_jid2[0]) || null;
        const now = Date.now();
        
        const PET_BATTLE_COOLDOWN = 10 * 60 * 1000;
        if (me.lastPetBattle && (now - me.lastPetBattle) < PET_BATTLE_COOLDOWN) {
          const remaining = Math.ceil((PET_BATTLE_COOLDOWN - (now - me.lastPetBattle)) / 60000);
          return reply(`⏰ Você acabou de batalhar. Aguarde *${remaining} minutos*.`);
        }
        
        if (!target) return reply(`❌ Marque alguém para batalhar!\n\n💡 Uso: ${prefix}batalha <número> @user`);
        if (target === sender) return reply('❌ Você não pode batalhar contra si mesmo!');
        
        const opponent = getEcoUser(econ, target);
        
        if (!me.pets || me.pets.length === 0) return reply('🐾 Você não tem pets!');
        if (!opponent.pets || opponent.pets.length === 0) {
          return reply('❌ Seu oponente não tem pets!');
        }
        
        const args = q.split(' ');
        const myIndex = parseInt(args[0]) - 1;
        
        if (isNaN(myIndex) || myIndex < 0 || myIndex >= me.pets.length) {
          return reply(`❌ Pet inválido! Use ${prefix}pets para ver.`);
        }
        
        const myPet = me.pets[myIndex];
        const oppPet = opponent.pets[Math.floor(Math.random() * opponent.pets.length)];
        
        if (!me.items) me.items = {};
        if (!opponent.items) opponent.items = {};
        if (!myPet.equipment) myPet.equipment = {};
        if (!oppPet.equipment) oppPet.equipment = {};
        
        // Calcula stats com equipamentos
        const calcStats = (pet) => {
          let totalAtk = pet.attack;
          let totalDef = pet.defense;
          let totalSpd = pet.speed || 0;
          let critBonus = 0;
          let advantage = null;
          
          Object.entries(pet.equipment || {}).forEach(([slot, itemId]) => {
            const item = SHOP_ITEMS[itemId];
            if (item) {
              totalAtk += item.stats?.attack || 0;
              totalDef += item.stats?.defense || 0;
              totalSpd += item.stats?.speed || 0;
              critBonus += item.stats?.critBonus || 0;
              if (item.advantage) advantage = item.advantage;
            }
          });
          
          return { totalAtk, totalDef, totalSpd, critBonus, advantage };
        };
        
        const myStats = calcStats(myPet);
        const oppStats = calcStats(oppPet);
        
        // Sistema de vantagem de tipo
        const hasAdvantage = myStats.advantage === oppPet.type;
        const oppHasAdvantage = oppStats.advantage === myPet.type;
        
        // Determina quem ataca primeiro (velocidade)
        const myFirst = myStats.totalSpd >= oppStats.totalSpd;
        
        // Batalha detalhada
        let myHp = myPet.hp;
        let oppHp = oppPet.hp;
        let turn = 0;
        const maxTurns = 15;
        
        let battleLog = `╭━━━⊱ ⚔️ *BATALHA DE PETS!* ⚔️ ⊱━━━╮\n\n`;
        battleLog += `${myPet.emoji} *${myPet.name}* (Lv.${myPet.level})\n`;
        battleLog += `❤️ ${myHp}/${myPet.maxHp} | ⚔️ ${myStats.totalAtk} | 🛡️ ${myStats.totalDef} | ⚡ ${myStats.totalSpd}\n`;
        if (hasAdvantage) battleLog += `✨ *VANTAGEM DE TIPO!*\n`;
        battleLog += `\n🆚\n\n`;
        battleLog += `${oppPet.emoji} *${oppPet.name}* (Lv.${oppPet.level})\n`;
        battleLog += `❤️ ${oppHp}/${oppPet.maxHp} | ⚔️ ${oppStats.totalAtk} | 🛡️ ${oppStats.totalDef} | ⚡ ${oppStats.totalSpd}\n`;
        if (oppHasAdvantage) battleLog += `✨ *VANTAGEM DE TIPO!*\n`;
        battleLog += `\n╰━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        battleLog += `⚡ *INÍCIO DA BATALHA!*\n\n`;
        
        while (myHp > 0 && oppHp > 0 && turn < maxTurns) {
          turn++;
          battleLog += `━━━ *Turno ${turn}* ━━━\n`;
          
          const attackers = myFirst ? 
            [{ pet: myPet, stats: myStats, hp: myHp, isMe: true }, { pet: oppPet, stats: oppStats, hp: oppHp, isMe: false }] :
            [{ pet: oppPet, stats: oppStats, hp: oppHp, isMe: false }, { pet: myPet, stats: myStats, hp: myHp, isMe: true }];
          
          for (const attacker of attackers) {
            if (myHp <= 0 || oppHp <= 0) break;
            
            const defender = attacker.isMe ? 
              { pet: oppPet, stats: oppStats, hp: oppHp, isMe: false } :
              { pet: myPet, stats: myStats, hp: myHp, isMe: true };
            
            const advantage = attacker.isMe ? hasAdvantage : oppHasAdvantage;
            
            // Calcula dano
            let baseDmg = Math.max(1, attacker.stats.totalAtk - Math.floor(defender.stats.totalDef / 2));
            const variance = Math.floor(Math.random() * 11) - 5; // -5 a +5
            baseDmg += variance;
            
            // Bônus de vantagem: 50% de dano extra
            if (advantage) {
              baseDmg = Math.floor(baseDmg * 1.5);
            }
            
            // Chance de crítico (10% base + bônus de equipamento)
            const critChance = 10 + (attacker.stats.critBonus || 0);
            const isCrit = Math.random() * 100 < critChance;
            if (isCrit) {
              baseDmg = Math.floor(baseDmg * 1.8);
            }
            
            // Aplica dano
            if (attacker.isMe) {
              oppHp -= baseDmg;
              battleLog += `⚔️ ${attacker.pet.emoji} ${attacker.pet.name} atacou!\n`;
              if (advantage) battleLog += `   ✨ *SUPER EFETIVO!*\n`;
              if (isCrit) battleLog += `   💥 *CRÍTICO!*\n`;
              battleLog += `   💔 Dano: ${baseDmg}\n`;
              battleLog += `   ❤️ HP Oponente: ${Math.max(0, oppHp)}/${oppPet.maxHp}\n`;
            } else {
              myHp -= baseDmg;
              battleLog += `🛡️ ${attacker.pet.emoji} ${attacker.pet.name} contra-atacou!\n`;
              if (advantage) battleLog += `   ✨ *SUPER EFETIVO!*\n`;
              if (isCrit) battleLog += `   💥 *CRÍTICO!*\n`;
              battleLog += `   💔 Dano: ${baseDmg}\n`;
              battleLog += `   ❤️ Seu HP: ${Math.max(0, myHp)}/${myPet.maxHp}\n`;
            }
          }
          
          battleLog += `\n`;
        }
        
        const won = myHp > oppHp;
        let reward = 0;
        let expGain = 0;
        let itemDropped = null;
        
        if (won) {
          // Recompensas
          reward = 1000 + (oppPet.level * 150);
          expGain = 75 + (oppPet.level * 5);
          
          me.wallet += reward;
          myPet.wins = (myPet.wins || 0) + 1;
          myPet.exp = (myPet.exp || 0) + expGain;
          oppPet.losses = (oppPet.losses || 0) + 1;
          
          // Sistema de drop de item (30% de chance)
          if (Math.random() < 0.3) {
            const oppEquipment = Object.entries(oppPet.equipment || {});
            if (oppEquipment.length > 0) {
              const [slot, itemId] = oppEquipment[Math.floor(Math.random() * oppEquipment.length)];
              const item = SHOP_ITEMS[itemId];
              
              if (item) {
                itemDropped = item.name;
                me.inventory[itemId] = (me.inventory[itemId] || 0) + 1;
              }
            }
          }
          
          battleLog += `╭━━━⊱ 🏆 *VITÓRIA!* 🏆 ⊱━━━╮\n`;
          battleLog += `│ ${myPet.emoji} *${myPet.name}* venceu!\n`;
          battleLog += `╰━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          battleLog += `📊 *RECOMPENSAS:*\n`;
          battleLog += `💰 Moedas: +${reward.toLocaleString()}\n`;
          battleLog += `✨ EXP: +${expGain}\n`;
          if (itemDropped) {
            battleLog += `🎁 Item dropado: *${itemDropped}*\n`;
          }
          
          // Verifica level up
          if (myPet.exp >= myPet.level * 100) {
            myPet.level++;
            const atkGain = 2 + Math.floor(Math.random() * 3);
            const defGain = 1 + Math.floor(Math.random() * 2);
            const hpGain = 10 + Math.floor(Math.random() * 10);
            
            myPet.attack += atkGain;
            myPet.defense += defGain;
            myPet.maxHp += hpGain;
            myPet.hp = myPet.maxHp;
            myPet.exp = 0;
            
            battleLog += `\n╭━━━⊱ ⭐ *LEVEL UP!* ⭐ ⊱━━━╮\n`;
            battleLog += `│ ${myPet.emoji} ${myPet.name} → Lv.${myPet.level}\n`;
            battleLog += `│ ⚔️ ATK +${atkGain} | 🛡️ DEF +${defGain} | ❤️ HP +${hpGain}\n`;
            battleLog += `╰━━━━━━━━━━━━━━━━━━━━━━━╯`;
          }
        } else {
          oppPet.wins = (oppPet.wins || 0) + 1;
          myPet.losses = (myPet.losses || 0) + 1;
          
          battleLog += `╭━━━⊱ 💀 *DERROTA!* 💀 ⊱━━━╮\n`;
          battleLog += `│ ${oppPet.emoji} *${oppPet.name}* venceu!\n`;
          battleLog += `╰━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          battleLog += `💪 Continue treinando para melhorar!`;
        }
        
        me.lastPetBattle = Date.now();
        saveEconomy(econ);
        return reply(battleLog, { mentions: [target] });
        break;
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [calcStats — index.js:9699](../funcoes/F00098.md)
- [saveEconomy — start/dados/src/utils/database.js:1418](../funcoes/F01272.md)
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

`Date.now`, `Math.ceil`, `q.split`, `parseInt`, `isNaN`, `Math.floor`, `Math.random`, `Object.entries(pet.equipment || {}).forEach`, `Object.entries`, `Math.max`, `reward.toLocaleString`


# C0097 — !apostarpet

---
**Comando(s):** `!apostarpet` / `!petbet`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:9878 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:9879 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:9885 — `reply`:

````javascript
reply(`❌ Marque alguém para apostar!\n\n💡 Uso: ${prefix}apostarpet <valor> <nº pet> @user`)
````

Envio em index.js:9886 — `reply`:

````javascript
reply('❌ Você não pode apostar contra si mesmo!')
````

Envio em index.js:9892 — `reply`:

````javascript
reply('❌ Informe um valor válido para apostar!')
````

Envio em index.js:9893 — `reply`:

````javascript
reply('❌ Você não tem dinheiro suficiente na carteira!')
````

Envio em index.js:9896 — `reply`:

````javascript
reply('❌ Seu oponente não tem dinheiro suficiente!')
````

Envio em index.js:9898 — `reply`:

````javascript
reply('🐾 Você não tem pets!')
````

Envio em index.js:9899 — `reply`:

````javascript
reply('❌ Seu oponente não tem pets!')
````

Envio em index.js:9902 — `reply`:

````javascript
reply(`❌ Pet inválido! Use ${prefix}pets para ver seus pets.`)
````

Envio em index.js:9940 — `reply`:

````javascript
reply(resultMsg, { mentions: [target] })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 9881:
````javascript
econ = loadEconomy()
````

Linha 9882:
````javascript
me = getEcoUser(econ, sender)
````

Linha 9883:
````javascript
target = (menc_jid2 && menc_jid2[0]) || null
````

Linha 9888:
````javascript
argsArr = q.split(' ')
````

Linha 9889:
````javascript
betAmount = parseInt(argsArr[0]) || 0
````

Linha 9890:
````javascript
petIndex = parseInt(argsArr[1]) - 1
````

Linha 9895:
````javascript
opponent = getEcoUser(econ, target)
````

Linha 9905:
````javascript
myPet = me.pets[petIndex]
````

Linha 9906:
````javascript
oppPet = opponent.pets[Math.floor(Math.random() * opponent.pets.length)]
````

Linha 9923:
````javascript
resultMsg = `╭━━━⊱ 🎰 *APOSTA DE PETS* ⊱━━━╮\n\n`
````

Linha 9924:
````javascript
resultMsg += `${myPet.emoji} *${myPet.name}* (Lv.${myPet.level}) VS ${oppPet.emoji} *${oppPet.name}* (Lv.${oppPet.level})\n\n`
````

Linha 9925:
````javascript
resultMsg += `💰 Aposta: ${betAmount.toLocaleString()}\n\n`
````

Linha 9930:
````javascript
resultMsg += `🏆 *VOCÊ VENCEU!*\n💰 Ganhou: +${betAmount.toLocaleString()}`
````

Linha 9934:
````javascript
resultMsg += `💀 *VOCÊ PERDEU!*\n💸 Perdeu: -${betAmount.toLocaleString()}`
````

Linha 9937:
````javascript
resultMsg += `\n╰━━━━━━━━━━━━━━━━━━━━━━╯`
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

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
9878: se (!isGroup)
9879: se (!groupData.modorpg)
9885: se (!target)
9886: se (target === sender)
9892: se (betAmount <= 0)
9893: se (betAmount > me.wallet)
9896: se (betAmount > opponent.wallet)
9898: se (!me.pets || me.pets.length === 0)
9899: se (!opponent.pets || opponent.pets.length === 0)
9901: se (isNaN(petIndex) || petIndex < 0 || petIndex >= me.pets.length)
9915: se (oppHp <= 0)
9927: se (won)
````
Barreiras locais de papel/contexto:

index.js:9878
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:9876](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:9876>) até linha 9941.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'apostarpet':
      case 'petbet': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        const target = (menc_jid2 && menc_jid2[0]) || null;
        
        if (!target) return reply(`❌ Marque alguém para apostar!\n\n💡 Uso: ${prefix}apostarpet <valor> <nº pet> @user`);
        if (target === sender) return reply('❌ Você não pode apostar contra si mesmo!');
        
        const argsArr = q.split(' ');
        const betAmount = parseInt(argsArr[0]) || 0;
        const petIndex = parseInt(argsArr[1]) - 1;
        
        if (betAmount <= 0) return reply('❌ Informe um valor válido para apostar!');
        if (betAmount > me.wallet) return reply('❌ Você não tem dinheiro suficiente na carteira!');
        
        const opponent = getEcoUser(econ, target);
        if (betAmount > opponent.wallet) return reply('❌ Seu oponente não tem dinheiro suficiente!');
        
        if (!me.pets || me.pets.length === 0) return reply('🐾 Você não tem pets!');
        if (!opponent.pets || opponent.pets.length === 0) return reply('❌ Seu oponente não tem pets!');
        
        if (isNaN(petIndex) || petIndex < 0 || petIndex >= me.pets.length) {
          return reply(`❌ Pet inválido! Use ${prefix}pets para ver seus pets.`);
        }
        
        const myPet = me.pets[petIndex];
        const oppPet = opponent.pets[Math.floor(Math.random() * opponent.pets.length)];
        
        // Batalha
        let myHp = myPet.hp;
        let oppHp = oppPet.hp;
        
        while (myHp > 0 && oppHp > 0) {
          const myDmg = Math.max(1, myPet.attack - Math.floor(oppPet.defense / 2) + Math.floor(Math.random() * 10));
          oppHp -= myDmg;
          if (oppHp <= 0) break;
          
          const oppDmg = Math.max(1, oppPet.attack - Math.floor(myPet.defense / 2) + Math.floor(Math.random() * 10));
          myHp -= oppDmg;
        }
        
        const won = myHp > oppHp;
        
        let resultMsg = `╭━━━⊱ 🎰 *APOSTA DE PETS* ⊱━━━╮\n\n`;
        resultMsg += `${myPet.emoji} *${myPet.name}* (Lv.${myPet.level}) VS ${oppPet.emoji} *${oppPet.name}* (Lv.${oppPet.level})\n\n`;
        resultMsg += `💰 Aposta: ${betAmount.toLocaleString()}\n\n`;
        
        if (won) {
          me.wallet += betAmount;
          opponent.wallet -= betAmount;
          resultMsg += `🏆 *VOCÊ VENCEU!*\n💰 Ganhou: +${betAmount.toLocaleString()}`;
        } else {
          me.wallet -= betAmount;
          opponent.wallet += betAmount;
          resultMsg += `💀 *VOCÊ PERDEU!*\n💸 Perdeu: -${betAmount.toLocaleString()}`;
        }
        
        resultMsg += `\n╰━━━━━━━━━━━━━━━━━━━━━━╯`;
        
        saveEconomy(econ);
        return reply(resultMsg, { mentions: [target] });
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [saveEconomy — start/dados/src/utils/database.js:1418](../funcoes/F01272.md)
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

`q.split`, `parseInt`, `isNaN`, `Math.floor`, `Math.random`, `Math.max`, `betAmount.toLocaleString`


# C0098 — !equippet

---
**Comando(s):** `!equippet` / `!equiparpet`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:9946 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:9947 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:9958 — `reply`:

````javascript
reply('🐾 Você não tem pets!')
````

Envio em index.js:9960 — `reply`:

````javascript
reply(`❌ Pet inválido!\n\n💡 Uso: ${prefix}equippet <nº pet> <item>`)
````

Envio em index.js:9962 — `reply`:

````javascript
reply(`❌ Informe o item!\n\n💡 Uso: ${prefix}equippet <nº pet> <item>`)
````

Envio em index.js:9971 — `reply`:

````javascript
reply('❌ Você não tem esse item no inventário!')
````

Envio em index.js:9974 — `reply`:

````javascript
reply('❌ Item inválido!')
````

Envio em index.js:10012 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 9949:
````javascript
econ = loadEconomy()
````

Linha 9950:
````javascript
me = getEcoUser(econ, sender)
````

Linha 9954:
````javascript
argsArr = q.split(' ')
````

Linha 9955:
````javascript
petIndex = parseInt(argsArr[0]) - 1
````

Linha 9956:
````javascript
itemId = argsArr.slice(1).join('_').toLowerCase()
````

Linha 9964:
````javascript
pet = me.pets[petIndex]
````

Linha 9967:
````javascript
foundItemId = Object.keys(me.inventory).find(key => {
          return key.toLowerCase().includes(itemId) && me.inventory[key] > 0;
        })
````

Linha 9973:
````javascript
item = SHOP_ITEMS[foundItemId]
````

Linha 9977:
````javascript
slot = 'weapon'
````

Linha 9978:
````javascript
slot = 'armor'
````

Linha 9979:
````javascript
slot = 'shield'
````

Linha 9980:
````javascript
slot = 'accessory'
````

Linha 9981:
````javascript
slot = 'potion'
````

Linha 9982:
````javascript
slot = 'weapon'
````

Linha 9997:
````javascript
text = `✅ ${pet.emoji} *${pet.name}* equipou *${item.name}*!\n\n`
````

Linha 9998:
````javascript
text += `📦 *Slot:* ${slot === 'weapon' ? '⚔️ Arma' : slot === 'armor' ? '🛡️ Armadura' : slot === 'shield' ? '🛡️ Escudo' : slot === 'accessory' ? '💍 Acessório' : '🧪 Poção'}\n\n`
````

Linha 10001:
````javascript
text += `📊 *Bônus:*\n`
````

Linha 10002:
````javascript
text += `⚔️ ATK +${item.stats.attack}\n`
````

Linha 10003:
````javascript
text += `🛡️ DEF +${item.stats.defense}\n`
````

Linha 10004:
````javascript
text += `⚡ SPD +${item.stats.speed}\n`
````

Linha 10005:
````javascript
text += `💥 CRIT +${item.stats.critBonus}%\n`
````

Linha 10009:
````javascript
text += `\n✨ *Vantagem contra:* ${item.advantage}`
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

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
9946: se (!isGroup)
9947: se (!groupData.modorpg)
9952: se (!me.inventory)
9958: se (!me.pets || me.pets.length === 0)
9959: se (isNaN(petIndex) || petIndex < 0 || petIndex >= me.pets.length)
9962: se (!itemId)
9971: se (!foundItemId)
9974: se (!item)
9978: se (item.name.includes('Armadura') || item.name.includes('Armor'))
9979: se (item.name.includes('Escudo') || item.name.includes('Shield'))
9980: se (item.name.includes('Anel') || item.name.includes('Ring') || item.name.includes('Colar') || item.name.includes('Collar'))
9981: se (item.name.includes('Poção') || item.name.includes('Potion'))
9982: se (foundItemId.includes('slayer') || foundItemId.includes('bane') || foundItemId.includes('feather') || foundItemId.includes('talisman') || foundItemId.includes('eye'))
9984: se (!pet.equipment)
9987: se (pet.equipment[slot])
10000: se (item.stats)
10002: se (item.stats.attack)
10003: se (item.stats.defense)
10004: se (item.stats.speed)
10005: se (item.stats.critBonus)
10008: se (item.advantage)
````
Barreiras locais de papel/contexto:

index.js:9946
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:9944](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:9944>) até linha 10013.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'equippet':
      case 'equiparpet': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        if (!me.inventory) me.inventory = {};
        
        const argsArr = q.split(' ');
        const petIndex = parseInt(argsArr[0]) - 1;
        const itemId = argsArr.slice(1).join('_').toLowerCase();
        
        if (!me.pets || me.pets.length === 0) return reply('🐾 Você não tem pets!');
        if (isNaN(petIndex) || petIndex < 0 || petIndex >= me.pets.length) {
          return reply(`❌ Pet inválido!\n\n💡 Uso: ${prefix}equippet <nº pet> <item>`);
        }
        if (!itemId) return reply(`❌ Informe o item!\n\n💡 Uso: ${prefix}equippet <nº pet> <item>`);
        
        const pet = me.pets[petIndex];
        
        // Busca o item no inventário
        const foundItemId = Object.keys(me.inventory).find(key => {
          return key.toLowerCase().includes(itemId) && me.inventory[key] > 0;
        });
        
        if (!foundItemId) return reply('❌ Você não tem esse item no inventário!');
        
        const item = SHOP_ITEMS[foundItemId];
        if (!item) return reply('❌ Item inválido!');
        
        // Determina o slot do equipamento
        let slot = 'weapon';
        if (item.name.includes('Armadura') || item.name.includes('Armor')) slot = 'armor';
        else if (item.name.includes('Escudo') || item.name.includes('Shield')) slot = 'shield';
        else if (item.name.includes('Anel') || item.name.includes('Ring') || item.name.includes('Colar') || item.name.includes('Collar')) slot = 'accessory';
        else if (item.name.includes('Poção') || item.name.includes('Potion')) slot = 'potion';
        else if (foundItemId.includes('slayer') || foundItemId.includes('bane') || foundItemId.includes('feather') || foundItemId.includes('talisman') || foundItemId.includes('eye')) slot = 'weapon';
        
        if (!pet.equipment) pet.equipment = {};
        
        // Se já tem item no slot, devolve ao inventário
        if (pet.equipment[slot]) {
          me.inventory[pet.equipment[slot]] = (me.inventory[pet.equipment[slot]] || 0) + 1;
        }
        
        // Equipa o novo item
        pet.equipment[slot] = foundItemId;
        me.inventory[foundItemId]--;
        
        saveEconomy(econ);
        
        let text = `✅ ${pet.emoji} *${pet.name}* equipou *${item.name}*!\n\n`;
        text += `📦 *Slot:* ${slot === 'weapon' ? '⚔️ Arma' : slot === 'armor' ? '🛡️ Armadura' : slot === 'shield' ? '🛡️ Escudo' : slot === 'accessory' ? '💍 Acessório' : '🧪 Poção'}\n\n`;
        
        if (item.stats) {
          text += `📊 *Bônus:*\n`;
          if (item.stats.attack) text += `⚔️ ATK +${item.stats.attack}\n`;
          if (item.stats.defense) text += `🛡️ DEF +${item.stats.defense}\n`;
          if (item.stats.speed) text += `⚡ SPD +${item.stats.speed}\n`;
          if (item.stats.critBonus) text += `💥 CRIT +${item.stats.critBonus}%\n`;
        }
        
        if (item.advantage) {
          text += `\n✨ *Vantagem contra:* ${item.advantage}`;
        }
        
        return reply(text);
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [saveEconomy — start/dados/src/utils/database.js:1418](../funcoes/F01272.md)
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

`q.split`, `parseInt`, `argsArr.slice(1).join('_').toLowerCase`, `argsArr.slice(1).join`, `argsArr.slice`, `isNaN`, `Object.keys(me.inventory).find`, `Object.keys`, `key.toLowerCase().includes`, `key.toLowerCase`, `item.name.includes`, `foundItemId.includes`


# C0099 — !unequippet

---
**Comando(s):** `!unequippet` / `!desequiparpet`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:10018 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:10019 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:10026 — `reply`:

````javascript
reply('🐾 Você não tem pets!')
````

Envio em index.js:10028 — `reply`:

````javascript
reply(`❌ Pet inválido!\n\n💡 Uso: ${prefix}unequippet <nº pet>`)
````

Envio em index.js:10033 — `reply`:

````javascript
reply(`❌ ${pet.emoji} *${pet.name}* não tem equipamentos!`)
````

Envio em index.js:10042 — `reply`:

````javascript
reply(`✅ *${item}* foi removido de ${pet.emoji} *${pet.name}* e devolvido ao inventário!`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 10021:
````javascript
econ = loadEconomy()
````

Linha 10022:
````javascript
me = getEcoUser(econ, sender)
````

Linha 10024:
````javascript
petIndex = parseInt(q) - 1
````

Linha 10031:
````javascript
pet = me.pets[petIndex]
````

Linha 10036:
````javascript
item = pet.equipment.accessory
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

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
10018: se (!isGroup)
10019: se (!groupData.modorpg)
10026: se (!me.pets || me.pets.length === 0)
10027: se (isNaN(petIndex) || petIndex < 0 || petIndex >= me.pets.length)
10032: se (!pet.equipment || !pet.equipment.accessory)
````
Barreiras locais de papel/contexto:

index.js:10018
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:10016](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:10016>) até linha 10043.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'unequippet':
      case 'desequiparpet': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        const petIndex = parseInt(q) - 1;
        
        if (!me.pets || me.pets.length === 0) return reply('🐾 Você não tem pets!');
        if (isNaN(petIndex) || petIndex < 0 || petIndex >= me.pets.length) {
          return reply(`❌ Pet inválido!\n\n💡 Uso: ${prefix}unequippet <nº pet>`);
        }
        
        const pet = me.pets[petIndex];
        if (!pet.equipment || !pet.equipment.accessory) {
          return reply(`❌ ${pet.emoji} *${pet.name}* não tem equipamentos!`);
        }
        
        const item = pet.equipment.accessory;
        me.inventory = me.inventory || {};
        me.inventory[item] = (me.inventory[item] || 0) + 1;
        delete pet.equipment.accessory;
        
        saveEconomy(econ);
        return reply(`✅ *${item}* foi removido de ${pet.emoji} *${pet.name}* e devolvido ao inventário!`);
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [saveEconomy — start/dados/src/utils/database.js:1418](../funcoes/F01272.md)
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

`parseInt`, `isNaN`


# C0100 — !equipar

---
**Comando(s):** `!equipar` / `!equip`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:10048 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:10049 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:10059 — `reply`:

````javascript
reply(`❌ Informe o item para equipar!\n\n💡 Uso: ${prefix}equipar <item>\n📦 Veja seus itens: ${prefix}inventario`)
````

Envio em index.js:10072 — `reply`:

````javascript
reply(`❌ Item não encontrado no inventário!\n\n💡 Use ${prefix}inventario para ver seus itens`)
````

Envio em index.js:10077 — `reply`:

````javascript
reply('❌ Este item não pode ser equipado!')
````

Envio em index.js:10082 — `reply`:

````javascript
reply('❌ Item sem slot definido!')
````

Envio em index.js:10105 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 10051:
````javascript
econ = loadEconomy()
````

Linha 10063:
````javascript
foundItemId = null
````

Linha 10066:
````javascript
foundItemId = key
````

Linha 10075:
````javascript
item = econ.shop[foundItemId]
````

Linha 10080:
````javascript
slot = item.slot
````

Linha 10098:
````javascript
text = `✅ Você equipou *${item.name}*!\n\n`
````

Linha 10099:
````javascript
text += `📦 *Slot:* ${slot === 'weapon' ? '⚔️ Arma' : slot === 'armor' ? '🛡️ Armadura' : slot === 'helmet' ? '🎩 Elmo' : slot === 'boots' ? '👢 Botas' : slot === 'shield' ? '🛡️ Escudo' : '💍 Acessório'}\n\n`
````

Linha 10101:
````javascript
text += `⚔️ Ataque: +${item.attackBonus}\n`
````

Linha 10102:
````javascript
text += `🛡️ Defesa: +${item.defenseBonus}\n`
````

Linha 10103:
````javascript
text += `❤️ Vida: +${item.hpBonus}\n`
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

### Retorno de recalcEquipmentBonuses — [start/dados/src/utils/equipment.js:5](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/equipment.js:5>)

### Retorno de saveEconomy — [start/dados/src/utils/database.js:1418](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1418>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
10048: se (!isGroup)
10049: se (!groupData.modorpg)
10054: se (!me.equipment)
10055: se (!me.inventory)
10058: se (!itemId)
10065: se (qty > 0 && (key.toLowerCase().includes(itemId) || key === itemId))
10071: se (!foundItemId)
10076: se (!item || item.type !== 'equipment')
10081: se (!slot)
10086: se (me.equipment[slot])
10101: se (item.attackBonus)
10102: se (item.defenseBonus)
10103: se (item.hpBonus)
````
**Precedência Pokémon:** `!equipar` passam primeiro pelo roteador Pokémon; o significado pode depender de ModoPoke ou retornar ao switch. Ver [rotas](../ROTAS-POKEMON.md).

Barreiras locais de papel/contexto:

index.js:10048
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:10046](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:10046>) até linha 10106.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'equipar':
      case 'equip': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        if (!me.equipment) me.equipment = { weapon: null, armor: null, helmet: null, boots: null, shield: null, accessory: null };
        if (!me.inventory) me.inventory = {};
        
        const itemId = q?.toLowerCase().trim();
        if (!itemId) {
          return reply(`❌ Informe o item para equipar!\n\n💡 Uso: ${prefix}equipar <item>\n📦 Veja seus itens: ${prefix}inventario`);
        }
        
        // Procura o item no inventário
        let foundItemId = null;
        for (const [key, qty] of Object.entries(me.inventory)) {
          if (qty > 0 && (key.toLowerCase().includes(itemId) || key === itemId)) {
            foundItemId = key;
            break;
          }
        }
        
        if (!foundItemId) {
          return reply(`❌ Item não encontrado no inventário!\n\n💡 Use ${prefix}inventario para ver seus itens`);
        }
        
        const item = econ.shop[foundItemId];
        if (!item || item.type !== 'equipment') {
          return reply('❌ Este item não pode ser equipado!');
        }
        
        const slot = item.slot;
        if (!slot) {
          return reply('❌ Item sem slot definido!');
        }
        
        // Se já tem item no slot, devolve ao inventário
        if (me.equipment[slot]) {
          me.inventory[me.equipment[slot]] = (me.inventory[me.equipment[slot]] || 0) + 1;
        }
        
        // Equipa o novo item
        me.equipment[slot] = foundItemId;
        me.inventory[foundItemId]--;
        
        // Recalcula bônus dos equipamentos e salva
        recalcEquipmentBonuses(me, econ.shop);
        saveEconomy(econ);
        
        let text = `✅ Você equipou *${item.name}*!\n\n`;
        text += `📦 *Slot:* ${slot === 'weapon' ? '⚔️ Arma' : slot === 'armor' ? '🛡️ Armadura' : slot === 'helmet' ? '🎩 Elmo' : slot === 'boots' ? '👢 Botas' : slot === 'shield' ? '🛡️ Escudo' : '💍 Acessório'}\n\n`;
        
        if (item.attackBonus) text += `⚔️ Ataque: +${item.attackBonus}\n`;
        if (item.defenseBonus) text += `🛡️ Defesa: +${item.defenseBonus}\n`;
        if (item.hpBonus) text += `❤️ Vida: +${item.hpBonus}\n`;
        
        return reply(text);
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [recalcEquipmentBonuses — start/dados/src/utils/equipment.js:5](../funcoes/F01369.md)
- [saveEconomy — start/dados/src/utils/database.js:1418](../funcoes/F01272.md)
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

`q?.toLowerCase().trim`, `q?.toLowerCase`, `Object.entries`, `key.toLowerCase().includes`, `key.toLowerCase`
