# Catálogo — C0701 a C0716

Parte do inventário estático. Consulte README e REGRAS-GLOBAIS antes de interpretar permissões e condições.

# C0701 — !pokedono megaraid

---
**Comando(s):** `!pokedono megaraid` / `!pokedono spawnmegaraid` / `!pokedono megaraidspawn` / `!pokedono criarmegaraid`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:671 — `reply`:

````javascript
reply(sock, msg, result.message || '❌ Erro ao criar Mega Raid.')
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:690 — `sendMessage`:

````javascript
sock.sendMessage(gId, payload)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:694 — `reply`:

````javascript
reply(sock, msg, result.message)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 668:
````javascript
gId = msg.key.remoteJid
````

Linha 669:
````javascript
result = await createRaid(gId, userId, null, true)
````

Linha 674:
````javascript
mentions = []
````

Linha 677:
````javascript
meta = await sock.groupMetadata(gId)
````

Linha 678:
````javascript
mentions = meta.participants.map(p => p.id)
````

Linha 682:
````javascript
megaArtUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${result.boss.id}.png`
````

Linha 685:
````javascript
payload = {
          image: { url: megaArtUrl },
          caption: result.message,
          mentions: mentions
        }
````



### Retorno de createRaid — [start/dados/src/funcs/pokemon/battle/raid.js:164](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/battle/raid.js:164>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 174:
````javascript
return { success: false, message: `❌ Já existe uma raid ativa (#${existing.id}) neste grupo!` };
````

Linha 181:
````javascript
return { success: false, message: cdCheck.message };
````

Linha 208:
````javascript
return { success: false, message: '❌ Boss inválido!' };
````

Linha 214:
````javascript
return { success: false, message: '❌ Erro ao carregar dados do boss!' };
````

Linha 240:
````javascript
return {
    success: true,
    isMega,
    raidId: result.lastInsertRowid,
    boss, tier, tierConfig, maxHp: Math.floor(maxHp),
    message: isMega
      ? buildMegaRaidStartMessage(boss, tierConfig, Math.floor(maxHp), result.lastInsertRowid)
      : buildRaidStartMessage(boss, tier, tierConfig, Math.floor(maxHp), result.lastInsertRowid)
  };
````

Montagem dos retornos:

Linha 165:
````javascript
db = getDB()
````

Linha 169:
````javascript
existing = db.prepare("SELECT id, expires_at FROM raids WHERE group_id = ? AND status IN ('waiting', 'active')").get(groupId)
````

Linha 179:
````javascript
cdCheck = checkRaidCooldown(creatorId, groupId)
````

Linha 185:
````javascript
isMega = forceMega || (Math.random() < 0.01)
````

Linha 190:
````javascript
megaBossObj = bossId
      ? (MEGA_RAID_BOSSES.find(b => b.id === bossId) || MEGA_RAID_BOSSES[Math.floor(Math.random() * MEGA_RAID_BOSSES.length)])
      : MEGA_RAID_BOSSES[Math.floor(Math.random() * MEGA_RAID_BOSSES.length)]
````

Linha 194:
````javascript
boss = { id: megaBossObj.id, name: megaBossObj.name, tier: 5, level: 150 }
````

Linha 195:
````javascript
tier = 5
````

Linha 196:
````javascript
tierConfig = { minPlayers: 10, maxPlayers: 20, hpMultiplier: 15.0, rewardCoins: 36000, rewardExp: 16000 }
````

Linha 198:
````javascript
pokeData = await getPokemon(boss.id).catch(() => null)
````

Linha 199:
````javascript
baseHp = pokeData?.stats?.find(s => s.stat.name === 'hp')?.base_stat || 120
````

Linha 200:
````javascript
maxHp = Math.floor(((2 * baseHp + 31) * 150) / 100 + 150 + 10) * 25
````

Linha 201:
````javascript
rewardCoins = tierConfig.rewardCoins
````

Linha 202:
````javascript
rewardExp = tierConfig.rewardExp
````

Linha 204:
````javascript
boss = bossId
      ? RAID_BOSSES.find(b => b.id === bossId)
      : RAID_BOSSES[Math.floor(Math.random() * RAID_BOSSES.length)]
````

Linha 210:
````javascript
tier = boss.tier || 3
````

Linha 211:
````javascript
tierConfig = RAID_TIER_CONFIG[tier] || RAID_TIER_CONFIG[3]
````

Linha 213:
````javascript
pokeData = await getPokemon(boss.id)
````

Linha 216:
````javascript
baseHp = pokeData.stats.find(s => s.stat.name === 'hp')?.base_stat || 100
````

Linha 217:
````javascript
maxHp = Math.floor(((2 * baseHp + 31) * boss.level) / 100 + boss.level + 10) * tierConfig.hpMultiplier * 3
````

Linha 218:
````javascript
rewardCoins = tierConfig.rewardCoins
````

Linha 219:
````javascript
rewardExp = tierConfig.rewardExp
````

Linha 222:
````javascript
expiresAt = Date.now() + 30 * 60 * 1000
````

Linha 223:
````javascript
initialStatus = tierConfig.minPlayers <= 1 ? 'active' : 'waiting'
````

Linha 225:
````javascript
result = db.prepare(`
    INSERT INTO raids (group_id, boss_species_id, boss_species_name, boss_level, boss_max_hp, boss_current_hp,
      participants, status, min_players, max_players, reward_coins, reward_exp, started_at, expires_at, is_mega)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    groupId, boss.id, boss.name, boss.level, Math.floor(maxHp), Math.floor(maxHp),
    JSON.stringify([{ userId: creatorId, damage: 0, joined_at: Date.now() }]),
    initialStatus, tierConfig.minPlayers, tierConfig.maxPlayers,
    rewardCoins, rewardExp, Date.now(), expiresAt, isMega ? 1 : 0
  )
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
image: { url: megaArtUrl } (linha 686)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
670: se (!result.success)
676: se (sock.groupMetadata)
678: se (meta?.participants)
````

**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:664](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:664>) até linha 696.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'megaraid':
    case 'spawnmegaraid':
    case 'megaraidspawn':
    case 'criarmegaraid': {
      const gId = msg.key.remoteJid;
      const result = await createRaid(gId, userId, null, true);
      if (!result.success) {
        return await reply(sock, msg, result.message || '❌ Erro ao criar Mega Raid.');
      }

      let mentions = [];
      try {
        if (sock.groupMetadata) {
          const meta = await sock.groupMetadata(gId);
          if (meta?.participants) mentions = meta.participants.map(p => p.id);
        }
      } catch (e) {}

      const megaArtUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${result.boss.id}.png`;

      try {
        const payload = {
          image: { url: megaArtUrl },
          caption: result.message,
          mentions: mentions
        };
        await sock.sendMessage(gId, payload);
        return;
      } catch (errSend) {
        console.error('[Mega Raid Pokedono] Erro ao enviar imagem:', errSend);
        return await reply(sock, msg, result.message);
      }
    }
````

### Funções vinculadas

- [createRaid — start/dados/src/funcs/pokemon/battle/raid.js:164](../funcoes/F00365.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [cleanExpiredRaids — start/dados/src/funcs/pokemon/battle/raid.js:151](../funcoes/F00364.md)
- [checkRaidCooldown — start/dados/src/funcs/pokemon/battle/raid.js:99](../funcoes/F00361.md)
- [getPokemon — start/dados/src/funcs/pokemon/core/pokeapi.js:348](../funcoes/F00557.md)
- [updateTrainerLastRaid — start/dados/src/funcs/pokemon/battle/raid.js:129](../funcoes/F00362.md)
- [buildMegaRaidStartMessage — start/dados/src/funcs/pokemon/battle/raid.js:603](../funcoes/F00372.md)
- [buildRaidStartMessage — start/dados/src/funcs/pokemon/battle/raid.js:586](../funcoes/F00371.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [getRaidCooldownMs — start/dados/src/funcs/pokemon/battle/raid.js:17](../funcoes/F00360.md)
- [getSystemSetting — start/dados/src/funcs/pokemon/core/database.js:599](../funcoes/F00516.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`sock.groupMetadata`, `meta.participants.map`, `console.error`


# C0702 — !pokedono spawnforcar

---
**Comando(s):** `!pokedono spawnforcar`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:700 — `reply`:

````javascript
reply(sock, msg, `✅ Spawn forçado para o grupo ${groupId}!`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 699:
````javascript
groupId = args[1] || msg.key.remoteJid
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:698](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:698>) até linha 701.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'spawnforcar': {
      const groupId = args[1] || msg.key.remoteJid;
      return await reply(sock, msg, `✅ Spawn forçado para o grupo ${groupId}!`);
    }
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.


# C0703 — !pokedono setbioma

---
**Comando(s):** `!pokedono setbioma`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:725 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:734 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ Bioma do grupo alterado com sucesso para: *${biome.toUpperCase()}*!`, 'Painel Admin Pokedono', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 704:
````javascript
groupId = args[1]
````

Linha 705:
````javascript
biome = args[2]
````

Linha 710:
````javascript
biome = groupId
````

Linha 711:
````javascript
groupId = msg.key.remoteJid
````

Linha 715:
````javascript
text = `🌲 *_\`DEFINIR BIOMA DO GRUPO\`_* 🌲\n\n` +
          `Biomas válidos:\n` +
          `• 🌲 *floresta* | ⛰️ *montanha* | 🌊 *oceano* | 🕳️ *caverna*\n` +
          `• 🏙️ *cidade* | 🌋 *vulcao* | ❄️ *tundra* | 🦁 *safari*\n\n` +
          `💡 Exemplo: *${prefix}pokedono setbioma floresta*`
````

Linha 720:
````javascript
buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🌲 FLORESTA', id: `${prefix}pokedono setbioma floresta` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⛰️ MONTANHA', id: `${prefix}pokedono setbioma montanha` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🌊 OCEANO', id: `${prefix}pokedono setbioma oceano` }) }
        ]
````

Linha 731:
````javascript
buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ]
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg)

sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ Bioma do grupo alterado com sucesso para: *${biome.toUpperCase()}*!`, 'Painel Admin Pokedono', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
709: se (validBiomes.includes(groupId))
714: se (!groupId || !biome || !validBiomes.includes(biome))
````

**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:703](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:703>) até linha 735.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'setbioma': {
      let groupId = args[1];
      let biome = args[2];

      const validBiomes = ['floresta', 'montanha', 'oceano', 'caverna', 'cidade', 'vulcao', 'tundra', 'safari'];

      if (validBiomes.includes(groupId)) {
        biome = groupId;
        groupId = msg.key.remoteJid;
      }

      if (!groupId || !biome || !validBiomes.includes(biome)) {
        const text = `🌲 *_\`DEFINIR BIOMA DO GRUPO\`_* 🌲\n\n` +
          `Biomas válidos:\n` +
          `• 🌲 *floresta* | ⛰️ *montanha* | 🌊 *oceano* | 🕳️ *caverna*\n` +
          `• 🏙️ *cidade* | 🌋 *vulcao* | ❄️ *tundra* | 🦁 *safari*\n\n` +
          `💡 Exemplo: *${prefix}pokedono setbioma floresta*`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🌲 FLORESTA', id: `${prefix}pokedono setbioma floresta` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⛰️ MONTANHA', id: `${prefix}pokedono setbioma montanha` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🌊 OCEANO', id: `${prefix}pokedono setbioma oceano` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg);
      }

      db.prepare('INSERT OR IGNORE INTO group_settings (group_id) VALUES (?)').run(groupId);
      db.prepare('UPDATE group_settings SET biome = ? WHERE group_id = ?').run(biome, groupId);

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];
      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ Bioma do grupo alterado com sucesso para: *${biome.toUpperCase()}*!`, 'Painel Admin Pokedono', buttons, msg);
    }
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`validBiomes.includes`, `JSON.stringify`, `db.prepare('INSERT OR IGNORE INTO group_settings (group_id) VALUES (?)').run`, `db.prepare`, `db.prepare('UPDATE group_settings SET biome = ? WHERE group_id = ?').run`, `biome.toUpperCase`


# C0704 — !pokedono spawnpoke

---
**Comando(s):** `!pokedono spawnpoke` / `!pokedono spawnpokegp` / `!pokedono spawngp` / `!pokedono spawnpokegroup` / `!pokedono spawngrupo`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:760 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin Pokedono', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:772 — `reply`:

````javascript
reply(sock, msg, '❌ O atalho "gp" só pode ser usado dentro de um grupo!')
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:796 — `reply`:

````javascript
reply(sock, msg, `❌ Por favor, informe o ID do grupo ou use "gp" no grupo!\n💡 Exemplo: *${prefix}pokedono spawnpoke 1203630485938495@g.us mewtwo 50* ou *${prefix}pokedono spawnpoke gp pikachu 100*`)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:818 — `reply`:

````javascript
reply(sock, msg, `❌ Informe o nome ou ID do Pokémon!\n💡 Exemplo: *${prefix}pokedono spawnpoke ${gId} mewtwo 50*`)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:822 — `reply`:

````javascript
reply(sock, msg, '❌ Pokémon não encontrado!')
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:836 — `reply`:

````javascript
reply(sock, msg, '❌ Não foi possível realizar o spawn no grupo informado.')
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:842 — `reply`:

````javascript
reply(sock, msg, `⚠️ O Pokémon foi registrado no banco de dados, mas *falhou ao enviar a mensagem no grupo ${gId}*.\n\n💡 Verifique se o bot está presente nesse grupo e se tem permissão para enviar mensagens.`)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:844 — `reply`:

````javascript
reply(sock, msg, `✅ Pokémon *${formatPokemonName(pokeData.name)}* ${isShiny ? '✨ (Shiny)' : ''} *(Nv. ${spawn.level})* spawnado com sucesso no grupo *${gId}*!`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 742:
````javascript
currentJid = msg.key.remoteJid
````

Linha 746:
````javascript
remainingArgs = [...args.slice(1)]
````

Linha 749:
````javascript
text = `🐣 *_\`SPAWNAR POKÉMON (DONO)\`_* 🐣\n\n` +
          `💡 *Como usar:*\n` +
          `• Por ID do grupo + Nível: *${prefix}pokedono spawnpoke 1203630485938495@g.us mewtwo 50*\n` +
          `• Por ID numérico + Shiny: *${prefix}pokedono spawnpoke 1203630485938495 charizard 100 shiny*\n` +
          `• No grupo atual (gp): *${prefix}pokedono spawnpoke gp Rayquaza 80*\n` +
          `• No grupo atual: *${prefix}pokedono spawnpokegp pikachu 50 shiny*`
````

Linha 755:
````javascript
buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🐣 MEWTWO NV.50 AQUI', id: `${prefix}pokedono spawnpoke gp mewtwo 50` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '✨ CHARIZARD SHINY NV.100', id: `${prefix}pokedono spawnpoke gp charizard 100 shiny` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ]
````

Linha 763:
````javascript
gId = null
````

Linha 764:
````javascript
pokeSearch = null
````

Linha 765:
````javascript
isShiny = false
````

Linha 766:
````javascript
forcedLevel = null
````

Linha 769:
````javascript
firstArg = remainingArgs[0].toLowerCase()
````

Linha 773:
````javascript
gId = currentJid
````

Linha 776:
````javascript
gId = firstArg
````

Linha 779:
````javascript
gId = `${firstArg}@g.us`
````

Linha 782:
````javascript
gId = currentJid
````

Linha 788:
````javascript
gId = remainingArgs[0].endsWith('@g.us') ? remainingArgs[0] : `${remainingArgs[0]}@g.us`
````

Linha 792:
````javascript
gId = currentJid
````

Linha 801:
````javascript
val = arg.toLowerCase()
````

Linha 803:
````javascript
isShiny = true
````

Linha 805:
````javascript
match = val.match(/\d{1,3}/)
````

Linha 807:
````javascript
num = parseInt(match[0])
````

Linha 809:
````javascript
forcedLevel = num
````

Linha 813:
````javascript
pokeSearch = arg
````

Linha 821:
````javascript
pokeData = await getPokemon(pokeSearch)
````

Linha 835:
````javascript
spawn = await spawnPokemon(gId, pokeData.id, isShiny, forcedLevel)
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

### Retorno de getCurrentBiomeByTime — [start/dados/src/funcs/pokemon/core/spawn.js:190](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/spawn.js:190>)

### Retorno de createWildSpawn — [start/dados/src/funcs/pokemon/core/spawn.js:507](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/spawn.js:507>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 621:
````javascript
return {
    id: lastInsertId,
    groupId, speciesId, speciesName: pokeData.name, level, rarity: actualRarity,
    isShiny, isAlpha, isLegendary, isMythical,
    currentHp: maxHp, maxHp, biome, weather, fleeTime,
    types: pokeData.types.map(t => t.type.name),
    spriteUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${isShiny ? 'shiny/' : ''}${speciesId}.png`,
    officialArtUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${speciesId}.png`
  };
````

Montagem dos retornos:

Linha 508:
````javascript
db = getDB()
````

Linha 516:
````javascript
freshSettings = db.prepare('SELECT * FROM group_settings WHERE group_id = ?').get(groupId)
````

Linha 517:
````javascript
biome = freshSettings.biome || 'floresta'
````

Linha 518:
````javascript
weather = freshSettings.weather || 'limpo'
````

Linha 521:
````javascript
activeEvent = getActiveGlobalEvent()
````

Linha 522:
````javascript
isEvent = !!activeEvent
````

Linha 523:
````javascript
eventParams = activeEvent ? JSON.parse(activeEvent.params || '{}') : {}
````

Linha 534:
````javascript
recentSpecies = []
````

Linha 536:
````javascript
recentSpecies = JSON.parse(freshSettings.last_spawned_species || '[]')
````

Linha 537:
````javascript
recentSpecies = []
````

Linha 539:
````javascript
rolledRarity = forcedSpeciesId ? getPokemonRarity(forcedSpeciesId) : selectRarity(weather, isEvent, eventParams, biome)
````

Linha 540:
````javascript
speciesId = forcedSpeciesId || selectSpawnPokemon(biome, rolledRarity, recentSpecies, eventParams)
````

Linha 541:
````javascript
actualRarity = getPokemonRarity(speciesId)
````

Linha 543:
````javascript
level = (forcedLevel && !isNaN(forcedLevel) && Number(forcedLevel) > 0)
    ? Math.min(100, Math.max(1, Math.floor(Number(forcedLevel))))
    : getWildLevel(actualRarity, biome)
````

Linha 548:
````javascript
weatherData = WEATHERS[weather] || WEATHERS.limpo
````

Linha 549:
````javascript
biomeData = BIOMES[biome] || BIOMES.floresta
````

Linha 550:
````javascript
isShiny = false
````

Linha 552:
````javascript
isShiny = forcedShiny
````

Linha 554:
````javascript
shinyChance = 1 / 4096
````

Linha 555:
````javascript
shinyChance *= (weatherData.shinyBonus || 1)
````

Linha 556:
````javascript
shinyChance *= (biomeData.shinyBonus || 1)
````

Linha 557:
````javascript
shinyChance *= eventParams.shiny_boost
````

Linha 558:
````javascript
isShiny = Math.random() < shinyChance
````

Linha 562:
````javascript
isAlpha = ['raro','epico','ultra_raro','lendario','lendario_raro','mitico'].includes(actualRarity) && Math.random() < 0.05
````

Linha 563:
````javascript
isLegendary = LEGENDARY_IDS.has(speciesId)
````

Linha 564:
````javascript
isMythical = MYTHICAL_IDS.has(speciesId)
````

Linha 569:
````javascript
pokeData = await getPokemon(speciesId)
````

Linha 571:
````javascript
pokeData = { name: `pokemon-${speciesId}`, types: [{ type: { name: 'normal' } }], stats: [] }
````

Linha 574:
````javascript
maxHp = Math.max(10, Math.floor(((2 * 45 + 31) * level / 100) + level + 10))
````

Linha 575:
````javascript
fleeTime = Date.now() + (RARITY_FLEE_TIME[actualRarity] || 120000)
````

Linha 578:
````javascript
lastInsertId = null
````

Linha 597:
````javascript
row = db.prepare('SELECT last_insert_rowid() as id').get()
````

Linha 598:
````javascript
lastInsertId = row ? row.id : null
````

### Retorno de sendSpawnMessageWithButtons — [start/dados/src/funcs/pokemon/commands/handler.js:3892](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:3892>)

### Retorno de formatPokemonName — [start/dados/src/funcs/pokemon/core/pokeapi.js:1026](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/pokeapi.js:1026>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1027:
````javascript
return 'Pokémon Desconhecido';
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin Pokedono', buttons, msg)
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
748: se (remainingArgs.length === 0)
771: se (['gp', 'here', 'atual', 'este'].includes(firstArg))
772: se (!isGroupMsg)
775: se (firstArg.endsWith('@g.us'))
778: se (/^\d{10,25}(-\d+)?$/.test(firstArg))
781: se (subCmd === 'spawnpokegp' && isGroupMsg)
787: se (!gId && remainingArgs.length >= 2 && /^\d{10,25}/.test(remainingArgs[0]))
790: se (!gId && isGroupMsg)
795: se (!gId)
802: se (val === 'shiny' || val === 'true')
804: se (/^(lvl|level|nv|nivel)?(\d{1,3})$/i.test(val))
806: se (match)
808: se (num >= 1 && num <= 100)
812: se (!pokeSearch)
817: se (!pokeSearch)
822: se (!pokeData)
826: se (!groupSettings)
831: se (!groupSettings.pokemon_enabled)
836: se (!spawn)
840: se (gId !== currentJid)
841: se (!sentSuccess)
````

**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:737](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:737>) até linha 847.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'spawnpoke':
    case 'spawnpokegp':
    case 'spawngp':
    case 'spawnpokegroup':
    case 'spawngrupo': {
      const currentJid = msg.key.remoteJid;
      const isGroupMsg = currentJid.endsWith('@g.us');

      // Copia argumentos sem o subcomando
      const remainingArgs = [...args.slice(1)];

      if (remainingArgs.length === 0) {
        const text = `🐣 *_\`SPAWNAR POKÉMON (DONO)\`_* 🐣\n\n` +
          `💡 *Como usar:*\n` +
          `• Por ID do grupo + Nível: *${prefix}pokedono spawnpoke 1203630485938495@g.us mewtwo 50*\n` +
          `• Por ID numérico + Shiny: *${prefix}pokedono spawnpoke 1203630485938495 charizard 100 shiny*\n` +
          `• No grupo atual (gp): *${prefix}pokedono spawnpoke gp Rayquaza 80*\n` +
          `• No grupo atual: *${prefix}pokedono spawnpokegp pikachu 50 shiny*`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🐣 MEWTWO NV.50 AQUI', id: `${prefix}pokedono spawnpoke gp mewtwo 50` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '✨ CHARIZARD SHINY NV.100', id: `${prefix}pokedono spawnpoke gp charizard 100 shiny` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin Pokedono', buttons, msg);
      }

      let gId = null;
      let pokeSearch = null;
      let isShiny = false;
      let forcedLevel = null;

      // Verificar se o primeiro argumento indica o grupo atual ou um ID de grupo
      const firstArg = remainingArgs[0].toLowerCase();

      if (['gp', 'here', 'atual', 'este'].includes(firstArg)) {
        if (!isGroupMsg) return await reply(sock, msg, '❌ O atalho "gp" só pode ser usado dentro de um grupo!');
        gId = currentJid;
        remainingArgs.shift();
      } else if (firstArg.endsWith('@g.us')) {
        gId = firstArg;
        remainingArgs.shift();
      } else if (/^\d{10,25}(-\d+)?$/.test(firstArg)) {
        gId = `${firstArg}@g.us`;
        remainingArgs.shift();
      } else if (subCmd === 'spawnpokegp' && isGroupMsg) {
        gId = currentJid;
      }

      // Se gId ainda não foi definido:
      // Se tiver 2 ou mais args e o primeiro for numérico longo, assume que é ID de grupo
      if (!gId && remainingArgs.length >= 2 && /^\d{10,25}/.test(remainingArgs[0])) {
        gId = remainingArgs[0].endsWith('@g.us') ? remainingArgs[0] : `${remainingArgs[0]}@g.us`;
        remainingArgs.shift();
      } else if (!gId && isGroupMsg) {
        // Fallback: se estiver em um grupo, assume que o grupo destino é o atual
        gId = currentJid;
      }

      if (!gId) {
        return await reply(sock, msg, `❌ Por favor, informe o ID do grupo ou use "gp" no grupo!\n💡 Exemplo: *${prefix}pokedono spawnpoke 1203630485938495@g.us mewtwo 50* ou *${prefix}pokedono spawnpoke gp pikachu 100*`);
      }

      // Processar Pokémon, opção de Shiny e Nível dos argumentos restantes
      for (const arg of remainingArgs) {
        const val = arg.toLowerCase();
        if (val === 'shiny' || val === 'true') {
          isShiny = true;
        } else if (/^(lvl|level|nv|nivel)?(\d{1,3})$/i.test(val)) {
          const match = val.match(/\d{1,3}/);
          if (match) {
            const num = parseInt(match[0]);
            if (num >= 1 && num <= 100) {
              forcedLevel = num;
            }
          }
        } else if (!pokeSearch) {
          pokeSearch = arg;
        }
      }

      if (!pokeSearch) {
        return await reply(sock, msg, `❌ Informe o nome ou ID do Pokémon!\n💡 Exemplo: *${prefix}pokedono spawnpoke ${gId} mewtwo 50*`);
      }

      const pokeData = await getPokemon(pokeSearch);
      if (!pokeData) return await reply(sock, msg, '❌ Pokémon não encontrado!');

      // Garante que a tabela de configurações do grupo exista e o ModoPoke esteja ATIVO (1)
      const groupSettings = db.prepare('SELECT pokemon_enabled FROM group_settings WHERE group_id = ?').get(gId);
      if (!groupSettings) {
        db.prepare(`
          INSERT INTO group_settings (group_id, pokemon_enabled, spawn_rate, spawn_interval, biome, weather)
          VALUES (?, 1, 0.15, 180000, ?, 'limpo')
        `).run(gId, getCurrentBiomeByTime());
      } else if (!groupSettings.pokemon_enabled) {
        db.prepare('UPDATE group_settings SET pokemon_enabled = 1 WHERE group_id = ?').run(gId);
      }

      const spawn = await spawnPokemon(gId, pokeData.id, isShiny, forcedLevel);
      if (!spawn) return await reply(sock, msg, '❌ Não foi possível realizar o spawn no grupo informado.');

      const sentSuccess = await sendSpawnMessageWithButtons(sock, gId, spawn, prefix, msg);

      if (gId !== currentJid) {
        if (!sentSuccess) {
          return await reply(sock, msg, `⚠️ O Pokémon foi registrado no banco de dados, mas *falhou ao enviar a mensagem no grupo ${gId}*.\n\n💡 Verifique se o bot está presente nesse grupo e se tem permissão para enviar mensagens.`);
        }
        return await reply(sock, msg, `✅ Pokémon *${formatPokemonName(pokeData.name)}* ${isShiny ? '✨ (Shiny)' : ''} *(Nv. ${spawn.level})* spawnado com sucesso no grupo *${gId}*!`);
      }
      return;
    }
````

### Funções vinculadas

- [getPokemon — start/dados/src/funcs/pokemon/core/pokeapi.js:348](../funcoes/F00557.md)
- [getCurrentBiomeByTime — start/dados/src/funcs/pokemon/core/spawn.js:190](../funcoes/F00575.md)
- [createWildSpawn — start/dados/src/funcs/pokemon/core/spawn.js:507](../funcoes/F00586.md)
- [sendSpawnMessageWithButtons — start/dados/src/funcs/pokemon/commands/handler.js:3892](../funcoes/F00468.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [checkAndUpdateBiome — start/dados/src/funcs/pokemon/core/spawn.js:215](../funcoes/F00577.md)
- [getActiveGlobalEvent — start/dados/src/funcs/pokemon/core/spawn.js:347](../funcoes/F00581.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
- [selectRarity — start/dados/src/funcs/pokemon/core/spawn.js:357](../funcoes/F00582.md)
- [selectSpawnPokemon — start/dados/src/funcs/pokemon/core/spawn.js:404](../funcoes/F00583.md)
- [getWildLevel — start/dados/src/funcs/pokemon/core/spawn.js:460](../funcoes/F00584.md)
- [addLog — start/dados/src/funcs/pokemon/core/logger.js:25](../funcoes/F00545.md)
- [setPokemonSocket — start/dados/src/funcs/pokemon/commands/handler.js:3877](../funcoes/F00466.md)
- [getPokemonSocket — start/dados/src/funcs/pokemon/commands/handler.js:3883](../funcoes/F00467.md)
- [formatSpawnMessage — start/dados/src/funcs/pokemon/core/spawn.js:672](../funcoes/F00590.md)
- [generateSpawnCard — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:2069](../funcoes/F00393.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [getBiomeImagePath — start/dados/src/funcs/pokemon/core/database.js:427](../funcoes/F00512.md)
- [announceBiomeChange — start/dados/src/funcs/pokemon/core/spawn.js:310](../funcoes/F00579.md)
- [isBannedPokemon — start/dados/src/funcs/pokemon/core/spawn.js:106](../funcoes/F00574.md)
- [getCosmeticCanvasImage — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:24](../funcoes/F00373.md)
- [getOfficialArtUrl — start/dados/src/funcs/pokemon/core/pokeapi.js:1090](../funcoes/F00573.md)
- [loadImageSafe — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:94](../funcoes/F00376.md)
- [getSpriteUrl — start/dados/src/funcs/pokemon/core/pokeapi.js:1082](../funcoes/F00572.md)
- [drawText — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:2126](../funcoes/F00394.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [formatBiomeChangeMessage — start/dados/src/funcs/pokemon/core/spawn.js:328](../funcoes/F00580.md)
- [getTodayBiomes — start/dados/src/funcs/pokemon/core/spawn.js:204](../funcoes/F00576.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`currentJid.endsWith`, `args.slice`, `JSON.stringify`, `remainingArgs[0].toLowerCase`, `['gp', 'here', 'atual', 'este'].includes`, `remainingArgs.shift`, `firstArg.endsWith`, `/^\d{10,25}(-\d+)?$/.test`, `/^\d{10,25}/.test`, `remainingArgs[0].endsWith`, `arg.toLowerCase`, `/^(lvl|level|nv|nivel)?(\d{1,3})$/i.test`, `val.match`, `parseInt`, `db.prepare('SELECT pokemon_enabled FROM group_settings WHERE group_id = ?').get`, `db.prepare`, `db.prepare(`
          INSERT INTO group_settings (group_id, pokemon_enabled, spawn_rate, spawn_interval, biome, weather)
          VALUES (?, 1, 0.15, 180000, ?, 'limpo')
        `).run`, `db.prepare('UPDATE group_settings SET pokemon_enabled = 1 WHERE group_id = ?').run`


# C0705 — !pokedono grupos

---
**Comando(s):** `!pokedono grupos` / `!pokedono gruposon` / `!pokedono listagrupos` / `!pokedono pkgrupos`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:856 — `reply`:

````javascript
reply(sock, msg, '❌ Nenhum grupo está com o ModoPoke ativado no momento.')
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:888 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 853:
````javascript
activeGroups = db.prepare('SELECT group_id, biome, weather, last_spawn FROM group_settings WHERE pokemon_enabled = 1').all()
````

Linha 859:
````javascript
text = `📋 *GRUPOS ATIVOS COM MODOPOKE* (${activeGroups.length})\n\n`
````

Linha 861:
````javascript
i = 0
````

Linha 862:
````javascript
g = activeGroups[i]
````

Linha 863:
````javascript
name = 'Grupo desconhecido ou sem acesso'
````

Linha 864:
````javascript
memberCount = 0
````

Linha 868:
````javascript
meta = await sock.groupMetadata(g.group_id)
````

Linha 869:
````javascript
name = meta.subject
````

Linha 870:
````javascript
memberCount = meta.participants.length
````

Linha 874:
````javascript
text += `*${i + 1}. ${name}*\n`
````

Linha 875:
````javascript
text += `   🆔 ID: \`${g.group_id}\`\n`
````

Linha 876:
````javascript
text += `   👥 Membros: ${memberCount > 0 ? memberCount : 'N/A'}\n`
````

Linha 877:
````javascript
text += `   🌿 Bioma: *${(g.biome || 'floresta').toUpperCase()}*\n\n`
````

Linha 880:
````javascript
text += `💡 *Dica:* Copie o ID do grupo desejado para dar spawn manual:\n`
````

Linha 881:
````javascript
text += `*${prefix}pokedono spawnpoke [ID_GRUPO] [pokemon] [nivel?] [shiny?]*`
````

Linha 883:
````javascript
buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📢 TRANSMISSÃO POKÉMON', id: `${prefix}pokedono transmissao ` }) },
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

Condições de execução (todos os if locais, inclusive erros):

````javascript
855: se (!activeGroups || activeGroups.length === 0)
867: se (sock.groupMetadata)
869: se (meta?.subject)
870: se (meta?.participants)
````

**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:849](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:849>) até linha 889.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'grupos':
    case 'gruposon':
    case 'listagrupos':
    case 'pkgrupos': {
      const activeGroups = db.prepare('SELECT group_id, biome, weather, last_spawn FROM group_settings WHERE pokemon_enabled = 1').all();

      if (!activeGroups || activeGroups.length === 0) {
        return await reply(sock, msg, '❌ Nenhum grupo está com o ModoPoke ativado no momento.');
      }

      let text = `📋 *GRUPOS ATIVOS COM MODOPOKE* (${activeGroups.length})\n\n`;

      for (let i = 0; i < activeGroups.length; i++) {
        const g = activeGroups[i];
        let name = 'Grupo desconhecido ou sem acesso';
        let memberCount = 0;

        try {
          if (sock.groupMetadata) {
            const meta = await sock.groupMetadata(g.group_id);
            if (meta?.subject) name = meta.subject;
            if (meta?.participants) memberCount = meta.participants.length;
          }
        } catch (e) {}

        text += `*${i + 1}. ${name}*\n`;
        text += `   🆔 ID: \`${g.group_id}\`\n`;
        text += `   👥 Membros: ${memberCount > 0 ? memberCount : 'N/A'}\n`;
        text += `   🌿 Bioma: *${(g.biome || 'floresta').toUpperCase()}*\n\n`;
      }

      text += `💡 *Dica:* Copie o ID do grupo desejado para dar spawn manual:\n`;
      text += `*${prefix}pokedono spawnpoke [ID_GRUPO] [pokemon] [nivel?] [shiny?]*`;

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📢 TRANSMISSÃO POKÉMON', id: `${prefix}pokedono transmissao ` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];

      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg);
    }
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`db.prepare('SELECT group_id, biome, weather, last_spawn FROM group_settings WHERE pokemon_enabled = 1').all`, `db.prepare`, `sock.groupMetadata`, `(g.biome || 'floresta').toUpperCase`, `JSON.stringify`


# C0706 — !pokedono transmissao

---
**Comando(s):** `!pokedono transmissao` / `!pokedono broadcast` / `!pokedono avisopoke` / `!pokedono bcpoke`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:897 — `reply`:

````javascript
reply(sock, msg, `❌ Digite o texto da transmissão!\n\n💡 Exemplo: *${prefix}pokedono transmissao Evento de Spawn Lendário ativado em todos os grupos!*`)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:902 — `reply`:

````javascript
reply(sock, msg, '❌ Nenhum grupo ativo com ModoPoke encontrado para transmitir.')
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:905 — `reply`:

````javascript
reply(sock, msg, `🚀 *INICIANDO TRANSMISSÃO POKÉMON*\n\nEnviando para *${activeGroups.length} grupos* ativados com marcação de todos os membros...`)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:932 — `sendMessage`:

````javascript
sock.sendMessage(groupId, payload)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:941 — `reply`:

````javascript
reply(sock, msg, `✅ *TRANSMISSÃO POKÉMON CONCLUÍDA!*\n\n🟢 Grupos alcançados com sucesso: *${successCount}*\n🔴 Falhas: *${failCount}*`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 895:
````javascript
bcText = args.slice(1).join(' ').trim()
````

Linha 900:
````javascript
activeGroups = db.prepare('SELECT group_id FROM group_settings WHERE pokemon_enabled = 1').all()
````

Linha 907:
````javascript
successCount = 0
````

Linha 908:
````javascript
failCount = 0
````

Linha 926:
````javascript
messageText = `📢 *TRANSMISSÃO POKÉMON* 📢\n\n${bcText}\n\n👑 *Aviso Oficial do Dono*`
````

Linha 927:
````javascript
payload = { text: messageText }
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
896: se (!bcText)
901: se (!activeGroups || activeGroups.length === 0)
916: se (sock.groupMetadata)
918: se (meta?.participants)
928: se (mentions.length > 0)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
934: setTimeout — intervalo: 1200
````

**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:891](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:891>) até linha 942.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'transmissao':
    case 'broadcast':
    case 'avisopoke':
    case 'bcpoke': {
      const bcText = args.slice(1).join(' ').trim();
      if (!bcText) {
        return await reply(sock, msg, `❌ Digite o texto da transmissão!\n\n💡 Exemplo: *${prefix}pokedono transmissao Evento de Spawn Lendário ativado em todos os grupos!*`);
      }

      const activeGroups = db.prepare('SELECT group_id FROM group_settings WHERE pokemon_enabled = 1').all();
      if (!activeGroups || activeGroups.length === 0) {
        return await reply(sock, msg, '❌ Nenhum grupo ativo com ModoPoke encontrado para transmitir.');
      }

      await reply(sock, msg, `🚀 *INICIANDO TRANSMISSÃO POKÉMON*\n\nEnviando para *${activeGroups.length} grupos* ativados com marcação de todos os membros...`);

      let successCount = 0;
      let failCount = 0;

      for (const g of activeGroups) {
        try {
          const groupId = g.group_id;
          let mentions = [];

          try {
            if (sock.groupMetadata) {
              const meta = await sock.groupMetadata(groupId);
              if (meta?.participants) {
                mentions = meta.participants.map(p => p.id);
              }
            }
          } catch (errMeta) {
            console.warn(`[Transmissão Poke] Erro ao carregar membros do grupo ${groupId}:`, errMeta.message);
          }

          const messageText = `📢 *TRANSMISSÃO POKÉMON* 📢\n\n${bcText}\n\n👑 *Aviso Oficial do Dono*`;
          const payload = { text: messageText };
          if (mentions.length > 0) {
            payload.mentions = mentions;
          }

          await sock.sendMessage(groupId, payload);
          successCount++;
          await new Promise(r => setTimeout(r, 1200));
        } catch (errSend) {
          console.error(`[Transmissão Poke] Erro ao enviar para ${g.group_id}:`, errSend.message);
          failCount++;
        }
      }

      return await reply(sock, msg, `✅ *TRANSMISSÃO POKÉMON CONCLUÍDA!*\n\n🟢 Grupos alcançados com sucesso: *${successCount}*\n🔴 Falhas: *${failCount}*`);
    }
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args.slice(1).join(' ').trim`, `args.slice(1).join`, `args.slice`, `db.prepare('SELECT group_id FROM group_settings WHERE pokemon_enabled = 1').all`, `db.prepare`, `sock.groupMetadata`, `meta.participants.map`, `console.warn`, `setTimeout`, `console.error`


# C0707 — !pokedono resetall

---
**Comando(s):** `!pokedono resetall` / `!pokedono resetartudo` / `!pokedono resetarsistema`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:960 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Aviso Crítico de Reset', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:977 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Sistema Pokémon MMORPG', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:979 — `reply`:

````javascript
reply(sock, msg, `❌ Erro ao resetar banco de dados: ${e.message}`)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:998 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Confirmação 1 de 2', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 950:
````javascript
text = `🚨 *_\`CONFIRMAÇÃO FINAL (2/2)\`_* 🚨\n\n` +
          `⚠️ Esta ação apagará *TODOS* os treinadores, Pokémon capturados, inventários, clans, batalhas, pokédex e progresso do bot!\n\n` +
          `🔥 *TODOS OS DADOS SERÃO PERDIDOS PERMANENTEMENTE E NÃO HÁ COMO RECUPERAR!*\n\n` +
          `Tem certeza absoluta de que deseja executar o RESET COMPLETO do sistema Pokémon?`
````

Linha 955:
````javascript
buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '💣 EXECUTAR RESET GERAL (2/2)', id: `${prefix}pokedono resetall confirm2` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '❌ CANCELAR E MANTER DADOS', id: `${prefix}pokedono` }) }
        ]
````

Linha 967:
````javascript
text = `✅ *SISTEMA POKÉMON RESETADO COM SUCESSO!* 🎉\n\n` +
            `• Todos os Pokémon foram apagados.\n` +
            `• Todos os Treinadores e contas foram resetadas.\n` +
            `• Inventários, Pokédex e Rankings foram limpos.\n\n` +
            `✨ O sistema está 100% limpo e pronto para um novo começo!`
````

Linha 973:
````javascript
buttons = [
            { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
          ]
````

Linha 984:
````javascript
text = `⚠️ *_\`RESET DO SISTEMA POKÉMON (1/2)\`_* ⚠️\n\n` +
        `Você solicitou o **RESET COMPLETO** de todo o banco de dados do Pokémon MMORPG.\n\n` +
        `O que será DELETADO permanentemente:\n` +
        `• 🎮 Todos os Pokémon capturados por todos os jogadores\n` +
        `• 👥 Todos os perfis de Treinadores e PokéCoins acumulados\n` +
        `• 🎒 Todos os inventários de itens, Pokébolas e Berries\n` +
        `• 📖 Registros da Pokédex, Clãs, Batalhas e Raids\n\n` +
        `Clique no botão abaixo para ir para a confirmação final ou cancele.`
````

Linha 993:
````javascript
buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚠️ CONFIRMAR RESET (1/2)', id: `${prefix}pokedono resetall confirm1` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '❌ CANCELAR', id: `${prefix}pokedono` }) }
      ]
````



### Retorno de resetPokemonDatabase — [start/dados/src/funcs/pokemon/core/database.js:646](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/database.js:646>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Aviso Crítico de Reset', buttons, msg)

sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Sistema Pokémon MMORPG', buttons, msg)

sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Confirmação 1 de 2', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
949: se (step === 'confirm1')
963: se (step === 'confirm2')
````

**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:944](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:944>) até linha 999.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'resetall':
    case 'resetartudo':
    case 'resetarsistema': {
      const step = args[1]?.toLowerCase();

      if (step === 'confirm1') {
        const text = `🚨 *_\`CONFIRMAÇÃO FINAL (2/2)\`_* 🚨\n\n` +
          `⚠️ Esta ação apagará *TODOS* os treinadores, Pokémon capturados, inventários, clans, batalhas, pokédex e progresso do bot!\n\n` +
          `🔥 *TODOS OS DADOS SERÃO PERDIDOS PERMANENTEMENTE E NÃO HÁ COMO RECUPERAR!*\n\n` +
          `Tem certeza absoluta de que deseja executar o RESET COMPLETO do sistema Pokémon?`;

        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '💣 EXECUTAR RESET GERAL (2/2)', id: `${prefix}pokedono resetall confirm2` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '❌ CANCELAR E MANTER DADOS', id: `${prefix}pokedono` }) }
        ];

        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Aviso Crítico de Reset', buttons, msg);
      }

      if (step === 'confirm2') {
        try {
          resetPokemonDatabase();

          const text = `✅ *SISTEMA POKÉMON RESETADO COM SUCESSO!* 🎉\n\n` +
            `• Todos os Pokémon foram apagados.\n` +
            `• Todos os Treinadores e contas foram resetadas.\n` +
            `• Inventários, Pokédex e Rankings foram limpos.\n\n` +
            `✨ O sistema está 100% limpo e pronto para um novo começo!`;

          const buttons = [
            { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
          ];

          return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Sistema Pokémon MMORPG', buttons, msg);
        } catch (e) {
          return await reply(sock, msg, `❌ Erro ao resetar banco de dados: ${e.message}`);
        }
      }

      // Passo 1: Primeira Confirmação (1/2)
      const text = `⚠️ *_\`RESET DO SISTEMA POKÉMON (1/2)\`_* ⚠️\n\n` +
        `Você solicitou o **RESET COMPLETO** de todo o banco de dados do Pokémon MMORPG.\n\n` +
        `O que será DELETADO permanentemente:\n` +
        `• 🎮 Todos os Pokémon capturados por todos os jogadores\n` +
        `• 👥 Todos os perfis de Treinadores e PokéCoins acumulados\n` +
        `• 🎒 Todos os inventários de itens, Pokébolas e Berries\n` +
        `• 📖 Registros da Pokédex, Clãs, Batalhas e Raids\n\n` +
        `Clique no botão abaixo para ir para a confirmação final ou cancele.`;

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚠️ CONFIRMAR RESET (1/2)', id: `${prefix}pokedono resetall confirm1` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '❌ CANCELAR', id: `${prefix}pokedono` }) }
      ];

      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Confirmação 1 de 2', buttons, msg);
    }
````

### Funções vinculadas

- [resetPokemonDatabase — start/dados/src/funcs/pokemon/core/database.js:646](../funcoes/F00521.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args[1]?.toLowerCase`, `JSON.stringify`


# C0708 — !pokedono topglobal

---
**Comando(s):** `!pokedono topglobal`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:1013 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1003:
````javascript
text = `🌍 *_\`TOP 15 GLOBAL (CAPTURAS)\`_* 🌍\n\n`
````

Linha 1005:
````javascript
text += `${i + 1}. *${t.name || t.id.split('@')[0]}* - ${t.total_catches || 0} capturas (Nv.${t.level || 1})\n`
````

Linha 1008:
````javascript
buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📊 ESTATÍSTICAS', id: `${prefix}pokedono stats` }) },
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


**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:1001](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:1001>) até linha 1014.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'topglobal': {
      const top = db.prepare('SELECT * FROM trainers ORDER BY total_catches DESC LIMIT 15').all();
      let text = `🌍 *_\`TOP 15 GLOBAL (CAPTURAS)\`_* 🌍\n\n`;
      top.forEach((t, i) => {
        text += `${i + 1}. *${t.name || t.id.split('@')[0]}* - ${t.total_catches || 0} capturas (Nv.${t.level || 1})\n`;
      });

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📊 ESTATÍSTICAS', id: `${prefix}pokedono stats` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];

      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg);
    }
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`db.prepare('SELECT * FROM trainers ORDER BY total_catches DESC LIMIT 15').all`, `db.prepare`, `top.forEach`, `t.id.split`, `JSON.stringify`


# C0709 — !pokedono setpetxp

---
**Comando(s):** `!pokedono setpetxp` / `!pokedono petxp`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:1029 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:1038 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ Taxa de XP passivo do PokéPet alterada para *+${amount.toLocaleString()} XP/hora* com sucesso!`, 'Painel Admin Pokedono', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1018:
````javascript
amount = parseInt(args[1])
````

Linha 1020:
````javascript
current = getSystemSetting('pet_xp_rate', '5000')
````

Linha 1021:
````javascript
text = `⭐ *_\`CONFIGURAR XP PASSIVO DO POKÉPET\`_* ⭐\n\n` +
          `• Taxa Atual: *${parseInt(current).toLocaleString()} XP/hora*\n\n` +
          `💡 *Como usar:*\n` +
          `• *${prefix}pokedono setpetxp 5000*\n` +
          `• *${prefix}pokedono setpetxp 10000*`
````

Linha 1026:
````javascript
buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ]
````

Linha 1034:
````javascript
buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🐾 VER POKÉPET', id: `${prefix}pkpet` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ]
````



### Retorno de getSystemSetting — [start/dados/src/funcs/pokemon/core/database.js:599](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/database.js:599>)

### Retorno de setSystemSetting — [start/dados/src/funcs/pokemon/core/database.js:606](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/database.js:606>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg)

sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ Taxa de XP passivo do PokéPet alterada para *+${amount.toLocaleString()} XP/hora* com sucesso!`, 'Painel Admin Pokedono', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
1019: se (isNaN(amount) || amount < 0)
````

**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:1016](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:1016>) até linha 1039.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'setpetxp':
    case 'petxp': {
      const amount = parseInt(args[1]);
      if (isNaN(amount) || amount < 0) {
        const current = getSystemSetting('pet_xp_rate', '5000');
        const text = `⭐ *_\`CONFIGURAR XP PASSIVO DO POKÉPET\`_* ⭐\n\n` +
          `• Taxa Atual: *${parseInt(current).toLocaleString()} XP/hora*\n\n` +
          `💡 *Como usar:*\n` +
          `• *${prefix}pokedono setpetxp 5000*\n` +
          `• *${prefix}pokedono setpetxp 10000*`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg);
      }

      setSystemSetting('pet_xp_rate', amount);

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🐾 VER POKÉPET', id: `${prefix}pkpet` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];
      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ Taxa de XP passivo do PokéPet alterada para *+${amount.toLocaleString()} XP/hora* com sucesso!`, 'Painel Admin Pokedono', buttons, msg);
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

`parseInt`, `isNaN`, `parseInt(current).toLocaleString`, `JSON.stringify`, `amount.toLocaleString`


# C0710 — !pokedono setpetdecay

---
**Comando(s):** `!pokedono setpetdecay` / `!pokedono petdecay`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:1055 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:1064 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ Taxa de decaimento do PokéPet alterada para *-${amount}% nos status a cada 30 minutos*!`, 'Painel Admin Pokedono', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1043:
````javascript
amount = parseInt(args[1])
````

Linha 1045:
````javascript
current = getSystemSetting('pet_decay_rate', '20')
````

Linha 1046:
````javascript
text = `📉 *_\`CONFIGURAR DECAIMENTO DO POKÉPET\`_* 📉\n\n` +
          `• Perda Atual: *-${current}% nos status a cada 30 minutos*\n\n` +
          `💡 *Como usar:*\n` +
          `• *${prefix}pokedono setpetdecay 15* (Mais lento)\n` +
          `• *${prefix}pokedono setpetdecay 20* (Padrão)\n` +
          `• *${prefix}pokedono setpetdecay 30* (Mais rápido)`
````

Linha 1052:
````javascript
buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ]
````

Linha 1060:
````javascript
buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🐾 VER POKÉPET', id: `${prefix}pkpet` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ]
````



### Retorno de getSystemSetting — [start/dados/src/funcs/pokemon/core/database.js:599](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/database.js:599>)

### Retorno de setSystemSetting — [start/dados/src/funcs/pokemon/core/database.js:606](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/database.js:606>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg)

sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ Taxa de decaimento do PokéPet alterada para *-${amount}% nos status a cada 30 minutos*!`, 'Painel Admin Pokedono', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
1044: se (isNaN(amount) || amount < 0 || amount > 100)
````

**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:1041](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:1041>) até linha 1065.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'setpetdecay':
    case 'petdecay': {
      const amount = parseInt(args[1]);
      if (isNaN(amount) || amount < 0 || amount > 100) {
        const current = getSystemSetting('pet_decay_rate', '20');
        const text = `📉 *_\`CONFIGURAR DECAIMENTO DO POKÉPET\`_* 📉\n\n` +
          `• Perda Atual: *-${current}% nos status a cada 30 minutos*\n\n` +
          `💡 *Como usar:*\n` +
          `• *${prefix}pokedono setpetdecay 15* (Mais lento)\n` +
          `• *${prefix}pokedono setpetdecay 20* (Padrão)\n` +
          `• *${prefix}pokedono setpetdecay 30* (Mais rápido)`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg);
      }

      setSystemSetting('pet_decay_rate', amount);

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🐾 VER POKÉPET', id: `${prefix}pkpet` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];
      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ Taxa de decaimento do PokéPet alterada para *-${amount}% nos status a cada 30 minutos*!`, 'Painel Admin Pokedono', buttons, msg);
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

`parseInt`, `isNaN`, `JSON.stringify`


# C0711 — !pokedono setraidcooldown

---
**Comando(s):** `!pokedono setraidcooldown` / `!pokedono raidcooldown` / `!pokedono cooldownraid` / `!pokedono setraidcootdown` / `!pokedono setraidcd` / `!pokedono raidcd`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:1085 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:1094 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ Tempo de cooldown para criar/entrar em Raids alterado para *${hours} hora(s)* com sucesso!`, 'Painel Admin Pokedono', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1073:
````javascript
hours = parseFloat(args[1])
````

Linha 1075:
````javascript
current = getSystemSetting('raid_cooldown_hours', '6')
````

Linha 1076:
````javascript
text = `⏳ *_\`CONFIGURAR COOLDOWN DA RAID\`_* ⏳\n\n` +
          `• Cooldown Atual: *${current} hora(s)*\n\n` +
          `💡 *Como usar:*\n` +
          `• *${prefix}pokedono setraidcooldown 2* (2 horas)\n` +
          `• *${prefix}pokedono setraidcooldown 0.5* (30 minutos)\n` +
          `• *${prefix}pokedono setraidcooldown 6* (Padrão 6h)`
````

Linha 1082:
````javascript
buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ]
````

Linha 1090:
````javascript
buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🚨 VER RAIDS', id: `${prefix}pk raid` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ]
````



### Retorno de getSystemSetting — [start/dados/src/funcs/pokemon/core/database.js:599](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/database.js:599>)

### Retorno de setSystemSetting — [start/dados/src/funcs/pokemon/core/database.js:606](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/database.js:606>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg)

sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ Tempo de cooldown para criar/entrar em Raids alterado para *${hours} hora(s)* com sucesso!`, 'Painel Admin Pokedono', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
1074: se (isNaN(hours) || hours < 0)
````

**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:1067](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:1067>) até linha 1095.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'setraidcooldown':
    case 'raidcooldown':
    case 'cooldownraid':
    case 'setraidcootdown':
    case 'setraidcd':
    case 'raidcd': {
      const hours = parseFloat(args[1]);
      if (isNaN(hours) || hours < 0) {
        const current = getSystemSetting('raid_cooldown_hours', '6');
        const text = `⏳ *_\`CONFIGURAR COOLDOWN DA RAID\`_* ⏳\n\n` +
          `• Cooldown Atual: *${current} hora(s)*\n\n` +
          `💡 *Como usar:*\n` +
          `• *${prefix}pokedono setraidcooldown 2* (2 horas)\n` +
          `• *${prefix}pokedono setraidcooldown 0.5* (30 minutos)\n` +
          `• *${prefix}pokedono setraidcooldown 6* (Padrão 6h)`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg);
      }

      setSystemSetting('raid_cooldown_hours', hours);

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🚨 VER RAIDS', id: `${prefix}pk raid` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];
      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ Tempo de cooldown para criar/entrar em Raids alterado para *${hours} hora(s)* com sucesso!`, 'Painel Admin Pokedono', buttons, msg);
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

`parseFloat`, `isNaN`, `JSON.stringify`


# C0712 — !pokedono setcurajoy

---
**Comando(s):** `!pokedono setcurajoy` / `!pokedono curajoy` / `!pokedono tempojoy` / `!pokedono joycooldown` / `!pokedono curacd` / `!pokedono setcuracd` / `!pokedono sethealcooldown` / `!pokedono healcooldown` / `!pokedono curacooldown` / `!pokedono setcuracooldown` / `!pokedono setjoycooldown`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:1121 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:1130 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ Tempo de recarga para curar Pokémon na Enfermeira Joy alterado para *${minutes} minuto(s)* com sucesso!`, 'Painel Admin Pokedono', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1108:
````javascript
minutes = parseInt(args[1])
````

Linha 1110:
````javascript
current = getSystemSetting('pokemon_joy_cooldown_min', '60')
````

Linha 1111:
````javascript
text = `🏥 *_\`CONFIGURAR RECARGA DA ENFERMEIRA JOY\`_* 🏥\n\n` +
          `• Cooldown Atual: *${current} minuto(s)*\n\n` +
          `💡 *Como usar:*\n` +
          `• *${prefix}pokedono curajoy 30* (30 minutos)\n` +
          `• *${prefix}pokedono curajoy 15* (15 minutos)\n` +
          `• *${prefix}pokedono curajoy 0* (Sem recarga / Cura instantânea)\n` +
          `• *${prefix}pokedono curajoy 60* (Padrão 1 hora)`
````

Linha 1118:
````javascript
buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ]
````

Linha 1126:
````javascript
buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏥 TESTAR CURA', id: `${prefix}pk curar` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ]
````



### Retorno de getSystemSetting — [start/dados/src/funcs/pokemon/core/database.js:599](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/database.js:599>)

### Retorno de setSystemSetting — [start/dados/src/funcs/pokemon/core/database.js:606](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/database.js:606>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg)

sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ Tempo de recarga para curar Pokémon na Enfermeira Joy alterado para *${minutes} minuto(s)* com sucesso!`, 'Painel Admin Pokedono', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
1109: se (isNaN(minutes) || minutes < 0)
````

**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:1097](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:1097>) até linha 1131.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'setcurajoy':
    case 'curajoy':
    case 'tempojoy':
    case 'joycooldown':
    case 'curacd':
    case 'setcuracd':
    case 'sethealcooldown':
    case 'healcooldown':
    case 'curacooldown':
    case 'setcuracooldown':
    case 'setjoycooldown': {
      const minutes = parseInt(args[1]);
      if (isNaN(minutes) || minutes < 0) {
        const current = getSystemSetting('pokemon_joy_cooldown_min', '60');
        const text = `🏥 *_\`CONFIGURAR RECARGA DA ENFERMEIRA JOY\`_* 🏥\n\n` +
          `• Cooldown Atual: *${current} minuto(s)*\n\n` +
          `💡 *Como usar:*\n` +
          `• *${prefix}pokedono curajoy 30* (30 minutos)\n` +
          `• *${prefix}pokedono curajoy 15* (15 minutos)\n` +
          `• *${prefix}pokedono curajoy 0* (Sem recarga / Cura instantânea)\n` +
          `• *${prefix}pokedono curajoy 60* (Padrão 1 hora)`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg);
      }

      setSystemSetting('pokemon_joy_cooldown_min', minutes);

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏥 TESTAR CURA', id: `${prefix}pk curar` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];
      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ Tempo de recarga para curar Pokémon na Enfermeira Joy alterado para *${minutes} minuto(s)* com sucesso!`, 'Painel Admin Pokedono', buttons, msg);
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

`parseInt`, `isNaN`, `JSON.stringify`


# C0713 — !pokedono pkvencedor1

---
**Comando(s):** `!pokedono pkvencedor1` / `!pokedono vencedor1` / `!pokedono pkvencedor2` / `!pokedono vencedor2` / `!pokedono pkvencedor3` / `!pokedono vencedor3`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:1184 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin Pokedono', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:1228 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
        sock,
        msg.key.remoteJid,
        null,
        text,
        'Campeonato Pokémon - Pokedono',
        buttons,
        msg
      )
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1139:
````javascript
place = subCmd.includes('1') ? 1 : subCmd.includes('2') ? 2 : 3
````

Linha 1142:
````javascript
defaults = {
        1: { coins: 100000, xp: 50000, pokemon: 'mewtwo', level: 100, isShiny: true, title: '🥇 1º LUGAR (CAMPEÃO)' },
        2: { coins: 50000, xp: 25000, pokemon: 'rayquaza', level: 80, isShiny: false, title: '🥈 2º LUGAR (VICE-CAMPEÃO)' },
        3: { coins: 25000, xp: 10000, pokemon: 'dragonite', level: 70, isShiny: false, title: '🥉 3º LUGAR (TERCEIRO COLOCADO)' }
      }
````

Linha 1148:
````javascript
def = defaults[place]
````

Linha 1149:
````javascript
coins = parseInt(getSystemSetting(`pkvencedor${place}_coins`, def.coins)) || def.coins
````

Linha 1150:
````javascript
xp = parseInt(getSystemSetting(`pkvencedor${place}_xp`, def.xp)) || def.xp
````

Linha 1151:
````javascript
configuredPoke = getSystemSetting(`pkvencedor${place}_pokemon`, def.pokemon)
````

Linha 1152:
````javascript
configuredLevel = parseInt(getSystemSetting(`pkvencedor${place}_level`, def.level)) || def.level
````

Linha 1155:
````javascript
pokeSearch = configuredPoke
````

Linha 1156:
````javascript
pokeLevel = configuredLevel
````

Linha 1158:
````javascript
arg0 = remainingArgs[0]?.trim()
````

Linha 1159:
````javascript
arg1 = remainingArgs[1]?.trim()
````

Linha 1163:
````javascript
pokeLevel = Math.max(1, Math.min(100, parseInt(arg0)))
````

Linha 1165:
````javascript
pokeSearch = arg0
````

Linha 1167:
````javascript
pokeLevel = Math.max(1, Math.min(100, parseInt(arg1)))
````

Linha 1173:
````javascript
text = `🏆 *_\`PREMIAÇÃO DE VENCEDOR (${def.title})\`_* 🏆\n\n` +
          `• PokéCoins Configurados: *+${coins.toLocaleString()} 🪙*\n` +
          `• XP de Treinador Configurado: *+${xp.toLocaleString()} XP*\n` +
          `• Pokémon Configurado: *${formatPokemonName(configuredPoke)} Nv.${configuredLevel}*\n\n` +
          `💡 *Como usar (marcando, por número ou respondendo):*\n` +
          `• Marcando: *${prefix}pokedono pkvencedor${place} @usuario*\n` +
          `• Por número: *${prefix}pokedono pkvencedor${place} +5516993563248*\n` +
          `• Respondendo: *${prefix}pokedono pkvencedor${place}*`
````

Linha 1181:
````javascript
buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ]
````

Linha 1193:
````javascript
createdPokemon = null
````

Linha 1194:
````javascript
pokeData = null
````

Linha 1196:
````javascript
pokeData = await getPokemon(pokeSearch).catch(() => null)
````

Linha 1199:
````javascript
createdPokemon = await createPokemon(targetId, msg.key.remoteJid, pokeData.id, {
              level: pokeLevel,
              isShiny: def.isShiny,
              caughtIn: 'masterball'
            })
````

Linha 1210:
````javascript
pokeName = pokeData ? formatPokemonName(pokeData.name) : formatPokemonName(configuredPoke)
````

Linha 1212:
````javascript
text = `🎉 *PARABÉNS AO VENCEDOR! ${def.title}* 🎉\n\n` +
        `O treinador *@${targetId.split('@')[0]}* recebeu a premiação oficial do Pokedono por seu grande desempenho!\n\n` +
        `🎁 *RECOMPENSAS ENTREGUES:*\n` +
        `💰 *+${coins.toLocaleString()} PokéCoins*\n` +
        `⭐ *+${xp.toLocaleString()} XP de Treinador*\n`
````

Linha 1219:
````javascript
text += `🐉 *1x ${pokeName} Nv.${pokeLevel} ${def.isShiny ? '✨ (Shiny)' : ''}* (#${createdPokemon.id})`
````

Linha 1222:
````javascript
buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏆 VER RANKING', id: `${prefix}pktopglobal` }) },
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

### Retorno de getSystemSetting — [start/dados/src/funcs/pokemon/core/database.js:599](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/database.js:599>)

### Retorno de formatPokemonName — [start/dados/src/funcs/pokemon/core/pokeapi.js:1026](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/pokeapi.js:1026>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1027:
````javascript
return 'Pokémon Desconhecido';
````

### Retorno de getOrCreateTrainer — [start/dados/src/funcs/pokemon/core/trainer.js:25](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/trainer.js:25>)

### Retorno de addCoins — [start/dados/src/funcs/pokemon/core/trainer.js:59](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/trainer.js:59>)

### Retorno de addTrainerExp — [start/dados/src/funcs/pokemon/core/trainer.js:82](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/trainer.js:82>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 95:
````javascript
return { leveledUp, oldLevel: trainer.level, newLevel, exp: newExp };
````

Montagem dos retornos:

Linha 84:
````javascript
trainer = getOrCreateTrainer(userId)
````

Linha 85:
````javascript
finalExpGain = amount
````

Linha 88:
````javascript
finalExpGain *= 2
````

Linha 90:
````javascript
newExp = (trainer.exp || 0) + finalExpGain
````

Linha 91:
````javascript
newLevel = calculateTrainerLevel(newExp)
````

Linha 92:
````javascript
leveledUp = newLevel > (trainer.level || 1)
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

### Retorno de createPokemon — [start/dados/src/funcs/pokemon/core/trainer.js:135](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/trainer.js:135>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin Pokedono', buttons, msg)

sendInteractiveMessage(
        sock,
        msg.key.remoteJid,
        null,
        text,
        'Campeonato Pokémon - Pokedono',
        buttons,
        msg
      )
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
1161: se (arg0)
1162: se (!isNaN(parseInt(arg0)))
1166: se (arg1 && !isNaN(parseInt(arg1)))
1172: se (!targetId)
1195: se (pokeSearch)
1197: se (pokeData)
1218: se (createdPokemon)
````

**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:1133](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:1133>) até linha 1237.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'pkvencedor1':
    case 'vencedor1':
    case 'pkvencedor2':
    case 'vencedor2':
    case 'pkvencedor3':
    case 'vencedor3': {
      const place = subCmd.includes('1') ? 1 : subCmd.includes('2') ? 2 : 3;
      const { targetId, remainingArgs } = parseTargetUserAndArgs(msg, args);

      const defaults = {
        1: { coins: 100000, xp: 50000, pokemon: 'mewtwo', level: 100, isShiny: true, title: '🥇 1º LUGAR (CAMPEÃO)' },
        2: { coins: 50000, xp: 25000, pokemon: 'rayquaza', level: 80, isShiny: false, title: '🥈 2º LUGAR (VICE-CAMPEÃO)' },
        3: { coins: 25000, xp: 10000, pokemon: 'dragonite', level: 70, isShiny: false, title: '🥉 3º LUGAR (TERCEIRO COLOCADO)' }
      };

      const def = defaults[place];
      const coins = parseInt(getSystemSetting(`pkvencedor${place}_coins`, def.coins)) || def.coins;
      const xp = parseInt(getSystemSetting(`pkvencedor${place}_xp`, def.xp)) || def.xp;
      const configuredPoke = getSystemSetting(`pkvencedor${place}_pokemon`, def.pokemon);
      const configuredLevel = parseInt(getSystemSetting(`pkvencedor${place}_level`, def.level)) || def.level;

      // Parsing flexível de Pokémon e Nível nos argumentos
      let pokeSearch = configuredPoke;
      let pokeLevel = configuredLevel;

      const arg0 = remainingArgs[0]?.trim();
      const arg1 = remainingArgs[1]?.trim();

      if (arg0) {
        if (!isNaN(parseInt(arg0))) {
          pokeLevel = Math.max(1, Math.min(100, parseInt(arg0)));
        } else {
          pokeSearch = arg0;
          if (arg1 && !isNaN(parseInt(arg1))) {
            pokeLevel = Math.max(1, Math.min(100, parseInt(arg1)));
          }
        }
      }

      if (!targetId) {
        const text = `🏆 *_\`PREMIAÇÃO DE VENCEDOR (${def.title})\`_* 🏆\n\n` +
          `• PokéCoins Configurados: *+${coins.toLocaleString()} 🪙*\n` +
          `• XP de Treinador Configurado: *+${xp.toLocaleString()} XP*\n` +
          `• Pokémon Configurado: *${formatPokemonName(configuredPoke)} Nv.${configuredLevel}*\n\n` +
          `💡 *Como usar (marcando, por número ou respondendo):*\n` +
          `• Marcando: *${prefix}pokedono pkvencedor${place} @usuario*\n` +
          `• Por número: *${prefix}pokedono pkvencedor${place} +5516993563248*\n` +
          `• Respondendo: *${prefix}pokedono pkvencedor${place}*`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin Pokedono', buttons, msg);
      }

      // Conceder PokéCoins e XP ao Treinador Vencedor
      const targetTrainer = getOrCreateTrainer(targetId, msg.key.remoteJid);
      addCoins(targetId, msg.key.remoteJid, coins);
      addTrainerExp(targetId, msg.key.remoteJid, xp);

      // Entregar o Pokémon de Prêmio
      let createdPokemon = null;
      let pokeData = null;
      if (pokeSearch) {
        pokeData = await getPokemon(pokeSearch).catch(() => null);
        if (pokeData) {
          try {
            createdPokemon = await createPokemon(targetId, msg.key.remoteJid, pokeData.id, {
              level: pokeLevel,
              isShiny: def.isShiny,
              caughtIn: 'masterball'
            });
          } catch (e) {
            console.error('[Pokedono] Erro ao criar Pokémon prêmio:', e);
          }
        }
      }

      const pokeName = pokeData ? formatPokemonName(pokeData.name) : formatPokemonName(configuredPoke);

      let text = `🎉 *PARABÉNS AO VENCEDOR! ${def.title}* 🎉\n\n` +
        `O treinador *@${targetId.split('@')[0]}* recebeu a premiação oficial do Pokedono por seu grande desempenho!\n\n` +
        `🎁 *RECOMPENSAS ENTREGUES:*\n` +
        `💰 *+${coins.toLocaleString()} PokéCoins*\n` +
        `⭐ *+${xp.toLocaleString()} XP de Treinador*\n`;

      if (createdPokemon) {
        text += `🐉 *1x ${pokeName} Nv.${pokeLevel} ${def.isShiny ? '✨ (Shiny)' : ''}* (#${createdPokemon.id})`;
      }

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏆 VER RANKING', id: `${prefix}pktopglobal` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];

      return await sendInteractiveMessage(
        sock,
        msg.key.remoteJid,
        null,
        text,
        'Campeonato Pokémon - Pokedono',
        buttons,
        msg
      );
    }
````

### Funções vinculadas

- [parseTargetUserAndArgs — start/dados/src/funcs/pokemon/commands/pokedono.js:128](../funcoes/F00486.md)
- [getSystemSetting — start/dados/src/funcs/pokemon/core/database.js:599](../funcoes/F00516.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [addCoins — start/dados/src/funcs/pokemon/core/trainer.js:59](../funcoes/F00618.md)
- [addTrainerExp — start/dados/src/funcs/pokemon/core/trainer.js:82](../funcoes/F00620.md)
- [getPokemon — start/dados/src/funcs/pokemon/core/pokeapi.js:348](../funcoes/F00557.md)
- [createPokemon — start/dados/src/funcs/pokemon/core/trainer.js:135](../funcoes/F00624.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [calculateTrainerLevel — start/dados/src/funcs/pokemon/core/trainer.js:101](../funcoes/F00621.md)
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

`subCmd.includes`, `parseInt`, `remainingArgs[0]?.trim`, `remainingArgs[1]?.trim`, `isNaN`, `Math.max`, `Math.min`, `coins.toLocaleString`, `xp.toLocaleString`, `JSON.stringify`, `getPokemon(pokeSearch).catch`, `console.error`, `targetId.split`


# C0714 — !pokedono setvencedor

---
**Comando(s):** `!pokedono setvencedor` / `!pokedono setvencedores`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:1258 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:1270 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
        sock,
        msg.key.remoteJid,
        null,
        `✅ *Premiação pré-definida do ${place}º Lugar atualizada com sucesso!*\n\n` +
        `💰 PokéCoins: *+${coins.toLocaleString()} 🪙*\n` +
        `⭐ XP: *+${xp.toLocaleString()} XP*\n` +
        `🎁 Pokémon: *${formatPokemonName(poke)} Nv.${level}*`,
        'Painel Admin Pokedono',
        buttons,
        msg
      )
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1241:
````javascript
place = parseInt(args[1])
````

Linha 1242:
````javascript
coins = parseInt(args[2])
````

Linha 1243:
````javascript
xp = parseInt(args[3])
````

Linha 1244:
````javascript
poke = args[4]?.toLowerCase()
````

Linha 1245:
````javascript
level = parseInt(args[5]) || (place === 1 ? 100 : place === 2 ? 80 : 70)
````

Linha 1248:
````javascript
text = `⚙️ *_\`RECOMPENSAS DOS VENCEDORES\`_* ⚙️\n\n` +
          `💡 *Como usar:*\n` +
          `• *${prefix}pokedono setvencedor [lugar 1-3] [coins] [xp] [pokemon] [nivel]*\n\n` +
          `📌 *Exemplo:*\n` +
          `• *${prefix}pokedono setvencedor 1 150000 60000 mewtwo 100*\n` +
          `• *${prefix}pokedono setvencedor 2 75000 30000 rayquaza 80*\n` +
          `• *${prefix}pokedono setvencedor 3 30000 15000 dragonite 70*`
````

Linha 1255:
````javascript
buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ]
````

Linha 1266:
````javascript
buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏆 PRÊMIO 1º LUGAR', id: `${prefix}pokedono pkvencedor1` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ]
````



### Retorno de setSystemSetting — [start/dados/src/funcs/pokemon/core/database.js:606](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/database.js:606>)

### Retorno de formatPokemonName — [start/dados/src/funcs/pokemon/core/pokeapi.js:1026](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/pokeapi.js:1026>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1027:
````javascript
return 'Pokémon Desconhecido';
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg)

sendInteractiveMessage(
        sock,
        msg.key.remoteJid,
        null,
        `✅ *Premiação pré-definida do ${place}º Lugar atualizada com sucesso!*\n\n` +
        `💰 PokéCoins: *+${coins.toLocaleString()} 🪙*\n` +
        `⭐ XP: *+${xp.toLocaleString()} XP*\n` +
        `🎁 Pokémon: *${formatPokemonName(poke)} Nv.${level}*`,
        'Painel Admin Pokedono',
        buttons,
        msg
      )
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
1247: se (![1, 2, 3].includes(place) || isNaN(coins) || isNaN(xp) || !poke)
````

**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:1239](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:1239>) até linha 1282.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'setvencedor':
    case 'setvencedores': {
      const place = parseInt(args[1]);
      const coins = parseInt(args[2]);
      const xp = parseInt(args[3]);
      const poke = args[4]?.toLowerCase();
      const level = parseInt(args[5]) || (place === 1 ? 100 : place === 2 ? 80 : 70);

      if (![1, 2, 3].includes(place) || isNaN(coins) || isNaN(xp) || !poke) {
        const text = `⚙️ *_\`RECOMPENSAS DOS VENCEDORES\`_* ⚙️\n\n` +
          `💡 *Como usar:*\n` +
          `• *${prefix}pokedono setvencedor [lugar 1-3] [coins] [xp] [pokemon] [nivel]*\n\n` +
          `📌 *Exemplo:*\n` +
          `• *${prefix}pokedono setvencedor 1 150000 60000 mewtwo 100*\n` +
          `• *${prefix}pokedono setvencedor 2 75000 30000 rayquaza 80*\n` +
          `• *${prefix}pokedono setvencedor 3 30000 15000 dragonite 70*`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg);
      }

      setSystemSetting(`pkvencedor${place}_coins`, coins);
      setSystemSetting(`pkvencedor${place}_xp`, xp);
      setSystemSetting(`pkvencedor${place}_pokemon`, poke);
      setSystemSetting(`pkvencedor${place}_level`, level);

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏆 PRÊMIO 1º LUGAR', id: `${prefix}pokedono pkvencedor1` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];
      return await sendInteractiveMessage(
        sock,
        msg.key.remoteJid,
        null,
        `✅ *Premiação pré-definida do ${place}º Lugar atualizada com sucesso!*\n\n` +
        `💰 PokéCoins: *+${coins.toLocaleString()} 🪙*\n` +
        `⭐ XP: *+${xp.toLocaleString()} XP*\n` +
        `🎁 Pokémon: *${formatPokemonName(poke)} Nv.${level}*`,
        'Painel Admin Pokedono',
        buttons,
        msg
      );
    }
````

### Funções vinculadas

- [setSystemSetting — start/dados/src/funcs/pokemon/core/database.js:606](../funcoes/F00517.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`parseInt`, `args[4]?.toLowerCase`, `[1, 2, 3].includes`, `isNaN`, `JSON.stringify`, `coins.toLocaleString`, `xp.toLocaleString`


# C0715 — !pokedono safari

---
**Comando(s):** `!pokedono safari` / `!pokedono setsafari` / `!pokedono biomasafari`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:1296 — `reply`:

````javascript
reply(sock, msg, text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1287:
````javascript
durationStr = args[1] || '30m'
````

Linha 1288:
````javascript
durationMs = parseDurationMs(durationStr)
````

Linha 1289:
````javascript
groupId = msg.key.remoteJid
````

Linha 1291:
````javascript
mins = Math.round(durationMs / 60000)
````

Linha 1292:
````javascript
text = `🦁 *BIOMA SAFARI ATIVADO PELO DONO!*\n\n` +
        `📍 Grupo: *${groupId}*\n` +
        `⏱️ Tempo Ativo: *${mins >= 60 ? `${(mins / 60).toFixed(1)} hora(s)` : `${mins} minutos`}*\n\n` +
        `✨ Durante este período, o bioma Safari estará ativo com taxa elevada de Pokémon raros e lendários!`
````


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### activateSafariBiome — [start/dados/src/funcs/pokemon/core/spawn.js:275](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/spawn.js:275>)

Envio em start/dados/src/funcs/pokemon/core/spawn.js:295 — `sendMessage`:

````javascript
sock.sendMessage(groupId, { image: buffer, caption: text })
````

Envio em start/dados/src/funcs/pokemon/core/spawn.js:297 — `sendMessage`:

````javascript
sock.sendMessage(groupId, { text })
````

Envio em start/dados/src/funcs/pokemon/core/spawn.js:300 — `sendMessage`:

````javascript
sock.sendMessage(groupId, { text })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 282:
````javascript
mins = Math.round(durationMs / 60000)
````

Linha 283:
````javascript
text = `🦁 *EVENTO ESPECIAL: BIOMA SAFARI ATIVADO!* 🦁\n\n` +
      `👑 O dono ativou o bioma *Safari* neste grupo!\n` +
      `⏱️ Duração do Evento: *${mins >= 60 ? `${(mins/60).toFixed(1)} hora(s)` : `${mins} minutos`}*\n\n` +
      `🌿 *Benefícios Especiais do Safari:*\n` +
      `• ⚔️ Pokémons aparecem **SEMPRE no Nível 40 ou superior!**\n` +
      `• ✨ **APENAS Pokémons Raros, Épicos, Ultra Raros, Lendários e Míticos!**\n` +
      `• 🌟 Taxa Shiny aumentada em 2.5x!\n` +
      `• Aproveite antes que o tempo acabe!`
````

Linha 291:
````javascript
imgPath = getBiomeImagePath('safari')
````

Linha 294:
````javascript
buffer = readFileSync(imgPath)
````


### Retorno de parseDurationMs — [start/dados/src/funcs/pokemon/commands/pokedono.js:104](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:104>)

### Retorno de activateSafariBiome — [start/dados/src/funcs/pokemon/core/spawn.js:275](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/spawn.js:275>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 304:
````javascript
return safariUntil;
````

Montagem dos retornos:

Linha 277:
````javascript
safariUntil = Date.now() + durationMs
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função activateSafariBiome:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
readFileSync(imgPath)

image: buffer (linha 295)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Valores/expressões de tempo, custo e recompensa:

````javascript
1287: durationStr = args[1] || '30m'
1288: durationMs = parseDurationMs(durationStr)
````

**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:1284](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:1284>) até linha 1297.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'safari':
    case 'setsafari':
    case 'biomasafari': {
      const durationStr = args[1] || '30m';
      const durationMs = parseDurationMs(durationStr);
      const groupId = msg.key.remoteJid;
      const until = await activateSafariBiome(groupId, durationMs, sock);
      const mins = Math.round(durationMs / 60000);
      const text = `🦁 *BIOMA SAFARI ATIVADO PELO DONO!*\n\n` +
        `📍 Grupo: *${groupId}*\n` +
        `⏱️ Tempo Ativo: *${mins >= 60 ? `${(mins / 60).toFixed(1)} hora(s)` : `${mins} minutos`}*\n\n` +
        `✨ Durante este período, o bioma Safari estará ativo com taxa elevada de Pokémon raros e lendários!`;
      return await reply(sock, msg, text);
    }
````

### Funções vinculadas

- [parseDurationMs — start/dados/src/funcs/pokemon/commands/pokedono.js:104](../funcoes/F00484.md)
- [activateSafariBiome — start/dados/src/funcs/pokemon/core/spawn.js:275](../funcoes/F00578.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [getBiomeImagePath — start/dados/src/funcs/pokemon/core/database.js:427](../funcoes/F00512.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Math.round`, `(mins / 60).toFixed`


# C0716 — !pokedono help

---
**Comando(s):** `!pokedono help`

**Permissão:** Somente dono.

Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.

**Resposta:**

Envio em start/dados/src/funcs/pokemon/commands/pokedono.js:1367 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel de Administração do Bot', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1301:
````javascript
totalTrainers = db.prepare('SELECT COUNT(*) as c FROM trainers').get().c
````

Linha 1302:
````javascript
totalPokemon = db.prepare('SELECT COUNT(*) as c FROM pokemon').get().c
````

Linha 1304:
````javascript
currentPetXp = getSystemSetting('pet_xp_rate', '5000')
````

Linha 1305:
````javascript
currentPetDecay = getSystemSetting('pet_decay_rate', '20')
````

Linha 1306:
````javascript
currentRaidCd = getSystemSetting('raid_cooldown_hours', '6')
````

Linha 1307:
````javascript
currentJoyCd = getSystemSetting('pokemon_joy_cooldown_min', '60')
````

Linha 1309:
````javascript
text = `👑 *_\`PAINEL ADMINISTRATIVO POKEDONO\`_* 👑\n\n`
````

Linha 1310:
````javascript
text += `📊 Sistema: *${totalTrainers} Treinadores* | *${totalPokemon} Pokémon Capturados*\n`
````

Linha 1311:
````javascript
text += `🐾 XP Pet: *+${parseInt(currentPetXp).toLocaleString()} XP/h* | Decay: *-${currentPetDecay}%/30m*\n`
````

Linha 1312:
````javascript
text += `🚨 Cooldown Raid: *${currentRaidCd}h* | 🏥 Cooldown Joy: *${currentJoyCd} min*\n\n`
````

Linha 1313:
````javascript
text += `Selecione no menu de ações abaixo para gerenciar estatísticas, biomas, spawns e configurações:`
````

Linha 1315:
````javascript
currentGroupId = msg.key.remoteJid
````

Linha 1317:
````javascript
adminRows = [
        { header: '🏆 Campeonato', title: '🏆 Gerenciar Modo Campeonato', description: 'Ativar/Desativar e definir regras do Modo Campeonato no grupo', id: `${prefix}menucampeonato` },
        { header: '🏥 Centro Pokémon', title: '🏥 Alterar Cooldown da Enfermeira Joy', description: 'Definir tempo de recarga (minutos) para cura no Centro Pokémon', id: `${prefix}pokedono curajoy` },
        { header: '⏱️ AutoSpawn', title: '⏱️ Alterar Tempo de Spawn', description: 'Definir tempo de spawn (minutos) de Pokémons para o grupo', id: `${prefix}tempospawn 10` },
        { header: '📋 Grupos', title: '📋 Ver Grupos Ativos ModoPoke', description: 'Listar todos os grupos com ModoPoke ativado e seus IDs', id: `${prefix}pokedono grupos` },
        { header: '📢 Comunicação', title: '📢 Transmissão Pokémon', description: 'Enviar mensagem marcando todos os membros nos grupos ativados', id: `${prefix}pokedono transmissao` },
        { header: '🏆 Vencedores', title: '🥇 Premiar 1º Lugar (pkvencedor1)', description: 'Doar recompensa pré-definida ao 1º colocado', id: `${prefix}pokedono pkvencedor1` },
        { header: '🏆 Vencedores', title: '🥈 Premiar 2º Lugar (pkvencedor2)', description: 'Doar recompensa pré-definida ao 2º colocado', id: `${prefix}pokedono pkvencedor2` },
        { header: '🏆 Vencedores', title: '🥉 Premiar 3º Lugar (pkvencedor3)', description: 'Doar recompensa pré-definida ao 3º colocado', id: `${prefix}pokedono pkvencedor3` },
        { header: '⚙️ Vencedores', title: '⚙️ Configurar Premiações (setvencedor)', description: 'Configurar valores de PokéCoins, XP e Pokémon', id: `${prefix}pokedono setvencedor` },
        { header: '🦁 Safari', title: '🦁 Ativar Evento Safari (30 min)', description: 'Ativar evento Safari com tempo determinado', id: `${prefix}pokedono safari 30m` },
        { header: '🦁 Safari', title: '🦁 Ativar Evento Safari (1 hora)', description: 'Ativar evento Safari com tempo determinado', id: `${prefix}pokedono safari 1h` },
        { header: '🐾 PokéPet', title: '⭐ Alterar Taxa de XP do Pet', description: 'Definir XP passivo por hora gerado pelo pet', id: `${prefix}pokedono setpetxp` },
        { header: '📉 PokéPet', title: '📉 Alterar Decaimento (Dynamic Decay)', description: 'Definir porcentagem de perda de status a cada 30 min', id: `${prefix}pokedono setpetdecay` },
        { header: '⏳ Raid', title: '⏳ Alterar Cooldown da Raid', description: 'Definir tempo de espera (horas) entre Raids', id: `${prefix}pokedono setraidcooldown` },
        { header: '💬 Grupo', title: '💬 Alterar Link do Grupo Oficial', description: 'Definir URL do grupo oficial de WhatsApp no menu', id: `${prefix}pokedono setgrupoficial` },
        { header: '📊 Global', title: '📊 Estatísticas Globais', description: 'Ver total de treinadores, Pokémon, Shinies e grupos', id: `${prefix}pokedono stats` },
        { header: '🏆 Global', title: '🏆 Top 15 Global', description: 'Ranking dos melhores treinadores de todo o bot', id: `${prefix}pokedono topglobal` },
        { header: '🐣 Spawn', title: '🐣 Spawn Mewtwo neste Grupo', description: 'Spawnar um Mewtwo Lendário no grupo atual', id: `${prefix}pokedono spawnpokegp mewtwo` },
        { header: '✨ Spawn', title: '✨ Spawn Charizard Shiny neste Grupo', description: 'Spawnar Charizard Shiny no grupo atual', id: `${prefix}pokedono spawnpokegp charizard shiny` },
        { header: '🚨 Raid', title: '🚨 Iniciar Raid Boss', description: 'Criar uma nova batalha de Raid no grupo', id: `${prefix}pk raid criar` },
        { header: '🌲 Bioma', title: '🌲 Definir Bioma Floresta', description: 'Mudar bioma do grupo atual para Floresta', id: `${prefix}pokedono setbioma ${currentGroupId} floresta` },
        { header: '⛰️ Bioma', title: '⛰️ Definir Bioma Montanha', description: 'Mudar bioma do grupo atual para Montanha', id: `${prefix}pokedono setbioma ${currentGroupId} montanha` },
        { header: '🌊 Bioma', title: '🌊 Definir Bioma Oceano', description: 'Mudar bioma do grupo atual para Oceano', id: `${prefix}pokedono setbioma ${currentGroupId} oceano` },
        { header: '🌋 Bioma', title: '🌋 Definir Bioma Vulcão', description: 'Mudar bioma do grupo atual para Vulcão', id: `${prefix}pokedono setbioma ${currentGroupId} vulcao` },
        { header: '❄️ Bioma', title: '❄️ Definir Bioma Tundra', description: 'Mudar bioma do grupo atual para Tundra', id: `${prefix}pokedono setbioma ${currentGroupId} tundra` },
        { header: '🏙️ Bioma', title: '🏙️ Definir Bioma Cidade', description: 'Mudar bioma do grupo atual para Cidade', id: `${prefix}pokedono setbioma ${currentGroupId} cidade` },
        { header: '🕳️ Bioma', title: '🕳️ Definir Bioma Caverna', description: 'Mudar bioma do grupo atual para Caverna', id: `${prefix}pokedono setbioma ${currentGroupId} caverna` },
        { header: '💰 Economia', title: '💰 Instrução Dar PokéCoins', description: 'Ver como enviar PokéCoins para treinadores', id: `${prefix}pokedono darcoins` },
        { header: '⭐ Nível', title: '⭐ Instrução Dar XP', description: 'Ver como enviar XP para treinadores', id: `${prefix}pokedono darxp` },
        { header: '🎁 Presente', title: '🎁 Instrução Dar Pokémon', description: 'Ver como enviar Pokémon diretamente a um jogador', id: `${prefix}pokedono darpokemon` },
        { header: '👑 Dono', title: '👑 Pegar Pokémon para Você', description: 'Instrução para pegar qualquer Pokémon diretamente', id: `${prefix}pokedono pegarpokemon` },
        { header: '🏆 Ranked', title: '🏆 Resetar Temporada Ranqueada', description: 'Resetar Elo e iniciar nova temporada', id: `${prefix}pokedono resetranked 2` },
        { header: '🔥 RESET', title: '🔥 Resetar Todo o Sistema Pokémon', description: 'Deletar todos os treinadores, pokémon e dados (requer 2 confirmações)', id: `${prefix}pokedono resetall` }
      ]
````

Linha 1353:
````javascript
buttons = [
        {
          name: 'single_select',
          buttonParamsJson: JSON.stringify({
            title: '⚙️ PAINEL DE CONTROLE POKEDONO',
            sections: [{ title: 'Comandos de Administrador', rows: adminRows }]
          })
        },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏆 CAMPEONATO', id: `${prefix}menucampeonato` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏥 COOLDOWN JOY', id: `${prefix}pokedono curajoy` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏆 PRÊMIO 1º LUGAR', id: `${prefix}pokedono pkvencedor1` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📊 ESTATÍSTICAS', id: `${prefix}pokedono stats` }) }
      ]
````



### Retorno de getSystemSetting — [start/dados/src/funcs/pokemon/core/database.js:599](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/database.js:599>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sections: [{ title: 'Comandos de Administrador', rows: adminRows }] (linha 1358)

sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel de Administração do Bot', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/pokedono.js:1299](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:1299>) até linha 1368.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'help':
    default: {
      const totalTrainers = db.prepare('SELECT COUNT(*) as c FROM trainers').get().c;
      const totalPokemon = db.prepare('SELECT COUNT(*) as c FROM pokemon').get().c;

      const currentPetXp = getSystemSetting('pet_xp_rate', '5000');
      const currentPetDecay = getSystemSetting('pet_decay_rate', '20');
      const currentRaidCd = getSystemSetting('raid_cooldown_hours', '6');
      const currentJoyCd = getSystemSetting('pokemon_joy_cooldown_min', '60');

      let text = `👑 *_\`PAINEL ADMINISTRATIVO POKEDONO\`_* 👑\n\n`;
      text += `📊 Sistema: *${totalTrainers} Treinadores* | *${totalPokemon} Pokémon Capturados*\n`;
      text += `🐾 XP Pet: *+${parseInt(currentPetXp).toLocaleString()} XP/h* | Decay: *-${currentPetDecay}%/30m*\n`;
      text += `🚨 Cooldown Raid: *${currentRaidCd}h* | 🏥 Cooldown Joy: *${currentJoyCd} min*\n\n`;
      text += `Selecione no menu de ações abaixo para gerenciar estatísticas, biomas, spawns e configurações:`;

      const currentGroupId = msg.key.remoteJid;

      const adminRows = [
        { header: '🏆 Campeonato', title: '🏆 Gerenciar Modo Campeonato', description: 'Ativar/Desativar e definir regras do Modo Campeonato no grupo', id: `${prefix}menucampeonato` },
        { header: '🏥 Centro Pokémon', title: '🏥 Alterar Cooldown da Enfermeira Joy', description: 'Definir tempo de recarga (minutos) para cura no Centro Pokémon', id: `${prefix}pokedono curajoy` },
        { header: '⏱️ AutoSpawn', title: '⏱️ Alterar Tempo de Spawn', description: 'Definir tempo de spawn (minutos) de Pokémons para o grupo', id: `${prefix}tempospawn 10` },
        { header: '📋 Grupos', title: '📋 Ver Grupos Ativos ModoPoke', description: 'Listar todos os grupos com ModoPoke ativado e seus IDs', id: `${prefix}pokedono grupos` },
        { header: '📢 Comunicação', title: '📢 Transmissão Pokémon', description: 'Enviar mensagem marcando todos os membros nos grupos ativados', id: `${prefix}pokedono transmissao` },
        { header: '🏆 Vencedores', title: '🥇 Premiar 1º Lugar (pkvencedor1)', description: 'Doar recompensa pré-definida ao 1º colocado', id: `${prefix}pokedono pkvencedor1` },
        { header: '🏆 Vencedores', title: '🥈 Premiar 2º Lugar (pkvencedor2)', description: 'Doar recompensa pré-definida ao 2º colocado', id: `${prefix}pokedono pkvencedor2` },
        { header: '🏆 Vencedores', title: '🥉 Premiar 3º Lugar (pkvencedor3)', description: 'Doar recompensa pré-definida ao 3º colocado', id: `${prefix}pokedono pkvencedor3` },
        { header: '⚙️ Vencedores', title: '⚙️ Configurar Premiações (setvencedor)', description: 'Configurar valores de PokéCoins, XP e Pokémon', id: `${prefix}pokedono setvencedor` },
        { header: '🦁 Safari', title: '🦁 Ativar Evento Safari (30 min)', description: 'Ativar evento Safari com tempo determinado', id: `${prefix}pokedono safari 30m` },
        { header: '🦁 Safari', title: '🦁 Ativar Evento Safari (1 hora)', description: 'Ativar evento Safari com tempo determinado', id: `${prefix}pokedono safari 1h` },
        { header: '🐾 PokéPet', title: '⭐ Alterar Taxa de XP do Pet', description: 'Definir XP passivo por hora gerado pelo pet', id: `${prefix}pokedono setpetxp` },
        { header: '📉 PokéPet', title: '📉 Alterar Decaimento (Dynamic Decay)', description: 'Definir porcentagem de perda de status a cada 30 min', id: `${prefix}pokedono setpetdecay` },
        { header: '⏳ Raid', title: '⏳ Alterar Cooldown da Raid', description: 'Definir tempo de espera (horas) entre Raids', id: `${prefix}pokedono setraidcooldown` },
        { header: '💬 Grupo', title: '💬 Alterar Link do Grupo Oficial', description: 'Definir URL do grupo oficial de WhatsApp no menu', id: `${prefix}pokedono setgrupoficial` },
        { header: '📊 Global', title: '📊 Estatísticas Globais', description: 'Ver total de treinadores, Pokémon, Shinies e grupos', id: `${prefix}pokedono stats` },
        { header: '🏆 Global', title: '🏆 Top 15 Global', description: 'Ranking dos melhores treinadores de todo o bot', id: `${prefix}pokedono topglobal` },
        { header: '🐣 Spawn', title: '🐣 Spawn Mewtwo neste Grupo', description: 'Spawnar um Mewtwo Lendário no grupo atual', id: `${prefix}pokedono spawnpokegp mewtwo` },
        { header: '✨ Spawn', title: '✨ Spawn Charizard Shiny neste Grupo', description: 'Spawnar Charizard Shiny no grupo atual', id: `${prefix}pokedono spawnpokegp charizard shiny` },
        { header: '🚨 Raid', title: '🚨 Iniciar Raid Boss', description: 'Criar uma nova batalha de Raid no grupo', id: `${prefix}pk raid criar` },
        { header: '🌲 Bioma', title: '🌲 Definir Bioma Floresta', description: 'Mudar bioma do grupo atual para Floresta', id: `${prefix}pokedono setbioma ${currentGroupId} floresta` },
        { header: '⛰️ Bioma', title: '⛰️ Definir Bioma Montanha', description: 'Mudar bioma do grupo atual para Montanha', id: `${prefix}pokedono setbioma ${currentGroupId} montanha` },
        { header: '🌊 Bioma', title: '🌊 Definir Bioma Oceano', description: 'Mudar bioma do grupo atual para Oceano', id: `${prefix}pokedono setbioma ${currentGroupId} oceano` },
        { header: '🌋 Bioma', title: '🌋 Definir Bioma Vulcão', description: 'Mudar bioma do grupo atual para Vulcão', id: `${prefix}pokedono setbioma ${currentGroupId} vulcao` },
        { header: '❄️ Bioma', title: '❄️ Definir Bioma Tundra', description: 'Mudar bioma do grupo atual para Tundra', id: `${prefix}pokedono setbioma ${currentGroupId} tundra` },
        { header: '🏙️ Bioma', title: '🏙️ Definir Bioma Cidade', description: 'Mudar bioma do grupo atual para Cidade', id: `${prefix}pokedono setbioma ${currentGroupId} cidade` },
        { header: '🕳️ Bioma', title: '🕳️ Definir Bioma Caverna', description: 'Mudar bioma do grupo atual para Caverna', id: `${prefix}pokedono setbioma ${currentGroupId} caverna` },
        { header: '💰 Economia', title: '💰 Instrução Dar PokéCoins', description: 'Ver como enviar PokéCoins para treinadores', id: `${prefix}pokedono darcoins` },
        { header: '⭐ Nível', title: '⭐ Instrução Dar XP', description: 'Ver como enviar XP para treinadores', id: `${prefix}pokedono darxp` },
        { header: '🎁 Presente', title: '🎁 Instrução Dar Pokémon', description: 'Ver como enviar Pokémon diretamente a um jogador', id: `${prefix}pokedono darpokemon` },
        { header: '👑 Dono', title: '👑 Pegar Pokémon para Você', description: 'Instrução para pegar qualquer Pokémon diretamente', id: `${prefix}pokedono pegarpokemon` },
        { header: '🏆 Ranked', title: '🏆 Resetar Temporada Ranqueada', description: 'Resetar Elo e iniciar nova temporada', id: `${prefix}pokedono resetranked 2` },
        { header: '🔥 RESET', title: '🔥 Resetar Todo o Sistema Pokémon', description: 'Deletar todos os treinadores, pokémon e dados (requer 2 confirmações)', id: `${prefix}pokedono resetall` }
      ];

      const buttons = [
        {
          name: 'single_select',
          buttonParamsJson: JSON.stringify({
            title: '⚙️ PAINEL DE CONTROLE POKEDONO',
            sections: [{ title: 'Comandos de Administrador', rows: adminRows }]
          })
        },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏆 CAMPEONATO', id: `${prefix}menucampeonato` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏥 COOLDOWN JOY', id: `${prefix}pokedono curajoy` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏆 PRÊMIO 1º LUGAR', id: `${prefix}pokedono pkvencedor1` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📊 ESTATÍSTICAS', id: `${prefix}pokedono stats` }) }
      ];

      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel de Administração do Bot', buttons, msg);
    }
````

### Funções vinculadas

- [getSystemSetting — start/dados/src/funcs/pokemon/core/database.js:599](../funcoes/F00516.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`db.prepare('SELECT COUNT(*) as c FROM trainers').get`, `db.prepare`, `db.prepare('SELECT COUNT(*) as c FROM pokemon').get`, `parseInt(currentPetXp).toLocaleString`, `parseInt`, `JSON.stringify`
