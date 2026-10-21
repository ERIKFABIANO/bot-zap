# Catálogo — C0101 a C0150

Parte do inventário estático. Consulte README e REGRAS-GLOBAIS antes de interpretar permissões e condições.

# C0101 — !desequipar

---
**Comando(s):** `!desequipar` / `!unequip`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:10111 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:10112 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:10124 — `reply`:

````javascript
reply(text)
````

Envio em index.js:10137 — `reply`:

````javascript
reply(`❌ Slot inválido!\n\n💡 Use: arma, armadura, elmo, botas, escudo ou acessório`)
````

Envio em index.js:10141 — `reply`:

````javascript
reply(`❌ Você não tem nada equipado no slot ${slotName}!`)
````

Envio em index.js:10147 — `reply`:

````javascript
reply('❌ Item inválido!')
````

Envio em index.js:10155 — `reply`:

````javascript
reply(`✅ *${item.name}* foi removido e devolvido ao inventário!`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 10114:
````javascript
econ = loadEconomy()
````

Linha 10115:
````javascript
me = getEcoUser(econ, sender)
````

Linha 10120:
````javascript
slotName = q?.toLowerCase().trim()
````

Linha 10122:
````javascript
text = `❌ Informe o slot para desequipar!\n\n💡 Uso: ${prefix}desequipar <slot>\n`
````

Linha 10123:
````javascript
text += `📦 Slots disponíveis: arma, armadura, elmo, botas, escudo, acessório`
````

Linha 10128:
````javascript
slot = null
````

Linha 10129:
````javascript
slot = 'weapon'
````

Linha 10130:
````javascript
slot = 'armor'
````

Linha 10131:
````javascript
slot = 'helmet'
````

Linha 10132:
````javascript
slot = 'boots'
````

Linha 10133:
````javascript
slot = 'shield'
````

Linha 10134:
````javascript
slot = 'accessory'
````

Linha 10144:
````javascript
itemId = me.equipment[slot]
````

Linha 10145:
````javascript
item = econ.shop[itemId]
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
10111: se (!isGroup)
10112: se (!groupData.modorpg)
10117: se (!me.equipment)
10118: se (!me.inventory)
10121: se (!slotName)
10129: se (slotName.includes('arma') || slotName.includes('weapon'))
10130: se (slotName.includes('armadura') || slotName.includes('armor'))
10131: se (slotName.includes('elmo') || slotName.includes('helmet'))
10132: se (slotName.includes('botas') || slotName.includes('boots'))
10133: se (slotName.includes('escudo') || slotName.includes('shield'))
10134: se (slotName.includes('acessório') || slotName.includes('accessory') || slotName.includes('anel'))
10136: se (!slot)
10140: se (!me.equipment[slot])
10146: se (!item)
````
Barreiras locais de papel/contexto:

index.js:10111
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:10109](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:10109>) até linha 10156.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'desequipar':
      case 'unequip': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        if (!me.equipment) me.equipment = { weapon: null, armor: null, helmet: null, boots: null, shield: null, accessory: null };
        if (!me.inventory) me.inventory = {};
        
        const slotName = q?.toLowerCase().trim();
        if (!slotName) {
          let text = `❌ Informe o slot para desequipar!\n\n💡 Uso: ${prefix}desequipar <slot>\n`;
          text += `📦 Slots disponíveis: arma, armadura, elmo, botas, escudo, acessório`;
          return reply(text);
        }
        
        // Mapeia nomes de slot
        let slot = null;
        if (slotName.includes('arma') || slotName.includes('weapon')) slot = 'weapon';
        else if (slotName.includes('armadura') || slotName.includes('armor')) slot = 'armor';
        else if (slotName.includes('elmo') || slotName.includes('helmet')) slot = 'helmet';
        else if (slotName.includes('botas') || slotName.includes('boots')) slot = 'boots';
        else if (slotName.includes('escudo') || slotName.includes('shield')) slot = 'shield';
        else if (slotName.includes('acessório') || slotName.includes('accessory') || slotName.includes('anel')) slot = 'accessory';
        
        if (!slot) {
          return reply(`❌ Slot inválido!\n\n💡 Use: arma, armadura, elmo, botas, escudo ou acessório`);
        }
        
        if (!me.equipment[slot]) {
          return reply(`❌ Você não tem nada equipado no slot ${slotName}!`);
        }
        
        const itemId = me.equipment[slot];
        const item = econ.shop[itemId];
        if (!item) {
          return reply('❌ Item inválido!');
        }
        
        // Devolve ao inventário
        me.inventory[itemId] = (me.inventory[itemId] || 0) + 1;
        me.equipment[slot] = null;
        
        saveEconomy(econ);
        return reply(`✅ *${item.name}* foi removido e devolvido ao inventário!`);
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

`q?.toLowerCase().trim`, `q?.toLowerCase`, `slotName.includes`


# C0102 — !masmorrasolo

---
**Comando(s):** `!masmorrasolo` / `!dungeonsolo` / `!dg`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:10162 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:10163 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:10171 — `reply`:

````javascript
reply(`⏰ Você está cansado da última aventura!\n\n🕐 Aguarde *${remaining} minutos*`)
````

Envio em index.js:10200 — `reply`:

````javascript
reply(text)
````

Envio em index.js:10205 — `reply`:

````javascript
reply('❌ Masmorra inválida!')
````

Envio em index.js:10265 — `reply`:

````javascript
reply(text)
````

Envio em index.js:10284 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 10165:
````javascript
econ = loadEconomy()
````

Linha 10166:
````javascript
me = getEcoUser(econ, sender)
````

Linha 10168:
````javascript
now = Date.now()
````

Linha 10170:
````javascript
remaining = Math.ceil((7200000 - (now - me.lastDungeon)) / 60000)
````

Linha 10174:
````javascript
dungeons = [
          { name: '🕷️ Caverna das Aranhas', diff: 1, reward: [1000, 2000], exp: 100, emoji: '🕷️' },
          { name: '🧟 Cripta dos Mortos', diff: 2, reward: [2000, 4000], exp: 200, emoji: '🧟' },
          { name: '🐉 Covil do Dragão', diff: 3, reward: [5000, 10000], exp: 500, emoji: '🐉' },
          { name: '👹 Fortaleza Demoníaca', diff: 4, reward: [10000, 20000], exp: 1000, emoji: '👹' }
        ]
````

Linha 10181:
````javascript
userLevel = me.level || 1
````

Linha 10182:
````javascript
availableDungeons = dungeons.filter(d => d.diff <= Math.ceil(userLevel / 5) + 1)
````

Linha 10185:
````javascript
text = `╭━━━⊱ 🗺️ *MASMORRAS* ⊱━━━╮\n`
````

Linha 10186:
````javascript
text += `│ Aventureiro: *${pushname}*\n`
````

Linha 10187:
````javascript
text += `│ Nível: ${userLevel}\n`
````

Linha 10188:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 10191:
````javascript
text += `${i + 1}. ${d.emoji} *${d.name}*\n`
````

Linha 10192:
````javascript
text += `┌─────────────────\n`
````

Linha 10193:
````javascript
text += `│ 🎯 Dificuldade: ${'⭐'.repeat(d.diff)}\n`
````

Linha 10194:
````javascript
text += `│ 💰 Recompensa: ${d.reward[0].toLocaleString()}-${d.reward[1].toLocaleString()}\n`
````

Linha 10195:
````javascript
text += `│ ✨ EXP: ${d.exp}\n`
````

Linha 10196:
````javascript
text += `└─────────────────\n\n`
````

Linha 10199:
````javascript
text += `💡 Use ${prefix}masmorra <número>`
````

Linha 10203:
````javascript
index = parseInt(q) - 1
````

Linha 10208:
````javascript
dungeon = availableDungeons[index]
````

Linha 10215:
````javascript
reward = Math.floor(Math.random() * (dungeon.reward[1] - dungeon.reward[0])) + dungeon.reward[0]
````

Linha 10223:
````javascript
levelsGained = 0
````

Linha 10236:
````javascript
text = `╭━━━⊱ ⚔️ *VITÓRIA!* ⚔️ ⊱━━━╮\n`
````

Linha 10237:
````javascript
text += `│\n`
````

Linha 10238:
````javascript
text += `│ ${dungeon.emoji} *${dungeon.name}*\n`
````

Linha 10239:
````javascript
text += `│\n`
````

Linha 10240:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 10241:
````javascript
text += `🎉 *Você derrotou todos os monstros!*\n\n`
````

Linha 10242:
````javascript
text += `┌─⊱ 💰 *RECOMPENSAS* ⊰─┐\n`
````

Linha 10243:
````javascript
text += `│\n`
````

Linha 10244:
````javascript
text += `│ 💵 Moedas: *+${reward.toLocaleString()}*\n`
````

Linha 10245:
````javascript
text += `│ ✨ EXP: *+${dungeon.exp}*\n`
````

Linha 10248:
````javascript
text += `│\n`
````

Linha 10249:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 10250:
````javascript
text += `╭━━━⊱ � *LEVEL UP!* � ⊱━━━╮\n`
````

Linha 10251:
````javascript
text += `│\n`
````

Linha 10252:
````javascript
text += `│ 📊 Você subiu *${levelsGained}*`
````

Linha 10253:
````javascript
text += levelsGained > 1 ? ` *níveis!*\n` : ` *nível!*\n`
````

Linha 10254:
````javascript
text += `│ � Nível atual: *${me.level}*\n`
````

Linha 10255:
````javascript
text += `│\n`
````

Linha 10256:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━━╯`
````

Linha 10258:
````javascript
text += `│\n`
````

Linha 10259:
````javascript
text += `└━━━━━━━━━━━━━━━━━━━━┘`
````

Linha 10262:
````javascript
text += `\n\n🏆 *Continue assim, aventureiro!*`
````

Linha 10267:
````javascript
loss = Math.floor(me.wallet * 0.1)
````

Linha 10270:
````javascript
text = `╭━━━⊱ 💀 *DERROTA!* 💀 ⊱━━━╮\n`
````

Linha 10271:
````javascript
text += `│\n`
````

Linha 10272:
````javascript
text += `│ ${dungeon.emoji} *${dungeon.name}*\n`
````

Linha 10273:
````javascript
text += `│\n`
````

Linha 10274:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 10275:
````javascript
text += `😵 *Você foi derrotado pelos monstros...*\n\n`
````

Linha 10276:
````javascript
text += `┌─⊱ 💸 *PERDAS* ⊰─┐\n`
````

Linha 10277:
````javascript
text += `│\n`
````

Linha 10278:
````javascript
text += `│ 💵 Moedas: *-${loss.toLocaleString()}*\n`
````

Linha 10279:
````javascript
text += `│\n`
````

Linha 10280:
````javascript
text += `└━━━━━━━━━━━━━━━━━━━━┘\n\n`
````

Linha 10281:
````javascript
text += `💪 *Fortaleça-se e tente novamente!*`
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

### Retorno de updateQuestProgress — [start/dados/src/utils/database.js:2031](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2031>)

### Retorno de saveEconomy — [start/dados/src/utils/database.js:1418](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1418>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
10162: se (!isGroup)
10163: se (!groupData.modorpg)
10169: se (me.lastDungeon && (now - me.lastDungeon) < 7200000)
10184: se (!q)
10204: se (isNaN(index) || index < 0 || index >= availableDungeons.length)
10214: se (success)
10220: se (!me.level)
10230: se (me.level > 100)
10247: se (leveledUp)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
10215: reward = Math.floor(Math.random() * (dungeon.reward[1] - dungeon.reward[0])) + dungeon.reward[0]
````
Barreiras locais de papel/contexto:

index.js:10162
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:10159](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:10159>) até linha 10287.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'masmorrasolo':
      case 'dungeonsolo':
      case 'dg': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        const now = Date.now();
        if (me.lastDungeon && (now - me.lastDungeon) < 7200000) {
          const remaining = Math.ceil((7200000 - (now - me.lastDungeon)) / 60000);
          return reply(`⏰ Você está cansado da última aventura!\n\n🕐 Aguarde *${remaining} minutos*`);
        }
        
        const dungeons = [
          { name: '🕷️ Caverna das Aranhas', diff: 1, reward: [1000, 2000], exp: 100, emoji: '🕷️' },
          { name: '🧟 Cripta dos Mortos', diff: 2, reward: [2000, 4000], exp: 200, emoji: '🧟' },
          { name: '🐉 Covil do Dragão', diff: 3, reward: [5000, 10000], exp: 500, emoji: '🐉' },
          { name: '👹 Fortaleza Demoníaca', diff: 4, reward: [10000, 20000], exp: 1000, emoji: '👹' }
        ];
        
        const userLevel = me.level || 1;
        const availableDungeons = dungeons.filter(d => d.diff <= Math.ceil(userLevel / 5) + 1);
        
        if (!q) {
          let text = `╭━━━⊱ 🗺️ *MASMORRAS* ⊱━━━╮\n`;
          text += `│ Aventureiro: *${pushname}*\n`;
          text += `│ Nível: ${userLevel}\n`;
          text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          
          availableDungeons.forEach((d, i) => {
            text += `${i + 1}. ${d.emoji} *${d.name}*\n`;
            text += `┌─────────────────\n`;
            text += `│ 🎯 Dificuldade: ${'⭐'.repeat(d.diff)}\n`;
            text += `│ 💰 Recompensa: ${d.reward[0].toLocaleString()}-${d.reward[1].toLocaleString()}\n`;
            text += `│ ✨ EXP: ${d.exp}\n`;
            text += `└─────────────────\n\n`;
          });
          
          text += `💡 Use ${prefix}masmorra <número>`;
          return reply(text);
        }
        
        const index = parseInt(q) - 1;
        if (isNaN(index) || index < 0 || index >= availableDungeons.length) {
          return reply('❌ Masmorra inválida!');
        }
        
        const dungeon = availableDungeons[index];
        const userPower = (me.power || 100) + (me.attackBonus || 0);
        const success = Math.random() < (0.7 - (dungeon.diff * 0.1) + (userPower / 1000));
        
        me.lastDungeon = now;
        
        if (success) {
          const reward = Math.floor(Math.random() * (dungeon.reward[1] - dungeon.reward[0])) + dungeon.reward[0];
          me.wallet += reward;
          me.exp = (me.exp || 0) + dungeon.exp;
          
          // Verifica level up
          if (!me.level) me.level = 1;
          const nextLevelXp = 100 * Math.pow(1.5, me.level - 1);
          let leveledUp = false;
          let levelsGained = 0;
          
          while (me.exp >= nextLevelXp) {
            me.exp -= nextLevelXp;
            me.level++;
            levelsGained++;
            leveledUp = true;
            if (me.level > 100) break; // Safety cap
          }
          
          // Atualiza missão de dungeon
          updateQuestProgress(me, 'dungeon', 1);
          
          let text = `╭━━━⊱ ⚔️ *VITÓRIA!* ⚔️ ⊱━━━╮\n`;
          text += `│\n`;
          text += `│ ${dungeon.emoji} *${dungeon.name}*\n`;
          text += `│\n`;
          text += `╰━━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          text += `🎉 *Você derrotou todos os monstros!*\n\n`;
          text += `┌─⊱ 💰 *RECOMPENSAS* ⊰─┐\n`;
          text += `│\n`;
          text += `│ 💵 Moedas: *+${reward.toLocaleString()}*\n`;
          text += `│ ✨ EXP: *+${dungeon.exp}*\n`;
          
          if (leveledUp) {
            text += `│\n`;
            text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
            text += `╭━━━⊱ � *LEVEL UP!* � ⊱━━━╮\n`;
            text += `│\n`;
            text += `│ 📊 Você subiu *${levelsGained}*`;
            text += levelsGained > 1 ? ` *níveis!*\n` : ` *nível!*\n`;
            text += `│ � Nível atual: *${me.level}*\n`;
            text += `│\n`;
            text += `╰━━━━━━━━━━━━━━━━━━━━━╯`;
          } else {
            text += `│\n`;
            text += `└━━━━━━━━━━━━━━━━━━━━┘`;
          }
          
          text += `\n\n🏆 *Continue assim, aventureiro!*`;
          
          saveEconomy(econ);
          return reply(text);
        } else {
          const loss = Math.floor(me.wallet * 0.1);
          me.wallet = Math.max(0, me.wallet - loss);
          
          let text = `╭━━━⊱ 💀 *DERROTA!* 💀 ⊱━━━╮\n`;
          text += `│\n`;
          text += `│ ${dungeon.emoji} *${dungeon.name}*\n`;
          text += `│\n`;
          text += `╰━━━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          text += `😵 *Você foi derrotado pelos monstros...*\n\n`;
          text += `┌─⊱ 💸 *PERDAS* ⊰─┐\n`;
          text += `│\n`;
          text += `│ 💵 Moedas: *-${loss.toLocaleString()}*\n`;
          text += `│\n`;
          text += `└━━━━━━━━━━━━━━━━━━━━┘\n\n`;
          text += `💪 *Fortaleça-se e tente novamente!*`;
          
          saveEconomy(econ);
          return reply(text);
        }
        break;
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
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

`Date.now`, `Math.ceil`, `dungeons.filter`, `availableDungeons.forEach`, `'⭐'.repeat`, `d.reward[0].toLocaleString`, `d.reward[1].toLocaleString`, `parseInt`, `isNaN`, `Math.random`, `Math.floor`, `Math.pow`, `reward.toLocaleString`, `Math.max`, `loss.toLocaleString`


# C0103 — !cheferpg

---
**Comando(s):** `!cheferpg` / `!bossrpg` / `!bossfight`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:10293 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:10294 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:10306 — `reply`:

````javascript
reply(`⏰ Você está exausto da última batalha!\n\n🕐 Aguarde *${hours}h ${mins}min*`)
````

Envio em index.js:10373 — `reply`:

````javascript
reply(battleLog)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 10296:
````javascript
econ = loadEconomy()
````

Linha 10297:
````javascript
me = getEcoUser(econ, sender)
````

Linha 10299:
````javascript
now = Date.now()
````

Linha 10300:
````javascript
BOSS_COOLDOWN = 4 * 60 * 60 * 1000
````

Linha 10303:
````javascript
remaining = Math.ceil((BOSS_COOLDOWN - (now - me.lastBoss)) / 60000)
````

Linha 10304:
````javascript
hours = Math.floor(remaining / 60)
````

Linha 10305:
````javascript
mins = remaining % 60
````

Linha 10309:
````javascript
bosses = [
          { name: 'Dragão Ancião', emoji: '🐉', hp: 1000, attack: 80, defense: 50, reward: 15000, xp: 500 },
          { name: 'Golem de Pedra', emoji: '🗿', hp: 1500, attack: 60, defense: 80, reward: 12000, xp: 400 },
          { name: 'Hidra Venenosa', emoji: '🐍', hp: 800, attack: 100, defense: 30, reward: 18000, xp: 600 },
          { name: 'Fênix Sombria', emoji: '🔥', hp: 700, attack: 90, defense: 40, reward: 20000, xp: 700 },
          { name: 'Kraken Abissal', emoji: '🦑', hp: 1200, attack: 70, defense: 60, reward: 16000, xp: 550 }
        ]
````

Linha 10317:
````javascript
boss = bosses[Math.floor(Math.random() * bosses.length)]
````

Linha 10318:
````javascript
playerPower = (me.power || 100) + (me.level || 1) * 10
````

Linha 10325:
````javascript
battleLog = `╭━━━⊱ 👹 *BOSS FIGHT!* ⊱━━━╮\n\n`
````

Linha 10326:
````javascript
battleLog += `${boss.emoji} *${boss.name}*\n`
````

Linha 10327:
````javascript
battleLog += `❤️ HP: ${boss.hp} | ⚔️ ATK: ${boss.attack} | 🛡️ DEF: ${boss.defense}\n\n`
````

Linha 10328:
````javascript
battleLog += `VS\n\n`
````

Linha 10329:
````javascript
battleLog += `⚔️ *${pushname}* (Poder: ${playerPower})\n\n`
````

Linha 10330:
````javascript
battleLog += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 10334:
````javascript
playerDmg = Math.max(10, Math.floor(playerPower * 0.3 + Math.random() * 30 - boss.defense * 0.2))
````

Linha 10338:
````javascript
battleLog += `⚔️ Você desferiu o golpe final! (-${playerDmg} HP)\n`
````

Linha 10356:
````javascript
battleLog += `\n╭━━━⊱ 🏆 *VITÓRIA!* ⊱━━━╮\n`
````

Linha 10357:
````javascript
battleLog += `│ Você derrotou ${boss.emoji} *${boss.name}*!\n`
````

Linha 10358:
````javascript
battleLog += `│\n`
````

Linha 10359:
````javascript
battleLog += `│ 💰 Recompensa: +${boss.reward.toLocaleString()}\n`
````

Linha 10360:
````javascript
battleLog += `│ ✨ XP: +${boss.xp}\n`
````

Linha 10361:
````javascript
battleLog += `│ 🏅 Bosses derrotados: ${me.stats.bossesDefeated}\n`
````

Linha 10362:
````javascript
battleLog += `╰━━━━━━━━━━━━━━━━━━━━╯`
````

Linha 10364:
````javascript
battleLog += `\n╭━━━⊱ 💀 *DERROTA!* ⊱━━━╮\n`
````

Linha 10365:
````javascript
battleLog += `│ ${boss.emoji} *${boss.name}* foi mais forte!\n`
````

Linha 10366:
````javascript
battleLog += `│\n`
````

Linha 10367:
````javascript
battleLog += `│ 💡 Fique mais forte e tente novamente!\n`
````

Linha 10368:
````javascript
battleLog += `│ 📈 Use ${prefix}evoluir para melhorar\n`
````

Linha 10369:
````javascript
battleLog += `╰━━━━━━━━━━━━━━━━━━━━╯`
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
10293: se (!isGroup)
10294: se (!groupData.modorpg)
10302: se (me.lastBoss && (now - me.lastBoss) < BOSS_COOLDOWN)
10337: se (bossHp <= 0)
10352: se (bossHp <= 0)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
10300: BOSS_COOLDOWN = 4 * 60 * 60 * 1000
````
Barreiras locais de papel/contexto:

index.js:10293
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:10290](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:10290>) até linha 10374.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'cheferpg':
      case 'bossrpg':
      case 'bossfight': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        const now = Date.now();
        const BOSS_COOLDOWN = 4 * 60 * 60 * 1000; // 4 horas
        
        if (me.lastBoss && (now - me.lastBoss) < BOSS_COOLDOWN) {
          const remaining = Math.ceil((BOSS_COOLDOWN - (now - me.lastBoss)) / 60000);
          const hours = Math.floor(remaining / 60);
          const mins = remaining % 60;
          return reply(`⏰ Você está exausto da última batalha!\n\n🕐 Aguarde *${hours}h ${mins}min*`);
        }
        
        const bosses = [
          { name: 'Dragão Ancião', emoji: '🐉', hp: 1000, attack: 80, defense: 50, reward: 15000, xp: 500 },
          { name: 'Golem de Pedra', emoji: '🗿', hp: 1500, attack: 60, defense: 80, reward: 12000, xp: 400 },
          { name: 'Hidra Venenosa', emoji: '🐍', hp: 800, attack: 100, defense: 30, reward: 18000, xp: 600 },
          { name: 'Fênix Sombria', emoji: '🔥', hp: 700, attack: 90, defense: 40, reward: 20000, xp: 700 },
          { name: 'Kraken Abissal', emoji: '🦑', hp: 1200, attack: 70, defense: 60, reward: 16000, xp: 550 }
        ];
        
        const boss = bosses[Math.floor(Math.random() * bosses.length)];
        const playerPower = (me.power || 100) + (me.level || 1) * 10;
        
        let bossHp = boss.hp;
        let playerHp = 100 + (me.level || 1) * 5;
        let turns = 0;
        const maxTurns = 15;
        
        let battleLog = `╭━━━⊱ 👹 *BOSS FIGHT!* ⊱━━━╮\n\n`;
        battleLog += `${boss.emoji} *${boss.name}*\n`;
        battleLog += `❤️ HP: ${boss.hp} | ⚔️ ATK: ${boss.attack} | 🛡️ DEF: ${boss.defense}\n\n`;
        battleLog += `VS\n\n`;
        battleLog += `⚔️ *${pushname}* (Poder: ${playerPower})\n\n`;
        battleLog += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        
        while (bossHp > 0 && playerHp > 0 && turns < maxTurns) {
          // Player ataca
          const playerDmg = Math.max(10, Math.floor(playerPower * 0.3 + Math.random() * 30 - boss.defense * 0.2));
          bossHp -= playerDmg;
          
          if (bossHp <= 0) {
            battleLog += `⚔️ Você desferiu o golpe final! (-${playerDmg} HP)\n`;
            break;
          }
          
          // Boss ataca
          const bossDmg = Math.max(5, boss.attack - Math.floor(playerPower * 0.1) + Math.floor(Math.random() * 20));
          playerHp -= bossDmg;
          
          turns++;
        }
        
        me.lastBoss = Date.now();
        me.stats = me.stats || {};
        
        if (bossHp <= 0) {
          me.wallet += boss.reward;
          me.stats.bossesDefeated = (me.stats.bossesDefeated || 0) + 1;
          
          battleLog += `\n╭━━━⊱ 🏆 *VITÓRIA!* ⊱━━━╮\n`;
          battleLog += `│ Você derrotou ${boss.emoji} *${boss.name}*!\n`;
          battleLog += `│\n`;
          battleLog += `│ 💰 Recompensa: +${boss.reward.toLocaleString()}\n`;
          battleLog += `│ ✨ XP: +${boss.xp}\n`;
          battleLog += `│ 🏅 Bosses derrotados: ${me.stats.bossesDefeated}\n`;
          battleLog += `╰━━━━━━━━━━━━━━━━━━━━╯`;
        } else {
          battleLog += `\n╭━━━⊱ 💀 *DERROTA!* ⊱━━━╮\n`;
          battleLog += `│ ${boss.emoji} *${boss.name}* foi mais forte!\n`;
          battleLog += `│\n`;
          battleLog += `│ 💡 Fique mais forte e tente novamente!\n`;
          battleLog += `│ 📈 Use ${prefix}evoluir para melhorar\n`;
          battleLog += `╰━━━━━━━━━━━━━━━━━━━━╯`;
        }
        
        saveEconomy(econ);
        return reply(battleLog);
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

`Date.now`, `Math.ceil`, `Math.floor`, `Math.random`, `Math.max`, `boss.reward.toLocaleString`


# C0104 — !eventos

---
**Comando(s):** `!eventos` / `!events` / `!eventosrpg`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:10380 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:10381 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:10432 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 10383:
````javascript
now = new Date()
````

Linha 10384:
````javascript
dayOfWeek = now.getDay()
````

Linha 10385:
````javascript
hour = now.getHours()
````

Linha 10387:
````javascript
weeklyEvents = [
          { day: 0, name: '🎁 Domingo de Bônus', desc: 'Recompensas dobradas em todas atividades!', active: dayOfWeek === 0 },
          { day: 1, name: '⛏️ Segunda da Mineração', desc: 'Bônus +50% em mineração!', active: dayOfWeek === 1 },
          { day: 2, name: '🎣 Terça da Pescaria', desc: 'Chances de peixes raros aumentadas!', active: dayOfWeek === 2 },
          { day: 3, name: '🏹 Quarta da Caça', desc: 'Encontre presas lendárias!', active: dayOfWeek === 3 },
          { day: 4, name: '💰 Quinta do Trabalho', desc: 'Salários aumentados em +75%!', active: dayOfWeek === 4 },
          { day: 5, name: '⚔️ Sexta de Batalha', desc: 'XP dobrado em duelos e arenas!', active: dayOfWeek === 5 },
          { day: 6, name: '🎰 Sábado do Cassino', desc: 'Chances de ganhar melhoradas!', active: dayOfWeek === 6 }
        ]
````

Linha 10403:
````javascript
text = `╭━━━⊱ 🎉 *EVENTOS RPG* ⊱━━━╮\n`
````

Linha 10404:
````javascript
text += `│ 📅 ${now.toLocaleDateString('pt-BR')}\n`
````

Linha 10405:
````javascript
text += `│ 🕐 ${now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}\n`
````

Linha 10406:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 10408:
````javascript
text += `🗓️ *EVENTO DO DIA:*\n`
````

Linha 10409:
````javascript
todayEvent = weeklyEvents.find(e => e.active)
````

Linha 10411:
````javascript
text += `✨ ${todayEvent.name}\n`
````

Linha 10412:
````javascript
text += `   ${todayEvent.desc}\n\n`
````

Linha 10415:
````javascript
text += `⏰ *EVENTOS POR HORÁRIO:*\n`
````

Linha 10417:
````javascript
isActive = hour >= ev.start && hour < ev.end
````

Linha 10418:
````javascript
status = isActive ? '🟢 ATIVO' : '⚪ Inativo'
````

Linha 10419:
````javascript
text += `${status} ${ev.name} (${ev.start}h-${ev.end}h)\n`
````

Linha 10420:
````javascript
text += `   ${ev.desc}\n\n`
````

Linha 10423:
````javascript
text += `╭━━━━━━━━━━━━━━━━━━━━╮\n`
````

Linha 10424:
````javascript
text += `│ 📅 *CALENDÁRIO SEMANAL:*\n`
````

Linha 10426:
````javascript
days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
````

Linha 10427:
````javascript
isToday = ev.active ? ' ← HOJE' : ''
````

Linha 10428:
````javascript
text += `│ ${days[ev.day]}: ${ev.name}${isToday}\n`
````

Linha 10430:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯`
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
10380: se (!isGroup)
10381: se (!groupData.modorpg)
10410: se (todayEvent)
````
Barreiras locais de papel/contexto:

index.js:10380
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:10377](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:10377>) até linha 10433.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'eventos':
      case 'events':
      case 'eventosrpg': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const now = new Date();
        const dayOfWeek = now.getDay();
        const hour = now.getHours();
        
        const weeklyEvents = [
          { day: 0, name: '🎁 Domingo de Bônus', desc: 'Recompensas dobradas em todas atividades!', active: dayOfWeek === 0 },
          { day: 1, name: '⛏️ Segunda da Mineração', desc: 'Bônus +50% em mineração!', active: dayOfWeek === 1 },
          { day: 2, name: '🎣 Terça da Pescaria', desc: 'Chances de peixes raros aumentadas!', active: dayOfWeek === 2 },
          { day: 3, name: '🏹 Quarta da Caça', desc: 'Encontre presas lendárias!', active: dayOfWeek === 3 },
          { day: 4, name: '💰 Quinta do Trabalho', desc: 'Salários aumentados em +75%!', active: dayOfWeek === 4 },
          { day: 5, name: '⚔️ Sexta de Batalha', desc: 'XP dobrado em duelos e arenas!', active: dayOfWeek === 5 },
          { day: 6, name: '🎰 Sábado do Cassino', desc: 'Chances de ganhar melhoradas!', active: dayOfWeek === 6 }
        ];
        
        const hourlyEvents = [
          { start: 12, end: 14, name: '🌞 Hora do Almoço', desc: 'Cooldowns reduzidos pela metade!' },
          { start: 18, end: 20, name: '🌙 Happy Hour', desc: 'Ganhos +30% em todas atividades!' },
          { start: 0, end: 3, name: '🌌 Evento Noturno', desc: 'Encontre itens raros e misteriosos!' }
        ];
        
        let text = `╭━━━⊱ 🎉 *EVENTOS RPG* ⊱━━━╮\n`;
        text += `│ 📅 ${now.toLocaleDateString('pt-BR')}\n`;
        text += `│ 🕐 ${now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        
        text += `🗓️ *EVENTO DO DIA:*\n`;
        const todayEvent = weeklyEvents.find(e => e.active);
        if (todayEvent) {
          text += `✨ ${todayEvent.name}\n`;
          text += `   ${todayEvent.desc}\n\n`;
        }
        
        text += `⏰ *EVENTOS POR HORÁRIO:*\n`;
        for (const ev of hourlyEvents) {
          const isActive = hour >= ev.start && hour < ev.end;
          const status = isActive ? '🟢 ATIVO' : '⚪ Inativo';
          text += `${status} ${ev.name} (${ev.start}h-${ev.end}h)\n`;
          text += `   ${ev.desc}\n\n`;
        }
        
        text += `╭━━━━━━━━━━━━━━━━━━━━╮\n`;
        text += `│ 📅 *CALENDÁRIO SEMANAL:*\n`;
        for (const ev of weeklyEvents) {
          const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
          const isToday = ev.active ? ' ← HOJE' : '';
          text += `│ ${days[ev.day]}: ${ev.name}${isToday}\n`;
        }
        text += `╰━━━━━━━━━━━━━━━━━━━━╯`;
        
        return reply(text);
      }
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`now.getDay`, `now.getHours`, `now.toLocaleDateString`, `now.toLocaleTimeString`, `weeklyEvents.find`


# C0105 — !duelarrpg

---
**Comando(s):** `!duelarrpg` / `!duelorpg` / `!duelrpg`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:10439 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:10440 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:10446 — `reply`:

````javascript
reply(`❌ Marque alguém para duelar!\n\n💡 Exemplo: ${prefix}duelarrpg @user`)
````

Envio em index.js:10447 — `reply`:

````javascript
reply('❌ Você não pode duelar consigo mesmo!')
````

Envio em index.js:10454 — `reply`:

````javascript
reply(`⏰ Você está cansado! Aguarde ${remaining} minutos para outro duelo.`)
````

Envio em index.js:10539 — `reply`:

````javascript
reply(text, { mentions: [target] })
````

Envio em index.js:10564 — `reply`:

````javascript
reply(text, { mentions: [target] })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 10442:
````javascript
econ = loadEconomy()
````

Linha 10443:
````javascript
me = getEcoUser(econ, sender)
````

Linha 10445:
````javascript
target = (menc_jid2 && menc_jid2[0]) || null
````

Linha 10449:
````javascript
opponent = getEcoUser(econ, target)
````

Linha 10451:
````javascript
now = Date.now()
````

Linha 10453:
````javascript
remaining = Math.ceil((600000 - (now - me.lastDuel)) / 60000)
````

Linha 10458:
````javascript
myPower = (me.power || 100) + (me.attackBonus || 0)
````

Linha 10459:
````javascript
myDefense = (me.defenseBonus || 0) + 50
````

Linha 10460:
````javascript
oppPower = (opponent.power || 100) + (opponent.attackBonus || 0)
````

Linha 10461:
````javascript
oppDefense = (opponent.defenseBonus || 0) + 50
````

Linha 10463:
````javascript
myHp = 200 + ((me.level || 1) * 10)
````

Linha 10466:
````javascript
text = `╭━━━⊱ ⚔️ *DUELO* ⊱━━━╮\n`
````

Linha 10467:
````javascript
text += `│ ${pushname} VS @${target.split('@')[0]}\n`
````

Linha 10468:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 10471:
````javascript
battle = ''
````

Linha 10477:
````javascript
myDmg = Math.max(5, myPower - Math.floor(Math.random() * oppDefense))
````

Linha 10479:
````javascript
battle += `⚔️ ${pushname}: -${myDmg} HP\n`
````

Linha 10484:
````javascript
oppDmg = Math.max(5, oppPower - Math.floor(Math.random() * myDefense))
````

Linha 10485:
````javascript
myHp -= oppDmg
````

Linha 10486:
````javascript
battle += `🛡️ Oponente: -${oppDmg} HP\n\n`
````

Linha 10492:
````javascript
reward = Math.floor((opponent.wallet || 0) * 0.05)
````

Linha 10517:
````javascript
text += battle
````

Linha 10518:
````javascript
text += `\n╭━━━⊱ 🏆 *VITÓRIA!* 🏆 ⊱━━━╮\n`
````

Linha 10519:
````javascript
text += `│\n`
````

Linha 10520:
````javascript
text += `│ 💰 Recompensa: *+${reward.toLocaleString()}*\n`
````

Linha 10521:
````javascript
text += `│ ✨ EXP: *+150*\n`
````

Linha 10524:
````javascript
text += `│\n`
````

Linha 10525:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 10526:
````javascript
text += `╭━━━⊱ � *LEVEL UP!* 🌟 ⊱━━━╮\n`
````

Linha 10527:
````javascript
text += `│\n`
````

Linha 10528:
````javascript
text += `│ 📊 Nível atual: *${me.level}*\n`
````

Linha 10529:
````javascript
text += `│ ❤️ HP restante: *${Math.max(0, myHp)}*\n`
````

Linha 10530:
````javascript
text += `│\n`
````

Linha 10531:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━━╯`
````

Linha 10533:
````javascript
text += `│ ❤️ HP restante: *${Math.max(0, myHp)}*\n`
````

Linha 10534:
````javascript
text += `│\n`
````

Linha 10535:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━━╯`
````

Linha 10541:
````javascript
loss = Math.floor(me.wallet * 0.05)
````

Linha 10555:
````javascript
text += battle
````

Linha 10556:
````javascript
text += `\n╭━━━⊱ 💀 *DERROTA!* 💀 ⊱━━━╮\n`
````

Linha 10557:
````javascript
text += `│\n`
````

Linha 10558:
````javascript
text += `│ 💸 Perdeu: *-${loss.toLocaleString()}*\n`
````

Linha 10559:
````javascript
text += `│\n`
````

Linha 10560:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 10561:
````javascript
text += `💪 *Treine mais e desafie novamente!*`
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

### Retorno de updateQuestProgress — [start/dados/src/utils/database.js:2031](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2031>)

### Retorno de saveEconomy — [start/dados/src/utils/database.js:1418](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1418>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
10439: se (!isGroup)
10440: se (!groupData.modorpg)
10446: se (!target)
10447: se (target === sender)
10452: se (me.lastDuel && (now - me.lastDuel) < 600000)
10481: se (oppHp <= 0)
10491: se (myHp > oppHp)
10498: se (!me.battlesWon)
10499: se (!opponent.battlesLost)
10504: se (!me.level)
10508: se (me.exp >= nextLevelXp)
10523: se (leveledUp)
10547: se (!me.battlesLost)
10548: se (!opponent.battlesWon)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
10492: reward = Math.floor((opponent.wallet || 0) * 0.05)
````
Barreiras locais de papel/contexto:

index.js:10439
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:10436](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:10436>) até linha 10567.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'duelarrpg':
      case 'duelorpg':
      case 'duelrpg': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        const target = (menc_jid2 && menc_jid2[0]) || null;
        if (!target) return reply(`❌ Marque alguém para duelar!\n\n💡 Exemplo: ${prefix}duelarrpg @user`);
        if (target === sender) return reply('❌ Você não pode duelar consigo mesmo!');
        
        const opponent = getEcoUser(econ, target);
        
        const now = Date.now();
        if (me.lastDuel && (now - me.lastDuel) < 600000) {
          const remaining = Math.ceil((600000 - (now - me.lastDuel)) / 60000);
          return reply(`⏰ Você está cansado! Aguarde ${remaining} minutos para outro duelo.`);
        }
        
        // Calcular stats
        const myPower = (me.power || 100) + (me.attackBonus || 0);
        const myDefense = (me.defenseBonus || 0) + 50;
        const oppPower = (opponent.power || 100) + (opponent.attackBonus || 0);
        const oppDefense = (opponent.defenseBonus || 0) + 50;
        
        let myHp = 200 + ((me.level || 1) * 10);
        let oppHp = 200 + ((opponent.level || 1) * 10);
        
        let text = `╭━━━⊱ ⚔️ *DUELO* ⊱━━━╮\n`;
        text += `│ ${pushname} VS @${target.split('@')[0]}\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        
        let turn = 0;
        let battle = '';
        
        while (myHp > 0 && oppHp > 0 && turn < 10) {
          turn++;
          
          // Meu ataque
          const myDmg = Math.max(5, myPower - Math.floor(Math.random() * oppDefense));
          oppHp -= myDmg;
          battle += `⚔️ ${pushname}: -${myDmg} HP\n`;
          
          if (oppHp <= 0) break;
          
          // Ataque oponente
          const oppDmg = Math.max(5, oppPower - Math.floor(Math.random() * myDefense));
          myHp -= oppDmg;
          battle += `🛡️ Oponente: -${oppDmg} HP\n\n`;
        }
        
        me.lastDuel = now;
        
        if (myHp > oppHp) {
          const reward = Math.floor((opponent.wallet || 0) * 0.05);
          me.wallet += reward;
          opponent.wallet = Math.max(0, opponent.wallet - reward);
          me.exp = (me.exp || 0) + 150;
          
          // Incrementar estatísticas de batalha
          if (!me.battlesWon) me.battlesWon = 0;
          if (!opponent.battlesLost) opponent.battlesLost = 0;
          me.battlesWon++;
          opponent.battlesLost++;
          
          // Verifica level up
          if (!me.level) me.level = 1;
          const nextLevelXp = 100 * Math.pow(1.5, me.level - 1);
          let leveledUp = false;
          
          if (me.exp >= nextLevelXp) {
            me.exp -= nextLevelXp;
            me.level++;
            leveledUp = true;
          }
          
          // Atualiza missão de duelo
          updateQuestProgress(me, 'duel', 1);
          
          text += battle;
          text += `\n╭━━━⊱ 🏆 *VITÓRIA!* 🏆 ⊱━━━╮\n`;
          text += `│\n`;
          text += `│ 💰 Recompensa: *+${reward.toLocaleString()}*\n`;
          text += `│ ✨ EXP: *+150*\n`;
          
          if (leveledUp) {
            text += `│\n`;
            text += `╰━━━━━━━━━━━━━━━━━━━━━╯\n\n`;
            text += `╭━━━⊱ � *LEVEL UP!* 🌟 ⊱━━━╮\n`;
            text += `│\n`;
            text += `│ 📊 Nível atual: *${me.level}*\n`;
            text += `│ ❤️ HP restante: *${Math.max(0, myHp)}*\n`;
            text += `│\n`;
            text += `╰━━━━━━━━━━━━━━━━━━━━━╯`;
          } else {
            text += `│ ❤️ HP restante: *${Math.max(0, myHp)}*\n`;
            text += `│\n`;
            text += `╰━━━━━━━━━━━━━━━━━━━━━╯`;
          }
          
          saveEconomy(econ);
          return reply(text, { mentions: [target] });
        } else {
          const loss = Math.floor(me.wallet * 0.05);
          me.wallet = Math.max(0, me.wallet - loss);
          opponent.wallet += loss;
          opponent.exp = (opponent.exp || 0) + 150;
          
          // Incrementar estatísticas de batalha
          if (!me.battlesLost) me.battlesLost = 0;
          if (!opponent.battlesWon) opponent.battlesWon = 0;
          me.battlesLost++;
          opponent.battlesWon++;
          
          // Atualiza missão de duelo mesmo em derrota
          updateQuestProgress(me, 'duel', 1);
          
          text += battle;
          text += `\n╭━━━⊱ 💀 *DERROTA!* 💀 ⊱━━━╮\n`;
          text += `│\n`;
          text += `│ 💸 Perdeu: *-${loss.toLocaleString()}*\n`;
          text += `│\n`;
          text += `╰━━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          text += `💪 *Treine mais e desafie novamente!*`;
          
          saveEconomy(econ);
          return reply(text, { mentions: [target] });
        }
        break;
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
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

`Date.now`, `Math.ceil`, `target.split`, `Math.max`, `Math.floor`, `Math.random`, `Math.pow`, `reward.toLocaleString`, `loss.toLocaleString`


# C0106 — !arena

---
**Comando(s):** `!arena`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:10571 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:10572 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:10580 — `reply`:

````javascript
reply(`⏰ A arena está fechada para você! Aguarde ${remaining} minutos.`)
````

Envio em index.js:10609 — `reply`:

````javascript
reply(text)
````

Envio em index.js:10614 — `reply`:

````javascript
reply('❌ Arena inválida!')
````

Envio em index.js:10647 — `reply`:

````javascript
reply(text)
````

Envio em index.js:10670 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 10574:
````javascript
econ = loadEconomy()
````

Linha 10575:
````javascript
me = getEcoUser(econ, sender)
````

Linha 10577:
````javascript
now = Date.now()
````

Linha 10579:
````javascript
remaining = Math.ceil((1800000 - (now - me.lastArena)) / 60000)
````

Linha 10583:
````javascript
levels = [
          { name: 'Bronze', minLevel: 1, reward: [1000, 3000], enemies: 3 },
          { name: 'Prata', minLevel: 5, reward: [3000, 7000], enemies: 5 },
          { name: 'Ouro', minLevel: 10, reward: [7000, 15000], enemies: 7 },
          { name: 'Platina', minLevel: 20, reward: [15000, 30000], enemies: 10 }
        ]
````

Linha 10590:
````javascript
userLevel = me.level || 1
````

Linha 10591:
````javascript
available = levels.filter(l => l.minLevel <= userLevel)
````

Linha 10594:
````javascript
text = `╭━━━⊱ 🏛️ *ARENA* ⊱━━━╮\n`
````

Linha 10595:
````javascript
text += `│ Gladiador: *${pushname}*\n`
````

Linha 10596:
````javascript
text += `│ Nível: ${userLevel}\n`
````

Linha 10597:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 10600:
````javascript
text += `${i + 1}. 🏆 *${l.name}*\n`
````

Linha 10601:
````javascript
text += `┌─────────────────\n`
````

Linha 10602:
````javascript
text += `│ 🎯 Nível Mínimo: ${l.minLevel}\n`
````

Linha 10603:
````javascript
text += `│ 💰 Prêmio: ${l.reward[0].toLocaleString()}-${l.reward[1].toLocaleString()}\n`
````

Linha 10604:
````javascript
text += `│ ⚔️ Inimigos: ${l.enemies}\n`
````

Linha 10605:
````javascript
text += `└─────────────────\n\n`
````

Linha 10608:
````javascript
text += `💡 Use ${prefix}arena <número>`
````

Linha 10612:
````javascript
index = parseInt(q) - 1
````

Linha 10617:
````javascript
arena = available[index]
````

Linha 10619:
````javascript
wins = Math.floor(Math.random() * (arena.enemies + 1))
````

Linha 10624:
````javascript
reward = Math.floor(Math.random() * (arena.reward[1] - arena.reward[0])) + arena.reward[0]
````

Linha 10632:
````javascript
text = `╭━━━⊱ 🏆 *VITÓRIA NA ARENA!* 🏆 ⊱━━━╮\n`
````

Linha 10633:
````javascript
text += `│\n`
````

Linha 10634:
````javascript
text += `│ 🏟️ Arena: *${arena.name}*\n`
````

Linha 10635:
````javascript
text += `│\n`
````

Linha 10636:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 10637:
````javascript
text += `⚔️ *Derrotou:* ${wins}/${arena.enemies} inimigos\n\n`
````

Linha 10638:
````javascript
text += `┌─⊱ 🎁 *RECOMPENSAS* ⊰─┐\n`
````

Linha 10639:
````javascript
text += `│\n`
````

Linha 10640:
````javascript
text += `│ 💰 Prêmio: *+${reward.toLocaleString()}*\n`
````

Linha 10641:
````javascript
text += `│ ✨ EXP: *+${arena.enemies * 50}*\n`
````

Linha 10642:
````javascript
text += `│\n`
````

Linha 10643:
````javascript
text += `└━━━━━━━━━━━━━━━━━━━━━┘\n\n`
````

Linha 10644:
````javascript
text += `🎉 *A multidão te aclama!*`
````

Linha 10649:
````javascript
loss = Math.floor(me.wallet * 0.08)
````

Linha 10656:
````javascript
text = `╭━━━⊱ 💀 *DERROTA NA ARENA* 💀 ⊱━━━╮\n`
````

Linha 10657:
````javascript
text += `│\n`
````

Linha 10658:
````javascript
text += `│ 🏟️ Arena: *${arena.name}*\n`
````

Linha 10659:
````javascript
text += `│\n`
````

Linha 10660:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 10661:
````javascript
text += `⚔️ *Derrotou:* ${wins}/${arena.enemies} inimigos\n\n`
````

Linha 10662:
````javascript
text += `┌─⊱ 💸 *PERDAS* ⊰─┐\n`
````

Linha 10663:
````javascript
text += `│\n`
````

Linha 10664:
````javascript
text += `│ 💵 Moedas: *-${loss.toLocaleString()}*\n`
````

Linha 10665:
````javascript
text += `│\n`
````

Linha 10666:
````javascript
text += `└━━━━━━━━━━━━━━━━━━━━━┘\n\n`
````

Linha 10667:
````javascript
text += `💪 *Continue treinando!*`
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
10571: se (!isGroup)
10572: se (!groupData.modorpg)
10578: se (me.lastArena && (now - me.lastArena) < 1800000)
10593: se (!q)
10613: se (isNaN(index) || index < 0 || index >= available.length)
10623: se (wins >= arena.enemies * 0.7)
10629: se (!me.battlesWon)
10653: se (!me.battlesLost)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
10624: reward = Math.floor(Math.random() * (arena.reward[1] - arena.reward[0])) + arena.reward[0]
````
Barreiras locais de papel/contexto:

index.js:10571
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:10570](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:10570>) até linha 10673.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'arena': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        const now = Date.now();
        if (me.lastArena && (now - me.lastArena) < 1800000) {
          const remaining = Math.ceil((1800000 - (now - me.lastArena)) / 60000);
          return reply(`⏰ A arena está fechada para você! Aguarde ${remaining} minutos.`);
        }
        
        const levels = [
          { name: 'Bronze', minLevel: 1, reward: [1000, 3000], enemies: 3 },
          { name: 'Prata', minLevel: 5, reward: [3000, 7000], enemies: 5 },
          { name: 'Ouro', minLevel: 10, reward: [7000, 15000], enemies: 7 },
          { name: 'Platina', minLevel: 20, reward: [15000, 30000], enemies: 10 }
        ];
        
        const userLevel = me.level || 1;
        const available = levels.filter(l => l.minLevel <= userLevel);
        
        if (!q) {
          let text = `╭━━━⊱ 🏛️ *ARENA* ⊱━━━╮\n`;
          text += `│ Gladiador: *${pushname}*\n`;
          text += `│ Nível: ${userLevel}\n`;
          text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          
          available.forEach((l, i) => {
            text += `${i + 1}. 🏆 *${l.name}*\n`;
            text += `┌─────────────────\n`;
            text += `│ 🎯 Nível Mínimo: ${l.minLevel}\n`;
            text += `│ 💰 Prêmio: ${l.reward[0].toLocaleString()}-${l.reward[1].toLocaleString()}\n`;
            text += `│ ⚔️ Inimigos: ${l.enemies}\n`;
            text += `└─────────────────\n\n`;
          });
          
          text += `💡 Use ${prefix}arena <número>`;
          return reply(text);
        }
        
        const index = parseInt(q) - 1;
        if (isNaN(index) || index < 0 || index >= available.length) {
          return reply('❌ Arena inválida!');
        }
        
        const arena = available[index];
        const userPower = (me.power || 100) + (me.attackBonus || 0);
        const wins = Math.floor(Math.random() * (arena.enemies + 1));
        
        me.lastArena = now;
        
        if (wins >= arena.enemies * 0.7) {
          const reward = Math.floor(Math.random() * (arena.reward[1] - arena.reward[0])) + arena.reward[0];
          me.wallet += reward;
          me.exp = (me.exp || 0) + (arena.enemies * 50);
          
          // Incrementar estatísticas de batalha (vitória na arena conta como batalhas ganhas)
          if (!me.battlesWon) me.battlesWon = 0;
          me.battlesWon += Math.floor(arena.enemies * 0.7); // Conta o número de inimigos derrotados
          
          let text = `╭━━━⊱ 🏆 *VITÓRIA NA ARENA!* 🏆 ⊱━━━╮\n`;
          text += `│\n`;
          text += `│ 🏟️ Arena: *${arena.name}*\n`;
          text += `│\n`;
          text += `╰━━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          text += `⚔️ *Derrotou:* ${wins}/${arena.enemies} inimigos\n\n`;
          text += `┌─⊱ 🎁 *RECOMPENSAS* ⊰─┐\n`;
          text += `│\n`;
          text += `│ 💰 Prêmio: *+${reward.toLocaleString()}*\n`;
          text += `│ ✨ EXP: *+${arena.enemies * 50}*\n`;
          text += `│\n`;
          text += `└━━━━━━━━━━━━━━━━━━━━━┘\n\n`;
          text += `🎉 *A multidão te aclama!*`;
          
          saveEconomy(econ);
          return reply(text);
        } else {
          const loss = Math.floor(me.wallet * 0.08);
          me.wallet = Math.max(0, me.wallet - loss);
          
          // Incrementar estatísticas de batalha (derrota na arena conta como batalha perdida)
          if (!me.battlesLost) me.battlesLost = 0;
          me.battlesLost++;
          
          let text = `╭━━━⊱ 💀 *DERROTA NA ARENA* 💀 ⊱━━━╮\n`;
          text += `│\n`;
          text += `│ 🏟️ Arena: *${arena.name}*\n`;
          text += `│\n`;
          text += `╰━━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          text += `⚔️ *Derrotou:* ${wins}/${arena.enemies} inimigos\n\n`;
          text += `┌─⊱ 💸 *PERDAS* ⊰─┐\n`;
          text += `│\n`;
          text += `│ 💵 Moedas: *-${loss.toLocaleString()}*\n`;
          text += `│\n`;
          text += `└━━━━━━━━━━━━━━━━━━━━━┘\n\n`;
          text += `💪 *Continue treinando!*`;
          
          saveEconomy(econ);
          return reply(text);
        }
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

`Date.now`, `Math.ceil`, `levels.filter`, `available.forEach`, `l.reward[0].toLocaleString`, `l.reward[1].toLocaleString`, `parseInt`, `isNaN`, `Math.floor`, `Math.random`, `reward.toLocaleString`, `Math.max`, `loss.toLocaleString`


# C0107 — !encantar

---
**Comando(s):** `!encantar` / `!enchant`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:10678 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:10679 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:10685 — `reply`:

````javascript
reply(`❌ Você não tem uma arma equipada!\n\n💡 Use ${prefix}equipar para equipar uma arma`)
````

Envio em index.js:10691 — `reply`:

````javascript
reply('✨ Sua arma já está no encantamento máximo (+10)!')
````

Envio em index.js:10710 — `reply`:

````javascript
reply(text)
````

Envio em index.js:10713 — `reply`:

````javascript
reply('❌ Use "confirmar" para prosseguir')
````

Envio em index.js:10715 — `reply`:

````javascript
reply(`💰 Você precisa de ${cost.toLocaleString()} moedas!`)
````

Envio em index.js:10717 — `reply`:

````javascript
reply(`💎 Você precisa de ${crystals}x cristais!`)
````

Envio em index.js:10739 — `reply`:

````javascript
reply(text)
````

Envio em index.js:10744 — `reply`:

````javascript
reply(`💥 *FALHA CRÍTICA!*\n\n😱 Sua arma foi destruída no processo...\n\n⚠️ Você perdeu: ${weapon.emoji} ${weapon.name} +${enchantLevel}`)
````

Envio em index.js:10747 — `reply`:

````javascript
reply(`❌ *FALHA!*\n\n😔 O encantamento falhou, mas sua arma permaneceu intacta.\n\n💰 Perdeu: ${cost.toLocaleString()}\n💎 Perdeu: ${crystals}x cristais`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 10681:
````javascript
econ = loadEconomy()
````

Linha 10682:
````javascript
me = getEcoUser(econ, sender)
````

Linha 10688:
````javascript
weapon = me.equipment.weapon
````

Linha 10689:
````javascript
enchantLevel = weapon.enchant || 0
````

Linha 10693:
````javascript
cost = (enchantLevel + 1) * 5000
````

Linha 10694:
````javascript
crystals = (enchantLevel + 1) * 3
````

Linha 10697:
````javascript
text = `╭━━━⊱ ✨ *ENCANTAR* ⊱━━━╮\n`
````

Linha 10698:
````javascript
text += `│ Arma: ${weapon.emoji} *${weapon.name}*\n`
````

Linha 10699:
````javascript
text += `│ Encantamento: +${enchantLevel}\n`
````

Linha 10700:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 10701:
````javascript
text += `💎 Próximo nível: +${enchantLevel + 1}\n`
````

Linha 10702:
````javascript
text += `┌─────────────────\n`
````

Linha 10703:
````javascript
text += `│ 💰 Custo: ${cost.toLocaleString()}\n`
````

Linha 10704:
````javascript
text += `│ 💎 Cristais: ${crystals}x\n`
````

Linha 10705:
````javascript
text += `│ ⚔️ ATK: +${(enchantLevel + 1) * 5}\n`
````

Linha 10706:
````javascript
text += `│ 🎲 Chance: ${Math.max(30, 90 - (enchantLevel * 6))}%\n`
````

Linha 10707:
````javascript
text += `└─────────────────\n\n`
````

Linha 10708:
````javascript
text += `⚠️ Falha pode destruir a arma!\n\n`
````

Linha 10709:
````javascript
text += `💡 Use ${prefix}encantar confirmar`
````

Linha 10730:
````javascript
text = `╭━━━⊱ ✨ *SUCESSO!* ⊱━━━╮\n`
````

Linha 10731:
````javascript
text += `│ ${weapon.emoji} ${weapon.name} +${weapon.enchant}\n`
````

Linha 10732:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 10733:
````javascript
text += `🎉 Encantamento realizado!\n\n`
````

Linha 10734:
````javascript
text += `⚔️ ATK: ${weapon.attack}\n`
````

Linha 10735:
````javascript
text += `✨ Bônus: +${weapon.enchant * 5}\n\n`
````

Linha 10736:
````javascript
text += `🌟 Sua arma está mais poderosa!`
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
10678: se (!isGroup)
10679: se (!groupData.modorpg)
10684: se (!me.equipment || !me.equipment.weapon)
10691: se (enchantLevel >= 10)
10696: se (!q)
10713: se (q.toLowerCase() !== 'confirmar')
10715: se (me.wallet < cost)
10716: se (!me.materials || (me.materials.cristal || 0) < crystals)
10726: se (success)
10741: se (enchantLevel >= 5 && Math.random() < 0.3)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
10693: cost = (enchantLevel + 1) * 5000
10723: chance = Math.max(30, 90 - (enchantLevel * 6))
````
Barreiras locais de papel/contexto:

index.js:10678
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:10676](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:10676>) até linha 10751.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'encantar':
      case 'enchant': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        if (!me.equipment || !me.equipment.weapon) {
          return reply(`❌ Você não tem uma arma equipada!\n\n💡 Use ${prefix}equipar para equipar uma arma`);
        }
        
        const weapon = me.equipment.weapon;
        const enchantLevel = weapon.enchant || 0;
        
        if (enchantLevel >= 10) return reply('✨ Sua arma já está no encantamento máximo (+10)!');
        
        const cost = (enchantLevel + 1) * 5000;
        const crystals = (enchantLevel + 1) * 3;
        
        if (!q) {
          let text = `╭━━━⊱ ✨ *ENCANTAR* ⊱━━━╮\n`;
          text += `│ Arma: ${weapon.emoji} *${weapon.name}*\n`;
          text += `│ Encantamento: +${enchantLevel}\n`;
          text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          text += `💎 Próximo nível: +${enchantLevel + 1}\n`;
          text += `┌─────────────────\n`;
          text += `│ 💰 Custo: ${cost.toLocaleString()}\n`;
          text += `│ 💎 Cristais: ${crystals}x\n`;
          text += `│ ⚔️ ATK: +${(enchantLevel + 1) * 5}\n`;
          text += `│ 🎲 Chance: ${Math.max(30, 90 - (enchantLevel * 6))}%\n`;
          text += `└─────────────────\n\n`;
          text += `⚠️ Falha pode destruir a arma!\n\n`;
          text += `💡 Use ${prefix}encantar confirmar`;
          return reply(text);
        }
        
        if (q.toLowerCase() !== 'confirmar') return reply('❌ Use "confirmar" para prosseguir');
        
        if (me.wallet < cost) return reply(`💰 Você precisa de ${cost.toLocaleString()} moedas!`);
        if (!me.materials || (me.materials.cristal || 0) < crystals) {
          return reply(`💎 Você precisa de ${crystals}x cristais!`);
        }
        
        me.wallet -= cost;
        me.materials.cristal -= crystals;
        
        const chance = Math.max(30, 90 - (enchantLevel * 6));
        const success = Math.random() * 100 < chance;
        
        if (success) {
          weapon.enchant = (weapon.enchant || 0) + 1;
          weapon.attack = (weapon.attack || 0) + 5;
          
          let text = `╭━━━⊱ ✨ *SUCESSO!* ⊱━━━╮\n`;
          text += `│ ${weapon.emoji} ${weapon.name} +${weapon.enchant}\n`;
          text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          text += `🎉 Encantamento realizado!\n\n`;
          text += `⚔️ ATK: ${weapon.attack}\n`;
          text += `✨ Bônus: +${weapon.enchant * 5}\n\n`;
          text += `🌟 Sua arma está mais poderosa!`;
          
          saveEconomy(econ);
          return reply(text);
        } else {
          if (enchantLevel >= 5 && Math.random() < 0.3) {
            delete me.equipment.weapon;
            saveEconomy(econ);
            return reply(`💥 *FALHA CRÍTICA!*\n\n😱 Sua arma foi destruída no processo...\n\n⚠️ Você perdeu: ${weapon.emoji} ${weapon.name} +${enchantLevel}`);
          } else {
            saveEconomy(econ);
            return reply(`❌ *FALHA!*\n\n😔 O encantamento falhou, mas sua arma permaneceu intacta.\n\n💰 Perdeu: ${cost.toLocaleString()}\n💎 Perdeu: ${crystals}x cristais`);
          }
        }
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

`cost.toLocaleString`, `Math.max`, `q.toLowerCase`, `Math.random`


# C0108 — !desmontar

---
**Comando(s):** `!desmontar` / `!dismantle`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:10756 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:10757 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:10763 — `reply`:

````javascript
reply(`❌ Seu inventário está vazio!\n\n💡 Consiga equipamentos em masmorras`)
````

Envio em index.js:10781 — `reply`:

````javascript
reply(text)
````

Envio em index.js:10786 — `reply`:

````javascript
reply('❌ Você não tem este item!')
````

Envio em index.js:10814 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 10767:
````javascript
text = `╭━━━⊱ 🔨 *DESMONTAR* ⊱━━━╮\n`
````

Linha 10768:
````javascript
text += `│ Desmonte itens por materiais\n`
````

Linha 10769:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 10770:
````javascript
text += `📦 *SEU INVENTÁRIO:*\n\n`
````

Linha 10772:
````javascript
index = 1
````

Linha 10775:
````javascript
text += `${index}. ${item} (${qty}x)\n`
````

Linha 10780:
````javascript
text += `\n💡 Use ${prefix}desmontar <nome do item>`
````

Linha 10784:
````javascript
itemName = q.toLowerCase()
````

Linha 10802:
````javascript
text = `╭━━━⊱ 🔨 *DESMONTADO* ⊱━━━╮\n`
````

Linha 10803:
````javascript
text += `│ Item: ${itemName}\n`
````

Linha 10804:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 10805:
````javascript
text += `📦 *MATERIAIS OBTIDOS:*\n\n`
````

Linha 10808:
````javascript
text += `• ${mat}: +${amt}\n`
````

Linha 10811:
````javascript
text += `\n💡 Use materiais para craftar e encantar!`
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
10756: se (!isGroup)
10757: se (!groupData.modorpg)
10762: se (!me.inventory || Object.keys(me.inventory).length === 0)
10766: se (!q)
10774: se (qty > 0)
10785: se (!me.inventory[itemName] || me.inventory[itemName] <= 0)
10791: se (!me.materials)
````
Barreiras locais de papel/contexto:

index.js:10756
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:10754](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:10754>) até linha 10816.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'desmontar':
      case 'dismantle': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        if (!me.inventory || Object.keys(me.inventory).length === 0) {
          return reply(`❌ Seu inventário está vazio!\n\n💡 Consiga equipamentos em masmorras`);
        }
        
        if (!q) {
          let text = `╭━━━⊱ 🔨 *DESMONTAR* ⊱━━━╮\n`;
          text += `│ Desmonte itens por materiais\n`;
          text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          text += `📦 *SEU INVENTÁRIO:*\n\n`;
          
          let index = 1;
          for (const [item, qty] of Object.entries(me.inventory)) {
            if (qty > 0) {
              text += `${index}. ${item} (${qty}x)\n`;
              index++;
            }
          }
          
          text += `\n💡 Use ${prefix}desmontar <nome do item>`;
          return reply(text);
        }
        
        const itemName = q.toLowerCase();
        if (!me.inventory[itemName] || me.inventory[itemName] <= 0) {
          return reply('❌ Você não tem este item!');
        }
        
        me.inventory[itemName]--;
        
        if (!me.materials) me.materials = {};
        
        const materials = ['ferro', 'madeira', 'couro', 'cristal'];
        const gained = {};
        
        materials.forEach(mat => {
          const amount = Math.floor(Math.random() * 5) + 1;
          me.materials[mat] = (me.materials[mat] || 0) + amount;
          gained[mat] = amount;
        });
        
        let text = `╭━━━⊱ 🔨 *DESMONTADO* ⊱━━━╮\n`;
        text += `│ Item: ${itemName}\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        text += `📦 *MATERIAIS OBTIDOS:*\n\n`;
        
        for (const [mat, amt] of Object.entries(gained)) {
          text += `• ${mat}: +${amt}\n`;
        }
        
        text += `\n💡 Use materiais para craftar e encantar!`;
        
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

`Object.keys`, `Object.entries`, `q.toLowerCase`, `materials.forEach`, `Math.floor`, `Math.random`


# C0109 — !classe

---
**Comando(s):** `!classe` / `!class` / `!profissao`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:10824 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:10825 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:10854 — `reply`:

````javascript
reply(text)
````

Envio em index.js:10860 — `reply`:

````javascript
reply(`❌ Classe "${q}" não existe!\n\n📜 Classes: guerreiro, mago, arqueiro, curandeiro, ladino, paladino`)
````

Envio em index.js:10866 — `reply`:

````javascript
reply(`💰 Você precisa de ${custo.toLocaleString()} para trocar de classe!`)
````

Envio em index.js:10876 — `reply`:

````javascript
reply(`╭━━━⊱ ✨ *CLASSE ESCOLHIDA* ⊱━━━╮\n\n${classData.emoji} Você agora é um *${classData.name}*!\n\n📊 *Bônus:*\n⚔️ ATK +${classData.bonus.attack || 0}\n🛡️ DEF +${classData.bonus.defense || 0}\n\n✨ *Habilidade:* ${classData.skill}\n${classData.skillDesc}\n\n╰━━━━━━━━━━━━━━━━━━━━╯`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 10827:
````javascript
econ = loadEconomy()
````

Linha 10828:
````javascript
me = getEcoUser(econ, sender)
````

Linha 10830:
````javascript
classes = {
          'guerreiro': { emoji: '⚔️', name: 'Guerreiro', bonus: { attack: 20, defense: 10 }, skill: 'Fúria', skillDesc: '+30% dano em duelos' },
          'mago': { emoji: '🧙', name: 'Mago', bonus: { attack: 15, mana: 30 }, skill: 'Arcano', skillDesc: '+25% ganho em mineração mágica' },
          'arqueiro': { emoji: '🏹', name: 'Arqueiro', bonus: { attack: 18, speed: 15 }, skill: 'Precisão', skillDesc: '+20% chance de crítico' },
          'curandeiro': { emoji: '💚', name: 'Curandeiro', bonus: { defense: 15, healing: 25 }, skill: 'Cura', skillDesc: 'Cura 20% HP após batalhas' },
          'ladino': { emoji: '🗡️', name: 'Ladino', bonus: { attack: 12, luck: 20 }, skill: 'Roubo', skillDesc: '+15% ganho em crimes' },
          'paladino': { emoji: '🛡️', name: 'Paladino', bonus: { defense: 25, attack: 10 }, skill: 'Proteção', skillDesc: '-20% dano recebido' }
        }
````

Linha 10840:
````javascript
text = `╭━━━⊱ ⚔️ *CLASSES* ⊱━━━╮\n`
````

Linha 10841:
````javascript
text += `│ Sua classe: ${me.classe ? `${classes[me.classe]?.emoji} ${classes[me.classe]?.name}` : '❌ Nenhuma'}\n`
````

Linha 10842:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 10843:
````javascript
text += `📜 *CLASSES DISPONÍVEIS:*\n\n`
````

Linha 10846:
````javascript
text += `${data.emoji} *${data.name}*\n`
````

Linha 10847:
````javascript
text += `   ⚔️ ATK +${data.bonus.attack || 0} | 🛡️ DEF +${data.bonus.defense || 0}\n`
````

Linha 10848:
````javascript
text += `   ✨ ${data.skill}: ${data.skillDesc}\n\n`
````

Linha 10851:
````javascript
text += `💡 Use: ${prefix}classe <nome>\n`
````

Linha 10852:
````javascript
text += `⚠️ Custo: 50.000 (trocar classe)`
````

Linha 10857:
````javascript
classeEscolhida = q.toLowerCase().trim()
````

Linha 10864:
````javascript
custo = me.classe ? 50000 : 0
````

Linha 10873:
````javascript
classData = classes[classeEscolhida]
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
10824: se (!isGroup)
10825: se (!groupData.modorpg)
10839: se (!q)
10859: se (!classes[classeEscolhida])
10865: se (me.wallet < custo)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
10864: custo = me.classe ? 50000 : 0
````
Barreiras locais de papel/contexto:

index.js:10824
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:10821](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:10821>) até linha 10877.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'classe':
      case 'class':
      case 'profissao': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);

        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);

        const classes = {
          'guerreiro': { emoji: '⚔️', name: 'Guerreiro', bonus: { attack: 20, defense: 10 }, skill: 'Fúria', skillDesc: '+30% dano em duelos' },
          'mago': { emoji: '🧙', name: 'Mago', bonus: { attack: 15, mana: 30 }, skill: 'Arcano', skillDesc: '+25% ganho em mineração mágica' },
          'arqueiro': { emoji: '🏹', name: 'Arqueiro', bonus: { attack: 18, speed: 15 }, skill: 'Precisão', skillDesc: '+20% chance de crítico' },
          'curandeiro': { emoji: '💚', name: 'Curandeiro', bonus: { defense: 15, healing: 25 }, skill: 'Cura', skillDesc: 'Cura 20% HP após batalhas' },
          'ladino': { emoji: '🗡️', name: 'Ladino', bonus: { attack: 12, luck: 20 }, skill: 'Roubo', skillDesc: '+15% ganho em crimes' },
          'paladino': { emoji: '🛡️', name: 'Paladino', bonus: { defense: 25, attack: 10 }, skill: 'Proteção', skillDesc: '-20% dano recebido' }
        };

        if (!q) {
          let text = `╭━━━⊱ ⚔️ *CLASSES* ⊱━━━╮\n`;
          text += `│ Sua classe: ${me.classe ? `${classes[me.classe]?.emoji} ${classes[me.classe]?.name}` : '❌ Nenhuma'}\n`;
          text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          text += `📜 *CLASSES DISPONÍVEIS:*\n\n`;
          
          for (const [id, data] of Object.entries(classes)) {
            text += `${data.emoji} *${data.name}*\n`;
            text += `   ⚔️ ATK +${data.bonus.attack || 0} | 🛡️ DEF +${data.bonus.defense || 0}\n`;
            text += `   ✨ ${data.skill}: ${data.skillDesc}\n\n`;
          }
          
          text += `💡 Use: ${prefix}classe <nome>\n`;
          text += `⚠️ Custo: 50.000 (trocar classe)`;
          
          return reply(text);
        }

        const classeEscolhida = q.toLowerCase().trim();
        
        if (!classes[classeEscolhida]) {
          return reply(`❌ Classe "${q}" não existe!\n\n📜 Classes: guerreiro, mago, arqueiro, curandeiro, ladino, paladino`);
        }

        // Custo para trocar classe (grátis se não tiver nenhuma)
        const custo = me.classe ? 50000 : 0;
        if (me.wallet < custo) {
          return reply(`💰 Você precisa de ${custo.toLocaleString()} para trocar de classe!`);
        }

        me.wallet -= custo;
        me.classe = classeEscolhida;
        me.classeBonuses = classes[classeEscolhida].bonus;
        
        const classData = classes[classeEscolhida];
        
        saveEconomy(econ);
        return reply(`╭━━━⊱ ✨ *CLASSE ESCOLHIDA* ⊱━━━╮\n\n${classData.emoji} Você agora é um *${classData.name}*!\n\n📊 *Bônus:*\n⚔️ ATK +${classData.bonus.attack || 0}\n🛡️ DEF +${classData.bonus.defense || 0}\n\n✨ *Habilidade:* ${classData.skill}\n${classData.skillDesc}\n\n╰━━━━━━━━━━━━━━━━━━━━╯`);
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

`Object.entries`, `q.toLowerCase().trim`, `q.toLowerCase`, `custo.toLocaleString`


# C0110 — !casa

---
**Comando(s):** `!casa` / `!house` / `!lar`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:10885 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:10886 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:10946 — `reply`:

````javascript
reply(text)
````

Envio em index.js:10953 — `reply`:

````javascript
reply(`❌ Tipo inválido!\n\n🏘️ Tipos: barraca, cabana, casa, mansao, castelo`)
````

Envio em index.js:10958 — `reply`:

````javascript
reply(`💰 Você precisa de ${casa.price.toLocaleString()} para comprar ${casa.name}!`)
````

Envio em index.js:10966 — `reply`:

````javascript
reply(`╭━━━⊱ 🎉 *CASA COMPRADA* ⊱━━━╮\n\n${casa.emoji} Você comprou uma *${casa.name}*!\n\n📦 Armazenamento: +${casa.bonus.storage}\n💰 Renda: ${casa.renda}/dia\n\n╰━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:10971 — `reply`:

````javascript
reply('❌ Você não tem uma casa!')
````

Envio em index.js:10982 — `reply`:

````javascript
reply(`⏰ Próxima coleta em: ${horas}h ${minutos}min`)
````

Envio em index.js:10990 — `reply`:

````javascript
reply(`💰 *RENDA COLETADA*\n\n${casa.emoji} ${casa.name}\n💵 +${rendaTotal.toLocaleString()} (${Math.min(diasPassados, 7)} dias)`)
````

Envio em index.js:10995 — `reply`:

````javascript
reply('❌ Você não tem uma casa!')
````

Envio em index.js:11006 — `reply`:

````javascript
reply(text)
````

Envio em index.js:11009 — `reply`:

````javascript
reply('❌ Decoração não encontrada!')
````

Envio em index.js:11010 — `reply`:

````javascript
reply('❌ Você já tem essa decoração!')
````

Envio em index.js:11013 — `reply`:

````javascript
reply(`💰 Você precisa de ${dec.price.toLocaleString()}!`)
````

Envio em index.js:11019 — `reply`:

````javascript
reply(`🎨 *DECORAÇÃO ADICIONADA*\n\n${dec.emoji} ${dec.name}\n✨ +${dec.value} ${dec.bonus}`)
````

Envio em index.js:11022 — `reply`:

````javascript
reply(`💡 Use: ${prefix}casa para ver opções`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 10888:
````javascript
econ = loadEconomy()
````

Linha 10889:
````javascript
me = getEcoUser(econ, sender)
````

Linha 10891:
````javascript
casas = {
          'barraca': { emoji: '⛺', name: 'Barraca', price: 5000, bonus: { storage: 10, regen: 1 }, renda: 100 },
          'cabana': { emoji: '🏚️', name: 'Cabana de Madeira', price: 25000, bonus: { storage: 25, regen: 2 }, renda: 500 },
          'casa': { emoji: '🏠', name: 'Casa Simples', price: 100000, bonus: { storage: 50, regen: 3 }, renda: 2000 },
          'mansao': { emoji: '🏰', name: 'Mansão', price: 500000, bonus: { storage: 100, regen: 5 }, renda: 10000 },
          'castelo': { emoji: '🏯', name: 'Castelo', price: 2000000, bonus: { storage: 200, regen: 10 }, renda: 50000 }
        }
````

Linha 10899:
````javascript
decoracoes = {
          'altar': { emoji: '⛩️', name: 'Altar Místico', price: 10000, bonus: 'xp', value: 10 },
          'bau': { emoji: '📦', name: 'Baú Reforçado', price: 15000, bonus: 'storage', value: 20 },
          'jardim': { emoji: '🌸', name: 'Jardim Encantado', price: 20000, bonus: 'regen', value: 2 },
          'forja': { emoji: '🔥', name: 'Forja Caseira', price: 30000, bonus: 'craft', value: 15 },
          'biblioteca': { emoji: '📚', name: 'Biblioteca', price: 25000, bonus: 'xp', value: 15 }
        }
````

Linha 10915:
````javascript
text = `╭━━━⊱ 🏠 *SUA CASA* ⊱━━━╮\n\n`
````

Linha 10918:
````javascript
casa = casas[me.house.type]
````

Linha 10919:
````javascript
text += `${casa.emoji} *${casa.name}*\n\n`
````

Linha 10920:
````javascript
text += `📦 Armazenamento: +${casa.bonus.storage}\n`
````

Linha 10921:
````javascript
text += `💚 Regeneração: +${casa.bonus.regen}/h\n`
````

Linha 10922:
````javascript
text += `💰 Renda passiva: ${casa.renda}/dia\n\n`
````

Linha 10925:
````javascript
text += `🎨 *Decorações:*\n`
````

Linha 10927:
````javascript
dec = decoracoes[d]
````

Linha 10928:
````javascript
text += `• ${dec.emoji} ${dec.name}\n`
````

Linha 10932:
````javascript
text += `\n💡 *Comandos:*\n`
````

Linha 10933:
````javascript
text += `• ${prefix}casa coletar - Coletar renda\n`
````

Linha 10934:
````javascript
text += `• ${prefix}casa decorar <item>\n`
````

Linha 10935:
````javascript
text += `• ${prefix}casa upgrade`
````

Linha 10937:
````javascript
text += `❌ Você não tem uma casa!\n\n`
````

Linha 10938:
````javascript
text += `🏘️ *CASAS DISPONÍVEIS:*\n\n`
````

Linha 10940:
````javascript
text += `${data.emoji} *${data.name}*\n`
````

Linha 10941:
````javascript
text += `   💰 ${data.price.toLocaleString()} | 📦 +${data.bonus.storage}\n\n`
````

Linha 10943:
````javascript
text += `💡 Use: ${prefix}casa comprar <tipo>`
````

Linha 10951:
````javascript
tipo = args[1]?.toLowerCase()
````

Linha 10956:
````javascript
casa = casas[tipo]
````

Linha 10973:
````javascript
casa = casas[me.house.type]
````

Linha 10974:
````javascript
agora = Date.now()
````

Linha 10975:
````javascript
tempoPassado = agora - me.house.lastCollect
````

Linha 10976:
````javascript
diasPassados = Math.floor(tempoPassado / 86400000)
````

Linha 10979:
````javascript
tempoRestante = 86400000 - tempoPassado
````

Linha 10980:
````javascript
horas = Math.floor(tempoRestante / 3600000)
````

Linha 10981:
````javascript
minutos = Math.floor((tempoRestante % 3600000) / 60000)
````

Linha 10985:
````javascript
rendaTotal = Math.min(diasPassados, 7) * casa.renda
````

Linha 10997:
````javascript
decId = args[1]?.toLowerCase()
````

Linha 10999:
````javascript
text = `🎨 *DECORAÇÕES DISPONÍVEIS*\n\n`
````

Linha 11001:
````javascript
owned = me.house.decorations.includes(id) ? '✅' : ''
````

Linha 11002:
````javascript
text += `${data.emoji} *${data.name}* ${owned}\n`
````

Linha 11003:
````javascript
text += `   💰 ${data.price.toLocaleString()} | +${data.value} ${data.bonus}\n\n`
````

Linha 11005:
````javascript
text += `💡 Use: ${prefix}casa decorar <nome>`
````

Linha 11012:
````javascript
dec = decoracoes[decId]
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
10885: se (!isGroup)
10886: se (!groupData.modorpg)
10907: se (!me.house)
10914: se (!sub || sub === 'ver')
10917: se (me.house.type)
10924: se (me.house.decorations.length > 0)
10928: se (dec)
10950: se (sub === 'comprar')
10952: se (!tipo || !casas[tipo])
10957: se (me.wallet < casa.price)
10970: se (sub === 'coletar')
10971: se (!me.house.type)
10978: se (diasPassados < 1)
10994: se (sub === 'decorar')
10995: se (!me.house.type)
10998: se (!decId)
11009: se (!decoracoes[decId])
11010: se (me.house.decorations.includes(decId))
11013: se (me.wallet < dec.price)
````
Barreiras locais de papel/contexto:

index.js:10885
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:10882](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:10882>) até linha 11023.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'casa':
      case 'house':
      case 'lar': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);

        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);

        const casas = {
          'barraca': { emoji: '⛺', name: 'Barraca', price: 5000, bonus: { storage: 10, regen: 1 }, renda: 100 },
          'cabana': { emoji: '🏚️', name: 'Cabana de Madeira', price: 25000, bonus: { storage: 25, regen: 2 }, renda: 500 },
          'casa': { emoji: '🏠', name: 'Casa Simples', price: 100000, bonus: { storage: 50, regen: 3 }, renda: 2000 },
          'mansao': { emoji: '🏰', name: 'Mansão', price: 500000, bonus: { storage: 100, regen: 5 }, renda: 10000 },
          'castelo': { emoji: '🏯', name: 'Castelo', price: 2000000, bonus: { storage: 200, regen: 10 }, renda: 50000 }
        };

        const decoracoes = {
          'altar': { emoji: '⛩️', name: 'Altar Místico', price: 10000, bonus: 'xp', value: 10 },
          'bau': { emoji: '📦', name: 'Baú Reforçado', price: 15000, bonus: 'storage', value: 20 },
          'jardim': { emoji: '🌸', name: 'Jardim Encantado', price: 20000, bonus: 'regen', value: 2 },
          'forja': { emoji: '🔥', name: 'Forja Caseira', price: 30000, bonus: 'craft', value: 15 },
          'biblioteca': { emoji: '📚', name: 'Biblioteca', price: 25000, bonus: 'xp', value: 15 }
        };

        if (!me.house) {
          me.house = { type: null, decorations: [], lastCollect: 0 };
        }

        const sub = args[0]?.toLowerCase();

        // Ver informações da casa
        if (!sub || sub === 'ver') {
          let text = `╭━━━⊱ 🏠 *SUA CASA* ⊱━━━╮\n\n`;
          
          if (me.house.type) {
            const casa = casas[me.house.type];
            text += `${casa.emoji} *${casa.name}*\n\n`;
            text += `📦 Armazenamento: +${casa.bonus.storage}\n`;
            text += `💚 Regeneração: +${casa.bonus.regen}/h\n`;
            text += `💰 Renda passiva: ${casa.renda}/dia\n\n`;
            
            if (me.house.decorations.length > 0) {
              text += `🎨 *Decorações:*\n`;
              me.house.decorations.forEach(d => {
                const dec = decoracoes[d];
                if (dec) text += `• ${dec.emoji} ${dec.name}\n`;
              });
            }
            
            text += `\n💡 *Comandos:*\n`;
            text += `• ${prefix}casa coletar - Coletar renda\n`;
            text += `• ${prefix}casa decorar <item>\n`;
            text += `• ${prefix}casa upgrade`;
          } else {
            text += `❌ Você não tem uma casa!\n\n`;
            text += `🏘️ *CASAS DISPONÍVEIS:*\n\n`;
            for (const [id, data] of Object.entries(casas)) {
              text += `${data.emoji} *${data.name}*\n`;
              text += `   💰 ${data.price.toLocaleString()} | 📦 +${data.bonus.storage}\n\n`;
            }
            text += `💡 Use: ${prefix}casa comprar <tipo>`;
          }
          
          return reply(text);
        }

        // Comprar casa
        if (sub === 'comprar') {
          const tipo = args[1]?.toLowerCase();
          if (!tipo || !casas[tipo]) {
            return reply(`❌ Tipo inválido!\n\n🏘️ Tipos: barraca, cabana, casa, mansao, castelo`);
          }
          
          const casa = casas[tipo];
          if (me.wallet < casa.price) {
            return reply(`💰 Você precisa de ${casa.price.toLocaleString()} para comprar ${casa.name}!`);
          }
          
          me.wallet -= casa.price;
          me.house.type = tipo;
          me.house.lastCollect = Date.now();
          
          saveEconomy(econ);
          return reply(`╭━━━⊱ 🎉 *CASA COMPRADA* ⊱━━━╮\n\n${casa.emoji} Você comprou uma *${casa.name}*!\n\n📦 Armazenamento: +${casa.bonus.storage}\n💰 Renda: ${casa.renda}/dia\n\n╰━━━━━━━━━━━━━━━━━━━━╯`);
        }

        // Coletar renda
        if (sub === 'coletar') {
          if (!me.house.type) return reply('❌ Você não tem uma casa!');
          
          const casa = casas[me.house.type];
          const agora = Date.now();
          const tempoPassado = agora - me.house.lastCollect;
          const diasPassados = Math.floor(tempoPassado / 86400000);
          
          if (diasPassados < 1) {
            const tempoRestante = 86400000 - tempoPassado;
            const horas = Math.floor(tempoRestante / 3600000);
            const minutos = Math.floor((tempoRestante % 3600000) / 60000);
            return reply(`⏰ Próxima coleta em: ${horas}h ${minutos}min`);
          }
          
          const rendaTotal = Math.min(diasPassados, 7) * casa.renda; // Máximo 7 dias acumulados
          me.wallet += rendaTotal;
          me.house.lastCollect = agora;
          
          saveEconomy(econ);
          return reply(`💰 *RENDA COLETADA*\n\n${casa.emoji} ${casa.name}\n💵 +${rendaTotal.toLocaleString()} (${Math.min(diasPassados, 7)} dias)`);
        }

        // Decorar
        if (sub === 'decorar') {
          if (!me.house.type) return reply('❌ Você não tem uma casa!');
          
          const decId = args[1]?.toLowerCase();
          if (!decId) {
            let text = `🎨 *DECORAÇÕES DISPONÍVEIS*\n\n`;
            for (const [id, data] of Object.entries(decoracoes)) {
              const owned = me.house.decorations.includes(id) ? '✅' : '';
              text += `${data.emoji} *${data.name}* ${owned}\n`;
              text += `   💰 ${data.price.toLocaleString()} | +${data.value} ${data.bonus}\n\n`;
            }
            text += `💡 Use: ${prefix}casa decorar <nome>`;
            return reply(text);
          }
          
          if (!decoracoes[decId]) return reply('❌ Decoração não encontrada!');
          if (me.house.decorations.includes(decId)) return reply('❌ Você já tem essa decoração!');
          
          const dec = decoracoes[decId];
          if (me.wallet < dec.price) return reply(`💰 Você precisa de ${dec.price.toLocaleString()}!`);
          
          me.wallet -= dec.price;
          me.house.decorations.push(decId);
          
          saveEconomy(econ);
          return reply(`🎨 *DECORAÇÃO ADICIONADA*\n\n${dec.emoji} ${dec.name}\n✨ +${dec.value} ${dec.bonus}`);
        }

        return reply(`💡 Use: ${prefix}casa para ver opções`);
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

`args[0]?.toLowerCase`, `me.house.decorations.forEach`, `Object.entries`, `data.price.toLocaleString`, `args[1]?.toLowerCase`, `casa.price.toLocaleString`, `Date.now`, `Math.floor`, `Math.min`, `rendaTotal.toLocaleString`, `me.house.decorations.includes`, `dec.price.toLocaleString`, `me.house.decorations.push`


# C0111 — !dungeon

---
**Comando(s):** `!dungeon` / `!masmorra` / `!raid`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:11031 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:11032 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:11070 — `reply`:

````javascript
reply(text)
````

Envio em index.js:11077 — `reply`:

````javascript
reply(`❌ Dungeon inválida!\n\n🏰 Tipos: floresta, caverna, ruinas, vulcao, abismo`)
````

Envio em index.js:11082 — `reply`:

````javascript
reply(`🔒 Você precisa ser nível ${dg.level}+ para esta dungeon!`)
````

Envio em index.js:11088 — `reply`:

````javascript
reply(`❌ Você já está em uma party!\n\n💡 Use ${prefix}dungeon sair para sair`)
````

Envio em index.js:11104 — `reply`:

````javascript
reply(`╭━━━⊱ 🎉 *PARTY CRIADA* ⊱━━━╮\n\n${dg.emoji} *${dg.name}*\n\n🆔 ID: \`${partyId.slice(-8)}\`\n👥 Membros: 1/${dg.players}\n👹 Boss: ${dg.boss}\n\n💡 Outros jogadores podem usar:\n${prefix}dungeon entrar ${partyId.slice(-8)}\n\n╰━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:11110 — `reply`:

````javascript
reply(`💡 Use: ${prefix}dungeon entrar <id da party>`)
````

Envio em index.js:11122 — `reply`:

````javascript
reply('❌ Party não encontrada!')
````

Envio em index.js:11129 — `reply`:

````javascript
reply('❌ Você já está nesta party!')
````

Envio em index.js:11133 — `reply`:

````javascript
reply('❌ Party está cheia!')
````

Envio em index.js:11137 — `reply`:

````javascript
reply(`🔒 Você precisa ser nível ${dg.level}+!`)
````

Envio em index.js:11143 — `reply`:

````javascript
reply(`✅ Você entrou na party!\n\n${dg.emoji} *${dg.name}*\n👥 Membros: ${party.members.length}/${party.maxMembers}\n\n${party.members.length >= party.maxMembers ? `🎮 Party completa! Líder pode usar ${prefix}dungeon iniciar` : '⏳ Aguardando mais membros...'}`)
````

Envio em index.js:11156 — `reply`:

````javascript
reply('❌ Você não é líder de nenhuma party!')
````

Envio em index.js:11161 — `reply`:

````javascript
reply(`❌ Você precisa de pelo menos 2 membros para iniciar!`)
````

Envio em index.js:11211 — `reply`:

````javascript
reply(text, { mentions: myParty.members })
````

Envio em index.js:11221 — `reply`:

````javascript
reply('✅ Party encerrada!')
````

Envio em index.js:11225 — `reply`:

````javascript
reply('✅ Você saiu da party!')
````

Envio em index.js:11229 — `reply`:

````javascript
reply('❌ Você não está em nenhuma party!')
````

Envio em index.js:11232 — `reply`:

````javascript
reply(`💡 Use ${prefix}dungeon para ver comandos`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 11034:
````javascript
econ = loadEconomy()
````

Linha 11035:
````javascript
me = getEcoUser(econ, sender)
````

Linha 11036:
````javascript
args = q ? q.trim().toLowerCase().split(/\s+/) : []
````

Linha 11041:
````javascript
dungeons = {
          'floresta': { emoji: '🌲', name: 'Floresta Sombria', level: 1, players: 2, reward: 5000, xp: 200, boss: '🐺 Lobo Alfa' },
          'caverna': { emoji: '🕳️', name: 'Caverna Cristalina', level: 5, players: 3, reward: 15000, xp: 500, boss: '🦇 Morcego Gigante' },
          'ruinas': { emoji: '🏚️', name: 'Ruínas Antigas', level: 10, players: 3, reward: 35000, xp: 1000, boss: '💀 Esqueleto Rei' },
          'vulcao': { emoji: '🌋', name: 'Vulcão Ardente', level: 20, players: 4, reward: 80000, xp: 2500, boss: '🔥 Dragão de Fogo' },
          'abismo': { emoji: '🕳️', name: 'Abismo Profundo', level: 35, players: 4, reward: 200000, xp: 6000, boss: '👹 Demônio Ancião' }
        }
````

Linha 11053:
````javascript
text = `╭━━━⊱ 🏰 *DUNGEONS* ⊱━━━╮\n`
````

Linha 11054:
````javascript
text += `│ Seu Nível: ${me.level || 1}\n`
````

Linha 11055:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 11058:
````javascript
available = (me.level || 1) >= data.level ? '✅' : '🔒'
````

Linha 11059:
````javascript
text += `${data.emoji} *${data.name}* ${available}\n`
````

Linha 11060:
````javascript
text += `   📊 Nv.${data.level}+ | 👥 ${data.players} jogadores\n`
````

Linha 11061:
````javascript
text += `   💰 ${data.reward.toLocaleString()} | ✨ ${data.xp} XP\n`
````

Linha 11062:
````javascript
text += `   👹 Boss: ${data.boss}\n\n`
````

Linha 11065:
````javascript
text += `💡 *Comandos:*\n`
````

Linha 11066:
````javascript
text += `• ${prefix}dungeon criar <tipo>\n`
````

Linha 11067:
````javascript
text += `• ${prefix}dungeon entrar <id>\n`
````

Linha 11068:
````javascript
text += `• ${prefix}dungeon iniciar`
````

Linha 11075:
````javascript
tipo = args[1]?.toLowerCase()
````

Linha 11080:
````javascript
dg = dungeons[tipo]
````

Linha 11092:
````javascript
partyId = `party_${Date.now()}`
````

Linha 11113:
````javascript
partyId = null
````

Linha 11116:
````javascript
partyId = id
````

Linha 11125:
````javascript
party = econ.dungeonParties[partyId]
````

Linha 11126:
````javascript
dg = dungeons[party.type]
````

Linha 11148:
````javascript
myParty = null
````

Linha 11151:
````javascript
myParty = party
````

Linha 11158:
````javascript
dg = dungeons[myParty.type]
````

Linha 11165:
````javascript
poderTotal = 0
````

Linha 11167:
````javascript
user = getEcoUser(econ, member)
````

Linha 11168:
````javascript
poderTotal += (user.power || 100) + ((user.level || 1) * 10)
````

Linha 11178:
````javascript
text = `╭━━━⊱ ${dg.emoji} *${dg.name}* ⊱━━━╮\n\n`
````

Linha 11179:
````javascript
text += `👥 *PARTY:*\n`
````

Linha 11181:
````javascript
u = getEcoUser(econ, m)
````

Linha 11182:
````javascript
text += `• @${m.split('@')[0]} (Nv.${u.level || 1})\n`
````

Linha 11184:
````javascript
text += `\n⚔️ Poder Total: ${poderTotal}\n`
````

Linha 11185:
````javascript
text += `👹 Boss: ${dg.boss}\n\n`
````

Linha 11188:
````javascript
text += `🎉 *VITÓRIA!*\n\n`
````

Linha 11189:
````javascript
text += `💰 Recompensas (cada):\n`
````

Linha 11190:
````javascript
text += `• ${Math.floor(dg.reward / myParty.members.length).toLocaleString()} moedas\n`
````

Linha 11191:
````javascript
text += `• ${Math.floor(dg.xp / myParty.members.length)} XP\n`
````

Linha 11195:
````javascript
u = getEcoUser(econ, m)
````

Linha 11200:
````javascript
text += `💀 *DERROTA!*\n\n`
````

Linha 11201:
````javascript
text += `😔 O boss ${dg.boss} foi muito forte...\n`
````

Linha 11202:
````javascript
text += `💡 Tente novamente com mais poder!`
````

Linha 11205:
````javascript
text += `\n\n╰━━━━━━━━━━━━━━━━━━━━╯`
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
11031: se (!isGroup)
11032: se (!groupData.modorpg)
11039: se (!econ.dungeonParties)
11052: se (!sub || sub === 'lista')
11074: se (sub === 'criar')
11076: se (!tipo || !dungeons[tipo])
11081: se ((me.level || 1) < dg.level)
11087: se (party.members.includes(sender))
11108: se (sub === 'entrar')
11110: se (!partyInput)
11115: se (id.endsWith(partyInput))
11121: se (!partyId || !econ.dungeonParties[partyId])
11128: se (party.members.includes(sender))
11132: se (party.members.length >= party.maxMembers)
11136: se ((me.level || 1) < dg.level)
11147: se (sub === 'iniciar')
11150: se (party.leader === sender)
11156: se (!myParty)
11160: se (myParty.members.length < 2)
11187: se (vitoria)
11215: se (sub === 'sair')
11217: se (party.members.includes(sender))
11218: se (party.leader === sender)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
11175: chance = Math.min(95, Math.max(20, (poderTotal / poderBoss) * 50 + 25))
````
Barreiras locais de papel/contexto:

index.js:11031
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:11028](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:11028>) até linha 11233.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'dungeon':
      case 'masmorra':
      case 'raid': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);

        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        const args = q ? q.trim().toLowerCase().split(/\s+/) : [];

        // Sistema de dungeons em grupo
        if (!econ.dungeonParties) econ.dungeonParties = {};
        
        const dungeons = {
          'floresta': { emoji: '🌲', name: 'Floresta Sombria', level: 1, players: 2, reward: 5000, xp: 200, boss: '🐺 Lobo Alfa' },
          'caverna': { emoji: '🕳️', name: 'Caverna Cristalina', level: 5, players: 3, reward: 15000, xp: 500, boss: '🦇 Morcego Gigante' },
          'ruinas': { emoji: '🏚️', name: 'Ruínas Antigas', level: 10, players: 3, reward: 35000, xp: 1000, boss: '💀 Esqueleto Rei' },
          'vulcao': { emoji: '🌋', name: 'Vulcão Ardente', level: 20, players: 4, reward: 80000, xp: 2500, boss: '🔥 Dragão de Fogo' },
          'abismo': { emoji: '🕳️', name: 'Abismo Profundo', level: 35, players: 4, reward: 200000, xp: 6000, boss: '👹 Demônio Ancião' }
        };

        const sub = args[0]?.toLowerCase();

        // Listar dungeons
        if (!sub || sub === 'lista') {
          let text = `╭━━━⊱ 🏰 *DUNGEONS* ⊱━━━╮\n`;
          text += `│ Seu Nível: ${me.level || 1}\n`;
          text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          
          for (const [id, data] of Object.entries(dungeons)) {
            const available = (me.level || 1) >= data.level ? '✅' : '🔒';
            text += `${data.emoji} *${data.name}* ${available}\n`;
            text += `   📊 Nv.${data.level}+ | 👥 ${data.players} jogadores\n`;
            text += `   💰 ${data.reward.toLocaleString()} | ✨ ${data.xp} XP\n`;
            text += `   👹 Boss: ${data.boss}\n\n`;
          }
          
          text += `💡 *Comandos:*\n`;
          text += `• ${prefix}dungeon criar <tipo>\n`;
          text += `• ${prefix}dungeon entrar <id>\n`;
          text += `• ${prefix}dungeon iniciar`;
          
          return reply(text);
        }

        // Criar party
        if (sub === 'criar') {
          const tipo = args[1]?.toLowerCase();
          if (!tipo || !dungeons[tipo]) {
            return reply(`❌ Dungeon inválida!\n\n🏰 Tipos: floresta, caverna, ruinas, vulcao, abismo`);
          }
          
          const dg = dungeons[tipo];
          if ((me.level || 1) < dg.level) {
            return reply(`🔒 Você precisa ser nível ${dg.level}+ para esta dungeon!`);
          }
          
          // Verificar se já está em uma party
          for (const [id, party] of Object.entries(econ.dungeonParties)) {
            if (party.members.includes(sender)) {
              return reply(`❌ Você já está em uma party!\n\n💡 Use ${prefix}dungeon sair para sair`);
            }
          }
          
          const partyId = `party_${Date.now()}`;
          econ.dungeonParties[partyId] = {
            id: partyId,
            type: tipo,
            leader: sender,
            members: [sender],
            maxMembers: dg.players,
            created: Date.now(),
            status: 'waiting'
          };
          
          saveEconomy(econ);
          return reply(`╭━━━⊱ 🎉 *PARTY CRIADA* ⊱━━━╮\n\n${dg.emoji} *${dg.name}*\n\n🆔 ID: \`${partyId.slice(-8)}\`\n👥 Membros: 1/${dg.players}\n👹 Boss: ${dg.boss}\n\n💡 Outros jogadores podem usar:\n${prefix}dungeon entrar ${partyId.slice(-8)}\n\n╰━━━━━━━━━━━━━━━━━━━━╯`);
        }

        // Entrar em party
        if (sub === 'entrar') {
          const partyInput = args[1];
          if (!partyInput) return reply(`💡 Use: ${prefix}dungeon entrar <id da party>`);
          
          // Encontrar party
          let partyId = null;
          for (const id of Object.keys(econ.dungeonParties)) {
            if (id.endsWith(partyInput)) {
              partyId = id;
              break;
            }
          }
          
          if (!partyId || !econ.dungeonParties[partyId]) {
            return reply('❌ Party não encontrada!');
          }
          
          const party = econ.dungeonParties[partyId];
          const dg = dungeons[party.type];
          
          if (party.members.includes(sender)) {
            return reply('❌ Você já está nesta party!');
          }
          
          if (party.members.length >= party.maxMembers) {
            return reply('❌ Party está cheia!');
          }
          
          if ((me.level || 1) < dg.level) {
            return reply(`🔒 Você precisa ser nível ${dg.level}+!`);
          }
          
          party.members.push(sender);
          
          saveEconomy(econ);
          return reply(`✅ Você entrou na party!\n\n${dg.emoji} *${dg.name}*\n👥 Membros: ${party.members.length}/${party.maxMembers}\n\n${party.members.length >= party.maxMembers ? `🎮 Party completa! Líder pode usar ${prefix}dungeon iniciar` : '⏳ Aguardando mais membros...'}`);
        }

        // Iniciar dungeon
        if (sub === 'iniciar') {
          let myParty = null;
          for (const [id, party] of Object.entries(econ.dungeonParties)) {
            if (party.leader === sender) {
              myParty = party;
              break;
            }
          }
          
          if (!myParty) return reply('❌ Você não é líder de nenhuma party!');
          
          const dg = dungeons[myParty.type];
          
          if (myParty.members.length < 2) {
            return reply(`❌ Você precisa de pelo menos 2 membros para iniciar!`);
          }
          
          // Calcular poder total do grupo
          let poderTotal = 0;
          myParty.members.forEach(member => {
            const user = getEcoUser(econ, member);
            poderTotal += (user.power || 100) + ((user.level || 1) * 10);
          });
          
          // Poder do boss
          const poderBoss = dg.level * 100 + dg.players * 50;
          
          // Calcular chance de vitória
          const chance = Math.min(95, Math.max(20, (poderTotal / poderBoss) * 50 + 25));
          const vitoria = Math.random() * 100 < chance;
          
          let text = `╭━━━⊱ ${dg.emoji} *${dg.name}* ⊱━━━╮\n\n`;
          text += `👥 *PARTY:*\n`;
          myParty.members.forEach(m => {
            const u = getEcoUser(econ, m);
            text += `• @${m.split('@')[0]} (Nv.${u.level || 1})\n`;
          });
          text += `\n⚔️ Poder Total: ${poderTotal}\n`;
          text += `👹 Boss: ${dg.boss}\n\n`;
          
          if (vitoria) {
            text += `🎉 *VITÓRIA!*\n\n`;
            text += `💰 Recompensas (cada):\n`;
            text += `• ${Math.floor(dg.reward / myParty.members.length).toLocaleString()} moedas\n`;
            text += `• ${Math.floor(dg.xp / myParty.members.length)} XP\n`;
            
            // Distribuir recompensas
            myParty.members.forEach(m => {
              const u = getEcoUser(econ, m);
              u.wallet += Math.floor(dg.reward / myParty.members.length);
              u.xp = (u.xp || 0) + Math.floor(dg.xp / myParty.members.length);
            });
          } else {
            text += `💀 *DERROTA!*\n\n`;
            text += `😔 O boss ${dg.boss} foi muito forte...\n`;
            text += `💡 Tente novamente com mais poder!`;
          }
          
          text += `\n\n╰━━━━━━━━━━━━━━━━━━━━╯`;
          
          // Deletar party
          delete econ.dungeonParties[myParty.id];
          
          saveEconomy(econ);
          return reply(text, { mentions: myParty.members });
        }

        // Sair da party
        if (sub === 'sair') {
          for (const [id, party] of Object.entries(econ.dungeonParties)) {
            if (party.members.includes(sender)) {
              if (party.leader === sender) {
                delete econ.dungeonParties[id];
                saveEconomy(econ);
                return reply('✅ Party encerrada!');
              } else {
                party.members = party.members.filter(m => m !== sender);
                saveEconomy(econ);
                return reply('✅ Você saiu da party!');
              }
            }
          }
          return reply('❌ Você não está em nenhuma party!');
        }

        return reply(`💡 Use ${prefix}dungeon para ver comandos`);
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

`q.trim().toLowerCase().split`, `q.trim().toLowerCase`, `q.trim`, `args[0]?.toLowerCase`, `Object.entries`, `data.reward.toLocaleString`, `args[1]?.toLowerCase`, `party.members.includes`, `Date.now`, `partyId.slice`, `Object.keys`, `id.endsWith`, `party.members.push`, `myParty.members.forEach`, `Math.min`, `Math.max`, `Math.random`, `m.split`, `Math.floor(dg.reward / myParty.members.length).toLocaleString`, `Math.floor`, `party.members.filter`


# C0112 — !mercadoplayer

---
**Comando(s):** `!mercadoplayer` / `!auction` / `!leilaoplayer`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:11241 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:11242 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:11274 — `reply`:

````javascript
reply(text)
````

Envio em index.js:11283 — `reply`:

````javascript
reply(`💡 Use: ${prefix}mercadoplayer vender <item> <preço>\n\n⚠️ Preço mínimo: 100`)
````

Envio em index.js:11287 — `reply`:

````javascript
reply('❌ Você não tem este item!')
````

Envio em index.js:11293 — `reply`:

````javascript
reply('❌ Você já tem 5 itens à venda! Cancele algum primeiro.')
````

Envio em index.js:11308 — `reply`:

````javascript
reply(`✅ *ITEM LISTADO*\n\n📦 ${itemName}\n💰 ${preco.toLocaleString()}\n\n⚠️ Taxa de ${econ.playerMarket.fee * 100}% será cobrada na venda`)
````

Envio em index.js:11317 — `reply`:

````javascript
reply('❌ Número inválido! Use o número da lista.')
````

Envio em index.js:11323 — `reply`:

````javascript
reply(`💰 Você precisa de ${listing.price.toLocaleString()}!`)
````

Envio em index.js:11340 — `reply`:

````javascript
reply(`✅ *COMPRA REALIZADA*\n\n📦 ${listing.name}\n💰 -${listing.price.toLocaleString()}\n\n📬 Vendedor @${listing.seller.split('@')[0]} recebeu ${valorLiquido.toLocaleString()}`)
````

Envio em index.js:11348 — `reply`:

````javascript
reply('📦 Você não tem nenhum item à venda!')
````

Envio em index.js:11359 — `reply`:

````javascript
reply(text)
````

Envio em index.js:11368 — `reply`:

````javascript
reply('❌ Número inválido!')
````

Envio em index.js:11381 — `reply`:

````javascript
reply(`✅ Anúncio cancelado! ${listing.name} devolvido ao inventário.`)
````

Envio em index.js:11384 — `reply`:

````javascript
reply(`💡 Use ${prefix}mercadoplayer para ver comandos`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 11244:
````javascript
econ = loadEconomy()
````

Linha 11253:
````javascript
listings = econ.playerMarket.listings.filter(l => l.seller !== sender)
````

Linha 11255:
````javascript
text = `╭━━━⊱ 🛒 *MERCADO DE JOGADORES* ⊱━━━╮\n`
````

Linha 11256:
````javascript
text += `│ Taxa: ${econ.playerMarket.fee * 100}% por venda\n`
````

Linha 11257:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 11260:
````javascript
text += `📦 Nenhum item à venda no momento!\n\n`
````

Linha 11262:
````javascript
text += `📦 *ITENS À VENDA:*\n\n`
````

Linha 11264:
````javascript
text += `${i + 1}. *${item.name}* ${item.enchant ? `+${item.enchant}` : ''}\n`
````

Linha 11265:
````javascript
text += `   💰 ${item.price.toLocaleString()} | 👤 @${item.seller.split('@')[0]}\n`
````

Linha 11269:
````javascript
text += `\n💡 *Comandos:*\n`
````

Linha 11270:
````javascript
text += `• ${prefix}mercadoplayer vender <item> <preço>\n`
````

Linha 11271:
````javascript
text += `• ${prefix}mercadoplayer comprar <nº>\n`
````

Linha 11272:
````javascript
text += `• ${prefix}mercadoplayer meus`
````

Linha 11279:
````javascript
itemName = args[1]
````

Linha 11280:
````javascript
preco = parseInt(args[2])
````

Linha 11291:
````javascript
meusAnuncios = econ.playerMarket.listings.filter(l => l.seller === sender)
````

Linha 11313:
````javascript
index = parseInt(args[1]) - 1
````

Linha 11314:
````javascript
listings = econ.playerMarket.listings.filter(l => l.seller !== sender)
````

Linha 11320:
````javascript
listing = listings[index]
````

Linha 11333:
````javascript
valorLiquido = Math.floor(listing.price * (1 - econ.playerMarket.fee))
````

Linha 11345:
````javascript
meusAnuncios = econ.playerMarket.listings.filter(l => l.seller === sender)
````

Linha 11351:
````javascript
text = `🛒 *SEUS ANÚNCIOS*\n\n`
````

Linha 11353:
````javascript
text += `${i + 1}. *${item.name}*\n`
````

Linha 11354:
````javascript
text += `   💰 ${item.price.toLocaleString()}\n\n`
````

Linha 11357:
````javascript
text += `💡 Use ${prefix}mercadoplayer cancelar <nº> para cancelar`
````

Linha 11364:
````javascript
meusAnuncios = econ.playerMarket.listings.filter(l => l.seller === sender)
````

Linha 11365:
````javascript
index = parseInt(args[1]) - 1
````

Linha 11371:
````javascript
listing = meusAnuncios[index]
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
11241: se (!isGroup)
11242: se (!groupData.modorpg)
11247: se (!econ.playerMarket)
11252: se (!sub || sub === 'ver')
11259: se (listings.length === 0)
11278: se (sub === 'vender')
11282: se (!itemName || !preco || preco < 100)
11286: se (!me.inventory || !me.inventory[itemName] || me.inventory[itemName] <= 0)
11292: se (meusAnuncios.length >= 5)
11312: se (sub === 'comprar')
11316: se (isNaN(index) || index < 0 || index >= listings.length)
11322: se (me.wallet < listing.price)
11328: se (!me.inventory)
11344: se (sub === 'meus')
11347: se (meusAnuncios.length === 0)
11363: se (sub === 'cancelar')
11367: se (isNaN(index) || index < 0 || index >= meusAnuncios.length)
11374: se (!me.inventory)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
11280: preco = parseInt(args[2])
````
Barreiras locais de papel/contexto:

index.js:11241
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:11238](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:11238>) até linha 11385.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mercadoplayer':
      case 'auction':
      case 'leilaoplayer': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);

        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);

        if (!econ.playerMarket) econ.playerMarket = { listings: [], fee: 0.05 }; // 5% taxa

        const sub = args[0]?.toLowerCase();

        // Listar itens à venda
        if (!sub || sub === 'ver') {
          const listings = econ.playerMarket.listings.filter(l => l.seller !== sender);
          
          let text = `╭━━━⊱ 🛒 *MERCADO DE JOGADORES* ⊱━━━╮\n`;
          text += `│ Taxa: ${econ.playerMarket.fee * 100}% por venda\n`;
          text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          
          if (listings.length === 0) {
            text += `📦 Nenhum item à venda no momento!\n\n`;
          } else {
            text += `📦 *ITENS À VENDA:*\n\n`;
            listings.slice(0, 15).forEach((item, i) => {
              text += `${i + 1}. *${item.name}* ${item.enchant ? `+${item.enchant}` : ''}\n`;
              text += `   💰 ${item.price.toLocaleString()} | 👤 @${item.seller.split('@')[0]}\n`;
            });
          }
          
          text += `\n💡 *Comandos:*\n`;
          text += `• ${prefix}mercadoplayer vender <item> <preço>\n`;
          text += `• ${prefix}mercadoplayer comprar <nº>\n`;
          text += `• ${prefix}mercadoplayer meus`;
          
          return reply(text);
        }

        // Vender item
        if (sub === 'vender') {
          const itemName = args[1];
          const preco = parseInt(args[2]);
          
          if (!itemName || !preco || preco < 100) {
            return reply(`💡 Use: ${prefix}mercadoplayer vender <item> <preço>\n\n⚠️ Preço mínimo: 100`);
          }
          
          if (!me.inventory || !me.inventory[itemName] || me.inventory[itemName] <= 0) {
            return reply('❌ Você não tem este item!');
          }
          
          // Verificar limite de anúncios
          const meusAnuncios = econ.playerMarket.listings.filter(l => l.seller === sender);
          if (meusAnuncios.length >= 5) {
            return reply('❌ Você já tem 5 itens à venda! Cancele algum primeiro.');
          }
          
          me.inventory[itemName]--;
          
          econ.playerMarket.listings.push({
            id: `listing_${Date.now()}`,
            name: itemName,
            price: preco,
            seller: sender,
            sellerName: pushname,
            created: Date.now()
          });
          
          saveEconomy(econ);
          return reply(`✅ *ITEM LISTADO*\n\n📦 ${itemName}\n💰 ${preco.toLocaleString()}\n\n⚠️ Taxa de ${econ.playerMarket.fee * 100}% será cobrada na venda`);
        }

        // Comprar item
        if (sub === 'comprar') {
          const index = parseInt(args[1]) - 1;
          const listings = econ.playerMarket.listings.filter(l => l.seller !== sender);
          
          if (isNaN(index) || index < 0 || index >= listings.length) {
            return reply('❌ Número inválido! Use o número da lista.');
          }
          
          const listing = listings[index];
          
          if (me.wallet < listing.price) {
            return reply(`💰 Você precisa de ${listing.price.toLocaleString()}!`);
          }
          
          // Processar compra
          me.wallet -= listing.price;
          if (!me.inventory) me.inventory = {};
          me.inventory[listing.name] = (me.inventory[listing.name] || 0) + 1;
          
          // Pagar vendedor (menos taxa)
          const vendedor = getEcoUser(econ, listing.seller);
          const valorLiquido = Math.floor(listing.price * (1 - econ.playerMarket.fee));
          vendedor.wallet += valorLiquido;
          
          // Remover do mercado
          econ.playerMarket.listings = econ.playerMarket.listings.filter(l => l.id !== listing.id);
          
          saveEconomy(econ);
          return reply(`✅ *COMPRA REALIZADA*\n\n📦 ${listing.name}\n💰 -${listing.price.toLocaleString()}\n\n📬 Vendedor @${listing.seller.split('@')[0]} recebeu ${valorLiquido.toLocaleString()}`);
        }

        // Meus anúncios
        if (sub === 'meus') {
          const meusAnuncios = econ.playerMarket.listings.filter(l => l.seller === sender);
          
          if (meusAnuncios.length === 0) {
            return reply('📦 Você não tem nenhum item à venda!');
          }
          
          let text = `🛒 *SEUS ANÚNCIOS*\n\n`;
          meusAnuncios.forEach((item, i) => {
            text += `${i + 1}. *${item.name}*\n`;
            text += `   💰 ${item.price.toLocaleString()}\n\n`;
          });
          
          text += `💡 Use ${prefix}mercadoplayer cancelar <nº> para cancelar`;
          
          return reply(text);
        }

        // Cancelar anúncio
        if (sub === 'cancelar') {
          const meusAnuncios = econ.playerMarket.listings.filter(l => l.seller === sender);
          const index = parseInt(args[1]) - 1;
          
          if (isNaN(index) || index < 0 || index >= meusAnuncios.length) {
            return reply('❌ Número inválido!');
          }
          
          const listing = meusAnuncios[index];
          
          // Devolver item
          if (!me.inventory) me.inventory = {};
          me.inventory[listing.name] = (me.inventory[listing.name] || 0) + 1;
          
          // Remover do mercado
          econ.playerMarket.listings = econ.playerMarket.listings.filter(l => l.id !== listing.id);
          
          saveEconomy(econ);
          return reply(`✅ Anúncio cancelado! ${listing.name} devolvido ao inventário.`);
        }

        return reply(`💡 Use ${prefix}mercadoplayer para ver comandos`);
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

`args[0]?.toLowerCase`, `econ.playerMarket.listings.filter`, `listings.slice(0, 15).forEach`, `listings.slice`, `item.price.toLocaleString`, `item.seller.split`, `parseInt`, `econ.playerMarket.listings.push`, `Date.now`, `preco.toLocaleString`, `isNaN`, `listing.price.toLocaleString`, `Math.floor`, `listing.seller.split`, `valorLiquido.toLocaleString`, `meusAnuncios.forEach`


# C0113 — !missoes

---
**Comando(s):** `!missoes` / `!quests` / `!missao`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:11391 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:11392 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:11460 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 11394:
````javascript
econ = loadEconomy()
````

Linha 11395:
````javascript
me = getEcoUser(econ, sender)
````

Linha 11405:
````javascript
now = Date.now()
````

Linha 11433:
````javascript
text = `╭━━━⊱ 📜 *MISSÕES DIÁRIAS* ⊱━━━╮\n`
````

Linha 11434:
````javascript
text += `│ Aventureiro: *${pushname}*\n`
````

Linha 11435:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 11440:
````javascript
text += `${i + 1}. ${quest.name}\n`
````

Linha 11441:
````javascript
text += `┌─────────────────\n`
````

Linha 11442:
````javascript
text += `│ 📊 Progresso: ${quest.progress}/${quest.goal}\n`
````

Linha 11443:
````javascript
text += `│ 💰 Recompensa: ${quest.reward.toLocaleString()}\n`
````

Linha 11444:
````javascript
text += `│ ✨ EXP: ${quest.exp}\n`
````

Linha 11446:
````javascript
text += `│ ✅ Reivindicado!\n`
````

Linha 11448:
````javascript
text += `│ ✅ Completo! Use ${prefix}reivindicar\n`
````

Linha 11450:
````javascript
text += `│ ⏳ Em andamento\n`
````

Linha 11452:
````javascript
text += `└─────────────────\n\n`
````

Linha 11455:
````javascript
timeUntilReset = 86400000 - (now - me.quests.lastReset)
````

Linha 11456:
````javascript
hoursLeft = Math.floor(timeUntilReset / 3600000)
````

Linha 11457:
````javascript
text += `⏰ Reseta em: ${hoursLeft}h`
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
11391: se (!isGroup)
11392: se (!groupData.modorpg)
11397: se (!me.quests)
11406: se (now - me.quests.lastReset > 86400000)
11412: se (me.quests.daily.length === 0)
11428: se (quest.claimed === undefined)
11445: se (claimed)
11447: se (completed)
````
Barreiras locais de papel/contexto:

index.js:11391
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:11388](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:11388>) até linha 11462.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'missoes':
      case 'quests':
      case 'missao': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        if (!me.quests) {
          me.quests = {
            daily: [],
            lastReset: Date.now()
          };
        }
        
        // Reset diário
        const now = Date.now();
        if (now - me.quests.lastReset > 86400000) {
          me.quests.daily = [];
          me.quests.lastReset = now;
        }
        
        // Gerar missões diárias
        if (me.quests.daily.length === 0) {
          const allQuests = [
            { id: 'duel_3', name: '⚔️ Duelar 3 vezes', reward: 5000, exp: 200, progress: 0, goal: 3, claimed: false },
            { id: 'dungeon_2', name: '🗺️ Completar 2 dungeons', reward: 8000, exp: 300, progress: 0, goal: 2, claimed: false },
            { id: 'gather_10', name: '🌾 Coletar 10 recursos', reward: 3000, exp: 150, progress: 0, goal: 10, claimed: false },
            { id: 'cook_5', name: '👨‍🍳 Cozinhar 5 receitas', reward: 4000, exp: 180, progress: 0, goal: 5, claimed: false },
            { id: 'train_pet', name: '🐾 Treinar pet 5 vezes', reward: 6000, exp: 250, progress: 0, goal: 5, claimed: false }
          ];
          
          // Escolher 3 missões aleatórias
          const shuffled = allQuests.sort(() => Math.random() - 0.5);
          me.quests.daily = shuffled.slice(0, 3);
        }
        
        // Garante que todas as missões existentes tenham a propriedade claimed
        me.quests.daily.forEach(quest => {
          if (quest.claimed === undefined) {
            quest.claimed = false;
          }
        });
        
        let text = `╭━━━⊱ 📜 *MISSÕES DIÁRIAS* ⊱━━━╮\n`;
        text += `│ Aventureiro: *${pushname}*\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        
        me.quests.daily.forEach((quest, i) => {
          const completed = quest.progress >= quest.goal;
          const claimed = quest.claimed === true;
          text += `${i + 1}. ${quest.name}\n`;
          text += `┌─────────────────\n`;
          text += `│ 📊 Progresso: ${quest.progress}/${quest.goal}\n`;
          text += `│ 💰 Recompensa: ${quest.reward.toLocaleString()}\n`;
          text += `│ ✨ EXP: ${quest.exp}\n`;
          if (claimed) {
            text += `│ ✅ Reivindicado!\n`;
          } else if (completed) {
            text += `│ ✅ Completo! Use ${prefix}reivindicar\n`;
          } else {
            text += `│ ⏳ Em andamento\n`;
          }
          text += `└─────────────────\n\n`;
        });
        
        const timeUntilReset = 86400000 - (now - me.quests.lastReset);
        const hoursLeft = Math.floor(timeUntilReset / 3600000);
        text += `⏰ Reseta em: ${hoursLeft}h`;
        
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

`Date.now`, `allQuests.sort`, `Math.random`, `shuffled.slice`, `me.quests.daily.forEach`, `quest.reward.toLocaleString`, `Math.floor`


# C0114 — !guerra

---
**Comando(s):** `!guerra` / `!war` / `!guerracla`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:11468 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:11469 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:11474 — `reply`:

````javascript
reply('🏰 Você precisa estar em um clã para declarar guerra!')
````

Envio em index.js:11477 — `reply`:

````javascript
reply('👑 Apenas o líder pode declarar guerra!')
````

Envio em index.js:11490 — `reply`:

````javascript
reply(text)
````

Envio em index.js:11493 — `reply`:

````javascript
reply('⚠️ Sistema de guerras será implementado em breve!')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 11471:
````javascript
econ = loadEconomy()
````

Linha 11472:
````javascript
me = getEcoUser(econ, sender)
````

Linha 11476:
````javascript
myClan = econ.clans[me.clan]
````

Linha 11480:
````javascript
text = `╭━━━⊱ ⚔️ *GUERRA DE CLÃS* ⊱━━━╮\n`
````

Linha 11481:
````javascript
text += `│ Seu Clã: *${myClan.name}*\n`
````

Linha 11482:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 11483:
````javascript
text += `💡 Em breve: Sistema de guerras entre clãs!\n\n`
````

Linha 11484:
````javascript
text += `🏆 Recursos:\n`
````

Linha 11485:
````javascript
text += `• Batalhas estratégicas\n`
````

Linha 11486:
````javascript
text += `• Território conquistável\n`
````

Linha 11487:
````javascript
text += `• Recompensas épicas\n`
````

Linha 11488:
````javascript
text += `• Rankings de clãs\n\n`
````

Linha 11489:
````javascript
text += `⏰ Sistema em desenvolvimento...`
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

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
11468: se (!isGroup)
11469: se (!groupData.modorpg)
11474: se (!me.clan)
11477: se (myClan.leader !== sender)
11479: se (!q)
````
Barreiras locais de papel/contexto:

index.js:11468
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:11465](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:11465>) até linha 11495.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'guerra':
      case 'war':
      case 'guerracla': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        if (!me.clan) return reply('🏰 Você precisa estar em um clã para declarar guerra!');
        
        const myClan = econ.clans[me.clan];
        if (myClan.leader !== sender) return reply('👑 Apenas o líder pode declarar guerra!');
        
        if (!q) {
          let text = `╭━━━⊱ ⚔️ *GUERRA DE CLÃS* ⊱━━━╮\n`;
          text += `│ Seu Clã: *${myClan.name}*\n`;
          text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          text += `💡 Em breve: Sistema de guerras entre clãs!\n\n`;
          text += `🏆 Recursos:\n`;
          text += `• Batalhas estratégicas\n`;
          text += `• Território conquistável\n`;
          text += `• Recompensas épicas\n`;
          text += `• Rankings de clãs\n\n`;
          text += `⏰ Sistema em desenvolvimento...`;
          return reply(text);
        }
        
        return reply('⚠️ Sistema de guerras será implementado em breve!');
        break;
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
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


# C0115 — !criarcla

---
**Comando(s):** `!criarcla` / `!criarclã`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:11500 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:11501 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:11506 — `reply`:

````javascript
reply(`❗ Use: ${prefix}criarcla <nome do clã>`)
````

Envio em index.js:11507 — `reply`:

````javascript
reply('❌ Você já pertence a um clã!')
````

Envio em index.js:11510 — `reply`:

````javascript
reply('❌ Nome do clã precisa ter entre 3 e 24 caracteres.')
````

Envio em index.js:11515 — `reply`:

````javascript
reply('❌ Já existe um clã com esse nome!')
````

Envio em index.js:11519 — `reply`:

````javascript
reply(`💰 Você precisa de ${clanCost.toLocaleString()} moedas para criar um clã.`)
````

Envio em index.js:11530 — `reply`:

````javascript
reply(`✅ Clã criado com sucesso!\nNome: *${clanName}*\nLíder: @${sender.split('@')[0]}`, { mentions: [sender] })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 11509:
````javascript
clanName = q.trim()
````

Linha 11518:
````javascript
clanCost = 20000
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

### Retorno de normalizeClanName — [index.js:2360](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:2360>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 2361:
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
11500: se (!isGroup)
11501: se (!groupData.modorpg)
11506: se (!q)
11507: se (me.clan)
11510: se (clanName.length < 3 || clanName.length > 24)
11515: se (nameTaken)
11519: se ((me.wallet || 0) < clanCost)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
11518: clanCost = 20000
````
Barreiras locais de papel/contexto:

index.js:11500
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:11498](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:11498>) até linha 11532.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'criarcla':
      case 'criarclã': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);

        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);

        if (!q) return reply(`❗ Use: ${prefix}criarcla <nome do clã>`);
        if (me.clan) return reply('❌ Você já pertence a um clã!');

        const clanName = q.trim();
        if (clanName.length < 3 || clanName.length > 24) return reply('❌ Nome do clã precisa ter entre 3 e 24 caracteres.');

        // Verificar duplicado
  const baseNormalized = normalizeClanName(clanName);
  const nameTaken = Object.values(econ.clans || {}).some(c => c.name && normalizeClanName(c.name) === baseNormalized);
        if (nameTaken) return reply('❌ Já existe um clã com esse nome!');

        // Custo para criar clã
        const clanCost = 20000;
        if ((me.wallet || 0) < clanCost) return reply(`💰 Você precisa de ${clanCost.toLocaleString()} moedas para criar um clã.`);

        me.wallet -= clanCost;

        const id = `clan_${econ.clanCounter++}`;
        econ.clans = econ.clans || {};
  econ.clans[id] = { id, name: clanName, leader: sender, members: [sender], pendingInvites: [], createdAt: Date.now() };

        me.clan = id;

        saveEconomy(econ);
        return reply(`✅ Clã criado com sucesso!\nNome: *${clanName}*\nLíder: @${sender.split('@')[0]}`, { mentions: [sender] });
        break;
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [normalizeClanName — index.js:2360](../funcoes/F00051.md)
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

`q.trim`, `Object.values(econ.clans || {}).some`, `Object.values`, `clanCost.toLocaleString`, `Date.now`, `sender.split`


# C0116 — !cla

---
**Comando(s):** `!cla` / `!claninfo`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:11537 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:11538 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:11552 — `reply`:

````javascript
reply('❌ Clã não encontrado. Você pode usar: ' + prefix + 'criarcla <nome>')
````

Envio em index.js:11572 — `reply`:

````javascript
reply(text, { mentions })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 11540:
````javascript
econ = loadEconomy()
````

Linha 11541:
````javascript
me = getEcoUser(econ, sender)
````

Linha 11543:
````javascript
clanObj = null
````

Linha 11544:
````javascript
clanObj = econ.clans[me.clan]
````

Linha 11547:
````javascript
qTrim = q.trim()
````

Linha 11548:
````javascript
qNormalized = normalizeClanName(qTrim)
````

Linha 11549:
````javascript
clanObj = econ.clans[qTrim] || Object.values(econ.clans || {}).find(c => c.name && normalizeClanName(c.name) === qNormalized)
````

Linha 11554:
````javascript
text = `╭━━━⊱ 🏰 *INFORMAÇÕES DO CLÃ* ⊱━━━╮\n`
````

Linha 11555:
````javascript
text += `│ Nome: *${clanObj.name}*\n`
````

Linha 11556:
````javascript
text += `│ ID: ${clanObj.id}\n`
````

Linha 11557:
````javascript
text += `│ Líder: @${clanObj.leader.split('@')[0]}\n`
````

Linha 11558:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 11559:
````javascript
text += `👥 Membros (${clanObj.members.length}):\n`
````

Linha 11564:
````javascript
text += `• @${m.split('@')[0]}\n`
````

Linha 11568:
````javascript
text += `\n📨 Convites pendentes (${clanObj.pendingInvites.length}):\n`
````

Linha 11569:
````javascript
text += `• @${m.split('@')[0]}\n`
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

### Retorno de normalizeClanName — [index.js:2360](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:2360>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 2361:
````javascript
return '';
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
11537: se (!isGroup)
11538: se (!groupData.modorpg)
11544: se (!q && me.clan)
11545: se (q)
11552: se (!clanObj)
11567: se (Array.isArray(clanObj.pendingInvites) && clanObj.pendingInvites.length > 0)
````
Barreiras locais de papel/contexto:

index.js:11537
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:11535](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:11535>) até linha 11574.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'cla':
      case 'claninfo': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);

        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);

        let clanObj = null;
        if (!q && me.clan) clanObj = econ.clans[me.clan];
        if (q) {
          // procurar por ID ou por nome
          const qTrim = q.trim();
          const qNormalized = normalizeClanName(qTrim);
          clanObj = econ.clans[qTrim] || Object.values(econ.clans || {}).find(c => c.name && normalizeClanName(c.name) === qNormalized);
        }

        if (!clanObj) return reply('❌ Clã não encontrado. Você pode usar: ' + prefix + 'criarcla <nome>');

        let text = `╭━━━⊱ 🏰 *INFORMAÇÕES DO CLÃ* ⊱━━━╮\n`;
        text += `│ Nome: *${clanObj.name}*\n`;
        text += `│ ID: ${clanObj.id}\n`;
        text += `│ Líder: @${clanObj.leader.split('@')[0]}\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        text += `👥 Membros (${clanObj.members.length}):\n`;

        const mentions = [];
        clanObj.members.forEach(m => {
          mentions.push(m);
          text += `• @${m.split('@')[0]}\n`;
        });
        // Mostrar convites pendentes
        if (Array.isArray(clanObj.pendingInvites) && clanObj.pendingInvites.length > 0) {
          text += `\n📨 Convites pendentes (${clanObj.pendingInvites.length}):\n`;
          clanObj.pendingInvites.forEach(m => { text += `• @${m.split('@')[0]}\n`; mentions.push(m); });
        }

        return reply(text, { mentions });
        break;
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [normalizeClanName — index.js:2360](../funcoes/F00051.md)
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

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim`, `Object.values(econ.clans || {}).find`, `Object.values`, `clanObj.leader.split`, `clanObj.members.forEach`, `mentions.push`, `m.split`, `Array.isArray`, `clanObj.pendingInvites.forEach`


# C0117 — !convidar

---
**Comando(s):** `!convidar` / `!invite` / `!convite`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:11580 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:11581 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:11586 — `reply`:

````javascript
reply('❌ Você precisa estar em um clã para convidar membros!')
````

Envio em index.js:11589 — `reply`:

````javascript
reply('❌ Seu clã não foi encontrado.')
````

Envio em index.js:11592 — `reply`:

````javascript
reply('👑 Apenas o líder do clã pode convidar novos membros!')
````

Envio em index.js:11594 — `reply`:

````javascript
reply(`❗ Marque um membro para convidar. Ex: ${prefix}convidar @user`)
````

Envio em index.js:11595 — `reply`:

````javascript
reply('❌ Você não pode convidar você mesmo!')
````

Envio em index.js:11598 — `reply`:

````javascript
reply('❌ Esta pessoa já pertence a outro clã!')
````

Envio em index.js:11602 — `reply`:

````javascript
reply('❗ Este usuário já tem um convite pendente para o clã.')
````

Envio em index.js:11607 — `reply`:

````javascript
reply(`📨 Convite enviado para @${target.split('@')[0]}!
  Use ${prefix}aceitarconvite ${clan.id} para aceitar.`, { mentions: [target] })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 11583:
````javascript
econ = loadEconomy()
````

Linha 11584:
````javascript
me = getEcoUser(econ, sender)
````

Linha 11588:
````javascript
clan = econ.clans[me.clan]
````

Linha 11593:
````javascript
target = (menc_jid2 && menc_jid2[0]) || null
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
11580: se (!isGroup)
11581: se (!groupData.modorpg)
11586: se (!me.clan)
11589: se (!clan)
11592: se (clan.leader !== sender)
11594: se (!target)
11595: se (target === sender)
11598: se (targetUser.clan)
11602: se (clan.pendingInvites.includes(target))
````
Barreiras locais de papel/contexto:

index.js:11580
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:11577](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:11577>) até linha 11610.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'convidar':
      case 'invite':
      case 'convite': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);

        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);

        if (!me.clan) return reply('❌ Você precisa estar em um clã para convidar membros!');

        const clan = econ.clans[me.clan];
        if (!clan) { me.clan = null; saveEconomy(econ); return reply('❌ Seu clã não foi encontrado.'); }

        // Apenas líder pode convidar por enquanto
        if (clan.leader !== sender) return reply('👑 Apenas o líder do clã pode convidar novos membros!');
    const target = (menc_jid2 && menc_jid2[0]) || null;
    if (!target) return reply(`❗ Marque um membro para convidar. Ex: ${prefix}convidar @user`);
    if (target === sender) return reply('❌ Você não pode convidar você mesmo!');

    const targetUser = getEcoUser(econ, target);
    if (targetUser.clan) return reply('❌ Esta pessoa já pertence a outro clã!');

    // Usar convites pendentes em vez de adicionar imediatamente.
    clan.pendingInvites = clan.pendingInvites || [];
    if (clan.pendingInvites.includes(target)) return reply('❗ Este usuário já tem um convite pendente para o clã.');
    clan.pendingInvites.push(target);
    saveEconomy(econ);

    // Notificar no grupo com menção se possível
    await reply(`📨 Convite enviado para @${target.split('@')[0]}!
  Use ${prefix}aceitarconvite ${clan.id} para aceitar.`, { mentions: [target] });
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

`clan.pendingInvites.includes`, `clan.pendingInvites.push`, `target.split`


# C0118 — !rmconvite

---
**Comando(s):** `!rmconvite` / `!removerconvite`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:11615 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:11616 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:11619 — `reply`:

````javascript
reply('❌ Você não faz parte de nenhum clã.')
````

Envio em index.js:11621 — `reply`:

````javascript
reply('❌ Seu clã não foi encontrado.')
````

Envio em index.js:11622 — `reply`:

````javascript
reply('👑 Apenas o líder pode remover convites.')
````

Envio em index.js:11624 — `reply`:

````javascript
reply(`❗ Marque um usuário para remover o convite. Ex: ${prefix}rmconvite @user`)
````

Envio em index.js:11625 — `reply`:

````javascript
reply('❌ Este usuário não tem um convite pendente para o seu clã.')
````

Envio em index.js:11628 — `reply`:

````javascript
reply(`🗑️ Convite removido para @${target2.split('@')[0]}.`, { mentions: [target2] })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 11623:
````javascript
target2 = (menc_jid2 && menc_jid2[0]) || null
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
11615: se (!isGroup)
11616: se (!groupData.modorpg)
11619: se (!me2.clan)
11621: se (!clan2)
11622: se (clan2.leader !== sender)
11624: se (!target2)
11625: se (!Array.isArray(clan2.pendingInvites) || !clan2.pendingInvites.includes(target2))
````
Barreiras locais de papel/contexto:

index.js:11615
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:11613](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:11613>) até linha 11630.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'rmconvite':
      case 'removerconvite': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        const econ2 = loadEconomy();
        const me2 = getEcoUser(econ2, sender);
        if (!me2.clan) return reply('❌ Você não faz parte de nenhum clã.');
        const clan2 = econ2.clans[me2.clan];
        if (!clan2) { me2.clan = null; saveEconomy(econ2); return reply('❌ Seu clã não foi encontrado.'); }
        if (clan2.leader !== sender) return reply('👑 Apenas o líder pode remover convites.');
        const target2 = (menc_jid2 && menc_jid2[0]) || null;
        if (!target2) return reply(`❗ Marque um usuário para remover o convite. Ex: ${prefix}rmconvite @user`);
        if (!Array.isArray(clan2.pendingInvites) || !clan2.pendingInvites.includes(target2)) return reply('❌ Este usuário não tem um convite pendente para o seu clã.');
        clan2.pendingInvites = clan2.pendingInvites.filter(id => id !== target2);
        saveEconomy(econ2);
        return reply(`🗑️ Convite removido para @${target2.split('@')[0]}.`, { mentions: [target2] });
      }
        break;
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

`Array.isArray`, `clan2.pendingInvites.includes`, `clan2.pendingInvites.filter`, `target2.split`


# C0119 — !sair

---
**Comando(s):** `!sair`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:11635 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:11636 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:11641 — `reply`:

````javascript
reply('❌ Você não faz parte de nenhum clã.')
````

Envio em index.js:11647 — `reply`:

````javascript
reply('❌ Seu clã não foi encontrado, seu status foi resetado.')
````

Envio em index.js:11663 — `reply`:

````javascript
reply('🗑️ Você saiu e o clã foi dissolvido pois não há mais membros.')
````

Envio em index.js:11670 — `reply`:

````javascript
reply(`🔁 Você deixou o clã e a liderança foi transferida para @${newLeader.split('@')[0]}.`, { mentions: [newLeader] })
````

Envio em index.js:11684 — `reply`:

````javascript
reply('✅ Você saiu do clã.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 11638:
````javascript
econ = loadEconomy()
````

Linha 11639:
````javascript
me = getEcoUser(econ, sender)
````

Linha 11643:
````javascript
clan = econ.clans[me.clan]
````

Linha 11653:
````javascript
remaining = clan.members.filter(m => m !== sender)
````

Linha 11665:
````javascript
newLeader = remaining[0]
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
11635: se (!isGroup)
11636: se (!groupData.modorpg)
11641: se (!me.clan)
11644: se (!clan)
11651: se (clan.leader === sender)
11654: se (remaining.length === 0)
11658: se (u.clan === clan.id)
11679: se (Array.isArray(c.pendingInvites) && c.pendingInvites.includes(sender))
````
Barreiras locais de papel/contexto:

index.js:11635
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:11634](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:11634>) até linha 11686.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'sair': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);

        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);

        if (!me.clan) return reply('❌ Você não faz parte de nenhum clã.');

        const clan = econ.clans[me.clan];
        if (!clan) {
          me.clan = null;
          saveEconomy(econ);
          return reply('❌ Seu clã não foi encontrado, seu status foi resetado.');
        }

        // Se for líder
        if (clan.leader === sender) {
          // Se houver outros membros, transferir liderança para o primeiro membro
          const remaining = clan.members.filter(m => m !== sender);
          if (remaining.length === 0) {
            // Remover referência do clã em todos os membros
            (clan.members || []).forEach(m => {
              const u = getEcoUser(econ, m);
              if (u.clan === clan.id) u.clan = null;
            });
            delete econ.clans[clan.id];
            me.clan = null;
            saveEconomy(econ);
            return reply('🗑️ Você saiu e o clã foi dissolvido pois não há mais membros.');
          } else {
            const newLeader = remaining[0];
            clan.leader = newLeader;
            clan.members = remaining;
            me.clan = null;
            saveEconomy(econ);
            return reply(`🔁 Você deixou o clã e a liderança foi transferida para @${newLeader.split('@')[0]}.`, { mentions: [newLeader] });
          }
        }

        // Membro comum
        clan.members = clan.members.filter(m => m !== sender);
        me.clan = null;
        // remover convites pendentes que o membro tinha em outros clãs (limpeza)
        for (const [k, c] of Object.entries(econ.clans || {})) {
          if (Array.isArray(c.pendingInvites) && c.pendingInvites.includes(sender)) {
            c.pendingInvites = c.pendingInvites.filter(x => x !== sender);
          }
        }
        saveEconomy(econ);
        return reply('✅ Você saiu do clã.');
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

`clan.members.filter`, `(clan.members || []).forEach`, `newLeader.split`, `Object.entries`, `Array.isArray`, `c.pendingInvites.includes`, `c.pendingInvites.filter`


# C0120 — !aceitarconvite

---
**Comando(s):** `!aceitarconvite` / `!aceitarrpg`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:11690 — `reply`:

````javascript
reply('⚔️ Comandos de clã só funcionam em grupos com Modo RPG.')
````

Envio em index.js:11691 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:11698 — `reply`:

````javascript
reply('❌ Você não possui convites pendentes para clãs.')
````

Envio em index.js:11702 — `reply`:

````javascript
reply('🔎 Você possui múltiplos convites. Use: ' + prefix + 'aceitarconvite <clanId>')
````

Envio em index.js:11707 — `reply`:

````javascript
reply('❌ Clã não encontrado ou sem convite pendente.')
````

Envio em index.js:11715 — `reply`:

````javascript
reply(`✅ Você entrou para o clã *${clanObj.name}*!`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 11693:
````javascript
econ = loadEconomy()
````

Linha 11697:
````javascript
clansWithInvite = Object.values(econ.clans || {}).filter(c => Array.isArray(c.pendingInvites) && c.pendingInvites.includes(sender))
````

Linha 11699:
````javascript
clanObj = null
````

Linha 11701:
````javascript
clanObj = clansWithInvite[0]
````

Linha 11704:
````javascript
qLower = q.trim().toLowerCase()
````

Linha 11705:
````javascript
clanObj = econ.clans[q] || Object.values(econ.clans || {}).find(c => (c.name||'').toLowerCase() === qLower)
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
11690: se (!isGroup)
11691: se (!groupData.modorpg)
11698: se (!q && clansWithInvite.length === 0)
11700: se (!q)
11701: se (clansWithInvite.length === 1)
11707: se (!clanObj)
11710: se (!clanObj.members.includes(sender))
````
Barreiras locais de papel/contexto:

index.js:11690
````javascript
if (!isGroup) return reply('⚔️ Comandos de clã só funcionam em grupos com Modo RPG.');
````

**Local:** [index.js:11688](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:11688>) até linha 11716.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'aceitarconvite':
      case 'aceitarrpg': {
        if (!isGroup) return reply('⚔️ Comandos de clã só funcionam em grupos com Modo RPG.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);

        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);

        // Procurar convites pendentes
        const clansWithInvite = Object.values(econ.clans || {}).filter(c => Array.isArray(c.pendingInvites) && c.pendingInvites.includes(sender));
        if (!q && clansWithInvite.length === 0) return reply('❌ Você não possui convites pendentes para clãs.');
        let clanObj = null;
        if (!q) {
          if (clansWithInvite.length === 1) clanObj = clansWithInvite[0];
          else return reply('🔎 Você possui múltiplos convites. Use: ' + prefix + 'aceitarconvite <clanId>');
        } else {
          const qLower = q.trim().toLowerCase();
          clanObj = econ.clans[q] || Object.values(econ.clans || {}).find(c => (c.name||'').toLowerCase() === qLower);
        }
        if (!clanObj) return reply('❌ Clã não encontrado ou sem convite pendente.');
        // Join
        clanObj.members = clanObj.members || [];
        if (!clanObj.members.includes(sender)) clanObj.members.push(sender);
        // Remove pending invite
        clanObj.pendingInvites = (clanObj.pendingInvites || []).filter(id => id !== sender);
        me.clan = clanObj.id;
        saveEconomy(econ);
        return reply(`✅ Você entrou para o clã *${clanObj.name}*!`);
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

`Object.values(econ.clans || {}).filter`, `Object.values`, `Array.isArray`, `c.pendingInvites.includes`, `q.trim().toLowerCase`, `q.trim`, `Object.values(econ.clans || {}).find`, `(c.name||'').toLowerCase`, `clanObj.members.includes`, `clanObj.members.push`, `(clanObj.pendingInvites || []).filter`


# C0121 — !recusarconvite

---
**Comando(s):** `!recusarconvite` / `!recusar`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:11721 — `reply`:

````javascript
reply('⚔️ Comandos de clã só funcionam em grupos com Modo RPG.')
````

Envio em index.js:11722 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:11726 — `reply`:

````javascript
reply('❌ Você não possui convites pendentes para clãs.')
````

Envio em index.js:11730 — `reply`:

````javascript
reply('🔎 Você possui múltiplos convites. Use: ' + prefix + 'recusarconvite <clanId>')
````

Envio em index.js:11735 — `reply`:

````javascript
reply('❌ Clã não encontrado ou sem convite pendente.')
````

Envio em index.js:11738 — `reply`:

````javascript
reply(`❗ Você recusou o convite do clã *${clanObj.name}*.`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 11723:
````javascript
econ = loadEconomy()
````

Linha 11725:
````javascript
clansWithInvite = Object.values(econ.clans || {}).filter(c => Array.isArray(c.pendingInvites) && c.pendingInvites.includes(sender))
````

Linha 11727:
````javascript
clanObj = null
````

Linha 11729:
````javascript
clanObj = clansWithInvite[0]
````

Linha 11732:
````javascript
qLower = q.trim().toLowerCase()
````

Linha 11733:
````javascript
clanObj = econ.clans[q] || Object.values(econ.clans || {}).find(c => (c.name||'').toLowerCase() === qLower)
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
11721: se (!isGroup)
11722: se (!groupData.modorpg)
11726: se (!q && clansWithInvite.length === 0)
11728: se (!q)
11729: se (clansWithInvite.length === 1)
11735: se (!clanObj)
````
Barreiras locais de papel/contexto:

index.js:11721
````javascript
if (!isGroup) return reply('⚔️ Comandos de clã só funcionam em grupos com Modo RPG.');
````

**Local:** [index.js:11719](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:11719>) até linha 11739.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'recusarconvite':
      case 'recusar': {
        if (!isGroup) return reply('⚔️ Comandos de clã só funcionam em grupos com Modo RPG.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        const clansWithInvite = Object.values(econ.clans || {}).filter(c => Array.isArray(c.pendingInvites) && c.pendingInvites.includes(sender));
        if (!q && clansWithInvite.length === 0) return reply('❌ Você não possui convites pendentes para clãs.');
        let clanObj = null;
        if (!q) {
          if (clansWithInvite.length === 1) clanObj = clansWithInvite[0];
          else return reply('🔎 Você possui múltiplos convites. Use: ' + prefix + 'recusarconvite <clanId>');
        } else {
          const qLower = q.trim().toLowerCase();
          clanObj = econ.clans[q] || Object.values(econ.clans || {}).find(c => (c.name||'').toLowerCase() === qLower);
        }
        if (!clanObj) return reply('❌ Clã não encontrado ou sem convite pendente.');
        clanObj.pendingInvites = (clanObj.pendingInvites || []).filter(id => id !== sender);
        saveEconomy(econ);
        return reply(`❗ Você recusou o convite do clã *${clanObj.name}*.`);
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

`Object.values(econ.clans || {}).filter`, `Object.values`, `Array.isArray`, `c.pendingInvites.includes`, `q.trim().toLowerCase`, `q.trim`, `Object.values(econ.clans || {}).find`, `(c.name||'').toLowerCase`, `(clanObj.pendingInvites || []).filter`


# C0122 — !expulsar

---
**Comando(s):** `!expulsar` / `!kickcla`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:11744 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:11745 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:11748 — `reply`:

````javascript
reply('❌ Você não faz parte de nenhum clã.')
````

Envio em index.js:11750 — `reply`:

````javascript
reply('❌ Seu clã não foi encontrado.')
````

Envio em index.js:11751 — `reply`:

````javascript
reply('👑 Apenas o líder pode expulsar membros.')
````

Envio em index.js:11753 — `reply`:

````javascript
reply(`❗ Marque um membro para expulsar. Ex: ${prefix}expulsar @user`)
````

Envio em index.js:11754 — `reply`:

````javascript
reply('❌ Você não pode se expulsar como líder. Use sair para demitir-se e transferir liderança.')
````

Envio em index.js:11755 — `reply`:

````javascript
reply('❌ Este usuário não é membro do seu clã.')
````

Envio em index.js:11764 — `reply`:

````javascript
reply(`🗑️ @${target.split('@')[0]} foi expulso do clã *${clan.name}*.`, { mentions: [target] })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 11746:
````javascript
econ = loadEconomy()
````

Linha 11747:
````javascript
me = getEcoUser(econ, sender)
````

Linha 11749:
````javascript
clan = econ.clans[me.clan]
````

Linha 11752:
````javascript
target = (menc_jid2 && menc_jid2[0]) || null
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
11744: se (!isGroup)
11745: se (!groupData.modorpg)
11748: se (!me.clan)
11750: se (!clan)
11751: se (clan.leader !== sender)
11753: se (!target)
11754: se (target === sender)
11755: se (!clan.members || !clan.members.includes(target))
11758: se (targetUser.clan === clan.id)
11761: se (Array.isArray(c.pendingInvites) && c.pendingInvites.includes(target))
````
Barreiras locais de papel/contexto:

index.js:11744
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:11742](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:11742>) até linha 11765.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'expulsar':
      case 'kickcla': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        if (!me.clan) return reply('❌ Você não faz parte de nenhum clã.');
        const clan = econ.clans[me.clan];
        if (!clan) { me.clan = null; saveEconomy(econ); return reply('❌ Seu clã não foi encontrado.'); }
        if (clan.leader !== sender) return reply('👑 Apenas o líder pode expulsar membros.');
        const target = (menc_jid2 && menc_jid2[0]) || null;
        if (!target) return reply(`❗ Marque um membro para expulsar. Ex: ${prefix}expulsar @user`);
        if (target === sender) return reply('❌ Você não pode se expulsar como líder. Use sair para demitir-se e transferir liderança.');
        if (!clan.members || !clan.members.includes(target)) return reply('❌ Este usuário não é membro do seu clã.');
        clan.members = clan.members.filter(m => m !== target);
        const targetUser = getEcoUser(econ, target);
        if (targetUser.clan === clan.id) targetUser.clan = null;
        // cleanup pending invites anywhere
        for (const [k,c] of Object.entries(econ.clans||{})) {
          if (Array.isArray(c.pendingInvites) && c.pendingInvites.includes(target)) c.pendingInvites = c.pendingInvites.filter(x => x !== target);
        }
        saveEconomy(econ);
        return reply(`🗑️ @${target.split('@')[0]} foi expulso do clã *${clan.name}*.`, { mentions: [target] });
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

`clan.members.includes`, `clan.members.filter`, `Object.entries`, `Array.isArray`, `c.pendingInvites.includes`, `c.pendingInvites.filter`, `target.split`


# C0123 — !familia

---
**Comando(s):** `!familia` / `!family`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:11770 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:11771 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:11856 — `reply`:

````javascript
reply(text, { mentions })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 11773:
````javascript
econ = loadEconomy()
````

Linha 11774:
````javascript
me = getEcoUser(econ, sender)
````

Linha 11778:
````javascript
text = `╭━━━⊱ 👨‍👩‍👧‍👦 *MINHA FAMÍLIA* ⊱━━━╮\n`
````

Linha 11779:
````javascript
text += `│ ${pushname}\n`
````

Linha 11780:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 11783:
````javascript
activePair = relationshipManager.getActivePairForUser(sender)
````

Linha 11785:
````javascript
relationshipEmoji = '💍'
````

Linha 11786:
````javascript
relationshipType = 'Cônjuge'
````

Linha 11789:
````javascript
relationshipEmoji = '💍'
````

Linha 11790:
````javascript
relationshipType = 'Cônjuge'
````

Linha 11792:
````javascript
relationshipEmoji = '💞'
````

Linha 11793:
````javascript
relationshipType = 'Namorado(a)'
````

Linha 11795:
````javascript
relationshipEmoji = '🎈'
````

Linha 11796:
````javascript
relationshipType = 'Parceiro(a)'
````

Linha 11799:
````javascript
relationshipSince = activePair.pair?.stages?.[activePair.pair.status]?.since
````

Linha 11800:
````javascript
sinceDate = relationshipSince ? new Date(relationshipSince).toLocaleDateString() : 'Data desconhecida'
````

Linha 11802:
````javascript
text += `${relationshipEmoji} *${relationshipType}:*\n`
````

Linha 11803:
````javascript
text += `┌─────────────────\n`
````

Linha 11804:
````javascript
text += `│ @${activePair.partnerId.split('@')[0]}\n`
````

Linha 11805:
````javascript
text += `│ ❤️ Desde: ${sinceDate}\n`
````

Linha 11806:
````javascript
text += `└─────────────────\n\n`
````

Linha 11808:
````javascript
text += `💔 *Relacionamento:* Solteiro(a)\n\n`
````

Linha 11813:
````javascript
text += `👫 *Pais:*\n`
````

Linha 11815:
````javascript
text += `• @${parent.split('@')[0]}\n`
````

Linha 11817:
````javascript
text += `\n`
````

Linha 11822:
````javascript
text += `👶 *Filhos (${me.family.children.length}):*\n`
````

Linha 11824:
````javascript
text += `${i + 1}. @${child.split('@')[0]}\n`
````

Linha 11826:
````javascript
text += `\n`
````

Linha 11828:
````javascript
text += `👶 *Filhos:* Nenhum\n\n`
````

Linha 11833:
````javascript
text += `👫 *Irmãos (${me.family.siblings.length}):*\n`
````

Linha 11835:
````javascript
text += `• @${sibling.split('@')[0]}\n`
````

Linha 11837:
````javascript
text += `\n`
````

Linha 11840:
````javascript
text += `💡 Use ${prefix}adotaruser @user para adotar\n`
````

Linha 11841:
````javascript
text += `💡 Use ${prefix}arvore para ver árvore genealógica`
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

### Retorno de saveEconomy — [start/dados/src/utils/database.js:1418](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1418>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
11770: se (!isGroup)
11771: se (!groupData.modorpg)
11776: se (!me.family)
11784: se (activePair && activePair.partnerId)
11788: se (activePair.pair?.status === 'casamento')
11791: se (activePair.pair?.status === 'namoro')
11794: se (activePair.pair?.status === 'brincadeira')
11812: se (me.family.parents && me.family.parents.length > 0)
11821: se (me.family.children && me.family.children.length > 0)
11832: se (me.family.siblings && me.family.siblings.length > 0)
11851: se (activePairForMentions && activePairForMentions.partnerId)
````
Barreiras locais de papel/contexto:

index.js:11770
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:11768](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:11768>) até linha 11858.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'familia':
      case 'family': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        if (!me.family) me.family = { spouse: null, children: [], parents: [], siblings: [] };
        
        let text = `╭━━━⊱ 👨‍👩‍👧‍👦 *MINHA FAMÍLIA* ⊱━━━╮\n`;
        text += `│ ${pushname}\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        
        // Buscar relacionamento ativo do sistema de relacionamentos
        const activePair = relationshipManager.getActivePairForUser(sender);
        if (activePair && activePair.partnerId) {
          let relationshipEmoji = '💍';
          let relationshipType = 'Cônjuge';
          
          if (activePair.pair?.status === 'casamento') {
            relationshipEmoji = '💍';
            relationshipType = 'Cônjuge';
          } else if (activePair.pair?.status === 'namoro') {
            relationshipEmoji = '💞';
            relationshipType = 'Namorado(a)';
          } else if (activePair.pair?.status === 'brincadeira') {
            relationshipEmoji = '🎈';
            relationshipType = 'Parceiro(a)';
          }
          
          const relationshipSince = activePair.pair?.stages?.[activePair.pair.status]?.since;
          const sinceDate = relationshipSince ? new Date(relationshipSince).toLocaleDateString() : 'Data desconhecida';
          
          text += `${relationshipEmoji} *${relationshipType}:*\n`;
          text += `┌─────────────────\n`;
          text += `│ @${activePair.partnerId.split('@')[0]}\n`;
          text += `│ ❤️ Desde: ${sinceDate}\n`;
          text += `└─────────────────\n\n`;
        } else {
          text += `💔 *Relacionamento:* Solteiro(a)\n\n`;
        }
        
        // Pais
        if (me.family.parents && me.family.parents.length > 0) {
          text += `👫 *Pais:*\n`;
          me.family.parents.forEach(parent => {
            text += `• @${parent.split('@')[0]}\n`;
          });
          text += `\n`;
        }
        
        // Filhos
        if (me.family.children && me.family.children.length > 0) {
          text += `👶 *Filhos (${me.family.children.length}):*\n`;
          me.family.children.forEach((child, i) => {
            text += `${i + 1}. @${child.split('@')[0]}\n`;
          });
          text += `\n`;
        } else {
          text += `👶 *Filhos:* Nenhum\n\n`;
        }
        
        // Irmãos
        if (me.family.siblings && me.family.siblings.length > 0) {
          text += `👫 *Irmãos (${me.family.siblings.length}):*\n`;
          me.family.siblings.forEach(sibling => {
            text += `• @${sibling.split('@')[0]}\n`;
          });
          text += `\n`;
        }
        
        text += `💡 Use ${prefix}adotaruser @user para adotar\n`;
        text += `💡 Use ${prefix}arvore para ver árvore genealógica`;
        
        const mentions = [
          ...(me.family.parents || []),
          ...(me.family.children || []),
          ...(me.family.siblings || [])
        ].filter(Boolean);
        
        // Adiciona o parceiro do sistema de relacionamentos nas menções
        const activePairForMentions = relationshipManager.getActivePairForUser(sender);
        if (activePairForMentions && activePairForMentions.partnerId) {
          mentions.push(activePairForMentions.partnerId);
        }
        
        saveEconomy(econ);
        return reply(text, { mentions });
        break;
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [getActivePairForUser — start/dados/src/funcs/utils/relationships.js:573](../funcoes/F01038.md)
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

`new Date(relationshipSince).toLocaleDateString`, `activePair.partnerId.split`, `me.family.parents.forEach`, `parent.split`, `me.family.children.forEach`, `child.split`, `me.family.siblings.forEach`, `sibling.split`, `[
          ...(me.family.parents || []),
          ...(me.family.children || []),
          ...(me.family.siblings || [])
        ].filter`, `mentions.push`


# C0124 — !adotaruser

---
**Comando(s):** `!adotaruser` / `!adotarfilho`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:11862 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:11863 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:11869 — `reply`:

````javascript
reply(`❌ Marque alguém para adotar!\n\n💡 Exemplo: ${prefix}adotaruser @user`)
````

Envio em index.js:11870 — `reply`:

````javascript
reply('❌ Você não pode se adotar!')
````

Envio em index.js:11879 — `reply`:

````javascript
reply('❌ Esta pessoa já é seu filho(a)!')
````

Envio em index.js:11884 — `reply`:

````javascript
reply('❌ Esta pessoa já tem 2 pais/mães!')
````

Envio em index.js:11890 — `reply`:

````javascript
reply(`💰 Você precisa de ${adoptCost.toLocaleString()} moedas para adotar!`)
````

Envio em index.js:11921 — `reply`:

````javascript
reply(text, { mentions: [target] })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 11865:
````javascript
econ = loadEconomy()
````

Linha 11866:
````javascript
me = getEcoUser(econ, sender)
````

Linha 11868:
````javascript
target = (menc_jid2 && menc_jid2[0]) || null
````

Linha 11888:
````javascript
adoptCost = 10000
````

Linha 11913:
````javascript
text = `╭━━━⊱ 👶 *ADOÇÃO* ⊱━━━╮\n`
````

Linha 11914:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 11915:
````javascript
text += `🎉 Parabéns!\n\n`
````

Linha 11916:
````javascript
text += `${pushname} adotou @${target.split('@')[0]}!\n\n`
````

Linha 11917:
````javascript
text += `💰 Custo: ${adoptCost.toLocaleString()}\n`
````

Linha 11918:
````javascript
text += `👨‍👩‍👧‍👦 Agora você tem ${me.family.children.length} filho(s)!`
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

### Retorno de saveEconomy — [start/dados/src/utils/database.js:1418](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1418>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
11862: se (!isGroup)
11863: se (!groupData.modorpg)
11869: se (!target)
11870: se (target === sender)
11874: se (!me.family)
11875: se (!targetUser.family)
11878: se (me.family.children && me.family.children.includes(target))
11883: se (targetUser.family.parents && targetUser.family.parents.length >= 2)
11889: se (me.wallet < adoptCost)
11896: se (!me.family.children)
11900: se (!targetUser.family.parents)
11905: se (activePair && activePair.partnerId)
11907: se (!spouseData.family)
11908: se (!spouseData.family.children)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
11888: adoptCost = 10000
````
Barreiras locais de papel/contexto:

index.js:11862
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:11860](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:11860>) até linha 11923.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'adotaruser':
      case 'adotarfilho': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        const target = (menc_jid2 && menc_jid2[0]) || null;
        if (!target) return reply(`❌ Marque alguém para adotar!\n\n💡 Exemplo: ${prefix}adotaruser @user`);
        if (target === sender) return reply('❌ Você não pode se adotar!');
        
        const targetUser = getEcoUser(econ, target);
        
        if (!me.family) me.family = { spouse: null, children: [], parents: [], siblings: [] };
        if (!targetUser.family) targetUser.family = { spouse: null, children: [], parents: [], siblings: [] };
        
        // Verificar se já é filho
        if (me.family.children && me.family.children.includes(target)) {
          return reply('❌ Esta pessoa já é seu filho(a)!');
        }
        
        // Verificar se já tem pais
        if (targetUser.family.parents && targetUser.family.parents.length >= 2) {
          return reply('❌ Esta pessoa já tem 2 pais/mães!');
        }
        
        // Custo da adoção
        const adoptCost = 10000;
        if (me.wallet < adoptCost) {
          return reply(`💰 Você precisa de ${adoptCost.toLocaleString()} moedas para adotar!`);
        }
        
        me.wallet -= adoptCost;
        
        // Adicionar aos filhos
        if (!me.family.children) me.family.children = [];
        me.family.children.push(target);
        
        // Adicionar aos pais
        if (!targetUser.family.parents) targetUser.family.parents = [];
        targetUser.family.parents.push(sender);
        
        // Se tiver parceiro(a) no sistema de relacionamentos, adicionar como pai/mãe também
        const activePair = relationshipManager.getActivePairForUser(sender);
        if (activePair && activePair.partnerId) {
          const spouseData = getEcoUser(econ, activePair.partnerId);
          if (!spouseData.family) spouseData.family = { spouse: null, children: [], parents: [], siblings: [] };
          if (!spouseData.family.children) spouseData.family.children = [];
          spouseData.family.children.push(target);
          targetUser.family.parents.push(activePair.partnerId);
        }
        
        let text = `╭━━━⊱ 👶 *ADOÇÃO* ⊱━━━╮\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        text += `🎉 Parabéns!\n\n`;
        text += `${pushname} adotou @${target.split('@')[0]}!\n\n`;
        text += `💰 Custo: ${adoptCost.toLocaleString()}\n`;
        text += `👨‍👩‍👧‍👦 Agora você tem ${me.family.children.length} filho(s)!`;
        
        saveEconomy(econ);
        return reply(text, { mentions: [target] });
        break;
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [getActivePairForUser — start/dados/src/funcs/utils/relationships.js:573](../funcoes/F01038.md)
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

`me.family.children.includes`, `adoptCost.toLocaleString`, `me.family.children.push`, `targetUser.family.parents.push`, `spouseData.family.children.push`, `target.split`


# C0125 — !deserdar

---
**Comando(s):** `!deserdar` / `!desherdar` / `!removerfilho`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:11928 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:11929 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:11935 — `reply`:

````javascript
reply(`❌ Marque alguém para deserdar!\n\n💡 Exemplo: ${prefix}deserdar @user`)
````

Envio em index.js:11936 — `reply`:

````javascript
reply('❌ Você não pode se deserdar!')
````

Envio em index.js:11945 — `reply`:

````javascript
reply('❌ Esta pessoa não é seu filho(a)!')
````

Envio em index.js:11975 — `reply`:

````javascript
reply(text, { mentions: [target] })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 11931:
````javascript
econ = loadEconomy()
````

Linha 11932:
````javascript
me = getEcoUser(econ, sender)
````

Linha 11934:
````javascript
target = (menc_jid2 && menc_jid2[0]) || null
````

Linha 11968:
````javascript
text = `╭━━━⊱ 💔 *DESERDADO* ⊱━━━╮\n`
````

Linha 11969:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 11970:
````javascript
text += `😢 ${pushname} deserdou @${target.split('@')[0]}!\n\n`
````

Linha 11971:
````javascript
text += `👨‍👩‍👧‍👦 Agora você tem ${me.family.children.length} filho(s)!\n\n`
````

Linha 11972:
````javascript
text += `💡 Use ${prefix}familia para ver sua família atualizada.`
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

### Retorno de saveEconomy — [start/dados/src/utils/database.js:1418](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1418>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
11928: se (!isGroup)
11929: se (!groupData.modorpg)
11935: se (!target)
11936: se (target === sender)
11940: se (!me.family)
11941: se (!targetUser.family)
11944: se (!me.family.children || !me.family.children.includes(target))
11952: se (targetUser.family.parents)
11958: se (activePair && activePair.partnerId)
11960: se (spouseData.family && spouseData.family.children)
11963: se (targetUser.family.parents)
````
Barreiras locais de papel/contexto:

index.js:11928
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:11925](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:11925>) até linha 11977.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'deserdar':
      case 'desherdar':
      case 'removerfilho': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        const target = (menc_jid2 && menc_jid2[0]) || null;
        if (!target) return reply(`❌ Marque alguém para deserdar!\n\n💡 Exemplo: ${prefix}deserdar @user`);
        if (target === sender) return reply('❌ Você não pode se deserdar!');
        
        const targetUser = getEcoUser(econ, target);
        
        if (!me.family) me.family = { spouse: null, children: [], parents: [], siblings: [] };
        if (!targetUser.family) targetUser.family = { spouse: null, children: [], parents: [], siblings: [] };
        
        // Verificar se é filho
        if (!me.family.children || !me.family.children.includes(target)) {
          return reply('❌ Esta pessoa não é seu filho(a)!');
        }
        
        // Remover dos filhos
        me.family.children = me.family.children.filter(child => child !== target);
        
        // Remover dos pais
        if (targetUser.family.parents) {
          targetUser.family.parents = targetUser.family.parents.filter(parent => parent !== sender);
        }
        
        // Se tiver parceiro(a) no sistema de relacionamentos, remover como pai/mãe também
        const activePair = relationshipManager.getActivePairForUser(sender);
        if (activePair && activePair.partnerId) {
          const spouseData = getEcoUser(econ, activePair.partnerId);
          if (spouseData.family && spouseData.family.children) {
            spouseData.family.children = spouseData.family.children.filter(child => child !== target);
          }
          if (targetUser.family.parents) {
            targetUser.family.parents = targetUser.family.parents.filter(parent => parent !== activePair.partnerId);
          }
        }
        
        let text = `╭━━━⊱ 💔 *DESERDADO* ⊱━━━╮\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        text += `😢 ${pushname} deserdou @${target.split('@')[0]}!\n\n`;
        text += `👨‍👩‍👧‍👦 Agora você tem ${me.family.children.length} filho(s)!\n\n`;
        text += `💡 Use ${prefix}familia para ver sua família atualizada.`;
        
        saveEconomy(econ);
        return reply(text, { mentions: [target] });
        break;
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [getActivePairForUser — start/dados/src/funcs/utils/relationships.js:573](../funcoes/F01038.md)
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

`me.family.children.includes`, `me.family.children.filter`, `targetUser.family.parents.filter`, `spouseData.family.children.filter`, `target.split`


# C0126 — !arvore

---
**Comando(s):** `!arvore` / `!familytree`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:11981 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:11982 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:12077 — `reply`:

````javascript
reply(text, { mentions: [...new Set(allMembers)] })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 11984:
````javascript
econ = loadEconomy()
````

Linha 11985:
````javascript
me = getEcoUser(econ, sender)
````

Linha 11989:
````javascript
text = `╭━━━⊱ 🌳 *ÁRVORE GENEALÓGICA* ⊱━━━╮\n`
````

Linha 11990:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 11993:
````javascript
grandparents = []
````

Linha 12004:
````javascript
text += `👴👵 *Avós:*\n`
````

Linha 12006:
````javascript
text += `• @${gp.split('@')[0]}\n`
````

Linha 12008:
````javascript
text += `\n`
````

Linha 12013:
````javascript
text += `👫 *Pais:*\n`
````

Linha 12015:
````javascript
text += `• @${parent.split('@')[0]}\n`
````

Linha 12017:
````javascript
text += `\n`
````

Linha 12021:
````javascript
text += `👤 *Você:* ${pushname}\n`
````

Linha 12024:
````javascript
activePair = relationshipManager.getActivePairForUser(sender)
````

Linha 12026:
````javascript
relationshipEmoji = activePair.pair?.status === 'casamento' ? '💍' : 
                                   activePair.pair?.status === 'namoro' ? '💞' : '🎈'
````

Linha 12028:
````javascript
relationshipType = activePair.pair?.status === 'casamento' ? 'Cônjuge' :
                                  activePair.pair?.status === 'namoro' ? 'Namorado(a)' : 'Parceiro(a)'
````

Linha 12030:
````javascript
text += `${relationshipEmoji} *${relationshipType}:* @${activePair.partnerId.split('@')[0]}\n`
````

Linha 12032:
````javascript
text += `\n`
````

Linha 12036:
````javascript
text += `👶 *Filhos:*\n`
````

Linha 12038:
````javascript
text += `• @${child.split('@')[0]}\n`
````

Linha 12040:
````javascript
text += `\n`
````

Linha 12044:
````javascript
grandchildren = []
````

Linha 12055:
````javascript
text += `👶👶 *Netos:*\n`
````

Linha 12057:
````javascript
text += `• @${gc.split('@')[0]}\n`
````

Linha 12059:
````javascript
text += `\n`
````

Linha 12062:
````javascript
text += `🌳 ${grandparents.length + (me.family.parents?.length || 0) + 1 + (me.family.children?.length || 0) + grandchildren.length} membros na família`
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

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
11981: se (!isGroup)
11982: se (!groupData.modorpg)
11987: se (!me.family)
11994: se (me.family.parents)
11997: se (parentData.family && parentData.family.parents)
12003: se (grandparents.length > 0)
12012: se (me.family.parents && me.family.parents.length > 0)
12025: se (activePair && activePair.partnerId)
12035: se (me.family.children && me.family.children.length > 0)
12045: se (me.family.children)
12048: se (childData.family && childData.family.children)
12054: se (grandchildren.length > 0)
12073: se (activePairForMentions && activePairForMentions.partnerId)
````
Barreiras locais de papel/contexto:

index.js:11981
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:11979](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:11979>) até linha 12079.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'arvore':
      case 'familytree': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        if (!me.family) me.family = { spouse: null, children: [], parents: [], siblings: [] };
        
        let text = `╭━━━⊱ 🌳 *ÁRVORE GENEALÓGICA* ⊱━━━╮\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        
        // Avós
        const grandparents = [];
        if (me.family.parents) {
          for (const parent of me.family.parents) {
            const parentData = getEcoUser(econ, parent);
            if (parentData.family && parentData.family.parents) {
              grandparents.push(...parentData.family.parents);
            }
          }
        }
        
        if (grandparents.length > 0) {
          text += `👴👵 *Avós:*\n`;
          [...new Set(grandparents)].forEach(gp => {
            text += `• @${gp.split('@')[0]}\n`;
          });
          text += `\n`;
        }
        
        // Pais
        if (me.family.parents && me.family.parents.length > 0) {
          text += `👫 *Pais:*\n`;
          me.family.parents.forEach(parent => {
            text += `• @${parent.split('@')[0]}\n`;
          });
          text += `\n`;
        }
        
        // Você
        text += `👤 *Você:* ${pushname}\n`;
        
        // Buscar relacionamento ativo do sistema de relacionamentos
        const activePair = relationshipManager.getActivePairForUser(sender);
        if (activePair && activePair.partnerId) {
          const relationshipEmoji = activePair.pair?.status === 'casamento' ? '💍' : 
                                   activePair.pair?.status === 'namoro' ? '💞' : '🎈';
          const relationshipType = activePair.pair?.status === 'casamento' ? 'Cônjuge' :
                                  activePair.pair?.status === 'namoro' ? 'Namorado(a)' : 'Parceiro(a)';
          text += `${relationshipEmoji} *${relationshipType}:* @${activePair.partnerId.split('@')[0]}\n`;
        }
        text += `\n`;
        
        // Filhos
        if (me.family.children && me.family.children.length > 0) {
          text += `👶 *Filhos:*\n`;
          me.family.children.forEach(child => {
            text += `• @${child.split('@')[0]}\n`;
          });
          text += `\n`;
        }
        
        // Netos
        const grandchildren = [];
        if (me.family.children) {
          for (const child of me.family.children) {
            const childData = getEcoUser(econ, child);
            if (childData.family && childData.family.children) {
              grandchildren.push(...childData.family.children);
            }
          }
        }
        
        if (grandchildren.length > 0) {
          text += `👶👶 *Netos:*\n`;
          grandchildren.forEach(gc => {
            text += `• @${gc.split('@')[0]}\n`;
          });
          text += `\n`;
        }
        
        text += `🌳 ${grandparents.length + (me.family.parents?.length || 0) + 1 + (me.family.children?.length || 0) + grandchildren.length} membros na família`;
        
        const allMembers = [
          ...grandparents,
          ...(me.family.parents || []),
          ...(me.family.children || []),
          ...grandchildren
        ].filter(Boolean);
        
        // Adiciona o parceiro do sistema de relacionamentos nas menções
        const activePairForMentions = relationshipManager.getActivePairForUser(sender);
        if (activePairForMentions && activePairForMentions.partnerId) {
          allMembers.push(activePairForMentions.partnerId);
        }
        
        return reply(text, { mentions: [...new Set(allMembers)] });
        break;
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [getActivePairForUser — start/dados/src/funcs/utils/relationships.js:573](../funcoes/F01038.md)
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

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`grandparents.push`, `[...new Set(grandparents)].forEach`, `gp.split`, `me.family.parents.forEach`, `parent.split`, `activePair.partnerId.split`, `me.family.children.forEach`, `child.split`, `grandchildren.push`, `grandchildren.forEach`, `gc.split`, `[
          ...grandparents,
          ...(me.family.parents || []),
          ...(me.family.children || []),
          ...grandchildren
        ].filter`, `allMembers.push`


# C0127 — !torneio

---
**Comando(s):** `!torneio` / `!tournament`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:12084 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:12085 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:12110 — `reply`:

````javascript
reply(`╭━━━⊱ 🏆 *TORNEIO ABERTO!* ⊱━━━╮\n╰━━━━━━━━━━━━━━━━━━━━╯\n\n⚔️ Um torneio foi iniciado!\n\n💰 Prêmio: ${tournament.prize.toLocaleString()}\n⏰ Inscrições abertas!\n\n💡 Use ${prefix}torneio entrar`)
````

Envio em index.js:12113 — `reply`:

````javascript
reply(`❌ Não há torneio ativo!\n\n💡 Admins: Use ${prefix}torneio criar`)
````

Envio em index.js:12119 — `reply`:

````javascript
reply('❌ Você já está inscrito no torneio!')
````

Envio em index.js:12124 — `reply`:

````javascript
reply(`💰 Você precisa de ${entryCost.toLocaleString()} moedas para participar!`)
````

Envio em index.js:12132 — `reply`:

````javascript
reply(`✅ Você entrou no torneio!\n\n👥 Participantes: ${tournament.participants.length}\n💰 Prêmio acumulado: ${tournament.prize.toLocaleString()}`)
````

Envio em index.js:12138 — `reply`:

````javascript
reply('❌ Precisa de pelo menos 2 participantes!')
````

Envio em index.js:12179 — `reply`:

````javascript
reply(results, { mentions: tournament.participants })
````

Envio em index.js:12196 — `reply`:

````javascript
reply(text, { mentions: tournament.participants.slice(0, 10) })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 12087:
````javascript
econ = loadEconomy()
````

Linha 12099:
````javascript
tournament = econ.tournament
````

Linha 12122:
````javascript
entryCost = 5000
````

Linha 12142:
````javascript
fighters = [...tournament.participants]
````

Linha 12143:
````javascript
round = 1
````

Linha 12144:
````javascript
results = `╭━━━⊱ 🏆 *TORNEIO* ⊱━━━╮\n╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 12147:
````javascript
results += `⚔️ *RODADA ${round}*\n\n`
````

Linha 12148:
````javascript
nextRound = []
````

Linha 12150:
````javascript
i = 0
````

Linha 12150:
````javascript
i += 2
````

Linha 12152:
````javascript
fighter1 = fighters[i]
````

Linha 12153:
````javascript
fighter2 = fighters[i + 1]
````

Linha 12154:
````javascript
winner = Math.random() > 0.5 ? fighter1 : fighter2
````

Linha 12156:
````javascript
results += `${fighter1 === winner ? '✅' : '❌'} @${fighter1.split('@')[0]} vs @${fighter2.split('@')[0]} ${fighter2 === winner ? '✅' : '❌'}\n`
````

Linha 12163:
````javascript
results += `\n`
````

Linha 12164:
````javascript
fighters = nextRound
````

Linha 12168:
````javascript
winner = fighters[0]
````

Linha 12172:
````javascript
results += `\n🏆 *CAMPEÃO:* @${winner.split('@')[0]}\n`
````

Linha 12173:
````javascript
results += `💰 Prêmio: ${tournament.prize.toLocaleString()}`
````

Linha 12183:
````javascript
text = `╭━━━⊱ 🏆 *TORNEIO ATIVO* ⊱━━━╮\n`
````

Linha 12184:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 12185:
````javascript
text += `👥 Participantes: ${tournament.participants.length}\n`
````

Linha 12186:
````javascript
text += `💰 Prêmio: ${tournament.prize.toLocaleString()}\n\n`
````

Linha 12187:
````javascript
text += `📋 *INSCRITOS:*\n`
````

Linha 12189:
````javascript
text += `${i + 1}. @${p.split('@')[0]}\n`
````

Linha 12192:
````javascript
text += `... e mais ${tournament.participants.length - 10}\n`
````

Linha 12194:
````javascript
text += `\n💡 Use ${prefix}torneio entrar`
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
12084: se (!isGroup)
12085: se (!groupData.modorpg)
12090: se (!econ.tournament)
12101: se (!tournament.active)
12103: se (q === 'criar' && isGroupAdmins)
12117: se (q === 'entrar')
12118: se (tournament.participants.includes(sender))
12123: se (me.wallet < entryCost)
12136: se (q === 'iniciar' && isGroupAdmins)
12137: se (tournament.participants.length < 2)
12151: se (i + 1 < fighters.length)
12191: se (tournament.participants.length > 10)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
12122: entryCost = 5000
````
Barreiras locais de papel/contexto:

index.js:12084
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:12082](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:12082>) até linha 12198.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'torneio':
      case 'tournament': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        if (!econ.tournament) {
          econ.tournament = {
            active: false,
            participants: [],
            startTime: null,
            prize: 0
          };
        }
        
        const tournament = econ.tournament;
        
        if (!tournament.active) {
          // Criar torneio
          if (q === 'criar' && isGroupAdmins) {
            tournament.active = true;
            tournament.participants = [];
            tournament.startTime = Date.now();
            tournament.prize = 50000;
            
            saveEconomy(econ);
            return reply(`╭━━━⊱ 🏆 *TORNEIO ABERTO!* ⊱━━━╮\n╰━━━━━━━━━━━━━━━━━━━━╯\n\n⚔️ Um torneio foi iniciado!\n\n💰 Prêmio: ${tournament.prize.toLocaleString()}\n⏰ Inscrições abertas!\n\n💡 Use ${prefix}torneio entrar`);
          }
          
          return reply(`❌ Não há torneio ativo!\n\n💡 Admins: Use ${prefix}torneio criar`);
        }
        
        // Entrar no torneio
        if (q === 'entrar') {
          if (tournament.participants.includes(sender)) {
            return reply('❌ Você já está inscrito no torneio!');
          }
          
          const entryCost = 5000;
          if (me.wallet < entryCost) {
            return reply(`💰 Você precisa de ${entryCost.toLocaleString()} moedas para participar!`);
          }
          
          me.wallet -= entryCost;
          tournament.participants.push(sender);
          tournament.prize += entryCost;
          
          saveEconomy(econ);
          return reply(`✅ Você entrou no torneio!\n\n👥 Participantes: ${tournament.participants.length}\n💰 Prêmio acumulado: ${tournament.prize.toLocaleString()}`);
        }
        
        // Iniciar torneio
        if (q === 'iniciar' && isGroupAdmins) {
          if (tournament.participants.length < 2) {
            return reply('❌ Precisa de pelo menos 2 participantes!');
          }
          
          // Simular batalhas
          let fighters = [...tournament.participants];
          let round = 1;
          let results = `╭━━━⊱ 🏆 *TORNEIO* ⊱━━━╮\n╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          
          while (fighters.length > 1) {
            results += `⚔️ *RODADA ${round}*\n\n`;
            const nextRound = [];
            
            for (let i = 0; i < fighters.length; i += 2) {
              if (i + 1 < fighters.length) {
                const fighter1 = fighters[i];
                const fighter2 = fighters[i + 1];
                const winner = Math.random() > 0.5 ? fighter1 : fighter2;
                
                results += `${fighter1 === winner ? '✅' : '❌'} @${fighter1.split('@')[0]} vs @${fighter2.split('@')[0]} ${fighter2 === winner ? '✅' : '❌'}\n`;
                nextRound.push(winner);
              } else {
                nextRound.push(fighters[i]);
              }
            }
            
            results += `\n`;
            fighters = nextRound;
            round++;
          }
          
          const winner = fighters[0];
          const winnerData = getEcoUser(econ, winner);
          winnerData.wallet += tournament.prize;
          
          results += `\n🏆 *CAMPEÃO:* @${winner.split('@')[0]}\n`;
          results += `💰 Prêmio: ${tournament.prize.toLocaleString()}`;
          
          tournament.active = false;
          tournament.participants = [];
          
          saveEconomy(econ);
          return reply(results, { mentions: tournament.participants });
        }
        
        // Ver info do torneio
        let text = `╭━━━⊱ 🏆 *TORNEIO ATIVO* ⊱━━━╮\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        text += `👥 Participantes: ${tournament.participants.length}\n`;
        text += `💰 Prêmio: ${tournament.prize.toLocaleString()}\n\n`;
        text += `📋 *INSCRITOS:*\n`;
        tournament.participants.slice(0, 10).forEach((p, i) => {
          text += `${i + 1}. @${p.split('@')[0]}\n`;
        });
        if (tournament.participants.length > 10) {
          text += `... e mais ${tournament.participants.length - 10}\n`;
        }
        text += `\n💡 Use ${prefix}torneio entrar`;
        
        return reply(text, { mentions: tournament.participants.slice(0, 10) });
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

`Date.now`, `tournament.prize.toLocaleString`, `tournament.participants.includes`, `entryCost.toLocaleString`, `tournament.participants.push`, `Math.random`, `fighter1.split`, `fighter2.split`, `nextRound.push`, `winner.split`, `tournament.participants.slice(0, 10).forEach`, `tournament.participants.slice`, `p.split`


# C0128 — !abracarrpg

---
**Comando(s):** `!abracarrpg` / `!hugrpg`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:12203 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:12204 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:12207 — `reply`:

````javascript
reply(`❌ Marque alguém para abraçar!\n\n💡 Exemplo: ${prefix}abracar @user`)
````

Envio em index.js:12208 — `reply`:

````javascript
reply('❌ Você não pode se abraçar!')
````

Envio em index.js:12217 — `reply`:

````javascript
reply(actions[Math.floor(Math.random() * actions.length)], { mentions: [target] })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 12206:
````javascript
target = (menc_jid2 && menc_jid2[0]) || null
````

Linha 12210:
````javascript
actions = [
          `${pushname} deu um abraço caloroso em @${target.split('@')[0]}! 🤗`,
          `${pushname} abraçou @${target.split('@')[0]} com muito carinho! 💕`,
          `Um abraço apertado de ${pushname} para @${target.split('@')[0]}! 🫂`,
          `${pushname} envolveu @${target.split('@')[0]} em seus braços! 🤗💖`
        ]
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
12203: se (!isGroup)
12204: se (!groupData.modorpg)
12207: se (!target)
12208: se (target === sender)
````
Barreiras locais de papel/contexto:

index.js:12203
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:12201](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:12201>) até linha 12219.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'abracarrpg':
      case 'hugrpg': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const target = (menc_jid2 && menc_jid2[0]) || null;
        if (!target) return reply(`❌ Marque alguém para abraçar!\n\n💡 Exemplo: ${prefix}abracar @user`);
        if (target === sender) return reply('❌ Você não pode se abraçar!');
        
        const actions = [
          `${pushname} deu um abraço caloroso em @${target.split('@')[0]}! 🤗`,
          `${pushname} abraçou @${target.split('@')[0]} com muito carinho! 💕`,
          `Um abraço apertado de ${pushname} para @${target.split('@')[0]}! 🫂`,
          `${pushname} envolveu @${target.split('@')[0]} em seus braços! 🤗💖`
        ];
        
        return reply(actions[Math.floor(Math.random() * actions.length)], { mentions: [target] });
        break;
      }
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`target.split`, `Math.floor`, `Math.random`


# C0129 — !beijarrpg

---
**Comando(s):** `!beijarrpg` / `!kissrpg`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:12223 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:12224 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:12227 — `reply`:

````javascript
reply(`❌ Marque alguém para beijar!\n\n💡 Exemplo: ${prefix}beijarrpg @user`)
````

Envio em index.js:12228 — `reply`:

````javascript
reply('❌ Você não pode se beijar!')
````

Envio em index.js:12237 — `reply`:

````javascript
reply(actions[Math.floor(Math.random() * actions.length)], { mentions: [target] })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 12226:
````javascript
target = (menc_jid2 && menc_jid2[0]) || null
````

Linha 12230:
````javascript
actions = [
          `${pushname} deu um beijo em @${target.split('@')[0]}! 😘`,
          `${pushname} beijou @${target.split('@')[0]} apaixonadamente! 💋`,
          `Um beijo romântico de ${pushname} para @${target.split('@')[0]}! 😍`,
          `${pushname} roubou um beijinho de @${target.split('@')[0]}! 😚`
        ]
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
12223: se (!isGroup)
12224: se (!groupData.modorpg)
12227: se (!target)
12228: se (target === sender)
````
Barreiras locais de papel/contexto:

index.js:12223
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:12221](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:12221>) até linha 12239.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'beijarrpg':
      case 'kissrpg': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const target = (menc_jid2 && menc_jid2[0]) || null;
        if (!target) return reply(`❌ Marque alguém para beijar!\n\n💡 Exemplo: ${prefix}beijarrpg @user`);
        if (target === sender) return reply('❌ Você não pode se beijar!');
        
        const actions = [
          `${pushname} deu um beijo em @${target.split('@')[0]}! 😘`,
          `${pushname} beijou @${target.split('@')[0]} apaixonadamente! 💋`,
          `Um beijo romântico de ${pushname} para @${target.split('@')[0]}! 😍`,
          `${pushname} roubou um beijinho de @${target.split('@')[0]}! 😚`
        ];
        
        return reply(actions[Math.floor(Math.random() * actions.length)], { mentions: [target] });
        break;
      }
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`target.split`, `Math.floor`, `Math.random`


# C0130 — !baterrpg

---
**Comando(s):** `!baterrpg` / `!taparpg` / `!slaprpg`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:12244 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:12245 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:12248 — `reply`:

````javascript
reply(`❌ Marque alguém para dar um tapa!\n\n💡 Exemplo: ${prefix}baterrpg @user`)
````

Envio em index.js:12249 — `reply`:

````javascript
reply('❌ Você não pode bater em si mesmo!')
````

Envio em index.js:12258 — `reply`:

````javascript
reply(actions[Math.floor(Math.random() * actions.length)], { mentions: [target] })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 12247:
````javascript
target = (menc_jid2 && menc_jid2[0]) || null
````

Linha 12251:
````javascript
actions = [
          `${pushname} deu um tapa em @${target.split('@')[0]}! 👋💥`,
          `PAH! ${pushname} acertou @${target.split('@')[0]} em cheio! 😤`,
          `${pushname} não teve piedade e bateu em @${target.split('@')[0]}! 💢`,
          `SMACK! ${pushname} deu um tapão em @${target.split('@')[0]}! 😠`
        ]
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
12244: se (!isGroup)
12245: se (!groupData.modorpg)
12248: se (!target)
12249: se (target === sender)
````
Barreiras locais de papel/contexto:

index.js:12244
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:12241](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:12241>) até linha 12260.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'baterrpg':
      case 'taparpg':
      case 'slaprpg': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const target = (menc_jid2 && menc_jid2[0]) || null;
        if (!target) return reply(`❌ Marque alguém para dar um tapa!\n\n💡 Exemplo: ${prefix}baterrpg @user`);
        if (target === sender) return reply('❌ Você não pode bater em si mesmo!');
        
        const actions = [
          `${pushname} deu um tapa em @${target.split('@')[0]}! 👋💥`,
          `PAH! ${pushname} acertou @${target.split('@')[0]} em cheio! 😤`,
          `${pushname} não teve piedade e bateu em @${target.split('@')[0]}! 💢`,
          `SMACK! ${pushname} deu um tapão em @${target.split('@')[0]}! 😠`
        ];
        
        return reply(actions[Math.floor(Math.random() * actions.length)], { mentions: [target] });
        break;
      }
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`target.split`, `Math.floor`, `Math.random`


# C0131 — !proteger

---
**Comando(s):** `!proteger` / `!protect`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:12264 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:12265 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:12271 — `reply`:

````javascript
reply(`❌ Marque alguém para proteger!\n\n💡 Exemplo: ${prefix}proteger @user`)
````

Envio em index.js:12272 — `reply`:

````javascript
reply('❌ Você não pode se proteger assim!')
````

Envio em index.js:12276 — `reply`:

````javascript
reply(`💰 Você precisa de ${protectCost.toLocaleString()} moedas para proteger alguém!`)
````

Envio em index.js:12295 — `reply`:

````javascript
reply(text, { mentions: [target] })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 12270:
````javascript
target = (menc_jid2 && menc_jid2[0]) || null
````

Linha 12274:
````javascript
protectCost = 2000
````

Linha 12288:
````javascript
text = `╭━━━⊱ 🛡️ *PROTEÇÃO ATIVA* ⊱━━━╮\n`
````

Linha 12289:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 12290:
````javascript
text += `${pushname} está protegendo @${target.split('@')[0]}!\n\n`
````

Linha 12291:
````javascript
text += `⏰ Duração: 1 hora\n`
````

Linha 12292:
````javascript
text += `🚫 Ataques e roubos bloqueados!\n`
````

Linha 12293:
````javascript
text += `💰 Custo: ${protectCost.toLocaleString()}`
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
12264: se (!isGroup)
12265: se (!groupData.modorpg)
12271: se (!target)
12272: se (target === sender)
12275: se (me.wallet < protectCost)
12282: se (!targetData.protection)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
12274: protectCost = 2000
````
Barreiras locais de papel/contexto:

index.js:12264
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:12262](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:12262>) até linha 12297.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'proteger':
      case 'protect': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        const target = (menc_jid2 && menc_jid2[0]) || null;
        if (!target) return reply(`❌ Marque alguém para proteger!\n\n💡 Exemplo: ${prefix}proteger @user`);
        if (target === sender) return reply('❌ Você não pode se proteger assim!');
        
        const protectCost = 2000;
        if (me.wallet < protectCost) {
          return reply(`💰 Você precisa de ${protectCost.toLocaleString()} moedas para proteger alguém!`);
        }
        
        me.wallet -= protectCost;
        
        const targetData = getEcoUser(econ, target);
        if (!targetData.protection) targetData.protection = {};
        targetData.protection.protectedBy = sender;
        targetData.protection.until = Date.now() + 3600000; // 1 hora
        
        saveEconomy(econ);
        
        let text = `╭━━━⊱ 🛡️ *PROTEÇÃO ATIVA* ⊱━━━╮\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        text += `${pushname} está protegendo @${target.split('@')[0]}!\n\n`;
        text += `⏰ Duração: 1 hora\n`;
        text += `🚫 Ataques e roubos bloqueados!\n`;
        text += `💰 Custo: ${protectCost.toLocaleString()}`;
        
        return reply(text, { mentions: [target] });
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

`protectCost.toLocaleString`, `Date.now`, `target.split`


# C0132 — !reputacao

---
**Comando(s):** `!reputacao` / `!rep` / `!reputation`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:12303 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:12304 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:12336 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 12306:
````javascript
econ = loadEconomy()
````

Linha 12307:
````javascript
me = getEcoUser(econ, sender)
````

Linha 12319:
````javascript
text = `╭━━━⊱ ⭐ *REPUTAÇÃO* ⊱━━━╮\n`
````

Linha 12320:
````javascript
text += `│ ${pushname}\n`
````

Linha 12321:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 12322:
````javascript
text += `⭐ Pontos: ${me.reputation.points}\n`
````

Linha 12323:
````javascript
text += `👍 Votos Positivos: ${me.reputation.upvotes}\n`
````

Linha 12324:
````javascript
text += `👎 Votos Negativos: ${me.reputation.downvotes}\n`
````

Linha 12325:
````javascript
text += `☯️ Karma: ${me.reputation.karma}\n`
````

Linha 12326:
````javascript
text += `🌟 Fama: ${me.reputation.fame}\n\n`
````

Linha 12328:
````javascript
repLevel = Math.floor(me.reputation.points / 100)
````

Linha 12329:
````javascript
ranks = ['Novato', 'Conhecido', 'Respeitado', 'Famoso', 'Lendário']
````

Linha 12330:
````javascript
rank = ranks[Math.min(repLevel, ranks.length - 1)]
````

Linha 12332:
````javascript
text += `🏅 Classificação: *${rank}*\n\n`
````

Linha 12333:
````javascript
text += `💡 Use ${prefix}votar @user para dar reputação`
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
12303: se (!isGroup)
12304: se (!groupData.modorpg)
12309: se (!me.reputation)
````
Barreiras locais de papel/contexto:

index.js:12303
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:12300](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:12300>) até linha 12338.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'reputacao':
      case 'rep':
      case 'reputation': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        if (!me.reputation) {
          me.reputation = {
            points: 0,
            upvotes: 0,
            downvotes: 0,
            karma: 0,
            fame: 0
          };
        }
        
        let text = `╭━━━⊱ ⭐ *REPUTAÇÃO* ⊱━━━╮\n`;
        text += `│ ${pushname}\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        text += `⭐ Pontos: ${me.reputation.points}\n`;
        text += `👍 Votos Positivos: ${me.reputation.upvotes}\n`;
        text += `👎 Votos Negativos: ${me.reputation.downvotes}\n`;
        text += `☯️ Karma: ${me.reputation.karma}\n`;
        text += `🌟 Fama: ${me.reputation.fame}\n\n`;
        
        const repLevel = Math.floor(me.reputation.points / 100);
        const ranks = ['Novato', 'Conhecido', 'Respeitado', 'Famoso', 'Lendário'];
        const rank = ranks[Math.min(repLevel, ranks.length - 1)];
        
        text += `🏅 Classificação: *${rank}*\n\n`;
        text += `💡 Use ${prefix}votar @user para dar reputação`;
        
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

`Math.floor`, `Math.min`


# C0133 — !votar

---
**Comando(s):** `!votar` / `!vote`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:12342 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:12343 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:12349 — `reply`:

````javascript
reply(`❌ Marque alguém para votar!\n\n💡 Exemplo: ${prefix}votar @user`)
````

Envio em index.js:12350 — `reply`:

````javascript
reply('❌ Você não pode votar em si mesmo!')
````

Envio em index.js:12357 — `reply`:

````javascript
reply(`⏰ Você já votou nesta pessoa hoje!\n\nAguarde ${remaining}h para votar novamente.`)
````

Envio em index.js:12386 — `reply`:

````javascript
reply(text, { mentions: [target] })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 12345:
````javascript
econ = loadEconomy()
````

Linha 12346:
````javascript
me = getEcoUser(econ, sender)
````

Linha 12348:
````javascript
target = (menc_jid2 && menc_jid2[0]) || null
````

Linha 12354:
````javascript
now = Date.now()
````

Linha 12356:
````javascript
remaining = Math.ceil((86400000 - (now - me.lastVote[target])) / 3600000)
````

Linha 12378:
````javascript
text = `╭━━━⊱ 👍 *VOTO POSITIVO* ⊱━━━╮\n`
````

Linha 12379:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 12380:
````javascript
text += `${pushname} deu reputação para @${target.split('@')[0]}!\n\n`
````

Linha 12381:
````javascript
text += `⭐ +10 pontos de reputação\n`
````

Linha 12382:
````javascript
text += `☯️ +5 karma\n`
````

Linha 12383:
````javascript
text += `🌟 +1 fama`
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
12342: se (!isGroup)
12343: se (!groupData.modorpg)
12349: se (!target)
12350: se (target === sender)
12352: se (!me.lastVote)
12355: se (me.lastVote[target] && (now - me.lastVote[target]) < 86400000)
12361: se (!targetData.reputation)
````
Barreiras locais de papel/contexto:

index.js:12342
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:12340](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:12340>) até linha 12387.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'votar':
      case 'vote': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        const target = (menc_jid2 && menc_jid2[0]) || null;
        if (!target) return reply(`❌ Marque alguém para votar!\n\n💡 Exemplo: ${prefix}votar @user`);
        if (target === sender) return reply('❌ Você não pode votar em si mesmo!');
        
        if (!me.lastVote) me.lastVote = {};
        
        const now = Date.now();
        if (me.lastVote[target] && (now - me.lastVote[target]) < 86400000) {
          const remaining = Math.ceil((86400000 - (now - me.lastVote[target])) / 3600000);
          return reply(`⏰ Você já votou nesta pessoa hoje!\n\nAguarde ${remaining}h para votar novamente.`);
        }
        
        const targetData = getEcoUser(econ, target);
        if (!targetData.reputation) {
          targetData.reputation = {
            points: 0,
            upvotes: 0,
            downvotes: 0,
            karma: 0,
            fame: 0
          };
        }
        
        targetData.reputation.points += 10;
        targetData.reputation.upvotes++;
        targetData.reputation.karma += 5;
        targetData.reputation.fame++;
        
        me.lastVote[target] = now;
        
        let text = `╭━━━⊱ 👍 *VOTO POSITIVO* ⊱━━━╮\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        text += `${pushname} deu reputação para @${target.split('@')[0]}!\n\n`;
        text += `⭐ +10 pontos de reputação\n`;
        text += `☯️ +5 karma\n`;
        text += `🌟 +1 fama`;
        
        saveEconomy(econ);
        return reply(text, { mentions: [target] });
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

`Date.now`, `Math.ceil`, `target.split`


# C0134 — !rankglobal

---
**Comando(s):** `!rankglobal` / `!globalrank` / `!toprpgglobal` / `!topglobal`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:12401 — `reply`:

````javascript
reply('📊 Nenhum jogador registrado no sistema RPG ainda.')
````

Envio em index.js:12438 — `reply`:

````javascript
reply(text, { mentions })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 12405:
````javascript
totalWealth = (data.wallet || 0) + (data.bank || 0)
````

Linha 12406:
````javascript
level = data.level || 1
````

Linha 12407:
````javascript
power = data.power || 100
````

Linha 12408:
````javascript
reputation = data.reputation?.points || 0
````

Linha 12409:
````javascript
achievements = Object.keys(data.achievements || {}).length
````

Linha 12410:
````javascript
pets = (data.pets || []).length
````

Linha 12413:
````javascript
score = totalWealth + (level * 1000) + (power * 10) + (reputation * 50) + (achievements * 500) + (pets * 200)
````

Linha 12418:
````javascript
text = `╭━━━⊱ 🌍 *RANKING GLOBAL RPG* ⊱━━━╮\n`
````

Linha 12419:
````javascript
text += `│ Top 20 jogadores do bot\n`
````

Linha 12420:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 12424:
````javascript
medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}.`
````

Linha 12425:
````javascript
userName = user.id.split('@')[0]
````

Linha 12426:
````javascript
text += `${medal} @${userName}\n`
````

Linha 12427:
````javascript
text += `   💰 ${user.totalWealth.toLocaleString()} | Lv.${user.level} | ⚔️ ${user.power}\n`
````

Linha 12428:
````javascript
text += `   📊 Score: ${user.score.toLocaleString()}\n\n`
````

Linha 12432:
````javascript
text += `╭━━━━━━━━━━━━━━━━━━━━━━╮\n`
````

Linha 12433:
````javascript
text += `│ 💡 O score é calculado por:\n`
````

Linha 12434:
````javascript
text += `│ dinheiro + level + poder +\n`
````

Linha 12435:
````javascript
text += `│ reputação + conquistas + pets\n`
````

Linha 12436:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━━━╯`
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
12401: se (allUsers.length === 0)
````
**Precedência Pokémon:** `!rankglobal`, `!topglobal` passam primeiro pelo roteador Pokémon; o significado pode depender de ModoPoke ou retornar ao switch. Ver [rotas](../ROTAS-POKEMON.md).


**Local:** [index.js:12394](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:12394>) até linha 12439.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'rankglobal':
      case 'globalrank':
      case 'toprpgglobal':
      case 'topglobal': {
        const econ = loadEconomy();
        const allUsers = Object.entries(econ.users || {});
        
        if (allUsers.length === 0) return reply('📊 Nenhum jogador registrado no sistema RPG ainda.');
        
        // Calcular poder total de cada jogador
        const rankedUsers = allUsers.map(([id, data]) => {
          const totalWealth = (data.wallet || 0) + (data.bank || 0);
          const level = data.level || 1;
          const power = data.power || 100;
          const reputation = data.reputation?.points || 0;
          const achievements = Object.keys(data.achievements || {}).length;
          const pets = (data.pets || []).length;
          
          // Score composto
          const score = totalWealth + (level * 1000) + (power * 10) + (reputation * 50) + (achievements * 500) + (pets * 200);
          
          return { id, totalWealth, level, power, reputation, achievements, pets, score };
        }).sort((a, b) => b.score - a.score).slice(0, 20);
        
        let text = `╭━━━⊱ 🌍 *RANKING GLOBAL RPG* ⊱━━━╮\n`;
        text += `│ Top 20 jogadores do bot\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        
        const mentions = [];
        rankedUsers.forEach((user, i) => {
          const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}.`;
          const userName = user.id.split('@')[0];
          text += `${medal} @${userName}\n`;
          text += `   💰 ${user.totalWealth.toLocaleString()} | Lv.${user.level} | ⚔️ ${user.power}\n`;
          text += `   📊 Score: ${user.score.toLocaleString()}\n\n`;
          mentions.push(user.id);
        });
        
        text += `╭━━━━━━━━━━━━━━━━━━━━━━╮\n`;
        text += `│ 💡 O score é calculado por:\n`;
        text += `│ dinheiro + level + poder +\n`;
        text += `│ reputação + conquistas + pets\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━━━╯`;
        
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
          const level = data.level || 1;
          const power = data.power || 100;
          const reputation = data.reputation?.points || 0;
          const achievements = Object.keys(data.achievements || {}).length;
          const pets = (data.pets || []).length;
          
          // Score composto
          const score = totalWealth + (level * 1000) + (power * 10) + (reputation * 50) + (achievements * 500) + (pets * 200);
          
          return { id, totalWealth, level, power, reputation, achievements, pets, score };
        }).sort((a, b) => b.score - a.score).slice`, `allUsers.map(([id, data]) => {
          const totalWealth = (data.wallet || 0) + (data.bank || 0);
          const level = data.level || 1;
          const power = data.power || 100;
          const reputation = data.reputation?.points || 0;
          const achievements = Object.keys(data.achievements || {}).length;
          const pets = (data.pets || []).length;
          
          // Score composto
          const score = totalWealth + (level * 1000) + (power * 10) + (reputation * 50) + (achievements * 500) + (pets * 200);
          
          return { id, totalWealth, level, power, reputation, achievements, pets, score };
        }).sort`, `allUsers.map`, `Object.keys`, `rankedUsers.forEach`, `user.id.split`, `user.totalWealth.toLocaleString`, `user.score.toLocaleString`, `mentions.push`


# C0135 — !rpgadd

---
**Comando(s):** `!rpgadd` / `!rpgaddmoney` / `!adicionardinheiro`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:12445 — `reply`:

````javascript
reply('🚫 Apenas donos e subdonos podem usar este comando!')
````

Envio em index.js:12448 — `reply`:

````javascript
reply(`❌ Marque um usuário!\n\n💡 Uso: ${prefix}rpgadd @user <valor>`)
````

Envio em index.js:12451 — `reply`:

````javascript
reply('❌ Informe um valor válido maior que 0!')
````

Envio em index.js:12459 — `reply`:

````javascript
reply(`╭━━━⊱ ✅ *DINHEIRO ADICIONADO* ⊱━━━╮\n│\n│ 👤 @${target.split('@')[0]}\n│ 💰 +${amount.toLocaleString()} moedas\n│ 💼 Carteira atual: ${targetData.wallet.toLocaleString()}\n│\n╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`, { mentions: [target] })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 12447:
````javascript
target = (menc_jid2 && menc_jid2[0]) || null
````

Linha 12450:
````javascript
amount = parseInt(args[args.length - 1]) || 0
````

Linha 12453:
````javascript
econ = loadEconomy()
````

Linha 12454:
````javascript
targetData = getEcoUser(econ, target)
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
12445: se (!isOwnerOrSub)
12448: se (!target)
12451: se (amount <= 0)
````

**Local:** [index.js:12442](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:12442>) até linha 12460.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'rpgadd':
      case 'rpgaddmoney':
      case 'adicionardinheiro': {
        if (!isOwnerOrSub) return reply('🚫 Apenas donos e subdonos podem usar este comando!');
        
        const target = (menc_jid2 && menc_jid2[0]) || null;
        if (!target) return reply(`❌ Marque um usuário!\n\n💡 Uso: ${prefix}rpgadd @user <valor>`);
        
        const amount = parseInt(args[args.length - 1]) || 0;
        if (amount <= 0) return reply('❌ Informe um valor válido maior que 0!');
        
        const econ = loadEconomy();
        const targetData = getEcoUser(econ, target);
        
        targetData.wallet = (targetData.wallet || 0) + amount;
        saveEconomy(econ);
        
        return reply(`╭━━━⊱ ✅ *DINHEIRO ADICIONADO* ⊱━━━╮\n│\n│ 👤 @${target.split('@')[0]}\n│ 💰 +${amount.toLocaleString()} moedas\n│ 💼 Carteira atual: ${targetData.wallet.toLocaleString()}\n│\n╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`, { mentions: [target] });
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

`parseInt`, `target.split`, `amount.toLocaleString`, `targetData.wallet.toLocaleString`


# C0136 — !rpgremove

---
**Comando(s):** `!rpgremove` / `!rpgremovemoney` / `!removerdinheiro`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:12466 — `reply`:

````javascript
reply('🚫 Apenas donos e subdonos podem usar este comando!')
````

Envio em index.js:12469 — `reply`:

````javascript
reply(`❌ Marque um usuário!\n\n💡 Uso: ${prefix}rpgremove @user <valor>`)
````

Envio em index.js:12472 — `reply`:

````javascript
reply('❌ Informe um valor válido maior que 0!')
````

Envio em index.js:12481 — `reply`:

````javascript
reply(`╭━━━⊱ ✅ *DINHEIRO REMOVIDO* ⊱━━━╮\n│\n│ 👤 @${target.split('@')[0]}\n│ 💸 -${amount.toLocaleString()} moedas\n│ 💼 Carteira atual: ${targetData.wallet.toLocaleString()}\n│\n╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`, { mentions: [target] })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 12468:
````javascript
target = (menc_jid2 && menc_jid2[0]) || null
````

Linha 12471:
````javascript
amount = parseInt(args[args.length - 1]) || 0
````

Linha 12474:
````javascript
econ = loadEconomy()
````

Linha 12475:
````javascript
targetData = getEcoUser(econ, target)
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
12466: se (!isOwnerOrSub)
12469: se (!target)
12472: se (amount <= 0)
````

**Local:** [index.js:12463](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:12463>) até linha 12482.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'rpgremove':
      case 'rpgremovemoney':
      case 'removerdinheiro': {
        if (!isOwnerOrSub) return reply('🚫 Apenas donos e subdonos podem usar este comando!');
        
        const target = (menc_jid2 && menc_jid2[0]) || null;
        if (!target) return reply(`❌ Marque um usuário!\n\n💡 Uso: ${prefix}rpgremove @user <valor>`);
        
        const amount = parseInt(args[args.length - 1]) || 0;
        if (amount <= 0) return reply('❌ Informe um valor válido maior que 0!');
        
        const econ = loadEconomy();
        const targetData = getEcoUser(econ, target);
        
        targetData.wallet = Math.max(0, (targetData.wallet || 0) - amount);
        targetData.bank = Math.max(0, (targetData.bank || 0));
        saveEconomy(econ);
        
        return reply(`╭━━━⊱ ✅ *DINHEIRO REMOVIDO* ⊱━━━╮\n│\n│ 👤 @${target.split('@')[0]}\n│ 💸 -${amount.toLocaleString()} moedas\n│ 💼 Carteira atual: ${targetData.wallet.toLocaleString()}\n│\n╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`, { mentions: [target] });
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

`parseInt`, `Math.max`, `target.split`, `amount.toLocaleString`, `targetData.wallet.toLocaleString`


# C0137 — !rpgsetlevel

---
**Comando(s):** `!rpgsetlevel` / `!setlevel` / `!definirnivelrpg`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:12488 — `reply`:

````javascript
reply('🚫 Apenas donos e subdonos podem usar este comando!')
````

Envio em index.js:12491 — `reply`:

````javascript
reply(`❌ Marque um usuário!\n\n💡 Uso: ${prefix}rpgsetlevel @user <nivel>`)
````

Envio em index.js:12494 — `reply`:

````javascript
reply('❌ Nível deve ser entre 1 e 1000!')
````

Envio em index.js:12503 — `reply`:

````javascript
reply(`╭━━━⊱ ✅ *NÍVEL DEFINIDO* ⊱━━━╮\n│\n│ 👤 @${target.split('@')[0]}\n│ 📊 Nível: ${newLevel}\n│ ⚔️ Poder: ${targetData.power}\n│\n╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`, { mentions: [target] })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 12490:
````javascript
target = (menc_jid2 && menc_jid2[0]) || null
````

Linha 12493:
````javascript
newLevel = parseInt(args[args.length - 1]) || 0
````

Linha 12496:
````javascript
econ = loadEconomy()
````

Linha 12497:
````javascript
targetData = getEcoUser(econ, target)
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
12488: se (!isOwnerOrSub)
12491: se (!target)
12494: se (newLevel < 1 || newLevel > 1000)
````

**Local:** [index.js:12485](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:12485>) até linha 12504.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'rpgsetlevel':
      case 'setlevel':
      case 'definirnivelrpg': {
        if (!isOwnerOrSub) return reply('🚫 Apenas donos e subdonos podem usar este comando!');
        
        const target = (menc_jid2 && menc_jid2[0]) || null;
        if (!target) return reply(`❌ Marque um usuário!\n\n💡 Uso: ${prefix}rpgsetlevel @user <nivel>`);
        
        const newLevel = parseInt(args[args.length - 1]) || 0;
        if (newLevel < 1 || newLevel > 1000) return reply('❌ Nível deve ser entre 1 e 1000!');
        
        const econ = loadEconomy();
        const targetData = getEcoUser(econ, target);
        
        targetData.level = newLevel;
        targetData.power = 100 + (newLevel * 15);
        saveEconomy(econ);
        
        return reply(`╭━━━⊱ ✅ *NÍVEL DEFINIDO* ⊱━━━╮\n│\n│ 👤 @${target.split('@')[0]}\n│ 📊 Nível: ${newLevel}\n│ ⚔️ Poder: ${targetData.power}\n│\n╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`, { mentions: [target] });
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

`parseInt`, `target.split`


# C0138 — !rpgadditem

---
**Comando(s):** `!rpgadditem` / `!adicionaritem`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:12509 — `reply`:

````javascript
reply('🚫 Apenas donos e subdonos podem usar este comando!')
````

Envio em index.js:12512 — `reply`:

````javascript
reply(`❌ Marque um usuário!\n\n💡 Uso: ${prefix}rpgadditem @user <item> <quantidade>`)
````

Envio em index.js:12517 — `reply`:

````javascript
reply('❌ Informe o nome do item!')
````

Envio em index.js:12526 — `reply`:

````javascript
reply(`╭━━━⊱ ✅ *ITEM ADICIONADO* ⊱━━━╮\n│\n│ 👤 @${target.split('@')[0]}\n│ 📦 Item: ${itemArgs}\n│ 🔢 Quantidade: +${qty}\n│\n╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`, { mentions: [target] })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 12511:
````javascript
target = (menc_jid2 && menc_jid2[0]) || null
````

Linha 12514:
````javascript
itemArgs = args.filter(a => !a.startsWith('@')).slice(0, -1).join('_').toLowerCase()
````

Linha 12515:
````javascript
qty = parseInt(args[args.length - 1]) || 1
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
12509: se (!isOwnerOrSub)
12512: se (!target)
12517: se (!itemArgs)
````

**Local:** [index.js:12507](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:12507>) até linha 12527.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'rpgadditem':
      case 'adicionaritem': {
        if (!isOwnerOrSub) return reply('🚫 Apenas donos e subdonos podem usar este comando!');
        
        const target = (menc_jid2 && menc_jid2[0]) || null;
        if (!target) return reply(`❌ Marque um usuário!\n\n💡 Uso: ${prefix}rpgadditem @user <item> <quantidade>`);
        
        const itemArgs = args.filter(a => !a.startsWith('@')).slice(0, -1).join('_').toLowerCase();
        const qty = parseInt(args[args.length - 1]) || 1;
        
        if (!itemArgs) return reply('❌ Informe o nome do item!');
        
        const econ = loadEconomy();
        const targetData = getEcoUser(econ, target);
        
        targetData.inventory = targetData.inventory || {};
        targetData.inventory[itemArgs] = (targetData.inventory[itemArgs] || 0) + qty;
        saveEconomy(econ);
        
        return reply(`╭━━━⊱ ✅ *ITEM ADICIONADO* ⊱━━━╮\n│\n│ 👤 @${target.split('@')[0]}\n│ 📦 Item: ${itemArgs}\n│ 🔢 Quantidade: +${qty}\n│\n╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`, { mentions: [target] });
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

`args.filter(a => !a.startsWith('@')).slice(0, -1).join('_').toLowerCase`, `args.filter(a => !a.startsWith('@')).slice(0, -1).join`, `args.filter(a => !a.startsWith('@')).slice`, `args.filter`, `a.startsWith`, `parseInt`, `target.split`


# C0139 — !rpgremoveitem

---
**Comando(s):** `!rpgremoveitem` / `!removeritem`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:12532 — `reply`:

````javascript
reply('🚫 Apenas donos e subdonos podem usar este comando!')
````

Envio em index.js:12535 — `reply`:

````javascript
reply(`❌ Marque um usuário!\n\n💡 Uso: ${prefix}rpgremoveitem @user <item> <quantidade>`)
````

Envio em index.js:12540 — `reply`:

````javascript
reply('❌ Informe o nome do item!')
````

Envio em index.js:12549 — `reply`:

````javascript
reply(`╭━━━⊱ ✅ *ITEM REMOVIDO* ⊱━━━╮\n│\n│ 👤 @${target.split('@')[0]}\n│ 📦 Item: ${itemArgs}\n│ 🔢 Quantidade: -${qty}\n│\n╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`, { mentions: [target] })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 12534:
````javascript
target = (menc_jid2 && menc_jid2[0]) || null
````

Linha 12537:
````javascript
itemArgs = args.slice(0, -1).join('_').toLowerCase()
````

Linha 12538:
````javascript
qty = parseInt(args[args.length - 1]) || 1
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
12532: se (!isOwnerOrSub)
12535: se (!target)
12540: se (!itemArgs)
````

**Local:** [index.js:12530](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:12530>) até linha 12550.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'rpgremoveitem':
      case 'removeritem': {
        if (!isOwnerOrSub) return reply('🚫 Apenas donos e subdonos podem usar este comando!');
        
        const target = (menc_jid2 && menc_jid2[0]) || null;
        if (!target) return reply(`❌ Marque um usuário!\n\n💡 Uso: ${prefix}rpgremoveitem @user <item> <quantidade>`);
        
        const itemArgs = args.slice(0, -1).join('_').toLowerCase();
        const qty = parseInt(args[args.length - 1]) || 1;
        
        if (!itemArgs) return reply('❌ Informe o nome do item!');
        
        const econ = loadEconomy();
        const targetData = getEcoUser(econ, target);
        
        targetData.inventory = targetData.inventory || {};
        targetData.inventory[itemArgs] = Math.max(0, (targetData.inventory[itemArgs] || 0) - qty);
        saveEconomy(econ);
        
        return reply(`╭━━━⊱ ✅ *ITEM REMOVIDO* ⊱━━━╮\n│\n│ 👤 @${target.split('@')[0]}\n│ 📦 Item: ${itemArgs}\n│ 🔢 Quantidade: -${qty}\n│\n╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`, { mentions: [target] });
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

`args.slice(0, -1).join('_').toLowerCase`, `args.slice(0, -1).join`, `args.slice`, `parseInt`, `Math.max`, `target.split`


# C0140 — !rpgresetplayer

---
**Comando(s):** `!rpgresetplayer` / `!resetarjogador`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:12555 — `reply`:

````javascript
reply('🚫 Apenas donos e subdonos podem usar este comando!')
````

Envio em index.js:12558 — `reply`:

````javascript
reply(`❌ Marque um usuário!\n\n💡 Uso: ${prefix}rpgresetplayer @user`)
````

Envio em index.js:12565 — `reply`:

````javascript
reply(`╭━━━⊱ ✅ *JOGADOR RESETADO* ⊱━━━╮\n│\n│ 👤 @${target.split('@')[0]}\n│ 🗑️ Todos os dados RPG removidos\n│\n╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`, { mentions: [target] })
````

Envio em index.js:12567 — `reply`:

````javascript
reply('❌ Jogador não encontrado no sistema RPG!')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 12557:
````javascript
target = (menc_jid2 && menc_jid2[0]) || null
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

### Retorno de saveEconomy — [start/dados/src/utils/database.js:1418](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1418>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
12555: se (!isOwnerOrSub)
12558: se (!target)
12562: se (econ.users[target])
````

**Local:** [index.js:12553](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:12553>) até linha 12569.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'rpgresetplayer':
      case 'resetarjogador': {
        if (!isOwnerOrSub) return reply('🚫 Apenas donos e subdonos podem usar este comando!');
        
        const target = (menc_jid2 && menc_jid2[0]) || null;
        if (!target) return reply(`❌ Marque um usuário!\n\n💡 Uso: ${prefix}rpgresetplayer @user`);
        
        const econ = loadEconomy();
        
        if (econ.users[target]) {
          delete econ.users[target];
          saveEconomy(econ);
          return reply(`╭━━━⊱ ✅ *JOGADOR RESETADO* ⊱━━━╮\n│\n│ 👤 @${target.split('@')[0]}\n│ 🗑️ Todos os dados RPG removidos\n│\n╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`, { mentions: [target] });
        } else {
          return reply('❌ Jogador não encontrado no sistema RPG!');
        }
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [saveEconomy — start/dados/src/utils/database.js:1418](../funcoes/F01272.md)
- [loadJsonFileSafe — start/dados/src/utils/helpers.js:716](../funcoes/F01414.md)
- [ensureEconomyDefaults — start/dados/src/utils/database.js:1843](../funcoes/F01288.md)
- [saveJsonFileSafe — start/dados/src/utils/helpers.js:796](../funcoes/F01415.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [sanitizeJsonString — start/dados/src/utils/helpers.js:645](../funcoes/F01412.md)
- [recoverFromBackup — start/dados/src/utils/helpers.js:613](../funcoes/F01411.md)
- [validateAndRepairData — start/dados/src/utils/helpers.js:666](../funcoes/F01413.md)
- [createBackup — start/dados/src/utils/helpers.js:576](../funcoes/F01410.md)
- [migrateAndValidateEcoUser — start/dados/src/utils/database.js:1553](../funcoes/F01275.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)
- [createDefaultEcoUser — start/dados/src/utils/database.js:1466](../funcoes/F01274.md)
- [validateNumber — start/dados/src/utils/database.js:1665](../funcoes/F01280.md)
- [validateObject — start/dados/src/utils/database.js:1563](../funcoes/F01277.md)
- [validateArray — start/dados/src/utils/database.js:1568](../funcoes/F01278.md)
- [migrateAndValidatePet — start/dados/src/utils/database.js:1660](../funcoes/F01279.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`target.split`


# C0141 — !rpgresetglobal

---
**Comando(s):** `!rpgresetglobal` / `!resetrpgglobal`

**Permissão:** Condicional — Jogador / Admin do grupo / Somente dono.

Há barreiras condicionais. As condições literais abaixo, incluindo subações, são a autoridade; não são equivalentes a uma única permissão.

**Resposta:**

Envio em index.js:12574 — `reply`:

````javascript
reply('🚫 Apenas o dono principal pode usar este comando!')
````

Envio em index.js:12578 — `reply`:

````javascript
reply(`⚠️ *ATENÇÃO: RESET GLOBAL DO RPG*\n\n🗑️ Este comando irá APAGAR TODOS os dados do sistema RPG!\n\n❌ Esta ação é IRREVERSÍVEL!\n\n✅ Para confirmar, use:\n${prefix}rpgresetglobal confirmar`)
````

Envio em index.js:12585 — `reply`:

````javascript
reply(`╭━━━⊱ ⚠️ *RESET GLOBAL* ⊱━━━╮\n│\n│ 🗑️ Sistema RPG resetado!\n│ 👥 Todos os jogadores zerados\n│\n╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`)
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

### Retorno de saveEconomy — [start/dados/src/utils/database.js:1418](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1418>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
12574: se (!(isOwner && !isSubOwner))
12577: se (confirmArg !== 'confirmar')
````
Barreiras locais de papel/contexto:

index.js:12574
````javascript
if (!(isOwner && !isSubOwner)) return reply('🚫 Apenas o dono principal pode usar este comando!');
````

**Local:** [index.js:12572](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:12572>) até linha 12586.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'rpgresetglobal':
      case 'resetrpgglobal': {
        if (!(isOwner && !isSubOwner)) return reply('🚫 Apenas o dono principal pode usar este comando!');
        
        const confirmArg = (args[0] || '').toLowerCase();
        if (confirmArg !== 'confirmar') {
          return reply(`⚠️ *ATENÇÃO: RESET GLOBAL DO RPG*\n\n🗑️ Este comando irá APAGAR TODOS os dados do sistema RPG!\n\n❌ Esta ação é IRREVERSÍVEL!\n\n✅ Para confirmar, use:\n${prefix}rpgresetglobal confirmar`);
        }
        
        const econ = loadEconomy();
        econ.users = {};
        saveEconomy(econ);
        
        return reply(`╭━━━⊱ ⚠️ *RESET GLOBAL* ⊱━━━╮\n│\n│ 🗑️ Sistema RPG resetado!\n│ 👥 Todos os jogadores zerados\n│\n╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`);
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [saveEconomy — start/dados/src/utils/database.js:1418](../funcoes/F01272.md)
- [loadJsonFileSafe — start/dados/src/utils/helpers.js:716](../funcoes/F01414.md)
- [ensureEconomyDefaults — start/dados/src/utils/database.js:1843](../funcoes/F01288.md)
- [saveJsonFileSafe — start/dados/src/utils/helpers.js:796](../funcoes/F01415.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [sanitizeJsonString — start/dados/src/utils/helpers.js:645](../funcoes/F01412.md)
- [recoverFromBackup — start/dados/src/utils/helpers.js:613](../funcoes/F01411.md)
- [validateAndRepairData — start/dados/src/utils/helpers.js:666](../funcoes/F01413.md)
- [createBackup — start/dados/src/utils/helpers.js:576](../funcoes/F01410.md)
- [migrateAndValidateEcoUser — start/dados/src/utils/database.js:1553](../funcoes/F01275.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)
- [createDefaultEcoUser — start/dados/src/utils/database.js:1466](../funcoes/F01274.md)
- [validateNumber — start/dados/src/utils/database.js:1665](../funcoes/F01280.md)
- [validateObject — start/dados/src/utils/database.js:1563](../funcoes/F01277.md)
- [validateArray — start/dados/src/utils/database.js:1568](../funcoes/F01278.md)
- [migrateAndValidatePet — start/dados/src/utils/database.js:1660](../funcoes/F01279.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`(args[0] || '').toLowerCase`


# C0142 — !rpgstats

---
**Comando(s):** `!rpgstats` / `!rpgstatistics` / `!estatisticasrpg`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:12592 — `reply`:

````javascript
reply('🚫 Apenas donos e subdonos podem usar este comando!')
````

Envio em index.js:12631 — `reply`:

````javascript
reply(text, { mentions })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 12594:
````javascript
econ = loadEconomy()
````

Linha 12595:
````javascript
allUsers = Object.entries(econ.users || {})
````

Linha 12597:
````javascript
totalMoney = 0
````

Linha 12598:
````javascript
totalBank = 0
````

Linha 12599:
````javascript
totalPets = 0
````

Linha 12600:
````javascript
maxLevel = 0
````

Linha 12601:
````javascript
richestUser = { id: null, wealth: 0 }
````

Linha 12604:
````javascript
wallet = data.wallet || 0
````

Linha 12605:
````javascript
bank = data.bank || 0
````

Linha 12606:
````javascript
totalMoney += wallet
````

Linha 12607:
````javascript
totalBank += bank
````

Linha 12608:
````javascript
totalPets += (data.pets || []).length
````

Linha 12609:
````javascript
maxLevel = Math.max(maxLevel, data.level || 1)
````

Linha 12612:
````javascript
richestUser = { id, wealth: wallet + bank }
````

Linha 12616:
````javascript
text = `╭━━━⊱ 📊 *ESTATÍSTICAS DO RPG* ⊱━━━╮\n│\n`
````

Linha 12617:
````javascript
text += `│ 👥 Total de jogadores: ${allUsers.length}\n`
````

Linha 12618:
````javascript
text += `│ 💰 Dinheiro em circulação: ${totalMoney.toLocaleString()}\n`
````

Linha 12619:
````javascript
text += `│ 🏦 Dinheiro em bancos: ${totalBank.toLocaleString()}\n`
````

Linha 12620:
````javascript
text += `│ 💵 Total geral: ${(totalMoney + totalBank).toLocaleString()}\n`
````

Linha 12621:
````javascript
text += `│ 🐾 Total de pets: ${totalPets}\n`
````

Linha 12622:
````javascript
text += `│ 📈 Maior nível: ${maxLevel}\n`
````

Linha 12623:
````javascript
text += `│\n`
````

Linha 12625:
````javascript
text += `│ 🏆 Mais rico: @${richestUser.id.split('@')[0]}\n`
````

Linha 12626:
````javascript
text += `│    💎 ${richestUser.wealth.toLocaleString()}\n`
````

Linha 12628:
````javascript
text += `│\n╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`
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
12592: se (!isOwnerOrSub)
12611: se ((wallet + bank) > richestUser.wealth)
12624: se (richestUser.id)
````

**Local:** [index.js:12589](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:12589>) até linha 12632.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'rpgstats':
      case 'rpgstatistics':
      case 'estatisticasrpg': {
        if (!isOwnerOrSub) return reply('🚫 Apenas donos e subdonos podem usar este comando!');
        
        const econ = loadEconomy();
        const allUsers = Object.entries(econ.users || {});
        
        let totalMoney = 0;
        let totalBank = 0;
        let totalPets = 0;
        let maxLevel = 0;
        let richestUser = { id: null, wealth: 0 };
        
        allUsers.forEach(([id, data]) => {
          const wallet = data.wallet || 0;
          const bank = data.bank || 0;
          totalMoney += wallet;
          totalBank += bank;
          totalPets += (data.pets || []).length;
          maxLevel = Math.max(maxLevel, data.level || 1);
          
          if ((wallet + bank) > richestUser.wealth) {
            richestUser = { id, wealth: wallet + bank };
          }
        });
        
        let text = `╭━━━⊱ 📊 *ESTATÍSTICAS DO RPG* ⊱━━━╮\n│\n`;
        text += `│ 👥 Total de jogadores: ${allUsers.length}\n`;
        text += `│ 💰 Dinheiro em circulação: ${totalMoney.toLocaleString()}\n`;
        text += `│ 🏦 Dinheiro em bancos: ${totalBank.toLocaleString()}\n`;
        text += `│ 💵 Total geral: ${(totalMoney + totalBank).toLocaleString()}\n`;
        text += `│ 🐾 Total de pets: ${totalPets}\n`;
        text += `│ 📈 Maior nível: ${maxLevel}\n`;
        text += `│\n`;
        if (richestUser.id) {
          text += `│ 🏆 Mais rico: @${richestUser.id.split('@')[0]}\n`;
          text += `│    💎 ${richestUser.wealth.toLocaleString()}\n`;
        }
        text += `│\n╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`;
        
        const mentions = richestUser.id ? [richestUser.id] : [];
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

`Object.entries`, `allUsers.forEach`, `Math.max`, `totalMoney.toLocaleString`, `totalBank.toLocaleString`, `(totalMoney + totalBank).toLocaleString`, `richestUser.id.split`, `richestUser.wealth.toLocaleString`


# C0143 — !lojapremium

---
**Comando(s):** `!lojapremium` / `!premiumshop` / `!lojadeluxo`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:12642 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:12643 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:12669 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 12658:
````javascript
text = `╭━━━⊱ 💎 *LOJA PREMIUM* ⊱━━━╮\n`
````

Linha 12659:
````javascript
text += `│ Itens exclusivos de luxo!\n`
````

Linha 12660:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 12663:
````javascript
text += `${item.name}\n`
````

Linha 12664:
````javascript
text += `   💰 ${item.price.toLocaleString()} moedas\n`
````

Linha 12665:
````javascript
text += `   📝 ${item.desc}\n`
````

Linha 12666:
````javascript
text += `   🛒 ${prefix}comprarpremium ${item.id}\n\n`
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
12642: se (!isGroup)
12643: se (!groupData.modorpg)
````
Barreiras locais de papel/contexto:

index.js:12642
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:12639](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:12639>) até linha 12670.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'lojapremium':
      case 'premiumshop':
      case 'lojadeluxo': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const premiumItems = [
          { id: 'titulo_lendario', name: '🏅 Título Lendário', price: 500000, desc: 'Título exclusivo no perfil' },
          { id: 'mascote_raro', name: '🦄 Mascote Raro', price: 750000, desc: 'Mascote especial que dá bônus' },
          { id: 'mansao', name: '🏰 Mansão', price: 2000000, desc: 'Propriedade de luxo (+5000 renda/dia)' },
          { id: 'yate', name: '🛥️ Iate', price: 1500000, desc: 'Barco de luxo (+bônus pesca)' },
          { id: 'jet_privado', name: '✈️ Jato Privado', price: 5000000, desc: 'Viaje instantaneamente' },
          { id: 'diamante_eterno', name: '💎 Diamante Eterno', price: 10000000, desc: 'Item colecionável raro' },
          { id: 'coroa_rei', name: '👑 Coroa Real', price: 25000000, desc: 'Símbolo máximo de poder' },
          { id: 'boost_permanente', name: '⚡ Boost Permanente', price: 3000000, desc: '+50% em todas atividades' },
          { id: 'protecao_vip', name: '🛡️ Proteção VIP', price: 1000000, desc: 'Proteção eterna contra roubos' },
          { id: 'multiplicador_xp', name: '✨ Multiplicador XP', price: 2500000, desc: '2x XP permanente' }
        ];
        
        let text = `╭━━━⊱ 💎 *LOJA PREMIUM* ⊱━━━╮\n`;
        text += `│ Itens exclusivos de luxo!\n`;
        text += `╰━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        
        premiumItems.forEach(item => {
          text += `${item.name}\n`;
          text += `   💰 ${item.price.toLocaleString()} moedas\n`;
          text += `   📝 ${item.desc}\n`;
          text += `   🛒 ${prefix}comprarpremium ${item.id}\n\n`;
        });
        
        return reply(text);
      }
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`premiumItems.forEach`, `item.price.toLocaleString`


# C0144 — !comprarpremium

---
**Comando(s):** `!comprarpremium` / `!buypremium`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:12675 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:12676 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:12679 — `reply`:

````javascript
reply(`❌ Informe o item!\n\n💡 Uso: ${prefix}comprarpremium <item>\n🛒 Veja a loja: ${prefix}lojapremium`)
````

Envio em index.js:12697 — `reply`:

````javascript
reply(`❌ Item não encontrado!\n\n🛒 Veja a loja: ${prefix}lojapremium`)
````

Envio em index.js:12703 — `reply`:

````javascript
reply(`❌ Saldo insuficiente!\n\n💰 Necessário: ${item.price.toLocaleString()}\n💼 Sua carteira: ${me.wallet.toLocaleString()}`)
````

Envio em index.js:12718 — `reply`:

````javascript
reply(`╭━━━⊱ ✅ *COMPRA PREMIUM* ⊱━━━╮\n│\n│ 🛒 ${item.name}\n│ 💰 -${item.price.toLocaleString()}\n│\n│ ✨ Item adicionado com sucesso!\n│\n╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 12678:
````javascript
rawItemId = (args[0] || '')
````

Linha 12681:
````javascript
premiumItems = {
          'titulo_lendario': { name: '🏅 Título Lendário', price: 500000 },
          'mascote_raro': { name: '🦄 Mascote Raro', price: 750000 },
          'mansao': { name: '🏰 Mansão', price: 2000000, income: 5000 },
          'yate': { name: '🛥️ Iate', price: 1500000 },
          'jet_privado': { name: '✈️ Jato Privado', price: 5000000 },
          'diamante_eterno': { name: '💎 Diamante Eterno', price: 10000000 },
          'coroa_rei': { name: '👑 Coroa Real', price: 25000000 },
          'boost_permanente': { name: '⚡ Boost Permanente', price: 3000000 },
          'protecao_vip': { name: '🛡️ Proteção VIP', price: 1000000 },
          'multiplicador_xp': { name: '✨ Multiplicador XP', price: 2500000 }
        }
````

Linha 12695:
````javascript
itemId = findKeyIgnoringAccents(premiumItems, rawItemId) || normalizeParam(rawItemId).replace(/\s+/g, '_')
````

Linha 12696:
````javascript
item = premiumItems[itemId]
````

Linha 12699:
````javascript
econ = loadEconomy()
````

Linha 12700:
````javascript
me = getEcoUser(econ, sender)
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
12675: se (!isGroup)
12676: se (!groupData.modorpg)
12679: se (!rawItemId)
12697: se (!item)
12702: se (me.wallet < item.price)
12711: se (itemId === 'boost_permanente')
12712: se (itemId === 'protecao_vip')
12713: se (itemId === 'multiplicador_xp')
12714: se (item.income)
````
Barreiras locais de papel/contexto:

index.js:12675
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:12673](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:12673>) até linha 12719.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'comprarpremium':
      case 'buypremium': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const rawItemId = (args[0] || '');
        if (!rawItemId) return reply(`❌ Informe o item!\n\n💡 Uso: ${prefix}comprarpremium <item>\n🛒 Veja a loja: ${prefix}lojapremium`);
        
        const premiumItems = {
          'titulo_lendario': { name: '🏅 Título Lendário', price: 500000 },
          'mascote_raro': { name: '🦄 Mascote Raro', price: 750000 },
          'mansao': { name: '🏰 Mansão', price: 2000000, income: 5000 },
          'yate': { name: '🛥️ Iate', price: 1500000 },
          'jet_privado': { name: '✈️ Jato Privado', price: 5000000 },
          'diamante_eterno': { name: '💎 Diamante Eterno', price: 10000000 },
          'coroa_rei': { name: '👑 Coroa Real', price: 25000000 },
          'boost_permanente': { name: '⚡ Boost Permanente', price: 3000000 },
          'protecao_vip': { name: '🛡️ Proteção VIP', price: 1000000 },
          'multiplicador_xp': { name: '✨ Multiplicador XP', price: 2500000 }
        };
        
        // Normaliza a busca do item ignorando acentos
        const itemId = findKeyIgnoringAccents(premiumItems, rawItemId) || normalizeParam(rawItemId).replace(/\s+/g, '_');
        const item = premiumItems[itemId];
        if (!item) return reply(`❌ Item não encontrado!\n\n🛒 Veja a loja: ${prefix}lojapremium`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        if (me.wallet < item.price) {
          return reply(`❌ Saldo insuficiente!\n\n💰 Necessário: ${item.price.toLocaleString()}\n💼 Sua carteira: ${me.wallet.toLocaleString()}`);
        }
        
        me.wallet -= item.price;
        me.premiumItems = me.premiumItems || {};
        me.premiumItems[itemId] = (me.premiumItems[itemId] || 0) + 1;
        
        // Aplicar efeitos especiais
        if (itemId === 'boost_permanente') me.permanentBoost = true;
        if (itemId === 'protecao_vip') me.vipProtection = true;
        if (itemId === 'multiplicador_xp') me.xpMultiplier = 2;
        if (item.income) me.dailyIncome = (me.dailyIncome || 0) + item.income;
        
        saveEconomy(econ);
        
        return reply(`╭━━━⊱ ✅ *COMPRA PREMIUM* ⊱━━━╮\n│\n│ 🛒 ${item.name}\n│ 💰 -${item.price.toLocaleString()}\n│\n│ ✨ Item adicionado com sucesso!\n│\n╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`);
      }
````

### Funções vinculadas

- [findKeyIgnoringAccents — start/dados/src/utils/helpers.js:287](../funcoes/F01394.md)
- [normalizeParam — start/dados/src/utils/helpers.js:265](../funcoes/F01392.md)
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

`normalizeParam(rawItemId).replace`, `item.price.toLocaleString`, `me.wallet.toLocaleString`


# C0145 — !roleta

---
**Comando(s):** `!roleta` / `!roulette`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:12724 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:12725 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:12732 — `reply`:

````javascript
reply(`⏳ Aguarde ${timeLeft(cdRoleta)} para jogar roleta novamente.`)
````

Envio em index.js:12737 — `reply`:

````javascript
reply(`🎰 *ROLETA*\n\n💡 Uso: ${prefix}roleta <valor> <cor>\n\nCores: vermelho, preto, verde\n\n🔴 Vermelho: 1.5x\n⚫ Preto: 1.5x\n🟢 Verde (0): 5x`)
````

Envio em index.js:12749 — `reply`:

````javascript
reply('❌ Escolha: vermelho, preto ou verde\n\n📝 Aceita: red, black, green também')
````

Envio em index.js:12752 — `reply`:

````javascript
reply('❌ Saldo insuficiente na carteira!')
````

Envio em index.js:12793 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 12727:
````javascript
econ = loadEconomy()
````

Linha 12728:
````javascript
me = getEcoUser(econ, sender)
````

Linha 12731:
````javascript
cdRoleta = me.cooldowns?.roleta || 0
````

Linha 12734:
````javascript
bet = parseInt(args[0]) || 0
````

Linha 12735:
````javascript
rawChoice = (args[1] || '')
````

Linha 12740:
````javascript
colorMap = {
          'vermelho': 'vermelho', 'red': 'vermelho', 'rubro': 'vermelho', 'encarnado': 'vermelho',
          'preto': 'preto', 'black': 'preto', 'negro': 'preto',
          'verde': 'verde', 'green': 'verde'
        }
````

Linha 12745:
````javascript
normalizedRaw = normalizeParam(rawChoice)
````

Linha 12746:
````javascript
choice = colorMap[normalizedRaw] || findKeyIgnoringAccents(colorMap, rawChoice)
````

Linha 12757:
````javascript
otherColors = ['vermelho', 'preto', 'verde'].filter(c => c !== choice)
````

Linha 12761:
````javascript
winColor = otherColors[Math.floor(Math.random() * otherColors.length)]
````

Linha 12764:
````javascript
winColor = choice === 'verde' ? otherColors[0] : choice
````

Linha 12767:
````javascript
winColor = 'verde'
````

Linha 12770:
````javascript
colorEmoji = { vermelho: '🔴', preto: '⚫', verde: '🟢' }
````

Linha 12776:
````javascript
text = `╭━━━⊱ 🎰 *ROLETA* ⊱━━━╮\n\n`
````

Linha 12777:
````javascript
text += `🎯 Sua aposta: ${colorEmoji[choice]} ${bet.toLocaleString()}\n`
````

Linha 12778:
````javascript
text += `🎲 Resultado: ${colorEmoji[winColor]} ${winColor.toUpperCase()}\n\n`
````

Linha 12781:
````javascript
multiplier = winColor === 'verde' ? 5 : 1.5
````

Linha 12782:
````javascript
winnings = Math.floor(bet * multiplier)
````

Linha 12784:
````javascript
text += `🏆 *VITÓRIA RARA!*\n💰 +${winnings.toLocaleString()} (${multiplier}x)`
````

Linha 12787:
````javascript
text += `💀 *VOCÊ PERDEU!*\n💸 -${bet.toLocaleString()}\n🎰 A roleta parece viciada...`
````

Linha 12790:
````javascript
text += `\n\n╰━━━━━━━━━━━━━━━━━━━━╯`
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

### Retorno de normalizeParam — [start/dados/src/utils/helpers.js:265](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:265>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 266:
````javascript
return '';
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
12724: se (!isGroup)
12725: se (!groupData.modorpg)
12732: se (Date.now() < cdRoleta)
12737: se (bet <= 0)
12748: se (!choice)
12752: se (bet > me.wallet)
12759: se (result < 0.85)
12762: se (result < 0.97)
12780: se (normalizedChoice === winColor)
````
Barreiras locais de papel/contexto:

index.js:12724
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:12722](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:12722>) até linha 12794.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'roleta':
      case 'roulette': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        // Cooldown de 10 minutos
        const cdRoleta = me.cooldowns?.roleta || 0;
        if (Date.now() < cdRoleta) return reply(`⏳ Aguarde ${timeLeft(cdRoleta)} para jogar roleta novamente.`);
        
        const bet = parseInt(args[0]) || 0;
        const rawChoice = (args[1] || '');
        
        if (bet <= 0) return reply(`🎰 *ROLETA*\n\n💡 Uso: ${prefix}roleta <valor> <cor>\n\nCores: vermelho, preto, verde\n\n🔴 Vermelho: 1.5x\n⚫ Preto: 1.5x\n🟢 Verde (0): 5x`);
        
        // Normaliza a cor escolhida
        const colorMap = {
          'vermelho': 'vermelho', 'red': 'vermelho', 'rubro': 'vermelho', 'encarnado': 'vermelho',
          'preto': 'preto', 'black': 'preto', 'negro': 'preto',
          'verde': 'verde', 'green': 'verde'
        };
        const normalizedRaw = normalizeParam(rawChoice);
        const choice = colorMap[normalizedRaw] || findKeyIgnoringAccents(colorMap, rawChoice);
        
        if (!choice) {
          return reply('❌ Escolha: vermelho, preto ou verde\n\n📝 Aceita: red, black, green também');
        }
        
        if (bet > me.wallet) return reply('❌ Saldo insuficiente na carteira!');
        
        // ROLETA NERFADA: A cor que o jogador NÃO escolheu tem 85% de chance de sair
        const result = Math.random();
        let winColor;
        const otherColors = ['vermelho', 'preto', 'verde'].filter(c => c !== choice);
        
        if (result < 0.85) {
          // 85% de chance de cair na cor que o jogador NÃO escolheu
          winColor = otherColors[Math.floor(Math.random() * otherColors.length)];
        } else if (result < 0.97) {
          // 12% de chance de cair na cor escolhida (se não for verde)
          winColor = choice === 'verde' ? otherColors[0] : choice;
        } else {
          // 3% de chance de verde (se escolheu verde, ainda assim só 3%)
          winColor = 'verde';
        }
        
        const colorEmoji = { vermelho: '🔴', preto: '⚫', verde: '🟢' };
        const normalizedChoice = choice;
        
        me.cooldowns = me.cooldowns || {};
        me.cooldowns.roleta = Date.now() + 10*60*1000; // 10 minutos
        
        let text = `╭━━━⊱ 🎰 *ROLETA* ⊱━━━╮\n\n`;
        text += `🎯 Sua aposta: ${colorEmoji[choice]} ${bet.toLocaleString()}\n`;
        text += `🎲 Resultado: ${colorEmoji[winColor]} ${winColor.toUpperCase()}\n\n`;
        
        if (normalizedChoice === winColor) {
          const multiplier = winColor === 'verde' ? 5 : 1.5; // multiplicadores reduzidos (era 14x e 2x)
          const winnings = Math.floor(bet * multiplier);
          me.wallet += winnings - bet;
          text += `🏆 *VITÓRIA RARA!*\n💰 +${winnings.toLocaleString()} (${multiplier}x)`;
        } else {
          me.wallet -= bet;
          text += `💀 *VOCÊ PERDEU!*\n💸 -${bet.toLocaleString()}\n🎰 A roleta parece viciada...`;
        }
        
        text += `\n\n╰━━━━━━━━━━━━━━━━━━━━╯`;
        
        saveEconomy(econ);
        return reply(text);
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [timeLeft — start/dados/src/utils/database.js:1790](../funcoes/F01285.md)
- [normalizeParam — start/dados/src/utils/helpers.js:265](../funcoes/F01392.md)
- [findKeyIgnoringAccents — start/dados/src/utils/helpers.js:287](../funcoes/F01394.md)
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

`Date.now`, `parseInt`, `Math.random`, `['vermelho', 'preto', 'verde'].filter`, `Math.floor`, `bet.toLocaleString`, `winColor.toUpperCase`, `winnings.toLocaleString`


# C0146 — !blackjack

---
**Comando(s):** `!blackjack` / `!bj` / `!21`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:12800 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:12801 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:12808 — `reply`:

````javascript
reply(`⏳ Aguarde ${timeLeft(cdBJ)} para jogar blackjack novamente.`)
````

Envio em index.js:12811 — `reply`:

````javascript
reply(`🃏 *BLACKJACK*\n\n💡 Uso: ${prefix}blackjack <valor>\n\n📜 Regras: Chegue mais perto de 21 sem passar!`)
````

Envio em index.js:12812 — `reply`:

````javascript
reply('❌ Saldo insuficiente!')
````

Envio em index.js:12891 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 12803:
````javascript
econ = loadEconomy()
````

Linha 12804:
````javascript
me = getEcoUser(econ, sender)
````

Linha 12807:
````javascript
cdBJ = me.cooldowns?.blackjack || 0
````

Linha 12810:
````javascript
bet = parseInt(args[0]) || 0
````

Linha 12815:
````javascript
getPlayerCard = () => {
          // Jogador tem mais chance de pegar cartas altas (que causam bust)
          const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
          const weights = [5, 3, 3, 4, 5, 6, 8, 10, 12, 15, 12, 10, 7]; // Cartas altas mais prováveis
          const total = weights.reduce((a, b) => a + b, 0);
          let rand = Math.random() * total;
          for (let i = 0; i < values.length; i++) {
            rand -= weights[i];
            if (rand <= 0) return values[i];
          }
          return values[0];
        }
````

Linha 12817:
````javascript
values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']
````

Linha 12818:
````javascript
weights = [5, 3, 3, 4, 5, 6, 8, 10, 12, 15, 12, 10, 7]
````

Linha 12819:
````javascript
total = weights.reduce((a, b) => a + b, 0)
````

Linha 12820:
````javascript
rand = Math.random() * total
````

Linha 12821:
````javascript
i = 0
````

Linha 12822:
````javascript
rand -= weights[i]
````

Linha 12828:
````javascript
getDealerCard = () => {
          // Dealer tem mais chance de pegar cartas médias (evita bust)
          const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
          const weights = [8, 6, 7, 8, 9, 10, 12, 10, 8, 6, 5, 5, 6]; // Cartas médias mais prováveis
          const total = weights.reduce((a, b) => a + b, 0);
          let rand = Math.random() * total;
          for (let i = 0; i < values.length; i++) {
            rand -= weights[i];
            if (rand <= 0) return values[i];
          }
          return values[0];
        }
````

Linha 12830:
````javascript
values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']
````

Linha 12831:
````javascript
weights = [8, 6, 7, 8, 9, 10, 12, 10, 8, 6, 5, 5, 6]
````

Linha 12832:
````javascript
total = weights.reduce((a, b) => a + b, 0)
````

Linha 12833:
````javascript
rand = Math.random() * total
````

Linha 12834:
````javascript
i = 0
````

Linha 12835:
````javascript
rand -= weights[i]
````

Linha 12841:
````javascript
getValue = (cards) => {
          let total = 0;
          let aces = 0;
          cards.forEach(c => {
            if (c === 'A') { aces++; total += 11; }
            else if (['J', 'Q', 'K'].includes(c)) total += 10;
            else total += parseInt(c);
          });
          while (total > 21 && aces > 0) { total -= 10; aces--; }
          return total;
        }
````

Linha 12842:
````javascript
total = 0
````

Linha 12843:
````javascript
aces = 0
````

Linha 12845:
````javascript
total += 11
````

Linha 12846:
````javascript
total += 10
````

Linha 12847:
````javascript
total += parseInt(c)
````

Linha 12849:
````javascript
total -= 10
````

Linha 12853:
````javascript
playerCards = [getPlayerCard(), getPlayerCard()]
````

Linha 12854:
````javascript
dealerCards = [getDealerCard(), getDealerCard()]
````

Linha 12860:
````javascript
playerValue = getValue(playerCards)
````

Linha 12861:
````javascript
dealerValue = getValue(dealerCards)
````

Linha 12866:
````javascript
text = `╭━━━⊱ 🃏 *BLACKJACK* ⊱━━━╮\n\n`
````

Linha 12867:
````javascript
text += `👤 Você: ${playerCards.join(' ')} = ${playerValue}\n`
````

Linha 12868:
````javascript
text += `🎰 Dealer: ${dealerCards.join(' ')} = ${dealerValue}\n\n`
````

Linha 12872:
````javascript
text += `💀 *BUST!* Você passou de 21!\n💸 -${bet.toLocaleString()}\n🃏 Que azar...`
````

Linha 12875:
````javascript
winnings = playerValue === 21 && playerCards.length === 2 ? Math.floor(bet * 1.8) : Math.floor(bet * 1.4)
````

Linha 12877:
````javascript
text += `🏆 *VITÓRIA RARA!*\n💰 +${(winnings - bet).toLocaleString()}`
````

Linha 12880:
````javascript
loss = Math.floor(bet * 0.3)
````

Linha 12882:
````javascript
text += `🤝 *EMPATE!*\n💸 Taxa de empate: -${loss.toLocaleString()}`
````

Linha 12885:
````javascript
text += `💀 *DEALER VENCEU!*\n💸 -${bet.toLocaleString()}\n🃏 O dealer parece ter sorte demais...`
````

Linha 12888:
````javascript
text += `\n\n╰━━━━━━━━━━━━━━━━━━━━╯`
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

### Retorno de getPlayerCard — [index.js:12815](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:12815>)

### Retorno de getDealerCard — [index.js:12828](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:12828>)

### Retorno de getValue — [index.js:12841](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:12841>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 12850:
````javascript
return total;
````

Montagem dos retornos:

Linha 12842:
````javascript
total = 0
````

Linha 12845:
````javascript
total += 11
````

Linha 12846:
````javascript
total += 10
````

Linha 12847:
````javascript
total += parseInt(c)
````

Linha 12849:
````javascript
total -= 10
````

### Retorno de saveEconomy — [start/dados/src/utils/database.js:1418](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1418>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
12800: se (!isGroup)
12801: se (!groupData.modorpg)
12808: se (Date.now() < cdBJ)
12811: se (bet <= 0)
12812: se (bet > me.wallet)
12823: se (rand <= 0)
12836: se (rand <= 0)
12845: se (c === 'A')
12846: se (['J', 'Q', 'K'].includes(c))
12870: se (playerValue > 21)
12873: se (dealerValue > 21 || playerValue > dealerValue)
12878: se (playerValue === dealerValue)
````
Barreiras locais de papel/contexto:

index.js:12800
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:12797](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:12797>) até linha 12892.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'blackjack':
      case 'bj':
      case '21': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        // Cooldown de 10 minutos
        const cdBJ = me.cooldowns?.blackjack || 0;
        if (Date.now() < cdBJ) return reply(`⏳ Aguarde ${timeLeft(cdBJ)} para jogar blackjack novamente.`);
        
        const bet = parseInt(args[0]) || 0;
        if (bet <= 0) return reply(`🃏 *BLACKJACK*\n\n💡 Uso: ${prefix}blackjack <valor>\n\n📜 Regras: Chegue mais perto de 21 sem passar!`);
        if (bet > me.wallet) return reply('❌ Saldo insuficiente!');
        
        // BLACKJACK NERFADO: Dealer tem cartas viciadas
        const getPlayerCard = () => {
          // Jogador tem mais chance de pegar cartas altas (que causam bust)
          const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
          const weights = [5, 3, 3, 4, 5, 6, 8, 10, 12, 15, 12, 10, 7]; // Cartas altas mais prováveis
          const total = weights.reduce((a, b) => a + b, 0);
          let rand = Math.random() * total;
          for (let i = 0; i < values.length; i++) {
            rand -= weights[i];
            if (rand <= 0) return values[i];
          }
          return values[0];
        };
        
        const getDealerCard = () => {
          // Dealer tem mais chance de pegar cartas médias (evita bust)
          const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
          const weights = [8, 6, 7, 8, 9, 10, 12, 10, 8, 6, 5, 5, 6]; // Cartas médias mais prováveis
          const total = weights.reduce((a, b) => a + b, 0);
          let rand = Math.random() * total;
          for (let i = 0; i < values.length; i++) {
            rand -= weights[i];
            if (rand <= 0) return values[i];
          }
          return values[0];
        };
        
        const getValue = (cards) => {
          let total = 0;
          let aces = 0;
          cards.forEach(c => {
            if (c === 'A') { aces++; total += 11; }
            else if (['J', 'Q', 'K'].includes(c)) total += 10;
            else total += parseInt(c);
          });
          while (total > 21 && aces > 0) { total -= 10; aces--; }
          return total;
        };
        
        const playerCards = [getPlayerCard(), getPlayerCard()];
        const dealerCards = [getDealerCard(), getDealerCard()];
        
        // Simular jogo (simplificado) - jogador mais agressivo
        while (getValue(playerCards) < 17) playerCards.push(getPlayerCard());
        while (getValue(dealerCards) < 17) dealerCards.push(getDealerCard());
        
        const playerValue = getValue(playerCards);
        const dealerValue = getValue(dealerCards);
        
        me.cooldowns = me.cooldowns || {};
        me.cooldowns.blackjack = Date.now() + 10*60*1000; // 10 minutos
        
        let text = `╭━━━⊱ 🃏 *BLACKJACK* ⊱━━━╮\n\n`;
        text += `👤 Você: ${playerCards.join(' ')} = ${playerValue}\n`;
        text += `🎰 Dealer: ${dealerCards.join(' ')} = ${dealerValue}\n\n`;
        
        if (playerValue > 21) {
          me.wallet -= bet;
          text += `💀 *BUST!* Você passou de 21!\n💸 -${bet.toLocaleString()}\n🃏 Que azar...`;
        } else if (dealerValue > 21 || playerValue > dealerValue) {
          // Ganhos reduzidos
          const winnings = playerValue === 21 && playerCards.length === 2 ? Math.floor(bet * 1.8) : Math.floor(bet * 1.4);
          me.wallet += winnings - bet;
          text += `🏆 *VITÓRIA RARA!*\n💰 +${(winnings - bet).toLocaleString()}`;
        } else if (playerValue === dealerValue) {
          // Empate agora perde 30% da aposta
          const loss = Math.floor(bet * 0.3);
          me.wallet -= loss;
          text += `🤝 *EMPATE!*\n💸 Taxa de empate: -${loss.toLocaleString()}`;
        } else {
          me.wallet -= bet;
          text += `💀 *DEALER VENCEU!*\n💸 -${bet.toLocaleString()}\n🃏 O dealer parece ter sorte demais...`;
        }
        
        text += `\n\n╰━━━━━━━━━━━━━━━━━━━━╯`;
        
        saveEconomy(econ);
        return reply(text);
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [timeLeft — start/dados/src/utils/database.js:1790](../funcoes/F01285.md)
- [getPlayerCard — index.js:12815](../funcoes/F00099.md)
- [getDealerCard — index.js:12828](../funcoes/F00100.md)
- [getValue — index.js:12841](../funcoes/F00101.md)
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

`Date.now`, `parseInt`, `weights.reduce`, `Math.random`, `cards.forEach`, `['J', 'Q', 'K'].includes`, `playerCards.push`, `dealerCards.push`, `playerCards.join`, `dealerCards.join`, `bet.toLocaleString`, `Math.floor`, `(winnings - bet).toLocaleString`, `loss.toLocaleString`


# C0147 — !slots

---
**Comando(s):** `!slots` / `!slotmachine` / `!cacaniquel`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:12898 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:12899 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:12906 — `reply`:

````javascript
reply(`⏳ Aguarde ${timeLeft(cdSlots2)} para jogar slots novamente.`)
````

Envio em index.js:12909 — `reply`:

````javascript
reply(`🎰 *CAÇA-NÍQUEIS*\n\n💡 Uso: ${prefix}slots <valor>\n\n🎲 Alinhe 3 símbolos iguais para ganhar!`)
````

Envio em index.js:12910 — `reply`:

````javascript
reply('❌ Saldo insuficiente!')
````

Envio em index.js:12966 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 12901:
````javascript
econ = loadEconomy()
````

Linha 12902:
````javascript
me = getEcoUser(econ, sender)
````

Linha 12905:
````javascript
cdSlots2 = me.cooldowns?.slots2 || 0
````

Linha 12908:
````javascript
bet = parseInt(args[0]) || 0
````

Linha 12913:
````javascript
symbols = ['🍒', '🍋', '🍊', '🍇', '⭐', '💎', '7️⃣']
````

Linha 12915:
````javascript
getSymbol = (position) => {
          // Cada posição tem pesos diferentes para quase nunca combinar
          const baseWeights = [25, 20, 18, 15, 12, 7, 3];
          const shifted = [...baseWeights.slice(position * 2), ...baseWeights.slice(0, position * 2)];
          const total = shifted.reduce((a, b) => a + b);
          let random = Math.random() * total;
          for (let i = 0; i < symbols.length; i++) {
            random -= shifted[i];
            if (random <= 0) return symbols[i];
          }
          return symbols[0];
        }
````

Linha 12917:
````javascript
baseWeights = [25, 20, 18, 15, 12, 7, 3]
````

Linha 12918:
````javascript
shifted = [...baseWeights.slice(position * 2), ...baseWeights.slice(0, position * 2)]
````

Linha 12919:
````javascript
total = shifted.reduce((a, b) => a + b)
````

Linha 12920:
````javascript
random = Math.random() * total
````

Linha 12921:
````javascript
i = 0
````

Linha 12922:
````javascript
random -= shifted[i]
````

Linha 12928:
````javascript
slot1 = getSymbol(0)
````

Linha 12929:
````javascript
slot2 = getSymbol(1)
````

Linha 12930:
````javascript
slot3 = getSymbol(2)
````

Linha 12933:
````javascript
multipliers = {
          '🍒': 1.5, '🍋': 2, '🍊': 2.5, '🍇': 3, '⭐': 5, '💎': 10, '7️⃣': 25
        }
````

Linha 12940:
````javascript
text = `╭━━━⊱ 🎰 *SLOTS* ⊱━━━╮\n\n`
````

Linha 12941:
````javascript
text += `┏━━━━━━━━━━━━━━┓\n`
````

Linha 12942:
````javascript
text += `┃  ${slot1}  │  ${slot2}  │  ${slot3}  ┃\n`
````

Linha 12943:
````javascript
text += `┗━━━━━━━━━━━━━━┛\n\n`
````

Linha 12947:
````javascript
multi = multipliers[slot1]
````

Linha 12948:
````javascript
winnings = Math.floor(bet * multi)
````

Linha 12950:
````javascript
text += `🎉 *JACKPOT RARO!* 🎉\n`
````

Linha 12951:
````javascript
text += `💰 Você ganhou ${winnings.toLocaleString()}! (${multi}x)`
````

Linha 12954:
````javascript
winnings = Math.floor(bet * 1.1)
````

Linha 12956:
````javascript
text += `⭐ *PAR!*\n`
````

Linha 12957:
````javascript
text += `💰 Você ganhou ${(winnings - bet).toLocaleString()}! (1.1x)`
````

Linha 12960:
````javascript
text += `💀 *PERDEU!*\n💸 -${bet.toLocaleString()}\n🎰 A máquina parece viciada...`
````

Linha 12963:
````javascript
text += `\n\n╰━━━━━━━━━━━━━━━━━━━━╯`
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

### Retorno de getSymbol — [index.js:12915](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:12915>)

### Retorno de saveEconomy — [start/dados/src/utils/database.js:1418](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1418>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
12898: se (!isGroup)
12899: se (!groupData.modorpg)
12906: se (Date.now() < cdSlots2)
12909: se (bet <= 0)
12910: se (bet > me.wallet)
12923: se (random <= 0)
12945: se (slot1 === slot2 && slot2 === slot3)
12952: se (slot1 === slot2 || slot2 === slot3 || slot1 === slot3)
````
Barreiras locais de papel/contexto:

index.js:12898
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:12895](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:12895>) até linha 12967.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'slots':
      case 'slotmachine':
      case 'cacaniquel': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        // Cooldown de 8 minutos
        const cdSlots2 = me.cooldowns?.slots2 || 0;
        if (Date.now() < cdSlots2) return reply(`⏳ Aguarde ${timeLeft(cdSlots2)} para jogar slots novamente.`);
        
        const bet = parseInt(args[0]) || 0;
        if (bet <= 0) return reply(`🎰 *CAÇA-NÍQUEIS*\n\n💡 Uso: ${prefix}slots <valor>\n\n🎲 Alinhe 3 símbolos iguais para ganhar!`);
        if (bet > me.wallet) return reply('❌ Saldo insuficiente!');
        
        // SLOTS NERFADO: Cada posição tem preferência por símbolos diferentes
        const symbols = ['🍒', '🍋', '🍊', '🍇', '⭐', '💎', '7️⃣'];
        
        const getSymbol = (position) => {
          // Cada posição tem pesos diferentes para quase nunca combinar
          const baseWeights = [25, 20, 18, 15, 12, 7, 3];
          const shifted = [...baseWeights.slice(position * 2), ...baseWeights.slice(0, position * 2)];
          const total = shifted.reduce((a, b) => a + b);
          let random = Math.random() * total;
          for (let i = 0; i < symbols.length; i++) {
            random -= shifted[i];
            if (random <= 0) return symbols[i];
          }
          return symbols[0];
        };
        
        const slot1 = getSymbol(0);
        const slot2 = getSymbol(1);
        const slot3 = getSymbol(2);
        
        // Multiplicadores reduzidos
        const multipliers = {
          '🍒': 1.5, '🍋': 2, '🍊': 2.5, '🍇': 3, '⭐': 5, '💎': 10, '7️⃣': 25
        };
        
        me.cooldowns = me.cooldowns || {};
        me.cooldowns.slots2 = Date.now() + 8*60*1000; // 8 minutos
        
        let text = `╭━━━⊱ 🎰 *SLOTS* ⊱━━━╮\n\n`;
        text += `┏━━━━━━━━━━━━━━┓\n`;
        text += `┃  ${slot1}  │  ${slot2}  │  ${slot3}  ┃\n`;
        text += `┗━━━━━━━━━━━━━━┛\n\n`;
        
        if (slot1 === slot2 && slot2 === slot3) {
          // Jackpot! (muito raro agora)
          const multi = multipliers[slot1];
          const winnings = Math.floor(bet * multi);
          me.wallet += winnings - bet;
          text += `🎉 *JACKPOT RARO!* 🎉\n`;
          text += `💰 Você ganhou ${winnings.toLocaleString()}! (${multi}x)`;
        } else if (slot1 === slot2 || slot2 === slot3 || slot1 === slot3) {
          // 2 iguais - agora paga menos
          const winnings = Math.floor(bet * 1.1);
          me.wallet += winnings - bet;
          text += `⭐ *PAR!*\n`;
          text += `💰 Você ganhou ${(winnings - bet).toLocaleString()}! (1.1x)`;
        } else {
          me.wallet -= bet;
          text += `💀 *PERDEU!*\n💸 -${bet.toLocaleString()}\n🎰 A máquina parece viciada...`;
        }
        
        text += `\n\n╰━━━━━━━━━━━━━━━━━━━━╯`;
        
        saveEconomy(econ);
        return reply(text);
      }
````

### Funções vinculadas

- [loadEconomy — start/dados/src/utils/database.js:1391](../funcoes/F01271.md)
- [getEcoUser — start/dados/src/utils/database.js:1433](../funcoes/F01273.md)
- [timeLeft — start/dados/src/utils/database.js:1790](../funcoes/F01285.md)
- [getSymbol — index.js:12915](../funcoes/F00102.md)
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

`Date.now`, `parseInt`, `baseWeights.slice`, `shifted.reduce`, `Math.random`, `Math.floor`, `winnings.toLocaleString`, `(winnings - bet).toLocaleString`, `bet.toLocaleString`


# C0148 — !loteria

---
**Comando(s):** `!loteria` / `!lottery` / `!mega`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:12973 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:12974 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:13010 — `reply`:

````javascript
reply(text)
````

Envio em index.js:13018 — `reply`:

````javascript
reply(`❌ Saldo insuficiente!\n\n💰 Necessário: ${totalCost.toLocaleString()}\n💼 Sua carteira: ${me.wallet.toLocaleString()}`)
````

Envio em index.js:13027 — `reply`:

````javascript
reply(`╭━━━⊱ 🎫 *BILHETES COMPRADOS* ⊱━━━╮\n\n🎟️ Quantidade: ${qty}\n💰 Total: -${totalCost.toLocaleString()}\n\n🎫 Seus bilhetes: ${econ.lottery.tickets[sender]}\n💰 Jackpot atual: ${econ.lottery.jackpot.toLocaleString()}\n\n╰━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:13030 — `reply`:

````javascript
reply(`❌ Subcomando inválido!\n\n💡 Use:\n${prefix}loteria - Ver informações\n${prefix}loteria comprar <qtd> - Comprar bilhetes`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 12976:
````javascript
econ = loadEconomy()
````

Linha 12977:
````javascript
me = getEcoUser(econ, sender)
````

Linha 12979:
````javascript
ticketPrice = 10000
````

Linha 12997:
````javascript
myTickets = econ.lottery.tickets[sender] || 0
````

Linha 12998:
````javascript
totalTickets = Object.values(econ.lottery.tickets).reduce((a, b) => a + b, 0)
````

Linha 12999:
````javascript
nextDrawTime = econ.lottery.lastDraw + 86400000
````

Linha 13000:
````javascript
nextDraw = new Date(nextDrawTime).toLocaleString('pt-BR')
````

Linha 13002:
````javascript
text = `╭━━━⊱ 🎫 *LOTERIA* ⊱━━━╮\n\n`
````

Linha 13003:
````javascript
text += `💰 Jackpot: *${econ.lottery.jackpot.toLocaleString()}*\n`
````

Linha 13004:
````javascript
text += `🎟️ Total de bilhetes: ${totalTickets}\n`
````

Linha 13005:
````javascript
text += `📅 Próximo sorteio: ${nextDraw}\n\n`
````

Linha 13006:
````javascript
text += `🎫 Seus bilhetes: ${myTickets}\n`
````

Linha 13007:
````javascript
text += `💵 Preço: ${ticketPrice.toLocaleString()}/bilhete\n\n`
````

Linha 13008:
````javascript
text += `💡 Use ${prefix}loteria comprar <qtd>`
````

Linha 13014:
````javascript
qty = parseInt(args[1]) || 1
````

Linha 13015:
````javascript
totalCost = ticketPrice * qty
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
12973: se (!isGroup)
12974: se (!groupData.modorpg)
12982: se (!econ.lottery)
12992: se (!econ.lottery.lastDraw || econ.lottery.lastDraw === 0)
12996: se (!sub || sub === 'ver')
13013: se (sub === 'comprar')
13017: se (me.wallet < totalCost)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
12979: ticketPrice = 10000
13015: totalCost = ticketPrice * qty
````
Barreiras locais de papel/contexto:

index.js:12973
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:12970](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:12970>) até linha 13031.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'loteria':
      case 'lottery':
      case 'mega': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        const ticketPrice = 10000;
        const sub = (args[0] || '').toLowerCase();
        
        if (!econ.lottery) {
          econ.lottery = {
            jackpot: 100000,
            tickets: {},
            lastDraw: Date.now(),
            winners: []
          };
        }
        
        // Garantir que lastDraw seja sempre válido
        if (!econ.lottery.lastDraw || econ.lottery.lastDraw === 0) {
          econ.lottery.lastDraw = Date.now();
        }
        
        if (!sub || sub === 'ver') {
          const myTickets = econ.lottery.tickets[sender] || 0;
          const totalTickets = Object.values(econ.lottery.tickets).reduce((a, b) => a + b, 0);
          const nextDrawTime = econ.lottery.lastDraw + 86400000; // +24 horas
          const nextDraw = new Date(nextDrawTime).toLocaleString('pt-BR');
          
          let text = `╭━━━⊱ 🎫 *LOTERIA* ⊱━━━╮\n\n`;
          text += `💰 Jackpot: *${econ.lottery.jackpot.toLocaleString()}*\n`;
          text += `🎟️ Total de bilhetes: ${totalTickets}\n`;
          text += `📅 Próximo sorteio: ${nextDraw}\n\n`;
          text += `🎫 Seus bilhetes: ${myTickets}\n`;
          text += `💵 Preço: ${ticketPrice.toLocaleString()}/bilhete\n\n`;
          text += `💡 Use ${prefix}loteria comprar <qtd>`;
          
          return reply(text);
        }
        
        if (sub === 'comprar') {
          const qty = parseInt(args[1]) || 1;
          const totalCost = ticketPrice * qty;
          
          if (me.wallet < totalCost) {
            return reply(`❌ Saldo insuficiente!\n\n💰 Necessário: ${totalCost.toLocaleString()}\n💼 Sua carteira: ${me.wallet.toLocaleString()}`);
          }
          
          me.wallet -= totalCost;
          econ.lottery.tickets[sender] = (econ.lottery.tickets[sender] || 0) + qty;
          econ.lottery.jackpot += totalCost;
          
          saveEconomy(econ);
          
          return reply(`╭━━━⊱ 🎫 *BILHETES COMPRADOS* ⊱━━━╮\n\n🎟️ Quantidade: ${qty}\n💰 Total: -${totalCost.toLocaleString()}\n\n🎫 Seus bilhetes: ${econ.lottery.tickets[sender]}\n💰 Jackpot atual: ${econ.lottery.jackpot.toLocaleString()}\n\n╰━━━━━━━━━━━━━━━━━━━━╯`);
        }
        
        return reply(`❌ Subcomando inválido!\n\n💡 Use:\n${prefix}loteria - Ver informações\n${prefix}loteria comprar <qtd> - Comprar bilhetes`);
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

`(args[0] || '').toLowerCase`, `Date.now`, `Object.values(econ.lottery.tickets).reduce`, `Object.values`, `new Date(nextDrawTime).toLocaleString`, `econ.lottery.jackpot.toLocaleString`, `ticketPrice.toLocaleString`, `parseInt`, `totalCost.toLocaleString`, `me.wallet.toLocaleString`


# C0149 — !corrida

---
**Comando(s):** `!corrida` / `!horserace` / `!cavalos`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:13037 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:13038 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:13056 — `reply`:

````javascript
reply(text)
````

Envio em index.js:13059 — `reply`:

````javascript
reply('❌ Saldo insuficiente!')
````

Envio em index.js:13097 — `reply`:

````javascript
reply(text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 13043:
````javascript
bet = parseInt(args[0]) || 0
````

Linha 13044:
````javascript
horse = parseInt(args[1]) || 0
````

Linha 13047:
````javascript
text = `╭━━━⊱ 🏇 *CORRIDA DE CAVALOS* ⊱━━━╮\n\n`
````

Linha 13048:
````javascript
text += `💡 Uso: ${prefix}corrida <valor> <cavalo 1-5>\n\n`
````

Linha 13049:
````javascript
text += `🐴 Cavalos:\n`
````

Linha 13050:
````javascript
text += `1. 🟤 Trovão (1.5x) - Favorito\n`
````

Linha 13051:
````javascript
text += `2. ⚪ Relâmpago (2x)\n`
````

Linha 13052:
````javascript
text += `3. ⚫ Sombra (3x)\n`
````

Linha 13053:
````javascript
text += `4. 🟡 Ouro (5x)\n`
````

Linha 13054:
````javascript
text += `5. 🔴 Fênix (10x) - Zebra\n`
````

Linha 13055:
````javascript
text += `\n╰━━━━━━━━━━━━━━━━━━━━╯`
````

Linha 13061:
````javascript
horses = [
          { name: '🟤 Trovão', odds: 1.5, chance: 35 },
          { name: '⚪ Relâmpago', odds: 2, chance: 25 },
          { name: '⚫ Sombra', odds: 3, chance: 20 },
          { name: '🟡 Ouro', odds: 5, chance: 12 },
          { name: '🔴 Fênix', odds: 10, chance: 8 }
        ]
````

Linha 13069:
````javascript
selectedHorse = horses[horse - 1]
````

Linha 13073:
````javascript
winner = 0
````

Linha 13074:
````javascript
i = 0
````

Linha 13076:
````javascript
winner = i + 1
````

Linha 13079:
````javascript
text = `╭━━━⊱ 🏇 *CORRIDA* ⊱━━━╮\n\n`
````

Linha 13080:
````javascript
text += `🎯 Você apostou: ${selectedHorse.name}\n`
````

Linha 13081:
````javascript
text += `💰 Valor: ${bet.toLocaleString()}\n\n`
````

Linha 13082:
````javascript
text += `🏁 E o vencedor é...\n\n`
````

Linha 13083:
````javascript
text += `🏆 *${horses[winner - 1].name}*\n\n`
````

Linha 13086:
````javascript
winnings = Math.floor(bet * selectedHorse.odds)
````

Linha 13088:
````javascript
text += `🎉 *VOCÊ GANHOU!*\n💰 +${winnings.toLocaleString()} (${selectedHorse.odds}x)`
````

Linha 13091:
````javascript
text += `💀 *VOCÊ PERDEU!*\n💸 -${bet.toLocaleString()}`
````

Linha 13094:
````javascript
text += `\n\n╰━━━━━━━━━━━━━━━━━━━━╯`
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
13037: se (!isGroup)
13038: se (!groupData.modorpg)
13046: se (bet <= 0 || horse < 1 || horse > 5)
13059: se (bet > me.wallet)
13076: se (random <= 0)
13085: se (winner === horse)
````
Barreiras locais de papel/contexto:

index.js:13037
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:13034](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:13034>) até linha 13098.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'corrida':
      case 'horserace':
      case 'cavalos': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        const bet = parseInt(args[0]) || 0;
        const horse = parseInt(args[1]) || 0;
        
        if (bet <= 0 || horse < 1 || horse > 5) {
          let text = `╭━━━⊱ 🏇 *CORRIDA DE CAVALOS* ⊱━━━╮\n\n`;
          text += `💡 Uso: ${prefix}corrida <valor> <cavalo 1-5>\n\n`;
          text += `🐴 Cavalos:\n`;
          text += `1. 🟤 Trovão (1.5x) - Favorito\n`;
          text += `2. ⚪ Relâmpago (2x)\n`;
          text += `3. ⚫ Sombra (3x)\n`;
          text += `4. 🟡 Ouro (5x)\n`;
          text += `5. 🔴 Fênix (10x) - Zebra\n`;
          text += `\n╰━━━━━━━━━━━━━━━━━━━━╯`;
          return reply(text);
        }
        
        if (bet > me.wallet) return reply('❌ Saldo insuficiente!');
        
        const horses = [
          { name: '🟤 Trovão', odds: 1.5, chance: 35 },
          { name: '⚪ Relâmpago', odds: 2, chance: 25 },
          { name: '⚫ Sombra', odds: 3, chance: 20 },
          { name: '🟡 Ouro', odds: 5, chance: 12 },
          { name: '🔴 Fênix', odds: 10, chance: 8 }
        ];
        
        const selectedHorse = horses[horse - 1];
        
        // Determinar vencedor
        let random = Math.random() * 100;
        let winner = 0;
        for (let i = 0; i < horses.length; i++) {
          random -= horses[i].chance;
          if (random <= 0) { winner = i + 1; break; }
        }
        
        let text = `╭━━━⊱ 🏇 *CORRIDA* ⊱━━━╮\n\n`;
        text += `🎯 Você apostou: ${selectedHorse.name}\n`;
        text += `💰 Valor: ${bet.toLocaleString()}\n\n`;
        text += `🏁 E o vencedor é...\n\n`;
        text += `🏆 *${horses[winner - 1].name}*\n\n`;
        
        if (winner === horse) {
          const winnings = Math.floor(bet * selectedHorse.odds);
          me.wallet += winnings - bet;
          text += `🎉 *VOCÊ GANHOU!*\n💰 +${winnings.toLocaleString()} (${selectedHorse.odds}x)`;
        } else {
          me.wallet -= bet;
          text += `💀 *VOCÊ PERDEU!*\n💸 -${bet.toLocaleString()}`;
        }
        
        text += `\n\n╰━━━━━━━━━━━━━━━━━━━━╯`;
        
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

`parseInt`, `Math.random`, `bet.toLocaleString`, `Math.floor`, `winnings.toLocaleString`


# C0150 — !leilao

---
**Comando(s):** `!leilao` / `!leilaorpg` / `!leiloar`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:13104 — `reply`:

````javascript
reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.')
````

Envio em index.js:13105 — `reply`:

````javascript
reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`)
````

Envio em index.js:13116 — `reply`:

````javascript
reply(`🏛️ Nenhum leilão ativo!\n\n💡 Use ${prefix}leilao criar <item> <preço> para criar um leilão`)
````

Envio em index.js:13133 — `reply`:

````javascript
reply(text)
````

Envio em index.js:13141 — `reply`:

````javascript
reply(`❌ Use: ${prefix}leilao criar <item> <preço_inicial>\n\n📌 Preço mínimo: 1.000`)
````

Envio em index.js:13145 — `reply`:

````javascript
reply(`❌ Você não tem esse item no inventário!`)
````

Envio em index.js:13161 — `reply`:

````javascript
reply(`╭━━━⊱ 🏛️ *LEILÃO CRIADO* ⊱━━━╮\n\n📦 Item: ${item}\n💰 Preço inicial: ${price.toLocaleString()}\n⏰ Duração: 1 hora\n\n╰━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:13169 — `reply`:

````javascript
reply('❌ Leilão não encontrado!')
````

Envio em index.js:13175 — `reply`:

````javascript
reply('❌ Você não pode dar lance no próprio leilão!')
````

Envio em index.js:13179 — `reply`:

````javascript
reply(`❌ Lance deve ser maior que ${auction.currentBid.toLocaleString()}!`)
````

Envio em index.js:13183 — `reply`:

````javascript
reply('❌ Saldo insuficiente!')
````

Envio em index.js:13198 — `reply`:

````javascript
reply(`╭━━━⊱ 🏛️ *LANCE DADO* ⊱━━━╮\n\n📦 Item: ${auction.item}\n💰 Seu lance: ${bidAmount.toLocaleString()}\n🏆 Você é o maior lance!\n\n╰━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:13201 — `reply`:

````javascript
reply(`❌ Subcomando inválido!\n\n💡 Use:\n${prefix}leilao - Ver leilões\n${prefix}leilao criar <item> <preço>\n${prefix}leilao dar <nº> <valor>`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 13107:
````javascript
econ = loadEconomy()
````

Linha 13119:
````javascript
text = `╭━━━⊱ 🏛️ *LEILÕES ATIVOS* ⊱━━━╮\n\n`
````

Linha 13122:
````javascript
endsIn = Math.max(0, Math.floor((auction.endTime - Date.now()) / 60000))
````

Linha 13123:
````javascript
text += `${i + 1}. ${auction.item}\n`
````

Linha 13124:
````javascript
text += `   💰 Lance atual: ${auction.currentBid.toLocaleString()}\n`
````

Linha 13125:
````javascript
text += `   👤 Maior lance: @${auction.highestBidder ? auction.highestBidder.split('@')[0] : 'Ninguém'}\n`
````

Linha 13126:
````javascript
text += `   ⏰ Termina em: ${endsIn} min\n\n`
````

Linha 13129:
````javascript
text += `💡 ${prefix}leilao dar <nº> <valor>\n`
````

Linha 13130:
````javascript
text += `╰━━━━━━━━━━━━━━━━━━━━╯`
````

Linha 13137:
````javascript
item = args[1]
````

Linha 13138:
````javascript
price = parseInt(args[2]) || 0
````

Linha 13165:
````javascript
auctionIndex = parseInt(args[1]) - 1
````

Linha 13166:
````javascript
bidAmount = parseInt(args[2]) || 0
````

Linha 13172:
````javascript
auction = econ.auctions[auctionIndex]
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
13104: se (!isGroup)
13105: se (!groupData.modorpg)
13110: se (!econ.auctions)
13114: se (!sub || sub === 'ver')
13115: se (econ.auctions.length === 0)
13136: se (sub === 'criar')
13140: se (!item || price < 1000)
13144: se (!me.inventory || !me.inventory[item] || me.inventory[item] < 1)
13164: se (sub === 'dar' || sub === 'bid')
13168: se (auctionIndex < 0 || auctionIndex >= econ.auctions.length)
13174: se (auction.seller === sender)
13178: se (bidAmount <= auction.currentBid)
13182: se (me.wallet < bidAmount)
13187: se (auction.highestBidder)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
13138: price = parseInt(args[2]) || 0
````
Barreiras locais de papel/contexto:

index.js:13104
````javascript
if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
````

**Local:** [index.js:13101](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:13101>) até linha 13202.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'leilao':
      case 'leilaorpg':
      case 'leiloar': {
        if (!isGroup) return reply('⚔️ Este comando funciona apenas em grupos com Modo RPG ativo.');
        if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
        
        const econ = loadEconomy();
        const me = getEcoUser(econ, sender);
        
        if (!econ.auctions) econ.auctions = [];
        
        const sub = (args[0] || '').toLowerCase();
        
        if (!sub || sub === 'ver') {
          if (econ.auctions.length === 0) {
            return reply(`🏛️ Nenhum leilão ativo!\n\n💡 Use ${prefix}leilao criar <item> <preço> para criar um leilão`);
          }
          
          let text = `╭━━━⊱ 🏛️ *LEILÕES ATIVOS* ⊱━━━╮\n\n`;
          
          econ.auctions.forEach((auction, i) => {
            const endsIn = Math.max(0, Math.floor((auction.endTime - Date.now()) / 60000));
            text += `${i + 1}. ${auction.item}\n`;
            text += `   💰 Lance atual: ${auction.currentBid.toLocaleString()}\n`;
            text += `   👤 Maior lance: @${auction.highestBidder ? auction.highestBidder.split('@')[0] : 'Ninguém'}\n`;
            text += `   ⏰ Termina em: ${endsIn} min\n\n`;
          });
          
          text += `💡 ${prefix}leilao dar <nº> <valor>\n`;
          text += `╰━━━━━━━━━━━━━━━━━━━━╯`;
          
          saveEconomy(econ);
          return reply(text);
        }
        
        if (sub === 'criar') {
          const item = args[1];
          const price = parseInt(args[2]) || 0;
          
          if (!item || price < 1000) {
            return reply(`❌ Use: ${prefix}leilao criar <item> <preço_inicial>\n\n📌 Preço mínimo: 1.000`);
          }
          
          if (!me.inventory || !me.inventory[item] || me.inventory[item] < 1) {
            return reply(`❌ Você não tem esse item no inventário!`);
          }
          
          me.inventory[item]--;
          
          econ.auctions.push({
            seller: sender,
            item: item,
            startPrice: price,
            currentBid: price,
            highestBidder: null,
            endTime: Date.now() + 3600000 // 1 hora
          });
          
          saveEconomy(econ);
          
          return reply(`╭━━━⊱ 🏛️ *LEILÃO CRIADO* ⊱━━━╮\n\n📦 Item: ${item}\n💰 Preço inicial: ${price.toLocaleString()}\n⏰ Duração: 1 hora\n\n╰━━━━━━━━━━━━━━━━━━━━╯`);
        }
        
        if (sub === 'dar' || sub === 'bid') {
          const auctionIndex = parseInt(args[1]) - 1;
          const bidAmount = parseInt(args[2]) || 0;
          
          if (auctionIndex < 0 || auctionIndex >= econ.auctions.length) {
            return reply('❌ Leilão não encontrado!');
          }
          
          const auction = econ.auctions[auctionIndex];
          
          if (auction.seller === sender) {
            return reply('❌ Você não pode dar lance no próprio leilão!');
          }
          
          if (bidAmount <= auction.currentBid) {
            return reply(`❌ Lance deve ser maior que ${auction.currentBid.toLocaleString()}!`);
          }
          
          if (me.wallet < bidAmount) {
            return reply('❌ Saldo insuficiente!');
          }
          
          // Devolver dinheiro ao lance anterior
          if (auction.highestBidder) {
            const prevBidder = getEcoUser(econ, auction.highestBidder);
            prevBidder.wallet += auction.currentBid;
          }
          
          me.wallet -= bidAmount;
          auction.currentBid = bidAmount;
          auction.highestBidder = sender;
          
          saveEconomy(econ);
          
          return reply(`╭━━━⊱ 🏛️ *LANCE DADO* ⊱━━━╮\n\n📦 Item: ${auction.item}\n💰 Seu lance: ${bidAmount.toLocaleString()}\n🏆 Você é o maior lance!\n\n╰━━━━━━━━━━━━━━━━━━━━╯`);
        }
        
        return reply(`❌ Subcomando inválido!\n\n💡 Use:\n${prefix}leilao - Ver leilões\n${prefix}leilao criar <item> <preço>\n${prefix}leilao dar <nº> <valor>`);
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

`(args[0] || '').toLowerCase`, `econ.auctions.forEach`, `Math.max`, `Math.floor`, `Date.now`, `auction.currentBid.toLocaleString`, `auction.highestBidder.split`, `parseInt`, `econ.auctions.push`, `price.toLocaleString`, `bidAmount.toLocaleString`
