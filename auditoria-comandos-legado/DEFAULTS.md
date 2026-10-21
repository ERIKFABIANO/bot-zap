# Respostas e rotas default

Não são aliases. São os caminhos usados quando nenhum case corresponde.

## index.js

[index.js:34197](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:34197>)

````javascript
default:
        if (isCmd) {
          const cmdNotFoundConfig = loadCmdNotFoundConfig();
          if (cmdNotFoundConfig.enabled) {
            const userName = pushname || getUserName(sender);
            const commandName = command || body.trim().slice(groupPrefix.length).split(/ +/).shift().trim();
            
            // Inicializa lista de comandos se necessário
            if (!commandListCache) {
              try {
                const content = fs.readFileSync(__filename, 'utf8');
                const switchBlockMatch = content.match(/switch\s*\(command\)\s*\{([\s\S]+?)default:/);
                if (switchBlockMatch) {
                  const switchBlock = switchBlockMatch[1];
                  const caseRegex = /case\s*['"](.+?)['"](?:\s*:\s*|{)/g;
                  const commands = new Set();
                  let m;
                  while ((m = caseRegex.exec(switchBlock)) !== null) {
                    commands.add(m[1]);
                  }
                  commandListCache = Array.from(commands);
                }
              } catch (e) {
                console.error('Erro ao extrair lista de comandos:', e);
                commandListCache = [];
              }
            }

            let suggestions = [];
            if (commandListCache && commandListCache.length > 0) {
              suggestions = commandListCache
                .map(cmd => ({ command: cmd, similarity: getSimilarity(commandName, cmd) }))
                .filter(s => s.similarity > 0.4) // Filtro de semelhança mínima
                .sort((a, b) => b.similarity - a.similarity)
                .slice(0, 5);
            }

            let notFoundMessage = `🔍 *COMANDO NÃO ENCONTRADO*\n\n`;
            notFoundMessage += `Olá, *${userName}*! Não encontrei o comando: \`${groupPrefix}${commandName}\`\n\n`;

            if (suggestions.length > 0) {
              notFoundMessage += `💡 *Talvez você queira:*\n`;
              notFoundMessage += `━━━━━━━━━━━━━━━━━━━━\n`;
              for (const s of suggestions) {
                const percent = Math.round(s.similarity * 100);
                const bar = getProgressBar(s.similarity, 10);
                notFoundMessage += `🏷️ *${groupPrefix}${s.command}*\n[${bar}] ${percent}%\n\n`;
              }
              notFoundMessage += `━━━━━━━━━━━━━━━━━━━━\n`;
            }
            
            notFoundMessage += `📌 Use *${groupPrefix}menu* para ver todos os comandos.`;

            try {
              await reply(notFoundMessage);
              console.log(`🔍 Comando não encontrado: "${commandName}" por ${userName} (${sender}) no grupo ${isGroup ? groupMetadata.subject : 'privado'}`);
            } catch (error) {
              console.error('❌ Erro ao enviar mensagem de comando não encontrado:', error);
              await nazu.react('❌', {
                key: info.key
              });
            }
          } else {
            await nazu.react('❌', {
              key: info.key
            });
          }
        }
        const msgPrefix = loadMsgPrefix();
        if (['prefix', 'prefixo'].includes(budy2) && msgPrefix) {
          await reply(msgPrefix.replace('#prefixo#', prefix));
        };
        const customReacts = loadCustomReacts();
        for (const react of customReacts) {
          if (budy2.includes(react.trigger)) {
            await nazu.react(react.emoji, { key: info.key });
            break;
          }
        }
        if (!isCmd && isAutoRepo) {
          await processAutoResponse(nazu, from, body, info);
          await processAutoTotag(nazu, from, body, AllgroupMembers, info);
        };
````

## start/dados/src/funcs/pokemon/commands/handler.js

[start/dados/src/funcs/pokemon/commands/handler.js:554](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:554>)

````javascript
default:
        return null;
````

## start/dados/src/funcs/pokemon/commands/pokedono.js

[start/dados/src/funcs/pokemon/commands/pokedono.js:1300](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:1300>)

````javascript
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
