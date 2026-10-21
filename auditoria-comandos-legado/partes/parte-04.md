# Catálogo — C0151 a C0200

Parte do inventário estático. Consulte README e REGRAS-GLOBAIS antes de interpretar permissões e condições.

# C0151 — !topriqueza

---
**Comando(s):** `!topriqueza` / `!toprich` / `!maiores`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:13211 — `reply`:

````javascript
reply('📊 Nenhum jogador registrado ainda.')
````

Envio em index.js:13230 — `reply`:

````javascript
reply(text, { mentions })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 13214:
````javascript
totalWealth = (data.wallet || 0) + (data.bank || 0)
````

Linha 13218:
````javascript
text = `╭━━━⊱ 💎 *TOP RIQUEZA* ⊱━━━╮\n`
````

Linha 13219:
````javascript
text += `│ Os 15 mais ricos do bot!\n`
````

Linha 13220:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 13224:
````javascript
medal = i === 0 ? '👑' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}.`
````

Linha 13225:
````javascript
text += `${medal} @${user.id.split('@')[0]}\n`
````

Linha 13226:
````javascript
text += `   💰 ${user.totalWealth.toLocaleString()}\n`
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

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
13211: se (allUsers.length === 0)
````

**Local:** [index.js:13205](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:13205>) até linha 13231.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'topriqueza':
      case 'toprich':
      case 'maiores': {
        const econ = loadEconomy();
        const allUsers = Object.entries(econ.users || {});
        
        if (allUsers.length === 0) return reply('📊 Nenhum jogador registrado ainda.');
        
        const rankedUsers = allUsers.map(([id, data]) => {
          const totalWealth = (data.wallet || 0) + (data.bank || 0);
          return { id, totalWealth };
        }).sort((a, b) => b.totalWealth - a.totalWealth).slice(0, 15);
        
        let text = `╭━━━⊱ 💎 *TOP RIQUEZA* ⊱━━━╮\n`;
        text += `│ Os 15 mais ricos do bot!\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        
        const mentions = [];
        rankedUsers.forEach((user, i) => {
          const medal = i === 0 ? '👑' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}.`;
          text += `${medal} @${user.id.split('@')[0]}\n`;
          text += `   💰 ${user.totalWealth.toLocaleString()}\n`;
          mentions.push(user.id);
        });
        
        return reply(text, { mentions });
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [loadJsonFileSafe — start/dados/src/utils/helpers.js:716](../funcoes/F01414.md)
- [ensureEconomyDefaults — start/dados/src/utils/database.js:1843](../funcoes/F01288.md)
- [saveEconomy — start/dados/src/utils/database.js:1418](../funcoes/F01272.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [sanitizeJsonString — start/dados/src/utils/helpers.js:645](../funcoes/F01412.md)
- [recoverFromBackup — start/dados/src/utils/helpers.js:613](../funcoes/F01411.md)
- [validateAndRepairData — start/dados/src/utils/helpers.js:666](../funcoes/F01413.md)
- [createBackup — start/dados/src/utils/helpers.js:576](../funcoes/F01410.md)
- [migrateAndValidateEcoUser — start/dados/src/utils/database.js:1553](../funcoes/F01275.md)
- [saveJsonFileSafe — start/dados/src/utils/helpers.js:796](../funcoes/F01415.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)
- [createDefaultEcoUser — start/dados/src/utils/database.js:1466](../funcoes/F01274.md)
- [validateNumber — start/dados/src/utils/database.js:1665](../funcoes/F01280.md)
- [validateObject — start/dados/src/utils/database.js:1563](../funcoes/F01277.md)
- [validateArray — start/dados/src/utils/database.js:1568](../funcoes/F01278.md)
- [migrateAndValidatePet — start/dados/src/utils/database.js:1660](../funcoes/F01279.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Object.entries`, `allUsers.map(([id, data]) => {
          const totalWealth = (data.wallet || 0) + (data.bank || 0);
          return { id, totalWealth };
        }).sort((a, b) => b.totalWealth - a.totalWealth).slice`, `allUsers.map(([id, data]) => {
          const totalWealth = (data.wallet || 0) + (data.bank || 0);
          return { id, totalWealth };
        }).sort`, `allUsers.map`, `rankedUsers.forEach`, `user.id.split`, `user.totalWealth.toLocaleString`, `mentions.push`


# C0152 — !boost

---
**Comando(s):** `!boost` / `!buff` / `!impulsionar`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:13237 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:13238 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:13279 — `reply`:

````javascript
reply(text)
````

Envio em index.js:13283 — `reply`:

````javascript
reply(`❌ Boost não encontrado!\n\n💡 Use ${prefix}boost para ver disponíveis`)
````

Envio em index.js:13286 — `reply`:

````javascript
reply(`❌ Saldo insuficiente!\n\n💰 Necessário: ${boost.price.toLocaleString()}\n💼 Sua carteira: ${me.wallet.toLocaleString()}`)
````

Envio em index.js:13299 — `reply`:

````javascript
reply(`╭━━━⊱ ⚡ *BOOST ATIVADO* ⊱━━━╮\n\n${boost.name}\n⏰ Duração: ${boost.duration / 60000} minutos\n💰 Custo: -${boost.price.toLocaleString()}\n\n🔥 Aproveite os bônus!\n\n╰━━━━━━━━━━━━━━━━━━━━╯`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 13240:
````javascript
econ = loadEconomy()
````

Linha 13241:
````javascript
me = getEcoUser(econ, sender)
````

Linha 13243:
````javascript
boosts = {
          xp: { name: '✨ Boost XP (2x)', price: 50000, duration: 3600000, effect: 'xpBoost' },
          money: { name: '💰 Boost Moedas (1.5x)', price: 75000, duration: 3600000, effect: 'moneyBoost' },
          luck: { name: '🍀 Boost Sorte (+20%)', price: 100000, duration: 3600000, effect: 'luckBoost' },
          power: { name: '⚔️ Boost Poder (+50%)', price: 80000, duration: 1800000, effect: 'powerBoost' },
          mega: { name: '🔥 Mega Boost (Todos)', price: 250000, duration: 1800000, effect: 'megaBoost' }
        }
````

Linha 13251:
````javascript
rawSub = (args[0] || '')
````

Linha 13253:
````javascript
sub = rawSub ? (resolveParamAlias(rawSub) || findKeyIgnoringAccents(boosts, rawSub) || normalizeParam(rawSub)) : ''
````

Linha 13256:
````javascript
text = `╭━━━⊱ ⚡ *BOOSTS* ⊱━━━╮\n\n`
````

Linha 13260:
````javascript
text += `🔥 *BOOSTS ATIVOS:*\n`
````

Linha 13263:
````javascript
remaining = Math.ceil((boost.expires - Date.now()) / 60000)
````

Linha 13264:
````javascript
text += `• ${boosts[key]?.name || key}: ${remaining} min restantes\n`
````

Linha 13267:
````javascript
text += `\n`
````

Linha 13270:
````javascript
text += `📦 *BOOSTS DISPONÍVEIS:*\n\n`
````

Linha 13273:
````javascript
text += `${boost.name}\n`
````

Linha 13274:
````javascript
text += `   💰 ${boost.price.toLocaleString()}\n`
````

Linha 13275:
````javascript
text += `   ⏰ ${boost.duration / 60000} minutos\n`
````

Linha 13276:
````javascript
text += `   🛒 ${prefix}boost ${id}\n\n`
````

Linha 13282:
````javascript
boost = boosts[sub]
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

### Retorno de resolveParamAlias — [start/dados/src/utils/helpers.js:398](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:398>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 406:
````javascript
return canonical;
````

Linha 411:
````javascript
return normalized;
````

Montagem dos retornos:

Linha 401:
````javascript
normalized = normalizeParam(input)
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

### Retorno de saveEconomy — [start/dados/src/utils/database.js:1418](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1418>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
13237: se (!isGroup)
13238: se (!groupData.modorpg)
13255: se (!sub || sub === 'ver')
13259: se (me.activeBoosts && Object.keys(me.activeBoosts).length > 0)
13262: se (Date.now() < boost.expires)
13283: se (!boost)
13285: se (me.wallet < boost.price)
13291: se (!me.activeBoosts)
````
Barreiras locais de papel/contexto:

index.js:13237
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:13234](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:13234>) até linha 13300.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'boost':
      case 'buff':
      case 'impulsionar': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        const boosts = {
          xp: { name: '✨ Boost XP (2x)', price: 50000, duration: 3600000, effect: 'xpBoost' },
          money: { name: '💰 Boost Moedas (1.5x)', price: 75000, duration: 3600000, effect: 'moneyBoost' },
          luck: { name: '🍀 Boost Sorte (+20%)', price: 100000, duration: 3600000, effect: 'luckBoost' },
          power: { name: '⚔️ Boost Poder (+50%)', price: 80000, duration: 1800000, effect: 'powerBoost' },
          mega: { name: '🔥 Mega Boost (Todos)', price: 250000, duration: 1800000, effect: 'megaBoost' }
        };
        
        const rawSub = (args[0] || '');
        // Normaliza o parâmetro do boost
        const sub = rawSub ? (resolveParamAlias(rawSub) || findKeyIgnoringAccents(boosts, rawSub) || normalizeParam(rawSub)) : '';
        
        if (!sub || sub === 'ver') {
          let text = `╭━━━⊱ ⚡ *BOOSTS* ⊱━━━╮\n\n`;
          
          // Verificar boosts ativos
          if (me.activeBoosts && Object.keys(me.activeBoosts).length > 0) {
            text += `🔥 *BOOSTS ATIVOS:*\n`;
            for (const [key, boost] of Object.entries(me.activeBoosts)) {
              if (Date.now() < boost.expires) {
                const remaining = Math.ceil((boost.expires - Date.now()) / 60000);
                text += `• ${boosts[key]?.name || key}: ${remaining} min restantes\n`;
              }
            }
            text += `\n`;
          }
          
          text += `📦 *BOOSTS DISPONÍVEIS:*\n\n`;
          
          for (const [id, boost] of Object.entries(boosts)) {
            text += `${boost.name}\n`;
            text += `   💰 ${boost.price.toLocaleString()}\n`;
            text += `   ⏰ ${boost.duration / 60000} minutos\n`;
            text += `   🛒 ${prefix}boost ${id}\n\n`;
          }
          
          return reply(text);
        }
        
        const boost = boosts[sub];
        if (!boost) return reply(`❌ Boost não encontrado!\n\n💡 Use ${prefix}boost para ver disponíveis`);
        
        if (me.wallet < boost.price) {
          return reply(`❌ Saldo insuficiente!\n\n💰 Necessário: ${boost.price.toLocaleString()}\n💼 Sua carteira: ${me.wallet.toLocaleString()}`);
        }
        
        me.wallet -= boost.price;
        
        if (!me.activeBoosts) me.activeBoosts = {};
        me.activeBoosts[sub] = {
          expires: Date.now() + boost.duration,
          effect: boost.effect
        };
        
        saveEconomy(econ);
        
        return reply(`╭━━━⊱ ⚡ *BOOST ATIVADO* ⊱━━━╮\n\n${boost.name}\n⏰ Duração: ${boost.duration / 60000} minutos\n💰 Custo: -${boost.price.toLocaleString()}\n\n🔥 Aproveite os bônus!\n\n╰━━━━━━━━━━━━━━━━━━━━╯`);
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [resolveParamAlias — start/dados/src/utils/helpers.js:398](../funcoes/F01396.md)
- [findKeyIgnoringAccents — start/dados/src/utils/helpers.js:287](../funcoes/F01394.md)
- [normalizeParam — start/dados/src/utils/helpers.js:265](../funcoes/F01392.md)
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

`Object.keys`, `Object.entries`, `Date.now`, `Math.ceil`, `boost.price.toLocaleString`, `me.wallet.toLocaleString`


# C0153 — !tributos

---
**Comando(s):** `!tributos` / `!impostos` / `!taxes`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:13306 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:13307 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:13373 — `reply`:

````javascript
reply(text)
````

Envio em index.js:13381 — `reply`:

````javascript
reply('✅ Você não tem tributos pendentes!')
````

Envio em index.js:13385 — `reply`:

````javascript
reply(`❌ Saldo insuficiente!\n\n💸 Valor devido: ${dueAmount.toLocaleString()}\n💼 Sua carteira: ${me.wallet.toLocaleString()}`)
````

Envio em index.js:13394 — `reply`:

````javascript
reply(`╭━━━⊱ ✅ *TRIBUTOS PAGOS* ⊱━━━╮\n\n💸 Valor: -${dueAmount.toLocaleString()}\n📅 Próximo: Em 1 dia\n\n✅ Você está em dia!\n\n╰━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:13397 — `reply`:

````javascript
reply(`❌ Subcomando inválido!\n\n💡 Use:\n${prefix}tributos - Ver situação\n${prefix}tributos pagar - Pagar tributos`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 13309:
````javascript
econ = loadEconomy()
````

Linha 13310:
````javascript
me = getEcoUser(econ, sender)
````

Linha 13312:
````javascript
totalWealth = (me.wallet || 0) + (me.bank || 0)
````

Linha 13315:
````javascript
taxRate = 0
````

Linha 13316:
````javascript
taxBracket = ''
````

Linha 13319:
````javascript
taxRate = 0.1
````

Linha 13320:
````javascript
taxBracket = '💎 Elite (10%)'
````

Linha 13322:
````javascript
taxRate = 0.07
````

Linha 13323:
````javascript
taxBracket = '🏆 Rico (7%)'
````

Linha 13325:
````javascript
taxRate = 0.05
````

Linha 13326:
````javascript
taxBracket = '💰 Classe Alta (5%)'
````

Linha 13328:
````javascript
taxRate = 0.03
````

Linha 13329:
````javascript
taxBracket = '📈 Classe Média (3%)'
````

Linha 13331:
````javascript
taxRate = 0.01
````

Linha 13332:
````javascript
taxBracket = '📊 Trabalhador (1%)'
````

Linha 13334:
````javascript
taxRate = 0
````

Linha 13335:
````javascript
taxBracket = '🆓 Isento (0%)'
````

Linha 13338:
````javascript
dailyTax = Math.floor(totalWealth * taxRate / 7)
````

Linha 13351:
````javascript
daysSincePayment = Math.floor((Date.now() - (me.taxes.lastPaid || 0)) / 86400000)
````

Linha 13352:
````javascript
dueAmount = daysSincePayment > 0 ? dailyTax * daysSincePayment : 0
````

Linha 13354:
````javascript
text = `╭━━━⊱ 🏦 *TRIBUTOS* ⊱━━━╮\n\n`
````

Linha 13355:
````javascript
text += `💎 Riqueza Total: ${totalWealth.toLocaleString()}\n`
````

Linha 13356:
````javascript
text += `📊 Faixa: ${taxBracket}\n`
````

Linha 13357:
````javascript
text += `💰 Taxa diária: ${dailyTax.toLocaleString()}\n\n`
````

Linha 13358:
````javascript
text += `📅 Dias desde pagamento: ${daysSincePayment}\n`
````

Linha 13359:
````javascript
text += `💸 Valor devido: ${dueAmount.toLocaleString()}\n`
````

Linha 13360:
````javascript
text += `📈 Total já pago: ${me.taxes.totalPaid.toLocaleString()}\n\n`
````

Linha 13363:
````javascript
text += `⚠️ Pague seus tributos!\n`
````

Linha 13364:
````javascript
text += `💡 Use ${prefix}tributos pagar\n\n`
````

Linha 13365:
````javascript
text += `❌ Penalidade: -20% trabalho se não pagar`
````

Linha 13367:
````javascript
text += `✅ Tributos em dia!`
````

Linha 13370:
````javascript
text += `\n\n╰━━━━━━━━━━━━━━━━━━━━╯`
````

Linha 13377:
````javascript
daysSincePayment = Math.floor((Date.now() - (me.taxes.lastPaid || 0)) / 86400000)
````

Linha 13378:
````javascript
dueAmount = daysSincePayment > 0 ? dailyTax * daysSincePayment : 0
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
13306: se (!isGroup)
13307: se (!groupData.modorpg)
13318: se (totalWealth >= 10000000)
13321: se (totalWealth >= 5000000)
13324: se (totalWealth >= 1000000)
13327: se (totalWealth >= 500000)
13330: se (totalWealth >= 100000)
13340: se (!me.taxes)
13350: se (!sub || sub === 'ver')
13362: se (dueAmount > 0)
13376: se (sub === 'pagar')
13380: se (dueAmount === 0)
13384: se (me.wallet < dueAmount)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
13315: taxRate = 0
13316: taxBracket = ''
13338: dailyTax = Math.floor(totalWealth * taxRate / 7)
````
Barreiras locais de papel/contexto:

index.js:13306
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:13303](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:13303>) até linha 13398.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'tributos':
      case 'impostos':
      case 'taxes': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        const totalWealth = (me.wallet || 0) + (me.bank || 0);
        
        // Taxa de imposto baseada na riqueza
        let taxRate = 0;
        let taxBracket = '';
        
        if (totalWealth >= 10000000) {
          taxRate = 0.1; // 10%
          taxBracket = '💎 Elite (10%)';
        } else if (totalWealth >= 5000000) {
          taxRate = 0.07; // 7%
          taxBracket = '🏆 Rico (7%)';
        } else if (totalWealth >= 1000000) {
          taxRate = 0.05; // 5%
          taxBracket = '💰 Classe Alta (5%)';
        } else if (totalWealth >= 500000) {
          taxRate = 0.03; // 3%
          taxBracket = '📈 Classe Média (3%)';
        } else if (totalWealth >= 100000) {
          taxRate = 0.01; // 1%
          taxBracket = '📊 Trabalhador (1%)';
        } else {
          taxRate = 0;
          taxBracket = '🆓 Isento (0%)';
        }
        
        const dailyTax = Math.floor(totalWealth * taxRate / 7); // Semanal dividido por dia
        
        if (!me.taxes) {
          me.taxes = {
            lastPaid: 0,
            totalPaid: 0,
            exempt: false
          };
        }
        
        const sub = (args[0] || '').toLowerCase();
        
        if (!sub || sub === 'ver') {
          const daysSincePayment = Math.floor((Date.now() - (me.taxes.lastPaid || 0)) / 86400000);
          const dueAmount = daysSincePayment > 0 ? dailyTax * daysSincePayment : 0;
          
          let text = `╭━━━⊱ 🏦 *TRIBUTOS* ⊱━━━╮\n\n`;
          text += `💎 Riqueza Total: ${totalWealth.toLocaleString()}\n`;
          text += `📊 Faixa: ${taxBracket}\n`;
          text += `💰 Taxa diária: ${dailyTax.toLocaleString()}\n\n`;
          text += `📅 Dias desde pagamento: ${daysSincePayment}\n`;
          text += `💸 Valor devido: ${dueAmount.toLocaleString()}\n`;
          text += `📈 Total já pago: ${me.taxes.totalPaid.toLocaleString()}\n\n`;
          
          if (dueAmount > 0) {
            text += `⚠️ Pague seus tributos!\n`;
            text += `💡 Use ${prefix}tributos pagar\n\n`;
            text += `❌ Penalidade: -20% trabalho se não pagar`;
          } else {
            text += `✅ Tributos em dia!`;
          }
          
          text += `\n\n╰━━━━━━━━━━━━━━━━━━━━╯`;
          
          saveEconomy(econ);
          return reply(text);
        }
        
        if (sub === 'pagar') {
          const daysSincePayment = Math.floor((Date.now() - (me.taxes.lastPaid || 0)) / 86400000);
          const dueAmount = daysSincePayment > 0 ? dailyTax * daysSincePayment : 0;
          
          if (dueAmount === 0) {
            return reply('✅ Você não tem tributos pendentes!');
          }
          
          if (me.wallet < dueAmount) {
            return reply(`❌ Saldo insuficiente!\n\n💸 Valor devido: ${dueAmount.toLocaleString()}\n💼 Sua carteira: ${me.wallet.toLocaleString()}`);
          }
          
          me.wallet -= dueAmount;
          me.taxes.lastPaid = Date.now();
          me.taxes.totalPaid = (me.taxes.totalPaid || 0) + dueAmount;
          
          saveEconomy(econ);
          
          return reply(`╭━━━⊱ ✅ *TRIBUTOS PAGOS* ⊱━━━╮\n\n💸 Valor: -${dueAmount.toLocaleString()}\n📅 Próximo: Em 1 dia\n\n✅ Você está em dia!\n\n╰━━━━━━━━━━━━━━━━━━━━╯`);
        }
        
        return reply(`❌ Subcomando inválido!\n\n💡 Use:\n${prefix}tributos - Ver situação\n${prefix}tributos pagar - Pagar tributos`);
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

`Math.floor`, `(args[0] || '').toLowerCase`, `Date.now`, `totalWealth.toLocaleString`, `dailyTax.toLocaleString`, `dueAmount.toLocaleString`, `me.taxes.totalPaid.toLocaleString`, `me.wallet.toLocaleString`


# C0154 — !doar

---
**Comando(s):** `!doar` / `!donate` / `!doacao`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:13404 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:13405 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:13411 — `reply`:

````javascript
reply(`💝 *DOAÇÃO*\n\n💡 Uso: ${prefix}doar <valor>\n\n📌 Mínimo: 1.000 moedas\n✨ Ganhe karma e reputação por doar!`)
````

Envio em index.js:13413 — `reply`:

````javascript
reply('❌ Saldo insuficiente!')
````

Envio em index.js:13434 — `reply`:

````javascript
reply(`╭━━━⊱ 💝 *DOAÇÃO* ⊱━━━╮\n\n💰 Valor: ${amount.toLocaleString()}\n☯️ Karma: +${karmaGain}\n⭐ Reputação: +${Math.floor(karmaGain / 2)}\n\n📊 Total doado: ${me.donations.total.toLocaleString()}\n🏦 Tesouro: ${econ.treasury.toLocaleString()}\n\n✨ Obrigado pela generosidade!\n\n╰━━━━━━━━━━━━━━━━━━━━╯`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 13407:
````javascript
econ = loadEconomy()
````

Linha 13408:
````javascript
me = getEcoUser(econ, sender)
````

Linha 13410:
````javascript
amount = parseInt(args[0]) || 0
````

Linha 13419:
````javascript
karmaGain = Math.floor(amount / 1000)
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
13404: se (!isGroup)
13405: se (!groupData.modorpg)
13411: se (amount < 1000)
13413: se (me.wallet < amount)
13418: se (!me.reputation)
13424: se (!me.donations)
13429: se (!econ.treasury)
````
Barreiras locais de papel/contexto:

index.js:13404
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:13401](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:13401>) até linha 13435.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'doar':
      case 'donate':
      case 'doacao': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        const amount = parseInt(args[0]) || 0;
        if (amount < 1000) return reply(`💝 *DOAÇÃO*\n\n💡 Uso: ${prefix}doar <valor>\n\n📌 Mínimo: 1.000 moedas\n✨ Ganhe karma e reputação por doar!`);
        
        if (me.wallet < amount) return reply('❌ Saldo insuficiente!');
        
        me.wallet -= amount;
        
        // Ganhar karma e reputação
        if (!me.reputation) me.reputation = { points: 0, upvotes: 0, downvotes: 0, karma: 0, fame: 0 };
        const karmaGain = Math.floor(amount / 1000);
        me.reputation.karma = (me.reputation.karma || 0) + karmaGain;
        me.reputation.points = (me.reputation.points || 0) + Math.floor(karmaGain / 2);
        me.reputation.fame = (me.reputation.fame || 0) + 1;
        
        if (!me.donations) me.donations = { total: 0, count: 0 };
        me.donations.total += amount;
        me.donations.count++;
        
        // Adicionar ao tesouro do RPG
        if (!econ.treasury) econ.treasury = 0;
        econ.treasury += amount;
        
        saveEconomy(econ);
        
        return reply(`╭━━━⊱ 💝 *DOAÇÃO* ⊱━━━╮\n\n💰 Valor: ${amount.toLocaleString()}\n☯️ Karma: +${karmaGain}\n⭐ Reputação: +${Math.floor(karmaGain / 2)}\n\n📊 Total doado: ${me.donations.total.toLocaleString()}\n🏦 Tesouro: ${econ.treasury.toLocaleString()}\n\n✨ Obrigado pela generosidade!\n\n╰━━━━━━━━━━━━━━━━━━━━╯`);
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

`parseInt`, `Math.floor`, `amount.toLocaleString`, `me.donations.total.toLocaleString`, `econ.treasury.toLocaleString`


# C0155 — !presente

---
**Comando(s):** `!presente` / `!gift`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:13440 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:13441 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:13447 — `reply`:

````javascript
reply(`🎁 *PRESENTE*\n\n💡 Uso: ${prefix}presente @user <item> <quantidade>\n\n📦 Envie itens do seu inventário para outros jogadores!`)
````

Envio em index.js:13448 — `reply`:

````javascript
reply('❌ Você não pode enviar presentes para si mesmo!')
````

Envio em index.js:13453 — `reply`:

````javascript
reply('❌ Informe o item que deseja enviar!')
````

Envio em index.js:13457 — `reply`:

````javascript
reply(`❌ Você não tem ${item} suficiente!\n\n📦 Você tem: ${me.inventory[item] || 0}`)
````

Envio em index.js:13468 — `reply`:

````javascript
reply(`╭━━━⊱ 🎁 *PRESENTE ENVIADO* ⊱━━━╮\n\n📦 Item: ${item}\n🔢 Quantidade: ${qty}\n👤 Para: @${target.split('@')[0]}\n\n✨ Presente entregue!\n\n╰━━━━━━━━━━━━━━━━━━━━╯`, { mentions: [target] })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 13443:
````javascript
econ = loadEconomy()
````

Linha 13444:
````javascript
me = getEcoUser(econ, sender)
````

Linha 13446:
````javascript
target = (menc_jid2 && menc_jid2[0]) || null
````

Linha 13450:
````javascript
item = (args[0] || '').toLowerCase()
````

Linha 13451:
````javascript
qty = parseInt(args[1]) || 1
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
13440: se (!isGroup)
13441: se (!groupData.modorpg)
13447: se (!target)
13448: se (target === sender)
13453: se (!item)
13456: se (!me.inventory[item] || me.inventory[item] < qty)
````
Barreiras locais de papel/contexto:

index.js:13440
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:13438](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:13438>) até linha 13469.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'presente':
      case 'gift': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        const target = (menc_jid2 && menc_jid2[0]) || null;
        if (!target) return reply(`🎁 *PRESENTE*\n\n💡 Uso: ${prefix}presente @user <item> <quantidade>\n\n📦 Envie itens do seu inventário para outros jogadores!`);
        if (target === sender) return reply('❌ Você não pode enviar presentes para si mesmo!');
        
        const item = (args[0] || '').toLowerCase();
        const qty = parseInt(args[1]) || 1;
        
        if (!item) return reply('❌ Informe o item que deseja enviar!');
        
        me.inventory = me.inventory || {};
        if (!me.inventory[item] || me.inventory[item] < qty) {
          return reply(`❌ Você não tem ${item} suficiente!\n\n📦 Você tem: ${me.inventory[item] || 0}`);
        }
        
        const targetData = getEcoUser(econ, target);
        targetData.inventory = targetData.inventory || {};
        
        me.inventory[item] -= qty;
        targetData.inventory[item] = (targetData.inventory[item] || 0) + qty;
        
        saveEconomy(econ);
        
        return reply(`╭━━━⊱ 🎁 *PRESENTE ENVIADO* ⊱━━━╮\n\n📦 Item: ${item}\n🔢 Quantidade: ${qty}\n👤 Para: @${target.split('@')[0]}\n\n✨ Presente entregue!\n\n╰━━━━━━━━━━━━━━━━━━━━╯`, { mentions: [target] });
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

`(args[0] || '').toLowerCase`, `parseInt`, `target.split`


# C0156 — !meustats

---
**Comando(s):** `!meustats` / `!mystats` / `!statsrpg`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:13475 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:13476 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:13528 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 13478:
````javascript
econ = loadEconomy()
````

Linha 13479:
````javascript
me = getEcoUser(econ, sender)
````

Linha 13483:
````javascript
totalWealth = (me.wallet || 0) + (me.bank || 0)
````

Linha 13484:
````javascript
premiumItems = Object.keys(me.premiumItems || {}).length
````

Linha 13485:
````javascript
achievements = Object.keys(me.achievements || {}).length
````

Linha 13486:
````javascript
pets = (me.pets || []).length
````

Linha 13488:
````javascript
text = `╭━━━⊱ 📊 *MINHAS ESTATÍSTICAS* ⊱━━━╮\n`
````

Linha 13489:
````javascript
text += `│ ${pushname}\n`
````

Linha 13490:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 13492:
````javascript
text += `💰 *FINANÇAS*\n`
````

Linha 13493:
````javascript
text += `├ Carteira: ${(me.wallet || 0).toLocaleString()}\n`
````

Linha 13494:
````javascript
text += `├ Banco: ${(me.bank || 0).toLocaleString()}\n`
````

Linha 13495:
````javascript
text += `├ Total: ${totalWealth.toLocaleString()}\n`
````

Linha 13496:
````javascript
text += `└ Doações: ${(me.donations?.total || 0).toLocaleString()}\n\n`
````

Linha 13498:
````javascript
text += `⚔️ *COMBATE*\n`
````

Linha 13499:
````javascript
text += `├ Batalhas vencidas: ${me.battlesWon || 0}\n`
````

Linha 13500:
````javascript
text += `├ Batalhas perdidas: ${me.battlesLost || 0}\n`
````

Linha 13501:
````javascript
text += `├ Duelos: ${me.stats?.duels || 0}\n`
````

Linha 13502:
````javascript
text += `└ Crimes: ${me.stats?.crimes || 0}\n\n`
````

Linha 13504:
````javascript
text += `💼 *TRABALHO*\n`
````

Linha 13505:
````javascript
text += `├ Trabalhos: ${me.stats?.workCount || 0}\n`
````

Linha 13506:
````javascript
text += `├ Mineração: ${me.stats?.mineCount || 0}\n`
````

Linha 13507:
````javascript
text += `├ Pesca: ${me.stats?.fishCount || 0}\n`
````

Linha 13508:
````javascript
text += `└ Caça: ${me.stats?.huntCount || 0}\n\n`
````

Linha 13510:
````javascript
text += `🎰 *APOSTAS*\n`
````

Linha 13511:
````javascript
text += `├ Ganhou: ${(me.stats?.gamblingWins || 0).toLocaleString()}\n`
````

Linha 13512:
````javascript
text += `├ Perdeu: ${(me.stats?.gamblingLosses || 0).toLocaleString()}\n`
````

Linha 13513:
````javascript
text += `└ Saldo: ${((me.stats?.gamblingWins || 0) - (me.stats?.gamblingLosses || 0)).toLocaleString()}\n\n`
````

Linha 13515:
````javascript
text += `🏆 *PROGRESSO*\n`
````

Linha 13516:
````javascript
text += `├ Level: ${me.level || 1}\n`
````

Linha 13517:
````javascript
text += `├ Prestige: ${me.prestige?.level || 0}\n`
````

Linha 13518:
````javascript
text += `├ Conquistas: ${achievements}\n`
````

Linha 13519:
````javascript
text += `├ Pets: ${pets}\n`
````

Linha 13520:
````javascript
text += `└ Itens Premium: ${premiumItems}\n\n`
````

Linha 13522:
````javascript
text += `⭐ *REPUTAÇÃO*\n`
````

Linha 13523:
````javascript
text += `├ Pontos: ${me.reputation?.points || 0}\n`
````

Linha 13524:
````javascript
text += `├ Karma: ${me.reputation?.karma || 0}\n`
````

Linha 13525:
````javascript
text += `└ Fama: ${me.reputation?.fame || 0}`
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
13475: se (!isGroup)
13476: se (!groupData.modorpg)
13481: se (!me.stats)
````
Barreiras locais de papel/contexto:

index.js:13475
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:13472](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:13472>) até linha 13529.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'meustats':
      case 'mystats':
      case 'statsrpg': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        if (!me.stats) me.stats = {};
        
        const totalWealth = (me.wallet || 0) + (me.bank || 0);
        const premiumItems = Object.keys(me.premiumItems || {}).length;
        const achievements = Object.keys(me.achievements || {}).length;
        const pets = (me.pets || []).length;
        
        let text = `╭━━━⊱ 📊 *MINHAS ESTATÍSTICAS* ⊱━━━╮\n`;
        text += `│ ${pushname}\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        
        text += `💰 *FINANÇAS*\n`;
        text += `├ Carteira: ${(me.wallet || 0).toLocaleString()}\n`;
        text += `├ Banco: ${(me.bank || 0).toLocaleString()}\n`;
        text += `├ Total: ${totalWealth.toLocaleString()}\n`;
        text += `└ Doações: ${(me.donations?.total || 0).toLocaleString()}\n\n`;
        
        text += `⚔️ *COMBATE*\n`;
        text += `├ Batalhas vencidas: ${me.battlesWon || 0}\n`;
        text += `├ Batalhas perdidas: ${me.battlesLost || 0}\n`;
        text += `├ Duelos: ${me.stats?.duels || 0}\n`;
        text += `└ Crimes: ${me.stats?.crimes || 0}\n\n`;
        
        text += `💼 *TRABALHO*\n`;
        text += `├ Trabalhos: ${me.stats?.workCount || 0}\n`;
        text += `├ Mineração: ${me.stats?.mineCount || 0}\n`;
        text += `├ Pesca: ${me.stats?.fishCount || 0}\n`;
        text += `└ Caça: ${me.stats?.huntCount || 0}\n\n`;
        
        text += `🎰 *APOSTAS*\n`;
        text += `├ Ganhou: ${(me.stats?.gamblingWins || 0).toLocaleString()}\n`;
        text += `├ Perdeu: ${(me.stats?.gamblingLosses || 0).toLocaleString()}\n`;
        text += `└ Saldo: ${((me.stats?.gamblingWins || 0) - (me.stats?.gamblingLosses || 0)).toLocaleString()}\n\n`;
        
        text += `🏆 *PROGRESSO*\n`;
        text += `├ Level: ${me.level || 1}\n`;
        text += `├ Prestige: ${me.prestige?.level || 0}\n`;
        text += `├ Conquistas: ${achievements}\n`;
        text += `├ Pets: ${pets}\n`;
        text += `└ Itens Premium: ${premiumItems}\n\n`;
        
        text += `⭐ *REPUTAÇÃO*\n`;
        text += `├ Pontos: ${me.reputation?.points || 0}\n`;
        text += `├ Karma: ${me.reputation?.karma || 0}\n`;
        text += `└ Fama: ${me.reputation?.fame || 0}`;
        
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

`Object.keys`, `(me.wallet || 0).toLocaleString`, `(me.bank || 0).toLocaleString`, `totalWealth.toLocaleString`, `(me.donations?.total || 0).toLocaleString`, `(me.stats?.gamblingWins || 0).toLocaleString`, `(me.stats?.gamblingLosses || 0).toLocaleString`, `((me.stats?.gamblingWins || 0) - (me.stats?.gamblingLosses || 0)).toLocaleString`


# C0157 — !evoluir

---
**Comando(s):** `!evoluir` / `!evolucao` / `!prestige`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:13535 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:13536 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:13603 — `reply`:

````javascript
reply(text)
````

Envio em index.js:13606 — `reply`:

````javascript
reply('❌ Use "confirmar" para prestigiar')
````

Envio em index.js:13610 — `reply`:

````javascript
reply(`❌ Você precisa ser nível ${requiredLevel}!\n📊 Atual: ${me.level || 1}`)
````

Envio em index.js:13614 — `reply`:

````javascript
reply(`💰 Você precisa de ${requiredCoins.toLocaleString()} moedas na carteira!\n📊 Atual: ${(me.wallet || 0).toLocaleString()}`)
````

Envio em index.js:13618 — `reply`:

````javascript
reply(`💎 Você precisa de ${requiredTotalWealth.toLocaleString()} em riqueza total!\n📊 Atual: ${currentTotalWealth.toLocaleString()}`)
````

Envio em index.js:13622 — `reply`:

````javascript
reply(`🏆 Você precisa de ${requiredAchievements} conquistas!\n📊 Atual: ${currentAchievements}`)
````

Envio em index.js:13626 — `reply`:

````javascript
reply(`⚔️ Você precisa vencer ${requiredBattlesWon} batalhas!\n📊 Atual: ${currentBattlesWon}`)
````

Envio em index.js:13630 — `reply`:

````javascript
reply(`💼 Você precisa trabalhar ${requiredWorkTimes} vezes!\n📊 Atual: ${currentWorkTimes}`)
````

Envio em index.js:13671 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 13538:
````javascript
econ = loadEconomy()
````

Linha 13539:
````javascript
me = getEcoUser(econ, sender)
````

Linha 13544:
````javascript
requiredLevel = 50 + (me.prestige.level * 15)
````

Linha 13545:
````javascript
requiredCoins = 100000 + (me.prestige.level * 50000)
````

Linha 13546:
````javascript
requiredAchievements = 3 + (me.prestige.level * 2)
````

Linha 13547:
````javascript
requiredTotalWealth = 150000 + (me.prestige.level * 100000)
````

Linha 13548:
````javascript
requiredBattlesWon = 20 + (me.prestige.level * 15)
````

Linha 13549:
````javascript
requiredWorkTimes = 50 + (me.prestige.level * 30)
````

Linha 13551:
````javascript
currentAchievements = Object.keys(me.achievements || {}).length
````

Linha 13552:
````javascript
currentBattlesWon = me.battlesWon || 0
````

Linha 13553:
````javascript
currentWorkTimes = me.stats?.workCount || 0
````

Linha 13554:
````javascript
currentTotalWealth = (me.wallet || 0) + (me.bank || 0)
````

Linha 13557:
````javascript
text = `╭━━━⊱ 🌟 *EVOLUÇÃO (PRESTIGE)* ⊱━━━╮\n`
````

Linha 13558:
````javascript
text += `│ ${pushname}\n`
````

Linha 13559:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 13560:
````javascript
text += `🔱 Prestige Atual: ${me.prestige.level}\n`
````

Linha 13561:
````javascript
text += `🔄 Resets Totais: ${me.prestige.totalResets}\n`
````

Linha 13562:
````javascript
text += `✨ Multiplicador: ${me.prestige.bonusMultiplier.toFixed(2)}x\n\n`
````

Linha 13563:
````javascript
text += `📊 *REQUISITOS PARA PRESTIGE ${me.prestige.level + 1}:*\n`
````

Linha 13564:
````javascript
text += `┌─────────────────────────\n`
````

Linha 13565:
````javascript
text += `│ 📈 Level: ${me.level || 1}/${requiredLevel} ${(me.level || 1) >= requiredLevel ? '✅' : '❌'}\n`
````

Linha 13566:
````javascript
text += `│ 💰 Carteira: ${(me.wallet || 0).toLocaleString()}/${requiredCoins.toLocaleString()} ${(me.wallet || 0) >= requiredCoins ? '✅' : '❌'}\n`
````

Linha 13567:
````javascript
text += `│ 💎 Riqueza Total: ${currentTotalWealth.toLocaleString()}/${requiredTotalWealth.toLocaleString()} ${currentTotalWealth >= requiredTotalWealth ? '✅' : '❌'}\n`
````

Linha 13568:
````javascript
text += `│ 🏆 Conquistas: ${currentAchievements}/${requiredAchievements} ${currentAchievements >= requiredAchievements ? '✅' : '❌'}\n`
````

Linha 13569:
````javascript
text += `│ ⚔️ Batalhas: ${currentBattlesWon}/${requiredBattlesWon} ${currentBattlesWon >= requiredBattlesWon ? '✅' : '❌'}\n`
````

Linha 13570:
````javascript
text += `│ 💼 Trabalhos: ${currentWorkTimes}/${requiredWorkTimes} ${currentWorkTimes >= requiredWorkTimes ? '✅' : '❌'}\n`
````

Linha 13571:
````javascript
text += `└─────────────────────────\n\n`
````

Linha 13573:
````javascript
text += `🎁 *RECOMPENSAS DO PRESTIGE:*\n`
````

Linha 13574:
````javascript
text += `• Multiplicador +${((me.prestige.level + 1) * 0.15).toFixed(2)}x\n`
````

Linha 13575:
````javascript
text += `• Bônus exclusivo de prestige\n`
````

Linha 13576:
````javascript
text += `• Título especial no perfil\n\n`
````

Linha 13586:
````javascript
text += `✅ *TODOS OS REQUISITOS COMPLETOS!*\n\n`
````

Linha 13587:
````javascript
text += `⚠️ *ATENÇÃO - SERÁ PERDIDO:*\n`
````

Linha 13588:
````javascript
text += `• Level volta para 1\n`
````

Linha 13589:
````javascript
text += `• Moedas da carteira resetadas\n`
````

Linha 13590:
````javascript
text += `• Banco reduzido em 50%\n`
````

Linha 13591:
````javascript
text += `• XP zerada\n\n`
````

Linha 13592:
````javascript
text += `✨ *SERÁ MANTIDO:*\n`
````

Linha 13593:
````javascript
text += `• Pets e equipamentos\n`
````

Linha 13594:
````javascript
text += `• Família, clã e relacionamento\n`
````

Linha 13595:
````javascript
text += `• Itens premium\n`
````

Linha 13596:
````javascript
text += `• Conquistas\n\n`
````

Linha 13597:
````javascript
text += `💡 Use ${prefix}evoluir confirmar`
````

Linha 13599:
````javascript
text += `❌ *Complete todos os requisitos!*\n`
````

Linha 13600:
````javascript
text += `💡 Dica: Trabalhe, batalhe e conquiste!`
````

Linha 13659:
````javascript
text = `╭━━━⊱ 🌟✨ *PRESTIGIADO!* ✨🌟 ⊱━━━╮\n`
````

Linha 13660:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 13661:
````javascript
text += `🎉 *PARABÉNS!*\n`
````

Linha 13662:
````javascript
text += `Você alcançou o Prestige ${me.prestige.level}!\n\n`
````

Linha 13663:
````javascript
text += `✨ Novo multiplicador: ${me.prestige.bonusMultiplier.toFixed(2)}x\n`
````

Linha 13664:
````javascript
text += `🔄 Total de resets: ${me.prestige.totalResets}\n`
````

Linha 13665:
````javascript
text += `🏅 Título: ⭐ Prestige ${me.prestige.level}\n\n`
````

Linha 13666:
````javascript
text += `💪 Você agora é MUITO mais forte!\n`
````

Linha 13667:
````javascript
text += `📈 Todos os ganhos multiplicados!\n\n`
````

Linha 13668:
````javascript
text += `🚀 Continue evoluindo para prestiges maiores!`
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
13535: se (!isGroup)
13536: se (!groupData.modorpg)
13541: se (!me.prestige)
13556: se (!q)
13585: se (allReqsMet)
13606: se (q !== 'confirmar')
13609: se ((me.level || 1) < requiredLevel)
13613: se ((me.wallet || 0) < requiredCoins)
13617: se (currentTotalWealth < requiredTotalWealth)
13621: se (currentAchievements < requiredAchievements)
13625: se (currentBattlesWon < requiredBattlesWon)
13629: se (currentWorkTimes < requiredWorkTimes)
13648: se (!me.stats)
13652: se (!me.prestigeRewards)
````
Barreiras locais de papel/contexto:

index.js:13535
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:13532](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:13532>) até linha 13673.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'evoluir':
      case 'evolucao':
      case 'prestige': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        if (!me.prestige) me.prestige = { level: 0, totalResets: 0, bonusMultiplier: 1 };
        
        // Requisitos balanceados e alcançáveis
        const requiredLevel = 50 + (me.prestige.level * 15); // Level 50, 65, 80...
        const requiredCoins = 100000 + (me.prestige.level * 50000); // 100k, 150k, 200k... (linear)
        const requiredAchievements = 3 + (me.prestige.level * 2); // 3, 5, 7... conquistas
        const requiredTotalWealth = 150000 + (me.prestige.level * 100000); // 150k, 250k, 350k...
        const requiredBattlesWon = 20 + (me.prestige.level * 15); // 20, 35, 50... batalhas
        const requiredWorkTimes = 50 + (me.prestige.level * 30); // 50, 80, 110... trabalhos
        
        const currentAchievements = Object.keys(me.achievements || {}).length;
        const currentBattlesWon = me.battlesWon || 0;
        const currentWorkTimes = me.stats?.workCount || 0;
        const currentTotalWealth = (me.wallet || 0) + (me.bank || 0);
        
        if (!q) {
          let text = `╭━━━⊱ 🌟 *EVOLUÇÃO (PRESTIGE)* ⊱━━━╮\n`;
          text += `│ ${pushname}\n`;
          text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          text += `🔱 Prestige Atual: ${me.prestige.level}\n`;
          text += `🔄 Resets Totais: ${me.prestige.totalResets}\n`;
          text += `✨ Multiplicador: ${me.prestige.bonusMultiplier.toFixed(2)}x\n\n`;
          text += `📊 *REQUISITOS PARA PRESTIGE ${me.prestige.level + 1}:*\n`;
          text += `┌─────────────────────────\n`;
          text += `│ 📈 Level: ${me.level || 1}/${requiredLevel} ${(me.level || 1) >= requiredLevel ? '✅' : '❌'}\n`;
          text += `│ 💰 Carteira: ${(me.wallet || 0).toLocaleString()}/${requiredCoins.toLocaleString()} ${(me.wallet || 0) >= requiredCoins ? '✅' : '❌'}\n`;
          text += `│ 💎 Riqueza Total: ${currentTotalWealth.toLocaleString()}/${requiredTotalWealth.toLocaleString()} ${currentTotalWealth >= requiredTotalWealth ? '✅' : '❌'}\n`;
          text += `│ 🏆 Conquistas: ${currentAchievements}/${requiredAchievements} ${currentAchievements >= requiredAchievements ? '✅' : '❌'}\n`;
          text += `│ ⚔️ Batalhas: ${currentBattlesWon}/${requiredBattlesWon} ${currentBattlesWon >= requiredBattlesWon ? '✅' : '❌'}\n`;
          text += `│ 💼 Trabalhos: ${currentWorkTimes}/${requiredWorkTimes} ${currentWorkTimes >= requiredWorkTimes ? '✅' : '❌'}\n`;
          text += `└─────────────────────────\n\n`;
          
          text += `🎁 *RECOMPENSAS DO PRESTIGE:*\n`;
          text += `• Multiplicador +${((me.prestige.level + 1) * 0.15).toFixed(2)}x\n`;
          text += `• Bônus exclusivo de prestige\n`;
          text += `• Título especial no perfil\n\n`;
          
          const allReqsMet = (me.level || 1) >= requiredLevel && 
                            (me.wallet || 0) >= requiredCoins && 
                            currentTotalWealth >= requiredTotalWealth &&
                            currentAchievements >= requiredAchievements &&
                            currentBattlesWon >= requiredBattlesWon &&
                            currentWorkTimes >= requiredWorkTimes;
          
          if (allReqsMet) {
            text += `✅ *TODOS OS REQUISITOS COMPLETOS!*\n\n`;
            text += `⚠️ *ATENÇÃO - SERÁ PERDIDO:*\n`;
            text += `• Level volta para 1\n`;
            text += `• Moedas da carteira resetadas\n`;
            text += `• Banco reduzido em 50%\n`;
            text += `• XP zerada\n\n`;
            text += `✨ *SERÁ MANTIDO:*\n`;
            text += `• Pets e equipamentos\n`;
            text += `• Família, clã e relacionamento\n`;
            text += `• Itens premium\n`;
            text += `• Conquistas\n\n`;
            text += `💡 Use ${prefix}evoluir confirmar`;
          } else {
            text += `❌ *Complete todos os requisitos!*\n`;
            text += `💡 Dica: Trabalhe, batalhe e conquiste!`;
          }
          
          return reply(text);
        }
        
        if (q !== 'confirmar') return reply('❌ Use "confirmar" para prestigiar');
        
        // Verificar todos os requisitos
        if ((me.level || 1) < requiredLevel) {
          return reply(`❌ Você precisa ser nível ${requiredLevel}!\n📊 Atual: ${me.level || 1}`);
        }
        
        if ((me.wallet || 0) < requiredCoins) {
          return reply(`💰 Você precisa de ${requiredCoins.toLocaleString()} moedas na carteira!\n📊 Atual: ${(me.wallet || 0).toLocaleString()}`);
        }
        
        if (currentTotalWealth < requiredTotalWealth) {
          return reply(`💎 Você precisa de ${requiredTotalWealth.toLocaleString()} em riqueza total!\n📊 Atual: ${currentTotalWealth.toLocaleString()}`);
        }
        
        if (currentAchievements < requiredAchievements) {
          return reply(`🏆 Você precisa de ${requiredAchievements} conquistas!\n📊 Atual: ${currentAchievements}`);
        }
        
        if (currentBattlesWon < requiredBattlesWon) {
          return reply(`⚔️ Você precisa vencer ${requiredBattlesWon} batalhas!\n📊 Atual: ${currentBattlesWon}`);
        }
        
        if (currentWorkTimes < requiredWorkTimes) {
          return reply(`💼 Você precisa trabalhar ${requiredWorkTimes} vezes!\n📊 Atual: ${currentWorkTimes}`);
        }
        
        // Resetar com penalidades maiores (preservando estatísticas de batalha e trabalho)
        me.level = 1;
        me.exp = 0;
        me.wallet = 0;
        me.bank = Math.floor((me.bank || 0) * 0.5); // Mantém 50% do banco
        // Preservar estatísticas de batalha e trabalho para progressão de prestige
        const preservedBattlesWon = me.battlesWon || 0;
        const preservedStats = me.stats ? { ...me.stats } : {};
        
        me.prestige.level++;
        me.prestige.totalResets++;
        me.prestige.bonusMultiplier = 1 + (me.prestige.level * 0.15);
        
        // Restaurar estatísticas preservadas
        me.battlesWon = preservedBattlesWon;
        if (!me.stats) me.stats = {};
        me.stats = { ...preservedStats };
        
        // Bônus especiais por prestige
        if (!me.prestigeRewards) me.prestigeRewards = {};
        me.prestigeRewards[`prestige_${me.prestige.level}`] = {
          title: `⭐ Prestige ${me.prestige.level}`,
          date: Date.now(),
          bonus: me.prestige.bonusMultiplier
        };
        
        let text = `╭━━━⊱ 🌟✨ *PRESTIGIADO!* ✨🌟 ⊱━━━╮\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        text += `🎉 *PARABÉNS!*\n`;
        text += `Você alcançou o Prestige ${me.prestige.level}!\n\n`;
        text += `✨ Novo multiplicador: ${me.prestige.bonusMultiplier.toFixed(2)}x\n`;
        text += `🔄 Total de resets: ${me.prestige.totalResets}\n`;
        text += `🏅 Título: ⭐ Prestige ${me.prestige.level}\n\n`;
        text += `💪 Você agora é MUITO mais forte!\n`;
        text += `📈 Todos os ganhos multiplicados!\n\n`;
        text += `🚀 Continue evoluindo para prestiges maiores!`;
        
        saveEconomy(econ);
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

`Object.keys`, `me.prestige.bonusMultiplier.toFixed`, `(me.wallet || 0).toLocaleString`, `requiredCoins.toLocaleString`, `currentTotalWealth.toLocaleString`, `requiredTotalWealth.toLocaleString`, `((me.prestige.level + 1) * 0.15).toFixed`, `Math.floor`, `Date.now`


# C0158 — !investir

---
**Comando(s):** `!investir` / `!invest`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:13678 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:13679 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:13742 — `reply`:

````javascript
reply(text)
````

Envio em index.js:13750 — `reply`:

````javascript
reply('❌ Ação inválida! Escolha: tech, gold, crypto, energy')
````

Envio em index.js:13757 — `reply`:

````javascript
reply(`💰 Você precisa de ${totalCost.toLocaleString()} moedas!`)
````

Envio em index.js:13773 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 13681:
````javascript
econ = loadEconomy()
````

Linha 13682:
````javascript
me = getEcoUser(econ, sender)
````

Linha 13716:
````javascript
text = `╭━━━⊱ 📈 *MERCADO DE AÇÕES* ⊱━━━╮\n`
````

Linha 13717:
````javascript
text += `│ Investidor: ${pushname}\n`
````

Linha 13718:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 13719:
````javascript
text += `💼 *AÇÕES DISPONÍVEIS:*\n\n`
````

Linha 13721:
````javascript
stocks = {
            tech: { name: '💻 Tecnologia', emoji: '💻' },
            gold: { name: '🪙 Ouro', emoji: '🪙' },
            crypto: { name: '₿ Cripto', emoji: '₿' },
            energy: { name: '⚡ Energia', emoji: '⚡' }
          }
````

Linha 13729:
````javascript
price = Math.floor(econ.stockMarket.prices[key])
````

Linha 13730:
````javascript
owned = me.investments.stocks[key] || 0
````

Linha 13731:
````javascript
text += `${stock.emoji} *${stock.name}*\n`
````

Linha 13732:
````javascript
text += `┌─────────────────\n`
````

Linha 13733:
````javascript
text += `│ 💰 Preço: ${price.toLocaleString()}\n`
````

Linha 13734:
````javascript
text += `│ 📊 Você tem: ${owned}\n`
````

Linha 13735:
````javascript
text += `└─────────────────\n\n`
````

Linha 13738:
````javascript
text += `💡 Use ${prefix}investir <ação> <quantidade>\n`
````

Linha 13739:
````javascript
text += `💡 Use ${prefix}sell <ação> <quantidade>`
````

Linha 13745:
````javascript
args = q.split(' ')
````

Linha 13746:
````javascript
stockType = args[0]?.toLowerCase()
````

Linha 13747:
````javascript
amount = parseInt(args[1]) || 1
````

Linha 13753:
````javascript
price = Math.floor(econ.stockMarket.prices[stockType])
````

Linha 13754:
````javascript
totalCost = price * amount
````

Linha 13764:
````javascript
text = `╭━━━⊱ 💼 *INVESTIMENTO* ⊱━━━╮\n`
````

Linha 13765:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 13766:
````javascript
text += `✅ Investimento realizado!\n\n`
````

Linha 13767:
````javascript
text += `📊 Ação: ${stockType.toUpperCase()}\n`
````

Linha 13768:
````javascript
text += `📈 Quantidade: ${amount}\n`
````

Linha 13769:
````javascript
text += `💰 Valor: ${totalCost.toLocaleString()}\n`
````

Linha 13770:
````javascript
text += `💼 Total investido: ${me.investments.totalInvested.toLocaleString()}`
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
13678: se (!isGroup)
13679: se (!groupData.modorpg)
13684: se (!me.investments)
13693: se (!econ.stockMarket)
13707: se (now - econ.stockMarket.lastUpdate > 86400000)
13715: se (!q)
13749: se (!econ.stockMarket.prices[stockType])
13756: se (me.wallet < totalCost)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
13729: price = Math.floor(econ.stockMarket.prices[key])
13753: price = Math.floor(econ.stockMarket.prices[stockType])
13754: totalCost = price * amount
````
Barreiras locais de papel/contexto:

index.js:13678
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:13676](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:13676>) até linha 13775.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'investir':
      case 'invest': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        if (!me.investments) {
          me.investments = {
            stocks: {},
            totalInvested: 0,
            totalProfit: 0,
            lastDividend: 0
          };
        }
        
        if (!econ.stockMarket) {
          econ.stockMarket = {
            prices: {
              tech: 100,
              gold: 50,
              crypto: 200,
              energy: 75
            },
            lastUpdate: Date.now()
          };
        }
        
        // Atualizar preços diariamente
        const now = Date.now();
        if (now - econ.stockMarket.lastUpdate > 86400000) {
          for (const stock in econ.stockMarket.prices) {
            const change = (Math.random() - 0.5) * 20; // -10% a +10%
            econ.stockMarket.prices[stock] = Math.max(10, econ.stockMarket.prices[stock] + change);
          }
          econ.stockMarket.lastUpdate = now;
        }
        
        if (!q) {
          let text = `╭━━━⊱ 📈 *MERCADO DE AÇÕES* ⊱━━━╮\n`;
          text += `│ Investidor: ${pushname}\n`;
          text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          text += `💼 *AÇÕES DISPONÍVEIS:*\n\n`;
          
          const stocks = {
            tech: { name: '💻 Tecnologia', emoji: '💻' },
            gold: { name: '🪙 Ouro', emoji: '🪙' },
            crypto: { name: '₿ Cripto', emoji: '₿' },
            energy: { name: '⚡ Energia', emoji: '⚡' }
          };
          
          for (const [key, stock] of Object.entries(stocks)) {
            const price = Math.floor(econ.stockMarket.prices[key]);
            const owned = me.investments.stocks[key] || 0;
            text += `${stock.emoji} *${stock.name}*\n`;
            text += `┌─────────────────\n`;
            text += `│ 💰 Preço: ${price.toLocaleString()}\n`;
            text += `│ 📊 Você tem: ${owned}\n`;
            text += `└─────────────────\n\n`;
          }
          
          text += `💡 Use ${prefix}investir <ação> <quantidade>\n`;
          text += `💡 Use ${prefix}sell <ação> <quantidade>`;
          
          saveEconomy(econ);
          return reply(text);
        }
        
        const args = q.split(' ');
        const stockType = args[0]?.toLowerCase();
        const amount = parseInt(args[1]) || 1;
        
        if (!econ.stockMarket.prices[stockType]) {
          return reply('❌ Ação inválida! Escolha: tech, gold, crypto, energy');
        }
        
        const price = Math.floor(econ.stockMarket.prices[stockType]);
        const totalCost = price * amount;
        
        if (me.wallet < totalCost) {
          return reply(`💰 Você precisa de ${totalCost.toLocaleString()} moedas!`);
        }
        
        me.wallet -= totalCost;
        me.investments.stocks[stockType] = (me.investments.stocks[stockType] || 0) + amount;
        me.investments.totalInvested += totalCost;
        
        let text = `╭━━━⊱ 💼 *INVESTIMENTO* ⊱━━━╮\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        text += `✅ Investimento realizado!\n\n`;
        text += `📊 Ação: ${stockType.toUpperCase()}\n`;
        text += `📈 Quantidade: ${amount}\n`;
        text += `💰 Valor: ${totalCost.toLocaleString()}\n`;
        text += `💼 Total investido: ${me.investments.totalInvested.toLocaleString()}`;
        
        saveEconomy(econ);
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

`Date.now`, `Math.random`, `Math.max`, `Object.entries`, `Math.floor`, `price.toLocaleString`, `q.split`, `args[0]?.toLowerCase`, `parseInt`, `totalCost.toLocaleString`, `stockType.toUpperCase`, `me.investments.totalInvested.toLocaleString`


# C0159 — !vender

---
**Comando(s):** `!vender` / `!sell`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:13779 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:13780 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:13786 — `reply`:

````javascript
reply('❌ Você não tem investimentos!')
````

Envio em index.js:13794 — `reply`:

````javascript
reply('❌ Você não tem ações suficientes!')
````

Envio em index.js:13813 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 13782:
````javascript
econ = loadEconomy()
````

Linha 13783:
````javascript
me = getEcoUser(econ, sender)
````

Linha 13789:
````javascript
args = q.split(' ')
````

Linha 13790:
````javascript
stockType = args[0]?.toLowerCase()
````

Linha 13791:
````javascript
amount = parseInt(args[1]) || 1
````

Linha 13797:
````javascript
price = Math.floor(econ.stockMarket.prices[stockType])
````

Linha 13798:
````javascript
totalValue = price * amount
````

Linha 13804:
````javascript
text = `╭━━━⊱ 💵 *VENDA* ⊱━━━╮\n`
````

Linha 13805:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 13806:
````javascript
text += `✅ Ações vendidas!\n\n`
````

Linha 13807:
````javascript
text += `📊 Ação: ${stockType.toUpperCase()}\n`
````

Linha 13808:
````javascript
text += `📈 Quantidade: ${amount}\n`
````

Linha 13809:
````javascript
text += `💰 Recebido: ${totalValue.toLocaleString()}\n`
````

Linha 13810:
````javascript
text += `💼 Lucro total: ${me.investments.totalProfit.toLocaleString()}`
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
13779: se (!isGroup)
13780: se (!groupData.modorpg)
13785: se (!me.investments || !econ.stockMarket)
13793: se (!me.investments.stocks[stockType] || me.investments.stocks[stockType] < amount)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
13797: price = Math.floor(econ.stockMarket.prices[stockType])
````
Barreiras locais de papel/contexto:

index.js:13779
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:13777](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:13777>) até linha 13815.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'vender':
      case 'sell': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        if (!me.investments || !econ.stockMarket) {
          return reply('❌ Você não tem investimentos!');
        }
        
        const args = q.split(' ');
        const stockType = args[0]?.toLowerCase();
        const amount = parseInt(args[1]) || 1;
        
        if (!me.investments.stocks[stockType] || me.investments.stocks[stockType] < amount) {
          return reply('❌ Você não tem ações suficientes!');
        }
        
        const price = Math.floor(econ.stockMarket.prices[stockType]);
        const totalValue = price * amount;
        
        me.investments.stocks[stockType] -= amount;
        me.wallet += totalValue;
        me.investments.totalProfit += totalValue;
        
        let text = `╭━━━⊱ 💵 *VENDA* ⊱━━━╮\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        text += `✅ Ações vendidas!\n\n`;
        text += `📊 Ação: ${stockType.toUpperCase()}\n`;
        text += `📈 Quantidade: ${amount}\n`;
        text += `💰 Recebido: ${totalValue.toLocaleString()}\n`;
        text += `💼 Lucro total: ${me.investments.totalProfit.toLocaleString()}`;
        
        saveEconomy(econ);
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

`q.split`, `args[0]?.toLowerCase`, `parseInt`, `Math.floor`, `stockType.toUpperCase`, `totalValue.toLocaleString`, `me.investments.totalProfit.toLocaleString`


# C0160 — !dados

---
**Comando(s):** `!dados` / `!dice`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:13820 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:13821 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:13827 — `reply`:

````javascript
reply('💰 Aposta mínima: 100 moedas')
````

Envio em index.js:13828 — `reply`:

````javascript
reply('💰 Você não tem moedas suficientes!')
````

Envio em index.js:13832 — `reply`:

````javascript
reply(`⏳ Aguarde ${timeLeft(cdDados)} para jogar dados novamente.`)
````

Envio em index.js:13883 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 13823:
````javascript
econ = loadEconomy()
````

Linha 13824:
````javascript
me = getEcoUser(econ, sender)
````

Linha 13826:
````javascript
bet = parseInt(q) || 0
````

Linha 13831:
````javascript
cdDados = me.cooldowns?.dados || 0
````

Linha 13835:
````javascript
playerRoll = Math.floor(Math.random() * 6) + 1
````

Linha 13839:
````javascript
botRoll = 6
````

Linha 13840:
````javascript
botRoll = 5
````

Linha 13841:
````javascript
botRoll = 4
````

Linha 13842:
````javascript
botRoll = Math.floor(Math.random() * 3) + 1
````

Linha 13844:
````javascript
text = `╭━━━⊱ 🎲 *JOGO DE DADOS* 🎲 ⊱━━━╮\n`
````

Linha 13845:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 13846:
````javascript
text += `🎲 *Você:* ${playerRoll}\n`
````

Linha 13847:
````javascript
text += `🎲 *Bot:* ${botRoll}\n\n`
````

Linha 13848:
````javascript
text += `╭━━━━━━━━━━━━━━━━━━━━━╮\n`
````

Linha 13854:
````javascript
win = Math.floor(bet * 1.5)
````

Linha 13856:
````javascript
text += `│\n`
````

Linha 13857:
````javascript
text += `│ 🎉 *VITÓRIA RARA!*\n`
````

Linha 13858:
````javascript
text += `│\n`
````

Linha 13859:
````javascript
text += `│ 💰 Ganhou: *+${(win - bet).toLocaleString()}*\n`
````

Linha 13860:
````javascript
text += `│\n`
````

Linha 13863:
````javascript
text += `│\n`
````

Linha 13864:
````javascript
text += `│ 😢 *VOCÊ PERDEU!*\n`
````

Linha 13865:
````javascript
text += `│\n`
````

Linha 13866:
````javascript
text += `│ 💸 Perdeu: *-${bet.toLocaleString()}*\n`
````

Linha 13867:
````javascript
text += `│ 🎲 Os dados parecem viciados...\n`
````

Linha 13868:
````javascript
text += `│\n`
````

Linha 13871:
````javascript
loss = Math.floor(bet * 0.5)
````

Linha 13873:
````javascript
text += `│\n`
````

Linha 13874:
````javascript
text += `│ 🤝 *EMPATE!*\n`
````

Linha 13875:
````javascript
text += `│\n`
````

Linha 13876:
````javascript
text += `│ 💸 Taxa de empate: *-${loss.toLocaleString()}*\n`
````

Linha 13877:
````javascript
text += `│\n`
````

Linha 13880:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━━╯`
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

### Retorno de timeLeft — [start/dados/src/utils/database.js:1790](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1790>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1792:
````javascript
return '0s';
````

### Retorno de saveEconomy — [start/dados/src/utils/database.js:1418](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1418>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
13820: se (!isGroup)
13821: se (!groupData.modorpg)
13827: se (bet < 100)
13828: se (me.wallet < bet)
13832: se (Date.now() < cdDados)
13839: se (botLuck < 0.4)
13840: se (botLuck < 0.8)
13841: se (botLuck < 0.9)
13853: se (playerRoll > botRoll)
13861: se (playerRoll < botRoll)
````
Barreiras locais de papel/contexto:

index.js:13820
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:13818](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:13818>) até linha 13885.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'dados':
      case 'dice': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        const bet = parseInt(q) || 0;
        if (bet < 100) return reply('💰 Aposta mínima: 100 moedas');
        if (me.wallet < bet) return reply('💰 Você não tem moedas suficientes!');
        
        // Cooldown de 8 minutos
        const cdDados = me.cooldowns?.dados || 0;
        if (Date.now() < cdDados) return reply(`⏳ Aguarde ${timeLeft(cdDados)} para jogar dados novamente.`);
        
        // DADOS NERFADO: Bot tem dados viciados (sempre rola 4-6, jogador rola 1-6)
        const playerRoll = Math.floor(Math.random() * 6) + 1;
        // Bot tem 80% de chance de rolar 5 ou 6
        let botRoll;
        const botLuck = Math.random();
        if (botLuck < 0.4) botRoll = 6;
        else if (botLuck < 0.8) botRoll = 5;
        else if (botLuck < 0.9) botRoll = 4;
        else botRoll = Math.floor(Math.random() * 3) + 1; // 1-3 apenas 10% das vezes
        
        let text = `╭━━━⊱ 🎲 *JOGO DE DADOS* 🎲 ⊱━━━╮\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        text += `🎲 *Você:* ${playerRoll}\n`;
        text += `🎲 *Bot:* ${botRoll}\n\n`;
        text += `╭━━━━━━━━━━━━━━━━━━━━━╮\n`;
        
        me.cooldowns = me.cooldowns || {};
        me.cooldowns.dados = Date.now() + 8*60*1000; // 8 minutos
        
        if (playerRoll > botRoll) {
          const win = Math.floor(bet * 1.5); // ganha apenas 1.5x (era 2x)
          me.wallet += win - bet;
          text += `│\n`;
          text += `│ 🎉 *VITÓRIA RARA!*\n`;
          text += `│\n`;
          text += `│ 💰 Ganhou: *+${(win - bet).toLocaleString()}*\n`;
          text += `│\n`;
        } else if (playerRoll < botRoll) {
          me.wallet -= bet;
          text += `│\n`;
          text += `│ 😢 *VOCÊ PERDEU!*\n`;
          text += `│\n`;
          text += `│ 💸 Perdeu: *-${bet.toLocaleString()}*\n`;
          text += `│ 🎲 Os dados parecem viciados...\n`;
          text += `│\n`;
        } else {
          // Empate agora perde metade da aposta
          const loss = Math.floor(bet * 0.5);
          me.wallet -= loss;
          text += `│\n`;
          text += `│ 🤝 *EMPATE!*\n`;
          text += `│\n`;
          text += `│ 💸 Taxa de empate: *-${loss.toLocaleString()}*\n`;
          text += `│\n`;
        }
        
        text += `╰━━━━━━━━━━━━━━━━━━━━━╯`;
        
        saveEconomy(econ);
        return reply(text);
        break;
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [timeLeft — start/dados/src/utils/database.js:1790](../funcoes/F01285.md)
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

`parseInt`, `Date.now`, `Math.floor`, `Math.random`, `(win - bet).toLocaleString`, `bet.toLocaleString`, `loss.toLocaleString`


# C0161 — !coinflip

---
**Comando(s):** `!coinflip` / `!moeda`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:13889 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:13890 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:13903 — `reply`:

````javascript
reply(`💡 Use ${prefix}coinflip <cara|coroa> <valor>\n\n📝 Aceita: cara, coroa, heads, tails`)
````

Envio em index.js:13906 — `reply`:

````javascript
reply('💰 Aposta mínima: 100 moedas')
````

Envio em index.js:13907 — `reply`:

````javascript
reply('💰 Você não tem moedas suficientes!')
````

Envio em index.js:13911 — `reply`:

````javascript
reply(`⏳ Aguarde ${timeLeft(cdCoin)} para jogar novamente.`)
````

Envio em index.js:13938 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 13892:
````javascript
econ = loadEconomy()
````

Linha 13893:
````javascript
me = getEcoUser(econ, sender)
````

Linha 13895:
````javascript
args = q.split(' ')
````

Linha 13896:
````javascript
rawChoice = args[0] || ''
````

Linha 13898:
````javascript
resolvedChoice = resolveParamAlias(rawChoice)
````

Linha 13899:
````javascript
choice = resolvedChoice === 'cara' || resolvedChoice === 'coroa' ? resolvedChoice : null
````

Linha 13900:
````javascript
bet = parseInt(args[1]) || 0
````

Linha 13910:
````javascript
cdCoin = me.cooldowns?.coinflip || 0
````

Linha 13915:
````javascript
playerWins = Math.random() < 0.05
````

Linha 13916:
````javascript
result = playerWins ? choice : (choice === 'cara' ? 'coroa' : 'cara')
````

Linha 13918:
````javascript
text = `╭━━━⊱ 🪙 *COIN FLIP* ⊱━━━╮\n`
````

Linha 13919:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 13920:
````javascript
text += `🪙 Você escolheu: *${choice}*\n`
````

Linha 13921:
````javascript
text += `🪙 Resultado: *${result}*\n\n`
````

Linha 13927:
````javascript
win = Math.floor(bet * 1.5)
````

Linha 13929:
````javascript
text += `🎉 *VITÓRIA RARA!*\n\n`
````

Linha 13930:
````javascript
text += `💰 +${win.toLocaleString()}`
````

Linha 13933:
````javascript
text += `😢 *VOCÊ PERDEU!*\n\n`
````

Linha 13934:
````javascript
text += `💸 -${bet.toLocaleString()}\n🪙 A moeda parece viciada...`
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

### Retorno de resolveParamAlias — [start/dados/src/utils/helpers.js:398](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:398>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 406:
````javascript
return canonical;
````

Linha 411:
````javascript
return normalized;
````

Montagem dos retornos:

Linha 401:
````javascript
normalized = normalizeParam(input)
````

### Retorno de timeLeft — [start/dados/src/utils/database.js:1790](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1790>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1792:
````javascript
return '0s';
````

### Retorno de saveEconomy — [start/dados/src/utils/database.js:1418](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1418>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
13889: se (!isGroup)
13890: se (!groupData.modorpg)
13902: se (!choice)
13906: se (bet < 100)
13907: se (me.wallet < bet)
13911: se (Date.now() < cdCoin)
13926: se (choice === result)
````
Barreiras locais de papel/contexto:

index.js:13889
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:13887](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:13887>) até linha 13940.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'coinflip':
      case 'moeda': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        const args = q.split(' ');
        const rawChoice = args[0] || '';
        // Normaliza "cara/coroa" com aliases (heads/tails, etc)
        const resolvedChoice = resolveParamAlias(rawChoice);
        const choice = resolvedChoice === 'cara' || resolvedChoice === 'coroa' ? resolvedChoice : null;
        const bet = parseInt(args[1]) || 0;
        
        if (!choice) {
          return reply(`💡 Use ${prefix}coinflip <cara|coroa> <valor>\n\n📝 Aceita: cara, coroa, heads, tails`);
        }
        
        if (bet < 100) return reply('💰 Aposta mínima: 100 moedas');
        if (me.wallet < bet) return reply('💰 Você não tem moedas suficientes!');
        
        // Cooldown de 8 minutos
        const cdCoin = me.cooldowns?.coinflip || 0;
        if (Date.now() < cdCoin) return reply(`⏳ Aguarde ${timeLeft(cdCoin)} para jogar novamente.`);
        
        // COINFLIP NERFADO: 5% de chance de ganhar (era 50%)
        // A moeda é "viciada" - quase sempre cai no lado oposto
        const playerWins = Math.random() < 0.05;
        const result = playerWins ? choice : (choice === 'cara' ? 'coroa' : 'cara');
        
        let text = `╭━━━⊱ 🪙 *COIN FLIP* ⊱━━━╮\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        text += `🪙 Você escolheu: *${choice}*\n`;
        text += `🪙 Resultado: *${result}*\n\n`;
        
        me.cooldowns = me.cooldowns || {};
        me.cooldowns.coinflip = Date.now() + 8*60*1000; // 8 minutos
        
        if (choice === result) {
          const win = Math.floor(bet * 1.5); // ganha apenas 1.5x (era 2x)
          me.wallet += win - bet;
          text += `🎉 *VITÓRIA RARA!*\n\n`;
          text += `💰 +${win.toLocaleString()}`;
        } else {
          me.wallet -= bet;
          text += `😢 *VOCÊ PERDEU!*\n\n`;
          text += `💸 -${bet.toLocaleString()}\n🪙 A moeda parece viciada...`;
        }
        
        saveEconomy(econ);
        return reply(text);
        break;
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [resolveParamAlias — start/dados/src/utils/helpers.js:398](../funcoes/F01396.md)
- [timeLeft — start/dados/src/utils/database.js:1790](../funcoes/F01285.md)
- [saveEconomy — start/dados/src/utils/database.js:1418](../funcoes/F01272.md)
- [loadJsonFileSafe — start/dados/src/utils/helpers.js:716](../funcoes/F01414.md)
- [ensureEconomyDefaults — start/dados/src/utils/database.js:1843](../funcoes/F01288.md)
- [createDefaultEcoUser — start/dados/src/utils/database.js:1466](../funcoes/F01274.md)
- [migrateAndValidateEcoUser — start/dados/src/utils/database.js:1553](../funcoes/F01275.md)
- [normalizeParam — start/dados/src/utils/helpers.js:265](../funcoes/F01392.md)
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

`q.split`, `parseInt`, `Date.now`, `Math.random`, `Math.floor`, `win.toLocaleString`, `bet.toLocaleString`


# C0162 — !crash

---
**Comando(s):** `!crash`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:13943 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:13944 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:13950 — `reply`:

````javascript
reply('💰 Aposta mínima: 100 moedas')
````

Envio em index.js:13951 — `reply`:

````javascript
reply('💰 Você não tem moedas suficientes!')
````

Envio em index.js:13955 — `reply`:

````javascript
reply(`⏳ Aguarde ${timeLeft(cdCrash)} para jogar crash novamente.`)
````

Envio em index.js:13992 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 13946:
````javascript
econ = loadEconomy()
````

Linha 13947:
````javascript
me = getEcoUser(econ, sender)
````

Linha 13949:
````javascript
bet = parseInt(q) || 0
````

Linha 13954:
````javascript
cdCrash = me.cooldowns?.crash || 0
````

Linha 13962:
````javascript
crashPoint = (1.00 + Math.random() * 0.1).toFixed(2)
````

Linha 13964:
````javascript
crashPoint = (1.10 + Math.random() * 0.4).toFixed(2)
````

Linha 13966:
````javascript
crashPoint = (1.50 + Math.random() * 1.5).toFixed(2)
````

Linha 13970:
````javascript
userExit = (1.05 + Math.random() * 1.5).toFixed(2)
````

Linha 13972:
````javascript
text = `╭━━━⊱ 🚀 *CRASH* ⊱━━━╮\n`
````

Linha 13973:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 13974:
````javascript
text += `🚀 Você saiu em: ${userExit}x\n`
````

Linha 13975:
````javascript
text += `💥 Crash em: ${crashPoint}x\n\n`
````

Linha 13981:
````javascript
win = Math.floor(bet * (parseFloat(userExit) - 1))
````

Linha 13983:
````javascript
text += `🎉 *VOCÊ GANHOU!*\n\n`
````

Linha 13984:
````javascript
text += `💰 +${win.toLocaleString()}`
````

Linha 13987:
````javascript
text += `💥 *CRASHED!*\n\n`
````

Linha 13988:
````javascript
text += `💸 -${bet.toLocaleString()}\n🚀 O foguete explodiu cedo demais...`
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

### Retorno de timeLeft — [start/dados/src/utils/database.js:1790](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1790>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1792:
````javascript
return '0s';
````

### Retorno de saveEconomy — [start/dados/src/utils/database.js:1418](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1418>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
13943: se (!isGroup)
13944: se (!groupData.modorpg)
13950: se (bet < 100)
13951: se (me.wallet < bet)
13955: se (Date.now() < cdCrash)
13961: se (crashRoll < 0.85)
13963: se (crashRoll < 0.95)
13980: se (parseFloat(userExit) < parseFloat(crashPoint))
````
Barreiras locais de papel/contexto:

index.js:13943
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:13942](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:13942>) até linha 13994.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'crash': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        const bet = parseInt(q) || 0;
        if (bet < 100) return reply('💰 Aposta mínima: 100 moedas');
        if (me.wallet < bet) return reply('💰 Você não tem moedas suficientes!');
        
        // Cooldown de 10 minutos
        const cdCrash = me.cooldowns?.crash || 0;
        if (Date.now() < cdCrash) return reply(`⏳ Aguarde ${timeLeft(cdCrash)} para jogar crash novamente.`);
        
        // CRASH NERFADO: 85% de chance de crashar antes de 1.1x (perda quase garantida)
        // Crash point viciado para valores baixos
        let crashPoint;
        const crashRoll = Math.random();
        if (crashRoll < 0.85) {
          crashPoint = (1.00 + Math.random() * 0.1).toFixed(2); // 1.00x a 1.10x (crash instantâneo)
        } else if (crashRoll < 0.95) {
          crashPoint = (1.10 + Math.random() * 0.4).toFixed(2); // 1.10x a 1.50x
        } else {
          crashPoint = (1.50 + Math.random() * 1.5).toFixed(2); // 1.50x a 3.00x (raro)
        }
        
        // User exit também viciado para sair tarde demais
        const userExit = (1.05 + Math.random() * 1.5).toFixed(2); // 1.05x a 2.55x
        
        let text = `╭━━━⊱ 🚀 *CRASH* ⊱━━━╮\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        text += `🚀 Você saiu em: ${userExit}x\n`;
        text += `💥 Crash em: ${crashPoint}x\n\n`;
        
        me.cooldowns = me.cooldowns || {};
        me.cooldowns.crash = Date.now() + 10*60*1000; // 10 minutos
        
        if (parseFloat(userExit) < parseFloat(crashPoint)) {
          const win = Math.floor(bet * (parseFloat(userExit) - 1)); // ganha apenas a diferença, não o total
          me.wallet += win;
          text += `🎉 *VOCÊ GANHOU!*\n\n`;
          text += `💰 +${win.toLocaleString()}`;
        } else {
          me.wallet -= bet;
          text += `💥 *CRASHED!*\n\n`;
          text += `💸 -${bet.toLocaleString()}\n🚀 O foguete explodiu cedo demais...`;
        }
        
        saveEconomy(econ);
        return reply(text);
        break;
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [timeLeft — start/dados/src/utils/database.js:1790](../funcoes/F01285.md)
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

`parseInt`, `Date.now`, `Math.random`, `(1.00 + Math.random() * 0.1).toFixed`, `(1.10 + Math.random() * 0.4).toFixed`, `(1.50 + Math.random() * 1.5).toFixed`, `(1.05 + Math.random() * 1.5).toFixed`, `parseFloat`, `Math.floor`, `win.toLocaleString`, `bet.toLocaleString`


# C0163 — !streak

---
**Comando(s):** `!streak` / `!serie`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:13999 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:14000 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:14076 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 14002:
````javascript
econ = loadEconomy()
````

Linha 14003:
````javascript
me = getEcoUser(econ, sender)
````

Linha 14042:
````javascript
text = `╭━━━⊱ 🔥 *STREAK* ⊱━━━╮\n`
````

Linha 14043:
````javascript
text += `│ ${pushname}\n`
````

Linha 14044:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 14045:
````javascript
text += `🔥 Streak Atual: ${me.streak.current} dias\n`
````

Linha 14046:
````javascript
text += `🏆 Melhor Streak: ${me.streak.best} dias\n\n`
````

Linha 14047:
````javascript
text += `📅 *RECOMPENSAS:*\n`
````

Linha 14048:
````javascript
text += `┌─────────────────\n`
````

Linha 14049:
````javascript
text += `│ 7 dias: 10.000 💰\n`
````

Linha 14050:
````javascript
text += `│ 15 dias: 25.000 💰\n`
````

Linha 14051:
````javascript
text += `│ 30 dias: 100.000 💰\n`
````

Linha 14052:
````javascript
text += `│ 60 dias: 500.000 💰\n`
````

Linha 14053:
````javascript
text += `└─────────────────\n\n`
````

Linha 14055:
````javascript
rewards = [7, 15, 30, 60]
````

Linha 14061:
````javascript
text += `🎁 Recompensa disponível!\n`
````

Linha 14062:
````javascript
text += `💡 Use ${prefix}reivindicar`
````

Linha 14064:
````javascript
nextReward = rewards.find(days => me.streak.current < days)
````

Linha 14066:
````javascript
daysLeft = nextReward - me.streak.current
````

Linha 14067:
````javascript
text += `💡 Próxima recompensa em ${daysLeft} dias!\n`
````

Linha 14068:
````javascript
text += `Use ${prefix}diario todos os dias para manter seu streak!`
````

Linha 14070:
````javascript
text += `🏆 Você desbloqueou todas as recompensas!\n`
````

Linha 14071:
````javascript
text += `Continue mantendo seu streak!`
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
13999: se (!isGroup)
14000: se (!groupData.modorpg)
14005: se (!me.streak)
14021: se (me.streak.lastLogin === 0)
14024: se (timeSinceLogin > twoDays)
14027: se (timeSinceLogin >= oneDay)
14030: se (timeSinceLastClaim >= oneDay)
14033: se (me.streak.current > me.streak.best)
14060: se (hasReward)
14065: se (nextReward)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
14055: rewards = [7, 15, 30, 60]
14056: hasReward = rewards.some(days => 
          me.streak.current >= days && !me.streak.rewards.includes(days)
        )
14064: nextReward = rewards.find(days => me.streak.current < days)
````
Barreiras locais de papel/contexto:

index.js:13999
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:13997](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:13997>) até linha 14078.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'streak':
      case 'serie': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        if (!me.streak) {
          me.streak = {
            current: 0,
            best: 0,
            lastLogin: 0,
            lastClaim: 0,
            rewards: []
          };
        }
        
        const now = Date.now();
        const oneDay = 86400000; // 24 horas
        const twoDays = oneDay * 2;
        const timeSinceLogin = now - me.streak.lastLogin;
        
        // Verificar e atualizar streak
        if (me.streak.lastLogin === 0) {
          // Primeira vez usando o sistema
          me.streak.current = 0;
        } else if (timeSinceLogin > twoDays) {
          // Perdeu o streak (mais de 2 dias)
          me.streak.current = 0;
        } else if (timeSinceLogin >= oneDay) {
          // Passou 1 dia, pode incrementar
          const timeSinceLastClaim = now - (me.streak.lastClaim || 0);
          if (timeSinceLastClaim >= oneDay) {
            me.streak.current++;
            me.streak.lastClaim = now;
            if (me.streak.current > me.streak.best) {
              me.streak.best = me.streak.current;
            }
          }
        }
        
        // Atualiza lastLogin sempre que o comando é usado
        me.streak.lastLogin = now;
        
        let text = `╭━━━⊱ 🔥 *STREAK* ⊱━━━╮\n`;
        text += `│ ${pushname}\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        text += `🔥 Streak Atual: ${me.streak.current} dias\n`;
        text += `🏆 Melhor Streak: ${me.streak.best} dias\n\n`;
        text += `📅 *RECOMPENSAS:*\n`;
        text += `┌─────────────────\n`;
        text += `│ 7 dias: 10.000 💰\n`;
        text += `│ 15 dias: 25.000 💰\n`;
        text += `│ 30 dias: 100.000 💰\n`;
        text += `│ 60 dias: 500.000 💰\n`;
        text += `└─────────────────\n\n`;
        
        const rewards = [7, 15, 30, 60];
        const hasReward = rewards.some(days => 
          me.streak.current >= days && !me.streak.rewards.includes(days)
        );
        
        if (hasReward) {
          text += `🎁 Recompensa disponível!\n`;
          text += `💡 Use ${prefix}reivindicar`;
        } else {
          const nextReward = rewards.find(days => me.streak.current < days);
          if (nextReward) {
            const daysLeft = nextReward - me.streak.current;
            text += `💡 Próxima recompensa em ${daysLeft} dias!\n`;
            text += `Use ${prefix}diario todos os dias para manter seu streak!`;
          } else {
            text += `🏆 Você desbloqueou todas as recompensas!\n`;
            text += `Continue mantendo seu streak!`;
          }
        }
        
        saveEconomy(econ);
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

`Date.now`, `rewards.some`, `me.streak.rewards.includes`, `rewards.find`


# C0164 — !reivindicar

---
**Comando(s):** `!reivindicar` / `!claim`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14082 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:14083 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:14154 — `reply`:

````javascript
reply(text)
````

Envio em index.js:14183 — `reply`:

````javascript
reply('❌ Você não tem recompensas disponíveis!\n\n💡 Complete missões diárias ou mantenha seu streak para ganhar recompensas.')
````

Envio em index.js:14185 — `reply`:

````javascript
reply(availableText + `💡 Use ${prefix}reivindicar novamente para coletar!`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 14085:
````javascript
econ = loadEconomy()
````

Linha 14086:
````javascript
me = getEcoUser(econ, sender)
````

Linha 14108:
````javascript
claimed = false
````

Linha 14109:
````javascript
totalClaimed = 0
````

Linha 14110:
````javascript
text = `╭━━━⊱ 🎁 *RECOMPENSAS* ⊱━━━╮\n`
````

Linha 14111:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 14125:
````javascript
totalClaimed += reward.amount
````

Linha 14126:
````javascript
claimed = true
````

Linha 14127:
````javascript
text += `🔥 Streak ${reward.days} dias: +${reward.amount.toLocaleString()}\n`
````

Linha 14136:
````javascript
expGained = quest.exp || 0
````

Linha 14144:
````javascript
totalClaimed += quest.reward || 0
````

Linha 14145:
````javascript
claimed = true
````

Linha 14146:
````javascript
text += `📜 ${quest.name}: +${(quest.reward || 0).toLocaleString()} (+${expGained} EXP)\n`
````

Linha 14152:
````javascript
text += `\n💰 Total recebido: ${totalClaimed.toLocaleString()}`
````

Linha 14158:
````javascript
availableText = `╭━━━⊱ 🎁 *RECOMPENSAS DISPONÍVEIS* ⊱━━━╮\n╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 14166:
````javascript
availableText += `🔥 Recompensas de Streak disponíveis!\n`
````

Linha 14167:
````javascript
availableText += `💡 Use ${prefix}streak para ver seu progresso\n\n`
````

Linha 14172:
````javascript
availableQuests = me.quests.daily.filter(q => 
              q.progress >= q.goal && !q.claimed
            )
````

Linha 14177:
````javascript
availableText += `📜 ${availableQuests.length} missão(ões) completa(s)!\n`
````

Linha 14178:
````javascript
availableText += `💡 Use ${prefix}missao para ver detalhes\n\n`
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

### Retorno de getLevelingUser — [start/dados/src/utils/database.js:2226](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2226>)

### Retorno de saveEconomy — [start/dados/src/utils/database.js:1418](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1418>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14082: se (!isGroup)
14083: se (!groupData.modorpg)
14089: se (!me.streak || !me.streak.rewards)
14094: se (!me.quests)
14103: se (now - me.quests.lastReset > 86400000)
14122: se (me.streak.current >= reward.days && !me.streak.rewards.includes(reward.days))
14132: se (me.quests.daily && Array.isArray(me.quests.daily))
14134: se (quest.progress >= quest.goal && !quest.claimed)
14137: se (expGained > 0)
14151: se (claimed)
14164: se (hasStreakReward)
14171: se (me.quests.daily && Array.isArray(me.quests.daily))
14175: se (availableQuests.length > 0)
14182: se (!hasAvailableRewards)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
14114: streakRewards = [
          { days: 7, amount: 10000 },
          { days: 15, amount: 25000 },
          { days: 30, amount: 100000 },
          { days: 60, amount: 500000 }
        ]
14157: hasAvailableRewards = false
14161: hasStreakReward = streakRewards.some(r => 
            me.streak.current >= r.days && !me.streak.rewards.includes(r.days)
          )
````
Barreiras locais de papel/contexto:

index.js:14082
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:14080](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14080>) até linha 14189.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'reivindicar':
      case 'claim': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        // Inicializa streak se não existir
        if (!me.streak || !me.streak.rewards) {
          me.streak = { current: 0, best: 0, lastLogin: 0, rewards: [] };
        }
        
        // Inicializa quests se não existir
        if (!me.quests) {
          me.quests = {
            daily: [],
            lastReset: Date.now()
          };
        }
        
        // Reset diário de missões se necessário
        const now = Date.now();
        if (now - me.quests.lastReset > 86400000) {
          me.quests.daily = [];
          me.quests.lastReset = now;
        }
        
        let claimed = false;
        let totalClaimed = 0;
        let text = `╭━━━⊱ 🎁 *RECOMPENSAS* ⊱━━━╮\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        
        // Verifica recompensas de streak
        const streakRewards = [
          { days: 7, amount: 10000 },
          { days: 15, amount: 25000 },
          { days: 30, amount: 100000 },
          { days: 60, amount: 500000 }
        ];
        
        for (const reward of streakRewards) {
          if (me.streak.current >= reward.days && !me.streak.rewards.includes(reward.days)) {
            me.wallet += reward.amount;
            me.streak.rewards.push(reward.days);
            totalClaimed += reward.amount;
            claimed = true;
            text += `🔥 Streak ${reward.days} dias: +${reward.amount.toLocaleString()}\n`;
          }
        }
        
        // Verifica recompensas de missões diárias
        if (me.quests.daily && Array.isArray(me.quests.daily)) {
          for (const quest of me.quests.daily) {
            if (quest.progress >= quest.goal && !quest.claimed) {
              me.wallet += quest.reward || 0;
              const expGained = quest.exp || 0;
              if (expGained > 0) {
                const levelingData = loadLevelingSafe();
                const userLevel = getLevelingUser(levelingData, sender);
                userLevel.xp = (userLevel.xp || 0) + expGained;
                saveLeveling(levelingData);
              }
              quest.claimed = true;
              totalClaimed += quest.reward || 0;
              claimed = true;
              text += `📜 ${quest.name}: +${(quest.reward || 0).toLocaleString()} (+${expGained} EXP)\n`;
            }
          }
        }
        
        if (claimed) {
          text += `\n💰 Total recebido: ${totalClaimed.toLocaleString()}`;
          saveEconomy(econ);
          return reply(text);
        } else {
          // Verifica se há recompensas disponíveis mas não reivindicadas
          let hasAvailableRewards = false;
          let availableText = `╭━━━⊱ 🎁 *RECOMPENSAS DISPONÍVEIS* ⊱━━━╮\n╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          
          // Verifica streak
          const hasStreakReward = streakRewards.some(r => 
            me.streak.current >= r.days && !me.streak.rewards.includes(r.days)
          );
          if (hasStreakReward) {
            hasAvailableRewards = true;
            availableText += `🔥 Recompensas de Streak disponíveis!\n`;
            availableText += `💡 Use ${prefix}streak para ver seu progresso\n\n`;
          }
          
          // Verifica missões
          if (me.quests.daily && Array.isArray(me.quests.daily)) {
            const availableQuests = me.quests.daily.filter(q => 
              q.progress >= q.goal && !q.claimed
            );
            if (availableQuests.length > 0) {
              hasAvailableRewards = true;
              availableText += `📜 ${availableQuests.length} missão(ões) completa(s)!\n`;
              availableText += `💡 Use ${prefix}missao para ver detalhes\n\n`;
            }
          }
          
          if (!hasAvailableRewards) {
            return reply('❌ Você não tem recompensas disponíveis!\n\n💡 Complete missões diárias ou mantenha seu streak para ganhar recompensas.');
          } else {
            return reply(availableText + `💡 Use ${prefix}reivindicar novamente para coletar!`);
          }
        }
        break;
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [loadLevelingSafe — start/dados/src/utils/database.js:2165](../funcoes/F01307.md)
- [getLevelingUser — start/dados/src/utils/database.js:2226](../funcoes/F01309.md)
- [saveEconomy — start/dados/src/utils/database.js:1418](../funcoes/F01272.md)
- [loadJsonFileSafe — start/dados/src/utils/helpers.js:716](../funcoes/F01414.md)
- [ensureEconomyDefaults — start/dados/src/utils/database.js:1843](../funcoes/F01288.md)
- [createDefaultEcoUser — start/dados/src/utils/database.js:1466](../funcoes/F01274.md)
- [migrateAndValidateEcoUser — start/dados/src/utils/database.js:1553](../funcoes/F01275.md)
- [validateLevelingUser — start/dados/src/utils/helpers.js:869](../funcoes/F01416.md)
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

`Date.now`, `me.streak.rewards.includes`, `me.streak.rewards.push`, `reward.amount.toLocaleString`, `Array.isArray`, `saveLeveling`, `(quest.reward || 0).toLocaleString`, `totalClaimed.toLocaleString`, `streakRewards.some`, `me.quests.daily.filter`


# C0165 — !speedup

---
**Comando(s):** `!speedup` / `!boyvoice` / `!vozmenino` / `!womenvoice` / `!vozmulher` / `!manvoice` / `!vozhomem` / `!childvoice` / `!vozcrianca` / `!vozeco` / `!eco` / `!slowvoice` / `!vozlenta` / `!audiolento` / `!fastvoice` / `!vozrapida` / `!audiorapido` / `!cavevoice` / `!vozcaverna` / `!bass` / `!bass2` / `!bass3` / `!volumeboost` / `!aumentarvolume` / `!reverb` / `!overdrive` / `!equalizer` / `!equalizar` / `!reverse` / `!audioreverso` / `!pitch` / `!flanger` / `!grave` / `!vozgrave` / `!chorus` / `!phaser` / `!tremolo` / `!vibrato` / `!lowpass`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14274 — `reply`:

````javascript
reply('🎵 Processando áudio... Por favor, aguarde alguns segundos.')
````

Envio em index.js:14285 — `reply`:

````javascript
reply(`❌ Erro ao aplicar o efeito *${command}* no áudio. Verifique se o arquivo está válido e tente novamente.`)
````

Envio em index.js:14288 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                audio: hah,
                mimetype: 'audio/mpeg'
              }, {
                quoted: info
              })
````

Envio em index.js:14297 — `reply`:

````javascript
reply("� Para aplicar este efeito de áudio, responda a uma mensagem que contenha um áudio.")
````

Envio em index.js:14301 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 14279:
````javascript
ran = __dirname + `/../database/tmp/${Math.random()}.mp3`
````

Linha 14287:
````javascript
hah = fs.readFileSync(ran)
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
fs.readFileSync(ran)

audio: hah (linha 14289)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14231: se (isMedia && !info.message.imageMessage && !info.message.videoMessage || isQuotedAudio)
14283: se (err)
````

**Local:** [index.js:14191](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14191>) até linha 14303.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'speedup':
      case 'boyvoice':
      case 'vozmenino':
      case 'womenvoice':
      case 'vozmulher':
      case 'manvoice':
      case 'vozhomem':
      case 'childvoice':
      case 'vozcrianca':
      case 'vozeco':
      case 'eco':
      case 'slowvoice':
      case 'vozlenta':
      case 'audiolento':
      case 'fastvoice':
      case 'vozrapida':
      case 'audiorapido':
      case 'cavevoice':
      case 'vozcaverna':
      case 'bass':
      case 'bass2':
      case 'bass3':
      case 'volumeboost':
      case 'aumentarvolume':
      case 'reverb':
      case 'overdrive':
      case 'equalizer':
      case 'equalizar':
      case 'reverse':
      case 'audioreverso':
      case 'pitch':
      case 'flanger':
      case 'grave':
      case 'vozgrave':
      case 'chorus':
      case 'phaser':
      case 'tremolo':
      case 'vibrato':
      case 'lowpass':
        try {
          if (isMedia && !info.message.imageMessage && !info.message.videoMessage || isQuotedAudio) {
            const audioEffects = {
              speedup: 'atempo=1.06,asetrate=44100*1.25',
              boyvoice: 'atempo=1.06,asetrate=44100*1.25',
              vozmenino: 'atempo=1.06,asetrate=44100*1.25',
              womenvoice: 'asetrate=44100*1.25,atempo=0.8',
              vozmulher: 'asetrate=44100*1.25,atempo=0.8',
              manvoice: 'asetrate=44100*0.8,atempo=1.2',
              vozhomem: 'asetrate=44100*0.8,atempo=1.2',
              childvoice: 'asetrate=44100*1.4,atempo=0.9',
              vozcrianca: 'asetrate=44100*1.4,atempo=0.9',
              vozeco: 'aecho=0.8:0.88:60:0.4',
              eco: 'aecho=0.8:0.88:60:0.4',
              slowvoice: 'atempo=0.6',
              vozlenta: 'atempo=0.6',
              audiolento: 'atempo=0.6',
              fastvoice: 'atempo=1.5',
              vozrapida: 'atempo=1.5',
              audiorapido: 'atempo=1.5',
              cavevoice: 'aecho=0.6:0.3:1000:0.5',
              vozcaverna: 'aecho=0.6:0.3:1000:0.5',
              bass: 'bass=g=5',
              bass2: 'bass=g=10',
              bass3: 'bass=g=15',
              volumeboost: 'volume=1.5',
              aumentarvolume: 'volume=1.5',
              reverb: 'aecho=0.8:0.88:60:0.4',
              drive: 'afftdn=nf=-25',
              equalizer: 'equalizer=f=100:width_type=h:width=200:g=3,equalizer=f=1000:width_type=h:width=200:g=-1,equalizer=f=10000:width_type=h:width=200:g=4',
              equalizar: 'equalizer=f=100:width_type=h:width=200:g=3,equalizer=f=1000:width_type=h:width=200:g=-1,equalizer=f=10000:width_type=h:width=200:g=4',
              reverse: 'areverse',
              audioreverso: 'areverse',
              pitch: 'asetrate=44100*0.8',
              flanger: 'flanger',
              grave: 'atempo=0.9,asetrate=44100',
              vozgrave: 'atempo=0.9,asetrate=44100',
              chorus: 'chorus=0.7:0.9:55:0.4:0.25:2',
              phaser: 'aphaser=type=t:decay=0.4',
              tremolo: 'tremolo=f=6:d=0.8',
              vibrato: 'vibrato=f=6',
              lowpass: 'lowpass=f=500'
            };
            const muk = isQuotedAudio ? info.message.extendedTextMessage.contextInfo.quotedMessage.audioMessage : info.message.audioMessage;
            await reply('🎵 Processando áudio... Por favor, aguarde alguns segundos.');
            const rane = __dirname + `/../database/tmp/${Math.random()}.mp3`;
            const buffimg = await getFileBuffer(muk, 'audio');
            fs.writeFileSync(rane, buffimg);
            const gem = rane;
            const ran = __dirname + `/../database/tmp/${Math.random()}.mp3`;
            const effect = audioEffects[command];
            exec(`ffmpeg -i ${gem} -filter:a "${effect}" ${ran}`, async (err, stderr, stdout) => {
              await fs.unlinkSync(gem);
              if (err) {
                console.error(`FFMPEG Error (Audio Effect ${command}):`, err);
                return reply(`❌ Erro ao aplicar o efeito *${command}* no áudio. Verifique se o arquivo está válido e tente novamente.`);
              }
              const hah = fs.readFileSync(ran);
              await nazu.sendMessage(from, {
                audio: hah,
                mimetype: 'audio/mpeg'
              }, {
                quoted: info
              });
              await fs.unlinkSync(ran);
            });
          } else {
            reply("� Para aplicar este efeito de áudio, responda a uma mensagem que contenha um áudio.");
          }
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Math.random`, `fs.writeFileSync`, `exec`, `fs.unlinkSync`, `console.error`, `fs.readFileSync`


# C0166 — !videorapido

---
**Comando(s):** `!videorapido` / `!fastvid` / `!videoslow` / `!slowvid` / `!reversevid` / `!videolento` / `!videoreverso` / `!videoloop` / `!videomudo` / `!videobw` / `!pretoebranco` / `!tomp3` / `!sepia` / `!espelhar` / `!rotacionar` / `!mirror` / `!rotate`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14324 — `reply`:

````javascript
reply('🎬 Processando vídeo... Por favor, aguarde alguns segundos.')
````

Envio em index.js:14373 — `reply`:

````javascript
reply(`❌ Erro ao aplicar o efeito *${command}* no vídeo. Verifique se o arquivo está válido e tente novamente.`)
````

Envio em index.js:14383 — `sendMessage`:

````javascript
nazu.sendMessage(from, messageType, {
                quoted: info
              })
````

Envio em index.js:14389 — `reply`:

````javascript
reply(command === 'tomp3' ? "🎬 Para converter vídeo para áudio, responda a uma mensagem que contenha um vídeo." : "🎬 Para aplicar este efeito de vídeo, responda a uma mensagem que contenha um vídeo.")
````

Envio em index.js:14393 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 14347:
````javascript
outputExt = command === 'tomp3' ? '.mp3' : '.mp4'
````

Linha 14348:
````javascript
ran = __dirname + `/../database/tmp/${Math.random()}${outputExt}`
````

Linha 14375:
````javascript
buffer453 = fs.readFileSync(ran)
````

Linha 14376:
````javascript
messageType = command === 'tomp3' ? {
                audio: buffer453,
                mimetype: 'audio/mpeg'
              } : {
                video: buffer453,
                mimetype: 'video/mp4'
              }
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
fs.readFileSync(ran)

audio: buffer453 (linha 14377)

video: buffer453 (linha 14380)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14322: se (isMedia && info.message.videoMessage || isQuotedVideo)
14350: se (command === 'tomp3')
14353: se (command === 'videoloop')
14356: se (command === 'videomudo')
14361: se (['sepia', 'espelhar', 'rotacionar', 'zoom', 'glitch', 'videobw', 'pretoebranco'].includes(command))
14371: se (err)
````

**Local:** [index.js:14304](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14304>) até linha 14395.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'videorapido':
      case 'fastvid':
      case 'videoslow':
      case 'slowvid':
      case 'reversevid':
      case 'videolento':
      case 'videoreverso':
      case 'videoloop':
      case 'videomudo':
      case 'videobw':
      case 'pretoebranco':
      case 'tomp3':
      case 'sepia':
      case 'espelhar':
      case 'rotacionar':
      case 'mirror':
      case 'rotate':
        try {
          if (isMedia && info.message.videoMessage || isQuotedVideo) {
            const encmedia = isQuotedVideo ? info.message.extendedTextMessage.contextInfo.quotedMessage.videoMessage : info.message.videoMessage;
            await reply('🎬 Processando vídeo... Por favor, aguarde alguns segundos.');
            const videoEffects = {
              videorapido: '[0:v]setpts=0.5*PTS[v];[0:a]atempo=2[a]',
              fastvid: '[0:v]setpts=0.5*PTS[v];[0:a]atempo=2[a]',
              videoslow: '[0:v]setpts=2*PTS[v];[0:a]atempo=0.5[a]',
              videolento: '[0:v]setpts=2*PTS[v];[0:a]atempo=0.5[a]',
              videoreverso: 'reverse,areverse',
              reversevid: 'reverse,areverse',
              videoloop: 'loop=2',
              videomudo: 'an',
              videobw: 'hue=s=0',
              pretoebranco: 'hue=s=0',
              tomp3: 'q:a=0 -map a',
              sepia: 'colorchannelmixer=.393:.769:.189:.349:.686:.168:.272:.534:.131',
              mirror: 'hflip',
              espelhar: 'hflip',
              rotacionar: 'rotate=90*PI/180',
              rotate: 'rotate=90*PI/180'
            };
            const rane = __dirname + `/../database/tmp/${Math.random()}.mp4`;
            const buffimg = await getFileBuffer(encmedia, 'video');
            fs.writeFileSync(rane, buffimg);
            const media = rane;
            const outputExt = command === 'tomp3' ? '.mp3' : '.mp4';
            const ran = __dirname + `/../database/tmp/${Math.random()}${outputExt}`;
            let ffmpegCmd;
            if (command === 'tomp3') {
              
              ffmpegCmd = `ffmpeg -i ${media} -q:a 0 -map a ${ran}`;
            } else if (command === 'videoloop') {
              
              ffmpegCmd = `ffmpeg -stream_loop 2 -i ${media} -c copy ${ran}`;
            } else if (command === 'videomudo') {
              
              ffmpegCmd = `ffmpeg -i ${media} -an ${ran}`;
            } else {
              const effect = videoEffects[command];
              if (['sepia', 'espelhar', 'rotacionar', 'zoom', 'glitch', 'videobw', 'pretoebranco'].includes(command)) {
                
                ffmpegCmd = `ffmpeg -i ${media} -vf "${effect}" ${ran}`;
              } else {
                
                ffmpegCmd = `ffmpeg -i ${media} -filter_complex "${effect}" -map "[v]" -map "[a]" ${ran}`;
              }
            }
            exec(ffmpegCmd, async err => {
              await fs.unlinkSync(media);
              if (err) {
                console.error(`FFMPEG Error (Video Effect ${command}):`, err);
                return reply(`❌ Erro ao aplicar o efeito *${command}* no vídeo. Verifique se o arquivo está válido e tente novamente.`);
              }
              const buffer453 = fs.readFileSync(ran);
              const messageType = command === 'tomp3' ? {
                audio: buffer453,
                mimetype: 'audio/mpeg'
              } : {
                video: buffer453,
                mimetype: 'video/mp4'
              };
              await nazu.sendMessage(from, messageType, {
                quoted: info
              });
              await fs.unlinkSync(ran);
            });
          } else {
            reply(command === 'tomp3' ? "🎬 Para converter vídeo para áudio, responda a uma mensagem que contenha um vídeo." : "🎬 Para aplicar este efeito de vídeo, responda a uma mensagem que contenha um vídeo.");
          }
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Math.random`, `fs.writeFileSync`, `['sepia', 'espelhar', 'rotacionar', 'zoom', 'glitch', 'videobw', 'pretoebranco'].includes`, `exec`, `fs.unlinkSync`, `console.error`, `fs.readFileSync`


# C0167 — !gemma

---
**Comando(s):** `!gemma`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14398 — `reply`:

````javascript
reply(`🤔 Qual sua dúvida para o Gemma? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`)
````

Envio em index.js:14399 — `reply`:

````javascript
reply(`⏳ Só um segundinho, estou consultando o Gemma... ✨`)
````

Envio em index.js:14401 — `reply`:

````javascript
reply(formatAIResponse(response.data.choices[0].message.content))
````

Envio em index.js:14406 — `reply`:

````javascript
reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.')
````

Envio em index.js:14408 — `reply`:

````javascript
reply(`😓 Poxa, algo deu errado com o Gemma! Tente novamente em alguns instantes, tá? 🌈`)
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

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14398: se (!q)
14404: se (e.message && e.message.includes('API key inválida'))
````

**Local:** [index.js:14397](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14397>) até linha 14412.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'gemma':
        if (!q) return reply(`🤔 Qual sua dúvida para o Gemma? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`);
        reply(`⏳ Só um segundinho, estou consultando o Gemma... ✨`).then(() => {
          ia.makeCognimaRequest('google/gemma-7b', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch((e) => {
            console.error('Erro na API Gemma:', e);
            if (e.message && e.message.includes('API key inválida')) {
              
              reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.');
            } else {
              reply(`😓 Poxa, algo deu errado com o Gemma! Tente novamente em alguns instantes, tá? 🌈`);
            }
          });
        });
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reply(`⏳ Só um segundinho, estou consultando o Gemma... ✨`).then`, `ia.makeCognimaRequest('google/gemma-7b', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch`, `ia.makeCognimaRequest('google/gemma-7b', q, null).then`, `console.error`, `e.message.includes`


# C0168 — !phi

---
**Comando(s):** `!phi` / `!phi3`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14415 — `reply`:

````javascript
reply(`🤔 Qual sua dúvida para o Phi? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`)
````

Envio em index.js:14416 — `reply`:

````javascript
reply(`⏳ Só um segundinho, estou consultando o Phi... ✨`)
````

Envio em index.js:14418 — `reply`:

````javascript
reply(formatAIResponse(response.data.choices[0].message.content))
````

Envio em index.js:14423 — `reply`:

````javascript
reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.')
````

Envio em index.js:14425 — `reply`:

````javascript
reply(`😓 Poxa, algo deu errado com o Phi! Tente novamente em alguns instantes, tá? 🌈`)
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

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14415: se (!q)
14421: se (e.message && e.message.includes('API key inválida'))
````

**Local:** [index.js:14413](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14413>) até linha 14429.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'phi':
      case 'phi3':
        if (!q) return reply(`🤔 Qual sua dúvida para o Phi? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`);
        reply(`⏳ Só um segundinho, estou consultando o Phi... ✨`).then(() => {
          ia.makeCognimaRequest('microsoft/phi-3-medium-4k-instruct', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch((e) => {
            console.error('Erro na API Phi:', e);
            if (e.message && e.message.includes('API key inválida')) {
              
              reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.');
            } else {
              reply(`😓 Poxa, algo deu errado com o Phi! Tente novamente em alguns instantes, tá? 🌈`);
            }
          });
        });
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reply(`⏳ Só um segundinho, estou consultando o Phi... ✨`).then`, `ia.makeCognimaRequest('microsoft/phi-3-medium-4k-instruct', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch`, `ia.makeCognimaRequest('microsoft/phi-3-medium-4k-instruct', q, null).then`, `console.error`, `e.message.includes`


# C0169 — !qwen2

---
**Comando(s):** `!qwen2`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14431 — `reply`:

````javascript
reply(`🤔 Qual sua dúvida para o Qwen2? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`)
````

Envio em index.js:14432 — `reply`:

````javascript
reply(`⏳ Só um segundinho, estou consultando o Qwen2... ✨`)
````

Envio em index.js:14434 — `reply`:

````javascript
reply(formatAIResponse(response.data.choices[0].message.content))
````

Envio em index.js:14439 — `reply`:

````javascript
reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.')
````

Envio em index.js:14441 — `reply`:

````javascript
reply(`😓 Poxa, algo deu errado com o Qwen2! Tente novamente em alguns instantes, tá? 🌈`)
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

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14431: se (!q)
14437: se (e.message && e.message.includes('API key inválida'))
````

**Local:** [index.js:14430](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14430>) até linha 14445.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'qwen2':
        if (!q) return reply(`🤔 Qual sua dúvida para o Qwen2? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`);
        reply(`⏳ Só um segundinho, estou consultando o Qwen2... ✨`).then(() => {
          ia.makeCognimaRequest('qwen/qwen2-7b-instruct', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch((e) => {
            console.error('Erro na API Qwen2:', e);
            if (e.message && e.message.includes('API key inválida')) {
              
              reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.');
            } else {
              reply(`😓 Poxa, algo deu errado com o Qwen2! Tente novamente em alguns instantes, tá? 🌈`);
            }
          });
        });
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reply(`⏳ Só um segundinho, estou consultando o Qwen2... ✨`).then`, `ia.makeCognimaRequest('qwen/qwen2-7b-instruct', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch`, `ia.makeCognimaRequest('qwen/qwen2-7b-instruct', q, null).then`, `console.error`, `e.message.includes`


# C0170 — !qwen

---
**Comando(s):** `!qwen` / `!qwen3`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14448 — `reply`:

````javascript
reply(`🤔 Qual sua dúvida para o Qwen? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`)
````

Envio em index.js:14449 — `reply`:

````javascript
reply(`⏳ Só um segundinho, estou consultando o Qwen... ✨`)
````

Envio em index.js:14451 — `reply`:

````javascript
reply(formatAIResponse(response.data.choices[0].message.content))
````

Envio em index.js:14456 — `reply`:

````javascript
reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.')
````

Envio em index.js:14458 — `reply`:

````javascript
reply(`😓 Poxa, algo deu errado com o Qwen! Tente novamente em alguns instantes, tá? 🌈`)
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

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14448: se (!q)
14454: se (e.message && e.message.includes('API key inválida'))
````

**Local:** [index.js:14446](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14446>) até linha 14462.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'qwen':
      case 'qwen3':
        if (!q) return reply(`🤔 Qual sua dúvida para o Qwen? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`);
        reply(`⏳ Só um segundinho, estou consultando o Qwen... ✨`).then(() => {
          ia.makeCognimaRequest('qwen/qwen3-235b-a22b', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch((e) => {
            console.error('Erro na API Qwen:', e);
            if (e.message && e.message.includes('API key inválida')) {
              
              reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.');
            } else {
              reply(`😓 Poxa, algo deu errado com o Qwen! Tente novamente em alguns instantes, tá? 🌈`);
            }
          });
        });
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reply(`⏳ Só um segundinho, estou consultando o Qwen... ✨`).then`, `ia.makeCognimaRequest('qwen/qwen3-235b-a22b', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch`, `ia.makeCognimaRequest('qwen/qwen3-235b-a22b', q, null).then`, `console.error`, `e.message.includes`


# C0171 — !llama

---
**Comando(s):** `!llama` / `!llama3`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14465 — `reply`:

````javascript
reply(`🤔 Qual sua dúvida para o Llama? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`)
````

Envio em index.js:14466 — `reply`:

````javascript
reply(`⏳ Só um segundinho, estou consultando o Llama... ✨`)
````

Envio em index.js:14468 — `reply`:

````javascript
reply(formatAIResponse(response.data.choices[0].message.content))
````

Envio em index.js:14472 — `reply`:

````javascript
reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.')
````

Envio em index.js:14474 — `reply`:

````javascript
reply(`😓 Poxa, algo deu errado com o Llama! Tente novamente em alguns instantes, tá? 🌈`)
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

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14465: se (!q)
14471: se (e.message && e.message.includes('API key inválida'))
````

**Local:** [index.js:14463](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14463>) até linha 14478.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'llama':
      case 'llama3':
        if (!q) return reply(`🤔 Qual sua dúvida para o Llama? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`);
        reply(`⏳ Só um segundinho, estou consultando o Llama... ✨`).then(() => {
          ia.makeCognimaRequest('abacusai/dracarys-llama-3.1-70b-instruct', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch((e) => {
            console.error('Erro na API Llama:', e);
            if (e.message && e.message.includes('API key inválida')) {
              reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.');
            } else {
              reply(`😓 Poxa, algo deu errado com o Llama! Tente novamente em alguns instantes, tá? 🌈`);
            }
          });
        });
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reply(`⏳ Só um segundinho, estou consultando o Llama... ✨`).then`, `ia.makeCognimaRequest('abacusai/dracarys-llama-3.1-70b-instruct', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch`, `ia.makeCognimaRequest('abacusai/dracarys-llama-3.1-70b-instruct', q, null).then`, `console.error`, `e.message.includes`


# C0172 — !baichuan

---
**Comando(s):** `!baichuan` / `!baichuan2`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14481 — `reply`:

````javascript
reply(`🤔 Qual sua dúvida para o Baichuan? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`)
````

Envio em index.js:14482 — `reply`:

````javascript
reply(`⏳ Só um segundinho, estou consultando o Baichuan... ✨`)
````

Envio em index.js:14484 — `reply`:

````javascript
reply(formatAIResponse(response.data.choices[0].message.content))
````

Envio em index.js:14488 — `reply`:

````javascript
reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.')
````

Envio em index.js:14490 — `reply`:

````javascript
reply(`😓 Poxa, algo deu errado com o Baichuan! Tente novamente em alguns instantes, tá? 🌈`)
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

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14481: se (!q)
14487: se (e.message && e.message.includes('API key inválida'))
````

**Local:** [index.js:14479](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14479>) até linha 14494.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'baichuan':
      case 'baichuan2':
        if (!q) return reply(`🤔 Qual sua dúvida para o Baichuan? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`);
        reply(`⏳ Só um segundinho, estou consultando o Baichuan... ✨`).then(() => {
          ia.makeCognimaRequest('baichuan-inc/baichuan2-13b-chat', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch((e) => {
            console.error('Erro na API Baichuan:', e);
            if (e.message && e.message.includes('API key inválida')) {
              reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.');
            } else {
              reply(`😓 Poxa, algo deu errado com o Baichuan! Tente novamente em alguns instantes, tá? 🌈`);
            }
          });
        });
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reply(`⏳ Só um segundinho, estou consultando o Baichuan... ✨`).then`, `ia.makeCognimaRequest('baichuan-inc/baichuan2-13b-chat', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch`, `ia.makeCognimaRequest('baichuan-inc/baichuan2-13b-chat', q, null).then`, `console.error`, `e.message.includes`


# C0173 — !marin

---
**Comando(s):** `!marin`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14496 — `reply`:

````javascript
reply(`🤔 Qual sua dúvida para o Marin? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`)
````

Envio em index.js:14498 — `reply`:

````javascript
reply(`⏳ Só um segundinho, estou consultando o Marin... ✨`)
````

Envio em index.js:14500 — `reply`:

````javascript
reply(formatAIResponse(response.data.choices[0].message.content))
````

Envio em index.js:14504 — `reply`:

````javascript
reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.')
````

Envio em index.js:14506 — `reply`:

````javascript
reply(`😓 Poxa, algo deu errado com o Marin! Tente novamente em alguns instantes, tá? 🌈`)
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

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14496: se (!q)
14503: se (e.message && e.message.includes('API key inválida'))
````

**Local:** [index.js:14495](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14495>) até linha 14510.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'marin':
        if (!q) return reply(`🤔 Qual sua dúvida para o Marin? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`);
        
        reply(`⏳ Só um segundinho, estou consultando o Marin... ✨`).then(() => {
          ia.makeCognimaRequest('marin/marin-8b-instruct', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch((e) => {
            console.error('Erro na API Marin:', e);
            if (e.message && e.message.includes('API key inválida')) {
              reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.');
            } else {
              reply(`😓 Poxa, algo deu errado com o Marin! Tente novamente em alguns instantes, tá? 🌈`);
            }
          });
        });
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reply(`⏳ Só um segundinho, estou consultando o Marin... ✨`).then`, `ia.makeCognimaRequest('marin/marin-8b-instruct', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch`, `ia.makeCognimaRequest('marin/marin-8b-instruct', q, null).then`, `console.error`, `e.message.includes`


# C0174 — !kimi

---
**Comando(s):** `!kimi` / `!kimik2`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14513 — `reply`:

````javascript
reply(`🤔 Qual sua dúvida para o Kimi? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`)
````

Envio em index.js:14515 — `reply`:

````javascript
reply(`⏳ Só um segundinho, estou consultando o Kimi... ✨`)
````

Envio em index.js:14517 — `reply`:

````javascript
reply(formatAIResponse(response.data.choices[0].message.content))
````

Envio em index.js:14522 — `reply`:

````javascript
reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.')
````

Envio em index.js:14524 — `reply`:

````javascript
reply(`😓 Poxa, algo deu errado com o Kimi! Tente novamente em alguns instantes, tá? 🌈`)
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

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14513: se (!q)
14520: se (e.message && e.message.includes('API key inválida'))
````

**Local:** [index.js:14511](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14511>) até linha 14528.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'kimi':
      case 'kimik2':
        if (!q) return reply(`🤔 Qual sua dúvida para o Kimi? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`);
        
        reply(`⏳ Só um segundinho, estou consultando o Kimi... ✨`).then(() => {
          ia.makeCognimaRequest('moonshotai/kimi-k2-instruct', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch((e) => {
            console.error('Erro na API Kimi:', e);
            if (e.message && e.message.includes('API key inválida')) {
              
              reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.');
            } else {
              reply(`😓 Poxa, algo deu errado com o Kimi! Tente novamente em alguns instantes, tá? 🌈`);
            }
          });
        });
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reply(`⏳ Só um segundinho, estou consultando o Kimi... ✨`).then`, `ia.makeCognimaRequest('moonshotai/kimi-k2-instruct', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch`, `ia.makeCognimaRequest('moonshotai/kimi-k2-instruct', q, null).then`, `console.error`, `e.message.includes`


# C0175 — !mistral

---
**Comando(s):** `!mistral`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14530 — `reply`:

````javascript
reply(`🤔 Qual sua dúvida para o Mistral? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`)
````

Envio em index.js:14532 — `reply`:

````javascript
reply(`⏳ Só um segundinho, estou consultando o Mistral... ✨`)
````

Envio em index.js:14534 — `reply`:

````javascript
reply(formatAIResponse(response.data.choices[0].message.content))
````

Envio em index.js:14539 — `reply`:

````javascript
reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.')
````

Envio em index.js:14541 — `reply`:

````javascript
reply(`😓 Poxa, algo deu errado com o Mistral! Tente novamente em alguns instantes, tá? 🌈`)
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

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14530: se (!q)
14537: se (e.message && e.message.includes('API key inválida'))
````

**Local:** [index.js:14529](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14529>) até linha 14545.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mistral':
        if (!q) return reply(`🤔 Qual sua dúvida para o Mistral? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`);
        
        reply(`⏳ Só um segundinho, estou consultando o Mistral... ✨`).then(() => {
          ia.makeCognimaRequest('mistralai/mistral-small-24b-instruct', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch((e) => {
            console.error('Erro na API Mistral:', e);
            if (e.message && e.message.includes('API key inválida')) {
              
              reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.');
            } else {
              reply(`😓 Poxa, algo deu errado com o Mistral! Tente novamente em alguns instantes, tá? 🌈`);
            }
          });
        });
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reply(`⏳ Só um segundinho, estou consultando o Mistral... ✨`).then`, `ia.makeCognimaRequest('mistralai/mistral-small-24b-instruct', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch`, `ia.makeCognimaRequest('mistralai/mistral-small-24b-instruct', q, null).then`, `console.error`, `e.message.includes`


# C0176 — !magistral

---
**Comando(s):** `!magistral`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14547 — `reply`:

````javascript
reply(`🤔 Qual sua dúvida para o Magistral? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`)
````

Envio em index.js:14549 — `reply`:

````javascript
reply(`⏳ Só um segundinho, estou consultando o Magistral... ✨`)
````

Envio em index.js:14551 — `reply`:

````javascript
reply(formatAIResponse(response.data.choices[0].message.content))
````

Envio em index.js:14556 — `reply`:

````javascript
reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.')
````

Envio em index.js:14558 — `reply`:

````javascript
reply(`😓 Poxa, algo deu errado com o Magistral! Tente novamente em alguns instantes, tá? 🌈`)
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

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14547: se (!q)
14554: se (e.message && e.message.includes('API key inválida'))
````

**Local:** [index.js:14546](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14546>) até linha 14562.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'magistral':
        if (!q) return reply(`🤔 Qual sua dúvida para o Magistral? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`);
        
        reply(`⏳ Só um segundinho, estou consultando o Magistral... ✨`).then(() => {
          ia.makeCognimaRequest('mistralai/magistral-small-2506', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch((e) => {
            console.error('Erro na API Magistral:', e);
            if (e.message && e.message.includes('API key inválida')) {
              
              reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.');
            } else {
              reply(`😓 Poxa, algo deu errado com o Magistral! Tente novamente em alguns instantes, tá? 🌈`);
            }
          });
        });
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reply(`⏳ Só um segundinho, estou consultando o Magistral... ✨`).then`, `ia.makeCognimaRequest('mistralai/magistral-small-2506', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch`, `ia.makeCognimaRequest('mistralai/magistral-small-2506', q, null).then`, `console.error`, `e.message.includes`


# C0177 — !rakutenai

---
**Comando(s):** `!rakutenai` / `!rocket`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14565 — `reply`:

````javascript
reply(`🤔 Qual sua dúvida para o RakutenAI? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`)
````

Envio em index.js:14567 — `reply`:

````javascript
reply(`⏳ Só um segundinho, estou consultando o RakutenAI... ✨`)
````

Envio em index.js:14569 — `reply`:

````javascript
reply(formatAIResponse(response.data.choices[0].message.content))
````

Envio em index.js:14574 — `reply`:

````javascript
reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.')
````

Envio em index.js:14576 — `reply`:

````javascript
reply(`😓 Poxa, algo deu errado com o RakutenAI! Tente novamente em alguns instantes, tá? 🌈`)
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

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14565: se (!q)
14572: se (e.message && e.message.includes('API key inválida'))
````

**Local:** [index.js:14563](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14563>) até linha 14580.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'rakutenai':
      case 'rocket':
        if (!q) return reply(`🤔 Qual sua dúvida para o RakutenAI? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`);
        
        reply(`⏳ Só um segundinho, estou consultando o RakutenAI... ✨`).then(() => {
          ia.makeCognimaRequest('rakuten/rakutenai-7b-instruct', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch((e) => {
            console.error('Erro na API RakutenAI:', e);
            if (e.message && e.message.includes('API key inválida')) {
              
              reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.');
            } else {
              reply(`😓 Poxa, algo deu errado com o RakutenAI! Tente novamente em alguns instantes, tá? 🌈`);
            }
          });
        });
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reply(`⏳ Só um segundinho, estou consultando o RakutenAI... ✨`).then`, `ia.makeCognimaRequest('rakuten/rakutenai-7b-instruct', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch`, `ia.makeCognimaRequest('rakuten/rakutenai-7b-instruct', q, null).then`, `console.error`, `e.message.includes`


# C0178 — !yi

---
**Comando(s):** `!yi`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14582 — `reply`:

````javascript
reply(`🤔 Qual sua dúvida para o Yi? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`)
````

Envio em index.js:14584 — `reply`:

````javascript
reply(`⏳ Só um segundinho, estou consultando o Yi... ✨`)
````

Envio em index.js:14586 — `reply`:

````javascript
reply(formatAIResponse(response.data.choices[0].message.content))
````

Envio em index.js:14591 — `reply`:

````javascript
reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.')
````

Envio em index.js:14593 — `reply`:

````javascript
reply(`😓 Poxa, algo deu errado com o Yi! Tente novamente em alguns instantes, tá? 🌈`)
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

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14582: se (!q)
14589: se (e.message && e.message.includes('API key inválida'))
````

**Local:** [index.js:14581](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14581>) até linha 14597.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'yi':
        if (!q) return reply(`🤔 Qual sua dúvida para o Yi? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`);
        
        reply(`⏳ Só um segundinho, estou consultando o Yi... ✨`).then(() => {
          ia.makeCognimaRequest('01-ai/yi-large', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch((e) => {
            console.error('Erro na API Yi:', e);
            if (e.message && e.message.includes('API key inválida')) {
              
              reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.');
            } else {
              reply(`😓 Poxa, algo deu errado com o Yi! Tente novamente em alguns instantes, tá? 🌈`);
            }
          });
        });
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reply(`⏳ Só um segundinho, estou consultando o Yi... ✨`).then`, `ia.makeCognimaRequest('01-ai/yi-large', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch`, `ia.makeCognimaRequest('01-ai/yi-large', q, null).then`, `console.error`, `e.message.includes`


# C0179 — !gemma2

---
**Comando(s):** `!gemma2`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14599 — `reply`:

````javascript
reply(`🤔 Qual sua dúvida para o Gemma2? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`)
````

Envio em index.js:14601 — `reply`:

````javascript
reply(`⏳ Só um segundinho, estou consultando o Gemma2... ✨`)
````

Envio em index.js:14603 — `reply`:

````javascript
reply(formatAIResponse(response.data.choices[0].message.content))
````

Envio em index.js:14608 — `reply`:

````javascript
reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.')
````

Envio em index.js:14610 — `reply`:

````javascript
reply(`😓 Poxa, algo deu errado com o Gemma2! Tente novamente em alguns instantes, tá? 🌈`)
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

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14599: se (!q)
14606: se (e.message && e.message.includes('API key inválida'))
````

**Local:** [index.js:14598](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14598>) até linha 14614.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'gemma2':
        if (!q) return reply(`🤔 Qual sua dúvida para o Gemma2? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`);
        
        reply(`⏳ Só um segundinho, estou consultando o Gemma2... ✨`).then(() => {
          ia.makeCognimaRequest('google/gemma-2-27b-it', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch((e) => {
            console.error('Erro na API Gemma2:', e);
            if (e.message && e.message.includes('API key inválida')) {
              
              reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.');
            } else {
              reply(`😓 Poxa, algo deu errado com o Gemma2! Tente novamente em alguns instantes, tá? 🌈`);
            }
          });
        });
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reply(`⏳ Só um segundinho, estou consultando o Gemma2... ✨`).then`, `ia.makeCognimaRequest('google/gemma-2-27b-it', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch`, `ia.makeCognimaRequest('google/gemma-2-27b-it', q, null).then`, `console.error`, `e.message.includes`


# C0180 — !swallow

---
**Comando(s):** `!swallow`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14616 — `reply`:

````javascript
reply(`🤔 Qual sua dúvida para o Swallow? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`)
````

Envio em index.js:14618 — `reply`:

````javascript
reply(`⏳ Só um segundinho, estou consultando o Swallow... ✨`)
````

Envio em index.js:14620 — `reply`:

````javascript
reply(formatAIResponse(response.data.choices[0].message.content))
````

Envio em index.js:14625 — `reply`:

````javascript
reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.')
````

Envio em index.js:14627 — `reply`:

````javascript
reply(`😓 Poxa, algo deu errado com o Swallow! Tente novamente em alguns instantes, tá? 🌈`)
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

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14616: se (!q)
14623: se (e.message && e.message.includes('API key inválida'))
````

**Local:** [index.js:14615](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14615>) até linha 14631.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'swallow':
        if (!q) return reply(`🤔 Qual sua dúvida para o Swallow? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`);
        
        reply(`⏳ Só um segundinho, estou consultando o Swallow... ✨`).then(() => {
          ia.makeCognimaRequest('qwen/qwen3-235b-a22b', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch((e) => {
            console.error('Erro na API Swallow:', e);
            if (e.message && e.message.includes('API key inválida')) {
              
              reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.');
            } else {
              reply(`😓 Poxa, algo deu errado com o Swallow! Tente novamente em alguns instantes, tá? 🌈`);
            }
          });
        });
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reply(`⏳ Só um segundinho, estou consultando o Swallow... ✨`).then`, `ia.makeCognimaRequest('qwen/qwen3-235b-a22b', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch`, `ia.makeCognimaRequest('qwen/qwen3-235b-a22b', q, null).then`, `console.error`, `e.message.includes`


# C0181 — !falcon

---
**Comando(s):** `!falcon`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14633 — `reply`:

````javascript
reply(`🤔 Qual sua dúvida para o Falcon? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`)
````

Envio em index.js:14635 — `reply`:

````javascript
reply(`⏳ Só um segundinho, estou consultando o Falcon... ✨`)
````

Envio em index.js:14637 — `reply`:

````javascript
reply(formatAIResponse(response.data.choices[0].message.content))
````

Envio em index.js:14642 — `reply`:

````javascript
reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.')
````

Envio em index.js:14644 — `reply`:

````javascript
reply(`😓 Poxa, algo deu errado com o Falcon! Tente novamente em alguns instantes, tá? 🌈`)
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

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14633: se (!q)
14640: se (e.message && e.message.includes('API key inválida'))
````

**Local:** [index.js:14632](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14632>) até linha 14648.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'falcon':
        if (!q) return reply(`🤔 Qual sua dúvida para o Falcon? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`);
        
        reply(`⏳ Só um segundinho, estou consultando o Falcon... ✨`).then(() => {
          ia.makeCognimaRequest('tiiuae/falcon3-7b-instruct', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch((e) => {
            console.error('Erro na API Falcon:', e);
            if (e.message && e.message.includes('API key inválida')) {
              
              reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.');
            } else {
              reply(`😓 Poxa, algo deu errado com o Falcon! Tente novamente em alguns instantes, tá? 🌈`);
            }
          });
        });
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reply(`⏳ Só um segundinho, estou consultando o Falcon... ✨`).then`, `ia.makeCognimaRequest('tiiuae/falcon3-7b-instruct', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch`, `ia.makeCognimaRequest('tiiuae/falcon3-7b-instruct', q, null).then`, `console.error`, `e.message.includes`


# C0182 — !qwencoder

---
**Comando(s):** `!qwencoder`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14650 — `reply`:

````javascript
reply(`🤔 Qual sua dúvida para o Qwencoder? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`)
````

Envio em index.js:14652 — `reply`:

````javascript
reply(`⏳ Só um segundinho, estou consultando o Qwencoder... ✨`)
````

Envio em index.js:14654 — `reply`:

````javascript
reply(formatAIResponse(response.data.choices[0].message.content))
````

Envio em index.js:14659 — `reply`:

````javascript
reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.')
````

Envio em index.js:14661 — `reply`:

````javascript
reply(`😓 Poxa, algo deu errado com o Qwencoder! Tente novamente em alguns instantes, tá? 🌈`)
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

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14650: se (!q)
14657: se (e.message && e.message.includes('API key inválida'))
````

**Local:** [index.js:14649](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14649>) até linha 14665.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'qwencoder':
        if (!q) return reply(`🤔 Qual sua dúvida para o Qwencoder? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`);
        
        reply(`⏳ Só um segundinho, estou consultando o Qwencoder... ✨`).then(() => {
          ia.makeCognimaRequest('qwen/qwen2.5-coder-32b-instruct', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch((e) => {
            console.error('Erro na API Qwencoder:', e);
            if (e.message && e.message.includes('API key inválida')) {
              
              reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.');
            } else {
              reply(`😓 Poxa, algo deu errado com o Qwencoder! Tente novamente em alguns instantes, tá? 🌈`);
            }
          });
        });
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reply(`⏳ Só um segundinho, estou consultando o Qwencoder... ✨`).then`, `ia.makeCognimaRequest('qwen/qwen2.5-coder-32b-instruct', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch`, `ia.makeCognimaRequest('qwen/qwen2.5-coder-32b-instruct', q, null).then`, `console.error`, `e.message.includes`


# C0183 — !codegemma

---
**Comando(s):** `!codegemma`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14667 — `reply`:

````javascript
reply(`🤔 Qual sua dúvida para o CodeGemma? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`)
````

Envio em index.js:14669 — `reply`:

````javascript
reply(`⏳ Só um segundinho, estou consultando o CodeGemma... ✨`)
````

Envio em index.js:14671 — `reply`:

````javascript
reply(formatAIResponse(response.data.choices[0].message.content))
````

Envio em index.js:14676 — `reply`:

````javascript
reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.')
````

Envio em index.js:14678 — `reply`:

````javascript
reply(`😓 Poxa, algo deu errado com o CodeGemma! Tente novamente em alguns instantes, tá? 🌈`)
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

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14667: se (!q)
14674: se (e.message && e.message.includes('API key inválida'))
````

**Local:** [index.js:14666](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14666>) até linha 14682.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'codegemma':
        if (!q) return reply(`🤔 Qual sua dúvida para o CodeGemma? Informe a pergunta após o comando! Exemplo: ${prefix}${command} quem descobriu o Brasil? 🌍`);
        
        reply(`⏳ Só um segundinho, estou consultando o CodeGemma... ✨`).then(() => {
          ia.makeCognimaRequest('google/codegemma-7b', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch((e) => {
            console.error('Erro na API CodeGemma:', e);
            if (e.message && e.message.includes('API key inválida')) {
              
              reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.');
            } else {
              reply(`😓 Poxa, algo deu errado com o CodeGemma! Tente novamente em alguns instantes, tá? 🌈`);
            }
          });
        });
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reply(`⏳ Só um segundinho, estou consultando o CodeGemma... ✨`).then`, `ia.makeCognimaRequest('google/codegemma-7b', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch`, `ia.makeCognimaRequest('google/codegemma-7b', q, null).then`, `console.error`, `e.message.includes`


# C0184 — !resumir

---
**Comando(s):** `!resumir`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14684 — `reply`:

````javascript
reply(`📝 *Resumidor de Texto*\n\n💡 *Como usar:*\n• Envie o texto que deseja resumir após o comando\n• Ex: ${prefix}resumir [seu texto aqui]\n\n✨ O texto será resumido de forma clara e objetiva!`)
````

Envio em index.js:14686 — `reply`:

````javascript
reply('⏳ Aguarde enquanto preparo um resumo bem caprichado... ✨')
````

Envio em index.js:14689 — `reply`:

````javascript
reply(formatAIResponse(response.data.choices[0].message.content))
````

Envio em index.js:14694 — `reply`:

````javascript
reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.')
````

Envio em index.js:14696 — `reply`:

````javascript
reply('😓 Ops, não consegui resumir agora! Que tal tentar de novo? 🌟')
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

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14684: se (!q)
14692: se (e.message && e.message.includes('API key inválida'))
````

**Local:** [index.js:14683](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14683>) até linha 14700.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'resumir':
        if (!q) return reply(`📝 *Resumidor de Texto*\n\n💡 *Como usar:*\n• Envie o texto que deseja resumir após o comando\n• Ex: ${prefix}resumir [seu texto aqui]\n\n✨ O texto será resumido de forma clara e objetiva!`);
        
        reply('⏳ Aguarde enquanto preparo um resumo bem caprichado... ✨').then(() => {
          const prompt = `Resuma o seguinte texto em poucos parágrafos, de forma clara e objetiva, destacando as informações mais importantes:\n\n${q}`;
          ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch((e) => {
            console.error('Erro ao resumir texto:', e);
            if (e.message && e.message.includes('API key inválida')) {
              
              reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.');
            } else {
              reply('😓 Ops, não consegui resumir agora! Que tal tentar de novo? 🌟');
            }
          });
        });
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reply('⏳ Aguarde enquanto preparo um resumo bem caprichado... ✨').then`, `ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch`, `ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null).then`, `console.error`, `e.message.includes`


# C0185 — !resumirurl

---
**Comando(s):** `!resumirurl`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14702 — `reply`:

````javascript
reply(`🌐 Quer resumir uma página? Envie a URL após o comando ${prefix}resumirurl! Exemplo: ${prefix}resumirurl https://exemplo.com/artigo 😊`)
````

Envio em index.js:14705 — `reply`:

````javascript
reply(`🚫 Ops, parece que a URL é inválida! Certifique-se de incluir http:// ou https://. Exemplo: ${prefix}resumirurl https://exemplo.com/artigo 😊`)
````

Envio em index.js:14707 — `reply`:

````javascript
reply('⏳ Aguarde enquanto busco e resumo a página para você... ✨')
````

Envio em index.js:14718 — `reply`:

````javascript
reply(`😓 Ops, não encontrei conteúdo suficiente para resumir nessa página! Tente outra URL, tá? 🌐`)
````

Envio em index.js:14723 — `reply`:

````javascript
reply(formatAIResponse(iaResponse.data.choices[0].message.content))
````

Envio em index.js:14728 — `reply`:

````javascript
reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.')
````

Envio em index.js:14730 — `reply`:

````javascript
reply('😓 Vixe, algo deu errado ao resumir a página! Tente novamente em breve, combinado? 🌈')
````

Envio em index.js:14736 — `reply`:

````javascript
reply('😓 Ops, a página demorou muito para responder! Tente outra URL. 🌐')
````

Envio em index.js:14738 — `reply`:

````javascript
reply(`😓 Não consegui acessar a página (código ${e.response.status}). Verifique a URL e tente novamente, tá? 🌟`)
````

Envio em index.js:14740 — `reply`:

````javascript
reply('😓 Vixe, algo deu errado ao resumir a página! Tente novamente em breve, combinado? 🌈')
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

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
document: document (linha 14714)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14702: se (!q)
14704: se (!q.startsWith('http://') && !q.startsWith('https://'))
14717: se (!cleanText || cleanText.length < 50)
14726: se (e.message && e.message.includes('API key inválida'))
14735: se (e.code === 'ECONNABORTED')
14737: se (e.response)
````

**Local:** [index.js:14701](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14701>) até linha 14744.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'resumirurl':
        if (!q) return reply(`🌐 Quer resumir uma página? Envie a URL após o comando ${prefix}resumirurl! Exemplo: ${prefix}resumirurl https://exemplo.com/artigo 😊`);
        
        if (!q.startsWith('http://') && !q.startsWith('https://')) {
          return reply(`🚫 Ops, parece que a URL é inválida! Certifique-se de incluir http:// ou https://. Exemplo: ${prefix}resumirurl https://exemplo.com/artigo 😊`);
        }
        reply('⏳ Aguarde enquanto busco e resumo a página para você... ✨').then(() => {
          axios.get(q, {
            timeout: 120000,
            headers: {
              'User-Agent': 'Mozilla/5.0 (compatible; Bot/1.0)'
            }
          }).then((response) => {
            const { document } = parseHTML(response.data);
            document.querySelectorAll('script, style, noscript, iframe').forEach(el => el.remove());
            const cleanText = document.body.textContent.replace(/\s+/g, ' ').trim();
            if (!cleanText || cleanText.length < 50) {
              reply(`😓 Ops, não encontrei conteúdo suficiente para resumir nessa página! Tente outra URL, tá? 🌐`);
              return;
            }
            const prompt = `Resuma o seguinte conteúdo extraído de uma página web em poucos parágrafos, de forma clara e objetiva, destacando os pontos principais:\n\n${cleanText.substring(0, 5000)}`;
            ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null).then((iaResponse) => {
              reply(formatAIResponse(iaResponse.data.choices[0].message.content));
            }).catch((e) => {
              console.error('Erro ao resumir URL (IA):', e.message);
              if (e.message && e.message.includes('API key inválida')) {
                
                reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.');
              } else {
                reply('😓 Vixe, algo deu errado ao resumir a página! Tente novamente em breve, combinado? 🌈');
              }
            });
          }).catch((e) => {
            console.error('Erro ao resumir URL:', e.message);
            if (e.code === 'ECONNABORTED') {
              reply('😓 Ops, a página demorou muito para responder! Tente outra URL. 🌐');
            } else if (e.response) {
              reply(`😓 Não consegui acessar a página (código ${e.response.status}). Verifique a URL e tente novamente, tá? 🌟`);
            } else {
              reply('😓 Vixe, algo deu errado ao resumir a página! Tente novamente em breve, combinado? 🌈');
            }
          });
        });
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.startsWith`, `reply('⏳ Aguarde enquanto busco e resumo a página para você... ✨').then`, `axios.get(q, {
            timeout: 120000,
            headers: {
              'User-Agent': 'Mozilla/5.0 (compatible; Bot/1.0)'
            }
          }).then((response) => {
            const { document } = parseHTML(response.data);
            document.querySelectorAll('script, style, noscript, iframe').forEach(el => el.remove());
            const cleanText = document.body.textContent.replace(/\s+/g, ' ').trim();
            if (!cleanText || cleanText.length < 50) {
              reply(`😓 Ops, não encontrei conteúdo suficiente para resumir nessa página! Tente outra URL, tá? 🌐`);
              return;
            }
            const prompt = `Resuma o seguinte conteúdo extraído de uma página web em poucos parágrafos, de forma clara e objetiva, destacando os pontos principais:\n\n${cleanText.substring(0, 5000)}`;
            ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null).then((iaResponse) => {
              reply(formatAIResponse(iaResponse.data.choices[0].message.content));
            }).catch((e) => {
              console.error('Erro ao resumir URL (IA):', e.message);
              if (e.message && e.message.includes('API key inválida')) {
                
                reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.');
              } else {
                reply('😓 Vixe, algo deu errado ao resumir a página! Tente novamente em breve, combinado? 🌈');
              }
            });
          }).catch`, `axios.get(q, {
            timeout: 120000,
            headers: {
              'User-Agent': 'Mozilla/5.0 (compatible; Bot/1.0)'
            }
          }).then`, `axios.get`, `parseHTML`, `document.querySelectorAll('script, style, noscript, iframe').forEach`, `document.querySelectorAll`, `el.remove`, `document.body.textContent.replace(/\s+/g, ' ').trim`, `document.body.textContent.replace`, `cleanText.substring`, `ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null).then((iaResponse) => {
              reply(formatAIResponse(iaResponse.data.choices[0].message.content));
            }).catch`, `ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null).then`, `console.error`, `e.message.includes`


# C0186 — !ideias

---
**Comando(s):** `!ideias` / `!ideia`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14747 — `reply`:

````javascript
reply(`💡 Quer ideias criativas? Diga o tema após o comando ${prefix}ideias! Exemplo: ${prefix}ideias nomes para um aplicativo de receitas 😊`)
````

Envio em index.js:14749 — `reply`:

````javascript
reply('⏳ Um segundinho, estou pensando em ideias incríveis... ✨')
````

Envio em index.js:14752 — `reply`:

````javascript
reply(formatAIResponse(response.data.choices[0].message.content))
````

Envio em index.js:14757 — `reply`:

````javascript
reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.')
````

Envio em index.js:14759 — `reply`:

````javascript
reply('😓 Poxa, não consegui gerar ideias agora! Tente de novo em breve, tá? 🌈')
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

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14747: se (!q)
14755: se (e.message && e.message.includes('API key inválida'))
````

**Local:** [index.js:14745](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14745>) até linha 14763.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ideias':
      case 'ideia':
        if (!q) return reply(`💡 Quer ideias criativas? Diga o tema após o comando ${prefix}ideias! Exemplo: ${prefix}ideias nomes para um aplicativo de receitas 😊`);
        
        reply('⏳ Um segundinho, estou pensando em ideias incríveis... ✨').then(() => {
          const prompt = `Gere 15 ideias criativas e detalhadas para o seguinte tema: ${q}`;
          ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch((e) => {
            console.error('Erro ao gerar ideias:', e);
            if (e.message && e.message.includes('API key inválida')) {
              
              reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.');
            } else {
              reply('😓 Poxa, não consegui gerar ideias agora! Tente de novo em breve, tá? 🌈');
            }
          });
        });
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reply('⏳ Um segundinho, estou pensando em ideias incríveis... ✨').then`, `ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch`, `ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null).then`, `console.error`, `e.message.includes`


# C0187 — !explicar

---
**Comando(s):** `!explicar` / `!explique`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14766 — `reply`:

````javascript
reply(`🤓 Quer entender algo? Diga o que deseja explicar após o comando ${prefix}explicar! Exemplo: ${prefix}explicar o que é inteligência artificial 😊`)
````

Envio em index.js:14768 — `reply`:

````javascript
reply('⏳ Um momentinho, estou preparando uma explicação bem clara... ✨')
````

Envio em index.js:14771 — `reply`:

````javascript
reply(formatAIResponse(response.data.choices[0].message.content))
````

Envio em index.js:14776 — `reply`:

````javascript
reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.')
````

Envio em index.js:14778 — `reply`:

````javascript
reply('😓 Vixe, não consegui explicar agora! Tente de novo em alguns instantes, tá? 🌈')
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

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14766: se (!q)
14774: se (e.message && e.message.includes('API key inválida'))
````

**Local:** [index.js:14764](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14764>) até linha 14782.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'explicar':
      case 'explique':
        if (!q) return reply(`🤓 Quer entender algo? Diga o que deseja explicar após o comando ${prefix}explicar! Exemplo: ${prefix}explicar o que é inteligência artificial 😊`);
        
        reply('⏳ Um momentinho, estou preparando uma explicação bem clara... ✨').then(() => {
          const prompt = `Explique o seguinte conceito de forma simples e clara, como se fosse para alguém sem conhecimento prévio: ${q}`;
          ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch((e) => {
            console.error('Erro ao explicar conceito:', e);
            if (e.message && e.message.includes('API key inválida')) {
              
              reply('🤖 *Sistema de IA temporariamente indisponível*\n\n😅 Estou com problemas técnicos no momento. O administrador já foi notificado!\n\n⏰ Tente novamente em alguns minutos.');
            } else {
              reply('😓 Vixe, não consegui explicar agora! Tente de novo em alguns instantes, tá? 🌈');
            }
          });
        });
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reply('⏳ Um momentinho, estou preparando uma explicação bem clara... ✨').then`, `ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch`, `ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null).then`, `console.error`, `e.message.includes`


# C0188 — !corrigir

---
**Comando(s):** `!corrigir` / `!correcao`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14785 — `reply`:

````javascript
reply(`✍️ Quer corrigir um texto? Envie o texto após o comando ${prefix}corrigir! Exemplo: ${prefix}corrigir Eu foi no mercado e comprei frutas. 😊`)
````

Envio em index.js:14787 — `reply`:

````javascript
reply('⏳ Aguarde enquanto dou um polimento no seu texto... ✨')
````

Envio em index.js:14790 — `reply`:

````javascript
reply(formatAIResponse(response.data.choices[0].message.content))
````

Envio em index.js:14793 — `reply`:

````javascript
reply('😓 Ops, não consegui corrigir o texto agora! Tente novamente, tá? 🌟')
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

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14785: se (!q)
````

**Local:** [index.js:14783](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14783>) até linha 14796.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'corrigir':
      case 'correcao':
        if (!q) return reply(`✍️ Quer corrigir um texto? Envie o texto após o comando ${prefix}corrigir! Exemplo: ${prefix}corrigir Eu foi no mercado e comprei frutas. 😊`);
        
        reply('⏳ Aguarde enquanto dou um polimento no seu texto... ✨').then(() => {
          const prompt = `Corrija os erros gramaticais, ortográficos e de estilo no seguinte texto, mantendo o significado original: ${q}`;
          ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch((e) => {
            console.error('Erro ao corrigir texto:', e);
            reply('😓 Ops, não consegui corrigir o texto agora! Tente novamente, tá? 🌟');
          });
        });
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reply('⏳ Aguarde enquanto dou um polimento no seu texto... ✨').then`, `ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch`, `ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null).then`, `console.error`


# C0189 — !resumirchat

---
**Comando(s):** `!resumirchat` / `!resumirgrupo` / `!resumirconversa`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14805 — `reply`:

````javascript
reply('⚠️ Este comando só pode ser usado em grupos!')
````

Envio em index.js:14813 — `reply`:

````javascript
reply(`💬 Coletando as últimas ${limite} mensagens para resumir... ⏳`)
````

Envio em index.js:14861 — `reply`:

````javascript
reply('😅 Não encontrei mensagens suficientes para resumir. O grupo precisa ter mais atividade recente!')
````

Envio em index.js:14881 — `reply`:

````javascript
reply(`💬 *Resumo da Conversa* (últimas mensagens)\n\n${formatAIResponse(response.data.choices[0].message.content)}`)
````

Envio em index.js:14886 — `reply`:

````javascript
reply('🤖 *Sistema de IA temporariamente indisponível*\n\nO administrador já foi notificado!')
````

Envio em index.js:14888 — `reply`:

````javascript
reply('😓 Não consegui resumir a conversa agora! Tente novamente em breve. 🌈')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 14810:
````javascript
quantidade = parseInt(args[0]) || 50
````

Linha 14811:
````javascript
limite = Math.min(Math.max(quantidade, 10), 200)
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

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14804: se (!isGroup)
14817: se (messagesCache && typeof messagesCache.keys === 'function')
14827: se (cachedInfo?.message)
14832: se (texto && texto.length > 0)
14841: se (mensagensGrupo.length < 10 && store?.messages)
14843: se (storeMessages?.array)
14850: se (texto && texto.length > 0)
14852: se (!mensagensGrupo.includes(`${pushName}: ${texto}`))
14860: se (mensagensGrupo.length < 5)
14884: se (e.message?.includes('API key inválida'))
````
Valores/expressões de tempo, custo e recompensa:

````javascript
14811: limite = Math.min(Math.max(quantidade, 10), 200)
````
Barreiras locais de papel/contexto:

index.js:14804
````javascript
if (!isGroup) {
          return reply('⚠️ Este comando só pode ser usado em grupos!');
        }
````

**Local:** [index.js:14801](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14801>) até linha 14892.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'resumirchat':
      case 'resumirgrupo':
      case 'resumirconversa': {
        if (!isGroup) {
          return reply('⚠️ Este comando só pode ser usado em grupos!');
        }
        
        

        const quantidade = parseInt(args[0]) || 50;
        const limite = Math.min(Math.max(quantidade, 10), 200); // Entre 10 e 200 mensagens

        reply(`💬 Coletando as últimas ${limite} mensagens para resumir... ⏳`).then(() => {
          // Buscar mensagens do cache
          const mensagensGrupo = [];
          
          if (messagesCache && typeof messagesCache.keys === 'function') {
            // Tentar pegar do cache de mensagens
            // Chaves estão no formato: remoteJid_messageId
            const cacheKeys = Array.from(messagesCache.keys());
            const groupMessages = cacheKeys
              .filter(key => key.startsWith(`${from}_`))
              .slice(-limite);
            
            for (const key of groupMessages) {
              const cachedInfo = messagesCache.get(key);
              if (cachedInfo?.message) {
                const texto = cachedInfo.message?.conversation || 
                             cachedInfo.message?.extendedTextMessage?.text ||
                             cachedInfo.message?.imageMessage?.caption ||
                             cachedInfo.message?.videoMessage?.caption || '';
                if (texto && texto.length > 0) {
                  const pushName = cachedInfo.pushName || 'Usuário';
                  mensagensGrupo.push(`${pushName}: ${texto}`);
                }
              }
            }
          }

          // Se não conseguiu do cache, usar store
          if (mensagensGrupo.length < 10 && store?.messages) {
            const storeMessages = store.messages[from];
            if (storeMessages?.array) {
              const msgs = storeMessages.array.slice(-limite);
              for (const msg of msgs) {
                const texto = msg.message?.conversation || 
                             msg.message?.extendedTextMessage?.text ||
                             msg.message?.imageMessage?.caption ||
                             msg.message?.videoMessage?.caption || '';
                if (texto && texto.length > 0) {
                  const pushName = msg.pushName || 'Usuário';
                  if (!mensagensGrupo.includes(`${pushName}: ${texto}`)) {
                    mensagensGrupo.push(`${pushName}: ${texto}`);
                  }
                }
              }
            }
          }

          if (mensagensGrupo.length < 5) {
            return reply('😅 Não encontrei mensagens suficientes para resumir. O grupo precisa ter mais atividade recente!');
          }

          const conversaTexto = mensagensGrupo.slice(-limite).join('\n');
          
          const prompt = `Resuma a seguinte conversa de grupo do WhatsApp de forma clara e organizada em português brasileiro.

Identifique:
1. 📌 *Principais assuntos discutidos*
2. 🗣️ *Participantes mais ativos*
3. 💡 *Decisões ou conclusões importantes* (se houver)
4. 🔥 *Momentos interessantes ou engraçados* (se houver)

Conversa:
${conversaTexto.substring(0, 8000)}

Faça um resumo conciso mas completo, destacando o que é mais relevante.`;

          return ia.makeCognimaRequest('abacusai/dracarys-llama-3.1-70b-instruct', prompt, null);
        }).then(response => {
          return reply(`💬 *Resumo da Conversa* (últimas mensagens)\n\n${formatAIResponse(response.data.choices[0].message.content)}`);
        }).catch(e => {
          console.error('Erro ao resumir conversa:', e);
          if (e.message?.includes('API key inválida')) {
            
            return reply('🤖 *Sistema de IA temporariamente indisponível*\n\nO administrador já foi notificado!');
          } else {
            return reply('😓 Não consegui resumir a conversa agora! Tente novamente em breve. 🌈');
          }
        });
        break;
      }
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`parseInt`, `Math.min`, `Math.max`, `reply(`💬 Coletando as últimas ${limite} mensagens para resumir... ⏳`).then(() => {
          // Buscar mensagens do cache
          const mensagensGrupo = [];
          
          if (messagesCache && typeof messagesCache.keys === 'function') {
            // Tentar pegar do cache de mensagens
            // Chaves estão no formato: remoteJid_messageId
            const cacheKeys = Array.from(messagesCache.keys());
            const groupMessages = cacheKeys
              .filter(key => key.startsWith(`${from}_`))
              .slice(-limite);
            
            for (const key of groupMessages) {
              const cachedInfo = messagesCache.get(key);
              if (cachedInfo?.message) {
                const texto = cachedInfo.message?.conversation || 
                             cachedInfo.message?.extendedTextMessage?.text ||
                             cachedInfo.message?.imageMessage?.caption ||
                             cachedInfo.message?.videoMessage?.caption || '';
                if (texto && texto.length > 0) {
                  const pushName = cachedInfo.pushName || 'Usuário';
                  mensagensGrupo.push(`${pushName}: ${texto}`);
                }
              }
            }
          }

          // Se não conseguiu do cache, usar store
          if (mensagensGrupo.length < 10 && store?.messages) {
            const storeMessages = store.messages[from];
            if (storeMessages?.array) {
              const msgs = storeMessages.array.slice(-limite);
              for (const msg of msgs) {
                const texto = msg.message?.conversation || 
                             msg.message?.extendedTextMessage?.text ||
                             msg.message?.imageMessage?.caption ||
                             msg.message?.videoMessage?.caption || '';
                if (texto && texto.length > 0) {
                  const pushName = msg.pushName || 'Usuário';
                  if (!mensagensGrupo.includes(`${pushName}: ${texto}`)) {
                    mensagensGrupo.push(`${pushName}: ${texto}`);
                  }
                }
              }
            }
          }

          if (mensagensGrupo.length < 5) {
            return reply('😅 Não encontrei mensagens suficientes para resumir. O grupo precisa ter mais atividade recente!');
          }

          const conversaTexto = mensagensGrupo.slice(-limite).join('\n');
          
          const prompt = `Resuma a seguinte conversa de grupo do WhatsApp de forma clara e organizada em português brasileiro.

Identifique:
1. 📌 *Principais assuntos discutidos*
2. 🗣️ *Participantes mais ativos*
3. 💡 *Decisões ou conclusões importantes* (se houver)
4. 🔥 *Momentos interessantes ou engraçados* (se houver)

Conversa:
${conversaTexto.substring(0, 8000)}

Faça um resumo conciso mas completo, destacando o que é mais relevante.`;

          return ia.makeCognimaRequest('abacusai/dracarys-llama-3.1-70b-instruct', prompt, null);
        }).then(response => {
          return reply(`💬 *Resumo da Conversa* (últimas mensagens)\n\n${formatAIResponse(response.data.choices[0].message.content)}`);
        }).catch`, `reply(`💬 Coletando as últimas ${limite} mensagens para resumir... ⏳`).then(() => {
          // Buscar mensagens do cache
          const mensagensGrupo = [];
          
          if (messagesCache && typeof messagesCache.keys === 'function') {
            // Tentar pegar do cache de mensagens
            // Chaves estão no formato: remoteJid_messageId
            const cacheKeys = Array.from(messagesCache.keys());
            const groupMessages = cacheKeys
              .filter(key => key.startsWith(`${from}_`))
              .slice(-limite);
            
            for (const key of groupMessages) {
              const cachedInfo = messagesCache.get(key);
              if (cachedInfo?.message) {
                const texto = cachedInfo.message?.conversation || 
                             cachedInfo.message?.extendedTextMessage?.text ||
                             cachedInfo.message?.imageMessage?.caption ||
                             cachedInfo.message?.videoMessage?.caption || '';
                if (texto && texto.length > 0) {
                  const pushName = cachedInfo.pushName || 'Usuário';
                  mensagensGrupo.push(`${pushName}: ${texto}`);
                }
              }
            }
          }

          // Se não conseguiu do cache, usar store
          if (mensagensGrupo.length < 10 && store?.messages) {
            const storeMessages = store.messages[from];
            if (storeMessages?.array) {
              const msgs = storeMessages.array.slice(-limite);
              for (const msg of msgs) {
                const texto = msg.message?.conversation || 
                             msg.message?.extendedTextMessage?.text ||
                             msg.message?.imageMessage?.caption ||
                             msg.message?.videoMessage?.caption || '';
                if (texto && texto.length > 0) {
                  const pushName = msg.pushName || 'Usuário';
                  if (!mensagensGrupo.includes(`${pushName}: ${texto}`)) {
                    mensagensGrupo.push(`${pushName}: ${texto}`);
                  }
                }
              }
            }
          }

          if (mensagensGrupo.length < 5) {
            return reply('😅 Não encontrei mensagens suficientes para resumir. O grupo precisa ter mais atividade recente!');
          }

          const conversaTexto = mensagensGrupo.slice(-limite).join('\n');
          
          const prompt = `Resuma a seguinte conversa de grupo do WhatsApp de forma clara e organizada em português brasileiro.

Identifique:
1. 📌 *Principais assuntos discutidos*
2. 🗣️ *Participantes mais ativos*
3. 💡 *Decisões ou conclusões importantes* (se houver)
4. 🔥 *Momentos interessantes ou engraçados* (se houver)

Conversa:
${conversaTexto.substring(0, 8000)}

Faça um resumo conciso mas completo, destacando o que é mais relevante.`;

          return ia.makeCognimaRequest('abacusai/dracarys-llama-3.1-70b-instruct', prompt, null);
        }).then`, `reply(`💬 Coletando as últimas ${limite} mensagens para resumir... ⏳`).then`, `Array.from`, `messagesCache.keys`, `cacheKeys
              .filter(key => key.startsWith(`${from}_`))
              .slice`, `cacheKeys
              .filter`, `key.startsWith`, `messagesCache.get`, `mensagensGrupo.push`, `storeMessages.array.slice`, `mensagensGrupo.includes`, `mensagensGrupo.slice(-limite).join`, `mensagensGrupo.slice`, `conversaTexto.substring`, `console.error`, `e.message?.includes`


# C0190 — !historia

---
**Comando(s):** `!historia` / `!story` / `!gerarhistoria`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14903 — `reply`:

````javascript
reply(`📖 *Gerador de Histórias*\n\n💡 *Como usar:*\n• ${prefix}historia <gênero> <tema opcional>\n\n📚 *Gêneros disponíveis:*\n• fantasia, terror, romance, ficção científica, aventura, mistério, comédia, drama, ação, suspense\n\n✨ *Exemplos:*\n• ${prefix}historia fantasia dragões\n• ${prefix}historia terror casa abandonada\n• ${prefix}historia romance escola\n• ${prefix}historia ficção científica viagem no tempo`)
````

Envio em index.js:14931 — `reply`:

````javascript
reply('📖 Escrevendo sua história... Aguarde um momento! ✨')
````

Envio em index.js:14944 — `reply`:

````javascript
reply(`📖✨ *Sua História*\n\n${formatAIResponse(response.data.choices[0].message.content)}`)
````

Envio em index.js:14949 — `reply`:

````javascript
reply('🤖 *Sistema de IA temporariamente indisponível*\n\nO administrador já foi notificado!')
````

Envio em index.js:14951 — `reply`:

````javascript
reply('😓 Não consegui escrever a história agora! Tente novamente em breve. 🌈')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 14906:
````javascript
generos = {
          'fantasia': 'uma história de fantasia épica com magia e criaturas místicas',
          'terror': 'uma história de terror arrepiante e assustadora',
          'romance': 'uma história de romance envolvente e emocionante',
          'ficcao': 'uma história de ficção científica futurista',
          'ficção': 'uma história de ficção científica futurista',
          'ficção científica': 'uma história de ficção científica futurista',
          'aventura': 'uma história de aventura emocionante cheia de ação',
          'misterio': 'uma história de mistério intrigante com reviravoltas',
          'mistério': 'uma história de mistério intrigante com reviravoltas',
          'comedia': 'uma história de comédia divertida e engraçada',
          'comédia': 'uma história de comédia divertida e engraçada',
          'drama': 'uma história dramática profunda e emocionante',
          'acao': 'uma história de ação explosiva e empolgante',
          'ação': 'uma história de ação explosiva e empolgante',
          'suspense': 'uma história de suspense tenso e eletrizante'
        }
````

Linha 14924:
````javascript
partes = q.toLowerCase().split(' ')
````

Linha 14925:
````javascript
genero = partes[0]
````

Linha 14926:
````javascript
tema = partes.slice(1).join(' ') || ''
````

Linha 14928:
````javascript
tipoHistoria = generos[genero] || `uma história criativa de ${genero}`
````

Linha 14929:
````javascript
temaExtra = tema ? ` envolvendo "${tema}"` : ''
````

Linha 14934:
````javascript
prompt = `Escreva ${tipoHistoria}${temaExtra} em português brasileiro. A história deve ter:
- Um título criativo
- Introdução cativante
- Desenvolvimento interessante com personagens bem construídos
- Um desfecho memorável
- Entre 400 e 600 palavras

Seja criativo e original. Não use clichês. A história deve ser envolvente do início ao fim.`
````

Linha 14943:
````javascript
response = await ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null)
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

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14902: se (!q)
14947: se (e.message?.includes('API key inválida'))
````

**Local:** [index.js:14897](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14897>) até linha 14955.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'historia':
      case 'story':
      case 'gerarhistoria': {
        
        
        if (!q) {
          return reply(`📖 *Gerador de Histórias*\n\n💡 *Como usar:*\n• ${prefix}historia <gênero> <tema opcional>\n\n📚 *Gêneros disponíveis:*\n• fantasia, terror, romance, ficção científica, aventura, mistério, comédia, drama, ação, suspense\n\n✨ *Exemplos:*\n• ${prefix}historia fantasia dragões\n• ${prefix}historia terror casa abandonada\n• ${prefix}historia romance escola\n• ${prefix}historia ficção científica viagem no tempo`);
        }

        const generos = {
          'fantasia': 'uma história de fantasia épica com magia e criaturas místicas',
          'terror': 'uma história de terror arrepiante e assustadora',
          'romance': 'uma história de romance envolvente e emocionante',
          'ficcao': 'uma história de ficção científica futurista',
          'ficção': 'uma história de ficção científica futurista',
          'ficção científica': 'uma história de ficção científica futurista',
          'aventura': 'uma história de aventura emocionante cheia de ação',
          'misterio': 'uma história de mistério intrigante com reviravoltas',
          'mistério': 'uma história de mistério intrigante com reviravoltas',
          'comedia': 'uma história de comédia divertida e engraçada',
          'comédia': 'uma história de comédia divertida e engraçada',
          'drama': 'uma história dramática profunda e emocionante',
          'acao': 'uma história de ação explosiva e empolgante',
          'ação': 'uma história de ação explosiva e empolgante',
          'suspense': 'uma história de suspense tenso e eletrizante'
        };

        const partes = q.toLowerCase().split(' ');
        const genero = partes[0];
        const tema = partes.slice(1).join(' ') || '';
        
        const tipoHistoria = generos[genero] || `uma história criativa de ${genero}`;
        const temaExtra = tema ? ` envolvendo "${tema}"` : '';

        await reply('📖 Escrevendo sua história... Aguarde um momento! ✨');
        
        try {
          const prompt = `Escreva ${tipoHistoria}${temaExtra} em português brasileiro. A história deve ter:
- Um título criativo
- Introdução cativante
- Desenvolvimento interessante com personagens bem construídos
- Um desfecho memorável
- Entre 400 e 600 palavras

Seja criativo e original. Não use clichês. A história deve ser envolvente do início ao fim.`;

          const response = await ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null);
          await reply(`📖✨ *Sua História*\n\n${formatAIResponse(response.data.choices[0].message.content)}`);
        } catch (e) {
          console.error('Erro ao gerar história:', e);
          if (e.message?.includes('API key inválida')) {
            
            await reply('🤖 *Sistema de IA temporariamente indisponível*\n\nO administrador já foi notificado!');
          } else {
            await reply('😓 Não consegui escrever a história agora! Tente novamente em breve. 🌈');
          }
        }
        break;
      }
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.toLowerCase().split`, `q.toLowerCase`, `partes.slice(1).join`, `partes.slice`, `console.error`, `e.message?.includes`


# C0191 — !recomendar

---
**Comando(s):** `!recomendar` / `!recomendacao` / `!recomendação` / `!suggest`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:14967 — `reply`:

````javascript
reply(`🎬 *Recomendador de Mídia*\n\n💡 *Como usar:*\n• ${prefix}recomendar <tipo> <gênero/preferência>\n\n📺 *Tipos disponíveis:*\n• anime, jogo, musica, livro\n\n✨ *Exemplos:*\n• ${prefix}recomendar anime ação\n• ${prefix}recomendar jogo rpg\n• ${prefix}recomendar musica rock\n• ${prefix}recomendar livro fantasia`)
````

Envio em index.js:14987 — `reply`:

````javascript
reply(`${tipoInfo.emoji} Buscando recomendações de ${tipoInfo.nome}... Aguarde! ✨`)
````

Envio em index.js:15001 — `reply`:

````javascript
reply(`${tipoInfo.emoji} *Recomendações de ${tipoInfo.nome.charAt(0).toUpperCase() + tipoInfo.nome.slice(1)}*\n\n${formatAIResponse(response.data.choices[0].message.content)}`)
````

Envio em index.js:15006 — `reply`:

````javascript
reply('🤖 *Sistema de IA temporariamente indisponível*\n\nO administrador já foi notificado!')
````

Envio em index.js:15008 — `reply`:

````javascript
reply('😓 Não consegui buscar recomendações agora! Tente novamente em breve. 🌈')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 14970:
````javascript
tipos = {
          'anime': { emoji: '🎌', nome: 'animes' },
          'jogo': { emoji: '🎮', nome: 'jogos' },
          'jogos': { emoji: '🎮', nome: 'jogos' },
          'game': { emoji: '🎮', nome: 'jogos' },
          'musica': { emoji: '🎵', nome: 'músicas/artistas' },
          'música': { emoji: '🎵', nome: 'músicas/artistas' },
          'livro': { emoji: '📚', nome: 'livros' },
          'livros': { emoji: '📚', nome: 'livros' }
        }
````

Linha 14981:
````javascript
partes = q.toLowerCase().split(' ')
````

Linha 14982:
````javascript
tipo = partes[0]
````

Linha 14983:
````javascript
preferencia = partes.slice(1).join(' ') || 'qualquer gênero'
````

Linha 14985:
````javascript
tipoInfo = tipos[tipo] || { emoji: '✨', nome: tipo }
````

Linha 14990:
````javascript
prompt = `Recomende 5 ${tipoInfo.nome} do gênero/estilo "${preferencia}" em português brasileiro.

Para cada recomendação, forneça:
1. Nome
2. Breve descrição (2-3 linhas)
3. Por que é bom
4. Nota de popularidade (de 1 a 10)

Seja específico e recomende opções variadas (populares e menos conhecidas). Formate de forma clara e organizada.`
````

Linha 15000:
````javascript
response = await ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null)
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

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
14966: se (!q)
15004: se (e.message?.includes('API key inválida'))
````

**Local:** [index.js:14960](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:14960>) até linha 15012.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'recomendar':
      case 'recomendacao':
      case 'recomendação':
      case 'suggest': {
        
        
        if (!q) {
          return reply(`🎬 *Recomendador de Mídia*\n\n💡 *Como usar:*\n• ${prefix}recomendar <tipo> <gênero/preferência>\n\n📺 *Tipos disponíveis:*\n• anime, jogo, musica, livro\n\n✨ *Exemplos:*\n• ${prefix}recomendar anime ação\n• ${prefix}recomendar jogo rpg\n• ${prefix}recomendar musica rock\n• ${prefix}recomendar livro fantasia`);
        }

        const tipos = {
          'anime': { emoji: '🎌', nome: 'animes' },
          'jogo': { emoji: '🎮', nome: 'jogos' },
          'jogos': { emoji: '🎮', nome: 'jogos' },
          'game': { emoji: '🎮', nome: 'jogos' },
          'musica': { emoji: '🎵', nome: 'músicas/artistas' },
          'música': { emoji: '🎵', nome: 'músicas/artistas' },
          'livro': { emoji: '📚', nome: 'livros' },
          'livros': { emoji: '📚', nome: 'livros' }
        };

        const partes = q.toLowerCase().split(' ');
        const tipo = partes[0];
        const preferencia = partes.slice(1).join(' ') || 'qualquer gênero';
        
        const tipoInfo = tipos[tipo] || { emoji: '✨', nome: tipo };

        await reply(`${tipoInfo.emoji} Buscando recomendações de ${tipoInfo.nome}... Aguarde! ✨`);
        
        try {
          const prompt = `Recomende 5 ${tipoInfo.nome} do gênero/estilo "${preferencia}" em português brasileiro.

Para cada recomendação, forneça:
1. Nome
2. Breve descrição (2-3 linhas)
3. Por que é bom
4. Nota de popularidade (de 1 a 10)

Seja específico e recomende opções variadas (populares e menos conhecidas). Formate de forma clara e organizada.`;

          const response = await ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null);
          await reply(`${tipoInfo.emoji} *Recomendações de ${tipoInfo.nome.charAt(0).toUpperCase() + tipoInfo.nome.slice(1)}*\n\n${formatAIResponse(response.data.choices[0].message.content)}`);
        } catch (e) {
          console.error('Erro ao gerar recomendações:', e);
          if (e.message?.includes('API key inválida')) {
            
            await reply('🤖 *Sistema de IA temporariamente indisponível*\n\nO administrador já foi notificado!');
          } else {
            await reply('😓 Não consegui buscar recomendações agora! Tente novamente em breve. 🌈');
          }
        }
        break;
      }
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.toLowerCase().split`, `q.toLowerCase`, `partes.slice(1).join`, `partes.slice`, `tipoInfo.nome.charAt(0).toUpperCase`, `tipoInfo.nome.charAt`, `tipoInfo.nome.slice`, `console.error`, `e.message?.includes`


# C0192 — !wordle

---
**Comando(s):** `!wordle` / `!palavra`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:15042 — `reply`:

````javascript
reply(`❌ A palavra deve ter ${tamanhoEsperado} letras!\n\n💡 Você tem um jogo ativo com palavra de ${tamanhoEsperado} letras.\n\n📝 Chute: ${prefix}wordle [palavra de ${tamanhoEsperado} letras]`)
````

Envio em index.js:15094 — `reply`:

````javascript
reply(`🎉 *PARABÉNS!*\n\n${game.historico.join('\n')}\n\n✅ Você acertou em ${game.tentativas}/6 tentativas!\n🏆 +${pontos} pontos\n\nA palavra era: *${game.palavra.toUpperCase()}*`)
````

Envio em index.js:15099 — `reply`:

````javascript
reply(`😢 *GAME OVER!*\n\n${game.historico.join('\n')}\n\n❌ Suas tentativas acabaram!\n\nA palavra era: *${game.palavra.toUpperCase()}*`)
````

Envio em index.js:15102 — `reply`:

````javascript
reply(`🎯 *WORDLE* (${game.tentativas}/6)\n\n${game.historico.join('\n')}\n\n💡 Continue chutando com: ${prefix}wordle [palavra de ${tamanhoEsperado} letras]`)
````

Envio em index.js:15109 — `reply`:

````javascript
reply(`🎮 *Jogo em andamento!*\n\n${game.historico.length > 0 ? game.historico.join('\n') + '\n\n' : ''}Tentativas: ${game.tentativas}/6\n📏 Tamanho: ${tamanho} letras\n\n💡 Chute uma palavra de ${tamanho} letras:\n${prefix}wordle [palavra]\n\n🔄 Para desistir: ${prefix}wordle desistir`)
````

Envio em index.js:15115 — `reply`:

````javascript
reply(`🏳️ Você desistiu!\n\nA palavra era: *${palavra.toUpperCase()}*`)
````

Envio em index.js:15121 — `reply`:

````javascript
reply('❌ Erro: Nenhuma palavra disponível no banco de dados!')
````

Envio em index.js:15135 — `reply`:

````javascript
reply(`🎮 *WORDLE - Adivinhe a Palavra!*\n\n📝 Tente adivinhar a palavra de ${tamanhoEscolhido} letras!\n\n🟩 = Letra certa no lugar certo\n🟨 = Letra certa no lugar errado\n⬛ = Letra não existe\n\n💡 Você tem 6 tentativas!\n\n*Chute com:* ${prefix}wordle [palavra de ${tamanhoEscolhido} letras]`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 15020:
````javascript
wordlePath = pathz.join(__dirname, 'funcs', 'json', 'wordle.json')
````

Linha 15021:
````javascript
palavrasPorTamanho = {}
````

Linha 15023:
````javascript
wordleData = JSON.parse(fs.readFileSync(wordlePath, 'utf-8'))
````

Linha 15024:
````javascript
palavrasPorTamanho = wordleData.palavras || {}
````

Linha 15027:
````javascript
palavrasPorTamanho = { "5": ['amigo', 'barco', 'canto', 'dança', 'entre', 'falar', 'gosto', 'hotel', 'igual', 'jogar'] }
````

Linha 15032:
````javascript
gameKey = isGroup ? from : sender
````

Linha 15036:
````javascript
game = global.wordleGames[gameKey]
````

Linha 15038:
````javascript
tamanhoEsperado = game.palavra.length
````

Linha 15092:
````javascript
pontos = Math.max(100 - (game.tentativas - 1) * 15, 10)
````

Linha 15107:
````javascript
game = global.wordleGames[gameKey]
````

Linha 15108:
````javascript
tamanho = game.palavra.length
````

Linha 15113:
````javascript
palavra = global.wordleGames[gameKey].palavra
````

Linha 15119:
````javascript
tamanhosDisponiveis = Object.keys(palavrasPorTamanho).filter(t => palavrasPorTamanho[t] && palavrasPorTamanho[t].length > 0)
````

Linha 15124:
````javascript
tamanhoEscolhido = tamanhosDisponiveis[Math.floor(Math.random() * tamanhosDisponiveis.length)]
````



### Retorno de normalizar — [start/dados/src/utils/helpers.js:215](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:215>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 216:
````javascript
return '';
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(wordlePath, 'utf-8')
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
15031: se (!global.wordleGames)
15035: se (args[0] && global.wordleGames[gameKey])
15041: se (chute.length !== tamanhoEsperado)
15058: se (chuteArray[i] === palavraArray[i])
15062: se (index !== -1)
15070: se (statusLetras[i] === null)
15072: se (letrasDisponiveis.includes(chuteArray[i]))
15077: se (index !== -1)
15091: se (chute === game.palavra)
15097: se (game.tentativas >= 6)
15106: se (global.wordleGames[gameKey])
15112: se (args[0] === 'desistir' && global.wordleGames[gameKey])
15120: se (tamanhosDisponiveis.length === 0)
````

**Local:** [index.js:15017](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:15017>) até linha 15137.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'wordle':
      case 'palavra': {
        // Carregar palavras do JSON
        const wordlePath = pathz.join(__dirname, 'funcs', 'json', 'wordle.json');
        let palavrasPorTamanho = {};
        try {
          const wordleData = JSON.parse(fs.readFileSync(wordlePath, 'utf-8'));
          palavrasPorTamanho = wordleData.palavras || {};
        } catch (e) {
          console.error('Erro ao carregar wordle.json:', e);
          palavrasPorTamanho = { "5": ['amigo', 'barco', 'canto', 'dança', 'entre', 'falar', 'gosto', 'hotel', 'igual', 'jogar'] };
        }

        // Estado dos jogos de wordle ativos
        if (!global.wordleGames) global.wordleGames = {};
        const gameKey = isGroup ? from : sender;

        // Subcomando para chutar
        if (args[0] && global.wordleGames[gameKey]) {
          const game = global.wordleGames[gameKey];
          const chute = normalizar(args[0].toLowerCase());
          const tamanhoEsperado = game.palavra.length;
          
          // Validar tamanho do chute
          if (chute.length !== tamanhoEsperado) {
            return reply(`❌ A palavra deve ter ${tamanhoEsperado} letras!\n\n💡 Você tem um jogo ativo com palavra de ${tamanhoEsperado} letras.\n\n📝 Chute: ${prefix}wordle [palavra de ${tamanhoEsperado} letras]`);
          }
          
          game.tentativas++;
          
          // Verificar letras com lógica correta do Wordle
          let resultado = '';
          const palavraArray = game.palavra.split('');
          const chuteArray = chute.split('');
          
          // Array para rastrear letras disponíveis na palavra original
          const letrasDisponiveis = [...palavraArray];
          const statusLetras = new Array(tamanhoEsperado).fill(null); // null = não processado
          
          // Primeira passada: marcar letras no lugar certo (verde)
          for (let i = 0; i < tamanhoEsperado; i++) {
            if (chuteArray[i] === palavraArray[i]) {
              statusLetras[i] = '🟩'; // Verde
              // Remover essa letra do array disponível
              const index = letrasDisponiveis.indexOf(chuteArray[i]);
              if (index !== -1) {
                letrasDisponiveis.splice(index, 1);
              }
            }
          }
          
          // Segunda passada: marcar letras no lugar errado (amarelo) ou erradas (preto)
          for (let i = 0; i < tamanhoEsperado; i++) {
            if (statusLetras[i] === null) {
              // Letra não está no lugar certo
              if (letrasDisponiveis.includes(chuteArray[i])) {
                // Letra existe na palavra e ainda há ocorrências disponíveis
                statusLetras[i] = '🟨'; // Amarelo
                // Remover essa ocorrência do array disponível
                const index = letrasDisponiveis.indexOf(chuteArray[i]);
                if (index !== -1) {
                  letrasDisponiveis.splice(index, 1);
                }
            } else {
                // Letra não existe ou já foi usada
                statusLetras[i] = '⬛'; // Preto
              }
            }
          }
          
          resultado = statusLetras.join('');
          
          game.historico.push(`${chute.toUpperCase()} ${resultado}`);
          
          if (chute === game.palavra) {
            const pontos = Math.max(100 - (game.tentativas - 1) * 15, 10);
            delete global.wordleGames[gameKey];
            return reply(`🎉 *PARABÉNS!*\n\n${game.historico.join('\n')}\n\n✅ Você acertou em ${game.tentativas}/6 tentativas!\n🏆 +${pontos} pontos\n\nA palavra era: *${game.palavra.toUpperCase()}*`);
          }
          
          if (game.tentativas >= 6) {
            delete global.wordleGames[gameKey];
            return reply(`😢 *GAME OVER!*\n\n${game.historico.join('\n')}\n\n❌ Suas tentativas acabaram!\n\nA palavra era: *${game.palavra.toUpperCase()}*`);
          }
          
          return reply(`🎯 *WORDLE* (${game.tentativas}/6)\n\n${game.historico.join('\n')}\n\n💡 Continue chutando com: ${prefix}wordle [palavra de ${tamanhoEsperado} letras]`);
        }

        // Novo jogo
        if (global.wordleGames[gameKey]) {
          const game = global.wordleGames[gameKey];
          const tamanho = game.palavra.length;
          return reply(`🎮 *Jogo em andamento!*\n\n${game.historico.length > 0 ? game.historico.join('\n') + '\n\n' : ''}Tentativas: ${game.tentativas}/6\n📏 Tamanho: ${tamanho} letras\n\n💡 Chute uma palavra de ${tamanho} letras:\n${prefix}wordle [palavra]\n\n🔄 Para desistir: ${prefix}wordle desistir`);
        }

        if (args[0] === 'desistir' && global.wordleGames[gameKey]) {
          const palavra = global.wordleGames[gameKey].palavra;
          delete global.wordleGames[gameKey];
          return reply(`🏳️ Você desistiu!\n\nA palavra era: *${palavra.toUpperCase()}*`);
        }

        // Iniciar novo jogo - escolher tamanho aleatório
        const tamanhosDisponiveis = Object.keys(palavrasPorTamanho).filter(t => palavrasPorTamanho[t] && palavrasPorTamanho[t].length > 0);
        if (tamanhosDisponiveis.length === 0) {
          return reply('❌ Erro: Nenhuma palavra disponível no banco de dados!');
        }
        
        const tamanhoEscolhido = tamanhosDisponiveis[Math.floor(Math.random() * tamanhosDisponiveis.length)];
        const palavrasDoTamanho = palavrasPorTamanho[tamanhoEscolhido];
        const palavraEscolhida = palavrasDoTamanho[Math.floor(Math.random() * palavrasDoTamanho.length)];
        
        global.wordleGames[gameKey] = {
          palavra: normalizar(palavraEscolhida.toLowerCase()),
          tentativas: 0,
          historico: [],
          iniciado: Date.now()
        };

        await reply(`🎮 *WORDLE - Adivinhe a Palavra!*\n\n📝 Tente adivinhar a palavra de ${tamanhoEscolhido} letras!\n\n🟩 = Letra certa no lugar certo\n🟨 = Letra certa no lugar errado\n⬛ = Letra não existe\n\n💡 Você tem 6 tentativas!\n\n*Chute com:* ${prefix}wordle [palavra de ${tamanhoEscolhido} letras]`);
        break;
      }
````

### Funções vinculadas

- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`pathz.join`, `JSON.parse`, `fs.readFileSync`, `console.error`, `args[0].toLowerCase`, `game.palavra.split`, `chute.split`, `new Array(tamanhoEsperado).fill`, `letrasDisponiveis.indexOf`, `letrasDisponiveis.splice`, `letrasDisponiveis.includes`, `statusLetras.join`, `game.historico.push`, `chute.toUpperCase`, `Math.max`, `game.historico.join`, `game.palavra.toUpperCase`, `palavra.toUpperCase`, `Object.keys(palavrasPorTamanho).filter`, `Object.keys`, `Math.floor`, `Math.random`, `palavraEscolhida.toLowerCase`, `Date.now`


# C0193 — !quiz

---
**Comando(s):** `!quiz` / `!trivia` / `!pergunta`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:15180 — `reply`:

````javascript
reply(`🎉 *CORRETO!*\n\n✅ Resposta: *${game.display}*\n⏱️ Tempo: ${tempoResposta}s\n🏆 +${pontos} pontos`)
````

Envio em index.js:15182 — `reply`:

````javascript
reply(`❌ *ERRADO!*\n\n✅ A resposta correta era: *${game.display}*\n\nMais sorte na próxima!`)
````

Envio em index.js:15189 — `reply`:

````javascript
reply(`❓ *QUIZ* (${game.categoria})\n\n${game.pergunta}\n\n💡 Responda com: ${prefix}quiz [resposta]\n🔄 Pular: ${prefix}quiz pular`)
````

Envio em index.js:15196 — `reply`:

````javascript
reply(`⏭️ Pergunta pulada!\n\nA resposta era: *${resposta}*`)
````

Envio em index.js:15202 — `reply`:

````javascript
reply(`❓ *QUIZ - Teste seus conhecimentos!*\n\n📚 *Categorias disponíveis:*\n${categoriasList}\n\n💡 Responda rápido para ganhar mais pontos!`)
````

Envio em index.js:15211 — `reply`:

````javascript
reply(`❌ Categoria "${categoria}" não encontrada!\n\n📚 Categorias disponíveis: ${categoriasDisponiveis}`)
````

Envio em index.js:15223 — `reply`:

````javascript
reply(`❓ *QUIZ* (${categoria})\n\n${perguntaEscolhida.p}\n\n💡 Responda com: ${prefix}quiz [resposta]\n⏱️ Responda rápido para mais pontos!`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 15146:
````javascript
quizPath = pathz.join(__dirname, 'funcs', 'json', 'quiz.json')
````

Linha 15147:
````javascript
quizDB = {}
````

Linha 15149:
````javascript
quizDB = JSON.parse(fs.readFileSync(quizPath, 'utf-8'))
````

Linha 15152:
````javascript
quizDB = {
            'geral': [{ p: 'Qual é o maior planeta do sistema solar?', r: ['jupiter', 'júpiter'], d: 'Júpiter' }],
            'anime': [{ p: 'Qual é o nome do protagonista de Naruto?', r: ['naruto'], d: 'Naruto Uzumaki' }],
            'games': [{ p: 'Qual é o nome do personagem principal de The Legend of Zelda?', r: ['link'], d: 'Link' }],
            'ciencia': [{ p: 'Qual é a fórmula química da água?', r: ['h2o'], d: 'H2O' }],
            'historia': [{ p: 'Em que ano começou a Segunda Guerra Mundial?', r: ['1939'], d: '1939' }]
          }
````

Linha 15163:
````javascript
quizKey = isGroup ? from : sender
````

Linha 15166:
````javascript
categoriasDisponiveis = Object.keys(quizDB)
````

Linha 15170:
````javascript
game = global.quizGames[quizKey]
````

Linha 15171:
````javascript
resposta = normalizar(args.join(' ').toLowerCase())
````

Linha 15178:
````javascript
tempoResposta = ((Date.now() - game.iniciado) / 1000).toFixed(1)
````

Linha 15179:
````javascript
pontos = Math.max(50 - Math.floor(parseFloat(tempoResposta) * 2), 10)
````

Linha 15188:
````javascript
game = global.quizGames[quizKey]
````

Linha 15194:
````javascript
resposta = global.quizGames[quizKey].display
````

Linha 15201:
````javascript
categoriasList = Object.keys(quizDB).map(cat => `• ${prefix}quiz ${cat}`).join('\n')
````

Linha 15206:
````javascript
categoria = args[0].toLowerCase()
````

Linha 15207:
````javascript
perguntas = quizDB[categoria]
````

Linha 15210:
````javascript
categoriasDisponiveis = Object.keys(quizDB).join(', ')
````

Linha 15214:
````javascript
perguntaEscolhida = perguntas[Math.floor(Math.random() * perguntas.length)]
````



### Retorno de normalizar — [start/dados/src/utils/helpers.js:215](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:215>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 216:
````javascript
return '';
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(quizPath, 'utf-8')
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
15162: se (!global.quizGames)
15169: se (global.quizGames[quizKey] && args.length > 0 && !categoriasDisponiveis.includes(args[0].toLowerCase()))
15177: se (acertou)
15187: se (global.quizGames[quizKey] && args.length === 0)
15193: se (args[0] === 'pular' && global.quizGames[quizKey])
15200: se (!args[0])
15209: se (!perguntas)
````

**Local:** [index.js:15142](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:15142>) até linha 15225.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'quiz':
      case 'trivia':
      case 'pergunta': {
        // Carregar perguntas do JSON
        const quizPath = pathz.join(__dirname, 'funcs', 'json', 'quiz.json');
        let quizDB = {};
        try {
          quizDB = JSON.parse(fs.readFileSync(quizPath, 'utf-8'));
        } catch (e) {
          console.error('Erro ao carregar quiz.json:', e);
          quizDB = {
            'geral': [{ p: 'Qual é o maior planeta do sistema solar?', r: ['jupiter', 'júpiter'], d: 'Júpiter' }],
            'anime': [{ p: 'Qual é o nome do protagonista de Naruto?', r: ['naruto'], d: 'Naruto Uzumaki' }],
            'games': [{ p: 'Qual é o nome do personagem principal de The Legend of Zelda?', r: ['link'], d: 'Link' }],
            'ciencia': [{ p: 'Qual é a fórmula química da água?', r: ['h2o'], d: 'H2O' }],
            'historia': [{ p: 'Em que ano começou a Segunda Guerra Mundial?', r: ['1939'], d: '1939' }]
          };
        }

        // Estado dos jogos de quiz ativos
        if (!global.quizGames) global.quizGames = {};
        const quizKey = isGroup ? from : sender;

        // Carregar categorias disponíveis
        const categoriasDisponiveis = Object.keys(quizDB);

        // Responder quiz ativo
        if (global.quizGames[quizKey] && args.length > 0 && !categoriasDisponiveis.includes(args[0].toLowerCase())) {
          const game = global.quizGames[quizKey];
          const resposta = normalizar(args.join(' ').toLowerCase());
          
          const acertou = game.respostas.some(r => normalizar(r) === resposta || resposta.includes(normalizar(r)));
          
          delete global.quizGames[quizKey];
          
          if (acertou) {
            const tempoResposta = ((Date.now() - game.iniciado) / 1000).toFixed(1);
            const pontos = Math.max(50 - Math.floor(parseFloat(tempoResposta) * 2), 10);
            return reply(`🎉 *CORRETO!*\n\n✅ Resposta: *${game.display}*\n⏱️ Tempo: ${tempoResposta}s\n🏆 +${pontos} pontos`);
          } else {
            return reply(`❌ *ERRADO!*\n\n✅ A resposta correta era: *${game.display}*\n\nMais sorte na próxima!`);
          }
        }

        // Quiz ativo - mostrar pergunta atual
        if (global.quizGames[quizKey] && args.length === 0) {
          const game = global.quizGames[quizKey];
          return reply(`❓ *QUIZ* (${game.categoria})\n\n${game.pergunta}\n\n💡 Responda com: ${prefix}quiz [resposta]\n🔄 Pular: ${prefix}quiz pular`);
        }

        // Pular pergunta
        if (args[0] === 'pular' && global.quizGames[quizKey]) {
          const resposta = global.quizGames[quizKey].display;
          delete global.quizGames[quizKey];
          return reply(`⏭️ Pergunta pulada!\n\nA resposta era: *${resposta}*`);
        }

        // Mostrar categorias
        if (!args[0]) {
          const categoriasList = Object.keys(quizDB).map(cat => `• ${prefix}quiz ${cat}`).join('\n');
          return reply(`❓ *QUIZ - Teste seus conhecimentos!*\n\n📚 *Categorias disponíveis:*\n${categoriasList}\n\n💡 Responda rápido para ganhar mais pontos!`);
        }

        // Nova pergunta
        const categoria = args[0].toLowerCase();
        const perguntas = quizDB[categoria];
        
        if (!perguntas) {
          const categoriasDisponiveis = Object.keys(quizDB).join(', ');
          return reply(`❌ Categoria "${categoria}" não encontrada!\n\n📚 Categorias disponíveis: ${categoriasDisponiveis}`);
        }

        const perguntaEscolhida = perguntas[Math.floor(Math.random() * perguntas.length)];
        global.quizGames[quizKey] = {
          pergunta: perguntaEscolhida.p,
          respostas: perguntaEscolhida.r,
          display: perguntaEscolhida.d,
          categoria: categoria,
          iniciado: Date.now()
        };

        await reply(`❓ *QUIZ* (${categoria})\n\n${perguntaEscolhida.p}\n\n💡 Responda com: ${prefix}quiz [resposta]\n⏱️ Responda rápido para mais pontos!`);
        break;
      }
````

### Funções vinculadas

- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`pathz.join`, `JSON.parse`, `fs.readFileSync`, `console.error`, `Object.keys`, `categoriasDisponiveis.includes`, `args[0].toLowerCase`, `args.join(' ').toLowerCase`, `args.join`, `game.respostas.some`, `resposta.includes`, `((Date.now() - game.iniciado) / 1000).toFixed`, `Date.now`, `Math.max`, `Math.floor`, `parseFloat`, `Object.keys(quizDB).map(cat => `• ${prefix}quiz ${cat}`).join`, `Object.keys(quizDB).map`, `Object.keys(quizDB).join`, `Math.random`


# C0194 — !forca

---
**Comando(s):** `!forca` / `!hangman`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:15264 — `reply`:

````javascript
reply(`${desenhoForca[game.erros]}\n\n🎯 *FORCA*\n\n📝 ${game.progresso.join(' ')}\n\n💡 *Dica:* ${game.dica}\n❌ Letras erradas: ${game.letrasErradas.join(', ') || 'Nenhuma'}\n⚠️ Erros: ${game.erros}/6\n\n💬 Chute com: ${prefix}forca [letra]\n🔤 Ou chute a palavra: ${prefix}forca [palavra]`)
````

Envio em index.js:15276 — `reply`:

````javascript
reply(`🎉 *PARABÉNS!*\n\n✅ Você acertou a palavra!\n\n🏆 A palavra era: *${game.palavra.toUpperCase()}*`)
````

Envio em index.js:15281 — `reply`:

````javascript
reply(`${desenhoForca[6]}\n\n💀 *GAME OVER!*\n\n❌ A palavra era: *${game.palavra.toUpperCase()}*`)
````

Envio em index.js:15283 — `reply`:

````javascript
reply(`${desenhoForca[game.erros]}\n\n❌ Palavra errada! (+2 erros)\n\n📝 ${game.progresso.join(' ')}\n\n❌ Letras erradas: ${game.letrasErradas.join(', ') || 'Nenhuma'}\n⚠️ Erros: ${game.erros}/6\n\n💡 Use ${prefix}forca dica para ver a dica`)
````

Envio em index.js:15291 — `reply`:

````javascript
reply(`⚠️ Você já chutou a letra "${letra.toUpperCase()}"!\n\n📝 ${game.progresso.join(' ')}\n\n❌ Letras erradas: ${game.letrasErradas.join(', ') || 'Nenhuma'}\n\n💡 Use ${prefix}forca dica para ver a dica`)
````

Envio em index.js:15308 — `reply`:

````javascript
reply(`🎉 *PARABÉNS!*\n\n📝 ${game.progresso.join(' ')}\n\n✅ Vocês descobriram a palavra!\n🏆 *${game.palavra.toUpperCase()}*`)
````

Envio em index.js:15311 — `reply`:

````javascript
reply(`${desenhoForca[game.erros]}\n\n✅ Letra "${letra.toUpperCase()}" correta!\n\n📝 ${game.progresso.join(' ')}\n\n❌ Letras erradas: ${game.letrasErradas.join(', ') || 'Nenhuma'}\n⚠️ Erros: ${game.erros}/6\n\n💡 Use ${prefix}forca dica para ver a dica`)
````

Envio em index.js:15318 — `reply`:

````javascript
reply(`${desenhoForca[6]}\n\n💀 *GAME OVER!*\n\n❌ A palavra era: *${game.palavra.toUpperCase()}*`)
````

Envio em index.js:15321 — `reply`:

````javascript
reply(`${desenhoForca[game.erros]}\n\n❌ Letra "${letra.toUpperCase()}" errada!\n\n📝 ${game.progresso.join(' ')}\n\n❌ Letras erradas: ${game.letrasErradas.join(', ')}\n⚠️ Erros: ${game.erros}/6\n\n💡 Use ${prefix}forca dica para ver a dica`)
````

Envio em index.js:15329 — `reply`:

````javascript
reply(`🏳️ Vocês desistiram!\n\nA palavra era: *${palavra.toUpperCase()}*`)
````

Envio em index.js:15335 — `reply`:

````javascript
reply(`${desenhoForca[game.erros]}\n\n🎯 *FORCA*\n\n📝 ${game.progresso.join(' ')}\n\n❌ Letras erradas: ${game.letrasErradas.join(', ') || 'Nenhuma'}\n⚠️ Erros: ${game.erros}/6\n\n💬 Chute com: ${prefix}forca [letra]\n🔤 Ou chute a palavra: ${prefix}forca [palavra]\n💡 Ver dica: ${prefix}forca dica\n🏳️ Desistir: ${prefix}forca desistir`)
````

Envio em index.js:15352 — `reply`:

````javascript
reply(`${desenhoForca[0]}\n\n🎯 *FORCA - Novo Jogo!*\n\n📝 ${progresso.join(' ')}\n\n💬 Chute uma letra: ${prefix}forca [letra]\n🔤 Ou chute a palavra: ${prefix}forca [palavra]\n💡 Ver dica: ${prefix}forca dica\n🏳️ Desistir: ${prefix}forca desistir`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 15233:
````javascript
forcaPath = pathz.join(__dirname, 'funcs', 'json', 'forca.json')
````

Linha 15234:
````javascript
palavrasForca = []
````

Linha 15236:
````javascript
forcaData = JSON.parse(fs.readFileSync(forcaPath, 'utf-8'))
````

Linha 15237:
````javascript
palavrasForca = forcaData.palavras || []
````

Linha 15240:
````javascript
palavrasForca = [
          { palavra: 'elefante', dica: 'Animal grande com tromba' },
          { palavra: 'computador', dica: 'Máquina eletrônica' },
            { palavra: 'chocolate', dica: 'Doce feito de cacau' }
          ]
````

Linha 15247:
````javascript
desenhoForca = [
          '```\n  ┌───┐\n  │   │\n      │\n      │\n      │\n══════╧══```',
          '```\n  ┌───┐\n  │   │\n  😮  │\n      │\n      │\n══════╧══```',
          '```\n  ┌───┐\n  │   │\n  😮  │\n  │   │\n      │\n══════╧══```',
          '```\n  ┌───┐\n  │   │\n  😮  │\n ─│   │\n      │\n══════╧══```',
          '```\n  ┌───┐\n  │   │\n  😮  │\n ─│─  │\n      │\n══════╧══```',
          '```\n  ┌───┐\n  │   │\n  😮  │\n ─│─  │\n /    │\n══════╧══```',
          '```\n  ┌───┐\n  │   │\n  😵  │\n ─│─  │\n / \\  │\n══════╧══```'
        ]
````

Linha 15259:
````javascript
forcaKey = isGroup ? from : sender
````

Linha 15263:
````javascript
game = global.forcaGames[forcaKey]
````

Linha 15269:
````javascript
game = global.forcaGames[forcaKey]
````

Linha 15270:
````javascript
chute = normalizar(args.join('').toLowerCase())
````

Linha 15288:
````javascript
letra = chute[0]
````

Linha 15327:
````javascript
palavra = global.forcaGames[forcaKey].palavra
````

Linha 15334:
````javascript
game = global.forcaGames[forcaKey]
````

Linha 15339:
````javascript
escolhida = palavrasForca[Math.floor(Math.random() * palavrasForca.length)]
````

Linha 15340:
````javascript
progresso = escolhida.palavra.split('').map(() => '_')
````



### Retorno de normalizar — [start/dados/src/utils/helpers.js:215](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:215>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 216:
````javascript
return '';
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(forcaPath, 'utf-8')
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
15258: se (!global.forcaGames)
15262: se (args[0] === 'dica' && global.forcaGames[forcaKey])
15268: se (global.forcaGames[forcaKey] && args.length > 0 && args[0] !== 'desistir' && args[0] !== 'dica')
15273: se (chute.length > 1)
15274: se (chute === normalizar(game.palavra))
15279: se (game.erros >= 6)
15290: se (game.letrasCorretas.includes(letra) || game.letrasErradas.includes(letra))
15296: se (palavraNorm.includes(letra))
15300: se (palavraNorm[i] === letra)
15306: se (!game.progresso.includes('_'))
15316: se (game.erros >= 6)
15326: se (args[0] === 'desistir' && global.forcaGames[forcaKey])
15333: se (global.forcaGames[forcaKey] && args.length === 0)
````

**Local:** [index.js:15230](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:15230>) até linha 15354.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'forca':
      case 'hangman': {
        // Carregar palavras do JSON
        const forcaPath = pathz.join(__dirname, 'funcs', 'json', 'forca.json');
        let palavrasForca = [];
        try {
          const forcaData = JSON.parse(fs.readFileSync(forcaPath, 'utf-8'));
          palavrasForca = forcaData.palavras || [];
        } catch (e) {
          console.error('Erro ao carregar forca.json:', e);
          palavrasForca = [
          { palavra: 'elefante', dica: 'Animal grande com tromba' },
          { palavra: 'computador', dica: 'Máquina eletrônica' },
            { palavra: 'chocolate', dica: 'Doce feito de cacau' }
          ];
        }

        const desenhoForca = [
          '```\n  ┌───┐\n  │   │\n      │\n      │\n      │\n══════╧══```',
          '```\n  ┌───┐\n  │   │\n  😮  │\n      │\n      │\n══════╧══```',
          '```\n  ┌───┐\n  │   │\n  😮  │\n  │   │\n      │\n══════╧══```',
          '```\n  ┌───┐\n  │   │\n  😮  │\n ─│   │\n      │\n══════╧══```',
          '```\n  ┌───┐\n  │   │\n  😮  │\n ─│─  │\n      │\n══════╧══```',
          '```\n  ┌───┐\n  │   │\n  😮  │\n ─│─  │\n /    │\n══════╧══```',
          '```\n  ┌───┐\n  │   │\n  😵  │\n ─│─  │\n / \\  │\n══════╧══```'
        ];

        // Estado dos jogos de forca ativos
        if (!global.forcaGames) global.forcaGames = {};
        const forcaKey = isGroup ? from : sender;

        // Mostrar dica
        if (args[0] === 'dica' && global.forcaGames[forcaKey]) {
          const game = global.forcaGames[forcaKey];
          return reply(`${desenhoForca[game.erros]}\n\n🎯 *FORCA*\n\n📝 ${game.progresso.join(' ')}\n\n💡 *Dica:* ${game.dica}\n❌ Letras erradas: ${game.letrasErradas.join(', ') || 'Nenhuma'}\n⚠️ Erros: ${game.erros}/6\n\n💬 Chute com: ${prefix}forca [letra]\n🔤 Ou chute a palavra: ${prefix}forca [palavra]`);
        }

        // Chutar letra ou palavra
        if (global.forcaGames[forcaKey] && args.length > 0 && args[0] !== 'desistir' && args[0] !== 'dica') {
          const game = global.forcaGames[forcaKey];
          const chute = normalizar(args.join('').toLowerCase());
          
          // Chutar palavra inteira
          if (chute.length > 1) {
            if (chute === normalizar(game.palavra)) {
              delete global.forcaGames[forcaKey];
              return reply(`🎉 *PARABÉNS!*\n\n✅ Você acertou a palavra!\n\n🏆 A palavra era: *${game.palavra.toUpperCase()}*`);
            } else {
              game.erros += 2;
              if (game.erros >= 6) {
                delete global.forcaGames[forcaKey];
                return reply(`${desenhoForca[6]}\n\n💀 *GAME OVER!*\n\n❌ A palavra era: *${game.palavra.toUpperCase()}*`);
              }
              return reply(`${desenhoForca[game.erros]}\n\n❌ Palavra errada! (+2 erros)\n\n📝 ${game.progresso.join(' ')}\n\n❌ Letras erradas: ${game.letrasErradas.join(', ') || 'Nenhuma'}\n⚠️ Erros: ${game.erros}/6\n\n💡 Use ${prefix}forca dica para ver a dica`);
            }
          }
          
          // Chutar letra
          const letra = chute[0];
          
          if (game.letrasCorretas.includes(letra) || game.letrasErradas.includes(letra)) {
            return reply(`⚠️ Você já chutou a letra "${letra.toUpperCase()}"!\n\n📝 ${game.progresso.join(' ')}\n\n❌ Letras erradas: ${game.letrasErradas.join(', ') || 'Nenhuma'}\n\n💡 Use ${prefix}forca dica para ver a dica`);
          }
          
          const palavraNorm = normalizar(game.palavra.toLowerCase());
          
          if (palavraNorm.includes(letra)) {
            game.letrasCorretas.push(letra);
            // Atualizar progresso
            for (let i = 0; i < palavraNorm.length; i++) {
              if (palavraNorm[i] === letra) {
                game.progresso[i] = game.palavra[i].toUpperCase();
              }
            }
            
            // Verificar vitória
            if (!game.progresso.includes('_')) {
              delete global.forcaGames[forcaKey];
              return reply(`🎉 *PARABÉNS!*\n\n📝 ${game.progresso.join(' ')}\n\n✅ Vocês descobriram a palavra!\n🏆 *${game.palavra.toUpperCase()}*`);
            }
            
            return reply(`${desenhoForca[game.erros]}\n\n✅ Letra "${letra.toUpperCase()}" correta!\n\n📝 ${game.progresso.join(' ')}\n\n❌ Letras erradas: ${game.letrasErradas.join(', ') || 'Nenhuma'}\n⚠️ Erros: ${game.erros}/6\n\n💡 Use ${prefix}forca dica para ver a dica`);
          } else {
            game.letrasErradas.push(letra.toUpperCase());
            game.erros++;
            
            if (game.erros >= 6) {
              delete global.forcaGames[forcaKey];
              return reply(`${desenhoForca[6]}\n\n💀 *GAME OVER!*\n\n❌ A palavra era: *${game.palavra.toUpperCase()}*`);
            }
            
            return reply(`${desenhoForca[game.erros]}\n\n❌ Letra "${letra.toUpperCase()}" errada!\n\n📝 ${game.progresso.join(' ')}\n\n❌ Letras erradas: ${game.letrasErradas.join(', ')}\n⚠️ Erros: ${game.erros}/6\n\n💡 Use ${prefix}forca dica para ver a dica`);
          }
        }

        // Desistir
        if (args[0] === 'desistir' && global.forcaGames[forcaKey]) {
          const palavra = global.forcaGames[forcaKey].palavra;
          delete global.forcaGames[forcaKey];
          return reply(`🏳️ Vocês desistiram!\n\nA palavra era: *${palavra.toUpperCase()}*`);
        }

        // Jogo ativo
        if (global.forcaGames[forcaKey] && args.length === 0) {
          const game = global.forcaGames[forcaKey];
          return reply(`${desenhoForca[game.erros]}\n\n🎯 *FORCA*\n\n📝 ${game.progresso.join(' ')}\n\n❌ Letras erradas: ${game.letrasErradas.join(', ') || 'Nenhuma'}\n⚠️ Erros: ${game.erros}/6\n\n💬 Chute com: ${prefix}forca [letra]\n🔤 Ou chute a palavra: ${prefix}forca [palavra]\n💡 Ver dica: ${prefix}forca dica\n🏳️ Desistir: ${prefix}forca desistir`);
        }

        // Novo jogo
        const escolhida = palavrasForca[Math.floor(Math.random() * palavrasForca.length)];
        const progresso = escolhida.palavra.split('').map(() => '_');
        
        global.forcaGames[forcaKey] = {
          palavra: escolhida.palavra,
          dica: escolhida.dica,
          progresso: progresso,
          letrasCorretas: [],
          letrasErradas: [],
          erros: 0,
          iniciado: Date.now()
        };

        await reply(`${desenhoForca[0]}\n\n🎯 *FORCA - Novo Jogo!*\n\n📝 ${progresso.join(' ')}\n\n💬 Chute uma letra: ${prefix}forca [letra]\n🔤 Ou chute a palavra: ${prefix}forca [palavra]\n💡 Ver dica: ${prefix}forca dica\n🏳️ Desistir: ${prefix}forca desistir`);
        break;
      }
````

### Funções vinculadas

- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`pathz.join`, `JSON.parse`, `fs.readFileSync`, `console.error`, `game.progresso.join`, `game.letrasErradas.join`, `args.join('').toLowerCase`, `args.join`, `game.palavra.toUpperCase`, `game.letrasCorretas.includes`, `game.letrasErradas.includes`, `letra.toUpperCase`, `game.palavra.toLowerCase`, `palavraNorm.includes`, `game.letrasCorretas.push`, `game.palavra[i].toUpperCase`, `game.progresso.includes`, `game.letrasErradas.push`, `palavra.toUpperCase`, `Math.floor`, `Math.random`, `escolhida.palavra.split('').map`, `escolhida.palavra.split`, `Date.now`, `progresso.join`


# C0195 — !digitar

---
**Comando(s):** `!digitar` / `!typing` / `!digitacao`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:15362 — `reply`:

````javascript
reply('⚡ Este jogo só funciona em grupos!')
````

Envio em index.js:15390 — `reply`:

````javascript
reply('⚠️ Já existe um desafio pendente neste grupo!')
````

Envio em index.js:15401 — `reply`:

````javascript
reply(`⚡ *DESAFIO DE DIGITAÇÃO*\n\n@${sender.split('@')[0]} desafiou @${menc_os2.split('@')[0]} para uma corrida de digitação!\n\n💡 O desafiado deve usar: ${prefix}digitar aceitar\n⏱️ O desafio expira em 60 segundos.`, { mentions: [sender, menc_os2] })
````

Envio em index.js:15409 — `reply`:

````javascript
reply('❌ Não há desafio pendente para você aceitar!')
````

Envio em index.js:15413 — `reply`:

````javascript
reply('❌ Este desafio não é para você!')
````

Envio em index.js:15417 — `reply`:

````javascript
reply('❌ Este desafio já foi aceito ou expirado!')
````

Envio em index.js:15423 — `reply`:

````javascript
reply('⏰ O desafio expirou!')
````

Envio em index.js:15448 — `reply`:

````javascript
reply(`⚡ *CORRIDA DE DIGITAÇÃO INICIADA!*\n\n📝 *Digite exatamente esta frase:*\n\n"${fraseEscolhida}"\n\n⏱️ Quem digitar primeiro e corretamente vence!\n\n💡 Digite: ${prefix}digitar ${fraseEscolhida}`, { mentions: [challenge.challenger, challenge.challenged] })
````

Envio em index.js:15451 — `reply`:

````javascript
reply(`✅ Desafio aceito! A frase será enviada em ${delay/1000} segundos... ⏱️`, { mentions: [challenge.challenger] })
````

Envio em index.js:15467 — `reply`:

````javascript
reply(`⏱️ Muito rápido! Aguarde pelo menos ${(tempoMinimo - tempoDecorrido) / 1000} segundos antes de responder.\n\n⚠️ Isso previne cópia e cola!`)
````

Envio em index.js:15472 — `reply`:

````javascript
reply('⚠️ Você já respondeu! Aguarde o resultado.')
````

Envio em index.js:15538 — `reply`:

````javascript
reply(resultadoMsg, { mentions: [game.challenger, game.challenged] })
````

Envio em index.js:15541 — `reply`:

````javascript
reply(`✅ Resposta recebida! Aguardando o oponente...`)
````

Envio em index.js:15548 — `reply`:

````javascript
reply(`⚡ *CORRIDA DE DIGITAÇÃO*\n\n💡 *Como jogar:*\n\n1️⃣ Desafie alguém:\n${prefix}digitar @usuario\n\n2️⃣ O desafiado aceita:\n${prefix}digitar aceitar\n\n3️⃣ Digite a frase exatamente como aparecer!\n\n🏆 Quem digitar primeiro e corretamente vence!\n\n⚠️ Proteção anti-cópia: mínimo de 3 segundos`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 15365:
````javascript
digitacaoPath = pathz.join(__dirname, 'funcs', 'json', 'digitacao.json')
````

Linha 15366:
````javascript
frasesDigitacao = []
````

Linha 15368:
````javascript
digitacaoData = JSON.parse(fs.readFileSync(digitacaoPath, 'utf-8'))
````

Linha 15369:
````javascript
frasesDigitacao = digitacaoData.frases || []
````

Linha 15372:
````javascript
frasesDigitacao = ['A tecnologia está mudando o mundo rapidamente']
````

Linha 15427:
````javascript
fraseEscolhida = frasesDigitacao[Math.floor(Math.random() * frasesDigitacao.length)]
````

Linha 15434:
````javascript
delay = 2000
````

Linha 15459:
````javascript
resposta = normalizar(q.toLowerCase())
````

Linha 15460:
````javascript
fraseEsperada = game.fraseNormalizada
````

Linha 15463:
````javascript
tempoDecorrido = Date.now() - game.iniciado
````

Linha 15464:
````javascript
tempoMinimo = 3000
````

Linha 15476:
````javascript
acertou = resposta === fraseEsperada
````

Linha 15489:
````javascript
challengerResult = game.resultados[game.challenger]
````

Linha 15490:
````javascript
challengedResult = game.resultados[game.challenged]
````

Linha 15492:
````javascript
vencedor = null
````

Linha 15493:
````javascript
perdedor = null
````

Linha 15498:
````javascript
vencedor = game.challenger
````

Linha 15499:
````javascript
perdedor = game.challenged
````

Linha 15501:
````javascript
vencedor = game.challenged
````

Linha 15502:
````javascript
perdedor = game.challenger
````

Linha 15505:
````javascript
vencedor = game.challenger
````

Linha 15506:
````javascript
perdedor = game.challenged
````

Linha 15508:
````javascript
vencedor = game.challenged
````

Linha 15509:
````javascript
perdedor = game.challenger
````

Linha 15512:
````javascript
resultadoMsg = `⚡ *RESULTADO DA CORRIDA*\n\n`
````

Linha 15513:
````javascript
resultadoMsg += `📝 Frase: "${game.frase}"\n\n`
````

Linha 15516:
````javascript
vencedorResult = game.resultados[vencedor]
````

Linha 15517:
````javascript
perdedorResult = game.resultados[perdedor]
````

Linha 15519:
````javascript
resultadoMsg += `🏆 *VENCEDOR:* @${vencedor.split('@')[0]}\n`
````

Linha 15520:
````javascript
resultadoMsg += `⏱️ Tempo: ${(vencedorResult.tempo / 1000).toFixed(2)}s\n\n`
````

Linha 15521:
````javascript
resultadoMsg += `😔 *PERDEDOR:* @${perdedor.split('@')[0]}\n`
````

Linha 15522:
````javascript
resultadoMsg += `⏱️ Tempo: ${(perdedorResult.tempo / 1000).toFixed(2)}s`
````

Linha 15525:
````javascript
resultadoMsg += `\n❌ Resposta incorreta!`
````

Linha 15528:
````javascript
resultadoMsg += `😔 *EMPATE!*\n\n`
````

Linha 15529:
````javascript
resultadoMsg += `Nenhum dos dois acertou a frase corretamente.\n\n`
````

Linha 15530:
````javascript
resultadoMsg += `@${game.challenger.split('@')[0]}: ${challengerResult.acertou ? '✅' : '❌'} ${(challengerResult.tempo / 1000).toFixed(2)}s\n`
````

Linha 15531:
````javascript
resultadoMsg += `@${game.challenged.split('@')[0]}: ${challengedResult.acertou ? '✅' : '❌'} ${(challengedResult.tempo / 1000).toFixed(2)}s`
````



### Retorno de normalizar — [start/dados/src/utils/helpers.js:215](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:215>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 216:
````javascript
return '';
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(digitacaoPath, 'utf-8')
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
15362: se (!isGroup)
15376: se (!global.digitacaoChallenges)
15377: se (!global.digitacaoGames)
15382: se (menc_os2 && menc_os2 !== sender)
15384: se (global.digitacaoChallenges[challengeKey] && Date.now() - global.digitacaoChallenges[challengeKey].created > 60000)
15389: se (global.digitacaoChallenges[challengeKey])
15405: se (args[0]?.toLowerCase() === 'aceitar' || args[0]?.toLowerCase() === 'aceitar')
15408: se (!challenge)
15412: se (challenge.challenged !== sender)
15416: se (challenge.status !== 'pending')
15421: se (Date.now() - challenge.created > 60000)
15455: se (global.digitacaoGames)
15458: se (game.status === 'active' && (game.challenger === sender || game.challenged === sender))
15466: se (tempoDecorrido < tempoMinimo)
15471: se (game.resultados[sender])
15486: se (game.resultados[game.challenger] && game.resultados[game.challenged])
15495: se (challengerResult.acertou && challengedResult.acertou)
15497: se (challengerResult.tempo < challengedResult.tempo)
15504: se (challengerResult.acertou)
15507: se (challengedResult.acertou)
15515: se (vencedor)
15524: se (!perdedorResult.acertou)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
15434: delay = 2000
15436: setTimeout — intervalo: delay
````
Barreiras locais de papel/contexto:

index.js:15362
````javascript
if (!isGroup) return reply('⚡ Este jogo só funciona em grupos!');
````

**Local:** [index.js:15359](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:15359>) até linha 15549.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'digitar':
      case 'typing':
      case 'digitacao': {
        if (!isGroup) return reply('⚡ Este jogo só funciona em grupos!');

        // Carregar frases do JSON
        const digitacaoPath = pathz.join(__dirname, 'funcs', 'json', 'digitacao.json');
        let frasesDigitacao = [];
        try {
          const digitacaoData = JSON.parse(fs.readFileSync(digitacaoPath, 'utf-8'));
          frasesDigitacao = digitacaoData.frases || [];
        } catch (e) {
          console.error('Erro ao carregar digitacao.json:', e);
          frasesDigitacao = ['A tecnologia está mudando o mundo rapidamente'];
        }

        // Estado dos desafios de digitação
        if (!global.digitacaoChallenges) global.digitacaoChallenges = {};
        if (!global.digitacaoGames) global.digitacaoGames = {};

        const challengeKey = isGroup ? from : sender;

        // Desafiar alguém
        if (menc_os2 && menc_os2 !== sender) {
          // Limpar desafios expirados (60 segundos)
          if (global.digitacaoChallenges[challengeKey] && Date.now() - global.digitacaoChallenges[challengeKey].created > 60000) {
            delete global.digitacaoChallenges[challengeKey];
          }
          
          // Verificar se já existe desafio pendente
          if (global.digitacaoChallenges[challengeKey]) {
            return reply('⚠️ Já existe um desafio pendente neste grupo!');
          }

          // Criar desafio
          global.digitacaoChallenges[challengeKey] = {
            challenger: sender,
            challenged: menc_os2,
            status: 'pending',
            created: Date.now()
          };

          return reply(`⚡ *DESAFIO DE DIGITAÇÃO*\n\n@${sender.split('@')[0]} desafiou @${menc_os2.split('@')[0]} para uma corrida de digitação!\n\n💡 O desafiado deve usar: ${prefix}digitar aceitar\n⏱️ O desafio expira em 60 segundos.`, { mentions: [sender, menc_os2] });
        }

        // Aceitar desafio
        if (args[0]?.toLowerCase() === 'aceitar' || args[0]?.toLowerCase() === 'aceitar') {
          const challenge = global.digitacaoChallenges[challengeKey];
          
          if (!challenge) {
            return reply('❌ Não há desafio pendente para você aceitar!');
          }

          if (challenge.challenged !== sender) {
            return reply('❌ Este desafio não é para você!');
          }

          if (challenge.status !== 'pending') {
            return reply('❌ Este desafio já foi aceito ou expirado!');
          }

          // Verificar expiração (60 segundos)
          if (Date.now() - challenge.created > 60000) {
            delete global.digitacaoChallenges[challengeKey];
            return reply('⏰ O desafio expirou!');
          }

          // Iniciar jogo
          const fraseEscolhida = frasesDigitacao[Math.floor(Math.random() * frasesDigitacao.length)];
          const gameId = `game_${Date.now()}`;
          
          challenge.status = 'accepted';
          challenge.gameId = gameId;

          // Enviar frase para ambos (com delay mínimo para evitar copy/paste)
          const delay = 2000; // 2 segundos de delay
          
          setTimeout(async () => {
            // Iniciar o jogo quando a frase for enviada
            global.digitacaoGames[gameId] = {
              challenger: challenge.challenger,
              challenged: challenge.challenged,
              frase: fraseEscolhida,
              fraseNormalizada: normalizar(fraseEscolhida.toLowerCase()),
              status: 'active',
              iniciado: Date.now(), // Timer começa quando frase é enviada
              resultados: {}
            };
            
            await reply(`⚡ *CORRIDA DE DIGITAÇÃO INICIADA!*\n\n📝 *Digite exatamente esta frase:*\n\n"${fraseEscolhida}"\n\n⏱️ Quem digitar primeiro e corretamente vence!\n\n💡 Digite: ${prefix}digitar ${fraseEscolhida}`, { mentions: [challenge.challenger, challenge.challenged] });
          }, delay);

          return reply(`✅ Desafio aceito! A frase será enviada em ${delay/1000} segundos... ⏱️`, { mentions: [challenge.challenger] });
        }

        // Verificar resposta (digitação)
        if (global.digitacaoGames) {
          // Procurar jogo ativo onde o jogador participa
          for (const [gameId, game] of Object.entries(global.digitacaoGames)) {
            if (game.status === 'active' && (game.challenger === sender || game.challenged === sender)) {
              const resposta = normalizar(q.toLowerCase());
              const fraseEsperada = game.fraseNormalizada;
              
              // Verificar tempo mínimo (proteção anti-copy/paste) - 3 segundos
              const tempoDecorrido = Date.now() - game.iniciado;
              const tempoMinimo = 3000; // 3 segundos
              
              if (tempoDecorrido < tempoMinimo) {
                return reply(`⏱️ Muito rápido! Aguarde pelo menos ${(tempoMinimo - tempoDecorrido) / 1000} segundos antes de responder.\n\n⚠️ Isso previne cópia e cola!`);
              }

              // Verificar se já respondeu
              if (game.resultados[sender]) {
                return reply('⚠️ Você já respondeu! Aguarde o resultado.');
              }

              // Verificar se acertou
              const acertou = resposta === fraseEsperada;
              const tempoResposta = Date.now() - game.iniciado;
              
              game.resultados[sender] = {
                acertou: acertou,
                tempo: tempoResposta,
                resposta: q
              };

              // Verificar se ambos responderam
              if (game.resultados[game.challenger] && game.resultados[game.challenged]) {
                game.status = 'finished';
                
                const challengerResult = game.resultados[game.challenger];
                const challengedResult = game.resultados[game.challenged];
                
                let vencedor = null;
                let perdedor = null;
                
                if (challengerResult.acertou && challengedResult.acertou) {
                  // Ambos acertaram, quem foi mais rápido?
                  if (challengerResult.tempo < challengedResult.tempo) {
                    vencedor = game.challenger;
                    perdedor = game.challenged;
                  } else {
                    vencedor = game.challenged;
                    perdedor = game.challenger;
                  }
                } else if (challengerResult.acertou) {
                  vencedor = game.challenger;
                  perdedor = game.challenged;
                } else if (challengedResult.acertou) {
                  vencedor = game.challenged;
                  perdedor = game.challenger;
                }

                let resultadoMsg = `⚡ *RESULTADO DA CORRIDA*\n\n`;
                resultadoMsg += `📝 Frase: "${game.frase}"\n\n`;
                
                if (vencedor) {
                  const vencedorResult = game.resultados[vencedor];
                  const perdedorResult = game.resultados[perdedor];
                  
                  resultadoMsg += `🏆 *VENCEDOR:* @${vencedor.split('@')[0]}\n`;
                  resultadoMsg += `⏱️ Tempo: ${(vencedorResult.tempo / 1000).toFixed(2)}s\n\n`;
                  resultadoMsg += `😔 *PERDEDOR:* @${perdedor.split('@')[0]}\n`;
                  resultadoMsg += `⏱️ Tempo: ${(perdedorResult.tempo / 1000).toFixed(2)}s`;
                  
                  if (!perdedorResult.acertou) {
                    resultadoMsg += `\n❌ Resposta incorreta!`;
                  }
                } else {
                  resultadoMsg += `😔 *EMPATE!*\n\n`;
                  resultadoMsg += `Nenhum dos dois acertou a frase corretamente.\n\n`;
                  resultadoMsg += `@${game.challenger.split('@')[0]}: ${challengerResult.acertou ? '✅' : '❌'} ${(challengerResult.tempo / 1000).toFixed(2)}s\n`;
                  resultadoMsg += `@${game.challenged.split('@')[0]}: ${challengedResult.acertou ? '✅' : '❌'} ${(challengedResult.tempo / 1000).toFixed(2)}s`;
                }

                // Limpar desafio e jogo
                delete global.digitacaoChallenges[challengeKey];
                delete global.digitacaoGames[gameId];

                return reply(resultadoMsg, { mentions: [game.challenger, game.challenged] });
              } else {
                // Ainda aguardando outro jogador
                return reply(`✅ Resposta recebida! Aguardando o oponente...`);
              }
            }
          }
        }

        // Mostrar ajuda
        return reply(`⚡ *CORRIDA DE DIGITAÇÃO*\n\n💡 *Como jogar:*\n\n1️⃣ Desafie alguém:\n${prefix}digitar @usuario\n\n2️⃣ O desafiado aceita:\n${prefix}digitar aceitar\n\n3️⃣ Digite a frase exatamente como aparecer!\n\n🏆 Quem digitar primeiro e corretamente vence!\n\n⚠️ Proteção anti-cópia: mínimo de 3 segundos`);
      }
````

### Funções vinculadas

- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`pathz.join`, `JSON.parse`, `fs.readFileSync`, `console.error`, `Date.now`, `sender.split`, `menc_os2.split`, `args[0]?.toLowerCase`, `Math.floor`, `Math.random`, `setTimeout`, `fraseEscolhida.toLowerCase`, `Object.entries`, `q.toLowerCase`, `vencedor.split`, `(vencedorResult.tempo / 1000).toFixed`, `perdedor.split`, `(perdedorResult.tempo / 1000).toFixed`, `game.challenger.split`, `(challengerResult.tempo / 1000).toFixed`, `game.challenged.split`, `(challengedResult.tempo / 1000).toFixed`


# C0196 — !batalhanaval

---
**Comando(s):** `!batalhanaval` / `!batalha` / `!naval`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:15557 — `reply`:

````javascript
reply('🚢 Este jogo só funciona em grupos!')
````

Envio em index.js:15681 — `reply`:

````javascript
reply('⚠️ Já existe um jogo ou desafio pendente neste grupo!')
````

Envio em index.js:15691 — `reply`:

````javascript
reply(`🚢 *DESAFIO DE BATALHA NAVAL*\n\n@${sender.split('@')[0]} desafiou @${menc_os2.split('@')[0]} para uma batalha naval!\n\n💡 O desafiado deve usar: ${prefix}batalhanaval aceitar\n⏱️ O desafio expira em 60 segundos.`, { mentions: [sender, menc_os2] })
````

Envio em index.js:15699 — `reply`:

````javascript
reply('❌ Não há desafio pendente para você aceitar!')
````

Envio em index.js:15704 — `reply`:

````javascript
reply('⏰ O desafio expirou!')
````

Envio em index.js:15733 — `reply`:

````javascript
reply(`🚢 *BATALHA NAVAL INICIADA!*\n\n@${challenge.challenger.split('@')[0]} vs @${challenge.challenged.split('@')[0]}\n\n🎯 É a vez de @${challenge.challenger.split('@')[0]} atirar!\n\n💡 Use: ${prefix}batalhanaval [coordenada]\n📌 Exemplo: ${prefix}batalhanaval A5`, { mentions: [challenge.challenger, challenge.challenged] })
````

Envio em index.js:15741 — `reply`:

````javascript
reply('❌ Este jogo já terminou!')
````

Envio em index.js:15746 — `reply`:

````javascript
reply('⏳ Não é sua vez! Aguarde o oponente.')
````

Envio em index.js:15751 — `reply`:

````javascript
reply(`❌ Coordenada inválida! Use formato: A1, B5, J10, etc.\n\n💡 Exemplo: ${prefix}batalhanaval A5`)
````

Envio em index.js:15773 — `reply`:

````javascript
reply('⚠️ Você já atirou nesta coordenada!')
````

Envio em index.js:15849 — `reply`:

````javascript
reply(msgVitoria, { mentions: [jogadorAtual, oponente] })
````

Envio em index.js:15884 — `reply`:

````javascript
reply(resposta, { mentions: [jogadorAtual, oponente] })
````

Envio em index.js:15917 — `reply`:

````javascript
reply(status, { mentions: [game.jogador1, game.jogador2] })
````

Envio em index.js:15921 — `reply`:

````javascript
reply(`🚢 *BATALHA NAVAL*\n\n💡 *Como jogar:*\n\n1️⃣ Desafie alguém:\n${prefix}batalhanaval @usuario\n\n2️⃣ O desafiado aceita:\n${prefix}batalhanaval aceitar\n\n3️⃣ Atire em coordenadas:\n${prefix}batalhanaval A5\n\n🎯 Objetivo: Afundar todos os navios do oponente!\n\n📌 Coordenadas: A-J (colunas) e 1-10 (linhas)\n💥 = Acerto | ❌ = Água`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 15560:
````javascript
navalPath = pathz.join(__dirname, 'funcs', 'json', 'batalhanaval.json')
````

Linha 15561:
````javascript
configNaval = {
          tamanhoTabuleiro: 10,
          navios: [
            { nome: "Porta-aviões", tamanho: 5, quantidade: 1 },
            { nome: "Encouraçado", tamanho: 4, quantidade: 1 },
            { nome: "Cruzador", tamanho: 3, quantidade: 2 },
            { nome: "Destroyer", tamanho: 2, quantidade: 2 },
            { nome: "Submarino", tamanho: 1, quantidade: 2 }
          ]
        }
````

Linha 15572:
````javascript
navalData = JSON.parse(fs.readFileSync(navalPath, 'utf-8'))
````

Linha 15573:
````javascript
configNaval = { ...configNaval, ...navalData.config }
````

Linha 15582:
````javascript
gameKey = isGroup ? from : sender
````

Linha 15585:
````javascript
criarTabuleiro = (tamanho) => {
          return Array(tamanho).fill(null).map(() => Array(tamanho).fill('🌊'));
        }
````

Linha 15590:
````javascript
posicionarNavios = (tabuleiro, navios) => {
          const tamanho = tabuleiro.length;
          const naviosPosicionados = [];
          
          for (const navio of navios) {
            for (let qtd = 0; qtd < navio.quantidade; qtd++) {
              let posicionado = false;
              let tentativas = 0;
              
              while (!posicionado && tentativas < 100) {
                tentativas++;
                const horizontal = Math.random() < 0.5;
                const linha = Math.floor(Math.random() * tamanho);
                const coluna = Math.floor(Math.random() * tamanho);
                
                // Verificar se cabe
                let cabe = true;
                const posicoes = [];
                
                for (let i = 0; i < navio.tamanho; i++) {
                  const l = horizontal ? linha : linha + i;
                  const c = horizontal ? coluna + i : coluna;
                  
                  if (l >= tamanho || c >= tamanho || tabuleiro[l][c] !== '🌊') {
                    cabe = false;
                    break;
                  }
                  posicoes.push({ linha: l, coluna: c });
                }
                
                if (cabe) {
                  posicoes.forEach(pos => {
                    tabuleiro[pos.linha][pos.coluna] = '🚢';
                  });
                  naviosPosicionados.push({
                    nome: navio.nome,
                    tamanho: navio.tamanho,
                    posicoes: posicoes,
                    acertos: 0
                  });
                  posicionado = true;
                }
              }
            }
          }
          
          return naviosPosicionados;
        }
````

Linha 15591:
````javascript
tamanho = tabuleiro.length
````

Linha 15592:
````javascript
naviosPosicionados = []
````

Linha 15595:
````javascript
qtd = 0
````

Linha 15596:
````javascript
posicionado = false
````

Linha 15597:
````javascript
tentativas = 0
````

Linha 15601:
````javascript
horizontal = Math.random() < 0.5
````

Linha 15602:
````javascript
linha = Math.floor(Math.random() * tamanho)
````

Linha 15603:
````javascript
coluna = Math.floor(Math.random() * tamanho)
````

Linha 15606:
````javascript
cabe = true
````

Linha 15607:
````javascript
posicoes = []
````

Linha 15609:
````javascript
i = 0
````

Linha 15610:
````javascript
l = horizontal ? linha : linha + i
````

Linha 15611:
````javascript
c = horizontal ? coluna + i : coluna
````

Linha 15614:
````javascript
cabe = false
````

Linha 15630:
````javascript
posicionado = true
````

Linha 15640:
````javascript
parseCoordenada = (coord) => {
          const match = coord.match(/^([A-J])(\d+)$/i);
          if (!match) return null;
          const coluna = match[1].toUpperCase().charCodeAt(0) - 65;
          const linha = parseInt(match[2]) - 1;
          if (linha < 0 || linha >= 10 || coluna < 0 || coluna >= 10) return null;
          return { linha, coluna };
        }
````

Linha 15641:
````javascript
match = coord.match(/^([A-J])(\d+)$/i)
````

Linha 15643:
````javascript
coluna = match[1].toUpperCase().charCodeAt(0) - 65
````

Linha 15644:
````javascript
linha = parseInt(match[2]) - 1
````

Linha 15650:
````javascript
formatarTabuleiro = (tabuleiro, mostrarNavios = false) => {
          let resultado = '   A B C D E F G H I J\n';
          for (let i = 0; i < tabuleiro.length; i++) {
            resultado += `${(i + 1).toString().padStart(2)} `;
            for (let j = 0; j < tabuleiro[i].length; j++) {
              const celula = tabuleiro[i][j];
              if (celula === '🌊') resultado += '🌊';
              else if (celula === '🚢' && !mostrarNavios) resultado += '🌊';
              else if (celula === '💥') resultado += '💥';
              else if (celula === '❌') resultado += '❌';
              else resultado += celula;
              resultado += ' ';
            }
            resultado += '\n';
          }
          return resultado;
        }
````

Linha 15651:
````javascript
resultado = '   A B C D E F G H I J\n'
````

Linha 15652:
````javascript
i = 0
````

Linha 15653:
````javascript
resultado += `${(i + 1).toString().padStart(2)} `
````

Linha 15654:
````javascript
j = 0
````

Linha 15655:
````javascript
celula = tabuleiro[i][j]
````

Linha 15656:
````javascript
resultado += '🌊'
````

Linha 15657:
````javascript
resultado += '🌊'
````

Linha 15658:
````javascript
resultado += '💥'
````

Linha 15659:
````javascript
resultado += '❌'
````

Linha 15660:
````javascript
resultado += celula
````

Linha 15661:
````javascript
resultado += ' '
````

Linha 15663:
````javascript
resultado += '\n'
````

Linha 15696:
````javascript
challenge = global.navalChallenges[gameKey]
````

Linha 15708:
````javascript
tabuleiro1 = criarTabuleiro(configNaval.tamanhoTabuleiro)
````

Linha 15709:
````javascript
tabuleiro2 = criarTabuleiro(configNaval.tamanhoTabuleiro)
````

Linha 15710:
````javascript
navios1 = posicionarNavios(tabuleiro1, configNaval.navios)
````

Linha 15711:
````javascript
navios2 = posicionarNavios(tabuleiro2, configNaval.navios)
````

Linha 15714:
````javascript
tiros1 = criarTabuleiro(configNaval.tamanhoTabuleiro)
````

Linha 15715:
````javascript
tiros2 = criarTabuleiro(configNaval.tamanhoTabuleiro)
````

Linha 15738:
````javascript
game = global.navalGames[gameKey]
````

Linha 15749:
````javascript
coordenada = parseCoordenada(args[0].toUpperCase())
````

Linha 15758:
````javascript
tabuleiroAlvo = game.tabuleiro2
````

Linha 15759:
````javascript
tirosJogador = game.tiros1
````

Linha 15760:
````javascript
naviosAlvo = game.navios2
````

Linha 15761:
````javascript
jogadorAtual = game.jogador1
````

Linha 15762:
````javascript
oponente = game.jogador2
````

Linha 15764:
````javascript
tabuleiroAlvo = game.tabuleiro1
````

Linha 15765:
````javascript
tirosJogador = game.tiros2
````

Linha 15766:
````javascript
naviosAlvo = game.navios1
````

Linha 15767:
````javascript
jogadorAtual = game.jogador2
````

Linha 15768:
````javascript
oponente = game.jogador1
````

Linha 15777:
````javascript
celula = tabuleiroAlvo[coordenada.linha][coordenada.coluna]
````

Linha 15778:
````javascript
resultado = ''
````

Linha 15780:
````javascript
navioAfundado = null
````

Linha 15789:
````javascript
navioAtingido = null
````

Linha 15794:
````javascript
navioAtingido = navio
````

Linha 15796:
````javascript
navioAfundado = navio
````

Linha 15803:
````javascript
resultado = '💥 *ACERTOU E AFUNDOU!*'
````

Linha 15805:
````javascript
faltam = navioAtingido.tamanho - navioAtingido.acertos
````

Linha 15806:
````javascript
resultado = `💥 *ACERTOU!*\n🚢 Navio de ${navioAtingido.tamanho} partes\n✅ Acertou: ${navioAtingido.acertos}/${navioAtingido.tamanho}\n🎯 Faltam: ${faltam} parte${faltam > 1 ? 's' : ''}`
````

Linha 15819:
````javascript
resultado += `\n➡️ Direção: HORIZONTAL`
````

Linha 15821:
````javascript
resultado += `\n⬇️ Direção: VERTICAL`
````

Linha 15826:
````javascript
resultado = '💥 *ACERTOU!*'
````

Linha 15832:
````javascript
resultado = '❌ *ÁGUA!*'
````

Linha 15842:
````javascript
msgVitoria = `🏆 *VITÓRIA!*\n\n`
````

Linha 15843:
````javascript
msgVitoria += `@${jogadorAtual.split('@')[0]} venceu a batalha naval!\n\n`
````

Linha 15844:
````javascript
msgVitoria += `🎯 Último tiro: ${args[0].toUpperCase()} - ${resultado}\n`
````

Linha 15846:
````javascript
msgVitoria += `🚢 Afundou: ${navioAfundado.nome}\n`
````

Linha 15853:
````javascript
resposta = `${resultado}\n\n`
````

Linha 15854:
````javascript
resposta += `🎯 Coordenada: ${args[0].toUpperCase()}\n`
````

Linha 15857:
````javascript
resposta += `\n🚢 *${navioAfundado.nome} AFUNDADO!*\n`
````

Linha 15861:
````javascript
naviosAfundados = naviosAlvo.filter(n => n.acertos === n.tamanho)
````

Linha 15862:
````javascript
naviosAtingidos = naviosAlvo.filter(n => n.acertos > 0 && n.acertos < n.tamanho)
````

Linha 15863:
````javascript
naviosIntactos = naviosAlvo.filter(n => n.acertos === 0)
````

Linha 15865:
````javascript
resposta += `\n📋 *Status da frota inimiga:*\n`
````

Linha 15866:
````javascript
resposta += `💀 Afundados: ${naviosAfundados.length}/${naviosAlvo.length}`
````

Linha 15868:
````javascript
resposta += ` (${naviosAfundados.map(n => n.nome).join(', ')})`
````

Linha 15870:
````javascript
resposta += `\n🔥 Atingidos: ${naviosAtingidos.length}`
````

Linha 15872:
````javascript
resposta += ` (${naviosAtingidos.map(n => `${n.nome} ${n.acertos}/${n.tamanho}`).join(', ')})`
````

Linha 15874:
````javascript
resposta += `\n🌊 Intactos: ${naviosIntactos.length}\n`
````

Linha 15880:
````javascript
resposta += `\n📊 *Seu tabuleiro de tiros:*\n\`\`\`${formatarTabuleiro(tirosJogador)}\`\`\`\n\n`
````

Linha 15881:
````javascript
resposta += `⏭️ Agora é a vez de @${oponente.split('@')[0]}!\n`
````

Linha 15882:
````javascript
resposta += `💡 Use: ${prefix}batalhanaval [coordenada]`
````

Linha 15889:
````javascript
game = global.navalGames[gameKey]
````

Linha 15890:
````javascript
isJogador1 = sender === game.jogador1
````

Linha 15891:
````javascript
tirosJogador = isJogador1 ? game.tiros1 : game.tiros2
````

Linha 15892:
````javascript
naviosAlvoStatus = isJogador1 ? game.navios2 : game.navios1
````

Linha 15895:
````javascript
naviosAfundadosStatus = naviosAlvoStatus.filter(n => n.acertos === n.tamanho)
````

Linha 15896:
````javascript
naviosAtingidosStatus = naviosAlvoStatus.filter(n => n.acertos > 0 && n.acertos < n.tamanho)
````

Linha 15897:
````javascript
naviosIntactosStatus = naviosAlvoStatus.filter(n => n.acertos === 0)
````

Linha 15899:
````javascript
status = `🚢 *BATALHA NAVAL*\n\n`
````

Linha 15900:
````javascript
status += `@${game.jogador1.split('@')[0]} vs @${game.jogador2.split('@')[0]}\n\n`
````

Linha 15901:
````javascript
status += `🎯 Turno: @${game.turno.split('@')[0]}\n\n`
````

Linha 15903:
````javascript
status += `📋 *Frota inimiga:*\n`
````

Linha 15904:
````javascript
status += `💀 Afundados: ${naviosAfundadosStatus.length}/${naviosAlvoStatus.length}`
````

Linha 15906:
````javascript
status += `\n   └ ${naviosAfundadosStatus.map(n => n.nome).join(', ')}`
````

Linha 15908:
````javascript
status += `\n🔥 Atingidos: ${naviosAtingidosStatus.length}`
````

Linha 15910:
````javascript
status += `\n   └ ${naviosAtingidosStatus.map(n => `${n.nome} (${n.acertos}/${n.tamanho})`).join(', ')}`
````

Linha 15912:
````javascript
status += `\n🌊 Intactos: ${naviosIntactosStatus.length}\n\n`
````

Linha 15914:
````javascript
status += `📊 *Seu tabuleiro de tiros:*\n\`\`\`${formatarTabuleiro(tirosJogador)}\`\`\`\n\n`
````

Linha 15915:
````javascript
status += `💡 Use: ${prefix}batalhanaval [coordenada]\n📌 Exemplo: ${prefix}batalhanaval A5`
````



### Retorno de criarTabuleiro — [index.js:15585](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:15585>)

### Retorno de posicionarNavios — [index.js:15590](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:15590>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 15636:
````javascript
return naviosPosicionados;
````

Montagem dos retornos:

Linha 15592:
````javascript
naviosPosicionados = []
````

### Retorno de parseCoordenada — [index.js:15640](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:15640>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 15646:
````javascript
return { linha, coluna };
````

Montagem dos retornos:

Linha 15641:
````javascript
match = coord.match(/^([A-J])(\d+)$/i)
````

Linha 15643:
````javascript
coluna = match[1].toUpperCase().charCodeAt(0) - 65
````

Linha 15644:
````javascript
linha = parseInt(match[2]) - 1
````

### Retorno de formatarTabuleiro — [index.js:15650](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:15650>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 15665:
````javascript
return resultado;
````

Montagem dos retornos:

Linha 15651:
````javascript
resultado = '   A B C D E F G H I J\n'
````

Linha 15652:
````javascript
i = 0
````

Linha 15653:
````javascript
resultado += `${(i + 1).toString().padStart(2)} `
````

Linha 15654:
````javascript
j = 0
````

Linha 15655:
````javascript
celula = tabuleiro[i][j]
````

Linha 15656:
````javascript
resultado += '🌊'
````

Linha 15657:
````javascript
resultado += '🌊'
````

Linha 15658:
````javascript
resultado += '💥'
````

Linha 15659:
````javascript
resultado += '❌'
````

Linha 15660:
````javascript
resultado += celula
````

Linha 15661:
````javascript
resultado += ' '
````

Linha 15663:
````javascript
resultado += '\n'
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(navalPath, 'utf-8')
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
15557: se (!isGroup)
15579: se (!global.navalGames)
15580: se (!global.navalChallenges)
15613: se (l >= tamanho || c >= tamanho || tabuleiro[l][c] !== '🌊')
15620: se (cabe)
15642: se (!match)
15645: se (linha < 0 || linha >= 10 || coluna < 0 || coluna >= 10)
15656: se (celula === '🌊')
15657: se (celula === '🚢' && !mostrarNavios)
15658: se (celula === '💥')
15659: se (celula === '❌')
15669: se (menc_os2 && menc_os2 !== sender)
15671: se (global.navalChallenges[gameKey] && Date.now() - global.navalChallenges[gameKey].created > 60000)
15676: se (global.navalGames[gameKey] && global.navalGames[gameKey].ultimaJogada && Date.now() - global.navalGames[gameKey].ultimaJogada > 600000)
15680: se (global.navalChallenges[gameKey] || global.navalGames[gameKey])
15695: se (args[0]?.toLowerCase() === 'aceitar')
15698: se (!challenge || challenge.challenged !== sender || challenge.status !== 'pending')
15702: se (Date.now() - challenge.created > 60000)
15737: se (global.navalGames[gameKey] && args[0])
15740: se (game.status !== 'active')
15745: se (game.turno !== sender)
15750: se (!coordenada)
15757: se (sender === game.jogador1)
15772: se (tirosJogador[coordenada.linha][coordenada.coluna] !== '🌊')
15782: se (celula === '🚢')
15792: se (posicao)
15795: se (navio.acertos === navio.tamanho)
15802: se (navioAfundado)
15804: se (navioAtingido)
15809: se (navioAtingido.acertos >= 2)
15815: se (acertosPos.length >= 2)
15818: se (p1.linha === p2.linha)
15838: se (todosNaviosAfundados)
15845: se (navioAfundado)
15856: se (navioAfundado)
15867: se (naviosAfundados.length > 0)
15871: se (naviosAtingidos.length > 0)
15888: se (global.navalGames[gameKey])
15905: se (naviosAfundadosStatus.length > 0)
15909: se (naviosAtingidosStatus.length > 0)
````
Barreiras locais de papel/contexto:

index.js:15557
````javascript
if (!isGroup) return reply('🚢 Este jogo só funciona em grupos!');
````

**Local:** [index.js:15554](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:15554>) até linha 15922.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'batalhanaval':
      case 'batalha':
      case 'naval': {
        if (!isGroup) return reply('🚢 Este jogo só funciona em grupos!');

        // Carregar configuração do JSON
        const navalPath = pathz.join(__dirname, 'funcs', 'json', 'batalhanaval.json');
        let configNaval = {
          tamanhoTabuleiro: 10,
          navios: [
            { nome: "Porta-aviões", tamanho: 5, quantidade: 1 },
            { nome: "Encouraçado", tamanho: 4, quantidade: 1 },
            { nome: "Cruzador", tamanho: 3, quantidade: 2 },
            { nome: "Destroyer", tamanho: 2, quantidade: 2 },
            { nome: "Submarino", tamanho: 1, quantidade: 2 }
          ]
        };
        try {
          const navalData = JSON.parse(fs.readFileSync(navalPath, 'utf-8'));
          configNaval = { ...configNaval, ...navalData.config };
        } catch (e) {
          console.error('Erro ao carregar batalhanaval.json:', e);
        }

        // Estado dos jogos
        if (!global.navalGames) global.navalGames = {};
        if (!global.navalChallenges) global.navalChallenges = {};

        const gameKey = isGroup ? from : sender;

        // Função para criar tabuleiro vazio
        const criarTabuleiro = (tamanho) => {
          return Array(tamanho).fill(null).map(() => Array(tamanho).fill('🌊'));
        };

        // Função para posicionar navios automaticamente
        const posicionarNavios = (tabuleiro, navios) => {
          const tamanho = tabuleiro.length;
          const naviosPosicionados = [];
          
          for (const navio of navios) {
            for (let qtd = 0; qtd < navio.quantidade; qtd++) {
              let posicionado = false;
              let tentativas = 0;
              
              while (!posicionado && tentativas < 100) {
                tentativas++;
                const horizontal = Math.random() < 0.5;
                const linha = Math.floor(Math.random() * tamanho);
                const coluna = Math.floor(Math.random() * tamanho);
                
                // Verificar se cabe
                let cabe = true;
                const posicoes = [];
                
                for (let i = 0; i < navio.tamanho; i++) {
                  const l = horizontal ? linha : linha + i;
                  const c = horizontal ? coluna + i : coluna;
                  
                  if (l >= tamanho || c >= tamanho || tabuleiro[l][c] !== '🌊') {
                    cabe = false;
                    break;
                  }
                  posicoes.push({ linha: l, coluna: c });
                }
                
                if (cabe) {
                  posicoes.forEach(pos => {
                    tabuleiro[pos.linha][pos.coluna] = '🚢';
                  });
                  naviosPosicionados.push({
                    nome: navio.nome,
                    tamanho: navio.tamanho,
                    posicoes: posicoes,
                    acertos: 0
                  });
                  posicionado = true;
                }
              }
            }
          }
          
          return naviosPosicionados;
        };

        // Função para converter coordenada (A1, B5, etc) para índices
        const parseCoordenada = (coord) => {
          const match = coord.match(/^([A-J])(\d+)$/i);
          if (!match) return null;
          const coluna = match[1].toUpperCase().charCodeAt(0) - 65;
          const linha = parseInt(match[2]) - 1;
          if (linha < 0 || linha >= 10 || coluna < 0 || coluna >= 10) return null;
          return { linha, coluna };
        };

        // Função para formatar tabuleiro para exibição
        const formatarTabuleiro = (tabuleiro, mostrarNavios = false) => {
          let resultado = '   A B C D E F G H I J\n';
          for (let i = 0; i < tabuleiro.length; i++) {
            resultado += `${(i + 1).toString().padStart(2)} `;
            for (let j = 0; j < tabuleiro[i].length; j++) {
              const celula = tabuleiro[i][j];
              if (celula === '🌊') resultado += '🌊';
              else if (celula === '🚢' && !mostrarNavios) resultado += '🌊';
              else if (celula === '💥') resultado += '💥';
              else if (celula === '❌') resultado += '❌';
              else resultado += celula;
              resultado += ' ';
            }
            resultado += '\n';
          }
          return resultado;
        };

        // Desafiar alguém
        if (menc_os2 && menc_os2 !== sender) {
          // Limpar desafios expirados (60 segundos)
          if (global.navalChallenges[gameKey] && Date.now() - global.navalChallenges[gameKey].created > 60000) {
            delete global.navalChallenges[gameKey];
          }
          
          // Limpar jogos abandonados (10 minutos sem atividade)
          if (global.navalGames[gameKey] && global.navalGames[gameKey].ultimaJogada && Date.now() - global.navalGames[gameKey].ultimaJogada > 600000) {
            delete global.navalGames[gameKey];
          }
          
          if (global.navalChallenges[gameKey] || global.navalGames[gameKey]) {
            return reply('⚠️ Já existe um jogo ou desafio pendente neste grupo!');
          }

          global.navalChallenges[gameKey] = {
            challenger: sender,
            challenged: menc_os2,
            status: 'pending',
            created: Date.now()
          };

          return reply(`🚢 *DESAFIO DE BATALHA NAVAL*\n\n@${sender.split('@')[0]} desafiou @${menc_os2.split('@')[0]} para uma batalha naval!\n\n💡 O desafiado deve usar: ${prefix}batalhanaval aceitar\n⏱️ O desafio expira em 60 segundos.`, { mentions: [sender, menc_os2] });
        }

        // Aceitar desafio
        if (args[0]?.toLowerCase() === 'aceitar') {
          const challenge = global.navalChallenges[gameKey];
          
          if (!challenge || challenge.challenged !== sender || challenge.status !== 'pending') {
            return reply('❌ Não há desafio pendente para você aceitar!');
          }

          if (Date.now() - challenge.created > 60000) {
            delete global.navalChallenges[gameKey];
            return reply('⏰ O desafio expirou!');
          }

          // Criar tabuleiros e posicionar navios
          const tabuleiro1 = criarTabuleiro(configNaval.tamanhoTabuleiro);
          const tabuleiro2 = criarTabuleiro(configNaval.tamanhoTabuleiro);
          const navios1 = posicionarNavios(tabuleiro1, configNaval.navios);
          const navios2 = posicionarNavios(tabuleiro2, configNaval.navios);

          // Criar tabuleiros de tiros (o que o jogador vê do oponente)
          const tiros1 = criarTabuleiro(configNaval.tamanhoTabuleiro);
          const tiros2 = criarTabuleiro(configNaval.tamanhoTabuleiro);

          global.navalGames[gameKey] = {
            jogador1: challenge.challenger,
            jogador2: challenge.challenged,
            tabuleiro1: tabuleiro1,
            tabuleiro2: tabuleiro2,
            tiros1: tiros1,
            tiros2: tiros2,
            navios1: navios1,
            navios2: navios2,
            turno: challenge.challenger, // Jogador 1 começa
            status: 'active',
            ultimaJogada: Date.now()
          };

          delete global.navalChallenges[gameKey];

          return reply(`🚢 *BATALHA NAVAL INICIADA!*\n\n@${challenge.challenger.split('@')[0]} vs @${challenge.challenged.split('@')[0]}\n\n🎯 É a vez de @${challenge.challenger.split('@')[0]} atirar!\n\n💡 Use: ${prefix}batalhanaval [coordenada]\n📌 Exemplo: ${prefix}batalhanaval A5`, { mentions: [challenge.challenger, challenge.challenged] });
        }

        // Processar tiro
        if (global.navalGames[gameKey] && args[0]) {
          const game = global.navalGames[gameKey];
          
          if (game.status !== 'active') {
            return reply('❌ Este jogo já terminou!');
          }

          // Verificar se é a vez do jogador
          if (game.turno !== sender) {
            return reply('⏳ Não é sua vez! Aguarde o oponente.');
          }

          const coordenada = parseCoordenada(args[0].toUpperCase());
          if (!coordenada) {
            return reply(`❌ Coordenada inválida! Use formato: A1, B5, J10, etc.\n\n💡 Exemplo: ${prefix}batalhanaval A5`);
          }

          // Determinar qual tabuleiro atacar e qual tabuleiro de tiros atualizar
          let tabuleiroAlvo, tirosJogador, naviosAlvo, jogadorAtual, oponente;
          
          if (sender === game.jogador1) {
            tabuleiroAlvo = game.tabuleiro2;
            tirosJogador = game.tiros1;
            naviosAlvo = game.navios2;
            jogadorAtual = game.jogador1;
            oponente = game.jogador2;
          } else {
            tabuleiroAlvo = game.tabuleiro1;
            tirosJogador = game.tiros2;
            naviosAlvo = game.navios1;
            jogadorAtual = game.jogador2;
            oponente = game.jogador1;
          }

          // Verificar se já atirou aqui
          if (tirosJogador[coordenada.linha][coordenada.coluna] !== '🌊') {
            return reply('⚠️ Você já atirou nesta coordenada!');
          }

          // Processar tiro
          const celula = tabuleiroAlvo[coordenada.linha][coordenada.coluna];
          let resultado = '';
          let acertou = false;
          let navioAfundado = null;

          if (celula === '🚢') {
            // Acertou um navio
            acertou = true;
            tabuleiroAlvo[coordenada.linha][coordenada.coluna] = '💥';
            tirosJogador[coordenada.linha][coordenada.coluna] = '💥';
            
            // Verificar qual navio foi atingido
            let navioAtingido = null;
            for (const navio of naviosAlvo) {
              const posicao = navio.posicoes.find(p => p.linha === coordenada.linha && p.coluna === coordenada.coluna);
              if (posicao) {
                navio.acertos++;
                navioAtingido = navio;
                if (navio.acertos === navio.tamanho) {
                  navioAfundado = navio;
                }
                break;
              }
            }
            
            if (navioAfundado) {
              resultado = '💥 *ACERTOU E AFUNDOU!*';
            } else if (navioAtingido) {
              const faltam = navioAtingido.tamanho - navioAtingido.acertos;
              resultado = `💥 *ACERTOU!*\n🚢 Navio de ${navioAtingido.tamanho} partes\n✅ Acertou: ${navioAtingido.acertos}/${navioAtingido.tamanho}\n🎯 Faltam: ${faltam} parte${faltam > 1 ? 's' : ''}`;
              
              // Verificar direção do navio baseado nos acertos
              if (navioAtingido.acertos >= 2) {
                const acertosPos = navioAtingido.posicoes.filter((pos, idx) => {
                  // Verificar se essa posição já foi acertada
                  return tabuleiroAlvo[pos.linha][pos.coluna] === '💥';
                });
                
                if (acertosPos.length >= 2) {
                  const p1 = acertosPos[0];
                  const p2 = acertosPos[1];
                  if (p1.linha === p2.linha) {
                    resultado += `\n➡️ Direção: HORIZONTAL`;
                  } else {
                    resultado += `\n⬇️ Direção: VERTICAL`;
                  }
                }
              }
            } else {
              resultado = '💥 *ACERTOU!*';
            }
          } else {
            // Errou
            tabuleiroAlvo[coordenada.linha][coordenada.coluna] = '❌';
            tirosJogador[coordenada.linha][coordenada.coluna] = '❌';
            resultado = '❌ *ÁGUA!*';
          }

          // Verificar vitória
          const todosNaviosAfundados = naviosAlvo.every(n => n.acertos === n.tamanho);
          
          if (todosNaviosAfundados) {
            game.status = 'finished';
            delete global.navalGames[gameKey];
            
            let msgVitoria = `🏆 *VITÓRIA!*\n\n`;
            msgVitoria += `@${jogadorAtual.split('@')[0]} venceu a batalha naval!\n\n`;
            msgVitoria += `🎯 Último tiro: ${args[0].toUpperCase()} - ${resultado}\n`;
            if (navioAfundado) {
              msgVitoria += `🚢 Afundou: ${navioAfundado.nome}\n`;
            }
            
            return reply(msgVitoria, { mentions: [jogadorAtual, oponente] });
          }

          // Preparar resposta
          let resposta = `${resultado}\n\n`;
          resposta += `🎯 Coordenada: ${args[0].toUpperCase()}\n`;
          
          if (navioAfundado) {
            resposta += `\n🚢 *${navioAfundado.nome} AFUNDADO!*\n`;
          }
          
          // Mostrar status dos navios do oponente
          const naviosAfundados = naviosAlvo.filter(n => n.acertos === n.tamanho);
          const naviosAtingidos = naviosAlvo.filter(n => n.acertos > 0 && n.acertos < n.tamanho);
          const naviosIntactos = naviosAlvo.filter(n => n.acertos === 0);
          
          resposta += `\n📋 *Status da frota inimiga:*\n`;
          resposta += `💀 Afundados: ${naviosAfundados.length}/${naviosAlvo.length}`;
          if (naviosAfundados.length > 0) {
            resposta += ` (${naviosAfundados.map(n => n.nome).join(', ')})`;
          }
          resposta += `\n🔥 Atingidos: ${naviosAtingidos.length}`;
          if (naviosAtingidos.length > 0) {
            resposta += ` (${naviosAtingidos.map(n => `${n.nome} ${n.acertos}/${n.tamanho}`).join(', ')})`;
          }
          resposta += `\n🌊 Intactos: ${naviosIntactos.length}\n`;
          
          // Trocar turno
          game.turno = oponente;
          game.ultimaJogada = Date.now();
          
          resposta += `\n📊 *Seu tabuleiro de tiros:*\n\`\`\`${formatarTabuleiro(tirosJogador)}\`\`\`\n\n`;
          resposta += `⏭️ Agora é a vez de @${oponente.split('@')[0]}!\n`;
          resposta += `💡 Use: ${prefix}batalhanaval [coordenada]`;

          return reply(resposta, { mentions: [jogadorAtual, oponente] });
        }

        // Ver status do jogo
        if (global.navalGames[gameKey]) {
          const game = global.navalGames[gameKey];
          const isJogador1 = sender === game.jogador1;
          const tirosJogador = isJogador1 ? game.tiros1 : game.tiros2;
          const naviosAlvoStatus = isJogador1 ? game.navios2 : game.navios1;
          
          // Status dos navios do oponente
          const naviosAfundadosStatus = naviosAlvoStatus.filter(n => n.acertos === n.tamanho);
          const naviosAtingidosStatus = naviosAlvoStatus.filter(n => n.acertos > 0 && n.acertos < n.tamanho);
          const naviosIntactosStatus = naviosAlvoStatus.filter(n => n.acertos === 0);
          
          let status = `🚢 *BATALHA NAVAL*\n\n`;
          status += `@${game.jogador1.split('@')[0]} vs @${game.jogador2.split('@')[0]}\n\n`;
          status += `🎯 Turno: @${game.turno.split('@')[0]}\n\n`;
          
          status += `📋 *Frota inimiga:*\n`;
          status += `💀 Afundados: ${naviosAfundadosStatus.length}/${naviosAlvoStatus.length}`;
          if (naviosAfundadosStatus.length > 0) {
            status += `\n   └ ${naviosAfundadosStatus.map(n => n.nome).join(', ')}`;
          }
          status += `\n🔥 Atingidos: ${naviosAtingidosStatus.length}`;
          if (naviosAtingidosStatus.length > 0) {
            status += `\n   └ ${naviosAtingidosStatus.map(n => `${n.nome} (${n.acertos}/${n.tamanho})`).join(', ')}`;
          }
          status += `\n🌊 Intactos: ${naviosIntactosStatus.length}\n\n`;
          
          status += `📊 *Seu tabuleiro de tiros:*\n\`\`\`${formatarTabuleiro(tirosJogador)}\`\`\`\n\n`;
          status += `💡 Use: ${prefix}batalhanaval [coordenada]\n📌 Exemplo: ${prefix}batalhanaval A5`;
          
          return reply(status, { mentions: [game.jogador1, game.jogador2] });
        }

        // Mostrar ajuda
        return reply(`🚢 *BATALHA NAVAL*\n\n💡 *Como jogar:*\n\n1️⃣ Desafie alguém:\n${prefix}batalhanaval @usuario\n\n2️⃣ O desafiado aceita:\n${prefix}batalhanaval aceitar\n\n3️⃣ Atire em coordenadas:\n${prefix}batalhanaval A5\n\n🎯 Objetivo: Afundar todos os navios do oponente!\n\n📌 Coordenadas: A-J (colunas) e 1-10 (linhas)\n💥 = Acerto | ❌ = Água`);
      }
````

### Funções vinculadas

- [criarTabuleiro — index.js:15585](../funcoes/F00103.md)
- [posicionarNavios — index.js:15590](../funcoes/F00104.md)
- [parseCoordenada — index.js:15640](../funcoes/F00105.md)
- [formatarTabuleiro — index.js:15650](../funcoes/F00106.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`pathz.join`, `JSON.parse`, `fs.readFileSync`, `console.error`, `Array(tamanho).fill(null).map`, `Array(tamanho).fill`, `Array`, `Math.random`, `Math.floor`, `posicoes.push`, `posicoes.forEach`, `naviosPosicionados.push`, `coord.match`, `match[1].toUpperCase().charCodeAt`, `match[1].toUpperCase`, `parseInt`, `(i + 1).toString().padStart`, `(i + 1).toString`, `Date.now`, `sender.split`, `menc_os2.split`, `args[0]?.toLowerCase`, `challenge.challenger.split`, `challenge.challenged.split`, `args[0].toUpperCase`, `navio.posicoes.find`, `navioAtingido.posicoes.filter`, `naviosAlvo.every`, `jogadorAtual.split`, `naviosAlvo.filter`, `naviosAfundados.map(n => n.nome).join`, `naviosAfundados.map`, `naviosAtingidos.map(n => `${n.nome} ${n.acertos}/${n.tamanho}`).join`, `naviosAtingidos.map`, `oponente.split`, `naviosAlvoStatus.filter`, `game.jogador1.split`, `game.jogador2.split`, `game.turno.split`, `naviosAfundadosStatus.map(n => n.nome).join`, `naviosAfundadosStatus.map`, `naviosAtingidosStatus.map(n => `${n.nome} (${n.acertos}/${n.tamanho})`).join`, `naviosAtingidosStatus.map`


# C0197 — !stop

---
**Comando(s):** `!stop` / `!adedonha`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:15929 — `reply`:

````javascript
reply('🛑 Este jogo só funciona em grupos!')
````

Envio em index.js:15984 — `reply`:

````javascript
reply(msg)
````

Envio em index.js:16000 — `reply`:

````javascript
reply(resultado)
````

Envio em index.js:16016 — `reply`:

````javascript
reply(resultado, { mentions: jogadores })
````

Envio em index.js:16065 — `reply`:

````javascript
reply(`❌ Categoria inválida!\n\n📋 Categorias disponíveis:\n${game.categorias.map((c, i) => `${i + 1}. ${c}`).join('\n')}`)
````

Envio em index.js:16073 — `reply`:

````javascript
reply(`❌ A palavra "${palavraInput}" não começa com a letra "${game.letra}"!`)
````

Envio em index.js:16083 — `reply`:

````javascript
reply(`⚠️ Você já respondeu a categoria "${categoria}"!\n\n📝 Sua resposta: ${game.respostas[sender][categoria]}`)
````

Envio em index.js:16092 — `reply`:

````javascript
reply(`⚠️ Outro jogador já usou a palavra "${palavraInput}"!`)
````

Envio em index.js:16116 — `reply`:

````javascript
reply(vitoria, { mentions: [sender] })
````

Envio em index.js:16130 — `reply`:

````javascript
reply(progresso)
````

Envio em index.js:16147 — `reply`:

````javascript
reply(status)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 15932:
````javascript
stopPath = pathz.join(__dirname, 'funcs', 'json', 'stop.json')
````

Linha 15933:
````javascript
categoriasStop = ['Nome', 'País', 'Cidade', 'Animal', 'Cor', 'Fruta', 'Objeto', 'Profissão']
````

Linha 15935:
````javascript
stopData = JSON.parse(fs.readFileSync(stopPath, 'utf-8'))
````

Linha 15936:
````javascript
categoriasStop = stopData.categorias || categoriasStop
````

Linha 15944:
````javascript
gameKey = isGroup ? from : sender
````

Linha 15947:
````javascript
letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
````

Linha 15951:
````javascript
letraEscolhida = letras[Math.floor(Math.random() * letras.length)]
````

Linha 15954:
````javascript
categoriasDisponiveis = [...categoriasStop]
````

Linha 15956:
````javascript
i = 0
````

Linha 15957:
````javascript
idx = Math.floor(Math.random() * categoriasDisponiveis.length)
````

Linha 15970:
````javascript
msg = `🛑 *STOP/ADEDONHA*\n\n`
````

Linha 15971:
````javascript
msg += `🔤 *Letra:* ${letraEscolhida}\n\n`
````

Linha 15972:
````javascript
msg += `📋 *Categorias:*\n`
````

Linha 15974:
````javascript
msg += `${idx + 1}. ${cat}\n`
````

Linha 15976:
````javascript
msg += `\n💡 *Como jogar:*\n`
````

Linha 15977:
````javascript
msg += `Use: ${prefix}stop [categoria] [palavra]\n\n`
````

Linha 15978:
````javascript
msg += `📌 *Exemplo:*\n`
````

Linha 15979:
````javascript
msg += `${prefix}stop Nome Ana\n`
````

Linha 15980:
````javascript
msg += `${prefix}stop País Argentina\n\n`
````

Linha 15981:
````javascript
msg += `⏱️ Tempo limite: 5 minutos\n`
````

Linha 15982:
````javascript
msg += `🏆 Quem completar todas as categorias primeiro vence!`
````

Linha 15987:
````javascript
game = global.stopGames[gameKey]
````

Linha 15992:
````javascript
resultado = `⏰ *TEMPO ESGOTADO!*\n\n`
````

Linha 15993:
````javascript
resultado += `🔤 Letra: ${game.letra}\n\n`
````

Linha 15994:
````javascript
resultado += `📊 *Resultados:*\n`
````

Linha 15998:
````javascript
resultado += `Ninguém respondeu! 😔`
````

Linha 16004:
````javascript
pontos = {}
````

Linha 16011:
````javascript
nome = jogador.split('@')[0]
````

Linha 16012:
````javascript
resultado += `${idx + 1}º @${nome}: ${pontos[jogador]} pontos\n`
````

Linha 16021:
````javascript
categoriaInput = args[0]
````

Linha 16022:
````javascript
palavraInput = args.slice(1).join(' ')
````

Linha 16025:
````javascript
categoriaInputNorm = normalizar(categoriaInput.toLowerCase()).trim()
````

Linha 16028:
````javascript
categoria = null
````

Linha 16031:
````javascript
categoria = game.categorias.find(cat => 
            normalizar(cat.toLowerCase()) === categoriaInputNorm
          )
````

Linha 16037:
````javascript
matches = game.categorias.map(cat => {
              const catNorm = normalizar(cat.toLowerCase());
              const score = {
                categoria: cat,
                exact: catNorm === categoriaInputNorm,
                startsWith: catNorm.startsWith(categoriaInputNorm),
                includes: catNorm.includes(categoriaInputNorm) || categoriaInputNorm.includes(catNorm),
                length: cat.length
              };
              return score;
            }).filter(score => score.exact || score.startsWith || score.includes)
````

Linha 16038:
````javascript
catNorm = normalizar(cat.toLowerCase())
````

Linha 16039:
````javascript
score = {
                categoria: cat,
                exact: catNorm === categoriaInputNorm,
                startsWith: catNorm.startsWith(categoriaInputNorm),
                includes: catNorm.includes(categoriaInputNorm) || categoriaInputNorm.includes(catNorm),
                length: cat.length
              }
````

Linha 16060:
````javascript
categoria = matches[0].categoria
````

Linha 16099:
````javascript
categoriasCompletas = Object.keys(game.respostas[sender]).length
````

Linha 16100:
````javascript
totalCategorias = game.categorias.length
````

Linha 16104:
````javascript
tempoDecorrido = ((Date.now() - game.iniciado) / 1000).toFixed(1)
````

Linha 16106:
````javascript
vitoria = `🏆 *VITÓRIA!*\n\n`
````

Linha 16107:
````javascript
vitoria += `@${sender.split('@')[0]} completou todas as categorias!\n\n`
````

Linha 16108:
````javascript
vitoria += `🔤 Letra: ${game.letra}\n`
````

Linha 16109:
````javascript
vitoria += `⏱️ Tempo: ${tempoDecorrido}s\n\n`
````

Linha 16110:
````javascript
vitoria += `📋 *Respostas:*\n`
````

Linha 16112:
````javascript
vitoria += `• ${cat}: ${game.respostas[sender][cat]}\n`
````

Linha 16120:
````javascript
progresso = `✅ *Resposta aceita!*\n\n`
````

Linha 16121:
````javascript
progresso += `📋 ${categoria}: ${palavraInput}\n\n`
````

Linha 16122:
````javascript
progresso += `📊 *Seu progresso:* ${categoriasCompletas}/${totalCategorias}\n\n`
````

Linha 16123:
````javascript
progresso += `📝 *Categorias restantes:*\n`
````

Linha 16126:
````javascript
progresso += `• ${cat}\n`
````

Linha 16134:
````javascript
status = `🛑 *STOP/ADEDONHA*\n\n`
````

Linha 16135:
````javascript
status += `🔤 *Letra:* ${game.letra}\n\n`
````

Linha 16136:
````javascript
status += `📋 *Categorias:*\n`
````

Linha 16138:
````javascript
resposta = game.respostas[sender]?.[cat]
````

Linha 16139:
````javascript
status += `${idx + 1}. ${cat}${resposta ? `: ${resposta} ✅` : ''}\n`
````

Linha 16142:
````javascript
categoriasCompletas = game.respostas[sender] ? Object.keys(game.respostas[sender]).length : 0
````

Linha 16143:
````javascript
status += `\n📊 *Seu progresso:* ${categoriasCompletas}/${game.categorias.length}\n\n`
````

Linha 16144:
````javascript
status += `💡 Use: ${prefix}stop [categoria] [palavra]\n`
````

Linha 16145:
````javascript
status += `📌 Exemplo: ${prefix}stop Nome Ana`
````



### Retorno de normalizar — [start/dados/src/utils/helpers.js:215](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:215>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 216:
````javascript
return '';
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(stopPath, 'utf-8')
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
15929: se (!isGroup)
15942: se (!global.stopGames)
15950: se (!global.stopGames[gameKey] || global.stopGames[gameKey].status === 'finished')
15990: se (Date.now() - game.iniciado > game.tempoLimite)
15997: se (jogadores.length === 0)
16020: se (args.length >= 2)
16036: se (!categoria)
16049: se (matches.length > 0)
16052: se (a.exact && !b.exact)
16053: se (!a.exact && b.exact)
16054: se (a.startsWith && !b.startsWith)
16055: se (!a.startsWith && b.startsWith)
16064: se (!categoria)
16072: se (palavraNorm[0] !== letraNorm)
16077: se (!game.respostas[sender])
16082: se (game.respostas[sender][categoria])
16091: se (palavraJaUsada)
16102: se (categoriasCompletas === totalCategorias)
16125: se (!game.respostas[sender][cat])
````
Barreiras locais de papel/contexto:

index.js:15929
````javascript
if (!isGroup) return reply('🛑 Este jogo só funciona em grupos!');
````

**Local:** [index.js:15927](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:15927>) até linha 16148.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'stop':
      case 'adedonha': {
        if (!isGroup) return reply('🛑 Este jogo só funciona em grupos!');

        // Carregar categorias do JSON
        const stopPath = pathz.join(__dirname, 'funcs', 'json', 'stop.json');
        let categoriasStop = ['Nome', 'País', 'Cidade', 'Animal', 'Cor', 'Fruta', 'Objeto', 'Profissão'];
        try {
          const stopData = JSON.parse(fs.readFileSync(stopPath, 'utf-8'));
          categoriasStop = stopData.categorias || categoriasStop;
        } catch (e) {
          console.error('Erro ao carregar stop.json:', e);
        }

        // Estado dos jogos
        if (!global.stopGames) global.stopGames = {};

        const gameKey = isGroup ? from : sender;

        // Letras válidas (sem acentos problemáticos)
        const letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

        // Iniciar novo jogo
        if (!global.stopGames[gameKey] || global.stopGames[gameKey].status === 'finished') {
          const letraEscolhida = letras[Math.floor(Math.random() * letras.length)];
          const numCategorias = Math.min(5, categoriasStop.length);
          const categoriasEscolhidas = [];
          const categoriasDisponiveis = [...categoriasStop];
          
          for (let i = 0; i < numCategorias; i++) {
            const idx = Math.floor(Math.random() * categoriasDisponiveis.length);
            categoriasEscolhidas.push(categoriasDisponiveis.splice(idx, 1)[0]);
          }

          global.stopGames[gameKey] = {
            letra: letraEscolhida,
            categorias: categoriasEscolhidas,
            respostas: {},
            status: 'active',
            iniciado: Date.now(),
            tempoLimite: 300000 // 5 minutos
          };

          let msg = `🛑 *STOP/ADEDONHA*\n\n`;
          msg += `🔤 *Letra:* ${letraEscolhida}\n\n`;
          msg += `📋 *Categorias:*\n`;
          categoriasEscolhidas.forEach((cat, idx) => {
            msg += `${idx + 1}. ${cat}\n`;
          });
          msg += `\n💡 *Como jogar:*\n`;
          msg += `Use: ${prefix}stop [categoria] [palavra]\n\n`;
          msg += `📌 *Exemplo:*\n`;
          msg += `${prefix}stop Nome Ana\n`;
          msg += `${prefix}stop País Argentina\n\n`;
          msg += `⏱️ Tempo limite: 5 minutos\n`;
          msg += `🏆 Quem completar todas as categorias primeiro vence!`;

          return reply(msg);
        }

        const game = global.stopGames[gameKey];

        // Verificar tempo limite
        if (Date.now() - game.iniciado > game.tempoLimite) {
          game.status = 'finished';
          let resultado = `⏰ *TEMPO ESGOTADO!*\n\n`;
          resultado += `🔤 Letra: ${game.letra}\n\n`;
          resultado += `📊 *Resultados:*\n`;
          
          const jogadores = Object.keys(game.respostas);
          if (jogadores.length === 0) {
            resultado += `Ninguém respondeu! 😔`;
            delete global.stopGames[gameKey];
            return reply(resultado);
          }

          // Contar pontos
          const pontos = {};
          jogadores.forEach(jogador => {
            pontos[jogador] = Object.keys(game.respostas[jogador]).length;
          });

          const sorted = jogadores.sort((a, b) => pontos[b] - pontos[a]);
          sorted.forEach((jogador, idx) => {
            const nome = jogador.split('@')[0];
            resultado += `${idx + 1}º @${nome}: ${pontos[jogador]} pontos\n`;
          });

          delete global.stopGames[gameKey];
          return reply(resultado, { mentions: jogadores });
        }

        // Processar resposta
        if (args.length >= 2) {
          const categoriaInput = args[0];
          const palavraInput = args.slice(1).join(' ');

          // Normalizar input
          const categoriaInputNorm = normalizar(categoriaInput.toLowerCase()).trim();
          
          // Encontrar categoria (case insensitive, com busca parcial)
          let categoria = null;
          
          // Primeiro tenta correspondência exata
          categoria = game.categorias.find(cat => 
            normalizar(cat.toLowerCase()) === categoriaInputNorm
          );
          
          // Se não encontrou, tenta correspondência parcial (includes)
          if (!categoria) {
            const matches = game.categorias.map(cat => {
              const catNorm = normalizar(cat.toLowerCase());
              const score = {
                categoria: cat,
                exact: catNorm === categoriaInputNorm,
                startsWith: catNorm.startsWith(categoriaInputNorm),
                includes: catNorm.includes(categoriaInputNorm) || categoriaInputNorm.includes(catNorm),
                length: cat.length
              };
              return score;
            }).filter(score => score.exact || score.startsWith || score.includes);
            
            if (matches.length > 0) {
              // Prioriza: exata > começa com > inclui, depois pela maior similaridade
              matches.sort((a, b) => {
                if (a.exact && !b.exact) return -1;
                if (!a.exact && b.exact) return 1;
                if (a.startsWith && !b.startsWith) return -1;
                if (!a.startsWith && b.startsWith) return 1;
                // Se ambas incluem, escolhe a mais longa (mais específica)
                return b.length - a.length;
              });
              
              categoria = matches[0].categoria;
            }
          }

          if (!categoria) {
            return reply(`❌ Categoria inválida!\n\n📋 Categorias disponíveis:\n${game.categorias.map((c, i) => `${i + 1}. ${c}`).join('\n')}`);
          }

          // Verificar se palavra começa com a letra
          const palavraNorm = normalizar(palavraInput.toLowerCase());
          const letraNorm = normalizar(game.letra.toLowerCase());

          if (palavraNorm[0] !== letraNorm) {
            return reply(`❌ A palavra "${palavraInput}" não começa com a letra "${game.letra}"!`);
          }

          // Inicializar respostas do jogador se necessário
          if (!game.respostas[sender]) {
            game.respostas[sender] = {};
          }

          // Verificar se já respondeu esta categoria
          if (game.respostas[sender][categoria]) {
            return reply(`⚠️ Você já respondeu a categoria "${categoria}"!\n\n📝 Sua resposta: ${game.respostas[sender][categoria]}`);
          }

          // Verificar se outro jogador já usou esta palavra
          const palavraJaUsada = Object.values(game.respostas).some(resp => 
            Object.values(resp).some(pal => normalizar(pal.toLowerCase()) === palavraNorm)
          );

          if (palavraJaUsada) {
            return reply(`⚠️ Outro jogador já usou a palavra "${palavraInput}"!`);
          }

          // Adicionar resposta
          game.respostas[sender][categoria] = palavraInput;

          // Verificar se completou todas as categorias
          const categoriasCompletas = Object.keys(game.respostas[sender]).length;
          const totalCategorias = game.categorias.length;

          if (categoriasCompletas === totalCategorias) {
            game.status = 'finished';
            const tempoDecorrido = ((Date.now() - game.iniciado) / 1000).toFixed(1);
            
            let vitoria = `🏆 *VITÓRIA!*\n\n`;
            vitoria += `@${sender.split('@')[0]} completou todas as categorias!\n\n`;
            vitoria += `🔤 Letra: ${game.letra}\n`;
            vitoria += `⏱️ Tempo: ${tempoDecorrido}s\n\n`;
            vitoria += `📋 *Respostas:*\n`;
            game.categorias.forEach(cat => {
              vitoria += `• ${cat}: ${game.respostas[sender][cat]}\n`;
            });

            delete global.stopGames[gameKey];
            return reply(vitoria, { mentions: [sender] });
          }

          // Mostrar progresso
          let progresso = `✅ *Resposta aceita!*\n\n`;
          progresso += `📋 ${categoria}: ${palavraInput}\n\n`;
          progresso += `📊 *Seu progresso:* ${categoriasCompletas}/${totalCategorias}\n\n`;
          progresso += `📝 *Categorias restantes:*\n`;
          game.categorias.forEach(cat => {
            if (!game.respostas[sender][cat]) {
              progresso += `• ${cat}\n`;
            }
          });

          return reply(progresso);
        }

        // Mostrar status do jogo
        let status = `🛑 *STOP/ADEDONHA*\n\n`;
        status += `🔤 *Letra:* ${game.letra}\n\n`;
        status += `📋 *Categorias:*\n`;
        game.categorias.forEach((cat, idx) => {
          const resposta = game.respostas[sender]?.[cat];
          status += `${idx + 1}. ${cat}${resposta ? `: ${resposta} ✅` : ''}\n`;
        });

        const categoriasCompletas = game.respostas[sender] ? Object.keys(game.respostas[sender]).length : 0;
        status += `\n📊 *Seu progresso:* ${categoriasCompletas}/${game.categorias.length}\n\n`;
        status += `💡 Use: ${prefix}stop [categoria] [palavra]\n`;
        status += `📌 Exemplo: ${prefix}stop Nome Ana`;

        return reply(status);
      }
````

### Funções vinculadas

- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`pathz.join`, `JSON.parse`, `fs.readFileSync`, `console.error`, `'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split`, `Math.floor`, `Math.random`, `Math.min`, `categoriasEscolhidas.push`, `categoriasDisponiveis.splice`, `Date.now`, `categoriasEscolhidas.forEach`, `Object.keys`, `jogadores.forEach`, `jogadores.sort`, `sorted.forEach`, `jogador.split`, `args.slice(1).join`, `args.slice`, `normalizar(categoriaInput.toLowerCase()).trim`, `categoriaInput.toLowerCase`, `game.categorias.find`, `cat.toLowerCase`, `game.categorias.map(cat => {
              const catNorm = normalizar(cat.toLowerCase());
              const score = {
                categoria: cat,
                exact: catNorm === categoriaInputNorm,
                startsWith: catNorm.startsWith(categoriaInputNorm),
                includes: catNorm.includes(categoriaInputNorm) || categoriaInputNorm.includes(catNorm),
                length: cat.length
              };
              return score;
            }).filter`, `game.categorias.map`, `catNorm.startsWith`, `catNorm.includes`, `categoriaInputNorm.includes`, `matches.sort`, `game.categorias.map((c, i) => `${i + 1}. ${c}`).join`, `palavraInput.toLowerCase`, `game.letra.toLowerCase`, `Object.values(game.respostas).some`, `Object.values`, `Object.values(resp).some`, `pal.toLowerCase`, `((Date.now() - game.iniciado) / 1000).toFixed`, `sender.split`, `game.categorias.forEach`


# C0198 — !anagrama

---
**Comando(s):** `!anagrama`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:16191 — `reply`:

````javascript
reply(`🎉 *PARABÉNS!*\n\n✅ Você acertou!\n\n📝 Palavra: *${game.palavra.toUpperCase()}*\n🎯 Tentativas: ${tentativas}\n🏆 Pontos: +${pontos}`)
````

Envio em index.js:16196 — `reply`:

````javascript
reply(`😢 *GAME OVER!*\n\n❌ Você esgotou suas tentativas!\n\n📝 A palavra era: *${game.palavra.toUpperCase()}*\n💡 Dica: ${game.dica}`)
````

Envio em index.js:16198 — `reply`:

````javascript
reply(`❌ Resposta incorreta!\n\n🔀 Anagrama: ${game.embaralhada}\n💡 Dica: ${game.dica}\n📊 Tentativas: ${game.tentativas}/5\n\n💡 Tente novamente: ${prefix}anagrama [palavra]`)
````

Envio em index.js:16205 — `reply`:

````javascript
reply(`🔀 *ANAGRAMA*\n\n📝 Anagrama: *${game.embaralhada.toUpperCase()}*\n💡 Dica: ${game.dica}\n📊 Tentativas: ${game.tentativas}/5\n\n💡 Descubra a palavra: ${prefix}anagrama [palavra]`)
````

Envio em index.js:16220 — `reply`:

````javascript
reply(`🔀 *ANAGRAMA - Novo Jogo!*\n\n📝 Anagrama: *${palavraEmbaralhada.toUpperCase()}*\n💡 Dica: ${palavraEscolhida.dica}\n\n🎯 Descubra a palavra original!\n💡 Use: ${prefix}anagrama [palavra]\n📊 Você tem 5 tentativas`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 16155:
````javascript
anagramaPath = pathz.join(__dirname, 'funcs', 'json', 'anagrama.json')
````

Linha 16156:
````javascript
palavrasAnagrama = []
````

Linha 16158:
````javascript
anagramaData = JSON.parse(fs.readFileSync(anagramaPath, 'utf-8'))
````

Linha 16159:
````javascript
palavrasAnagrama = anagramaData.palavras || []
````

Linha 16162:
````javascript
palavrasAnagrama = [
            { palavra: 'computador', dica: 'Máquina eletrônica' }
          ]
````

Linha 16169:
````javascript
gameKey = isGroup ? from : sender
````

Linha 16172:
````javascript
embaralhar = (palavra) => {
          const letras = palavra.split('');
          for (let i = letras.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [letras[i], letras[j]] = [letras[j], letras[i]];
          }
          return letras.join('');
        }
````

Linha 16173:
````javascript
letras = palavra.split('')
````

Linha 16174:
````javascript
i = letras.length - 1
````

Linha 16175:
````javascript
j = Math.floor(Math.random() * (i + 1))
````

Linha 16183:
````javascript
game = global.anagramaGames[gameKey]
````

Linha 16188:
````javascript
tentativas = game.tentativas
````

Linha 16189:
````javascript
pontos = Math.max(100 - (tentativas * 10), 10)
````

Linha 16204:
````javascript
game = global.anagramaGames[gameKey]
````

Linha 16209:
````javascript
palavraEscolhida = palavrasAnagrama[Math.floor(Math.random() * palavrasAnagrama.length)]
````

Linha 16210:
````javascript
palavraEmbaralhada = embaralhar(palavraEscolhida.palavra)
````



### Retorno de normalizar — [start/dados/src/utils/helpers.js:215](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:215>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 216:
````javascript
return '';
````

### Retorno de embaralhar — [index.js:16172](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:16172>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(anagramaPath, 'utf-8')
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
16168: se (!global.anagramaGames)
16182: se (global.anagramaGames[gameKey] && args.length > 0)
16187: se (resposta === palavraCorreta)
16194: se (game.tentativas >= 5)
16203: se (global.anagramaGames[gameKey])
````

**Local:** [index.js:16153](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:16153>) até linha 16222.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'anagrama': {
        // Carregar palavras do JSON
        const anagramaPath = pathz.join(__dirname, 'funcs', 'json', 'anagrama.json');
        let palavrasAnagrama = [];
        try {
          const anagramaData = JSON.parse(fs.readFileSync(anagramaPath, 'utf-8'));
          palavrasAnagrama = anagramaData.palavras || [];
        } catch (e) {
          console.error('Erro ao carregar anagrama.json:', e);
          palavrasAnagrama = [
            { palavra: 'computador', dica: 'Máquina eletrônica' }
          ];
        }

        // Estado dos jogos
        if (!global.anagramaGames) global.anagramaGames = {};
        const gameKey = isGroup ? from : sender;

        // Função para embaralhar palavra
        const embaralhar = (palavra) => {
          const letras = palavra.split('');
          for (let i = letras.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [letras[i], letras[j]] = [letras[j], letras[i]];
          }
          return letras.join('');
        };

        // Verificar resposta
        if (global.anagramaGames[gameKey] && args.length > 0) {
          const game = global.anagramaGames[gameKey];
          const resposta = normalizar(args.join(' ').toLowerCase());
          const palavraCorreta = normalizar(game.palavra.toLowerCase());

          if (resposta === palavraCorreta) {
            const tentativas = game.tentativas;
            const pontos = Math.max(100 - (tentativas * 10), 10);
            delete global.anagramaGames[gameKey];
            return reply(`🎉 *PARABÉNS!*\n\n✅ Você acertou!\n\n📝 Palavra: *${game.palavra.toUpperCase()}*\n🎯 Tentativas: ${tentativas}\n🏆 Pontos: +${pontos}`);
          } else {
            game.tentativas++;
            if (game.tentativas >= 5) {
              delete global.anagramaGames[gameKey];
              return reply(`😢 *GAME OVER!*\n\n❌ Você esgotou suas tentativas!\n\n📝 A palavra era: *${game.palavra.toUpperCase()}*\n💡 Dica: ${game.dica}`);
            }
            return reply(`❌ Resposta incorreta!\n\n🔀 Anagrama: ${game.embaralhada}\n💡 Dica: ${game.dica}\n📊 Tentativas: ${game.tentativas}/5\n\n💡 Tente novamente: ${prefix}anagrama [palavra]`);
          }
        }

        // Verificar se há jogo ativo
        if (global.anagramaGames[gameKey]) {
          const game = global.anagramaGames[gameKey];
          return reply(`🔀 *ANAGRAMA*\n\n📝 Anagrama: *${game.embaralhada.toUpperCase()}*\n💡 Dica: ${game.dica}\n📊 Tentativas: ${game.tentativas}/5\n\n💡 Descubra a palavra: ${prefix}anagrama [palavra]`);
        }

        // Iniciar novo jogo
        const palavraEscolhida = palavrasAnagrama[Math.floor(Math.random() * palavrasAnagrama.length)];
        const palavraEmbaralhada = embaralhar(palavraEscolhida.palavra);

        global.anagramaGames[gameKey] = {
          palavra: palavraEscolhida.palavra,
          embaralhada: palavraEmbaralhada,
          dica: palavraEscolhida.dica,
          tentativas: 0,
          iniciado: Date.now()
        };

        await reply(`🔀 *ANAGRAMA - Novo Jogo!*\n\n📝 Anagrama: *${palavraEmbaralhada.toUpperCase()}*\n💡 Dica: ${palavraEscolhida.dica}\n\n🎯 Descubra a palavra original!\n💡 Use: ${prefix}anagrama [palavra]\n📊 Você tem 5 tentativas`);
        break;
      }
````

### Funções vinculadas

- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)
- [embaralhar — index.js:16172](../funcoes/F00107.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`pathz.join`, `JSON.parse`, `fs.readFileSync`, `console.error`, `palavra.split`, `Math.floor`, `Math.random`, `letras.join`, `args.join(' ').toLowerCase`, `args.join`, `game.palavra.toLowerCase`, `Math.max`, `game.palavra.toUpperCase`, `game.embaralhada.toUpperCase`, `Date.now`, `palavraEmbaralhada.toUpperCase`


# C0199 — !dueloquiz

---
**Comando(s):** `!dueloquiz` / `!duelo`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:16229 — `reply`:

````javascript
reply('⚔️ Este jogo só funciona em grupos!')
````

Envio em index.js:16263 — `reply`:

````javascript
reply('❌ Número de perguntas inválido! Use entre 3 e 20 perguntas.\n\n💡 Exemplo: ${prefix}dueloquiz @usuario 10')
````

Envio em index.js:16267 — `reply`:

````javascript
reply('⚠️ Já existe um duelo ou desafio pendente neste grupo!')
````

Envio em index.js:16278 — `reply`:

````javascript
reply(`⚔️ *DESAFIO DE QUIZ*\n\n@${sender.split('@')[0]} desafiou @${menc_os2.split('@')[0]} para um duelo de ${numPerguntas} perguntas!\n\n💡 O desafiado deve usar: ${prefix}dueloquiz aceitar\n⏱️ O desafio expira em 60 segundos.`, { mentions: [sender, menc_os2] })
````

Envio em index.js:16286 — `reply`:

````javascript
reply('❌ Não há desafio pendente para você aceitar!')
````

Envio em index.js:16291 — `reply`:

````javascript
reply('⏰ O desafio expirou!')
````

Envio em index.js:16325 — `reply`:

````javascript
reply(`❌ Não há perguntas suficientes no banco de dados!`)
````

Envio em index.js:16343 — `reply`:

````javascript
reply(`⚔️ *DUELO DE QUIZ INICIADO!*\n\n@${challenge.challenger.split('@')[0]} vs @${challenge.challenged.split('@')[0]}\n\n📊 ${challenge.numPerguntas} perguntas\n\n🎯 *Pergunta 1/${challenge.numPerguntas}*\n📂 Categoria: ${primeiraPergunta.categoria}\n\n❓ ${primeiraPergunta.pergunta.p}\n\n💡 É a vez de @${challenge.challenger.split('@')[0]} responder!\nUse: ${prefix}dueloquiz [resposta]`, { mentions: [challenge.challenger, challenge.challenged] })
````

Envio em index.js:16351 — `reply`:

````javascript
reply('❌ Este duelo já terminou!')
````

Envio em index.js:16356 — `reply`:

````javascript
reply('⏳ Não é sua vez! Aguarde o oponente.')
````

Envio em index.js:16399 — `reply`:

````javascript
reply(resultado, { mentions: [game.jogador1, game.jogador2] })
````

Envio em index.js:16411 — `reply`:

````javascript
reply(respostaMsg, { mentions: [game.jogador1, game.jogador2] })
````

Envio em index.js:16427 — `reply`:

````javascript
reply(status, { mentions: [game.jogador1, game.jogador2] })
````

Envio em index.js:16431 — `reply`:

````javascript
reply(`⚔️ *DUELO DE QUIZ*\n\n💡 *Como jogar:*\n\n1️⃣ Desafie alguém:\n${prefix}dueloquiz @usuario [número]\n\n2️⃣ O desafiado aceita:\n${prefix}dueloquiz aceitar\n\n3️⃣ Respondam as perguntas alternadamente!\n\n🏆 Quem acertar mais perguntas vence!\n\n📌 Exemplo: ${prefix}dueloquiz @usuario 10`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 16245:
````javascript
gameKey = isGroup ? from : sender
````

Linha 16260:
````javascript
numPerguntas = parseInt(args.find(arg => !isNaN(parseInt(arg)))) || 5
````

Linha 16283:
````javascript
challenge = global.dueloQuizChallenges[gameKey]
````

Linha 16296:
````javascript
perguntasSelecionadas = []
````

Linha 16301:
````javascript
todasPerguntas = []
````

Linha 16314:
````javascript
idx = Math.floor(Math.random() * todasPerguntas.length)
````

Linha 16315:
````javascript
pergunta = todasPerguntas.splice(idx, 1)[0]
````

Linha 16342:
````javascript
primeiraPergunta = perguntasSelecionadas[0]
````

Linha 16348:
````javascript
game = global.dueloQuizGames[gameKey]
````

Linha 16359:
````javascript
perguntaAtual = game.perguntas[game.perguntaAtual]
````

Linha 16360:
````javascript
resposta = normalizar(args.join(' ').toLowerCase())
````

Linha 16361:
````javascript
acertou = perguntaAtual.pergunta.r.some(r => 
            normalizar(r) === resposta || resposta.includes(normalizar(r))
          )
````

Linha 16382:
````javascript
acertos1 = game.respostas1.filter(r => r.acertou).length
````

Linha 16383:
````javascript
acertos2 = game.respostas2.filter(r => r.acertou).length
````

Linha 16385:
````javascript
resultado = `⚔️ *DUELO FINALIZADO!*\n\n`
````

Linha 16386:
````javascript
resultado += `📊 *Resultado:*\n`
````

Linha 16387:
````javascript
resultado += `@${game.jogador1.split('@')[0]}: ${acertos1}/${game.perguntas.length} acertos\n`
````

Linha 16388:
````javascript
resultado += `@${game.jogador2.split('@')[0]}: ${acertos2}/${game.perguntas.length} acertos\n\n`
````

Linha 16391:
````javascript
resultado += `🏆 *VENCEDOR:* @${game.jogador1.split('@')[0]}!`
````

Linha 16393:
````javascript
resultado += `🏆 *VENCEDOR:* @${game.jogador2.split('@')[0]}!`
````

Linha 16395:
````javascript
resultado += `🤝 *EMPATE!*`
````

Linha 16403:
````javascript
proximaPergunta = game.perguntas[game.perguntaAtual]
````

Linha 16404:
````javascript
respostaMsg = acertou ? `✅ *CORRETO!*` : `❌ *ERRADO!*\n✅ Resposta: ${perguntaAtual.pergunta.d}`
````

Linha 16405:
````javascript
respostaMsg += `\n\n🎯 *Pergunta ${game.perguntaAtual + 1}/${game.perguntas.length}*\n`
````

Linha 16406:
````javascript
respostaMsg += `📂 Categoria: ${proximaPergunta.categoria}\n\n`
````

Linha 16407:
````javascript
respostaMsg += `❓ ${proximaPergunta.pergunta.p}\n\n`
````

Linha 16408:
````javascript
respostaMsg += `💡 É a vez de @${game.turno.split('@')[0]} responder!\n`
````

Linha 16409:
````javascript
respostaMsg += `Use: ${prefix}dueloquiz [resposta]`
````

Linha 16416:
````javascript
game = global.dueloQuizGames[gameKey]
````

Linha 16417:
````javascript
perguntaAtual = game.perguntas[game.perguntaAtual]
````

Linha 16419:
````javascript
status = `⚔️ *DUELO DE QUIZ*\n\n`
````

Linha 16420:
````javascript
status += `@${game.jogador1.split('@')[0]} vs @${game.jogador2.split('@')[0]}\n\n`
````

Linha 16421:
````javascript
status += `🎯 *Pergunta ${game.perguntaAtual + 1}/${game.perguntas.length}*\n`
````

Linha 16422:
````javascript
status += `📂 Categoria: ${perguntaAtual.categoria}\n\n`
````

Linha 16423:
````javascript
status += `❓ ${perguntaAtual.pergunta.p}\n\n`
````

Linha 16424:
````javascript
status += `⏭️ Turno: @${game.turno.split('@')[0]}\n`
````

Linha 16425:
````javascript
status += `💡 Use: ${prefix}dueloquiz [resposta]`
````



### Retorno de normalizar — [start/dados/src/utils/helpers.js:215](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:215>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 216:
````javascript
return '';
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(quizPath, 'utf-8')
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
16229: se (!isGroup)
16242: se (!global.dueloQuizGames)
16243: se (!global.dueloQuizChallenges)
16248: se (menc_os2 && menc_os2 !== sender)
16250: se (global.dueloQuizChallenges[gameKey] && Date.now() - global.dueloQuizChallenges[gameKey].created > 60000)
16255: se (global.dueloQuizGames[gameKey] && Date.now() - global.dueloQuizGames[gameKey].iniciado > 300000)
16262: se (numPerguntas < 3 || numPerguntas > 20)
16266: se (global.dueloQuizChallenges[gameKey] || global.dueloQuizGames[gameKey])
16282: se (args[0]?.toLowerCase() === 'aceitar')
16285: se (!challenge || challenge.challenged !== sender || challenge.status !== 'pending')
16289: se (Date.now() - challenge.created > 60000)
16317: se (!perguntasUsadas.has(pergunta.id))
16324: se (perguntasSelecionadas.length < challenge.numPerguntas)
16347: se (global.dueloQuizGames[gameKey] && args.length > 0 && args[0].toLowerCase() !== 'aceitar')
16350: se (game.status !== 'active')
16355: se (game.turno !== sender)
16366: se (sender === game.jogador1)
16379: se (game.perguntaAtual >= game.perguntas.length)
16390: se (acertos1 > acertos2)
16392: se (acertos2 > acertos1)
16415: se (global.dueloQuizGames[gameKey])
````
Barreiras locais de papel/contexto:

index.js:16229
````javascript
if (!isGroup) return reply('⚔️ Este jogo só funciona em grupos!');
````

**Local:** [index.js:16227](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:16227>) até linha 16432.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'dueloquiz':
      case 'duelo': {
        if (!isGroup) return reply('⚔️ Este jogo só funciona em grupos!');

        // Carregar perguntas do JSON
        const quizPath = pathz.join(__dirname, 'funcs', 'json', 'quiz.json');
        let quizDB = {};
        try {
          quizDB = JSON.parse(fs.readFileSync(quizPath, 'utf-8'));
        } catch (e) {
          console.error('Erro ao carregar quiz.json:', e);
          quizDB = { 'geral': [{ p: 'Qual é o maior planeta?', r: ['jupiter'], d: 'Júpiter' }] };
        }

        // Estado dos duelos
        if (!global.dueloQuizGames) global.dueloQuizGames = {};
        if (!global.dueloQuizChallenges) global.dueloQuizChallenges = {};

        const gameKey = isGroup ? from : sender;

        // Desafiar alguém
        if (menc_os2 && menc_os2 !== sender) {
          // Limpar desafios expirados (60 segundos)
          if (global.dueloQuizChallenges[gameKey] && Date.now() - global.dueloQuizChallenges[gameKey].created > 60000) {
            delete global.dueloQuizChallenges[gameKey];
          }
          
          // Limpar jogos abandonados (5 minutos sem atividade)
          if (global.dueloQuizGames[gameKey] && Date.now() - global.dueloQuizGames[gameKey].iniciado > 300000) {
            delete global.dueloQuizGames[gameKey];
          }
          
          // Verificar quantidade de perguntas
          const numPerguntas = parseInt(args.find(arg => !isNaN(parseInt(arg)))) || 5;
          
          if (numPerguntas < 3 || numPerguntas > 20) {
            return reply('❌ Número de perguntas inválido! Use entre 3 e 20 perguntas.\n\n💡 Exemplo: ${prefix}dueloquiz @usuario 10');
          }

          if (global.dueloQuizChallenges[gameKey] || global.dueloQuizGames[gameKey]) {
            return reply('⚠️ Já existe um duelo ou desafio pendente neste grupo!');
          }

          global.dueloQuizChallenges[gameKey] = {
            challenger: sender,
            challenged: menc_os2,
            numPerguntas: numPerguntas,
            status: 'pending',
            created: Date.now()
          };

          return reply(`⚔️ *DESAFIO DE QUIZ*\n\n@${sender.split('@')[0]} desafiou @${menc_os2.split('@')[0]} para um duelo de ${numPerguntas} perguntas!\n\n💡 O desafiado deve usar: ${prefix}dueloquiz aceitar\n⏱️ O desafio expira em 60 segundos.`, { mentions: [sender, menc_os2] });
        }

        // Aceitar desafio
        if (args[0]?.toLowerCase() === 'aceitar') {
          const challenge = global.dueloQuizChallenges[gameKey];
          
          if (!challenge || challenge.challenged !== sender || challenge.status !== 'pending') {
            return reply('❌ Não há desafio pendente para você aceitar!');
          }

          if (Date.now() - challenge.created > 60000) {
            delete global.dueloQuizChallenges[gameKey];
            return reply('⏰ O desafio expirou!');
          }

          // Selecionar perguntas aleatórias de categorias diferentes
          const categoriasDisponiveis = Object.keys(quizDB);
          const perguntasSelecionadas = [];
          const categoriasUsadas = new Set();
          const perguntasUsadas = new Set();

          // Coletar todas as perguntas disponíveis
          const todasPerguntas = [];
          categoriasDisponiveis.forEach(cat => {
            quizDB[cat].forEach((pergunta, idx) => {
              todasPerguntas.push({
                categoria: cat,
                pergunta: pergunta,
                id: `${cat}_${idx}`
              });
            });
          });

          // Selecionar perguntas aleatórias sem repetir
          while (perguntasSelecionadas.length < challenge.numPerguntas && todasPerguntas.length > 0) {
            const idx = Math.floor(Math.random() * todasPerguntas.length);
            const pergunta = todasPerguntas.splice(idx, 1)[0];
            
            if (!perguntasUsadas.has(pergunta.id)) {
              perguntasSelecionadas.push(pergunta);
              perguntasUsadas.add(pergunta.id);
              categoriasUsadas.add(pergunta.categoria);
            }
          }

          if (perguntasSelecionadas.length < challenge.numPerguntas) {
            return reply(`❌ Não há perguntas suficientes no banco de dados!`);
          }

          global.dueloQuizGames[gameKey] = {
            jogador1: challenge.challenger,
            jogador2: challenge.challenged,
            perguntas: perguntasSelecionadas,
            perguntaAtual: 0,
            respostas1: [],
            respostas2: [],
            turno: challenge.challenger, // Jogador 1 começa
            status: 'active',
            iniciado: Date.now()
          };

          delete global.dueloQuizChallenges[gameKey];

          const primeiraPergunta = perguntasSelecionadas[0];
          return reply(`⚔️ *DUELO DE QUIZ INICIADO!*\n\n@${challenge.challenger.split('@')[0]} vs @${challenge.challenged.split('@')[0]}\n\n📊 ${challenge.numPerguntas} perguntas\n\n🎯 *Pergunta 1/${challenge.numPerguntas}*\n📂 Categoria: ${primeiraPergunta.categoria}\n\n❓ ${primeiraPergunta.pergunta.p}\n\n💡 É a vez de @${challenge.challenger.split('@')[0]} responder!\nUse: ${prefix}dueloquiz [resposta]`, { mentions: [challenge.challenger, challenge.challenged] });
        }

        // Processar resposta
        if (global.dueloQuizGames[gameKey] && args.length > 0 && args[0].toLowerCase() !== 'aceitar') {
          const game = global.dueloQuizGames[gameKey];
          
          if (game.status !== 'active') {
            return reply('❌ Este duelo já terminou!');
          }

          // Verificar se é a vez do jogador
          if (game.turno !== sender) {
            return reply('⏳ Não é sua vez! Aguarde o oponente.');
          }

          const perguntaAtual = game.perguntas[game.perguntaAtual];
          const resposta = normalizar(args.join(' ').toLowerCase());
          const acertou = perguntaAtual.pergunta.r.some(r => 
            normalizar(r) === resposta || resposta.includes(normalizar(r))
          );

          // Registrar resposta
          if (sender === game.jogador1) {
            game.respostas1.push({ acertou, tempo: Date.now() - game.iniciado });
          } else {
            game.respostas2.push({ acertou, tempo: Date.now() - game.iniciado });
          }

          // Avançar pergunta
          game.perguntaAtual++;
          
          // Trocar turno
          game.turno = sender === game.jogador1 ? game.jogador2 : game.jogador1;

          // Verificar se terminou
          if (game.perguntaAtual >= game.perguntas.length) {
            game.status = 'finished';
            
            const acertos1 = game.respostas1.filter(r => r.acertou).length;
            const acertos2 = game.respostas2.filter(r => r.acertou).length;
            
            let resultado = `⚔️ *DUELO FINALIZADO!*\n\n`;
            resultado += `📊 *Resultado:*\n`;
            resultado += `@${game.jogador1.split('@')[0]}: ${acertos1}/${game.perguntas.length} acertos\n`;
            resultado += `@${game.jogador2.split('@')[0]}: ${acertos2}/${game.perguntas.length} acertos\n\n`;

            if (acertos1 > acertos2) {
              resultado += `🏆 *VENCEDOR:* @${game.jogador1.split('@')[0]}!`;
            } else if (acertos2 > acertos1) {
              resultado += `🏆 *VENCEDOR:* @${game.jogador2.split('@')[0]}!`;
            } else {
              resultado += `🤝 *EMPATE!*`;
            }

            delete global.dueloQuizGames[gameKey];
            return reply(resultado, { mentions: [game.jogador1, game.jogador2] });
          }

          // Mostrar resultado e próxima pergunta
          const proximaPergunta = game.perguntas[game.perguntaAtual];
          let respostaMsg = acertou ? `✅ *CORRETO!*` : `❌ *ERRADO!*\n✅ Resposta: ${perguntaAtual.pergunta.d}`;
          respostaMsg += `\n\n🎯 *Pergunta ${game.perguntaAtual + 1}/${game.perguntas.length}*\n`;
          respostaMsg += `📂 Categoria: ${proximaPergunta.categoria}\n\n`;
          respostaMsg += `❓ ${proximaPergunta.pergunta.p}\n\n`;
          respostaMsg += `💡 É a vez de @${game.turno.split('@')[0]} responder!\n`;
          respostaMsg += `Use: ${prefix}dueloquiz [resposta]`;

          return reply(respostaMsg, { mentions: [game.jogador1, game.jogador2] });
        }

        // Ver status do duelo
        if (global.dueloQuizGames[gameKey]) {
          const game = global.dueloQuizGames[gameKey];
          const perguntaAtual = game.perguntas[game.perguntaAtual];
          
          let status = `⚔️ *DUELO DE QUIZ*\n\n`;
          status += `@${game.jogador1.split('@')[0]} vs @${game.jogador2.split('@')[0]}\n\n`;
          status += `🎯 *Pergunta ${game.perguntaAtual + 1}/${game.perguntas.length}*\n`;
          status += `📂 Categoria: ${perguntaAtual.categoria}\n\n`;
          status += `❓ ${perguntaAtual.pergunta.p}\n\n`;
          status += `⏭️ Turno: @${game.turno.split('@')[0]}\n`;
          status += `💡 Use: ${prefix}dueloquiz [resposta]`;

          return reply(status, { mentions: [game.jogador1, game.jogador2] });
        }

        // Mostrar ajuda
        return reply(`⚔️ *DUELO DE QUIZ*\n\n💡 *Como jogar:*\n\n1️⃣ Desafie alguém:\n${prefix}dueloquiz @usuario [número]\n\n2️⃣ O desafiado aceita:\n${prefix}dueloquiz aceitar\n\n3️⃣ Respondam as perguntas alternadamente!\n\n🏆 Quem acertar mais perguntas vence!\n\n📌 Exemplo: ${prefix}dueloquiz @usuario 10`);
      }
````

### Funções vinculadas

- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`pathz.join`, `JSON.parse`, `fs.readFileSync`, `console.error`, `Date.now`, `parseInt`, `args.find`, `isNaN`, `sender.split`, `menc_os2.split`, `args[0]?.toLowerCase`, `Object.keys`, `categoriasDisponiveis.forEach`, `quizDB[cat].forEach`, `todasPerguntas.push`, `Math.floor`, `Math.random`, `todasPerguntas.splice`, `perguntasUsadas.has`, `perguntasSelecionadas.push`, `perguntasUsadas.add`, `categoriasUsadas.add`, `challenge.challenger.split`, `challenge.challenged.split`, `args[0].toLowerCase`, `args.join(' ').toLowerCase`, `args.join`, `perguntaAtual.pergunta.r.some`, `resposta.includes`, `game.respostas1.push`, `game.respostas2.push`, `game.respostas1.filter`, `game.respostas2.filter`, `game.jogador1.split`, `game.jogador2.split`, `game.turno.split`


# C0200 — !cacapalavras

---
**Comando(s):** `!cacapalavras` / `!cacapalavra` / `!caca`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:16561 — `reply`:

````javascript
reply(`❌ "${args.join(' ')}" não está na lista de palavras!\n\n📋 Palavras encontradas: ${game.palavrasEncontradas.length}/${game.palavras.length}\n💡 Tente novamente: ${prefix}cacapalavras [palavra]`)
````

Envio em index.js:16566 — `reply`:

````javascript
reply(`⚠️ Você já encontrou a palavra "${palavraEncontrada}"!\n\n📋 Palavras encontradas: ${game.palavrasEncontradas.length}/${game.palavras.length}`)
````

Envio em index.js:16576 — `reply`:

````javascript
reply(`🎉 *PARABÉNS!*\n\n✅ Você encontrou todas as palavras!\n\n📋 Palavras: ${game.palavras.join(', ')}\n⏱️ Tempo: ${tempoDecorrido}s\n🏆 Excelente trabalho!`)
````

Envio em index.js:16579 — `reply`:

````javascript
reply(`✅ *PALAVRA ENCONTRADA!*\n\n📝 "${palavraEncontrada}"\n\n📋 Progresso: ${game.palavrasEncontradas.length}/${game.palavras.length}\n💡 Continue procurando: ${prefix}cacapalavras [palavra]`)
````

Envio em index.js:16597 — `reply`:

````javascript
reply(status)
````

Envio em index.js:16611 — `reply`:

````javascript
reply(`❌ Não há palavras suficientes para a dificuldade "${dificuldade}"!`)
````

Envio em index.js:16641 — `reply`:

````javascript
reply(msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 16441:
````javascript
cacaPath = pathz.join(__dirname, 'funcs', 'json', 'cacapalavras.json')
````

Linha 16442:
````javascript
configCaca = {
          tamanho: 15,
          dificuldades: {
            facil: { palavras: 5, tamanhoMin: 4, tamanhoMax: 6 },
            medio: { palavras: 7, tamanhoMin: 5, tamanhoMax: 8 },
            dificil: { palavras: 10, tamanhoMin: 6, tamanhoMax: 10 }
          }
        }
````

Linha 16453:
````javascript
cacaData = JSON.parse(fs.readFileSync(cacaPath, 'utf-8'))
````

Linha 16454:
````javascript
configCaca = { ...configCaca, ...cacaData.config }
````

Linha 16462:
````javascript
gameKey = isGroup ? from : sender
````

Linha 16466:
````javascript
grade = Array(tamanho).fill(null).map(() => Array(tamanho).fill(''))
````

Linha 16486:
````javascript
i = 0
````

Linha 16521:
````javascript
i = 0
````

Linha 16522:
````javascript
j = 0
````

Linha 16533:
````javascript
formatarGrade = (grade) => {
          let resultado = '   ';
          for (let i = 0; i < grade.length; i++) {
            resultado += String.fromCharCode(65 + i) + ' ';
          }
          resultado += '\n';
          
          for (let i = 0; i < grade.length; i++) {
            resultado += `${(i + 1).toString().padStart(2)} `;
            for (let j = 0; j < grade[i].length; j++) {
              resultado += grade[i][j] + ' ';
            }
            resultado += '\n';
          }
          return resultado;
        }
````

Linha 16534:
````javascript
resultado = '   '
````

Linha 16535:
````javascript
i = 0
````

Linha 16536:
````javascript
resultado += String.fromCharCode(65 + i) + ' '
````

Linha 16538:
````javascript
resultado += '\n'
````

Linha 16540:
````javascript
i = 0
````

Linha 16541:
````javascript
resultado += `${(i + 1).toString().padStart(2)} `
````

Linha 16542:
````javascript
j = 0
````

Linha 16543:
````javascript
resultado += grade[i][j] + ' '
````

Linha 16545:
````javascript
resultado += '\n'
````

Linha 16552:
````javascript
game = global.cacaPalavrasGames[gameKey]
````

Linha 16553:
````javascript
palavraChutada = normalizar(args.join(' ').toUpperCase())
````

Linha 16556:
````javascript
palavraEncontrada = game.palavras.find(p => 
            normalizar(p) === palavraChutada
          )
````

Linha 16574:
````javascript
tempoDecorrido = ((Date.now() - game.iniciado) / 1000).toFixed(1)
````

Linha 16584:
````javascript
game = global.cacaPalavrasGames[gameKey]
````

Linha 16585:
````javascript
restantes = game.palavras.length - game.palavrasEncontradas.length
````

Linha 16586:
````javascript
status = `🔍 *CAÇA PALAVRAS*\n\n`
````

Linha 16587:
````javascript
status += `📊 Progresso: ${game.palavrasEncontradas.length}/${game.palavras.length}\n`
````

Linha 16588:
````javascript
status += `🔎 Faltam ${restantes} palavra${restantes !== 1 ? 's' : ''} para encontrar!\n\n`
````

Linha 16589:
````javascript
status += `📋 *Palavras encontradas:*\n`
````

Linha 16591:
````javascript
status += game.palavrasEncontradas.join(', ') + '\n\n'
````

Linha 16593:
````javascript
status += 'Nenhuma ainda\n\n'
````

Linha 16595:
````javascript
status += `\`\`\`${formatarGrade(game.grade)}\`\`\`\n\n`
````

Linha 16596:
````javascript
status += `💡 Use: ${prefix}cacapalavras [palavra]`
````

Linha 16601:
````javascript
dificuldade = args[0]?.toLowerCase() || 'medio'
````

Linha 16602:
````javascript
configDificuldade = configCaca.dificuldades[dificuldade] || configCaca.dificuldades.medio
````

Linha 16615:
````javascript
palavrasSelecionadas = []
````

Linha 16617:
````javascript
i = 0
````

Linha 16633:
````javascript
msg = `🔍 *CAÇA PALAVRAS - Novo Jogo!*\n\n`
````

Linha 16634:
````javascript
msg += `📊 Dificuldade: ${dificuldade.toUpperCase()}\n`
````

Linha 16635:
````javascript
msg += `📋 Encontre ${palavrasSelecionadas.length} palavras escondidas na grade!\n\n`
````

Linha 16636:
````javascript
msg += `\`\`\`${formatarGrade(grade)}\`\`\`\n\n`
````

Linha 16637:
````javascript
msg += `🔎 Procure palavras na horizontal, vertical ou diagonal!\n`
````

Linha 16638:
````javascript
msg += `💡 Use: ${prefix}cacapalavras [palavra]\n`
````

Linha 16639:
````javascript
msg += `📌 Dica: As palavras têm de ${configDificuldade.tamanhoMin} a ${configDificuldade.tamanhoMax} letras`
````



### Retorno de normalizar — [start/dados/src/utils/helpers.js:215](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:215>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 216:
````javascript
return '';
````

### Retorno de formatarGrade — [index.js:16533](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:16533>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 16547:
````javascript
return resultado;
````

Montagem dos retornos:

Linha 16534:
````javascript
resultado = '   '
````

Linha 16535:
````javascript
i = 0
````

Linha 16536:
````javascript
resultado += String.fromCharCode(65 + i) + ' '
````

Linha 16538:
````javascript
resultado += '\n'
````

Linha 16540:
````javascript
i = 0
````

Linha 16541:
````javascript
resultado += `${(i + 1).toString().padStart(2)} `
````

Linha 16542:
````javascript
j = 0
````

Linha 16543:
````javascript
resultado += grade[i][j] + ' '
````

Linha 16545:
````javascript
resultado += '\n'
````

### Retorno de gerarGrade — [index.js:16465](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:16465>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 16529:
````javascript
return { grade, palavrasPosicionadas };
````

Montagem dos retornos:

Linha 16466:
````javascript
grade = Array(tamanho).fill(null).map(() => Array(tamanho).fill(''))
````

Linha 16470:
````javascript
palavrasPosicionadas = []
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(cacaPath, 'utf-8')
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
16461: se (!global.cacaPalavrasGames)
16499: se (l < 0 || l >= tamanho || c < 0 || c >= tamanho || 
                    (grade[l][c] !== '' && grade[l][c] !== palavra[i].toUpperCase()))
16507: se (cabe)
16523: se (grade[i][j] === '')
16551: se (global.cacaPalavrasGames[gameKey] && args.length > 0)
16560: se (!palavraEncontrada)
16565: se (game.palavrasEncontradas.includes(palavraEncontrada))
16573: se (game.palavrasEncontradas.length === game.palavras.length)
16583: se (global.cacaPalavrasGames[gameKey])
16590: se (game.palavrasEncontradas.length > 0)
16610: se (palavrasFiltradas.length < configDificuldade.palavras)
````
Seletores internos (não confundir um estado interno com um comando digitável):

````javascript
[
  {
    "expression": "direcao",
    "line": 16488,
    "cases": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7"
    ]
  }
]
````

**Local:** [index.js:16437](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:16437>) até linha 16643.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'cacapalavras':
      case 'cacapalavra':
      case 'caca': {
        // Carregar configuração e palavras do JSON
        const cacaPath = pathz.join(__dirname, 'funcs', 'json', 'cacapalavras.json');
        let configCaca = {
          tamanho: 15,
          dificuldades: {
            facil: { palavras: 5, tamanhoMin: 4, tamanhoMax: 6 },
            medio: { palavras: 7, tamanhoMin: 5, tamanhoMax: 8 },
            dificil: { palavras: 10, tamanhoMin: 6, tamanhoMax: 10 }
          }
        };
        let palavrasCaca = ['amor', 'fogo', 'gato', 'hora', 'jogo', 'rosa', 'vida', 'água', 'amigo', 'barco'];
        
        try {
          const cacaData = JSON.parse(fs.readFileSync(cacaPath, 'utf-8'));
          configCaca = { ...configCaca, ...cacaData.config };
          palavrasCaca = cacaData.palavras || palavrasCaca;
        } catch (e) {
          console.error('Erro ao carregar cacapalavras.json:', e);
        }

        // Estado dos jogos
        if (!global.cacaPalavrasGames) global.cacaPalavrasGames = {};
        const gameKey = isGroup ? from : sender;

        // Função para gerar grade de caça palavras
        const gerarGrade = (palavras, tamanho) => {
          const grade = Array(tamanho).fill(null).map(() => Array(tamanho).fill(''));
          const letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
          
          // Posicionar palavras
          const palavrasPosicionadas = [];
          
          for (const palavra of palavras) {
            let posicionado = false;
            let tentativas = 0;
            
            while (!posicionado && tentativas < 50) {
              tentativas++;
              const direcao = Math.floor(Math.random() * 8); // 0-7: horizontal, vertical, diagonais
              const linha = Math.floor(Math.random() * tamanho);
              const coluna = Math.floor(Math.random() * tamanho);
              
              // Verificar se cabe
              let cabe = true;
              const posicoes = [];
              
              for (let i = 0; i < palavra.length; i++) {
                let l, c;
                switch (direcao) {
                  case 0: l = linha; c = coluna + i; break; // Horizontal →
                  case 1: l = linha; c = coluna - i; break; // Horizontal ←
                  case 2: l = linha + i; c = coluna; break; // Vertical ↓
                  case 3: l = linha - i; c = coluna; break; // Vertical ↑
                  case 4: l = linha + i; c = coluna + i; break; // Diagonal ↘
                  case 5: l = linha + i; c = coluna - i; break; // Diagonal ↙
                  case 6: l = linha - i; c = coluna + i; break; // Diagonal ↗
                  case 7: l = linha - i; c = coluna - i; break; // Diagonal ↖
                }
                
                if (l < 0 || l >= tamanho || c < 0 || c >= tamanho || 
                    (grade[l][c] !== '' && grade[l][c] !== palavra[i].toUpperCase())) {
                  cabe = false;
                  break;
                }
                posicoes.push({ linha: l, coluna: c, letra: palavra[i].toUpperCase() });
              }
              
              if (cabe) {
                posicoes.forEach(pos => {
                  grade[pos.linha][pos.coluna] = pos.letra;
                });
                palavrasPosicionadas.push({
                  palavra: palavra.toUpperCase(),
                  posicoes: posicoes
                });
                posicionado = true;
              }
            }
          }
          
          // Preencher espaços vazios com letras aleatórias
          for (let i = 0; i < tamanho; i++) {
            for (let j = 0; j < tamanho; j++) {
              if (grade[i][j] === '') {
                grade[i][j] = letras[Math.floor(Math.random() * letras.length)];
              }
            }
          }
          
          return { grade, palavrasPosicionadas };
        };

        // Função para formatar grade
        const formatarGrade = (grade) => {
          let resultado = '   ';
          for (let i = 0; i < grade.length; i++) {
            resultado += String.fromCharCode(65 + i) + ' ';
          }
          resultado += '\n';
          
          for (let i = 0; i < grade.length; i++) {
            resultado += `${(i + 1).toString().padStart(2)} `;
            for (let j = 0; j < grade[i].length; j++) {
              resultado += grade[i][j] + ' ';
            }
            resultado += '\n';
          }
          return resultado;
        };

        // Verificar resposta
        if (global.cacaPalavrasGames[gameKey] && args.length > 0) {
          const game = global.cacaPalavrasGames[gameKey];
          const palavraChutada = normalizar(args.join(' ').toUpperCase());
          
          // Verificar se a palavra está na lista
          const palavraEncontrada = game.palavras.find(p => 
            normalizar(p) === palavraChutada
          );
          
          if (!palavraEncontrada) {
            return reply(`❌ "${args.join(' ')}" não está na lista de palavras!\n\n📋 Palavras encontradas: ${game.palavrasEncontradas.length}/${game.palavras.length}\n💡 Tente novamente: ${prefix}cacapalavras [palavra]`);
          }
          
          // Verificar se já encontrou
          if (game.palavrasEncontradas.includes(palavraEncontrada)) {
            return reply(`⚠️ Você já encontrou a palavra "${palavraEncontrada}"!\n\n📋 Palavras encontradas: ${game.palavrasEncontradas.length}/${game.palavras.length}`);
          }
          
          // Adicionar à lista de encontradas
          game.palavrasEncontradas.push(palavraEncontrada);
          
          // Verificar vitória
          if (game.palavrasEncontradas.length === game.palavras.length) {
            const tempoDecorrido = ((Date.now() - game.iniciado) / 1000).toFixed(1);
            delete global.cacaPalavrasGames[gameKey];
            return reply(`🎉 *PARABÉNS!*\n\n✅ Você encontrou todas as palavras!\n\n📋 Palavras: ${game.palavras.join(', ')}\n⏱️ Tempo: ${tempoDecorrido}s\n🏆 Excelente trabalho!`);
          }
          
          return reply(`✅ *PALAVRA ENCONTRADA!*\n\n📝 "${palavraEncontrada}"\n\n📋 Progresso: ${game.palavrasEncontradas.length}/${game.palavras.length}\n💡 Continue procurando: ${prefix}cacapalavras [palavra]`);
        }

        // Verificar se há jogo ativo
        if (global.cacaPalavrasGames[gameKey]) {
          const game = global.cacaPalavrasGames[gameKey];
          const restantes = game.palavras.length - game.palavrasEncontradas.length;
          let status = `🔍 *CAÇA PALAVRAS*\n\n`;
          status += `📊 Progresso: ${game.palavrasEncontradas.length}/${game.palavras.length}\n`;
          status += `🔎 Faltam ${restantes} palavra${restantes !== 1 ? 's' : ''} para encontrar!\n\n`;
          status += `📋 *Palavras encontradas:*\n`;
          if (game.palavrasEncontradas.length > 0) {
            status += game.palavrasEncontradas.join(', ') + '\n\n';
          } else {
            status += 'Nenhuma ainda\n\n';
          }
          status += `\`\`\`${formatarGrade(game.grade)}\`\`\`\n\n`;
          status += `💡 Use: ${prefix}cacapalavras [palavra]`;
          return reply(status);
        }

        // Escolher dificuldade
        const dificuldade = args[0]?.toLowerCase() || 'medio';
        const configDificuldade = configCaca.dificuldades[dificuldade] || configCaca.dificuldades.medio;
        
        // Filtrar palavras por tamanho
        const palavrasFiltradas = palavrasCaca.filter(p => 
          p.length >= configDificuldade.tamanhoMin && 
          p.length <= configDificuldade.tamanhoMax
        );
        
        if (palavrasFiltradas.length < configDificuldade.palavras) {
          return reply(`❌ Não há palavras suficientes para a dificuldade "${dificuldade}"!`);
        }
        
        // Selecionar palavras aleatórias
        const palavrasSelecionadas = [];
        const palavrasDisponiveis = [...palavrasFiltradas];
        for (let i = 0; i < configDificuldade.palavras; i++) {
          const idx = Math.floor(Math.random() * palavrasDisponiveis.length);
          palavrasSelecionadas.push(palavrasDisponiveis.splice(idx, 1)[0]);
        }

        // Gerar grade
        const { grade, palavrasPosicionadas } = gerarGrade(palavrasSelecionadas, configCaca.tamanho);
        
        global.cacaPalavrasGames[gameKey] = {
          grade: grade,
          palavras: palavrasSelecionadas.map(p => p.toUpperCase()),
          palavrasEncontradas: [],
          dificuldade: dificuldade,
          iniciado: Date.now()
        };

        let msg = `🔍 *CAÇA PALAVRAS - Novo Jogo!*\n\n`;
        msg += `📊 Dificuldade: ${dificuldade.toUpperCase()}\n`;
        msg += `📋 Encontre ${palavrasSelecionadas.length} palavras escondidas na grade!\n\n`;
        msg += `\`\`\`${formatarGrade(grade)}\`\`\`\n\n`;
        msg += `🔎 Procure palavras na horizontal, vertical ou diagonal!\n`;
        msg += `💡 Use: ${prefix}cacapalavras [palavra]\n`;
        msg += `📌 Dica: As palavras têm de ${configDificuldade.tamanhoMin} a ${configDificuldade.tamanhoMax} letras`;

        await reply(msg);
        break;
      }
````

### Funções vinculadas

- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)
- [formatarGrade — index.js:16533](../funcoes/F00109.md)
- [gerarGrade — index.js:16465](../funcoes/F00108.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`pathz.join`, `JSON.parse`, `fs.readFileSync`, `console.error`, `Array(tamanho).fill(null).map`, `Array(tamanho).fill`, `Array`, `Math.floor`, `Math.random`, `palavra[i].toUpperCase`, `posicoes.push`, `posicoes.forEach`, `palavrasPosicionadas.push`, `palavra.toUpperCase`, `String.fromCharCode`, `(i + 1).toString().padStart`, `(i + 1).toString`, `args.join(' ').toUpperCase`, `args.join`, `game.palavras.find`, `game.palavrasEncontradas.includes`, `game.palavrasEncontradas.push`, `((Date.now() - game.iniciado) / 1000).toFixed`, `Date.now`, `game.palavras.join`, `game.palavrasEncontradas.join`, `args[0]?.toLowerCase`, `palavrasCaca.filter`, `palavrasSelecionadas.push`, `palavrasDisponiveis.splice`, `palavrasSelecionadas.map`, `p.toUpperCase`, `dificuldade.toUpperCase`
