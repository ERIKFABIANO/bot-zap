# Catálogo — C0651 a C0700

Parte do inventário estático. Consulte README e REGRAS-GLOBAIS antes de interpretar permissões e condições.

# C0651 — !pkevoluir

---
**Comando(s):** `!pkevoluir` / `!pkevolve` / `!pkpkevoluir` / `!pkpkevolve` / `!pk evoluir` / `!pokemon evoluir` / `!pk pkevoluir` / `!pokemon pkevoluir` / `!pk evolve` / `!pokemon evolve` / `!pk pkevolve` / `!pokemon pkevolve` / `!pk pkpkevoluir` / `!pokemon pkpkevoluir` / `!pk pkpkevolve` / `!pokemon pkpkevolve`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdEvolve — [start/dados/src/funcs/pokemon/commands/handler.js:2411](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2411>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2423 — `reply`:

````javascript
reply(sock, msg, '❌ Pokémon não encontrado no seu time ou box!')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2439 — `reply`:

````javascript
reply(sock, msg, result.message)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2442 — `reply`:

````javascript
reply(sock, msg, `${result.message}\n\nEscolha uma pedra de evolução no menu abaixo:`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2445 — `reply`:

````javascript
reply(sock, msg, result.message)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 2416:
````javascript
pokemonId = parseInt(args[0])
````

Linha 2426:
````javascript
stoneOrDirectArg = args[1]?.toLowerCase()
````

Linha 2432:
````javascript
usedItem = stoneOrDirectArg === 'direta' ? undefined : stoneOrDirectArg
````

Linha 2434:
````javascript
result = await evolvePokemon(pokemonId, userId, groupId, { usedItem })
````


#### sendEvolutionPokemonMenu — [start/dados/src/funcs/pokemon/commands/handler.js:2267](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2267>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2272 — `reply`:

````javascript
reply(sock, msg, '❌ Você não possui nenhum Pokémon para evoluir!')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2328 — `sendMessage`:

````javascript
sock.sendMessage(msg.key.remoteJid, { interactiveMessage }, { quoted: msg })
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2334 — `reply`:

````javascript
reply(sock, msg, text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 2292:
````javascript
sections = []
````

Linha 2300:
````javascript
buttons = [
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '✨ ESCOLHER POKÉMON',
        sections
      })
    }
  ]
````

Linha 2310:
````javascript
interactiveMessage = {
    header: {
      title: '🌟 EVOLUÇÃO POKÉMON',
      hasMediaAttachment: false
    },
    body: {
      text: `🧬 *SISTEMA DE EVOLUÇÃO POKÉMON*\n\nSelecione no botão abaixo o Pokémon que você deseja evoluir:`
    },
    footer: {
      text: 'Selecione um Pokémon para ver as pedras e opções'
    },
    nativeFlowMessage: {
      buttons,
      messageVersion: 1
    }
  }
````

Linha 2331:
````javascript
text = `🧬 *SEUS POKÉMON PARA EVOLUIR*\n\n`
````

Linha 2332:
````javascript
text += `• ID ${p.id}: *${formatPokemonName(p.species_name)}* (Nv.${p.level})\n`
````

Linha 2333:
````javascript
text += `\n💡 Use *${prefix}pkevoluir [ID]* para escolher`
````


#### sendEvolutionStoneMenu — [start/dados/src/funcs/pokemon/commands/handler.js:2338](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2338>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2403 — `sendMessage`:

````javascript
sock.sendMessage(msg.key.remoteJid, { interactiveMessage }, { quoted: msg })
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2407 — `reply`:

````javascript
reply(sock, msg, textFallback)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 2349:
````javascript
buttons = []
````

Linha 2377:
````javascript
pokeName = formatPokemonName(pokemon.species_name)
````

Linha 2378:
````javascript
text = `🌟 *EVOLUÇÃO DE ${pokeName.toUpperCase()}* 🌟\n\n`
````

Linha 2379:
````javascript
text += `📌 *Pokémon:* ${RARITY_EMOJI[pokemon.rarity] || '⚪'} ${pokeName} ${pokemon.is_shiny ? '✨' : ''}\n`
````

Linha 2380:
````javascript
text += `🆔 *ID:* ${pokemon.id} | ⚔️ *Nível:* ${pokemon.level}\n`
````

Linha 2381:
````javascript
text += `❤️ *HP:* ${pokemon.current_hp}/${pokemon.stat_hp} | 🌿 *Nature:* ${pokemon.nature}\n\n`
````

Linha 2384:
````javascript
text += `🪨 Selecione no botão abaixo qual pedra de evolução deseja usar, ou tente a *Evolução por Nível*:`
````

Linha 2386:
````javascript
text += `⚠️ Você não possui pedras de evolução no inventário.\nVocê pode tentar a *Evolução por Nível* ou comprar pedras na loja (*${prefix}pkshop*)!`
````

Linha 2389:
````javascript
interactiveMessage = {
    header: {
      title: '🌟 OPÇÕES DE EVOLUÇÃO',
      hasMediaAttachment: false
    },
    body: { text },
    footer: { text: `Pokémon ID: #${pokemon.id}` },
    nativeFlowMessage: {
      buttons,
      messageVersion: 1
    }
  }
````

Linha 2406:
````javascript
textFallback = `${text}\n\n💡 Use *${prefix}pkevoluir ${pokemon.id} [pedra]*`
````


### Retorno de cmdEvolve — [start/dados/src/funcs/pokemon/commands/handler.js:2411](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2411>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdEvolve:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função sendEvolutionPokemonMenu:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sections: sections (linha 2305)

nativeFlowMessage: {
      buttons,
      messageVersion: 1
    } (linha 2321)

buttons: buttons (linha 2322)

interactiveMessage: interactiveMessage (linha 2328)
````


Função sendEvolutionStoneMenu:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sections: [{ title: 'Pedras no seu Inventário', rows: stoneRows }] (linha 2356)

nativeFlowMessage: {
      buttons,
      messageVersion: 1
    } (linha 2396)

buttons: buttons (linha 2397)

interactiveMessage: interactiveMessage (linha 2403)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:339](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:339>) até linha 343.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'evoluir':
      case 'evolve':
      case 'pkevoluir':
      case 'pkevolve':
        return await cmdEvolve(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdEvolve — start/dados/src/funcs/pokemon/commands/handler.js:2411](../funcoes/F00437.md)
- [sendEvolutionPokemonMenu — start/dados/src/funcs/pokemon/commands/handler.js:2267](../funcoes/F00435.md)
- [getPokemonById — start/dados/src/funcs/pokemon/core/trainer.js:276](../funcoes/F00626.md)
- [sendEvolutionStoneMenu — start/dados/src/funcs/pokemon/commands/handler.js:2338](../funcoes/F00436.md)
- [evolvePokemon — start/dados/src/funcs/pokemon/core/evolution.js:237](../funcoes/F00530.md)
- [checkAchievements — start/dados/src/funcs/pokemon/economy/achievements.js:109](../funcoes/F00650.md)
- [updateQuestProgress — start/dados/src/funcs/pokemon/economy/achievements.js:220](../funcoes/F00653.md)
- [getParty — start/dados/src/funcs/pokemon/core/trainer.js:290](../funcoes/F00627.md)
- [getBox — start/dados/src/funcs/pokemon/core/trainer.js:304](../funcoes/F00628.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parsePokemon — start/dados/src/funcs/pokemon/core/trainer.js:508](../funcoes/F00638.md)
- [getInventory — start/dados/src/funcs/pokemon/economy/shop.js:416](../funcoes/F00670.md)
- [checkEvolutionConditions — start/dados/src/funcs/pokemon/core/evolution.js:63](../funcoes/F00527.md)
- [getPokemon — start/dados/src/funcs/pokemon/core/pokeapi.js:348](../funcoes/F00557.md)
- [calculateStats — start/dados/src/funcs/pokemon/core/pokeapi.js:955](../funcoes/F00565.md)
- [generateMovesForPokemon — start/dados/src/funcs/pokemon/core/trainer.js:652](../funcoes/F00644.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
- [updatePokemon — start/dados/src/funcs/pokemon/core/trainer.js:390](../funcoes/F00634.md)
- [addLog — start/dados/src/funcs/pokemon/core/logger.js:25](../funcoes/F00545.md)
- [buildEvolutionMessage — start/dados/src/funcs/pokemon/core/evolution.js:335](../funcoes/F00531.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [addCoins — start/dados/src/funcs/pokemon/core/trainer.js:59](../funcoes/F00618.md)
- [addTrainerExp — start/dados/src/funcs/pokemon/core/trainer.js:82](../funcoes/F00620.md)
- [check — start/dados/src/funcs/pokemon/economy/achievements.js:115](../funcoes/F00651.md)
- [getDailyQuests — start/dados/src/funcs/pokemon/economy/achievements.js:198](../funcoes/F00652.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [getPokemonSpecies — start/dados/src/funcs/pokemon/core/pokeapi.js:474](../funcoes/F00558.md)
- [getEvolutionChain — start/dados/src/funcs/pokemon/core/pokeapi.js:502](../funcoes/F00559.md)
- [findEvolutions — start/dados/src/funcs/pokemon/core/evolution.js:108](../funcoes/F00528.md)
- [checkSingleEvolution — start/dados/src/funcs/pokemon/core/evolution.js:132](../funcoes/F00529.md)
- [calcStat — start/dados/src/funcs/pokemon/core/pokeapi.js:975](../funcoes/F00566.md)
- [addMove — start/dados/src/funcs/pokemon/core/trainer.js:668](../funcoes/F00645.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [calculateTrainerLevel — start/dados/src/funcs/pokemon/core/trainer.js:101](../funcoes/F00621.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)


# C0652 — !pkdaily

---
**Comando(s):** `!pkdaily` / `!pkdiario` / `!pk daily` / `!pokemon daily` / `!pk pkdaily` / `!pokemon pkdaily` / `!pk diario` / `!pokemon diario` / `!pk pkdiario` / `!pokemon pkdiario`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdDaily — [start/dados/src/funcs/pokemon/commands/handler.js:2449](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2449>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2463 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '🎁 RECOMPENSA DIÁRIA', result.message, 'Diário de Recompensas', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 2450:
````javascript
result = claimDaily(userId, groupId)
````

Linha 2457:
````javascript
buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎒 INVENTÁRIO', id: `${prefix}pk inv` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🛒 POKÉSHOP', id: `${prefix}pk shop` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) }
  ]
````


### Retorno de cmdDaily — [start/dados/src/funcs/pokemon/commands/handler.js:2449](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2449>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdDaily:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '🎁 RECOMPENSA DIÁRIA', result.message, 'Diário de Recompensas', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:346](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:346>) até linha 348.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'daily':
      case 'diario':
        return await cmdDaily(sock, msg, userId, groupId, prefix);
````

### Funções vinculadas

- [cmdDaily — start/dados/src/funcs/pokemon/commands/handler.js:2449](../funcoes/F00438.md)
- [claimDaily — start/dados/src/funcs/pokemon/economy/shop.js:118](../funcoes/F00667.md)
- [checkAchievements — start/dados/src/funcs/pokemon/economy/achievements.js:109](../funcoes/F00650.md)
- [updateQuestProgress — start/dados/src/funcs/pokemon/economy/achievements.js:220](../funcoes/F00653.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [addCoins — start/dados/src/funcs/pokemon/core/trainer.js:59](../funcoes/F00618.md)
- [addLog — start/dados/src/funcs/pokemon/core/logger.js:25](../funcoes/F00545.md)
- [addTrainerExp — start/dados/src/funcs/pokemon/core/trainer.js:82](../funcoes/F00620.md)
- [check — start/dados/src/funcs/pokemon/economy/achievements.js:115](../funcoes/F00651.md)
- [getDailyQuests — start/dados/src/funcs/pokemon/economy/achievements.js:198](../funcoes/F00652.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [calculateTrainerLevel — start/dados/src/funcs/pokemon/core/trainer.js:101](../funcoes/F00621.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)


# C0653 — !pkshop

---
**Comando(s):** `!pkshop` / `!pkloja` / `!pk shop` / `!pokemon shop` / `!pk pkshop` / `!pokemon pkshop` / `!pk loja` / `!pokemon loja` / `!pk pkloja` / `!pokemon pkloja`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### sendInteractiveShopMenu — [start/dados/src/funcs/pokemon/commands/handler.js:2466](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2466>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2553 — `sendMessage`:

````javascript
sock.sendMessage(msg.key.remoteJid, { interactiveMessage }, { quoted: msg })
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2557 — `reply`:

````javascript
reply(sock, msg, fallbackText)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 2467:
````javascript
trainer = getOrCreateTrainer(userId, groupId)
````

Linha 2468:
````javascript
coins = (trainer.pokecoins || 0).toLocaleString()
````

Linha 2470:
````javascript
ballRows = [
    { title: '🔴 Poké Ball', description: 'Preço: 200 💰 | Taxa 1.0x', id: `${prefix}pkcomprar pokeball 1` },
    { title: '🔵 Great Ball', description: 'Preço: 600 💰 | Taxa 1.5x', id: `${prefix}pkcomprar greatball 1` },
    { title: '🟡 Ultra Ball', description: 'Preço: 1.200 💰 | Taxa 2.0x', id: `${prefix}pkcomprar ultraball 1` },
    { title: '⚡ Quick Ball', description: 'Preço: 1.000 💰 | Taxa 5.0x 1º turno', id: `${prefix}pkcomprar quickball 1` },
    { title: '🌙 Dusk Ball', description: 'Preço: 1.000 💰 | Taxa 3.5x à noite', id: `${prefix}pkcomprar duskball 1` },
    { title: '✨ Luxury Ball', description: 'Preço: 1.000 💰 | +Amizade ao capturar', id: `${prefix}pkcomprar luxuryball 1` }
  ]
````

Linha 2479:
````javascript
berryRows = [
    { title: '🍓 Razz Berry', description: 'Preço: 150 💰 | +20% taxa de captura', id: `${prefix}pkcomprar razz 1` },
    { title: '🌟 Golden Razz', description: 'Preço: 1.500 💰 | +50% taxa de captura', id: `${prefix}pkcomprar golden_razz 1` },
    { title: '🍌 Nanab Berry', description: 'Preço: 100 💰 | Acalma o Pokémon', id: `${prefix}pkcomprar nanab 1` },
    { title: '🍍 Pinap Berry', description: 'Preço: 200 💰 | Dobra XP de captura', id: `${prefix}pkcomprar pinap 1` },
    { title: '🥈 Silver Pinap', description: 'Preço: 1.000 💰 | Captura + XP triplo', id: `${prefix}pkcomprar silver_pinap 1` }
  ]
````

Linha 2487:
````javascript
stoneRows = [
    { title: '🔥 Fire Stone', description: 'Preço: 3.000 💰 | Evolui Pokémon de Fogo', id: `${prefix}pkcomprar fire_stone 1` },
    { title: '💧 Water Stone', description: 'Preço: 3.000 💰 | Evolui Pokémon de Água', id: `${prefix}pkcomprar water_stone 1` },
    { title: '⚡ Thunder Stone', description: 'Preço: 3.000 💰 | Evolui Pokémon Elétrico', id: `${prefix}pkcomprar thunder_stone 1` },
    { title: '🌿 Leaf Stone', description: 'Preço: 3.000 💰 | Evolui Pokémon de Planta', id: `${prefix}pkcomprar leaf_stone 1` },
    { title: '🌙 Moon Stone', description: 'Preço: 3.000 💰 | Evolui certos Pokémon', id: `${prefix}pkcomprar moon_stone 1` },
    { title: '☀️ Sun Stone', description: 'Preço: 3.000 💰 | Evolui certos Pokémon', id: `${prefix}pkcomprar sun_stone 1` },
    { title: '❄️ Ice Stone', description: 'Preço: 3.000 💰 | Evolui Pokémon de Gelo', id: `${prefix}pkcomprar ice_stone 1` },
    { title: '🌅 Dawn Stone', description: 'Preço: 5.000 💰 | Evolui Pokémon específicos', id: `${prefix}pkcomprar dawn_stone 1` },
    { title: '🌆 Dusk Stone', description: 'Preço: 5.000 💰 | Evolui Pokémon específicos', id: `${prefix}pkcomprar dusk_stone 1` },
    { title: '✨ Shiny Stone', description: 'Preço: 5.000 💰 | Evolui Pokémon específicos', id: `${prefix}pkcomprar shiny_stone 1` }
  ]
````

Linha 2500:
````javascript
medicineRows = [
    { title: '🧪 Potion', description: 'Preço: 300 💰 | Cura 20 HP', id: `${prefix}pkcomprar potion 1` },
    { title: '🧪 Super Potion', description: 'Preço: 700 💰 | Cura 60 HP', id: `${prefix}pkcomprar super_potion 1` },
    { title: '🧪 Hyper Potion', description: 'Preço: 1.200 💰 | Cura 120 HP', id: `${prefix}pkcomprar hyper_potion 1` },
    { title: '🧪 Max Potion', description: 'Preço: 2.500 💰 | Cura HP total', id: `${prefix}pkcomprar max_potion 1` },
    { title: '💊 Full Restore', description: 'Preço: 3.000 💰 | Cura HP total e status', id: `${prefix}pkcomprar full_restore 1` },
    { title: '💫 Revive', description: 'Preço: 1.500 💰 | Revive com 50% HP', id: `${prefix}pkcomprar revive 1` },
    { title: '⭐ Max Revive', description: 'Preço: 4.000 💰 | Revive com 100% HP', id: `${prefix}pkcomprar max_revive 1` }
  ]
````

Linha 2510:
````javascript
specialRows = [
    { title: '📦 Lootbox Comum', description: 'Preço: 500 💰 | Moedas e Pokébolas', id: `${prefix}pkcomprar lootbox_common 1` },
    { title: '💎 Lootbox Rara', description: 'Preço: 2.000 💰 | Prêmios valiosos', id: `${prefix}pkcomprar lootbox_rare 1` },
    { title: '🌟 Lootbox Lendária', description: 'Preço: 8.000 💰 | Prêmios épicos e raros', id: `${prefix}pkcomprar lootbox_legendary 1` },
    { title: '🥚 Lucky Egg', description: 'Preço: 8.000 💰 | Dobra XP ganho', id: `${prefix}pkcomprar lucky_egg 1` }
  ]
````

Linha 2517:
````javascript
sections = [
    { title: '🔴 POKÉBOLAS', rows: ballRows },
    { title: '🍓 BERRIES', rows: berryRows },
    { title: '🪨 PEDRAS EVOLUTIVAS', rows: stoneRows },
    { title: '💊 MEDICINA & CURA', rows: medicineRows },
    { title: '📦 LOOTBOXES & ESPECIAIS', rows: specialRows }
  ]
````

Linha 2525:
````javascript
buttons = [
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '🛒 ABRIR CATÁLOGO DA LOJA',
        sections
      })
    }
  ]
````

Linha 2535:
````javascript
text = `🏪 *_\`POKÉMON SHOP MMORPG\`_* 🏪\n\n` +
    `💰 *SEU SALDO ATUAL:* *${coins} PokéCoins*\n\n` +
    `🛒 Selecione no botão abaixo o item que você deseja comprar:`
````

Linha 2539:
````javascript
interactiveMessage = {
    header: {
      title: null,
      hasMediaAttachment: false
    },
    body: { text },
    footer: { text: `Seu saldo atualiza a cada compra | ${coins} 💰` },
    nativeFlowMessage: {
      buttons,
      messageVersion: 1
    }
  }
````

Linha 2556:
````javascript
fallbackText = formatShopMenu(prefix, trainer.pokecoins)
````


### Retorno de cmdShop — [start/dados/src/funcs/pokemon/commands/handler.js:2561](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2561>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função sendInteractiveShopMenu:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sections: sections (linha 2530)

nativeFlowMessage: {
      buttons,
      messageVersion: 1
    } (linha 2546)

buttons: buttons (linha 2547)

interactiveMessage: interactiveMessage (linha 2553)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:350](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:350>) até linha 352.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'shop':
      case 'loja':
        return await cmdShop(sock, msg, userId, groupId, prefix);
````

### Funções vinculadas

- [cmdShop — start/dados/src/funcs/pokemon/commands/handler.js:2561](../funcoes/F00440.md)
- [sendInteractiveShopMenu — start/dados/src/funcs/pokemon/commands/handler.js:2466](../funcoes/F00439.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [formatShopMenu — start/dados/src/funcs/pokemon/economy/shop.js:443](../funcoes/F00671.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)


# C0654 — !pkcomprar

---
**Comando(s):** `!pkcomprar` / `!pkbuy` / `!pkpkcomprar` / `!pkpkbuy` / `!pk comprar` / `!pokemon comprar` / `!pk pkcomprar` / `!pokemon pkcomprar` / `!pk buy` / `!pokemon buy` / `!pk pkbuy` / `!pokemon pkbuy` / `!pk pkpkcomprar` / `!pokemon pkpkcomprar` / `!pk pkpkbuy` / `!pokemon pkpkbuy`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdBuy — [start/dados/src/funcs/pokemon/commands/handler.js:2565](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2565>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2574 — `reply`:

````javascript
reply(sock, msg, result.message)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 2566:
````javascript
itemKey = args[0]?.toLowerCase()
````

Linha 2567:
````javascript
quantity = parseInt(args[1]) || 1
````

Linha 2573:
````javascript
result = buyItem(userId, groupId, itemKey, quantity)
````


#### sendInteractiveShopMenu — [start/dados/src/funcs/pokemon/commands/handler.js:2466](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2466>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2553 — `sendMessage`:

````javascript
sock.sendMessage(msg.key.remoteJid, { interactiveMessage }, { quoted: msg })
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2557 — `reply`:

````javascript
reply(sock, msg, fallbackText)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 2467:
````javascript
trainer = getOrCreateTrainer(userId, groupId)
````

Linha 2468:
````javascript
coins = (trainer.pokecoins || 0).toLocaleString()
````

Linha 2470:
````javascript
ballRows = [
    { title: '🔴 Poké Ball', description: 'Preço: 200 💰 | Taxa 1.0x', id: `${prefix}pkcomprar pokeball 1` },
    { title: '🔵 Great Ball', description: 'Preço: 600 💰 | Taxa 1.5x', id: `${prefix}pkcomprar greatball 1` },
    { title: '🟡 Ultra Ball', description: 'Preço: 1.200 💰 | Taxa 2.0x', id: `${prefix}pkcomprar ultraball 1` },
    { title: '⚡ Quick Ball', description: 'Preço: 1.000 💰 | Taxa 5.0x 1º turno', id: `${prefix}pkcomprar quickball 1` },
    { title: '🌙 Dusk Ball', description: 'Preço: 1.000 💰 | Taxa 3.5x à noite', id: `${prefix}pkcomprar duskball 1` },
    { title: '✨ Luxury Ball', description: 'Preço: 1.000 💰 | +Amizade ao capturar', id: `${prefix}pkcomprar luxuryball 1` }
  ]
````

Linha 2479:
````javascript
berryRows = [
    { title: '🍓 Razz Berry', description: 'Preço: 150 💰 | +20% taxa de captura', id: `${prefix}pkcomprar razz 1` },
    { title: '🌟 Golden Razz', description: 'Preço: 1.500 💰 | +50% taxa de captura', id: `${prefix}pkcomprar golden_razz 1` },
    { title: '🍌 Nanab Berry', description: 'Preço: 100 💰 | Acalma o Pokémon', id: `${prefix}pkcomprar nanab 1` },
    { title: '🍍 Pinap Berry', description: 'Preço: 200 💰 | Dobra XP de captura', id: `${prefix}pkcomprar pinap 1` },
    { title: '🥈 Silver Pinap', description: 'Preço: 1.000 💰 | Captura + XP triplo', id: `${prefix}pkcomprar silver_pinap 1` }
  ]
````

Linha 2487:
````javascript
stoneRows = [
    { title: '🔥 Fire Stone', description: 'Preço: 3.000 💰 | Evolui Pokémon de Fogo', id: `${prefix}pkcomprar fire_stone 1` },
    { title: '💧 Water Stone', description: 'Preço: 3.000 💰 | Evolui Pokémon de Água', id: `${prefix}pkcomprar water_stone 1` },
    { title: '⚡ Thunder Stone', description: 'Preço: 3.000 💰 | Evolui Pokémon Elétrico', id: `${prefix}pkcomprar thunder_stone 1` },
    { title: '🌿 Leaf Stone', description: 'Preço: 3.000 💰 | Evolui Pokémon de Planta', id: `${prefix}pkcomprar leaf_stone 1` },
    { title: '🌙 Moon Stone', description: 'Preço: 3.000 💰 | Evolui certos Pokémon', id: `${prefix}pkcomprar moon_stone 1` },
    { title: '☀️ Sun Stone', description: 'Preço: 3.000 💰 | Evolui certos Pokémon', id: `${prefix}pkcomprar sun_stone 1` },
    { title: '❄️ Ice Stone', description: 'Preço: 3.000 💰 | Evolui Pokémon de Gelo', id: `${prefix}pkcomprar ice_stone 1` },
    { title: '🌅 Dawn Stone', description: 'Preço: 5.000 💰 | Evolui Pokémon específicos', id: `${prefix}pkcomprar dawn_stone 1` },
    { title: '🌆 Dusk Stone', description: 'Preço: 5.000 💰 | Evolui Pokémon específicos', id: `${prefix}pkcomprar dusk_stone 1` },
    { title: '✨ Shiny Stone', description: 'Preço: 5.000 💰 | Evolui Pokémon específicos', id: `${prefix}pkcomprar shiny_stone 1` }
  ]
````

Linha 2500:
````javascript
medicineRows = [
    { title: '🧪 Potion', description: 'Preço: 300 💰 | Cura 20 HP', id: `${prefix}pkcomprar potion 1` },
    { title: '🧪 Super Potion', description: 'Preço: 700 💰 | Cura 60 HP', id: `${prefix}pkcomprar super_potion 1` },
    { title: '🧪 Hyper Potion', description: 'Preço: 1.200 💰 | Cura 120 HP', id: `${prefix}pkcomprar hyper_potion 1` },
    { title: '🧪 Max Potion', description: 'Preço: 2.500 💰 | Cura HP total', id: `${prefix}pkcomprar max_potion 1` },
    { title: '💊 Full Restore', description: 'Preço: 3.000 💰 | Cura HP total e status', id: `${prefix}pkcomprar full_restore 1` },
    { title: '💫 Revive', description: 'Preço: 1.500 💰 | Revive com 50% HP', id: `${prefix}pkcomprar revive 1` },
    { title: '⭐ Max Revive', description: 'Preço: 4.000 💰 | Revive com 100% HP', id: `${prefix}pkcomprar max_revive 1` }
  ]
````

Linha 2510:
````javascript
specialRows = [
    { title: '📦 Lootbox Comum', description: 'Preço: 500 💰 | Moedas e Pokébolas', id: `${prefix}pkcomprar lootbox_common 1` },
    { title: '💎 Lootbox Rara', description: 'Preço: 2.000 💰 | Prêmios valiosos', id: `${prefix}pkcomprar lootbox_rare 1` },
    { title: '🌟 Lootbox Lendária', description: 'Preço: 8.000 💰 | Prêmios épicos e raros', id: `${prefix}pkcomprar lootbox_legendary 1` },
    { title: '🥚 Lucky Egg', description: 'Preço: 8.000 💰 | Dobra XP ganho', id: `${prefix}pkcomprar lucky_egg 1` }
  ]
````

Linha 2517:
````javascript
sections = [
    { title: '🔴 POKÉBOLAS', rows: ballRows },
    { title: '🍓 BERRIES', rows: berryRows },
    { title: '🪨 PEDRAS EVOLUTIVAS', rows: stoneRows },
    { title: '💊 MEDICINA & CURA', rows: medicineRows },
    { title: '📦 LOOTBOXES & ESPECIAIS', rows: specialRows }
  ]
````

Linha 2525:
````javascript
buttons = [
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '🛒 ABRIR CATÁLOGO DA LOJA',
        sections
      })
    }
  ]
````

Linha 2535:
````javascript
text = `🏪 *_\`POKÉMON SHOP MMORPG\`_* 🏪\n\n` +
    `💰 *SEU SALDO ATUAL:* *${coins} PokéCoins*\n\n` +
    `🛒 Selecione no botão abaixo o item que você deseja comprar:`
````

Linha 2539:
````javascript
interactiveMessage = {
    header: {
      title: null,
      hasMediaAttachment: false
    },
    body: { text },
    footer: { text: `Seu saldo atualiza a cada compra | ${coins} 💰` },
    nativeFlowMessage: {
      buttons,
      messageVersion: 1
    }
  }
````

Linha 2556:
````javascript
fallbackText = formatShopMenu(prefix, trainer.pokecoins)
````


### Retorno de cmdBuy — [start/dados/src/funcs/pokemon/commands/handler.js:2565](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2565>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdBuy:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveShopMenu(sock, msg, userId, groupId, prefix)

sendInteractiveShopMenu(sock, msg, userId, groupId, prefix)
````


Função sendInteractiveShopMenu:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sections: sections (linha 2530)

nativeFlowMessage: {
      buttons,
      messageVersion: 1
    } (linha 2546)

buttons: buttons (linha 2547)

interactiveMessage: interactiveMessage (linha 2553)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:354](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:354>) até linha 358.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'comprar':
      case 'buy':
      case 'pkcomprar':
      case 'pkbuy':
        return await cmdBuy(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdBuy — start/dados/src/funcs/pokemon/commands/handler.js:2565](../funcoes/F00441.md)
- [sendInteractiveShopMenu — start/dados/src/funcs/pokemon/commands/handler.js:2466](../funcoes/F00439.md)
- [buyItem — start/dados/src/funcs/pokemon/economy/shop.js:79](../funcoes/F00666.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [formatShopMenu — start/dados/src/funcs/pokemon/economy/shop.js:443](../funcoes/F00671.md)
- [removeCoins — start/dados/src/funcs/pokemon/core/trainer.js:70](../funcoes/F00619.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [addLog — start/dados/src/funcs/pokemon/core/logger.js:25](../funcoes/F00545.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)


# C0655 — !pkinventario

---
**Comando(s):** `!pkinventario` / `!pkinv` / `!pk inventario` / `!pokemon inventario` / `!pk pkinventario` / `!pokemon pkinventario` / `!pk inv` / `!pokemon inv` / `!pk pkinv` / `!pokemon pkinv`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdInventory — [start/dados/src/funcs/pokemon/commands/handler.js:2581](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2581>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2619 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Seus itens guardados', buttons, msg, imgBuffer)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 2582:
````javascript
inventory = getInventory(userId, groupId)
````

Linha 2583:
````javascript
trainer = getOrCreateTrainer(userId, groupId)
````

Linha 2585:
````javascript
text = `🎒 *_\`INVENTÁRIO DO TREINADOR\`_* 🎒\n\n💰 PokéCoins: *${(trainer.pokecoins || 0).toLocaleString()}*\n\n`
````

Linha 2587:
````javascript
categoryNames = {
    balls: '🔴 Pokébolas', berries: '🍓 Berries', stones: '🪨 Pedras',
    medicine: '💊 Medicina', special: '⭐ Especiais', lootbox: '📦 Lootboxes'
  }
````

Linha 2596:
````javascript
text += `*${categoryNames[cat] || cat}:*\n`
````

Linha 2598:
````javascript
text += `  ${item.emoji} ${item.name}: *${item.quantity}x*\n`
````

Linha 2600:
````javascript
text += '\n'
````

Linha 2604:
````javascript
text += `_Inventário vazio! Use ${prefix}shop para comprar itens._`
````

Linha 2606:
````javascript
imgBuffer = null
````

Linha 2608:
````javascript
imgBuffer = await generateInventoryCard(trainer, inventory)
````

Linha 2613:
````javascript
buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎁 DAILY', id: `${prefix}pk daily` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 LOOTBOX', id: `${prefix}pk lootbox` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🛒 POKÉSHOP', id: `${prefix}pk shop` }) }
  ]
````


### Retorno de cmdInventory — [start/dados/src/funcs/pokemon/commands/handler.js:2581](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2581>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdInventory:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
generateInventoryCard(trainer, inventory)

sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Seus itens guardados', buttons, msg, imgBuffer)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:360](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:360>) até linha 362.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'inventario':
      case 'inv':
        return await cmdInventory(sock, msg, userId, groupId, prefix);
````

### Funções vinculadas

- [cmdInventory — start/dados/src/funcs/pokemon/commands/handler.js:2581](../funcoes/F00442.md)
- [getInventory — start/dados/src/funcs/pokemon/economy/shop.js:416](../funcoes/F00670.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [generateInventoryCard — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:1894](../funcoes/F00392.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [drawTrainerBackground — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:38](../funcoes/F00374.md)
- [drawTrainerBorder — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:57](../funcoes/F00375.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [getEquippedCosmetics — start/dados/src/funcs/pokemon/core/cosmetics.js:228](../funcoes/F00509.md)
- [getCosmeticCanvasImage — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:24](../funcoes/F00373.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getTrainerCosmetics — start/dados/src/funcs/pokemon/core/cosmetics.js:100](../funcoes/F00504.md)
- [getCosmetic — start/dados/src/funcs/pokemon/core/cosmetics.js:90](../funcoes/F00503.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
- [getCosmeticRegistry — start/dados/src/funcs/pokemon/core/cosmetics.js:50](../funcoes/F00502.md)
- [getCosmeticsDir — start/dados/src/funcs/pokemon/core/cosmetics.js:17](../funcoes/F00501.md)


# C0656 — !lootbox

---
**Comando(s):** `!lootbox` / `!pklootbox` / `!pk lootbox` / `!pokemon lootbox` / `!pk pklootbox` / `!pokemon pklootbox`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdLootbox — [start/dados/src/funcs/pokemon/commands/handler.js:2622](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2622>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2646 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '📦 CAIXAS DE SUPRIMENTOS', 'Escolha qual Lootbox deseja abrir nos botões abaixo:', 'Lootbox System', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2659 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, result.message, 'Lootbox Recompensa', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 2624:
````javascript
lootboxRows = [
      { title: '✨ Abrir TODAS as Lootboxes', description: 'Abrir todas as caixas do inventário de uma só vez', id: `${prefix}pk lootbox todas` },
      { title: '📦 Common Lootbox (1x)', description: 'Abrir 1 caixa de suprimentos comum', id: `${prefix}pk lootbox common` },
      { title: '📦 Abrir Todas as Comuns', description: 'Abrir todas as caixas comuns do inventário', id: `${prefix}pk lootbox common todas` },
      { title: '🔷 Rare Lootbox (1x)', description: 'Abrir 1 caixa de suprimentos rara', id: `${prefix}pk lootbox rare` },
      { title: '🔷 Abrir Todas as Raras', description: 'Abrir todas as caixas raras do inventário', id: `${prefix}pk lootbox rare todas` },
      { title: '💜 Epic Lootbox (1x)', description: 'Abrir 1 caixa de suprimentos épica', id: `${prefix}pk lootbox epic` },
      { title: '💜 Abrir Todas as Épicas', description: 'Abrir todas as caixas épicas do inventário', id: `${prefix}pk lootbox epic todas` },
      { title: '👑 Legendary Lootbox (1x)', description: 'Abrir 1 caixa de suprimentos lendária', id: `${prefix}pk lootbox legendary` },
      { title: '👑 Abrir Todas as Lendárias', description: 'Abrir todas as caixas lendárias do inventário', id: `${prefix}pk lootbox legendary todas` }
    ]
````

Linha 2635:
````javascript
buttons = [
      {
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '📦 ABRIR LOOTBOX',
          sections: [{ title: 'Selecione o Tier / Opção em Massa', rows: lootboxRows }]
        })
      },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '✨ ABRIR TODAS', id: `${prefix}pk lootbox todas` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎒 INVENTÁRIO', id: `${prefix}pk inv` }) }
    ]
````

Linha 2649:
````javascript
tier = args[0].toLowerCase()
````

Linha 2650:
````javascript
quantityArg = args[1] || '1'
````

Linha 2651:
````javascript
result = await openLootbox(userId, groupId, tier, quantityArg)
````

Linha 2653:
````javascript
buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '✨ ABRIR TODAS', id: `${prefix}pk lootbox todas` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 ABRIR OUTRA', id: `${prefix}pk lootbox` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎒 INVENTÁRIO', id: `${prefix}pk inv` }) }
  ]
````


### Retorno de cmdLootbox — [start/dados/src/funcs/pokemon/commands/handler.js:2622](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2622>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdLootbox:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sections: [{ title: 'Selecione o Tier / Opção em Massa', rows: lootboxRows }] (linha 2640)

sendInteractiveMessage(sock, msg.key.remoteJid, '📦 CAIXAS DE SUPRIMENTOS', 'Escolha qual Lootbox deseja abrir nos botões abaixo:', 'Lootbox System', buttons, msg)

sendInteractiveMessage(sock, msg.key.remoteJid, null, result.message, 'Lootbox Recompensa', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:364](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:364>) até linha 365.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'lootbox':
        return await cmdLootbox(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdLootbox — start/dados/src/funcs/pokemon/commands/handler.js:2622](../funcoes/F00443.md)
- [openLootbox — start/dados/src/funcs/pokemon/economy/shop.js:166](../funcoes/F00668.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [generateLootboxRewards — start/dados/src/funcs/pokemon/economy/shop.js:347](../funcoes/F00669.md)
- [addCoins — start/dados/src/funcs/pokemon/core/trainer.js:59](../funcoes/F00618.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)


# C0657 — !pkmercado

---
**Comando(s):** `!pkmercado` / `!pkmarket` / `!pk mercado` / `!pokemon mercado` / `!pk pkmercado` / `!pokemon pkmercado` / `!pk market` / `!pokemon market` / `!pk pkmarket` / `!pokemon pkmarket`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdMarket — [start/dados/src/funcs/pokemon/commands/handler.js:2809](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2809>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2830 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, 'Escolha uma opção de busca ou venda no mercado nos botões abaixo:', 'Mercado Global', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2854 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `Você não possui nenhum anúncio ativo no mercado!\n\nUse o botão abaixo ou *${prefix}vender* para anunciar um Pokémon.`, 'Mercado Global', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2882 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Seus Anúncios no Mercado', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2896 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `Nenhum anúncio encontrado para este filtro!\n\nUse o botão abaixo ou *${prefix}vender* para criar um anúncio.`, 'Mercado Global', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2945 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Anúncios Ativos', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 2811:
````javascript
marketRows = [
      { title: '🛒 Ver Todos os Anúncios', description: 'Listar Pokémon à venda por treinadores', id: `${prefix}pk mercado todos` },
      { title: '🏷️ Vender um Pokémon', description: 'Escolher um Pokémon para anunciar à venda', id: `${prefix}pk vender` },
      { title: '✨ Ver Pokémon Shinies', description: 'Filtrar apenas Pokémon Shinies à venda', id: `${prefix}pk mercado shiny` },
      { title: '🔨 Ver Leilões Ativos', description: 'Filtrar anúncios em formato de leilão', id: `${prefix}pk mercado leilao` },
      { title: '📦 Meus Anúncios', description: 'Ver e gerenciar seus anúncios ativos', id: `${prefix}pk mercado meus` }
    ]
````

Linha 2818:
````javascript
buttons = [
      {
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '🏪 OPÇÕES DO MERCADO',
          sections: [{ title: 'Filtros e Ações do Mercado', rows: marketRows }]
        })
      },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏷️ VENDER POKÉMON', id: `${prefix}pk vender` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 MEUS ANÚNCIOS', id: `${prefix}pk mercado meus` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🛒 LOJA OFICIAL', id: `${prefix}pk shop` }) }
    ]
````

Linha 2840:
````javascript
db = getDB()
````

Linha 2841:
````javascript
myListings = db.prepare(`
      SELECT ml.*, p.species_name, p.level, p.is_shiny, p.rarity
      FROM market_listings ml
      LEFT JOIN pokemon p ON ml.pokemon_id = p.id
      WHERE ml.seller_id = ? AND ml.status = ?
      ORDER BY ml.created_at DESC
    `).all(userId, 'active')
````

Linha 2850:
````javascript
buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏷️ VENDER POKÉMON', id: `${prefix}pk vender` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 VER MERCADO', id: `${prefix}pk mercado` }) }
      ]
````

Linha 2857:
````javascript
text = `📦 *_\`SEUS ANÚNCIOS ATIVOS\`_* 📦 (${myListings.length}/10)\n\n`
````

Linha 2858:
````javascript
cancelRows = []
````

Linha 2860:
````javascript
text += formatMarketListing(listing) + '\n'
````

Linha 2868:
````javascript
text += `\n💡 Toque no botão abaixo para cancelar qualquer um dos seus anúncios:`
````

Linha 2870:
````javascript
buttons = [
      {
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '❌ CANCELAR ANÚNCIO',
          sections: [{ title: 'Seus Anúncios Ativos', rows: cancelRows }]
        })
      },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏷️ VENDER NOVO', id: `${prefix}pk vender` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 VER MERCADO', id: `${prefix}pk mercado` }) }
    ]
````

Linha 2885:
````javascript
filter = {}
````

Linha 2889:
````javascript
listings = getMarketListings(groupId, filter)
````

Linha 2892:
````javascript
buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏷️ VENDER POKÉMON', id: `${prefix}pk vender` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 MENU DO MERCADO', id: `${prefix}pk mercado` }) }
    ]
````

Linha 2899:
````javascript
text = `🏪 *_\`MERCADO POKÉMON\`_* 🏪 (${listings.length} anúncios)\n\n`
````

Linha 2904:
````javascript
text += formatMarketListing(listing) + '\n'
````

Linha 2924:
````javascript
text += `\n💡 Selecione no botão abaixo para comprar ou dar lances com 1 toque!`
````

Linha 2926:
````javascript
sections = []
````

Linha 2930:
````javascript
buttons = []
````


#### sendSellPokemonMenu — [start/dados/src/funcs/pokemon/commands/handler.js:2662](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2662>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2672 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `❌ Você já atingiu o limite de 10 anúncios ativos no mercado!\n\nCancele um anúncio com *${prefix}pk mercado meus* antes de anunciar um novo Pokémon.`, 'Mercado Global', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2684 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, '❌ Você não possui Pokémon disponíveis no seu time ou box para anunciar!', 'Mercado Global', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2729 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Escolha o Pokémon que deseja anunciar', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 2663:
````javascript
db = getDB()
````

Linha 2664:
````javascript
activeListings = db.prepare('SELECT COUNT(*) as c FROM market_listings WHERE seller_id = ? AND status = ?')
    .get(userId, 'active')?.c || 0
````

Linha 2668:
````javascript
buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 MEUS ANÚNCIOS', id: `${prefix}pk mercado meus` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 VER MERCADO', id: `${prefix}pk mercado` }) }
    ]
````

Linha 2681:
````javascript
buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 VER MERCADO', id: `${prefix}pk mercado` }) }
    ]
````

Linha 2709:
````javascript
sections = []
````

Linha 2713:
````javascript
buttons = [
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '🏷️ SELECIONAR POKÉMON PARA VENDER',
        sections
      })
    },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 MEUS ANÚNCIOS', id: `${prefix}pk mercado meus` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 VER MERCADO', id: `${prefix}pk mercado` }) }
  ]
````

Linha 2725:
````javascript
text = `🏷️ *_\`VENDA DE POKÉMON\`_* 🏷️\n\n` +
    `📊 Anúncios ativos: *${activeListings}/10*\n\n` +
    `Selecione no botão abaixo qual Pokémon você deseja colocar à venda no mercado global:`
````


### Retorno de cmdMarket — [start/dados/src/funcs/pokemon/commands/handler.js:2809](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2809>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdMarket:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sections: [{ title: 'Filtros e Ações do Mercado', rows: marketRows }] (linha 2823)

sendInteractiveMessage(sock, msg.key.remoteJid, null, 'Escolha uma opção de busca ou venda no mercado nos botões abaixo:', 'Mercado Global', buttons, msg)

sendInteractiveMessage(sock, msg.key.remoteJid, null, `Você não possui nenhum anúncio ativo no mercado!\n\nUse o botão abaixo ou *${prefix}vender* para anunciar um Pokémon.`, 'Mercado Global', buttons, msg)

sections: [{ title: 'Seus Anúncios Ativos', rows: cancelRows }] (linha 2875)

sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Seus Anúncios no Mercado', buttons, msg)

sendInteractiveMessage(sock, msg.key.remoteJid, null, `Nenhum anúncio encontrado para este filtro!\n\nUse o botão abaixo ou *${prefix}vender* para criar um anúncio.`, 'Mercado Global', buttons, msg)

sections: sections (linha 2936)

sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Anúncios Ativos', buttons, msg)
````


Função sendSellPokemonMenu:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `❌ Você já atingiu o limite de 10 anúncios ativos no mercado!\n\nCancele um anúncio com *${prefix}pk mercado meus* antes de anunciar um novo Pokémon.`, 'Mercado Global', buttons, msg)

sendInteractiveMessage(sock, msg.key.remoteJid, null, '❌ Você não possui Pokémon disponíveis no seu time ou box para anunciar!', 'Mercado Global', buttons, msg)

sections: sections (linha 2718)

sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Escolha o Pokémon que deseja anunciar', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:368](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:368>) até linha 370.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mercado':
      case 'market':
        return await cmdMarket(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdMarket — start/dados/src/funcs/pokemon/commands/handler.js:2809](../funcoes/F00446.md)
- [sendSellPokemonMenu — start/dados/src/funcs/pokemon/commands/handler.js:2662](../funcoes/F00444.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [formatMarketListing — start/dados/src/funcs/pokemon/economy/market.js:215](../funcoes/F00663.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [getMarketListings — start/dados/src/funcs/pokemon/economy/market.js:190](../funcoes/F00662.md)
- [getParty — start/dados/src/funcs/pokemon/core/trainer.js:290](../funcoes/F00627.md)
- [getBox — start/dados/src/funcs/pokemon/core/trainer.js:304](../funcoes/F00628.md)
- [getMinPrice — start/dados/src/funcs/pokemon/economy/market.js:226](../funcoes/F00664.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)


# C0658 — !pkvender

---
**Comando(s):** `!pkvender` / `!pksell` / `!pkpkvender` / `!pkpksell` / `!pk vender` / `!pokemon vender` / `!pk pkvender` / `!pokemon pkvender` / `!pk sell` / `!pokemon sell` / `!pk pksell` / `!pokemon pksell` / `!pk pkpkvender` / `!pokemon pkpkvender` / `!pk pkpksell` / `!pokemon pkpksell`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdSell — [start/dados/src/funcs/pokemon/commands/handler.js:2948](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2948>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2960 — `reply`:

````javascript
reply(sock, msg, '❌ Pokémon não encontrado ou não pertence a você!')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2982 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '✅ ANÚNCIO CRIADO', result.message, 'Mercado Pokémon', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2988 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '❌ ERRO AO VENDER', result.message, 'Mercado Pokémon', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 2953:
````javascript
pokemonId = parseInt(args[0])
````

Linha 2967:
````javascript
price = parseInt(args[1])
````

Linha 2972:
````javascript
isAuction = args[2] === 'leilao' || args[2] === 'auction'
````

Linha 2974:
````javascript
result = listPokemon(userId, groupId, pokemonId, price, isAuction)
````

Linha 2977:
````javascript
buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 VER MERCADO', id: `${prefix}pk mercado` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 MEUS ANÚNCIOS', id: `${prefix}pk mercado meus` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏷️ VENDER OUTRO', id: `${prefix}pk vender` }) }
    ]
````

Linha 2984:
````javascript
buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏷️ ALTERAR PREÇO', id: `${prefix}pk vender ${pokemonId}` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 VER MERCADO', id: `${prefix}pk mercado` }) }
    ]
````


#### sendSellPokemonMenu — [start/dados/src/funcs/pokemon/commands/handler.js:2662](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2662>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2672 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `❌ Você já atingiu o limite de 10 anúncios ativos no mercado!\n\nCancele um anúncio com *${prefix}pk mercado meus* antes de anunciar um novo Pokémon.`, 'Mercado Global', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2684 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, '❌ Você não possui Pokémon disponíveis no seu time ou box para anunciar!', 'Mercado Global', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2729 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Escolha o Pokémon que deseja anunciar', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 2663:
````javascript
db = getDB()
````

Linha 2664:
````javascript
activeListings = db.prepare('SELECT COUNT(*) as c FROM market_listings WHERE seller_id = ? AND status = ?')
    .get(userId, 'active')?.c || 0
````

Linha 2668:
````javascript
buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 MEUS ANÚNCIOS', id: `${prefix}pk mercado meus` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 VER MERCADO', id: `${prefix}pk mercado` }) }
    ]
````

Linha 2681:
````javascript
buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 VER MERCADO', id: `${prefix}pk mercado` }) }
    ]
````

Linha 2709:
````javascript
sections = []
````

Linha 2713:
````javascript
buttons = [
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '🏷️ SELECIONAR POKÉMON PARA VENDER',
        sections
      })
    },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 MEUS ANÚNCIOS', id: `${prefix}pk mercado meus` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 VER MERCADO', id: `${prefix}pk mercado` }) }
  ]
````

Linha 2725:
````javascript
text = `🏷️ *_\`VENDA DE POKÉMON\`_* 🏷️\n\n` +
    `📊 Anúncios ativos: *${activeListings}/10*\n\n` +
    `Selecione no botão abaixo qual Pokémon você deseja colocar à venda no mercado global:`
````


#### sendSellPriceMenu — [start/dados/src/funcs/pokemon/commands/handler.js:2732](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2732>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2734 — `reply`:

````javascript
reply(sock, msg, '❌ Pokémon não encontrado ou não pertence a você!')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2742 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '❌ POKÉMON FAVORITO', `*${formatPokemonName(pokemon.species_name)}* está marcado como favorito!\n\nPara vendê-lo, desfavorite-o primeiro.`, 'Venda Bloqueada', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2806 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, `ID: #${pokemon.id} | Min: ${minPrice} 💰`, buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 2738:
````javascript
buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏷️ SELECIONAR OUTRO', id: `${prefix}pk vender` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 VER MERCADO', id: `${prefix}pk mercado` }) }
    ]
````

Linha 2745:
````javascript
minPrice = getMinPrice(pokemon.rarity)
````

Linha 2746:
````javascript
medPrice = Math.round(minPrice * 2.5)
````

Linha 2747:
````javascript
highPrice = Math.round(minPrice * 5)
````

Linha 2748:
````javascript
maxPrice = Math.round(minPrice * 10)
````

Linha 2750:
````javascript
priceRows = [
    {
      header: '🏷️ Preço Mínimo (Mínimo)',
      title: `${minPrice.toLocaleString()} PokéCoins`,
      description: `Valor mínimo permitido para raridade ${pokemon.rarity}`,
      id: `${prefix}pk vender ${pokemon.id} ${minPrice}`
    },
    {
      header: '💵 Preço Recomendado (Médio)',
      title: `${medPrice.toLocaleString()} PokéCoins`,
      description: `Preço justo estimado no mercado`,
      id: `${prefix}pk vender ${pokemon.id} ${medPrice}`
    },
    {
      header: '💎 Preço Premium (Alto)',
      title: `${highPrice.toLocaleString()} PokéCoins`,
      description: `Preço valorizado para Pokémon com bom nível/status`,
      id: `${prefix}pk vender ${pokemon.id} ${highPrice}`
    },
    {
      header: '🚀 Preço Top (Colecionador)',
      title: `${maxPrice.toLocaleString()} PokéCoins`,
      description: `Preço alto para Pokémon raros ou Shinies`,
      id: `${prefix}pk vender ${pokemon.id} ${maxPrice}`
    },
    {
      header: '🔨 Iniciar Leilão de 24h',
      title: `Leilão a partir de ${minPrice.toLocaleString()} 💰`,
      description: `Receba ofertas e lances por 24 horas`,
      id: `${prefix}pk vender ${pokemon.id} ${minPrice} leilao`
    }
  ]
````

Linha 2783:
````javascript
buttons = [
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '💰 OPÇÕES DE PREÇO INTERATIVO',
        sections: [{ title: 'Selecione o Valor de Venda', rows: priceRows }]
      })
    },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: `🏷️ MÍNIMO (${minPrice} 💰)`, id: `${prefix}pk vender ${pokemon.id} ${minPrice}` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: `💵 MÉDIO (${medPrice} 💰)`, id: `${prefix}pk vender ${pokemon.id} ${medPrice}` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🔨 LEILÃO 24H', id: `${prefix}pk vender ${pokemon.id} ${minPrice} leilao` }) }
  ]
````

Linha 2796:
````javascript
pokeName = formatPokemonName(pokemon.species_name)
````

Linha 2797:
````javascript
text = `💰 *_\`DEFINIR PREÇO DE VENDA\`_* 💰\n\n` +
    `📌 *Pokémon:* ${RARITY_EMOJI[pokemon.rarity] || '⚪'} *${pokeName}* ${pokemon.is_shiny ? '✨' : ''}\n` +
    `🆔 *ID:* #${pokemon.id} | ⚔️ *Nível:* ${pokemon.level} | 🌿 *Nature:* ${pokemon.nature}\n` +
    `💰 *Preço Mínimo:* *${minPrice.toLocaleString()} PokéCoins*\n\n` +
    `Escolha uma das opções rápidas de preço nos botões abaixo:\n\n` +
    `💡 *Ou defina um valor específico enviando no chat:*\n` +
    `• *${prefix}vender ${pokemon.id} [valor]* (ex: *${prefix}vender ${pokemon.id} 1500*)\n` +
    `• *${prefix}vender ${pokemon.id} [valor] leilao* (para leilão)`
````


### Retorno de cmdSell — [start/dados/src/funcs/pokemon/commands/handler.js:2948](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2948>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdSell:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '✅ ANÚNCIO CRIADO', result.message, 'Mercado Pokémon', buttons, msg)

sendInteractiveMessage(sock, msg.key.remoteJid, '❌ ERRO AO VENDER', result.message, 'Mercado Pokémon', buttons, msg)
````


Função sendSellPokemonMenu:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `❌ Você já atingiu o limite de 10 anúncios ativos no mercado!\n\nCancele um anúncio com *${prefix}pk mercado meus* antes de anunciar um novo Pokémon.`, 'Mercado Global', buttons, msg)

sendInteractiveMessage(sock, msg.key.remoteJid, null, '❌ Você não possui Pokémon disponíveis no seu time ou box para anunciar!', 'Mercado Global', buttons, msg)

sections: sections (linha 2718)

sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Escolha o Pokémon que deseja anunciar', buttons, msg)
````


Função sendSellPriceMenu:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '❌ POKÉMON FAVORITO', `*${formatPokemonName(pokemon.species_name)}* está marcado como favorito!\n\nPara vendê-lo, desfavorite-o primeiro.`, 'Venda Bloqueada', buttons, msg)

sections: [{ title: 'Selecione o Valor de Venda', rows: priceRows }] (linha 2788)

sendInteractiveMessage(sock, msg.key.remoteJid, null, text, `ID: #${pokemon.id} | Min: ${minPrice} 💰`, buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:372](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:372>) até linha 376.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'vender':
      case 'sell':
      case 'pkvender':
      case 'pksell':
        return await cmdSell(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdSell — start/dados/src/funcs/pokemon/commands/handler.js:2948](../funcoes/F00447.md)
- [sendSellPokemonMenu — start/dados/src/funcs/pokemon/commands/handler.js:2662](../funcoes/F00444.md)
- [getPokemonById — start/dados/src/funcs/pokemon/core/trainer.js:276](../funcoes/F00626.md)
- [sendSellPriceMenu — start/dados/src/funcs/pokemon/commands/handler.js:2732](../funcoes/F00445.md)
- [listPokemon — start/dados/src/funcs/pokemon/economy/market.js:19](../funcoes/F00658.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [getParty — start/dados/src/funcs/pokemon/core/trainer.js:290](../funcoes/F00627.md)
- [getBox — start/dados/src/funcs/pokemon/core/trainer.js:304](../funcoes/F00628.md)
- [getMinPrice — start/dados/src/funcs/pokemon/economy/market.js:226](../funcoes/F00664.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [parsePokemon — start/dados/src/funcs/pokemon/core/trainer.js:508](../funcoes/F00638.md)
- [updatePokemon — start/dados/src/funcs/pokemon/core/trainer.js:390](../funcoes/F00634.md)
- [addLog — start/dados/src/funcs/pokemon/core/logger.js:25](../funcoes/F00545.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [generateMovesForPokemon — start/dados/src/funcs/pokemon/core/trainer.js:652](../funcoes/F00644.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [addMove — start/dados/src/funcs/pokemon/core/trainer.js:668](../funcoes/F00645.md)


# C0659 — !comprarpm

---
**Comando(s):** `!comprarpm` / `!buypm` / `!pkcomprarpm` / `!pkbuypm` / `!pkpkcomprarpm` / `!pkpkbuypm` / `!pk comprarpm` / `!pokemon comprarpm` / `!pk pkcomprarpm` / `!pokemon pkcomprarpm` / `!pk buypm` / `!pokemon buypm` / `!pk pkbuypm` / `!pokemon pkbuypm` / `!pk pkpkcomprarpm` / `!pokemon pkpkcomprarpm` / `!pk pkpkbuypm` / `!pokemon pkpkbuypm`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdBuyMarket — [start/dados/src/funcs/pokemon/commands/handler.js:2992](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2992>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2994 — `reply`:

````javascript
reply(sock, msg, '❌ Use: !comprarpm [ID do anúncio]')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3005 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '🛒 COMPRA DE POKÉMON', result.message, 'Mercado Global', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 2993:
````javascript
listingId = parseInt(args[0])
````

Linha 2996:
````javascript
result = await buyPokemon(userId, groupId, listingId)
````

Linha 2999:
````javascript
buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 VER MERCADO', id: `${prefix}pk mercado` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 VER BOX', id: `${prefix}pk box` }) }
  ]
````


### Retorno de cmdBuyMarket — [start/dados/src/funcs/pokemon/commands/handler.js:2992](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2992>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdBuyMarket:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '🛒 COMPRA DE POKÉMON', result.message, 'Mercado Global', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:378](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:378>) até linha 382.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'comprarpm':
      case 'buypm':
      case 'pkcomprarpm':
      case 'pkbuypm':
        return await cmdBuyMarket(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdBuyMarket — start/dados/src/funcs/pokemon/commands/handler.js:2992](../funcoes/F00448.md)
- [buyPokemon — start/dados/src/funcs/pokemon/economy/market.js:79](../funcoes/F00659.md)
- [checkAchievements — start/dados/src/funcs/pokemon/economy/achievements.js:109](../funcoes/F00650.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [removeCoins — start/dados/src/funcs/pokemon/core/trainer.js:70](../funcoes/F00619.md)
- [getPokemonById — start/dados/src/funcs/pokemon/core/trainer.js:276](../funcoes/F00626.md)
- [addCoins — start/dados/src/funcs/pokemon/core/trainer.js:59](../funcoes/F00618.md)
- [addLog — start/dados/src/funcs/pokemon/core/logger.js:25](../funcoes/F00545.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [addTrainerExp — start/dados/src/funcs/pokemon/core/trainer.js:82](../funcoes/F00620.md)
- [check — start/dados/src/funcs/pokemon/economy/achievements.js:115](../funcoes/F00651.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [parsePokemon — start/dados/src/funcs/pokemon/core/trainer.js:508](../funcoes/F00638.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [calculateTrainerLevel — start/dados/src/funcs/pokemon/core/trainer.js:101](../funcoes/F00621.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [generateMovesForPokemon — start/dados/src/funcs/pokemon/core/trainer.js:652](../funcoes/F00644.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
- [addMove — start/dados/src/funcs/pokemon/core/trainer.js:668](../funcoes/F00645.md)


# C0660 — !lance

---
**Comando(s):** `!lance` / `!bid` / `!pklance` / `!pkbid` / `!pkpklance` / `!pkpkbid` / `!pk lance` / `!pokemon lance` / `!pk pklance` / `!pokemon pklance` / `!pk bid` / `!pokemon bid` / `!pk pkbid` / `!pokemon pkbid` / `!pk pkpklance` / `!pokemon pkpklance` / `!pk pkpkbid` / `!pokemon pkpkbid`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdBid — [start/dados/src/funcs/pokemon/commands/handler.js:3008](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:3008>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3012 — `reply`:

````javascript
reply(sock, msg, '❌ Use: !lance [ID] [valor]')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3021 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '🔨 LANCE EM LEILÃO', result.message, 'Mercado Global', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 3009:
````javascript
listingId = parseInt(args[0])
````

Linha 3010:
````javascript
amount = parseInt(args[1])
````

Linha 3014:
````javascript
result = placeBid(userId, groupId, listingId, amount)
````

Linha 3016:
````javascript
buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 VER MERCADO', id: `${prefix}pk mercado` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🔨 LEILÕES ATIVOS', id: `${prefix}pk mercado leilao` }) }
  ]
````


### Retorno de cmdBid — [start/dados/src/funcs/pokemon/commands/handler.js:3008](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:3008>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdBid:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '🔨 LANCE EM LEILÃO', result.message, 'Mercado Global', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:384](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:384>) até linha 388.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'lance':
      case 'bid':
      case 'pklance':
      case 'pkbid':
        return await cmdBid(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdBid — start/dados/src/funcs/pokemon/commands/handler.js:3008](../funcoes/F00449.md)
- [placeBid — start/dados/src/funcs/pokemon/economy/market.js:125](../funcoes/F00660.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [addCoins — start/dados/src/funcs/pokemon/core/trainer.js:59](../funcoes/F00618.md)
- [removeCoins — start/dados/src/funcs/pokemon/core/trainer.js:70](../funcoes/F00619.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)


# C0661 — !pkcancelar

---
**Comando(s):** `!pkcancelar` / `!pkcancel` / `!pkpkcancelar` / `!pkpkcancel` / `!pk cancelar` / `!pokemon cancelar` / `!pk pkcancelar` / `!pokemon pkcancelar` / `!pk cancel` / `!pokemon cancel` / `!pk pkcancel` / `!pokemon pkcancel` / `!pk pkpkcancelar` / `!pokemon pkpkcancelar` / `!pk pkpkcancel` / `!pokemon pkpkcancel`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdCancelListing — [start/dados/src/funcs/pokemon/commands/handler.js:3024](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:3024>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3026 — `reply`:

````javascript
reply(sock, msg, '❌ Use: !cancelar [ID do anúncio]')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3036 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '❌ CANCELAR ANÚNCIO', result.message, 'Mercado Global', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 3025:
````javascript
listingId = parseInt(args[0])
````

Linha 3028:
````javascript
result = cancelListing(userId, groupId, listingId)
````

Linha 3030:
````javascript
buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 MEUS ANÚNCIOS', id: `${prefix}pk mercado meus` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏷️ VENDER POKÉMON', id: `${prefix}pk vender` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 VER MERCADO', id: `${prefix}pk mercado` }) }
  ]
````


### Retorno de cmdCancelListing — [start/dados/src/funcs/pokemon/commands/handler.js:3024](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:3024>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdCancelListing:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '❌ CANCELAR ANÚNCIO', result.message, 'Mercado Global', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:390](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:390>) até linha 394.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'cancelar':
      case 'cancel':
      case 'pkcancelar':
      case 'pkcancel':
        return await cmdCancelListing(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdCancelListing — start/dados/src/funcs/pokemon/commands/handler.js:3024](../funcoes/F00450.md)
- [cancelListing — start/dados/src/funcs/pokemon/economy/market.js:165](../funcoes/F00661.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [addCoins — start/dados/src/funcs/pokemon/core/trainer.js:59](../funcoes/F00618.md)
- [updatePokemon — start/dados/src/funcs/pokemon/core/trainer.js:390](../funcoes/F00634.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)


# C0662 — !pkclan

---
**Comando(s):** `!pkclan` / `!pk clan` / `!pokemon clan` / `!pk pkclan` / `!pokemon pkclan`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdClan — [start/dados/src/funcs/pokemon/commands/handler.js:3039](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:3039>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3052 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, noClanText, 'Clãs Pokémon', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3054 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, formatClanInfo(clan), 'Informações do Clã', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3059 — `reply`:

````javascript
reply(sock, msg, '❌ Use: !clan criar [nome]')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3061 — `reply`:

````javascript
reply(sock, msg, result.message)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3068 — `reply`:

````javascript
reply(sock, msg, '❌ Use: !clan entrar [ID]')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3070 — `reply`:

````javascript
reply(sock, msg, result.message)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3077 — `reply`:

````javascript
reply(sock, msg, result.message)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3087 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Clãs mais fortes', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 3042:
````javascript
buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📜 INFO DO CLÃ', id: `${prefix}pk clan info` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏆 RANKING CLÃS', id: `${prefix}pk clan top` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '👥 MEMBROS', id: `${prefix}pk clan membros` }) }
  ]
````

Linha 3049:
````javascript
clan = getUserClan(userId, groupId)
````

Linha 3051:
````javascript
noClanText = `🏰 *_\`SISTEMA DE CLÃS\`_* 🏰\n\nVocê não está em nenhum clã!\n\n• *${prefix}clan criar [nome]* - Criar clã (5.000 💰)\n• *${prefix}clan entrar [ID]* - Entrar em um clã\n• *${prefix}clan ranking* - Ver ranking de clãs`
````

Linha 3058:
````javascript
name = args.slice(1).join(' ')
````

Linha 3060:
````javascript
result = createClan(userId, groupId, name)
````

Linha 3067:
````javascript
clanId = args[1]
````

Linha 3069:
````javascript
result = joinClan(userId, groupId, clanId)
````

Linha 3076:
````javascript
result = leaveClan(userId, groupId)
````

Linha 3081:
````javascript
ranking = getClanRanking(10)
````

Linha 3082:
````javascript
text = `🏆 *_\`RANKING DE CLÃS\`_* 🏆\n\n`
````

Linha 3083:
````javascript
i = 0
````

Linha 3084:
````javascript
clan = ranking[i]
````

Linha 3085:
````javascript
text += `${i + 1}. ${clan.emblem} *${clan.name}* - ${clan.wins}V | ${clan.members.length} membros\n`
````


### Retorno de cmdClan — [start/dados/src/funcs/pokemon/commands/handler.js:3039](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:3039>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdClan:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, noClanText, 'Clãs Pokémon', buttons, msg)

sendInteractiveMessage(sock, msg.key.remoteJid, null, formatClanInfo(clan), 'Informações do Clã', buttons, msg)

sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Clãs mais fortes', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:397](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:397>) até linha 398.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'clan':
        return await cmdClan(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdClan — start/dados/src/funcs/pokemon/commands/handler.js:3039](../funcoes/F00451.md)
- [getUserClan — start/dados/src/funcs/pokemon/social/clan.js:123](../funcoes/F00676.md)
- [formatClanInfo — start/dados/src/funcs/pokemon/social/clan.js:164](../funcoes/F00679.md)
- [createClan — start/dados/src/funcs/pokemon/social/clan.js:19](../funcoes/F00672.md)
- [checkAchievements — start/dados/src/funcs/pokemon/economy/achievements.js:109](../funcoes/F00650.md)
- [joinClan — start/dados/src/funcs/pokemon/social/clan.js:55](../funcoes/F00673.md)
- [leaveClan — start/dados/src/funcs/pokemon/social/clan.js:82](../funcoes/F00674.md)
- [getClanRanking — start/dados/src/funcs/pokemon/social/clan.js:154](../funcoes/F00678.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [getClanInfo — start/dados/src/funcs/pokemon/social/clan.js:109](../funcoes/F00675.md)
- [removeCoins — start/dados/src/funcs/pokemon/core/trainer.js:70](../funcoes/F00619.md)
- [addCoins — start/dados/src/funcs/pokemon/core/trainer.js:59](../funcoes/F00618.md)
- [addTrainerExp — start/dados/src/funcs/pokemon/core/trainer.js:82](../funcoes/F00620.md)
- [check — start/dados/src/funcs/pokemon/economy/achievements.js:115](../funcoes/F00651.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [calculateTrainerLevel — start/dados/src/funcs/pokemon/core/trainer.js:101](../funcoes/F00621.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)


# C0663 — !pkconquistas

---
**Comando(s):** `!pkconquistas` / `!pkachievements` / `!pk conquistas` / `!pokemon conquistas` / `!pk pkconquistas` / `!pokemon pkconquistas` / `!pk achievements` / `!pokemon achievements` / `!pk pkachievements` / `!pokemon pkachievements`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdAchievements — [start/dados/src/funcs/pokemon/commands/handler.js:3091](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:3091>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3100 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Galeria de Conquistas', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 3092:
````javascript
trainer = getOrCreateTrainer(userId, groupId)
````

Linha 3093:
````javascript
text = `🏆 *_\`CONQUISTAS DO TREINADOR\`_* 🏆\n\n` + formatAchievements(trainer)
````

Linha 3095:
````javascript
buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📜 MISSÕES DIÁRIAS', id: `${prefix}pk missoes` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🌍 RANKING GLOBAL', id: `${prefix}pk rankglobal` }) }
  ]
````


### Retorno de cmdAchievements — [start/dados/src/funcs/pokemon/commands/handler.js:3091](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:3091>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdAchievements:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Galeria de Conquistas', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:401](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:401>) até linha 403.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'conquistas':
      case 'achievements':
        return await cmdAchievements(sock, msg, userId, groupId, prefix);
````

### Funções vinculadas

- [cmdAchievements — start/dados/src/funcs/pokemon/commands/handler.js:3091](../funcoes/F00452.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [formatAchievements — start/dados/src/funcs/pokemon/economy/achievements.js:257](../funcoes/F00654.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [getCategoryEmoji — start/dados/src/funcs/pokemon/economy/achievements.js:279](../funcoes/F00655.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)


# C0664 — !pkmissoes

---
**Comando(s):** `!pkmissoes` / `!pkquests` / `!pk missoes` / `!pokemon missoes` / `!pk pkmissoes` / `!pokemon pkmissoes` / `!pk quests` / `!pokemon quests` / `!pk pkquests` / `!pokemon pkquests`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdQuests — [start/dados/src/funcs/pokemon/commands/handler.js:3103](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:3103>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3121 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Progresso das Missões', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 3106:
````javascript
text = `📋 *_\`MISSÕES DIÁRIAS\`_* 📋\n\n`
````

Linha 3108:
````javascript
progress = q.progress || 0
````

Linha 3109:
````javascript
bar = generateProgressBar(progress, q.target)
````

Linha 3110:
````javascript
status = q.completed ? '✅' : '🔄'
````

Linha 3111:
````javascript
text += `${status} *${q.name}*\n`
````

Linha 3112:
````javascript
text += `   ${bar} ${progress}/${q.target}\n`
````

Linha 3113:
````javascript
text += `   💰 +${q.reward.coins} | ⭐ +${q.reward.exp}\n\n`
````

Linha 3116:
````javascript
buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏆 CONQUISTAS', id: `${prefix}pk conquistas` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎒 INVENTÁRIO', id: `${prefix}pk inv` }) }
  ]
````


### Retorno de cmdQuests — [start/dados/src/funcs/pokemon/commands/handler.js:3103](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:3103>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdQuests:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Progresso das Missões', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:405](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:405>) até linha 407.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'missoes':
      case 'quests':
        return await cmdQuests(sock, msg, userId, groupId, prefix);
````

### Funções vinculadas

- [cmdQuests — start/dados/src/funcs/pokemon/commands/handler.js:3103](../funcoes/F00453.md)
- [getDailyQuests — start/dados/src/funcs/pokemon/economy/achievements.js:198](../funcoes/F00652.md)
- [generateProgressBar — start/dados/src/funcs/pokemon/commands/handler.js:3865](../funcoes/F00465.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)


# C0665 — !pkranking

---
**Comando(s):** `!pkranking` / `!pktoptreinadores` / `!pktop` / `!pk ranking` / `!pokemon ranking` / `!pk pkranking` / `!pokemon pkranking` / `!pk top` / `!pokemon top` / `!pk pktop` / `!pokemon pktop`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdRanking — [start/dados/src/funcs/pokemon/commands/handler.js:3201](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:3201>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3218 — `reply`:

````javascript
reply(sock, msg, `🏆 *${title}*\n\nNenhum treinador no ranking ainda!`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3266 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Ranking do Servidor', buttons, msg, imgBuffer)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 3202:
````javascript
db = getDB()
````

Linha 3207:
````javascript
title = '🎯 Top Capturas'
````

Linha 3207:
````javascript
orderBy = 'total_catches'
````

Linha 3207:
````javascript
subtitle = 'TOP CAPTURAS'
````

Linha 3208:
````javascript
title = '⚔️ Top Batalhas'
````

Linha 3208:
````javascript
orderBy = 'battles_won'
````

Linha 3208:
````javascript
subtitle = 'TOP VITÓRIAS PVP'
````

Linha 3209:
````javascript
title = '✨ Top Shinies'
````

Linha 3209:
````javascript
orderBy = 'total_shinies'
````

Linha 3209:
````javascript
subtitle = 'TOP SHINIES'
````

Linha 3210:
````javascript
title = '💰 Top PokéCoins'
````

Linha 3210:
````javascript
orderBy = 'pokecoins'
````

Linha 3210:
````javascript
subtitle = 'TOP POKÉCOINS'
````

Linha 3211:
````javascript
title = '🏆 Top PvP'
````

Linha 3211:
````javascript
orderBy = 'pvp_rating'
````

Linha 3211:
````javascript
subtitle = 'TOP RATING PVP'
````

Linha 3212:
````javascript
title = '⭐ Top Nível'
````

Linha 3212:
````javascript
orderBy = 'level'
````

Linha 3212:
````javascript
subtitle = 'TOP NÍVEL'
````

Linha 3215:
````javascript
top = db.prepare(`SELECT * FROM trainers ORDER BY ${orderBy} DESC LIMIT 10`).all()
````

Linha 3222:
````javascript
imgBuffer = null
````

Linha 3224:
````javascript
imgBuffer = await generateGlobalRankingCard(top, subtitle, orderBy)
````

Linha 3229:
````javascript
text = `🏆 *_\`${subtitle.toUpperCase()}\`_* 🏆\n\n`
````

Linha 3230:
````javascript
medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟']
````

Linha 3232:
````javascript
i = 0
````

Linha 3233:
````javascript
t = top[i]
````

Linha 3234:
````javascript
medal = medals[i] || `${i + 1}.`
````

Linha 3235:
````javascript
value = t[orderBy] || 0
````

Linha 3236:
````javascript
div = getEloDivision(t.elo || 1000)
````

Linha 3237:
````javascript
name = t.name || t.id.split('@')[0]
````

Linha 3239:
````javascript
text += `${medal} ${div.emoji} *${name}*\n`
````

Linha 3240:
````javascript
text += `   └ ${title.split(' ')[1]}: *${typeof value === 'number' ? value.toLocaleString() : value}* | Nv.${t.level || 1}\n`
````

Linha 3241:
````javascript
text += `────────────────────────────\n`
````

Linha 3244:
````javascript
rankRows = [
    { header: '🏆 Global ELO', title: 'Top ELO Ranqueado', description: 'Ranking por pontos de ELO em batalhas', id: `${prefix}pk rankglobal` },
    { header: '⭐ Nível', title: 'Top Nível de Treinador', description: 'Ranking por nível de experiência', id: `${prefix}pk ranking level` },
    { header: '🎯 Capturas', title: 'Top Capturas', description: 'Ranking de Pokémon capturados', id: `${prefix}pk ranking capturas` },
    { header: '✨ Shinies', title: 'Top Shinies', description: 'Ranking por Pokémon Shinies encontrados', id: `${prefix}pk ranking shinies` },
    { header: '⚔️ Batalhas', title: 'Top Vitórias PvP', description: 'Ranking por duelos vencidos', id: `${prefix}pk ranking batalhas` },
    { header: '💰 PokéCoins', title: 'Top Saldo PokéCoins', description: 'Ranking dos mais ricos', id: `${prefix}pk ranking coins` }
  ]
````

Linha 3253:
````javascript
buttons = [
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '📊 SELECIONAR CATEGORIA',
        sections: [{ title: 'Categorias do Ranking', rows: rankRows }]
      })
    },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🌍 RANK GLOBAL', id: `${prefix}pk rankglobal` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 MEU PERFIL', id: `${prefix}pk perfil` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚔️ LIGA RANKED', id: `${prefix}pk ranked` }) }
  ]
````


### Retorno de cmdRanking — [start/dados/src/funcs/pokemon/commands/handler.js:3201](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:3201>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdRanking:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
generateGlobalRankingCard(top, subtitle, orderBy)

sections: [{ title: 'Categorias do Ranking', rows: rankRows }] (linha 3258)

sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Ranking do Servidor', buttons, msg, imgBuffer)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:410](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:410>) até linha 412.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ranking':
      case 'top':
        return await cmdRanking(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdRanking — start/dados/src/funcs/pokemon/commands/handler.js:3201](../funcoes/F00455.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [generateGlobalRankingCard — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:1061](../funcoes/F00387.md)
- [getEloDivision — start/dados/src/funcs/pokemon/core/elo.js:25](../funcoes/F00522.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [drawRoundRectHelper — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:1035](../funcoes/F00386.md)
- [loadImageSafe — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:94](../funcoes/F00376.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)


# C0666 — !rankglobal

---
**Comando(s):** `!rankglobal` / `!topglobal` / `!pkrankglobal` / `!pktopglobal` / `!pkpkrankglobal` / `!pkpktopglobal` / `!pk rankglobal` / `!pokemon rankglobal` / `!pk pkrankglobal` / `!pokemon pkrankglobal` / `!pk topglobal` / `!pokemon topglobal` / `!pk pktopglobal` / `!pokemon pktopglobal` / `!pk pkpkrankglobal` / `!pokemon pkpkrankglobal` / `!pk pkpktopglobal` / `!pokemon pkpktopglobal`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdRankGlobal — [start/dados/src/funcs/pokemon/commands/handler.js:3124](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:3124>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3134 — `reply`:

````javascript
reply(sock, msg, '🏆 *RANKING GLOBAL POKÉMON*\n\nNenhum treinador registrado no ranking ainda!')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3189 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
    sock,
    msg.key.remoteJid,
    null,
    text,
    'MMORPG Pokémon • Classificação Geral',
    buttons,
    msg,
    imgBuffer
  )
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 3125:
````javascript
db = getDB()
````

Linha 3126:
````javascript
limit = 10
````

Linha 3127:
````javascript
topTrainers = db.prepare(`
    SELECT * FROM trainers
    ORDER BY elo DESC, level DESC, pokecoins DESC
    LIMIT ?
  `).all(limit)
````

Linha 3138:
````javascript
imgBuffer = null
````

Linha 3140:
````javascript
imgBuffer = await generateGlobalRankingCard(topTrainers, 'RANKING GLOBAL ELO', 'elo')
````

Linha 3146:
````javascript
text = `🏆 *_\`RANKING GLOBAL ELO\`_* 🏆\n\n`
````

Linha 3147:
````javascript
text += `⭐ *OS MELHORES TREINADORES DO BOT*\n\n`
````

Linha 3149:
````javascript
medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟']
````

Linha 3152:
````javascript
elo = t.elo || 1000
````

Linha 3153:
````javascript
div = getEloDivision(elo)
````

Linha 3154:
````javascript
medal = medals[i] || `${i + 1}.`
````

Linha 3155:
````javascript
name = t.name || t.id.split('@')[0]
````

Linha 3156:
````javascript
level = t.level || 1
````

Linha 3157:
````javascript
coins = (t.pokecoins || 0).toLocaleString()
````

Linha 3158:
````javascript
catches = t.total_catches || 0
````

Linha 3160:
````javascript
text += `${medal} ${div.emoji} *${name}* (${div.name})\n`
````

Linha 3161:
````javascript
text += `   └ ⚔️ ELO: *${elo}* | ⭐ Nv.${level} | 💰 ${coins} | 🎯 ${catches} caps\n`
````

Linha 3162:
````javascript
text += `────────────────────────────\n`
````

Linha 3165:
````javascript
text += `\n💡 *Dica:* Batalhe na Liga Ranqueada (*${prefix}pk ranked*) para subir seu ELO!`
````

Linha 3167:
````javascript
rankRows = [
    { header: '🏆 Global ELO', title: 'Top ELO Ranqueado', description: 'Ranking por pontos de ELO em batalhas', id: `${prefix}pk rankglobal` },
    { header: '⭐ Nível', title: 'Top Nível de Treinador', description: 'Ranking por nível de experiência', id: `${prefix}pk ranking level` },
    { header: '🎯 Capturas', title: 'Top Capturas', description: 'Ranking de Pokémon capturados', id: `${prefix}pk ranking capturas` },
    { header: '✨ Shinies', title: 'Top Shinies', description: 'Ranking por Pokémon Shinies encontrados', id: `${prefix}pk ranking shinies` },
    { header: '⚔️ Batalhas', title: 'Top Vitórias PvP', description: 'Ranking por duelos vencidos', id: `${prefix}pk ranking batalhas` },
    { header: '💰 PokéCoins', title: 'Top Saldo PokéCoins', description: 'Ranking dos mais ricos', id: `${prefix}pk ranking coins` }
  ]
````

Linha 3176:
````javascript
buttons = [
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '📊 SELECIONAR CATEGORIA',
        sections: [{ title: 'Categorias do Ranking', rows: rankRows }]
      })
    },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 MEU PERFIL', id: `${prefix}pk perfil` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚔️ LIGA RANKED', id: `${prefix}pk ranked` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏰 CLÃS', id: `${prefix}pk clan` }) }
  ]
````


### Retorno de cmdRankGlobal — [start/dados/src/funcs/pokemon/commands/handler.js:3124](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:3124>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdRankGlobal:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
generateGlobalRankingCard(topTrainers, 'RANKING GLOBAL ELO', 'elo')

sections: [{ title: 'Categorias do Ranking', rows: rankRows }] (linha 3181)

sendInteractiveMessage(
    sock,
    msg.key.remoteJid,
    null,
    text,
    'MMORPG Pokémon • Classificação Geral',
    buttons,
    msg,
    imgBuffer
  )
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:414](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:414>) até linha 418.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'rankglobal':
      case 'topglobal':
      case 'pkrankglobal':
      case 'pktopglobal':
        return await cmdRankGlobal(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdRankGlobal — start/dados/src/funcs/pokemon/commands/handler.js:3124](../funcoes/F00454.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [generateGlobalRankingCard — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:1061](../funcoes/F00387.md)
- [getEloDivision — start/dados/src/funcs/pokemon/core/elo.js:25](../funcoes/F00522.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [drawRoundRectHelper — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:1035](../funcoes/F00386.md)
- [loadImageSafe — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:94](../funcoes/F00376.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)


# C0667 — !modopoke

---
**Comando(s):** `!modopoke` / `!pokeon` / `!pokeoff` / `!pkmodopoke` / `!pkpokeon` / `!pkpokeoff` / `!pk modopoke` / `!pokemon modopoke` / `!pk pkmodopoke` / `!pokemon pkmodopoke` / `!pk pokeon` / `!pokemon pokeon` / `!pk pkpokeon` / `!pokemon pkpokeon` / `!pk pokeoff` / `!pokemon pokeoff` / `!pk pkpokeoff` / `!pokemon pkpokeoff`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdModoPoke — [start/dados/src/funcs/pokemon/commands/handler.js:4163](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:4163>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4166 — `reply`:

````javascript
reply(sock, msg, '❌ Apenas administradores podem ativar/desativar o ModoPoke!')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4192 — `reply`:

````javascript
reply(sock, msg, text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 4164:
````javascript
db = getDB()
````

Linha 4168:
````javascript
settings = db.prepare('SELECT * FROM group_settings WHERE group_id = ?').get(groupId)
````

Linha 4171:
````javascript
settings = db.prepare('SELECT * FROM group_settings WHERE group_id = ?').get(groupId)
````

Linha 4174:
````javascript
newState = 1
````

Linha 4175:
````javascript
newState = 0
````

Linha 4176:
````javascript
newState = settings.pokemon_enabled ? 0 : 1
````

Linha 4186:
````javascript
emoji = newState ? '✅' : '❌'
````

Linha 4187:
````javascript
status = newState ? 'ATIVADO' : 'DESATIVADO'
````

Linha 4188:
````javascript
text = `${emoji} *ModoPoke ${status}!*\n\nO sistema Pokémon foi ${status.toLowerCase()} neste grupo.`
````

Linha 4190:
````javascript
text += `\n\n💡 *DICA DE DESEMPENHO:* Recomendamos ativar as *Mensagens Temporárias de 24 horas* nas configurações do grupo para evitar que o chat fique pesado e salve mídias/mensagens desnecessárias! ⚡`
````


#### sendSpawnMessageWithButtons — [start/dados/src/funcs/pokemon/commands/handler.js:3892](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:3892>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3992 — `sendMessage`:

````javascript
activeSock.sendMessage(targetId, { interactiveMessage }, opts)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4017 — `sendMessage`:

````javascript
activeSock.sendMessage(targetId, { interactiveMessage }, opts)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4029 — `sendMessage`:

````javascript
fallbackSock.sendMessage(targetId, { image: { url: spawn.officialArtUrl }, caption: spawnMsg }, opts)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4031 — `sendMessage`:

````javascript
fallbackSock.sendMessage(targetId, { text: spawnMsg }, opts)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4059 — `sendMessage`:

````javascript
fallbackSock.sendMessage(targetId, { image: imgBuffer, caption: spawnMsg }, opts)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4061 — `sendMessage`:

````javascript
fallbackSock.sendMessage(targetId, { image: { url: spawn.officialArtUrl }, caption: spawnMsg }, opts)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4063 — `sendMessage`:

````javascript
fallbackSock.sendMessage(targetId, { text: spawnMsg }, opts)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 3894:
````javascript
activeSock = getPokemonSocket() || sock
````

Linha 3895:
````javascript
spawnMsg = formatSpawnMessage(spawn)
````

Linha 3901:
````javascript
ballRows = Object.entries(POKEBALLS).map(([key, ball]) => ({
    header: `${ball.emoji} ${ball.name}`,
    title: `Usar ${ball.name}`,
    description: `${ball.description} | Taxa: ${ball.catchRate}x`,
    id: `${prefix}pk capturar ${key}`
  }))
````

Linha 3908:
````javascript
berryRows = Object.entries(BERRIES).map(([key, berry]) => ({
    header: `${berry.emoji} ${berry.name}`,
    title: `Usar ${berry.name}`,
    description: `Bônus: ${berry.catchBonus}x na taxa de captura`,
    id: `${prefix}pk berry ${key}`
  }))
````

Linha 3915:
````javascript
buttons = [
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '🔴 ESCOLHER POKÉBOLA',
        sections: [{ title: 'Opções de Pokébolas', rows: ballRows }]
      })
    },
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '🍓 USAR BERRY',
        sections: [{ title: 'Berries de Suporte', rows: berryRows }]
      })
    },
    {
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({
        display_text: '🔴 POKÉ BALL',
        id: `${prefix}pk capturar pokeball`
      })
    },
    {
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({
        display_text: '🔵 GREAT BALL',
        id: `${prefix}pk capturar greatball`
      })
    },
    {
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({
        display_text: '🟡 ULTRA BALL',
        id: `${prefix}pk capturar ultraball`
      })
    }
  ]
````

Linha 3960:
````javascript
spawnImage = null
````

Linha 3962:
````javascript
spawnImage = await generateSpawnCard(spawn)
````

Linha 3965:
````javascript
spawnImage = { url: spawn.officialArtUrl }
````

Linha 3969:
````javascript
media = await prepareWAMessageMedia({
            image: spawnImage,
            mimetype: 'image/png'
          }, {
            upload: activeSock.waUploadToServer,
            mediaCache: undefined,
            logger: undefined
          })
````

Linha 3978:
````javascript
interactiveMessage = {
            header: {
              title: '🌿 POKÉMON SELVAGEM APARECEU!',
              hasMediaAttachment: true,
              imageMessage: media.imageMessage
            },
            body: { text: spawnMsg },
            footer: { text: 'Clique nos botões para escolher a Pokébola ou Berry e capturar!' },
            nativeFlowMessage: {
              buttons,
              messageVersion: 1
            }
          }
````

Linha 4004:
````javascript
interactiveMessage = {
      header: {
        title: '🌿 POKÉMON SELVAGEM APARECEU!',
        hasMediaAttachment: false
      },
      body: { text: spawnMsg },
      footer: { text: 'Clique nos botões para escolher a Pokébola ou Berry e capturar!' },
      nativeFlowMessage: {
        buttons,
        messageVersion: 1
      }
    }
````

Linha 4056:
````javascript
imgBuffer = null
````

Linha 4057:
````javascript
imgBuffer = await generateSpawnCard(spawn)
````


#### checkAndUpdateBiome — [start/dados/src/funcs/pokemon/core/spawn.js:215](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/spawn.js:215>)

Envio em start/dados/src/funcs/pokemon/core/spawn.js:242 — `sendMessage`:

````javascript
sock.sendMessage(groupId, { image: buffer, caption: text })
````

Envio em start/dados/src/funcs/pokemon/core/spawn.js:244 — `sendMessage`:

````javascript
sock.sendMessage(groupId, { text })
````

Envio em start/dados/src/funcs/pokemon/core/spawn.js:247 — `sendMessage`:

````javascript
sock.sendMessage(groupId, { text })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 229:
````javascript
normalBiome = getCurrentBiomeByTime()
````

Linha 234:
````javascript
biomeData = BIOMES[normalBiome] || BIOMES.floresta
````

Linha 235:
````javascript
text = `🦁 *O EVENTO SAFARI TERMINOU!*\n\n` +
          `🌍 O grupo retornou ao bioma rotacional normal: ${biomeData.emoji} *${biomeData.name}*\n` +
          `💡 Use *!pkbioma* para ver os detalhes do bioma ativo.`
````

Linha 238:
````javascript
imgPath = getBiomeImagePath(normalBiome)
````

Linha 241:
````javascript
buffer = readFileSync(imgPath)
````


#### announceBiomeChange — [start/dados/src/funcs/pokemon/core/spawn.js:310](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/spawn.js:310>)

Envio em start/dados/src/funcs/pokemon/core/spawn.js:317 — `sendMessage`:

````javascript
sock.sendMessage(groupId, { image: buffer, caption: text })
````

Envio em start/dados/src/funcs/pokemon/core/spawn.js:322 — `sendMessage`:

````javascript
sock.sendMessage(groupId, { text })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 312:
````javascript
text = formatBiomeChangeMessage(newBiome)
````

Linha 313:
````javascript
imgPath = getBiomeImagePath(newBiome)
````

Linha 316:
````javascript
buffer = readFileSync(imgPath)
````


### Retorno de cmdModoPoke — [start/dados/src/funcs/pokemon/commands/handler.js:4163](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:4163>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdModoPoke:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função sendSpawnMessageWithButtons:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sections: [{ title: 'Opções de Pokébolas', rows: ballRows }] (linha 3920)

sections: [{ title: 'Berries de Suporte', rows: berryRows }] (linha 3927)

generateSpawnCard(spawn)

prepareWAMessageMedia({
            image: spawnImage,
            mimetype: 'image/png'
          }, {
            upload: activeSock.waUploadToServer,
            mediaCache: undefined,
            logger: undefined
          })

image: spawnImage (linha 3970)

nativeFlowMessage: {
              buttons,
              messageVersion: 1
            } (linha 3986)

buttons: buttons (linha 3987)

interactiveMessage: interactiveMessage (linha 3992)

nativeFlowMessage: {
        buttons,
        messageVersion: 1
      } (linha 4011)

buttons: buttons (linha 4012)

interactiveMessage: interactiveMessage (linha 4017)

image: { url: spawn.officialArtUrl } (linha 4029)

generateSpawnCard(spawn)

image: imgBuffer (linha 4059)

image: { url: spawn.officialArtUrl } (linha 4061)
````


Função checkAndUpdateBiome:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
readFileSync(imgPath)

image: buffer (linha 242)
````


Função announceBiomeChange:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
readFileSync(imgPath)

image: buffer (linha 317)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:420](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:420>) até linha 423.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'modopoke':
      case 'pokeon':
      case 'pokeoff':
        return await cmdModoPoke(sock, msg, userId, groupId, args, cmd, isOwner, isAdmin);
````

### Funções vinculadas

- [cmdModoPoke — start/dados/src/funcs/pokemon/commands/handler.js:4163](../funcoes/F00473.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [startAutoSpawn — start/dados/src/funcs/pokemon/commands/handler.js:4078](../funcoes/F00469.md)
- [stopAutoSpawn — start/dados/src/funcs/pokemon/commands/handler.js:4130](../funcoes/F00471.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [setPokemonSocket — start/dados/src/funcs/pokemon/commands/handler.js:3877](../funcoes/F00466.md)
- [getPokemonSocket — start/dados/src/funcs/pokemon/commands/handler.js:3883](../funcoes/F00467.md)
- [createWildSpawn — start/dados/src/funcs/pokemon/core/spawn.js:507](../funcoes/F00586.md)
- [sendSpawnMessageWithButtons — start/dados/src/funcs/pokemon/commands/handler.js:3892](../funcoes/F00468.md)
- [scheduleNext — start/dados/src/funcs/pokemon/commands/handler.js:4103](../funcoes/F00470.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [checkAndUpdateBiome — start/dados/src/funcs/pokemon/core/spawn.js:215](../funcoes/F00577.md)
- [getActiveGlobalEvent — start/dados/src/funcs/pokemon/core/spawn.js:347](../funcoes/F00581.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
- [selectRarity — start/dados/src/funcs/pokemon/core/spawn.js:357](../funcoes/F00582.md)
- [selectSpawnPokemon — start/dados/src/funcs/pokemon/core/spawn.js:404](../funcoes/F00583.md)
- [getWildLevel — start/dados/src/funcs/pokemon/core/spawn.js:460](../funcoes/F00584.md)
- [getPokemon — start/dados/src/funcs/pokemon/core/pokeapi.js:348](../funcoes/F00557.md)
- [addLog — start/dados/src/funcs/pokemon/core/logger.js:25](../funcoes/F00545.md)
- [formatSpawnMessage — start/dados/src/funcs/pokemon/core/spawn.js:672](../funcoes/F00590.md)
- [generateSpawnCard — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:2069](../funcoes/F00393.md)
- [getCurrentBiomeByTime — start/dados/src/funcs/pokemon/core/spawn.js:190](../funcoes/F00575.md)
- [getBiomeImagePath — start/dados/src/funcs/pokemon/core/database.js:427](../funcoes/F00512.md)
- [announceBiomeChange — start/dados/src/funcs/pokemon/core/spawn.js:310](../funcoes/F00579.md)
- [isBannedPokemon — start/dados/src/funcs/pokemon/core/spawn.js:106](../funcoes/F00574.md)
- [getCosmeticCanvasImage — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:24](../funcoes/F00373.md)
- [getOfficialArtUrl — start/dados/src/funcs/pokemon/core/pokeapi.js:1090](../funcoes/F00573.md)
- [loadImageSafe — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:94](../funcoes/F00376.md)
- [getSpriteUrl — start/dados/src/funcs/pokemon/core/pokeapi.js:1082](../funcoes/F00572.md)
- [drawText — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:2126](../funcoes/F00394.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [formatBiomeChangeMessage — start/dados/src/funcs/pokemon/core/spawn.js:328](../funcoes/F00580.md)
- [getTodayBiomes — start/dados/src/funcs/pokemon/core/spawn.js:204](../funcoes/F00576.md)


# C0668 — !pkpksafari

---
**Comando(s):** `!pkpksafari` / `!pkbiomasafari` / `!pksetsafari` / `!pk pkpksafari` / `!pokemon pkpksafari` / `!pk biomasafari` / `!pokemon biomasafari` / `!pk pkbiomasafari` / `!pokemon pkbiomasafari` / `!pk setsafari` / `!pokemon setsafari` / `!pk pksetsafari` / `!pokemon pksetsafari`

**Permissão:** Somente dono.

Delegado a handlePokedono, cuja primeira condição rejeita !isOwner.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:425](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:425>) até linha 428.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'pksafari':
      case 'biomasafari':
      case 'setsafari':
        return await handlePokedono(sock, msg, ['safari', ...args], userId, isOwner, prefix);
````

### Funções vinculadas

- [handlePokedono — start/dados/src/funcs/pokemon/commands/pokedono.js:174](../funcoes/F00487.md)


# C0669 — !ranked

---
**Comando(s):** `!ranked` / `!ranqueado` / `!pkranked` / `!pkranqueado` / `!pk ranked` / `!pokemon ranked` / `!pk pkranked` / `!pokemon pkranked` / `!pk ranqueado` / `!pokemon ranqueado` / `!pk pkranqueado` / `!pokemon pkranqueado`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdRankedBattle — [start/dados/src/funcs/pokemon/commands/handler.js:4195](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:4195>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4198 — `reply`:

````javascript
reply(sock, msg, '❌ Você precisa de Pokémon no time para batalhar!')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4208 — `reply`:

````javascript
reply(sock, msg, text)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4210 — `reply`:

````javascript
reply(sock, msg, '⚔️ Sistema de batalha ranqueada: use *!batalhar @usuario* para batalhar. O ELO é atualizado automaticamente após cada batalha PvP!')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 4196:
````javascript
trainer = getOrCreateTrainer(userId)
````

Linha 4200:
````javascript
elo = trainer.elo || 1000
````

Linha 4201:
````javascript
div = trainer.elo_division || 'Bronze'
````

Linha 4202:
````javascript
wins = trainer.ranked_wins || 0
````

Linha 4203:
````javascript
losses = trainer.ranked_losses || 0
````

Linha 4204:
````javascript
text = `🏆 *BATALHA RANQUEADA*\n\n`
````

Linha 4205:
````javascript
text += `📊 Seu ELO: *${elo}* (${div})\n`
````

Linha 4206:
````javascript
text += `📈 Temporada: ${wins}V / ${losses}D\n\n`
````

Linha 4207:
````javascript
text += `💡 Use *${prefix}ranked @usuario* para desafiar alguém!`
````


### Retorno de cmdRankedBattle — [start/dados/src/funcs/pokemon/commands/handler.js:4195](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:4195>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdRankedBattle:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:430](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:430>) até linha 432.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ranked':
      case 'ranqueado':
        return await cmdRankedBattle(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdRankedBattle — start/dados/src/funcs/pokemon/commands/handler.js:4195](../funcoes/F00474.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [getParty — start/dados/src/funcs/pokemon/core/trainer.js:290](../funcoes/F00627.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)


# C0670 — !titulo

---
**Comando(s):** `!titulo` / `!titulos` / `!title` / `!pktitulo` / `!pktitulos` / `!pktitle` / `!pk titulo` / `!pokemon titulo` / `!pk pktitulo` / `!pokemon pktitulo` / `!pk titulos` / `!pokemon titulos` / `!pk pktitulos` / `!pokemon pktitulos` / `!pk title` / `!pokemon title` / `!pk pktitle` / `!pokemon pktitle`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdTitulos — [start/dados/src/funcs/pokemon/commands/handler.js:4213](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:4213>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4221 — `reply`:

````javascript
reply(sock, msg, `❌ Você não possui o título *${titleName}*!`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4222 — `reply`:

````javascript
reply(sock, msg, `✅ Título *${titleName}* equipado com sucesso!`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4246 — `reply`:

````javascript
reply(sock, msg, text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 4214:
````javascript
trainer = getOrCreateTrainer(userId)
````

Linha 4216:
````javascript
titlesUnlocked = JSON.parse(trainer.titles_unlocked || '[]')
````

Linha 4216:
````javascript
titlesUnlocked = []
````

Linha 4217:
````javascript
currentTitle = trainer.title || 'Treinador Novato'
````

Linha 4219:
````javascript
titleName = args.slice(1).join(' ')
````

Linha 4235:
````javascript
text = `🏅 *SEUS TÍTULOS*\n\n`
````

Linha 4236:
````javascript
text += `📌 Título atual: *${currentTitle}*\n\n`
````

Linha 4237:
````javascript
text += `🔓 Desbloqueados (${titlesUnlocked.length}):\n`
````

Linha 4238:
````javascript
text += '• Nenhum título especial ainda\n'
````

Linha 4239:
````javascript
text += `• ${t}\n`
````

Linha 4240:
````javascript
text += `\n📋 *Todos os títulos:*\n`
````

Linha 4242:
````javascript
unlocked = titlesUnlocked.includes(t.name) || t.name === 'Treinador Novato'
````

Linha 4243:
````javascript
text += `${unlocked ? '✅' : '🔒'} *${t.name}* - ${t.req}\n`
````

Linha 4245:
````javascript
text += `\n💡 Use *!titulo usar [nome]* para equipar um título`
````


### Retorno de cmdTitulos — [start/dados/src/funcs/pokemon/commands/handler.js:4213](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:4213>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdTitulos:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:434](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:434>) até linha 437.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'titulo':
      case 'titulos':
      case 'title':
        return await cmdTitulos(sock, msg, userId, groupId, args);
````

### Funções vinculadas

- [cmdTitulos — start/dados/src/funcs/pokemon/commands/handler.js:4213](../funcoes/F00475.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [setActiveTitle — start/dados/src/funcs/pokemon/core/titles.js:72](../funcoes/F00613.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)


# C0671 — !bioma

---
**Comando(s):** `!bioma` / `!biome` / `!pkbioma` / `!pkbiome` / `!pk bioma` / `!pokemon bioma` / `!pk pkbioma` / `!pokemon pkbioma` / `!pk biome` / `!pokemon biome` / `!pk pkbiome` / `!pokemon pkbiome`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdBioma — [start/dados/src/funcs/pokemon/commands/handler.js:4249](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:4249>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4293 — `sendMessage`:

````javascript
sock.sendMessage(groupId, { image: buffer, caption: text }, { quoted: msg })
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4299 — `reply`:

````javascript
reply(sock, msg, text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 4250:
````javascript
db = getDB()
````

Linha 4251:
````javascript
settings = db.prepare('SELECT * FROM group_settings WHERE group_id = ?').get(groupId)
````

Linha 4254:
````javascript
settings = db.prepare('SELECT * FROM group_settings WHERE group_id = ?').get(groupId)
````

Linha 4256:
````javascript
BIOME_INFO = {
    floresta: { emoji: '🌿', name: 'Floresta', desc: 'Pokémon de grama, inseto e voador' },
    montanha: { emoji: '⛰️', name: 'Montanha', desc: 'Pokémon de pedra, terra e lutador' },
    mar: { emoji: '🌊', name: 'Mar', desc: 'Pokémon de água, gelo e dragão' },
    oceano: { emoji: '🌊', name: 'Oceano', desc: 'Pokémon de água, gelo e dragão' },
    caverna: { emoji: '🕳️', name: 'Caverna', desc: 'Pokémon de pedra, fantasma e venenoso' },
    cidade: { emoji: '🏙️', name: 'Cidade', desc: 'Pokémon normal, elétrico e psíquico' },
    vulcao: { emoji: '🌋', name: 'Vulcão', desc: 'Pokémon de fogo, dragão e terra' },
    vulcão: { emoji: '🌋', name: 'Vulcão', desc: 'Pokémon de fogo, dragão e terra' },
    tundra: { emoji: '❄️', name: 'Tundra', desc: 'Pokémon de gelo, psíquico e fada' },
    safari: { emoji: '🦁', name: 'Safari', desc: 'Pokémon raros e lendários' },
  }
````

Linha 4268:
````javascript
currentBiome = settings.biome || 'floresta'
````

Linha 4269:
````javascript
biomeData = BIOME_INFO[currentBiome] || BIOME_INFO.floresta
````

Linha 4270:
````javascript
text = `🗺️ *BIOMA DO GRUPO*\n\n`
````

Linha 4271:
````javascript
text += `${biomeData.emoji} Bioma atual: *${biomeData.name}*\n`
````

Linha 4272:
````javascript
text += `📝 ${biomeData.desc}\n\n`
````

Linha 4274:
````javascript
leftMs = settings.safari_until - Date.now()
````

Linha 4275:
````javascript
leftMins = Math.ceil(leftMs / 60000)
````

Linha 4276:
````javascript
text += `\n🦁 *EVENTO SAFARI ATIVO PELO DONO!*\n`
````

Linha 4277:
````javascript
text += `⏱️ Tempo restante: *${leftMins >= 60 ? `${(leftMins / 60).toFixed(1)}h` : `${leftMins}m`}*\n\n`
````

Linha 4279:
````javascript
text += `🔄 O bioma muda automaticamente a cada 4 horas!\n\n`
````

Linha 4282:
````javascript
text += `📋 *Biomas disponíveis:*\n`
````

Linha 4285:
````javascript
text += `${b.emoji} ${b.name} - ${b.desc}\n`
````

Linha 4289:
````javascript
imgPath = getBiomeImagePath(currentBiome)
````

Linha 4292:
````javascript
buffer = readFileSync(imgPath)
````


### Retorno de cmdBioma — [start/dados/src/funcs/pokemon/commands/handler.js:4249](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:4249>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdBioma:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
readFileSync(imgPath)

image: buffer (linha 4293)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:439](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:439>) até linha 441.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'bioma':
      case 'biome':
        return await cmdBioma(sock, msg, userId, groupId, args);
````

### Funções vinculadas

- [cmdBioma — start/dados/src/funcs/pokemon/commands/handler.js:4249](../funcoes/F00476.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [getBiomeImagePath — start/dados/src/funcs/pokemon/core/database.js:427](../funcoes/F00512.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)


# C0672 — !pokedono

---
**Comando(s):** `!pokedono` / `!pkdono` / `!pkpokedono` / `!pk pokedono` / `!pokemon pokedono` / `!pk pkpokedono` / `!pokemon pkpokedono`

**Permissão:** Somente dono.

Delegado a handlePokedono, cuja primeira condição rejeita !isOwner.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:443](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:443>) até linha 444.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'pokedono':
        return await handlePokedono(sock, msg, args, userId, isOwner, prefix);
````

### Funções vinculadas

- [handlePokedono — start/dados/src/funcs/pokemon/commands/pokedono.js:174](../funcoes/F00487.md)


# C0673 — !menucampeonato

---
**Comando(s):** `!menucampeonato` / `!campeonato` / `!pkcampeonato` / `!pkmenucampeonato` / `!pkpkcampeonato` / `!pk menucampeonato` / `!pokemon menucampeonato` / `!pk pkmenucampeonato` / `!pokemon pkmenucampeonato` / `!pk campeonato` / `!pokemon campeonato` / `!pk pkcampeonato` / `!pokemon pkcampeonato` / `!pk pkpkcampeonato` / `!pokemon pkpkcampeonato`

**Permissão:** Somente dono.

Delegado a handlePokedono, cuja primeira condição rejeita !isOwner.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:446](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:446>) até linha 449.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'menucampeonato':
      case 'campeonato':
      case 'pkcampeonato':
        return await handlePokedono(sock, msg, ['menucampeonato', ...args], userId, isOwner, prefix);
````

### Funções vinculadas

- [handlePokedono — start/dados/src/funcs/pokemon/commands/pokedono.js:174](../funcoes/F00487.md)


# C0674 — !spawnpoke

---
**Comando(s):** `!spawnpoke` / `!spawnpokegp` / `!spawngp` / `!spawngrupo` / `!pkspawnpoke` / `!pkspawnpokegp` / `!pkspawngp` / `!pkspawngrupo` / `!pk spawnpoke` / `!pokemon spawnpoke` / `!pk pkspawnpoke` / `!pokemon pkspawnpoke` / `!pk spawnpokegp` / `!pokemon spawnpokegp` / `!pk pkspawnpokegp` / `!pokemon pkspawnpokegp` / `!pk spawngp` / `!pokemon spawngp` / `!pk pkspawngp` / `!pokemon pkspawngp` / `!pk spawngrupo` / `!pokemon spawngrupo` / `!pk pkspawngrupo` / `!pokemon pkspawngrupo`

**Permissão:** Somente dono.

Delegado a handlePokedono, cuja primeira condição rejeita !isOwner.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:451>) até linha 455.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'spawnpoke':
      case 'spawnpokegp':
      case 'spawngp':
      case 'spawngrupo':
        return await handlePokedono(sock, msg, [cmd, ...args], userId, isOwner, prefix);
````

### Funções vinculadas

- [handlePokedono — start/dados/src/funcs/pokemon/commands/pokedono.js:174](../funcoes/F00487.md)


# C0675 — !gruposon

---
**Comando(s):** `!gruposon` / `!listagrupos` / `!transmissao` / `!broadcast` / `!bcpoke` / `!avisopoke` / `!adicionarfundo` / `!addfundo` / `!adicionafundo` / `!pkadicionarfundo` / `!adicionarborda` / `!addborda` / `!adicionaborda` / `!pkadicionarborda` / `!tempospawn` / `!settempospawn` / `!spawntempo` / `!setspawntempo` / `!pktransmissao` / `!pkbroadcast` / `!pkbcpoke` / `!pkavisopoke` / `!pkpkgrupos` / `!pkgruposon` / `!pklistagrupos` / `!pkaddfundo` / `!pkadicionafundo` / `!pkpkadicionarfundo` / `!pkaddborda` / `!pkadicionaborda` / `!pkpkadicionarborda` / `!pktempospawn` / `!pksettempospawn` / `!pkspawntempo` / `!pksetspawntempo` / `!pk transmissao` / `!pokemon transmissao` / `!pk pktransmissao` / `!pokemon pktransmissao` / `!pk broadcast` / `!pokemon broadcast` / `!pk pkbroadcast` / `!pokemon pkbroadcast` / `!pk bcpoke` / `!pokemon bcpoke` / `!pk pkbcpoke` / `!pokemon pkbcpoke` / `!pk avisopoke` / `!pokemon avisopoke` / `!pk pkavisopoke` / `!pokemon pkavisopoke` / `!pk pkpkgrupos` / `!pokemon pkpkgrupos` / `!pk gruposon` / `!pokemon gruposon` / `!pk pkgruposon` / `!pokemon pkgruposon` / `!pk listagrupos` / `!pokemon listagrupos` / `!pk pklistagrupos` / `!pokemon pklistagrupos` / `!pk adicionarfundo` / `!pokemon adicionarfundo` / `!pk pkadicionarfundo` / `!pokemon pkadicionarfundo` / `!pk addfundo` / `!pokemon addfundo` / `!pk pkaddfundo` / `!pokemon pkaddfundo` / `!pk adicionafundo` / `!pokemon adicionafundo` / `!pk pkadicionafundo` / `!pokemon pkadicionafundo` / `!pk pkpkadicionarfundo` / `!pokemon pkpkadicionarfundo` / `!pk adicionarborda` / `!pokemon adicionarborda` / `!pk pkadicionarborda` / `!pokemon pkadicionarborda` / `!pk addborda` / `!pokemon addborda` / `!pk pkaddborda` / `!pokemon pkaddborda` / `!pk adicionaborda` / `!pokemon adicionaborda` / `!pk pkadicionaborda` / `!pokemon pkadicionaborda` / `!pk pkpkadicionarborda` / `!pokemon pkpkadicionarborda` / `!pk tempospawn` / `!pokemon tempospawn` / `!pk pktempospawn` / `!pokemon pktempospawn` / `!pk settempospawn` / `!pokemon settempospawn` / `!pk pksettempospawn` / `!pokemon pksettempospawn` / `!pk spawntempo` / `!pokemon spawntempo` / `!pk pkspawntempo` / `!pokemon pkspawntempo` / `!pk setspawntempo` / `!pokemon setspawntempo` / `!pk pksetspawntempo` / `!pokemon pksetspawntempo`

**Permissão:** Somente dono.

Delegado a handlePokedono, cuja primeira condição rejeita !isOwner.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:457](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:457>) até linha 476.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'transmissao':
      case 'broadcast':
      case 'bcpoke':
      case 'avisopoke':
      case 'pkgrupos':
      case 'gruposon':
      case 'listagrupos':
      case 'adicionarfundo':
      case 'addfundo':
      case 'adicionafundo':
      case 'pkadicionarfundo':
      case 'adicionarborda':
      case 'addborda':
      case 'adicionaborda':
      case 'pkadicionarborda':
      case 'tempospawn':
      case 'settempospawn':
      case 'spawntempo':
      case 'setspawntempo':
        return await handlePokedono(sock, msg, [cmd, ...args], userId, isOwner, prefix);
````

### Funções vinculadas

- [handlePokedono — start/dados/src/funcs/pokemon/commands/pokedono.js:174](../funcoes/F00487.md)


# C0676 — !pkdaritem

---
**Comando(s):** `!pkdaritem` / `!pkenviaritem` / `!pkdoaritem` / `!pkdarball` / `!pkenviarball` / `!pk daritem` / `!pokemon daritem` / `!pk pkdaritem` / `!pokemon pkdaritem` / `!pk enviaritem` / `!pokemon enviaritem` / `!pk pkenviaritem` / `!pokemon pkenviaritem` / `!pk doaritem` / `!pokemon doaritem` / `!pk pkdoaritem` / `!pokemon pkdoaritem` / `!pk darball` / `!pokemon darball` / `!pk pkdarball` / `!pokemon pkdarball` / `!pk enviarball` / `!pokemon enviarball` / `!pk pkenviarball` / `!pokemon pkenviarball`

**Permissão:** Somente dono.

Delegado a handlePokedono, cuja primeira condição rejeita !isOwner.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:478](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:478>) até linha 483.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'daritem':
      case 'enviaritem':
      case 'doaritem':
      case 'darball':
      case 'enviarball':
        return await handlePokedono(sock, msg, ['enviaritem', ...args], userId, isOwner, prefix);
````

### Funções vinculadas

- [handlePokedono — start/dados/src/funcs/pokemon/commands/pokedono.js:174](../funcoes/F00487.md)


# C0677 — !pkdarpokemon

---
**Comando(s):** `!pkdarpokemon` / `!pkenviarpokemon` / `!pkdoarpokemon` / `!pkgivepokemon` / `!pksendpokemon` / `!pk darpokemon` / `!pokemon darpokemon` / `!pk pkdarpokemon` / `!pokemon pkdarpokemon` / `!pk enviarpokemon` / `!pokemon enviarpokemon` / `!pk pkenviarpokemon` / `!pokemon pkenviarpokemon` / `!pk doarpokemon` / `!pokemon doarpokemon` / `!pk pkdoarpokemon` / `!pokemon pkdoarpokemon` / `!pk givepokemon` / `!pokemon givepokemon` / `!pk pkgivepokemon` / `!pokemon pkgivepokemon` / `!pk sendpokemon` / `!pokemon sendpokemon` / `!pk pksendpokemon` / `!pokemon pksendpokemon`

**Permissão:** Somente dono.

Delegado a handlePokedono, cuja primeira condição rejeita !isOwner.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:485](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:485>) até linha 490.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'darpokemon':
      case 'enviarpokemon':
      case 'doarpokemon':
      case 'givepokemon':
      case 'sendpokemon':
        return await handlePokedono(sock, msg, ['enviarpokemon', ...args], userId, isOwner, prefix);
````

### Funções vinculadas

- [handlePokedono — start/dados/src/funcs/pokemon/commands/pokedono.js:174](../funcoes/F00487.md)


# C0678 — !pkdoarcoins

---
**Comando(s):** `!pkdoarcoins` / `!pkdarcoins` / `!pkenviarcoins` / `!pk darcoins` / `!pokemon darcoins` / `!pk pkdarcoins` / `!pokemon pkdarcoins` / `!pk enviarcoins` / `!pokemon enviarcoins` / `!pk pkenviarcoins` / `!pokemon pkenviarcoins` / `!pk doarcoins` / `!pokemon doarcoins` / `!pk pkdoarcoins` / `!pokemon pkdoarcoins`

**Permissão:** Somente dono.

Delegado a handlePokedono, cuja primeira condição rejeita !isOwner.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:492](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:492>) até linha 495.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'darcoins':
      case 'enviarcoins':
      case 'doarcoins':
        return await handlePokedono(sock, msg, ['enviarcoins', ...args], userId, isOwner, prefix);
````

### Funções vinculadas

- [handlePokedono — start/dados/src/funcs/pokemon/commands/pokedono.js:174](../funcoes/F00487.md)


# C0679 — !pkdarxp

---
**Comando(s):** `!pkdarxp` / `!pkenviarxp` / `!pkdoarxp` / `!pk darxp` / `!pokemon darxp` / `!pk pkdarxp` / `!pokemon pkdarxp` / `!pk enviarxp` / `!pokemon enviarxp` / `!pk pkenviarxp` / `!pokemon pkenviarxp` / `!pk doarxp` / `!pokemon doarxp` / `!pk pkdoarxp` / `!pokemon pkdoarxp`

**Permissão:** Somente dono.

Delegado a handlePokedono, cuja primeira condição rejeita !isOwner.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:497>) até linha 500.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'darxp':
      case 'enviarxp':
      case 'doarxp':
        return await handlePokedono(sock, msg, ['enviarxp', ...args], userId, isOwner, prefix);
````

### Funções vinculadas

- [handlePokedono — start/dados/src/funcs/pokemon/commands/pokedono.js:174](../funcoes/F00487.md)


# C0680 — !setraidcooldown

---
**Comando(s):** `!setraidcooldown` / `!setraidcootdown` / `!raidcooldown` / `!cooldownraid` / `!setraidcd` / `!raidcd` / `!pksetraidcooldown` / `!pkraidcooldown` / `!pkcooldownraid` / `!pksetraidcootdown` / `!pksetraidcd` / `!pkraidcd` / `!pk setraidcooldown` / `!pokemon setraidcooldown` / `!pk pksetraidcooldown` / `!pokemon pksetraidcooldown` / `!pk raidcooldown` / `!pokemon raidcooldown` / `!pk pkraidcooldown` / `!pokemon pkraidcooldown` / `!pk cooldownraid` / `!pokemon cooldownraid` / `!pk pkcooldownraid` / `!pokemon pkcooldownraid` / `!pk setraidcootdown` / `!pokemon setraidcootdown` / `!pk pksetraidcootdown` / `!pokemon pksetraidcootdown` / `!pk setraidcd` / `!pokemon setraidcd` / `!pk pksetraidcd` / `!pokemon pksetraidcd` / `!pk raidcd` / `!pokemon raidcd` / `!pk pkraidcd` / `!pokemon pkraidcd`

**Permissão:** Somente dono.

Delegado a handlePokedono, cuja primeira condição rejeita !isOwner.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:502](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:502>) até linha 508.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'setraidcooldown':
      case 'raidcooldown':
      case 'cooldownraid':
      case 'setraidcootdown':
      case 'setraidcd':
      case 'raidcd':
        return await handlePokedono(sock, msg, ['setraidcooldown', ...args], userId, isOwner, prefix);
````

### Funções vinculadas

- [handlePokedono — start/dados/src/funcs/pokemon/commands/pokedono.js:174](../funcoes/F00487.md)


# C0681 — !curajoy

---
**Comando(s):** `!curajoy` / `!pkcurajoy` / `!setcurajoy` / `!curacd` / `!setcuracd` / `!sethealcooldown` / `!healcooldown` / `!curacooldown` / `!setcuracooldown` / `!joycooldown` / `!setjoycooldown` / `!pkpkcurajoy` / `!pksetcurajoy` / `!pkcuracd` / `!pksetcuracd` / `!pksethealcooldown` / `!pkhealcooldown` / `!pkcuracooldown` / `!pksetcuracooldown` / `!pkjoycooldown` / `!pksetjoycooldown` / `!pktempojoy` / `!pk curajoy` / `!pokemon curajoy` / `!pk pkcurajoy` / `!pokemon pkcurajoy` / `!pk pkpkcurajoy` / `!pokemon pkpkcurajoy` / `!pk setcurajoy` / `!pokemon setcurajoy` / `!pk pksetcurajoy` / `!pokemon pksetcurajoy` / `!pk curacd` / `!pokemon curacd` / `!pk pkcuracd` / `!pokemon pkcuracd` / `!pk setcuracd` / `!pokemon setcuracd` / `!pk pksetcuracd` / `!pokemon pksetcuracd` / `!pk sethealcooldown` / `!pokemon sethealcooldown` / `!pk pksethealcooldown` / `!pokemon pksethealcooldown` / `!pk healcooldown` / `!pokemon healcooldown` / `!pk pkhealcooldown` / `!pokemon pkhealcooldown` / `!pk curacooldown` / `!pokemon curacooldown` / `!pk pkcuracooldown` / `!pokemon pkcuracooldown` / `!pk setcuracooldown` / `!pokemon setcuracooldown` / `!pk pksetcuracooldown` / `!pokemon pksetcuracooldown` / `!pk joycooldown` / `!pokemon joycooldown` / `!pk pkjoycooldown` / `!pokemon pkjoycooldown` / `!pk setjoycooldown` / `!pokemon setjoycooldown` / `!pk pksetjoycooldown` / `!pokemon pksetjoycooldown` / `!pk tempojoy` / `!pokemon tempojoy` / `!pk pktempojoy` / `!pokemon pktempojoy`

**Permissão:** Somente dono.

Delegado a handlePokedono, cuja primeira condição rejeita !isOwner.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:510](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:510>) até linha 522.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'curajoy':
      case 'pkcurajoy':
      case 'setcurajoy':
      case 'curacd':
      case 'setcuracd':
      case 'sethealcooldown':
      case 'healcooldown':
      case 'curacooldown':
      case 'setcuracooldown':
      case 'joycooldown':
      case 'setjoycooldown':
      case 'tempojoy':
        return await handlePokedono(sock, msg, ['curajoy', ...args], userId, isOwner, prefix);
````

### Funções vinculadas

- [handlePokedono — start/dados/src/funcs/pokemon/commands/pokedono.js:174](../funcoes/F00487.md)


# C0682 — !pkvencedor1

---
**Comando(s):** `!pkvencedor1` / `!pkvencedor2` / `!pkvencedor3` / `!vencedor1` / `!vencedor2` / `!vencedor3` / `!pkpkvencedor1` / `!pkpkvencedor2` / `!pkpkvencedor3` / `!pk pkvencedor1` / `!pokemon pkvencedor1` / `!pk pkpkvencedor1` / `!pokemon pkpkvencedor1` / `!pk pkvencedor2` / `!pokemon pkvencedor2` / `!pk pkpkvencedor2` / `!pokemon pkpkvencedor2` / `!pk pkvencedor3` / `!pokemon pkvencedor3` / `!pk pkpkvencedor3` / `!pokemon pkpkvencedor3` / `!pk vencedor1` / `!pokemon vencedor1` / `!pk vencedor2` / `!pokemon vencedor2` / `!pk vencedor3` / `!pokemon vencedor3`

**Permissão:** Somente dono.

Delegado a handlePokedono, cuja primeira condição rejeita !isOwner.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:524](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:524>) até linha 530.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'pkvencedor1':
      case 'pkvencedor2':
      case 'pkvencedor3':
      case 'vencedor1':
      case 'vencedor2':
      case 'vencedor3':
        return await handlePokedono(sock, msg, [cmd.replace('pk', ''), ...args], userId, isOwner, prefix);
````

### Funções vinculadas

- [handlePokedono — start/dados/src/funcs/pokemon/commands/pokedono.js:174](../funcoes/F00487.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`cmd.replace`


# C0683 — !pkbackup

---
**Comando(s):** `!pkbackup` / `!pkpkbackup` / `!pkbackupdb` / `!pk backup` / `!pokemon backup` / `!pk pkbackup` / `!pokemon pkbackup` / `!pk pkpkbackup` / `!pokemon pkpkbackup` / `!pk backupdb` / `!pokemon backupdb` / `!pk pkbackupdb` / `!pokemon pkbackupdb`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdBackup — [start/dados/src/funcs/pokemon/commands/handler.js:4993](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:4993>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4995 — `reply`:

````javascript
reply(sock, msg, '❌ Apenas o dono do bot pode executar o backup manual!')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4998 — `reply`:

````javascript
reply(sock, msg, '📦 Iniciando geração e envio de backup...')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:5014 — `reply`:

````javascript
reply(sock, msg, text)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:5016 — `reply`:

````javascript
reply(sock, msg, `❌ *FALHA NO BACKUP:* ${result.error}`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 4999:
````javascript
result = await performDatabaseBackup({ manualTrigger: true })
````

Linha 5002:
````javascript
text = `📦 *BACKUP DO BANCO DE DADOS CONCLUÍDO!*\n\n`
````

Linha 5003:
````javascript
text += `📄 *Arquivo:* \`${result.fileName}\`\n`
````

Linha 5004:
````javascript
text += `💾 *Tamanho:* *${result.sizeMb} MB*\n`
````

Linha 5005:
````javascript
text += `🕒 *Data/Hora:* ${new Date(result.timestamp).toLocaleString('pt-BR')}\n`
````

Linha 5006:
````javascript
text += `📂 *Pasta Local:* \`dados/database/backups/\`\n\n`
````

Linha 5009:
````javascript
text += `☁️ *Google Drive:* Upload realizado com sucesso!\n🔗 ID no Drive: \`${result.driveResult.fileId}\``
````

Linha 5011:
````javascript
text += `☁️ *Google Drive:* ${result.driveResult?.reason || 'Sem upload no Drive'}`
````


### Retorno de cmdBackup — [start/dados/src/funcs/pokemon/commands/handler.js:4993](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:4993>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdBackup:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:532](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:532>) até linha 535.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'backup':
      case 'pkbackup':
      case 'backupdb':
        return await cmdBackup(sock, msg, userId, groupId, args, prefix, isOwner);
````

### Funções vinculadas

- [cmdBackup — start/dados/src/funcs/pokemon/commands/handler.js:4993](../funcoes/F00480.md)
- [performDatabaseBackup — start/dados/src/funcs/pokemon/core/backup.js:276](../funcoes/F00494.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [rotateLocalBackups — start/dados/src/funcs/pokemon/core/backup.js:121](../funcoes/F00491.md)
- [getDriveConfig — start/dados/src/funcs/pokemon/core/backup.js:41](../funcoes/F00488.md)
- [uploadToGoogleDrive — start/dados/src/funcs/pokemon/core/backup.js:183](../funcoes/F00493.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [findCredentialsFile — start/dados/src/funcs/pokemon/core/backup.js:71](../funcoes/F00489.md)
- [findTokenFile — start/dados/src/funcs/pokemon/core/backup.js:105](../funcoes/F00490.md)
- [rotateDriveBackups — start/dados/src/funcs/pokemon/core/backup.js:149](../funcoes/F00492.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)


# C0684 — !pktutorial

---
**Comando(s):** `!pktutorial` / `!tutorialpoke` / `!poketutorial` / `!pkpktutorial` / `!pktutorialpoke` / `!pkpoketutorial` / `!pk pktutorial` / `!pokemon pktutorial` / `!pk pkpktutorial` / `!pokemon pkpktutorial` / `!pk tutorialpoke` / `!pokemon tutorialpoke` / `!pk pktutorialpoke` / `!pokemon pktutorialpoke` / `!pk poketutorial` / `!pokemon poketutorial` / `!pk pkpoketutorial` / `!pokemon pkpoketutorial` / `!pk tutorial` / `!pokemon tutorial`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdTutorial — [start/dados/src/funcs/pokemon/commands/handler.js:3316](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:3316>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3398 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, '⚡ MMORPG Pokémon • Guia Completo', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 3317:
````javascript
p = prefix
````

Linha 3320:
````javascript
text = `📖 *_\`TUTORIAL COMPLETO POKÉMON MMORPG\`_* 📖\n\n` +
    `🎮 Aprenda a jogar e se tornar um Mestre Pokémon!\n\n` +
    `🌟 *BEM-VINDO AO POKÉMON MMORPG!*\n` +
    `Este é o guia definitivo para entender todas as mecânicas, capturar Pokémon lendários, vencer ginásios, duelar em PvP e dominar a Liga!\n\n` +
    `───────────────────────────────\n` +
    `1️⃣ *COMO COMEÇAR (TREINADOR & PERFIL)*\n` +
    `• Ao enviar qualquer comando Pokémon, seu perfil é criado automaticamente!\n` +
    `• *${p}pk* ou *${p}perfil* ── Exibe suas estatísticas, nível, PokéCoins, vitórias e badges.\n` +
    `• *${p}pk editar nick [novo_nome]* ── Altera seu nome de Treinador.\n` +
    `• *${p}pk editar foto* ── Altera sua foto de perfil do Treinador (responda a uma imagem).\n` +
    `• *${p}daily* ── Resgate PokéCoins e itens gratuitos a cada 24 horas! (Manter streak aumenta os prêmios).\n\n` +
    `───────────────────────────────\n` +
    `2️⃣ *GERENCIANDO SEU TIME E BOX*\n` +
    `• Seu time principal pode ter até *6 Pokémon*.\n` +
    `• *${p}time* ── Exibe seus Pokémon ativos, HP, nível, XP e habilidades.\n` +
    `• *${p}lider [ID]* ── Define o Pokémon líder (o 1º do time que entra nas batalhas).\n` +
    `• *${p}box* ── Exibe os Pokémon guardados na sua caixa.\n` +
    `• *${p}equipar [ID]* ── Move um Pokémon do Box para o seu time principal.\n` +
    `• *${p}guardar [ID]* ── Mover um Pokémon do time principal para o Box.\n` +
    `• *${p}curar* ── Restaura 100% de HP e PP de todo o seu time no Centro Pokémon!\n\n` +
    `───────────────────────────────\n` +
    `3️⃣ *ENCONTRANDO E CAPTURANDO POKÉMON*\n` +
    `• *Spawns Selvagens:* Quando o *${p}modopoke on* está ativo no grupo, Pokémon selvagens aparecem de tempos em tempos no chat!\n` +
    `• *${p}capturar [esfera]* ── Usa uma Pokébola para tentar capturar (ex: pokeball, ultraball, masterball).\n` +
    `• *${p}berry [nome]* ── Use uma fruta antes de jogar a bola (ex: *razz* aumenta captura, *pinap* dobra recompensas).\n` +
    `• *${p}bioma* ── Exibe o bioma atual do grupo. O bioma altera os tipos de Pokémon que aparecem no grupo!\n\n` +
    `───────────────────────────────\n` +
    `4️⃣ *BATALHAS (SELVAGENS E PVP)*\n` +
    `• *${p}batalhar @user* ── Desafia outro treinador do grupo para um duelo PvP em tempo real!\n` +
    `• *${p}aceitar* ── Aceita um desafio de batalha recebido.\n` +
    `• *${p}atacar [1-4]* ── Escolhe qual golpe usar no seu turno.\n` +
    `• *${p}trocar [1-6]* ── Troca de Pokémon durante a batalha.\n` +
    `• *${p}usaritem [item]* ── Usa uma Potion ou item de cura na batalha.\n` +
    `• *${p}fugir* ── Abandona a batalha atual.\n` +
    `• Vencer batalhas dá XP ao seu Pokémon e PokéCoins/ELO para o seu perfil.\n\n` +
    `───────────────────────────────\n` +
    `5️⃣ *DESAFIANDO OS GINÁSIOS DE KANTO*\n` +
    `• *${p}ginasio* ── Enfrente os 8 Líderes de Ginásio clássicos (Brock, Misty, Surge, Erika, Koga, Sabrina, Blaine, Giovanni).\n` +
    `• Vença cada líder para conquistar a *Insígnia (Badge)* correspondente e bônus em PokéCoins e XP!\n` +
    `• *${p}badges* ── Exibe sua coleção de insígnias conquistadas.\n\n` +
    `───────────────────────────────\n` +
    `6️⃣ *RAIDS COLETIVAS (CHEFE DE RAID)*\n` +
    `• *${p}raid* ── Exibe a Raid Boss ativa no momento.\n` +
    `• *${p}joinraid* ── Entra na batalha coletiva com outros treinadores do grupo.\n` +
    `• *${p}raidataque* ── Ataca o Boss da Raid para causar dano cooperativo e ganhar recompensas raras!\n\n` +
    `───────────────────────────────\n` +
    `7️⃣ *LIGA RANQUEADA & RANKING GLOBAL*\n` +
    `• *${p}ranked* ── Inicia uma batalha ranqueada para subir sua divisão (Bronze -> Desafiante).\n` +
    `• *${p}rankglobal* ── Exibe o Ranking ELO com os melhores treinadores globais.\n\n` +
    `───────────────────────────────\n` +
    `8️⃣ *LOJA, MERCADO E ECONOMIA*\n` +
    `• *${p}shop* ── Abre a PokéShop para comprar Pokébolas, Frutas, Poções e Lootboxes.\n` +
    `• *${p}comprar [item] [qtd]* ── Compra itens na loja.\n` +
    `• *${p}inv* ── Exibe seu inventário de itens e Pokébolas.\n` +
    `• *${p}mercado* ── Mercado Global para negociar Pokémon com outros jogadores.\n` +
    `• *${p}vender [ID] [preço]* ── Coloca um Pokémon seu à venda no mercado.\n` +
    `• *${p}lance [ID] [valor]* ── Dá um lance em leilões no mercado.\n` +
    `• *${p}lootbox [tipo]* ── Abra caixas misteriosas para prêmios e itens raros!\n\n` +
    `───────────────────────────────\n` +
    `9️⃣ *EVOLUÇÃO POKÉMON*\n` +
    `• *${p}evoluir [ID]* ── Evolui o Pokémon caso ele tenha nível suficiente ou se você possuir a pedra evolutiva requerida (ex: Fire Stone).\n\n` +
    `───────────────────────────────\n` +
    `🔟 *CLÃS, TÍTULOS E CONQUISTAS*\n` +
    `• *${p}clan* ── Crie ou entre em um Clã com seus amigos para somar pontos e disputar o ranking de clãs.\n` +
    `• *${p}doar @user [moedas]* ── Transfira PokéCoins para outro jogador.\n` +
    `• *${p}trocar @user* ── Inicie uma troca segura de Pokémon com outro jogador.\n` +
    `• *${p}missoes* ── Complete missões diárias para bônus extras.\n` +
    `• *${p}conquistas* e *${p}titulos* ── Desbloqueie conquistas e ostente títulos no seu perfil!\n\n` +
    `───────────────────────────────\n` +
    `💡 *DICA:* Toque nos botões abaixo para navegar pelos menus do bot!`
````

Linha 3391:
````javascript
buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 MENU POKÉMON', id: `${p}menupoke` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '👤 MEU PERFIL', id: `${p}pk perfil` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ MEU TIME', id: `${p}pk time` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏥 CURAR TIME', id: `${p}pk curar` }) }
  ]
````


### Retorno de cmdTutorial — [start/dados/src/funcs/pokemon/commands/handler.js:3316](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:3316>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdTutorial:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, '⚡ MMORPG Pokémon • Guia Completo', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:538](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:538>) até linha 542.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'pktutorial':
      case 'tutorialpoke':
      case 'poketutorial':
      case 'tutorial':
        return await cmdTutorial(sock, msg, prefix);
````

### Funções vinculadas

- [cmdTutorial — start/dados/src/funcs/pokemon/commands/handler.js:3316](../funcoes/F00457.md)
- [getSystemSetting — start/dados/src/funcs/pokemon/core/database.js:599](../funcoes/F00516.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)


# C0685 — !pkpkhelp

---
**Comando(s):** `!pkpkhelp` / `!pkpkajuda` / `!pkmenupoke` / `!pkmenupokemon` / `!pkmenupk` / `!pkpkmenu` / `!pkpokemenu` / `!pkpokemonmenu` / `!pk pkpkhelp` / `!pokemon pkpkhelp` / `!pk pkpkajuda` / `!pokemon pkpkajuda` / `!pk menupoke` / `!pokemon menupoke` / `!pk pkmenupoke` / `!pokemon pkmenupoke` / `!pk menupokemon` / `!pokemon menupokemon` / `!pk pkmenupokemon` / `!pokemon pkmenupokemon` / `!pk menupk` / `!pokemon menupk` / `!pk pkmenupk` / `!pokemon pkmenupk` / `!pk pkpkmenu` / `!pokemon pkpkmenu` / `!pk pokemenu` / `!pokemon pokemenu` / `!pk pkpokemenu` / `!pokemon pkpokemenu` / `!pk pokemonmenu` / `!pokemon pokemonmenu` / `!pk pkpokemonmenu` / `!pokemon pkpokemonmenu`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:544](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:544>) até linha 552.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'pkhelp':
      case 'pkajuda':
      case 'menupoke':
      case 'menupokemon':
      case 'menupk':
      case 'pkmenu':
      case 'pokemenu':
      case 'pokemonmenu':
        return null;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.


# C0686 — !pokedono menucampeonato

---
**Comando(s):** `!pokedono menucampeonato` / `!pokedono campeonato`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:189 — `reply`:

````javascript
reply(sock, msg, '❌ O comando *!menucampeonato* deve ser utilizado dentro de um grupo!')
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:205 — `reply`:

````javascript
reply(sock, msg, text)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:210 — `reply`:

````javascript
reply(sock, msg, '✅ *Modo Campeonato DESATIVADO neste grupo.* As batalhas retornaram ao modo convencional.')
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:215 — `reply`:

````javascript
reply(sock, msg, `❌ *Formato inválido!* Use: *${prefix}menucampeonato tempo [5-300]* (segundos por turno)`)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:218 — `reply`:

````javascript
reply(sock, msg, `⏱️ *Tempo por turno atualizado para ${val} segundos* neste grupo!`)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:223 — `reply`:

````javascript
reply(sock, msg, `❌ *Formato inválido!* Use: *${prefix}menucampeonato trocas [0-10]* (limite de trocas por jogador)`)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:226 — `reply`:

````javascript
reply(sock, msg, `🔄 *Limite de trocas por jogador atualizado para ${val}* neste grupo! (Ultrapassar este limite resultará em desqualificação)`)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:247 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, helpText, 'Painel Admin Pokedono', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 185:
````javascript
remoteJid = msg.key.remoteJid
````

Linha 193:
````javascript
val = parseInt(args[2])
````

Linha 195:
````javascript
current = getGroupChampionshipSettings(remoteJid)
````

Linha 199:
````javascript
text = `🏆 *MODO CAMPEONATO ATIVADO NESTE GRUPO!* 🏆\n\n` +
          `A partir de agora, todas as batalhas neste grupo seguirão as regras de campeonato:\n` +
          `• ⏱️ Tempo por turno: *${current.championship_turn_time}s*\n` +
          `• 🔄 Limite de trocas: *${current.championship_max_switches} por jogador*\n` +
          `• 🏃 Fugir da batalha = *Derrota Imediata*\n` +
          `• 🚫 Sem recompensas de XP, PokéCoins ou ELO (Apenas a mensagem especial de campeão!).`
````

Linha 230:
````javascript
statusStr = current.championship_mode === 1 ? '🟢 ATIVADO' : '🔴 DESATIVADO'
````

Linha 231:
````javascript
helpText = `🏆 *PAINEL ADMINISTRATIVO DO MODO CAMPEONATO* 🏆\n\n` +
        `• Status no Grupo: *${statusStr}*\n` +
        `• ⏱️ Tempo por Turno: *${current.championship_turn_time} segundos*\n` +
        `• 🔄 Limite de Trocas: *${current.championship_max_switches} por partida*\n\n` +
        `💡 *Comandos de Configuração (Exclusivos para o Dono):*\n` +
        `👉 *${prefix}menucampeonato ativar* - Ativa o modo campeonato neste grupo\n` +
        `👉 *${prefix}menucampeonato desativar* - Desativa o modo campeonato neste grupo\n` +
        `👉 *${prefix}menucampeonato tempo [segundos]* - Define tempo limite por turno\n` +
        `👉 *${prefix}menucampeonato trocas [quantidade]* - Define limite de trocas por jogador`
````

Linha 241:
````javascript
buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: current.championship_mode === 1 ? '🔴 DESATIVAR CAMPEONATO' : '🟢 ATIVAR CAMPEONATO', id: `${prefix}menucampeonato ${current.championship_mode === 1 ? 'desativar' : 'ativar'}` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⏱️ TEMPO 30S', id: `${prefix}menucampeonato tempo 30` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🔄 MAX 2 TROCAS', id: `${prefix}menucampeonato trocas 2` }) }
      ]
````



### Retorno de getGroupChampionshipSettings — [start/dados/src/funcs/pokemon/core/database.js:612](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/database.js:612>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 614:
````javascript
return { championship_mode: 0, championship_turn_time: 30, championship_max_switches: 2 };
````

Linha 617:
````javascript
return {
    championship_mode: row?.championship_mode || 0,
    championship_turn_time: row?.championship_turn_time ?? 30,
    championship_max_switches: row?.championship_max_switches ?? 2
  };
````

Montagem dos retornos:

Linha 613:
````javascript
db = getDB()
````

Linha 616:
````javascript
row = db.prepare('SELECT championship_mode, championship_turn_time, championship_max_switches FROM group_settings WHERE group_id = ?').get(groupId)
````

### Retorno de updateGroupChampionshipSettings — [start/dados/src/funcs/pokemon/core/database.js:624](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/database.js:624>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, helpText, 'Painel Admin Pokedono', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
188: se (!isGroup)
197: se (action === 'ativar' || action === 'on' || action === '1')
208: se (action === 'desativar' || action === 'off' || action === '0')
213: se (action === 'tempo' || action === 'tempoturno')
214: se (isNaN(val) || val < 5 || val > 300)
221: se (action === 'trocas' || action === 'limitetrocas')
222: se (isNaN(val) || val < 0 || val > 10)
````
Barreiras locais de papel/contexto:

start/dados/src/funcs/pokemon/commands/pokedono.js:188
````javascript
if (!isGroup) {
        return await reply(sock, msg, '❌ O comando *!menucampeonato* deve ser utilizado dentro de um grupo!');
      }
````

**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:183](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:183>) até linha 248.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'menucampeonato':
    case 'campeonato': {
      const remoteJid = msg.key.remoteJid;
      const isGroup = remoteJid.endsWith('@g.us');

      if (!isGroup) {
        return await reply(sock, msg, '❌ O comando *!menucampeonato* deve ser utilizado dentro de um grupo!');
      }

      const action = (args[1] || '').toLowerCase();
      const val = parseInt(args[2]);

      const current = getGroupChampionshipSettings(remoteJid);

      if (action === 'ativar' || action === 'on' || action === '1') {
        updateGroupChampionshipSettings(remoteJid, { championship_mode: 1 });
        const text = `🏆 *MODO CAMPEONATO ATIVADO NESTE GRUPO!* 🏆\n\n` +
          `A partir de agora, todas as batalhas neste grupo seguirão as regras de campeonato:\n` +
          `• ⏱️ Tempo por turno: *${current.championship_turn_time}s*\n` +
          `• 🔄 Limite de trocas: *${current.championship_max_switches} por jogador*\n` +
          `• 🏃 Fugir da batalha = *Derrota Imediata*\n` +
          `• 🚫 Sem recompensas de XP, PokéCoins ou ELO (Apenas a mensagem especial de campeão!).`;
        return await reply(sock, msg, text);
      }

      if (action === 'desativar' || action === 'off' || action === '0') {
        updateGroupChampionshipSettings(remoteJid, { championship_mode: 0 });
        return await reply(sock, msg, '✅ *Modo Campeonato DESATIVADO neste grupo.* As batalhas retornaram ao modo convencional.');
      }

      if (action === 'tempo' || action === 'tempoturno') {
        if (isNaN(val) || val < 5 || val > 300) {
          return await reply(sock, msg, `❌ *Formato inválido!* Use: *${prefix}menucampeonato tempo [5-300]* (segundos por turno)`);
        }
        updateGroupChampionshipSettings(remoteJid, { championship_turn_time: val });
        return await reply(sock, msg, `⏱️ *Tempo por turno atualizado para ${val} segundos* neste grupo!`);
      }

      if (action === 'trocas' || action === 'limitetrocas') {
        if (isNaN(val) || val < 0 || val > 10) {
          return await reply(sock, msg, `❌ *Formato inválido!* Use: *${prefix}menucampeonato trocas [0-10]* (limite de trocas por jogador)`);
        }
        updateGroupChampionshipSettings(remoteJid, { championship_max_switches: val });
        return await reply(sock, msg, `🔄 *Limite de trocas por jogador atualizado para ${val}* neste grupo! (Ultrapassar este limite resultará em desqualificação)`);
      }

      // Painel principal do Campeonato
      const statusStr = current.championship_mode === 1 ? '🟢 ATIVADO' : '🔴 DESATIVADO';
      const helpText = `🏆 *PAINEL ADMINISTRATIVO DO MODO CAMPEONATO* 🏆\n\n` +
        `• Status no Grupo: *${statusStr}*\n` +
        `• ⏱️ Tempo por Turno: *${current.championship_turn_time} segundos*\n` +
        `• 🔄 Limite de Trocas: *${current.championship_max_switches} por partida*\n\n` +
        `💡 *Comandos de Configuração (Exclusivos para o Dono):*\n` +
        `👉 *${prefix}menucampeonato ativar* - Ativa o modo campeonato neste grupo\n` +
        `👉 *${prefix}menucampeonato desativar* - Desativa o modo campeonato neste grupo\n` +
        `👉 *${prefix}menucampeonato tempo [segundos]* - Define tempo limite por turno\n` +
        `👉 *${prefix}menucampeonato trocas [quantidade]* - Define limite de trocas por jogador`;

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: current.championship_mode === 1 ? '🔴 DESATIVAR CAMPEONATO' : '🟢 ATIVAR CAMPEONATO', id: `${prefix}menucampeonato ${current.championship_mode === 1 ? 'desativar' : 'ativar'}` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⏱️ TEMPO 30S', id: `${prefix}menucampeonato tempo 30` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🔄 MAX 2 TROCAS', id: `${prefix}menucampeonato trocas 2` }) }
      ];

      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, helpText, 'Painel Admin Pokedono', buttons, msg);
    }
````

### Funções vinculadas

- [getGroupChampionshipSettings — start/dados/src/funcs/pokemon/core/database.js:612](../funcoes/F00518.md)
- [updateGroupChampionshipSettings — start/dados/src/funcs/pokemon/core/database.js:624](../funcoes/F00519.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`remoteJid.endsWith`, `(args[1] || '').toLowerCase`, `parseInt`, `isNaN`, `JSON.stringify`


# C0687 — !pokedono setgrupoficial

---
**Comando(s):** `!pokedono setgrupoficial` / `!pokedono setgrupo` / `!pokedono linkgrupo` / `!pokedono grupoficial`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:264 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:273 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ *Link do Grupo Oficial Pokémon atualizado com sucesso!*\n\nNovo Link:\n${newUrl}`, 'Painel Admin Pokedono', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 254:
````javascript
newUrl = args[1]
````

Linha 256:
````javascript
currentUrl = getSystemSetting('pokemon_group_url', 'Não configurado')
````

Linha 257:
````javascript
text = `💬 *_\`CONFIGURAR LINK DO GRUPO OFICIAL\`_* 💬\n\n` +
          `• Link Atual: *${currentUrl}*\n\n` +
          `💡 *Como usar:*\n` +
          `• *${prefix}pokedono setgrupoficial https://chat.whatsapp.com/Exemplo*`
````

Linha 261:
````javascript
buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ]
````

Linha 269:
````javascript
buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 VER MENU POKÉMON', id: `${prefix}menupoke` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ]
````



### Retorno de getSystemSetting — [start/dados/src/funcs/pokemon/core/database.js:599](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/database.js:599>)

### Retorno de setSystemSetting — [start/dados/src/funcs/pokemon/core/database.js:606](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/database.js:606>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin', buttons, msg)

sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ *Link do Grupo Oficial Pokémon atualizado com sucesso!*\n\nNovo Link:\n${newUrl}`, 'Painel Admin Pokedono', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
255: se (!newUrl || !newUrl.startsWith('http'))
````

**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:250](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:250>) até linha 274.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'setgrupoficial':
    case 'setgrupo':
    case 'linkgrupo':
    case 'grupoficial': {
      const newUrl = args[1];
      if (!newUrl || !newUrl.startsWith('http')) {
        const currentUrl = getSystemSetting('pokemon_group_url', 'Não configurado');
        const text = `💬 *_\`CONFIGURAR LINK DO GRUPO OFICIAL\`_* 💬\n\n` +
          `• Link Atual: *${currentUrl}*\n\n` +
          `💡 *Como usar:*\n` +
          `• *${prefix}pokedono setgrupoficial https://chat.whatsapp.com/Exemplo*`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin', buttons, msg);
      }

      setSystemSetting('pokemon_group_url', newUrl);

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 VER MENU POKÉMON', id: `${prefix}menupoke` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];
      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ *Link do Grupo Oficial Pokémon atualizado com sucesso!*\n\nNovo Link:\n${newUrl}`, 'Painel Admin Pokedono', buttons, msg);
    }
````

### Funções vinculadas

- [getSystemSetting — start/dados/src/funcs/pokemon/core/database.js:599](../funcoes/F00516.md)
- [setSystemSetting — start/dados/src/funcs/pokemon/core/database.js:606](../funcoes/F00517.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`newUrl.startsWith`, `JSON.stringify`


# C0688 — !pokedono stats

---
**Comando(s):** `!pokedono stats` / `!pokedono estatisticas`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:296 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 278:
````javascript
totalTrainers = db.prepare('SELECT COUNT(*) as c FROM trainers').get().c
````

Linha 279:
````javascript
totalPokemon = db.prepare('SELECT COUNT(*) as c FROM pokemon').get().c
````

Linha 280:
````javascript
totalShiny = db.prepare('SELECT COUNT(*) as c FROM pokemon WHERE is_shiny = 1').get().c
````

Linha 281:
````javascript
totalLegendary = db.prepare("SELECT COUNT(*) as c FROM pokemon WHERE rarity IN ('lendario','mitico')").get().c
````

Linha 282:
````javascript
totalGroups = db.prepare('SELECT COUNT(*) as c FROM group_settings').get().c
````

Linha 284:
````javascript
text = `📊 *_\`ESTATÍSTICAS GLOBAIS DO SISTEMA\`_* 📊\n\n`
````

Linha 285:
````javascript
text += `👥 Treinadores Cadastrados: *${totalTrainers}*\n`
````

Linha 286:
````javascript
text += `🎮 Pokémon Capturados: *${totalPokemon}*\n`
````

Linha 287:
````javascript
text += `✨ Pokémon Shinies: *${totalShiny}*\n`
````

Linha 288:
````javascript
text += `⭐ Pokémon Lendários: *${totalLegendary}*\n`
````

Linha 289:
````javascript
text += `🏠 Grupos Ativos: *${totalGroups}*\n`
````

Linha 291:
````javascript
buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏆 TOP GLOBAL', id: `${prefix}pokedono topglobal` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ]
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:276](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:276>) até linha 297.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'stats':
    case 'estatisticas': {
      const totalTrainers = db.prepare('SELECT COUNT(*) as c FROM trainers').get().c;
      const totalPokemon = db.prepare('SELECT COUNT(*) as c FROM pokemon').get().c;
      const totalShiny = db.prepare('SELECT COUNT(*) as c FROM pokemon WHERE is_shiny = 1').get().c;
      const totalLegendary = db.prepare("SELECT COUNT(*) as c FROM pokemon WHERE rarity IN ('lendario','mitico')").get().c;
      const totalGroups = db.prepare('SELECT COUNT(*) as c FROM group_settings').get().c;

      let text = `📊 *_\`ESTATÍSTICAS GLOBAIS DO SISTEMA\`_* 📊\n\n`;
      text += `👥 Treinadores Cadastrados: *${totalTrainers}*\n`;
      text += `🎮 Pokémon Capturados: *${totalPokemon}*\n`;
      text += `✨ Pokémon Shinies: *${totalShiny}*\n`;
      text += `⭐ Pokémon Lendários: *${totalLegendary}*\n`;
      text += `🏠 Grupos Ativos: *${totalGroups}*\n`;

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏆 TOP GLOBAL', id: `${prefix}pokedono topglobal` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];

      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg);
    }
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`db.prepare('SELECT COUNT(*) as c FROM trainers').get`, `db.prepare`, `db.prepare('SELECT COUNT(*) as c FROM pokemon').get`, `db.prepare('SELECT COUNT(*) as c FROM pokemon WHERE is_shiny = 1').get`, `db.prepare("SELECT COUNT(*) as c FROM pokemon WHERE rarity IN ('lendario','mitico')").get`, `db.prepare('SELECT COUNT(*) as c FROM group_settings').get`, `JSON.stringify`


# C0689 — !pokedono darcoins

---
**Comando(s):** `!pokedono darcoins` / `!pokedono enviarcoins` / `!pokedono doarcoins`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:315 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:325 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ *${amount.toLocaleString()} PokéCoins* foram adicionados com sucesso para @${targetId.split('@')[0]}!`, 'Painel Admin Pokedono', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 303:
````javascript
amount = parseInt(remainingArgs[0]) || 0
````

Linha 306:
````javascript
text = `💰 *_\`ENVIAR POKÉCOINS PARA UM TREINADOR\`_* 💰\n\n` +
          `💡 *Como usar (marcando, por número ou respondendo):*\n` +
          `• Marcando: *${prefix}pokedono enviarcoins @usuario 10000*\n` +
          `• Por número: *${prefix}pokedono enviarcoins +5516993563248 50000*\n` +
          `• Por número: *${prefix}pokedono enviarcoins 5516993563248 50000*\n` +
          `• Respondendo: *${prefix}pokedono enviarcoins 10000*`
````

Linha 312:
````javascript
buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ]
````

Linha 322:
````javascript
buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ]
````



### Retorno de parseTargetUserAndArgs — [start/dados/src/funcs/pokemon/commands/pokedono.js:128](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:128>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 139:
````javascript
return { targetId: mentioned, remainingArgs: args.slice(2) };
````

Linha 141:
````javascript
return { targetId: mentioned, remainingArgs: args.slice(1) };
````

Linha 148:
````javascript
return { targetId: firstArg, remainingArgs: args.slice(2) };
````

Linha 152:
````javascript
return { targetId: `${digits}@s.whatsapp.net`, remainingArgs: args.slice(2) };
````

Linha 159:
````javascript
return { targetId: participant, remainingArgs: args.slice(1) };
````

Linha 165:
````javascript
return { targetId: fallbackUserId, remainingArgs: args.slice(1) };
````

Linha 168:
````javascript
return { targetId: null, remainingArgs: args.slice(1) };
````

Montagem dos retornos:

Linha 129:
````javascript
contextInfo = msg.message?.extendedTextMessage?.contextInfo ||
                      msg.message?.imageMessage?.contextInfo ||
                      msg.message?.buttonsResponseMessage?.contextInfo ||
                      msg.message?.interactiveResponseMessage?.contextInfo
````

Linha 135:
````javascript
mentioned = contextInfo?.mentionedJid?.[0]
````

Linha 137:
````javascript
firstArg = args[1] || ''
````

Linha 145:
````javascript
firstArg = args[1]?.trim() || ''
````

Linha 150:
````javascript
digits = firstArg.replace(/\D/g, '')
````

Linha 157:
````javascript
participant = contextInfo?.participant
````

### Retorno de getOrCreateTrainer — [start/dados/src/funcs/pokemon/core/trainer.js:25](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/trainer.js:25>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin', buttons, msg)

sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ *${amount.toLocaleString()} PokéCoins* foram adicionados com sucesso para @${targetId.split('@')[0]}!`, 'Painel Admin Pokedono', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
305: se (!targetId || !amount)
````

**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:299](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:299>) até linha 326.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'darcoins':
    case 'enviarcoins':
    case 'doarcoins': {
      const { targetId, remainingArgs } = parseTargetUserAndArgs(msg, args, userId);
      const amount = parseInt(remainingArgs[0]) || 0;

      if (!targetId || !amount) {
        const text = `💰 *_\`ENVIAR POKÉCOINS PARA UM TREINADOR\`_* 💰\n\n` +
          `💡 *Como usar (marcando, por número ou respondendo):*\n` +
          `• Marcando: *${prefix}pokedono enviarcoins @usuario 10000*\n` +
          `• Por número: *${prefix}pokedono enviarcoins +5516993563248 50000*\n` +
          `• Por número: *${prefix}pokedono enviarcoins 5516993563248 50000*\n` +
          `• Respondendo: *${prefix}pokedono enviarcoins 10000*`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin', buttons, msg);
      }

      getOrCreateTrainer(targetId, msg.key.remoteJid);
      db.prepare('UPDATE trainers SET pokecoins = pokecoins + ?, updated_at = ? WHERE id = ?')
        .run(amount, Date.now(), targetId);

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];
      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ *${amount.toLocaleString()} PokéCoins* foram adicionados com sucesso para @${targetId.split('@')[0]}!`, 'Painel Admin Pokedono', buttons, msg);
    }
````

### Funções vinculadas

- [parseTargetUserAndArgs — start/dados/src/funcs/pokemon/commands/pokedono.js:128](../funcoes/F00486.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`parseInt`, `JSON.stringify`, `db.prepare('UPDATE trainers SET pokecoins = pokecoins + ?, updated_at = ? WHERE id = ?')
        .run`, `db.prepare`, `Date.now`, `amount.toLocaleString`, `targetId.split`


# C0690 — !pokedono darxp

---
**Comando(s):** `!pokedono darxp` / `!pokedono enviarxp` / `!pokedono doarxp`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:344 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:357 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ *${amount.toLocaleString()} XP* adicionados para @${targetId.split('@')[0]}! (Novo Nível: *${newLevel}*)`, 'Painel Admin Pokedono', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 332:
````javascript
amount = parseInt(remainingArgs[0]) || 0
````

Linha 335:
````javascript
text = `⭐ *_\`ENVIAR XP DE TREINADOR\`_* ⭐\n\n` +
          `💡 *Como usar (marcando, por número ou respondendo):*\n` +
          `• Marcando: *${prefix}pokedono enviarxp @usuario 5000*\n` +
          `• Por número: *${prefix}pokedono enviarxp +5516993563248 10000*\n` +
          `• Por número: *${prefix}pokedono enviarxp 5516993563248 10000*\n` +
          `• Respondendo: *${prefix}pokedono enviarxp 5000*`
````

Linha 341:
````javascript
buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ]
````

Linha 347:
````javascript
trainer = getOrCreateTrainer(targetId, msg.key.remoteJid)
````

Linha 348:
````javascript
newExp = (trainer.exp || 0) + amount
````

Linha 349:
````javascript
newLevel = Math.min(1000, Math.floor(1 + Math.sqrt(newExp / 50)))
````

Linha 354:
````javascript
buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ]
````



### Retorno de parseTargetUserAndArgs — [start/dados/src/funcs/pokemon/commands/pokedono.js:128](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:128>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 139:
````javascript
return { targetId: mentioned, remainingArgs: args.slice(2) };
````

Linha 141:
````javascript
return { targetId: mentioned, remainingArgs: args.slice(1) };
````

Linha 148:
````javascript
return { targetId: firstArg, remainingArgs: args.slice(2) };
````

Linha 152:
````javascript
return { targetId: `${digits}@s.whatsapp.net`, remainingArgs: args.slice(2) };
````

Linha 159:
````javascript
return { targetId: participant, remainingArgs: args.slice(1) };
````

Linha 165:
````javascript
return { targetId: fallbackUserId, remainingArgs: args.slice(1) };
````

Linha 168:
````javascript
return { targetId: null, remainingArgs: args.slice(1) };
````

Montagem dos retornos:

Linha 129:
````javascript
contextInfo = msg.message?.extendedTextMessage?.contextInfo ||
                      msg.message?.imageMessage?.contextInfo ||
                      msg.message?.buttonsResponseMessage?.contextInfo ||
                      msg.message?.interactiveResponseMessage?.contextInfo
````

Linha 135:
````javascript
mentioned = contextInfo?.mentionedJid?.[0]
````

Linha 137:
````javascript
firstArg = args[1] || ''
````

Linha 145:
````javascript
firstArg = args[1]?.trim() || ''
````

Linha 150:
````javascript
digits = firstArg.replace(/\D/g, '')
````

Linha 157:
````javascript
participant = contextInfo?.participant
````

### Retorno de getOrCreateTrainer — [start/dados/src/funcs/pokemon/core/trainer.js:25](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/trainer.js:25>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin', buttons, msg)

sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ *${amount.toLocaleString()} XP* adicionados para @${targetId.split('@')[0]}! (Novo Nível: *${newLevel}*)`, 'Painel Admin Pokedono', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
334: se (!targetId || !amount)
````

**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:328](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:328>) até linha 358.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'darxp':
    case 'enviarxp':
    case 'doarxp': {
      const { targetId, remainingArgs } = parseTargetUserAndArgs(msg, args, userId);
      const amount = parseInt(remainingArgs[0]) || 0;

      if (!targetId || !amount) {
        const text = `⭐ *_\`ENVIAR XP DE TREINADOR\`_* ⭐\n\n` +
          `💡 *Como usar (marcando, por número ou respondendo):*\n` +
          `• Marcando: *${prefix}pokedono enviarxp @usuario 5000*\n` +
          `• Por número: *${prefix}pokedono enviarxp +5516993563248 10000*\n` +
          `• Por número: *${prefix}pokedono enviarxp 5516993563248 10000*\n` +
          `• Respondendo: *${prefix}pokedono enviarxp 5000*`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin', buttons, msg);
      }

      const trainer = getOrCreateTrainer(targetId, msg.key.remoteJid);
      const newExp = (trainer.exp || 0) + amount;
      const newLevel = Math.min(1000, Math.floor(1 + Math.sqrt(newExp / 50)));

      db.prepare('UPDATE trainers SET exp = ?, level = ?, updated_at = ? WHERE id = ?')
        .run(newExp, newLevel, Date.now(), targetId);

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];
      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ *${amount.toLocaleString()} XP* adicionados para @${targetId.split('@')[0]}! (Novo Nível: *${newLevel}*)`, 'Painel Admin Pokedono', buttons, msg);
    }
````

### Funções vinculadas

- [parseTargetUserAndArgs — start/dados/src/funcs/pokemon/commands/pokedono.js:128](../funcoes/F00486.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`parseInt`, `JSON.stringify`, `Math.min`, `Math.floor`, `Math.sqrt`, `db.prepare('UPDATE trainers SET exp = ?, level = ?, updated_at = ? WHERE id = ?')
        .run`, `db.prepare`, `Date.now`, `amount.toLocaleString`, `targetId.split`


# C0691 — !pokedono daritem

---
**Comando(s):** `!pokedono daritem` / `!pokedono enviaritem` / `!pokedono doaritem` / `!pokedono darball` / `!pokedono enviarball`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:379 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:396 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ *${qty}x ${item.emoji || '📦'} ${item.name || itemKey}* enviados com sucesso para @${targetId.split('@')[0]}!`, 'Painel Admin Pokedono', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 366:
````javascript
itemKey = remainingArgs[0]?.toLowerCase()
````

Linha 367:
````javascript
qty = parseInt(remainingArgs[1]) || 1
````

Linha 370:
````javascript
text = `🎒 *_\`ENVIAR ITEM PARA UM TREINADOR\`_* 🎒\n\n` +
          `💡 *Como usar (marcando, por número ou respondendo):*\n` +
          `• Marcando: *${prefix}pokedono enviaritem @usuario masterball 5*\n` +
          `• Por número: *${prefix}pokedono enviaritem +5516993563248 ultraball 10*\n` +
          `• Por número: *${prefix}pokedono enviaritem 5516993563248 rare_candy 3*\n` +
          `• Respondendo: *${prefix}pokedono enviaritem masterball 5*`
````

Linha 376:
````javascript
buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ]
````

Linha 382:
````javascript
item = SHOP_ITEMS[itemKey] || POKEBALLS[itemKey] || BERRIES[itemKey] || { name: itemKey, category: 'items', emoji: '📦' }
````

Linha 393:
````javascript
buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ]
````



### Retorno de parseTargetUserAndArgs — [start/dados/src/funcs/pokemon/commands/pokedono.js:128](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:128>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 139:
````javascript
return { targetId: mentioned, remainingArgs: args.slice(2) };
````

Linha 141:
````javascript
return { targetId: mentioned, remainingArgs: args.slice(1) };
````

Linha 148:
````javascript
return { targetId: firstArg, remainingArgs: args.slice(2) };
````

Linha 152:
````javascript
return { targetId: `${digits}@s.whatsapp.net`, remainingArgs: args.slice(2) };
````

Linha 159:
````javascript
return { targetId: participant, remainingArgs: args.slice(1) };
````

Linha 165:
````javascript
return { targetId: fallbackUserId, remainingArgs: args.slice(1) };
````

Linha 168:
````javascript
return { targetId: null, remainingArgs: args.slice(1) };
````

Montagem dos retornos:

Linha 129:
````javascript
contextInfo = msg.message?.extendedTextMessage?.contextInfo ||
                      msg.message?.imageMessage?.contextInfo ||
                      msg.message?.buttonsResponseMessage?.contextInfo ||
                      msg.message?.interactiveResponseMessage?.contextInfo
````

Linha 135:
````javascript
mentioned = contextInfo?.mentionedJid?.[0]
````

Linha 137:
````javascript
firstArg = args[1] || ''
````

Linha 145:
````javascript
firstArg = args[1]?.trim() || ''
````

Linha 150:
````javascript
digits = firstArg.replace(/\D/g, '')
````

Linha 157:
````javascript
participant = contextInfo?.participant
````

### Retorno de getOrCreateTrainer — [start/dados/src/funcs/pokemon/core/trainer.js:25](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/trainer.js:25>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin', buttons, msg)

sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ *${qty}x ${item.emoji || '📦'} ${item.name || itemKey}* enviados com sucesso para @${targetId.split('@')[0]}!`, 'Painel Admin Pokedono', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
369: se (!targetId || !itemKey)
387: se (!settings[cat])
````

**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:360](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:360>) até linha 397.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'daritem':
    case 'enviaritem':
    case 'doaritem':
    case 'darball':
    case 'enviarball': {
      const { targetId, remainingArgs } = parseTargetUserAndArgs(msg, args, userId);
      const itemKey = remainingArgs[0]?.toLowerCase();
      const qty = parseInt(remainingArgs[1]) || 1;

      if (!targetId || !itemKey) {
        const text = `🎒 *_\`ENVIAR ITEM PARA UM TREINADOR\`_* 🎒\n\n` +
          `💡 *Como usar (marcando, por número ou respondendo):*\n` +
          `• Marcando: *${prefix}pokedono enviaritem @usuario masterball 5*\n` +
          `• Por número: *${prefix}pokedono enviaritem +5516993563248 ultraball 10*\n` +
          `• Por número: *${prefix}pokedono enviaritem 5516993563248 rare_candy 3*\n` +
          `• Respondendo: *${prefix}pokedono enviaritem masterball 5*`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin', buttons, msg);
      }

      const item = SHOP_ITEMS[itemKey] || POKEBALLS[itemKey] || BERRIES[itemKey] || { name: itemKey, category: 'items', emoji: '📦' };
      const cat = item.category || (POKEBALLS[itemKey] ? 'balls' : BERRIES[itemKey] ? 'berries' : 'items');

      getOrCreateTrainer(targetId, msg.key.remoteJid);
      const settings = JSON.parse(db.prepare('SELECT settings FROM trainers WHERE id = ?').get(targetId)?.settings || '{}');
      if (!settings[cat]) settings[cat] = {};
      settings[cat][itemKey] = (settings[cat][itemKey] || 0) + qty;

      db.prepare('UPDATE trainers SET settings = ?, updated_at = ? WHERE id = ?')
        .run(JSON.stringify(settings), Date.now(), targetId);

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];
      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ *${qty}x ${item.emoji || '📦'} ${item.name || itemKey}* enviados com sucesso para @${targetId.split('@')[0]}!`, 'Painel Admin Pokedono', buttons, msg);
    }
````

### Funções vinculadas

- [parseTargetUserAndArgs — start/dados/src/funcs/pokemon/commands/pokedono.js:128](../funcoes/F00486.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`remainingArgs[0]?.toLowerCase`, `parseInt`, `JSON.stringify`, `JSON.parse`, `db.prepare('SELECT settings FROM trainers WHERE id = ?').get`, `db.prepare`, `db.prepare('UPDATE trainers SET settings = ?, updated_at = ? WHERE id = ?')
        .run`, `Date.now`, `targetId.split`


# C0692 — !pokedono darpokemon

---
**Comando(s):** `!pokedono darpokemon` / `!pokedono enviarpokemon` / `!pokedono doarpokemon` / `!pokedono givepokemon` / `!pokedono sendpokemon`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:417 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:434 — `reply`:

````javascript
reply(sock, msg, '❌ Pokémon não encontrado!')
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:446 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
          sock, msg.key.remoteJid,
          null,
          `✅ *${formatPokemonName(pokeData.name)}* Nv.${level} ${isShiny ? '✨ (Shiny)' : ''} foi adicionado com sucesso para @${targetId.split('@')[0]}! (ID: #${created.id})`,
          'Painel Admin Pokedono', buttons, msg
        )
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:453 — `reply`:

````javascript
reply(sock, msg, `❌ Erro ao entregar Pokémon: ${e.message}`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 405:
````javascript
pokeSearch = remainingArgs[0]
````

Linha 408:
````javascript
text = `🎁 *_\`ENVIAR POKÉMON PARA UM TREINADOR\`_* 🎁\n\n` +
          `💡 *Como usar (marcando, por número ou respondendo):*\n` +
          `• Marcando: *${prefix}pokedono enviarpokemon @usuario mewtwo*\n` +
          `• Por número: *${prefix}pokedono enviarpokemon +5516993563248 charizard shiny*\n` +
          `• Por número: *${prefix}pokedono enviarpokemon 5516993563248 rayquaza 100 shiny*\n` +
          `• Respondendo: *${prefix}pokedono enviarpokemon mewtwo shiny*`
````

Linha 414:
````javascript
buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ]
````

Linha 420:
````javascript
level = 50
````

Linha 421:
````javascript
isShiny = false
````

Linha 423:
````javascript
i = 1
````

Linha 424:
````javascript
val = remainingArgs[i].toLowerCase()
````

Linha 426:
````javascript
isShiny = true
````

Linha 428:
````javascript
parsedLvl = parseInt(val)
````

Linha 429:
````javascript
level = parsedLvl
````

Linha 433:
````javascript
pokeData = await getPokemon(pokeSearch)
````

Linha 438:
````javascript
created = await createPokemon(targetId, msg.key.remoteJid, pokeData.id, {
          level,
          isShiny,
          caughtIn: 'masterball'
        })
````

Linha 443:
````javascript
buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ]
````



### Retorno de parseTargetUserAndArgs — [start/dados/src/funcs/pokemon/commands/pokedono.js:128](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:128>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 139:
````javascript
return { targetId: mentioned, remainingArgs: args.slice(2) };
````

Linha 141:
````javascript
return { targetId: mentioned, remainingArgs: args.slice(1) };
````

Linha 148:
````javascript
return { targetId: firstArg, remainingArgs: args.slice(2) };
````

Linha 152:
````javascript
return { targetId: `${digits}@s.whatsapp.net`, remainingArgs: args.slice(2) };
````

Linha 159:
````javascript
return { targetId: participant, remainingArgs: args.slice(1) };
````

Linha 165:
````javascript
return { targetId: fallbackUserId, remainingArgs: args.slice(1) };
````

Linha 168:
````javascript
return { targetId: null, remainingArgs: args.slice(1) };
````

Montagem dos retornos:

Linha 129:
````javascript
contextInfo = msg.message?.extendedTextMessage?.contextInfo ||
                      msg.message?.imageMessage?.contextInfo ||
                      msg.message?.buttonsResponseMessage?.contextInfo ||
                      msg.message?.interactiveResponseMessage?.contextInfo
````

Linha 135:
````javascript
mentioned = contextInfo?.mentionedJid?.[0]
````

Linha 137:
````javascript
firstArg = args[1] || ''
````

Linha 145:
````javascript
firstArg = args[1]?.trim() || ''
````

Linha 150:
````javascript
digits = firstArg.replace(/\D/g, '')
````

Linha 157:
````javascript
participant = contextInfo?.participant
````

### Retorno de getPokemon — [start/dados/src/funcs/pokemon/core/pokeapi.js:348](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/pokeapi.js:348>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 381:
````javascript
return result;
````

Linha 399:
````javascript
return formResult;
````

Linha 423:
````javascript
return formResult;
````

Linha 442:
````javascript
return formResult;
````

Linha 468:
````javascript
return fallbackResult;
````

Montagem dos retornos:

Linha 349:
````javascript
cleanKey = String(idOrName).toLowerCase().trim()
````

Linha 354:
````javascript
numId = parseInt(cleanKey)
````

Linha 356:
````javascript
result = null
````

Linha 360:
````javascript
local = localPokeApi.getPokemon(cleanKey)
````

Linha 362:
````javascript
result = {
        id: local.id,
        name: local.name,
        height: local.height,
        weight: local.weight,
        base_experience: local.baseExperience,
        types: local.types.map(t => typeof t === 'string' ? { type: { name: t } } : t),
        stats: Array.isArray(local.stats)
          ? local.stats.map(s => typeof s.stat === 'object' ? s : { base_stat: s.base_stat || s.value || 50, stat: { name: s.name || s.stat } })
          : Object.entries(local.stats || {}).map(([name, value]) => ({ base_stat: value, stat: { name } })),
        abilities: local.abilities || [],
        moves: local.moves || [],
        isFuzzyMatch: Boolean(local.isFuzzyMatch),
        originalQuery: local.originalQuery || null
      }
````

Linha 389:
````javascript
formInfo = SPECIAL_FORM_MAP[numId]
````

Linha 390:
````javascript
basePoke = await getPokemon(formInfo.speciesId || formInfo.base)
````

Linha 392:
````javascript
formResult = {
        ...basePoke,
        id: numId,
        name: formInfo.name
      }
````

Linha 405:
````javascript
normKey = cleanKey.replace(/\s+/g, '-')
````

Linha 406:
````javascript
matchedFormId = Object.keys(SPECIAL_FORM_MAP).find(id => {
      const fn = SPECIAL_FORM_MAP[id].name.toLowerCase();
      return fn === cleanKey || fn === normKey;
    })
````

Linha 407:
````javascript
fn = SPECIAL_FORM_MAP[id].name.toLowerCase()
````

Linha 412:
````javascript
fId = parseInt(matchedFormId)
````

Linha 413:
````javascript
formInfo = SPECIAL_FORM_MAP[fId]
````

Linha 414:
````javascript
basePoke = await getPokemon(formInfo.speciesId || formInfo.base)
````

Linha 416:
````javascript
formResult = {
          ...basePoke,
          id: fId,
          name: formInfo.name
        }
````

Linha 430:
````javascript
baseName = cleanKey.split('-')[0]
````

Linha 431:
````javascript
basePoke = await getPokemon(baseName)
````

Linha 433:
````javascript
foundEntry = Object.entries(SPECIAL_FORM_MAP).find(([_, info]) => info.name === cleanKey)
````

Linha 434:
````javascript
formId = foundEntry ? parseInt(foundEntry[0]) : basePoke.id
````

Linha 435:
````javascript
formResult = {
        ...basePoke,
        id: formId,
        name: cleanKey
      }
````

Linha 447:
````javascript
id = !isNaN(numId) ? numId : 25
````

Linha 448:
````javascript
fallbackName = typeof idOrName === 'string' && isNaN(idOrName) ? cleanKey : `pokemon-${id}`
````

Linha 449:
````javascript
fallbackResult = {
    id,
    name: fallbackName,
    height: 4,
    weight: 60,
    base_experience: 100,
    types: [{ type: { name: 'normal' } }],
    stats: [
      { base_stat: 45, stat: { name: 'hp' } },
      { base_stat: 49, stat: { name: 'attack' } },
      { base_stat: 49, stat: { name: 'defense' } },
      { base_stat: 65, stat: { name: 'special-attack' } },
      { base_stat: 65, stat: { name: 'special-defense' } },
      { base_stat: 45, stat: { name: 'speed' } }
    ],
    abilities: []
  }
````

### Retorno de getOrCreateTrainer — [start/dados/src/funcs/pokemon/core/trainer.js:25](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/trainer.js:25>)

### Retorno de createPokemon — [start/dados/src/funcs/pokemon/core/trainer.js:135](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/trainer.js:135>)

### Retorno de formatPokemonName — [start/dados/src/funcs/pokemon/core/pokeapi.js:1026](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/pokeapi.js:1026>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1027:
````javascript
return 'Pokémon Desconhecido';
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin', buttons, msg)

sendInteractiveMessage(
          sock, msg.key.remoteJid,
          null,
          `✅ *${formatPokemonName(pokeData.name)}* Nv.${level} ${isShiny ? '✨ (Shiny)' : ''} foi adicionado com sucesso para @${targetId.split('@')[0]}! (ID: #${created.id})`,
          'Painel Admin Pokedono', buttons, msg
        )
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
407: se (!targetId || !pokeSearch)
425: se (val === 'shiny' || val === 'true')
427: se (!isNaN(parseInt(val)))
429: se (parsedLvl > 0 && parsedLvl <= 1000)
434: se (!pokeData)
````

**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:399](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:399>) até linha 455.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'darpokemon':
    case 'enviarpokemon':
    case 'doarpokemon':
    case 'givepokemon':
    case 'sendpokemon': {
      const { targetId, remainingArgs } = parseTargetUserAndArgs(msg, args, userId);
      const pokeSearch = remainingArgs[0];

      if (!targetId || !pokeSearch) {
        const text = `🎁 *_\`ENVIAR POKÉMON PARA UM TREINADOR\`_* 🎁\n\n` +
          `💡 *Como usar (marcando, por número ou respondendo):*\n` +
          `• Marcando: *${prefix}pokedono enviarpokemon @usuario mewtwo*\n` +
          `• Por número: *${prefix}pokedono enviarpokemon +5516993563248 charizard shiny*\n` +
          `• Por número: *${prefix}pokedono enviarpokemon 5516993563248 rayquaza 100 shiny*\n` +
          `• Respondendo: *${prefix}pokedono enviarpokemon mewtwo shiny*`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin', buttons, msg);
      }

      let level = 50;
      let isShiny = false;

      for (let i = 1; i < remainingArgs.length; i++) {
        const val = remainingArgs[i].toLowerCase();
        if (val === 'shiny' || val === 'true') {
          isShiny = true;
        } else if (!isNaN(parseInt(val))) {
          const parsedLvl = parseInt(val);
          if (parsedLvl > 0 && parsedLvl <= 1000) level = parsedLvl;
        }
      }

      const pokeData = await getPokemon(pokeSearch);
      if (!pokeData) return await reply(sock, msg, '❌ Pokémon não encontrado!');

      try {
        getOrCreateTrainer(targetId, msg.key.remoteJid);
        const created = await createPokemon(targetId, msg.key.remoteJid, pokeData.id, {
          level,
          isShiny,
          caughtIn: 'masterball'
        });
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(
          sock, msg.key.remoteJid,
          null,
          `✅ *${formatPokemonName(pokeData.name)}* Nv.${level} ${isShiny ? '✨ (Shiny)' : ''} foi adicionado com sucesso para @${targetId.split('@')[0]}! (ID: #${created.id})`,
          'Painel Admin Pokedono', buttons, msg
        );
      } catch (e) {
        return await reply(sock, msg, `❌ Erro ao entregar Pokémon: ${e.message}`);
      }
    }
````

### Funções vinculadas

- [parseTargetUserAndArgs — start/dados/src/funcs/pokemon/commands/pokedono.js:128](../funcoes/F00486.md)
- [getPokemon — start/dados/src/funcs/pokemon/core/pokeapi.js:348](../funcoes/F00557.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [createPokemon — start/dados/src/funcs/pokemon/core/trainer.js:135](../funcoes/F00624.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
- [getRandomNature — start/dados/src/funcs/pokemon/core/pokeapi.js:1016](../funcoes/F00570.md)
- [generateIVs — start/dados/src/funcs/pokemon/core/pokeapi.js:994](../funcoes/F00567.md)
- [generateEVs — start/dados/src/funcs/pokemon/core/pokeapi.js:1009](../funcoes/F00569.md)
- [calculateStats — start/dados/src/funcs/pokemon/core/pokeapi.js:955](../funcoes/F00565.md)
- [generateMovesForPokemon — start/dados/src/funcs/pokemon/core/trainer.js:652](../funcoes/F00644.md)
- [getParty — start/dados/src/funcs/pokemon/core/trainer.js:290](../funcoes/F00627.md)
- [parsePokemon — start/dados/src/funcs/pokemon/core/trainer.js:508](../funcoes/F00638.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [roll — start/dados/src/funcs/pokemon/core/pokeapi.js:995](../funcoes/F00568.md)
- [calcStat — start/dados/src/funcs/pokemon/core/pokeapi.js:975](../funcoes/F00566.md)
- [addMove — start/dados/src/funcs/pokemon/core/trainer.js:668](../funcoes/F00645.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`JSON.stringify`, `remainingArgs[i].toLowerCase`, `isNaN`, `parseInt`, `targetId.split`


# C0693 — !pokedono darcosmetico

---
**Comando(s):** `!pokedono darcosmetico` / `!pokedono doarcosmetico` / `!pokedono darfundo` / `!pokedono doarfundo` / `!pokedono darborda` / `!pokedono doarborda` / `!pokedono doar`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:484 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:493 — `reply`:

````javascript
reply(sock, msg, errText)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:502 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
        sock, msg.key.remoteJid,
        null,
        `✅ *${quantity}x ${cosmetic.emoji} ${cosmetic.name}* (${cosmetic.type.toUpperCase()}) doado(s) com sucesso para *@${targetId.split('@')[0]}*!`,
        'Painel Admin Pokedono',
        buttons, msg
      )
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 465:
````javascript
itemSearch = remainingArgs[0]?.toLowerCase()
````

Linha 466:
````javascript
quantity = parseInt(remainingArgs[1]) || 1
````

Linha 471:
````javascript
text = `🎁 *_\`DOAR COSMÉTICO (FUNDO OU BORDA)\`_* 🎁\n\n`
````

Linha 472:
````javascript
text += `💡 *Como usar:*\n`
````

Linha 473:
````javascript
text += `• Marcando: *${prefix}pokedono doar @usuario bordadourada*\n`
````

Linha 474:
````javascript
text += `• Por número: *${prefix}pokedono doar 5516993563248 fundosafaridourado*\n`
````

Linha 475:
````javascript
text += `• Respondendo: *${prefix}pokedono doar bordadourada*\n\n`
````

Linha 476:
````javascript
text += `📜 *Cosméticos Disponíveis:*\n`
````

Linha 478:
````javascript
text += `• ${cos.emoji} *${cos.name}* (\`${cos.id}\`) - Tipo: ${cos.type.toUpperCase()}\n`
````

Linha 481:
````javascript
buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ]
````

Linha 487:
````javascript
cosmetic = getCosmetic(itemSearch)
````

Linha 489:
````javascript
errText = `❌ Cosmético "${itemSearch}" não foi encontrado!\n\n📜 *Cosméticos Cadastrados:*\n`
````

Linha 491:
````javascript
errText += `• ${cos.emoji} *${cos.name}* (\`${cos.id}\`)\n`
````

Linha 499:
````javascript
buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ]
````



### Retorno de parseTargetUserAndArgs — [start/dados/src/funcs/pokemon/commands/pokedono.js:128](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:128>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 139:
````javascript
return { targetId: mentioned, remainingArgs: args.slice(2) };
````

Linha 141:
````javascript
return { targetId: mentioned, remainingArgs: args.slice(1) };
````

Linha 148:
````javascript
return { targetId: firstArg, remainingArgs: args.slice(2) };
````

Linha 152:
````javascript
return { targetId: `${digits}@s.whatsapp.net`, remainingArgs: args.slice(2) };
````

Linha 159:
````javascript
return { targetId: participant, remainingArgs: args.slice(1) };
````

Linha 165:
````javascript
return { targetId: fallbackUserId, remainingArgs: args.slice(1) };
````

Linha 168:
````javascript
return { targetId: null, remainingArgs: args.slice(1) };
````

Montagem dos retornos:

Linha 129:
````javascript
contextInfo = msg.message?.extendedTextMessage?.contextInfo ||
                      msg.message?.imageMessage?.contextInfo ||
                      msg.message?.buttonsResponseMessage?.contextInfo ||
                      msg.message?.interactiveResponseMessage?.contextInfo
````

Linha 135:
````javascript
mentioned = contextInfo?.mentionedJid?.[0]
````

Linha 137:
````javascript
firstArg = args[1] || ''
````

Linha 145:
````javascript
firstArg = args[1]?.trim() || ''
````

Linha 150:
````javascript
digits = firstArg.replace(/\D/g, '')
````

Linha 157:
````javascript
participant = contextInfo?.participant
````

### Retorno de getCosmeticRegistry — [start/dados/src/funcs/pokemon/core/cosmetics.js:50](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/cosmetics.js:50>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 84:
````javascript
return registry;
````

Montagem dos retornos:

Linha 51:
````javascript
registry = new Map()
````

### Retorno de getCosmetic — [start/dados/src/funcs/pokemon/core/cosmetics.js:90](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/cosmetics.js:90>)

### Retorno de getOrCreateTrainer — [start/dados/src/funcs/pokemon/core/trainer.js:25](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/trainer.js:25>)

### Retorno de giveCosmetic — [start/dados/src/funcs/pokemon/core/cosmetics.js:137](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/cosmetics.js:137>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 140:
````javascript
return { success: false, message: `❌ Cosmético com ID "${itemId}" não foi encontrado!` };
````

Linha 149:
````javascript
return {
    success: true,
    cosmetic,
    message: `✅ Entregue: *${quantity}x ${cosmetic.emoji} ${cosmetic.name}*!`
  };
````

Montagem dos retornos:

Linha 138:
````javascript
cosmetic = getCosmetic(itemId)
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg)

sendInteractiveMessage(
        sock, msg.key.remoteJid,
        null,
        `✅ *${quantity}x ${cosmetic.emoji} ${cosmetic.name}* (${cosmetic.type.toUpperCase()}) doado(s) com sucesso para *@${targetId.split('@')[0]}*!`,
        'Painel Admin Pokedono',
        buttons, msg
      )
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
470: se (!targetId || !itemSearch)
488: se (!cosmetic)
````

**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:457](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:457>) até linha 509.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'darcosmetico':
    case 'doarcosmetico':
    case 'darfundo':
    case 'doarfundo':
    case 'darborda':
    case 'doarborda':
    case 'doar': {
      const { targetId, remainingArgs } = parseTargetUserAndArgs(msg, args, userId);
      const itemSearch = remainingArgs[0]?.toLowerCase();
      const quantity = parseInt(remainingArgs[1]) || 1;

      const registry = getCosmeticRegistry();

      if (!targetId || !itemSearch) {
        let text = `🎁 *_\`DOAR COSMÉTICO (FUNDO OU BORDA)\`_* 🎁\n\n`;
        text += `💡 *Como usar:*\n`;
        text += `• Marcando: *${prefix}pokedono doar @usuario bordadourada*\n`;
        text += `• Por número: *${prefix}pokedono doar 5516993563248 fundosafaridourado*\n`;
        text += `• Respondendo: *${prefix}pokedono doar bordadourada*\n\n`;
        text += `📜 *Cosméticos Disponíveis:*\n`;
        for (const cos of registry) {
          text += `• ${cos.emoji} *${cos.name}* (\`${cos.id}\`) - Tipo: ${cos.type.toUpperCase()}\n`;
        }

        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg);
      }

      const cosmetic = getCosmetic(itemSearch);
      if (!cosmetic) {
        let errText = `❌ Cosmético "${itemSearch}" não foi encontrado!\n\n📜 *Cosméticos Cadastrados:*\n`;
        for (const cos of registry) {
          errText += `• ${cos.emoji} *${cos.name}* (\`${cos.id}\`)\n`;
        }
        return await reply(sock, msg, errText);
      }

      getOrCreateTrainer(targetId, msg.key.remoteJid);
      const res = giveCosmetic(targetId, cosmetic.id, quantity);

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];
      return await sendInteractiveMessage(
        sock, msg.key.remoteJid,
        null,
        `✅ *${quantity}x ${cosmetic.emoji} ${cosmetic.name}* (${cosmetic.type.toUpperCase()}) doado(s) com sucesso para *@${targetId.split('@')[0]}*!`,
        'Painel Admin Pokedono',
        buttons, msg
      );
    }
````

### Funções vinculadas

- [parseTargetUserAndArgs — start/dados/src/funcs/pokemon/commands/pokedono.js:128](../funcoes/F00486.md)
- [getCosmeticRegistry — start/dados/src/funcs/pokemon/core/cosmetics.js:50](../funcoes/F00502.md)
- [getCosmetic — start/dados/src/funcs/pokemon/core/cosmetics.js:90](../funcoes/F00503.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [giveCosmetic — start/dados/src/funcs/pokemon/core/cosmetics.js:137](../funcoes/F00506.md)
- [getCosmeticsDir — start/dados/src/funcs/pokemon/core/cosmetics.js:17](../funcoes/F00501.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [getTrainerCosmetics — start/dados/src/funcs/pokemon/core/cosmetics.js:100](../funcoes/F00504.md)
- [saveTrainerCosmetics — start/dados/src/funcs/pokemon/core/cosmetics.js:123](../funcoes/F00505.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`remainingArgs[0]?.toLowerCase`, `parseInt`, `cos.type.toUpperCase`, `JSON.stringify`, `cosmetic.type.toUpperCase`, `targetId.split`


# C0694 — !pokedono adicionarfundo

---
**Comando(s):** `!pokedono adicionarfundo` / `!pokedono addfundo` / `!pokedono adicionafundo`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdAddCosmetic — [start/dados/src/funcs/pokemon/commands/pokedono.js:55](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:55>)

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:58 — `reply`:

````javascript
reply(sock, msg, `❌ Por favor informe o nome do ${type}!\n\n💡 *Como usar:*\n1. Responda (marque) uma imagem no chat enviando:\n   *${exampleCmd}*\n2. Ou envie uma nova foto com a legenda:\n   *${exampleCmd}*`)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:64 — `reply`:

````javascript
reply(sock, msg, `❌ Nenhuma imagem foi encontrada na sua mensagem!\n\n💡 *Como usar:*\n• Responda (marque) uma imagem no chat enviando:\n  *${exampleCmd}*\n• Ou envie uma foto diretamente com a legenda:\n  *${exampleCmd}*`)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:69 — `reply`:

````javascript
reply(sock, msg, '❌ O nome fornecido é inválido. Use apenas letras e números.')
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:87 — `reply`:

````javascript
reply(sock, msg, `❌ Erro ao salvar o arquivo do cosmético: ${err.message}`)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:101 — `reply`:

````javascript
reply(sock, msg, text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 57:
````javascript
exampleCmd = type === 'fundo' ? `${prefix}adicionarfundo fundotigrinho` : `${prefix}adicionarborda bordadourada2`
````

Linha 63:
````javascript
exampleCmd = type === 'fundo' ? `${prefix}adicionarfundo ${cosmeticName}` : `${prefix}adicionarborda ${cosmeticName}`
````

Linha 67:
````javascript
cleanName = cosmeticName.toLowerCase().trim().replace(/[^a-z0-9_]/g, '')
````

Linha 73:
````javascript
cleanName = `borda_${cleanName}`
````

Linha 75:
````javascript
cleanName = `fundo_${cleanName}`
````

Linha 78:
````javascript
cosmeticsDir = getCosmeticsDir()
````

Linha 83:
````javascript
filePath = join(cosmeticsDir, `${cleanName}.png`)
````

Linha 90:
````javascript
cosmetic = getCosmetic(cleanName)
````

Linha 91:
````javascript
displayName = cosmetic ? cosmetic.name : cleanName
````

Linha 93:
````javascript
text = `🎨 *NOVO ${type.toUpperCase()} ADICIONADO COM SUCESSO!* 🎨\n\n` +
    `• 🏷️ *ID:* \`${cleanName}\`\n` +
    `• 📌 *Nome:* *${displayName}*\n` +
    `• 📁 *Tipo:* *${type.toUpperCase()}*\n` +
    `• 📂 *Salvo em:* \`${filePath}\`\n\n` +
    `💡 *Como doar este item para treinadores:*\n` +
    `• *${prefix}pokedono doar @usuario ${cleanName}*`
````


### Retorno de cmdAddCosmetic — [start/dados/src/funcs/pokemon/commands/pokedono.js:55](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:55>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdAddCosmetic:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:511](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:511>) até linha 516.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'adicionarfundo':
    case 'addfundo':
    case 'adicionafundo': {
      const cosmeticName = args.slice(1).join('_').trim();
      return await cmdAddCosmetic(sock, msg, 'fundo', cosmeticName, prefix);
    }
````

### Funções vinculadas

- [cmdAddCosmetic — start/dados/src/funcs/pokemon/commands/pokedono.js:55](../funcoes/F00483.md)
- [downloadMediaFromMsg — start/dados/src/funcs/pokemon/commands/pokedono.js:15](../funcoes/F00482.md)
- [getCosmeticsDir — start/dados/src/funcs/pokemon/core/cosmetics.js:17](../funcoes/F00501.md)
- [getCosmetic — start/dados/src/funcs/pokemon/core/cosmetics.js:90](../funcoes/F00503.md)
- [getCosmeticRegistry — start/dados/src/funcs/pokemon/core/cosmetics.js:50](../funcoes/F00502.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args.slice(1).join('_').trim`, `args.slice(1).join`, `args.slice`


# C0695 — !pokedono adicionarborda

---
**Comando(s):** `!pokedono adicionarborda` / `!pokedono addborda` / `!pokedono adicionaborda`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdAddCosmetic — [start/dados/src/funcs/pokemon/commands/pokedono.js:55](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:55>)

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:58 — `reply`:

````javascript
reply(sock, msg, `❌ Por favor informe o nome do ${type}!\n\n💡 *Como usar:*\n1. Responda (marque) uma imagem no chat enviando:\n   *${exampleCmd}*\n2. Ou envie uma nova foto com a legenda:\n   *${exampleCmd}*`)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:64 — `reply`:

````javascript
reply(sock, msg, `❌ Nenhuma imagem foi encontrada na sua mensagem!\n\n💡 *Como usar:*\n• Responda (marque) uma imagem no chat enviando:\n  *${exampleCmd}*\n• Ou envie uma foto diretamente com a legenda:\n  *${exampleCmd}*`)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:69 — `reply`:

````javascript
reply(sock, msg, '❌ O nome fornecido é inválido. Use apenas letras e números.')
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:87 — `reply`:

````javascript
reply(sock, msg, `❌ Erro ao salvar o arquivo do cosmético: ${err.message}`)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:101 — `reply`:

````javascript
reply(sock, msg, text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 57:
````javascript
exampleCmd = type === 'fundo' ? `${prefix}adicionarfundo fundotigrinho` : `${prefix}adicionarborda bordadourada2`
````

Linha 63:
````javascript
exampleCmd = type === 'fundo' ? `${prefix}adicionarfundo ${cosmeticName}` : `${prefix}adicionarborda ${cosmeticName}`
````

Linha 67:
````javascript
cleanName = cosmeticName.toLowerCase().trim().replace(/[^a-z0-9_]/g, '')
````

Linha 73:
````javascript
cleanName = `borda_${cleanName}`
````

Linha 75:
````javascript
cleanName = `fundo_${cleanName}`
````

Linha 78:
````javascript
cosmeticsDir = getCosmeticsDir()
````

Linha 83:
````javascript
filePath = join(cosmeticsDir, `${cleanName}.png`)
````

Linha 90:
````javascript
cosmetic = getCosmetic(cleanName)
````

Linha 91:
````javascript
displayName = cosmetic ? cosmetic.name : cleanName
````

Linha 93:
````javascript
text = `🎨 *NOVO ${type.toUpperCase()} ADICIONADO COM SUCESSO!* 🎨\n\n` +
    `• 🏷️ *ID:* \`${cleanName}\`\n` +
    `• 📌 *Nome:* *${displayName}*\n` +
    `• 📁 *Tipo:* *${type.toUpperCase()}*\n` +
    `• 📂 *Salvo em:* \`${filePath}\`\n\n` +
    `💡 *Como doar este item para treinadores:*\n` +
    `• *${prefix}pokedono doar @usuario ${cleanName}*`
````


### Retorno de cmdAddCosmetic — [start/dados/src/funcs/pokemon/commands/pokedono.js:55](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:55>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdAddCosmetic:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:518](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:518>) até linha 523.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'adicionarborda':
    case 'addborda':
    case 'adicionaborda': {
      const cosmeticName = args.slice(1).join('_').trim();
      return await cmdAddCosmetic(sock, msg, 'borda', cosmeticName, prefix);
    }
````

### Funções vinculadas

- [cmdAddCosmetic — start/dados/src/funcs/pokemon/commands/pokedono.js:55](../funcoes/F00483.md)
- [downloadMediaFromMsg — start/dados/src/funcs/pokemon/commands/pokedono.js:15](../funcoes/F00482.md)
- [getCosmeticsDir — start/dados/src/funcs/pokemon/core/cosmetics.js:17](../funcoes/F00501.md)
- [getCosmetic — start/dados/src/funcs/pokemon/core/cosmetics.js:90](../funcoes/F00503.md)
- [getCosmeticRegistry — start/dados/src/funcs/pokemon/core/cosmetics.js:50](../funcoes/F00502.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args.slice(1).join('_').trim`, `args.slice(1).join`, `args.slice`


# C0696 — !pokedono tempospawn

---
**Comando(s):** `!pokedono tempospawn` / `!pokedono settempospawn` / `!pokedono spawntempo` / `!pokedono setspawntempo`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:530 — `reply`:

````javascript
reply(sock, msg, '❌ Apenas o dono do bot pode alterar o tempo de spawn dos grupos!')
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:547 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando de Administrador', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:575 — `reply`:

````javascript
reply(sock, msg, text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 533:
````javascript
minutesInput = parseInt(args[1])
````

Linha 534:
````javascript
targetGroup = args[2] ? args[2].trim() : msg.key.remoteJid
````

Linha 537:
````javascript
text = `⏳ *_\`DEFINIR TEMPO DE SPAWN DE GRUPO\`_* ⏳\n\n` +
          `💡 *Como usar:*\n` +
          `• *${prefix}tempospawn 10* ➔ Define o tempo de spawn do grupo atual para 10 minutos.\n` +
          `• *${prefix}tempospawn 15 1203630123456789@g.us* ➔ Define o tempo para um grupo específico pelo ID.\n\n` +
          `📌 *Tempo Mínimo:* 1 minuto. (O padrão é 15 minutos)`
````

Linha 542:
````javascript
buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⏱️ 10 MINUTOS', id: `${prefix}tempospawn 10` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⏱️ 15 MINUTOS', id: `${prefix}tempospawn 15` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⏱️ 20 MINUTOS', id: `${prefix}tempospawn 20` }) }
        ]
````

Linha 551:
````javascript
targetGroup = `${targetGroup}@g.us`
````

Linha 554:
````javascript
db = getDB()
````

Linha 555:
````javascript
settings = db.prepare('SELECT * FROM group_settings WHERE group_id = ?').get(targetGroup)
````

Linha 562:
````javascript
settings = db.prepare('SELECT * FROM group_settings WHERE group_id = ?').get(targetGroup)
````

Linha 567:
````javascript
isCurrentGroup = targetGroup === msg.key.remoteJid
````

Linha 568:
````javascript
targetDisplay = isCurrentGroup ? 'neste grupo' : `no grupo \`${targetGroup}\``
````

Linha 570:
````javascript
text = `✅ *TEMPO DE SPAWN ATUALIZADO COM SUCESSO!* ✅\n\n` +
        `⏱️ *Novo Intervalo:* ~*${minutesInput} minutos*\n` +
        `📍 *Grupo:* ${targetDisplay}\n` +
        `⚡ *Status do AutoSpawn:* ${settings?.pokemon_enabled ? '🟢 Ativado (Timer reiniciado com o novo tempo)' : '🔴 Desativado (O tempo de ' + minutesInput + ' min será usado quando ativar o ModoPoke)'}`
````


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### sendSpawnMessageWithButtons — [start/dados/src/funcs/pokemon/commands/handler.js:3892](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:3892>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3992 — `sendMessage`:

````javascript
activeSock.sendMessage(targetId, { interactiveMessage }, opts)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4017 — `sendMessage`:

````javascript
activeSock.sendMessage(targetId, { interactiveMessage }, opts)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4029 — `sendMessage`:

````javascript
fallbackSock.sendMessage(targetId, { image: { url: spawn.officialArtUrl }, caption: spawnMsg }, opts)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4031 — `sendMessage`:

````javascript
fallbackSock.sendMessage(targetId, { text: spawnMsg }, opts)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4059 — `sendMessage`:

````javascript
fallbackSock.sendMessage(targetId, { image: imgBuffer, caption: spawnMsg }, opts)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4061 — `sendMessage`:

````javascript
fallbackSock.sendMessage(targetId, { image: { url: spawn.officialArtUrl }, caption: spawnMsg }, opts)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4063 — `sendMessage`:

````javascript
fallbackSock.sendMessage(targetId, { text: spawnMsg }, opts)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 3894:
````javascript
activeSock = getPokemonSocket() || sock
````

Linha 3895:
````javascript
spawnMsg = formatSpawnMessage(spawn)
````

Linha 3901:
````javascript
ballRows = Object.entries(POKEBALLS).map(([key, ball]) => ({
    header: `${ball.emoji} ${ball.name}`,
    title: `Usar ${ball.name}`,
    description: `${ball.description} | Taxa: ${ball.catchRate}x`,
    id: `${prefix}pk capturar ${key}`
  }))
````

Linha 3908:
````javascript
berryRows = Object.entries(BERRIES).map(([key, berry]) => ({
    header: `${berry.emoji} ${berry.name}`,
    title: `Usar ${berry.name}`,
    description: `Bônus: ${berry.catchBonus}x na taxa de captura`,
    id: `${prefix}pk berry ${key}`
  }))
````

Linha 3915:
````javascript
buttons = [
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '🔴 ESCOLHER POKÉBOLA',
        sections: [{ title: 'Opções de Pokébolas', rows: ballRows }]
      })
    },
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '🍓 USAR BERRY',
        sections: [{ title: 'Berries de Suporte', rows: berryRows }]
      })
    },
    {
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({
        display_text: '🔴 POKÉ BALL',
        id: `${prefix}pk capturar pokeball`
      })
    },
    {
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({
        display_text: '🔵 GREAT BALL',
        id: `${prefix}pk capturar greatball`
      })
    },
    {
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({
        display_text: '🟡 ULTRA BALL',
        id: `${prefix}pk capturar ultraball`
      })
    }
  ]
````

Linha 3960:
````javascript
spawnImage = null
````

Linha 3962:
````javascript
spawnImage = await generateSpawnCard(spawn)
````

Linha 3965:
````javascript
spawnImage = { url: spawn.officialArtUrl }
````

Linha 3969:
````javascript
media = await prepareWAMessageMedia({
            image: spawnImage,
            mimetype: 'image/png'
          }, {
            upload: activeSock.waUploadToServer,
            mediaCache: undefined,
            logger: undefined
          })
````

Linha 3978:
````javascript
interactiveMessage = {
            header: {
              title: '🌿 POKÉMON SELVAGEM APARECEU!',
              hasMediaAttachment: true,
              imageMessage: media.imageMessage
            },
            body: { text: spawnMsg },
            footer: { text: 'Clique nos botões para escolher a Pokébola ou Berry e capturar!' },
            nativeFlowMessage: {
              buttons,
              messageVersion: 1
            }
          }
````

Linha 4004:
````javascript
interactiveMessage = {
      header: {
        title: '🌿 POKÉMON SELVAGEM APARECEU!',
        hasMediaAttachment: false
      },
      body: { text: spawnMsg },
      footer: { text: 'Clique nos botões para escolher a Pokébola ou Berry e capturar!' },
      nativeFlowMessage: {
        buttons,
        messageVersion: 1
      }
    }
````

Linha 4056:
````javascript
imgBuffer = null
````

Linha 4057:
````javascript
imgBuffer = await generateSpawnCard(spawn)
````


#### checkAndUpdateBiome — [start/dados/src/funcs/pokemon/core/spawn.js:215](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/spawn.js:215>)

Envio em start/dados/src/funcs/pokemon/core/spawn.js:242 — `sendMessage`:

````javascript
sock.sendMessage(groupId, { image: buffer, caption: text })
````

Envio em start/dados/src/funcs/pokemon/core/spawn.js:244 — `sendMessage`:

````javascript
sock.sendMessage(groupId, { text })
````

Envio em start/dados/src/funcs/pokemon/core/spawn.js:247 — `sendMessage`:

````javascript
sock.sendMessage(groupId, { text })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 229:
````javascript
normalBiome = getCurrentBiomeByTime()
````

Linha 234:
````javascript
biomeData = BIOMES[normalBiome] || BIOMES.floresta
````

Linha 235:
````javascript
text = `🦁 *O EVENTO SAFARI TERMINOU!*\n\n` +
          `🌍 O grupo retornou ao bioma rotacional normal: ${biomeData.emoji} *${biomeData.name}*\n` +
          `💡 Use *!pkbioma* para ver os detalhes do bioma ativo.`
````

Linha 238:
````javascript
imgPath = getBiomeImagePath(normalBiome)
````

Linha 241:
````javascript
buffer = readFileSync(imgPath)
````


#### announceBiomeChange — [start/dados/src/funcs/pokemon/core/spawn.js:310](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/spawn.js:310>)

Envio em start/dados/src/funcs/pokemon/core/spawn.js:317 — `sendMessage`:

````javascript
sock.sendMessage(groupId, { image: buffer, caption: text })
````

Envio em start/dados/src/funcs/pokemon/core/spawn.js:322 — `sendMessage`:

````javascript
sock.sendMessage(groupId, { text })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 312:
````javascript
text = formatBiomeChangeMessage(newBiome)
````

Linha 313:
````javascript
imgPath = getBiomeImagePath(newBiome)
````

Linha 316:
````javascript
buffer = readFileSync(imgPath)
````


### Retorno de getDB — [start/dados/src/funcs/pokemon/core/database.js:641](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/database.js:641>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 643:
````javascript
return db;
````

### Retorno de startAutoSpawn — [start/dados/src/funcs/pokemon/commands/handler.js:4078](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:4078>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando de Administrador', buttons, msg)
````


Função sendSpawnMessageWithButtons:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sections: [{ title: 'Opções de Pokébolas', rows: ballRows }] (linha 3920)

sections: [{ title: 'Berries de Suporte', rows: berryRows }] (linha 3927)

generateSpawnCard(spawn)

prepareWAMessageMedia({
            image: spawnImage,
            mimetype: 'image/png'
          }, {
            upload: activeSock.waUploadToServer,
            mediaCache: undefined,
            logger: undefined
          })

image: spawnImage (linha 3970)

nativeFlowMessage: {
              buttons,
              messageVersion: 1
            } (linha 3986)

buttons: buttons (linha 3987)

interactiveMessage: interactiveMessage (linha 3992)

nativeFlowMessage: {
        buttons,
        messageVersion: 1
      } (linha 4011)

buttons: buttons (linha 4012)

interactiveMessage: interactiveMessage (linha 4017)

image: { url: spawn.officialArtUrl } (linha 4029)

generateSpawnCard(spawn)

image: imgBuffer (linha 4059)

image: { url: spawn.officialArtUrl } (linha 4061)
````


Função checkAndUpdateBiome:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
readFileSync(imgPath)

image: buffer (linha 242)
````


Função announceBiomeChange:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
readFileSync(imgPath)

image: buffer (linha 317)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
529: se (!isOwner)
536: se (isNaN(minutesInput) || minutesInput < 1)
550: se (!targetGroup.includes('@g.us'))
556: se (!settings)
563: se (settings && settings.pokemon_enabled)
````
Barreiras locais de papel/contexto:

start/dados/src/funcs/pokemon/commands/pokedono.js:529
````javascript
if (!isOwner) {
        return await reply(sock, msg, '❌ Apenas o dono do bot pode alterar o tempo de spawn dos grupos!');
      }
````

**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:525](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:525>) até linha 576.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'tempospawn':
    case 'settempospawn':
    case 'spawntempo':
    case 'setspawntempo': {
      if (!isOwner) {
        return await reply(sock, msg, '❌ Apenas o dono do bot pode alterar o tempo de spawn dos grupos!');
      }

      const minutesInput = parseInt(args[1]);
      let targetGroup = args[2] ? args[2].trim() : msg.key.remoteJid;

      if (isNaN(minutesInput) || minutesInput < 1) {
        const text = `⏳ *_\`DEFINIR TEMPO DE SPAWN DE GRUPO\`_* ⏳\n\n` +
          `💡 *Como usar:*\n` +
          `• *${prefix}tempospawn 10* ➔ Define o tempo de spawn do grupo atual para 10 minutos.\n` +
          `• *${prefix}tempospawn 15 1203630123456789@g.us* ➔ Define o tempo para um grupo específico pelo ID.\n\n` +
          `📌 *Tempo Mínimo:* 1 minuto. (O padrão é 15 minutos)`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⏱️ 10 MINUTOS', id: `${prefix}tempospawn 10` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⏱️ 15 MINUTOS', id: `${prefix}tempospawn 15` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⏱️ 20 MINUTOS', id: `${prefix}tempospawn 20` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando de Administrador', buttons, msg);
      }

      if (!targetGroup.includes('@g.us')) {
        targetGroup = `${targetGroup}@g.us`;
      }

      const db = getDB();
      let settings = db.prepare('SELECT * FROM group_settings WHERE group_id = ?').get(targetGroup);
      if (!settings) {
        db.prepare('INSERT OR IGNORE INTO group_settings (group_id, pokemon_enabled, spawn_timer_minutes) VALUES (?, 1, ?)').run(targetGroup, minutesInput);
      } else {
        db.prepare('UPDATE group_settings SET spawn_timer_minutes = ? WHERE group_id = ?').run(minutesInput, targetGroup);
      }

      settings = db.prepare('SELECT * FROM group_settings WHERE group_id = ?').get(targetGroup);
      if (settings && settings.pokemon_enabled) {
        startAutoSpawn(sock, targetGroup, minutesInput);
      }

      const isCurrentGroup = targetGroup === msg.key.remoteJid;
      const targetDisplay = isCurrentGroup ? 'neste grupo' : `no grupo \`${targetGroup}\``;

      const text = `✅ *TEMPO DE SPAWN ATUALIZADO COM SUCESSO!* ✅\n\n` +
        `⏱️ *Novo Intervalo:* ~*${minutesInput} minutos*\n` +
        `📍 *Grupo:* ${targetDisplay}\n` +
        `⚡ *Status do AutoSpawn:* ${settings?.pokemon_enabled ? '🟢 Ativado (Timer reiniciado com o novo tempo)' : '🔴 Desativado (O tempo de ' + minutesInput + ' min será usado quando ativar o ModoPoke)'}`;

      return await reply(sock, msg, text);
    }
````

### Funções vinculadas

- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [startAutoSpawn — start/dados/src/funcs/pokemon/commands/handler.js:4078](../funcoes/F00469.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [setPokemonSocket — start/dados/src/funcs/pokemon/commands/handler.js:3877](../funcoes/F00466.md)
- [getPokemonSocket — start/dados/src/funcs/pokemon/commands/handler.js:3883](../funcoes/F00467.md)
- [createWildSpawn — start/dados/src/funcs/pokemon/core/spawn.js:507](../funcoes/F00586.md)
- [sendSpawnMessageWithButtons — start/dados/src/funcs/pokemon/commands/handler.js:3892](../funcoes/F00468.md)
- [scheduleNext — start/dados/src/funcs/pokemon/commands/handler.js:4103](../funcoes/F00470.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [checkAndUpdateBiome — start/dados/src/funcs/pokemon/core/spawn.js:215](../funcoes/F00577.md)
- [getActiveGlobalEvent — start/dados/src/funcs/pokemon/core/spawn.js:347](../funcoes/F00581.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
- [selectRarity — start/dados/src/funcs/pokemon/core/spawn.js:357](../funcoes/F00582.md)
- [selectSpawnPokemon — start/dados/src/funcs/pokemon/core/spawn.js:404](../funcoes/F00583.md)
- [getWildLevel — start/dados/src/funcs/pokemon/core/spawn.js:460](../funcoes/F00584.md)
- [getPokemon — start/dados/src/funcs/pokemon/core/pokeapi.js:348](../funcoes/F00557.md)
- [addLog — start/dados/src/funcs/pokemon/core/logger.js:25](../funcoes/F00545.md)
- [formatSpawnMessage — start/dados/src/funcs/pokemon/core/spawn.js:672](../funcoes/F00590.md)
- [generateSpawnCard — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:2069](../funcoes/F00393.md)
- [getCurrentBiomeByTime — start/dados/src/funcs/pokemon/core/spawn.js:190](../funcoes/F00575.md)
- [getBiomeImagePath — start/dados/src/funcs/pokemon/core/database.js:427](../funcoes/F00512.md)
- [announceBiomeChange — start/dados/src/funcs/pokemon/core/spawn.js:310](../funcoes/F00579.md)
- [isBannedPokemon — start/dados/src/funcs/pokemon/core/spawn.js:106](../funcoes/F00574.md)
- [getCosmeticCanvasImage — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:24](../funcoes/F00373.md)
- [getOfficialArtUrl — start/dados/src/funcs/pokemon/core/pokeapi.js:1090](../funcoes/F00573.md)
- [loadImageSafe — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:94](../funcoes/F00376.md)
- [getSpriteUrl — start/dados/src/funcs/pokemon/core/pokeapi.js:1082](../funcoes/F00572.md)
- [drawText — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:2126](../funcoes/F00394.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [formatBiomeChangeMessage — start/dados/src/funcs/pokemon/core/spawn.js:328](../funcoes/F00580.md)
- [getTodayBiomes — start/dados/src/funcs/pokemon/core/spawn.js:204](../funcoes/F00576.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`parseInt`, `args[2].trim`, `isNaN`, `JSON.stringify`, `targetGroup.includes`, `db.prepare('SELECT * FROM group_settings WHERE group_id = ?').get`, `db.prepare`, `db.prepare('INSERT OR IGNORE INTO group_settings (group_id, pokemon_enabled, spawn_timer_minutes) VALUES (?, 1, ?)').run`, `db.prepare('UPDATE group_settings SET spawn_timer_minutes = ? WHERE group_id = ?').run`


# C0697 — !pokedono pegarpokemon

---
**Comando(s):** `!pokedono pegarpokemon` / `!pokedono pegar` / `!pokedono getpokemon`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:597 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Exclusivo do Dono', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:601 — `reply`:

````javascript
reply(sock, msg, '❌ Pokémon não encontrado!')
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:615 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
          sock, msg.key.remoteJid,
          null,
          `🎉 *${formatPokemonName(pokeData.name)}* Nv.${created.level} ${isShiny ? '✨ (Shiny)' : ''} foi adicionado à sua conta! (ID: #${created.id})`,
          'Painel Admin Pokedono', buttons, msg
        )
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:622 — `reply`:

````javascript
reply(sock, msg, `❌ Erro ao adicionar Pokémon: ${e.message}`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 581:
````javascript
pokeSearch = args[1]
````

Linha 582:
````javascript
isShiny = args[2] === 'shiny' || args[2] === 'true' || args[3] === 'shiny' || args[3] === 'true'
````

Linha 583:
````javascript
levelInput = parseInt(args[2])
````

Linha 584:
````javascript
level = !isNaN(levelInput) && levelInput > 0 ? levelInput : 100
````

Linha 587:
````javascript
text = `👑 *_\`PEGAR POKÉMON DE GRAÇA (DONO)\`_* 👑\n\n` +
          `💡 *Como usar:*\n` +
          `• *${prefix}pokedono pegarpokemon mewtwo*\n` +
          `• *${prefix}pokedono pegarpokemon rayquaza shiny*\n` +
          `• *${prefix}pokedono pegarpokemon charizard 100 shiny*`
````

Linha 592:
````javascript
buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '👑 PEGAR MEWTWO', id: `${prefix}pokedono pegarpokemon mewtwo` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '✨ PEGAR RAYQUAZA SHINY', id: `${prefix}pokedono pegarpokemon rayquaza shiny` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ]
````

Linha 600:
````javascript
pokeData = await getPokemon(pokeSearch)
````

Linha 605:
````javascript
created = await createPokemon(userId, msg.key.remoteJid, pokeData.id, {
          level,
          isShiny,
          caughtIn: 'masterball'
        })
````

Linha 610:
````javascript
buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 VER BOX', id: `${prefix}pk box` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ]
````



### Retorno de getPokemon — [start/dados/src/funcs/pokemon/core/pokeapi.js:348](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/pokeapi.js:348>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 381:
````javascript
return result;
````

Linha 399:
````javascript
return formResult;
````

Linha 423:
````javascript
return formResult;
````

Linha 442:
````javascript
return formResult;
````

Linha 468:
````javascript
return fallbackResult;
````

Montagem dos retornos:

Linha 349:
````javascript
cleanKey = String(idOrName).toLowerCase().trim()
````

Linha 354:
````javascript
numId = parseInt(cleanKey)
````

Linha 356:
````javascript
result = null
````

Linha 360:
````javascript
local = localPokeApi.getPokemon(cleanKey)
````

Linha 362:
````javascript
result = {
        id: local.id,
        name: local.name,
        height: local.height,
        weight: local.weight,
        base_experience: local.baseExperience,
        types: local.types.map(t => typeof t === 'string' ? { type: { name: t } } : t),
        stats: Array.isArray(local.stats)
          ? local.stats.map(s => typeof s.stat === 'object' ? s : { base_stat: s.base_stat || s.value || 50, stat: { name: s.name || s.stat } })
          : Object.entries(local.stats || {}).map(([name, value]) => ({ base_stat: value, stat: { name } })),
        abilities: local.abilities || [],
        moves: local.moves || [],
        isFuzzyMatch: Boolean(local.isFuzzyMatch),
        originalQuery: local.originalQuery || null
      }
````

Linha 389:
````javascript
formInfo = SPECIAL_FORM_MAP[numId]
````

Linha 390:
````javascript
basePoke = await getPokemon(formInfo.speciesId || formInfo.base)
````

Linha 392:
````javascript
formResult = {
        ...basePoke,
        id: numId,
        name: formInfo.name
      }
````

Linha 405:
````javascript
normKey = cleanKey.replace(/\s+/g, '-')
````

Linha 406:
````javascript
matchedFormId = Object.keys(SPECIAL_FORM_MAP).find(id => {
      const fn = SPECIAL_FORM_MAP[id].name.toLowerCase();
      return fn === cleanKey || fn === normKey;
    })
````

Linha 407:
````javascript
fn = SPECIAL_FORM_MAP[id].name.toLowerCase()
````

Linha 412:
````javascript
fId = parseInt(matchedFormId)
````

Linha 413:
````javascript
formInfo = SPECIAL_FORM_MAP[fId]
````

Linha 414:
````javascript
basePoke = await getPokemon(formInfo.speciesId || formInfo.base)
````

Linha 416:
````javascript
formResult = {
          ...basePoke,
          id: fId,
          name: formInfo.name
        }
````

Linha 430:
````javascript
baseName = cleanKey.split('-')[0]
````

Linha 431:
````javascript
basePoke = await getPokemon(baseName)
````

Linha 433:
````javascript
foundEntry = Object.entries(SPECIAL_FORM_MAP).find(([_, info]) => info.name === cleanKey)
````

Linha 434:
````javascript
formId = foundEntry ? parseInt(foundEntry[0]) : basePoke.id
````

Linha 435:
````javascript
formResult = {
        ...basePoke,
        id: formId,
        name: cleanKey
      }
````

Linha 447:
````javascript
id = !isNaN(numId) ? numId : 25
````

Linha 448:
````javascript
fallbackName = typeof idOrName === 'string' && isNaN(idOrName) ? cleanKey : `pokemon-${id}`
````

Linha 449:
````javascript
fallbackResult = {
    id,
    name: fallbackName,
    height: 4,
    weight: 60,
    base_experience: 100,
    types: [{ type: { name: 'normal' } }],
    stats: [
      { base_stat: 45, stat: { name: 'hp' } },
      { base_stat: 49, stat: { name: 'attack' } },
      { base_stat: 49, stat: { name: 'defense' } },
      { base_stat: 65, stat: { name: 'special-attack' } },
      { base_stat: 65, stat: { name: 'special-defense' } },
      { base_stat: 45, stat: { name: 'speed' } }
    ],
    abilities: []
  }
````

### Retorno de getOrCreateTrainer — [start/dados/src/funcs/pokemon/core/trainer.js:25](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/trainer.js:25>)

### Retorno de createPokemon — [start/dados/src/funcs/pokemon/core/trainer.js:135](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/trainer.js:135>)

### Retorno de formatPokemonName — [start/dados/src/funcs/pokemon/core/pokeapi.js:1026](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/pokeapi.js:1026>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1027:
````javascript
return 'Pokémon Desconhecido';
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Exclusivo do Dono', buttons, msg)

sendInteractiveMessage(
          sock, msg.key.remoteJid,
          null,
          `🎉 *${formatPokemonName(pokeData.name)}* Nv.${created.level} ${isShiny ? '✨ (Shiny)' : ''} foi adicionado à sua conta! (ID: #${created.id})`,
          'Painel Admin Pokedono', buttons, msg
        )
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
586: se (!pokeSearch)
601: se (!pokeData)
````

**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:578](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:578>) até linha 624.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'pegarpokemon':
    case 'pegar':
    case 'getpokemon': {
      const pokeSearch = args[1];
      const isShiny = args[2] === 'shiny' || args[2] === 'true' || args[3] === 'shiny' || args[3] === 'true';
      const levelInput = parseInt(args[2]);
      const level = !isNaN(levelInput) && levelInput > 0 ? levelInput : 100;

      if (!pokeSearch) {
        const text = `👑 *_\`PEGAR POKÉMON DE GRAÇA (DONO)\`_* 👑\n\n` +
          `💡 *Como usar:*\n` +
          `• *${prefix}pokedono pegarpokemon mewtwo*\n` +
          `• *${prefix}pokedono pegarpokemon rayquaza shiny*\n` +
          `• *${prefix}pokedono pegarpokemon charizard 100 shiny*`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '👑 PEGAR MEWTWO', id: `${prefix}pokedono pegarpokemon mewtwo` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '✨ PEGAR RAYQUAZA SHINY', id: `${prefix}pokedono pegarpokemon rayquaza shiny` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Exclusivo do Dono', buttons, msg);
      }

      const pokeData = await getPokemon(pokeSearch);
      if (!pokeData) return await reply(sock, msg, '❌ Pokémon não encontrado!');

      try {
        await getOrCreateTrainer(userId, msg.pushName || 'Pokedono');
        const created = await createPokemon(userId, msg.key.remoteJid, pokeData.id, {
          level,
          isShiny,
          caughtIn: 'masterball'
        });
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 VER BOX', id: `${prefix}pk box` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(
          sock, msg.key.remoteJid,
          null,
          `🎉 *${formatPokemonName(pokeData.name)}* Nv.${created.level} ${isShiny ? '✨ (Shiny)' : ''} foi adicionado à sua conta! (ID: #${created.id})`,
          'Painel Admin Pokedono', buttons, msg
        );
      } catch (e) {
        return await reply(sock, msg, `❌ Erro ao adicionar Pokémon: ${e.message}`);
      }
    }
````

### Funções vinculadas

- [getPokemon — start/dados/src/funcs/pokemon/core/pokeapi.js:348](../funcoes/F00557.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [createPokemon — start/dados/src/funcs/pokemon/core/trainer.js:135](../funcoes/F00624.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
- [getRandomNature — start/dados/src/funcs/pokemon/core/pokeapi.js:1016](../funcoes/F00570.md)
- [generateIVs — start/dados/src/funcs/pokemon/core/pokeapi.js:994](../funcoes/F00567.md)
- [generateEVs — start/dados/src/funcs/pokemon/core/pokeapi.js:1009](../funcoes/F00569.md)
- [calculateStats — start/dados/src/funcs/pokemon/core/pokeapi.js:955](../funcoes/F00565.md)
- [generateMovesForPokemon — start/dados/src/funcs/pokemon/core/trainer.js:652](../funcoes/F00644.md)
- [getParty — start/dados/src/funcs/pokemon/core/trainer.js:290](../funcoes/F00627.md)
- [parsePokemon — start/dados/src/funcs/pokemon/core/trainer.js:508](../funcoes/F00638.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [roll — start/dados/src/funcs/pokemon/core/pokeapi.js:995](../funcoes/F00568.md)
- [calcStat — start/dados/src/funcs/pokemon/core/pokeapi.js:975](../funcoes/F00566.md)
- [addMove — start/dados/src/funcs/pokemon/core/trainer.js:668](../funcoes/F00645.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`parseInt`, `isNaN`, `JSON.stringify`


# C0698 — !pokedono resetranked

---
**Comando(s):** `!pokedono resetranked`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:632 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ Temporada ranqueada resetada com sucesso! Nova Temporada: *${season}*`, 'Painel Admin Pokedono', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 627:
````javascript
season = parseInt(args[1]) || 2
````

Linha 629:
````javascript
buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ]
````



### Retorno de resetRankedSeason — [start/dados/src/funcs/pokemon/core/elo.js:107](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/elo.js:107>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ Temporada ranqueada resetada com sucesso! Nova Temporada: *${season}*`, 'Painel Admin Pokedono', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:626](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:626>) até linha 633.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'resetranked': {
      const season = parseInt(args[1]) || 2;
      resetRankedSeason(season);
      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];
      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ Temporada ranqueada resetada com sucesso! Nova Temporada: *${season}*`, 'Painel Admin Pokedono', buttons, msg);
    }
````

### Funções vinculadas

- [resetRankedSeason — start/dados/src/funcs/pokemon/core/elo.js:107](../funcoes/F00526.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`parseInt`, `JSON.stringify`


# C0699 — !pokedono bantrainer

---
**Comando(s):** `!pokedono bantrainer` / `!pokedono banir`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:638 — `reply`:

````javascript
reply(sock, msg, `❌ Uso: *${prefix}pokedono banir @usuario* ou *${prefix}pokedono banir +5516993563248*`)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:647 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `⛔ Treinador @${targetId.split('@')[0]} foi banido do sistema Pokémon!`, 'Painel Admin Pokedono', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 643:
````javascript
buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🔓 DESBANIR', id: `${prefix}pokedono desbanir ${targetId}` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ]
````



### Retorno de parseTargetUserAndArgs — [start/dados/src/funcs/pokemon/commands/pokedono.js:128](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:128>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 139:
````javascript
return { targetId: mentioned, remainingArgs: args.slice(2) };
````

Linha 141:
````javascript
return { targetId: mentioned, remainingArgs: args.slice(1) };
````

Linha 148:
````javascript
return { targetId: firstArg, remainingArgs: args.slice(2) };
````

Linha 152:
````javascript
return { targetId: `${digits}@s.whatsapp.net`, remainingArgs: args.slice(2) };
````

Linha 159:
````javascript
return { targetId: participant, remainingArgs: args.slice(1) };
````

Linha 165:
````javascript
return { targetId: fallbackUserId, remainingArgs: args.slice(1) };
````

Linha 168:
````javascript
return { targetId: null, remainingArgs: args.slice(1) };
````

Montagem dos retornos:

Linha 129:
````javascript
contextInfo = msg.message?.extendedTextMessage?.contextInfo ||
                      msg.message?.imageMessage?.contextInfo ||
                      msg.message?.buttonsResponseMessage?.contextInfo ||
                      msg.message?.interactiveResponseMessage?.contextInfo
````

Linha 135:
````javascript
mentioned = contextInfo?.mentionedJid?.[0]
````

Linha 137:
````javascript
firstArg = args[1] || ''
````

Linha 145:
````javascript
firstArg = args[1]?.trim() || ''
````

Linha 150:
````javascript
digits = firstArg.replace(/\D/g, '')
````

Linha 157:
````javascript
participant = contextInfo?.participant
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `⛔ Treinador @${targetId.split('@')[0]} foi banido do sistema Pokémon!`, 'Painel Admin Pokedono', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
638: se (!targetId)
````

**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:635](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:635>) até linha 648.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'bantrainer':
    case 'banir': {
      const { targetId } = parseTargetUserAndArgs(msg, args);
      if (!targetId) return await reply(sock, msg, `❌ Uso: *${prefix}pokedono banir @usuario* ou *${prefix}pokedono banir +5516993563248*`);

      db.prepare("UPDATE trainers SET settings = json_set(COALESCE(settings,'{}'), '$.banned', 1), updated_at = ? WHERE id = ?")
        .run(Date.now(), targetId);

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🔓 DESBANIR', id: `${prefix}pokedono desbanir ${targetId}` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];
      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, `⛔ Treinador @${targetId.split('@')[0]} foi banido do sistema Pokémon!`, 'Painel Admin Pokedono', buttons, msg);
    }
````

### Funções vinculadas

- [parseTargetUserAndArgs — start/dados/src/funcs/pokemon/commands/pokedono.js:128](../funcoes/F00486.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`db.prepare("UPDATE trainers SET settings = json_set(COALESCE(settings,'{}'), '$.banned', 1), updated_at = ? WHERE id = ?")
        .run`, `db.prepare`, `Date.now`, `JSON.stringify`, `targetId.split`


# C0700 — !pokedono unbantrainer

---
**Comando(s):** `!pokedono unbantrainer` / `!pokedono desbanir`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:653 — `reply`:

````javascript
reply(sock, msg, `❌ Uso: *${prefix}pokedono desbanir @usuario* ou *${prefix}pokedono desbanir +5516993563248*`)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:661 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ Treinador @${targetId.split('@')[0]} foi desbanido com sucesso!`, 'Painel Admin Pokedono', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 658:
````javascript
buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ]
````



### Retorno de parseTargetUserAndArgs — [start/dados/src/funcs/pokemon/commands/pokedono.js:128](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:128>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 139:
````javascript
return { targetId: mentioned, remainingArgs: args.slice(2) };
````

Linha 141:
````javascript
return { targetId: mentioned, remainingArgs: args.slice(1) };
````

Linha 148:
````javascript
return { targetId: firstArg, remainingArgs: args.slice(2) };
````

Linha 152:
````javascript
return { targetId: `${digits}@s.whatsapp.net`, remainingArgs: args.slice(2) };
````

Linha 159:
````javascript
return { targetId: participant, remainingArgs: args.slice(1) };
````

Linha 165:
````javascript
return { targetId: fallbackUserId, remainingArgs: args.slice(1) };
````

Linha 168:
````javascript
return { targetId: null, remainingArgs: args.slice(1) };
````

Montagem dos retornos:

Linha 129:
````javascript
contextInfo = msg.message?.extendedTextMessage?.contextInfo ||
                      msg.message?.imageMessage?.contextInfo ||
                      msg.message?.buttonsResponseMessage?.contextInfo ||
                      msg.message?.interactiveResponseMessage?.contextInfo
````

Linha 135:
````javascript
mentioned = contextInfo?.mentionedJid?.[0]
````

Linha 137:
````javascript
firstArg = args[1] || ''
````

Linha 145:
````javascript
firstArg = args[1]?.trim() || ''
````

Linha 150:
````javascript
digits = firstArg.replace(/\D/g, '')
````

Linha 157:
````javascript
participant = contextInfo?.participant
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ Treinador @${targetId.split('@')[0]} foi desbanido com sucesso!`, 'Painel Admin Pokedono', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
653: se (!targetId)
````

**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:650](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:650>) até linha 662.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'unbantrainer':
    case 'desbanir': {
      const { targetId } = parseTargetUserAndArgs(msg, args);
      if (!targetId) return await reply(sock, msg, `❌ Uso: *${prefix}pokedono desbanir @usuario* ou *${prefix}pokedono desbanir +5516993563248*`);

      db.prepare("UPDATE trainers SET settings = json_set(COALESCE(settings,'{}'), '$.banned', 0), updated_at = ? WHERE id = ?")
        .run(Date.now(), targetId);

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];
      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ Treinador @${targetId.split('@')[0]} foi desbanido com sucesso!`, 'Painel Admin Pokedono', buttons, msg);
    }
````

### Funções vinculadas

- [parseTargetUserAndArgs — start/dados/src/funcs/pokemon/commands/pokedono.js:128](../funcoes/F00486.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`db.prepare("UPDATE trainers SET settings = json_set(COALESCE(settings,'{}'), '$.banned', 0), updated_at = ? WHERE id = ?")
        .run`, `db.prepare`, `Date.now`, `JSON.stringify`, `targetId.split`
