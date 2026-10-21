# Catálogo — C0551 a C0600

Parte do inventário estático. Consulte README e REGRAS-GLOBAIS antes de interpretar permissões e condições.

# C0551 — !historicotraicao

---
**Comando(s):** `!historicotraicao` / `!historicotraicoes` / `!historicodetraicao`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:31667 — `reply`:

````javascript
reply('⚠️ Esse comando só pode ser usado em grupos.')
````

Envio em index.js:31671 — `reply`:

````javascript
reply('❌ O modo brincadeira não está ativo nesse grupo.')
````

Envio em index.js:31687 — `reply`:

````javascript
reply('❌ Você não marcou ninguém e não possui relacionamento ativo para consultar o histórico.')
````

Envio em index.js:31695 — `reply`:

````javascript
reply('❌ Selecione pessoas diferentes para consultar o histórico.')
````

Envio em index.js:31701 — `reply`:

````javascript
reply(historyResult.message)
````

Envio em index.js:31705 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
          text: historyResult.message,
          mentions: historyResult.mentions || [userOne, userTwo]
        })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 31676:
````javascript
userOne = null
````

Linha 31677:
````javascript
userTwo = null
````

Linha 31682:
````javascript
userOne = sender
````

Linha 31683:
````javascript
userTwo = menc_os2
````

Linha 31685:
````javascript
activePair = relationshipManager.getActivePairForUser(sender)
````

Linha 31690:
````javascript
userOne = sender
````

Linha 31691:
````javascript
userTwo = activePair.partnerId
````

Linha 31699:
````javascript
historyResult = relationshipManager.getBetrayalHistory(userOne, userTwo)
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

### Retorno de getBetrayalHistory — [start/dados/src/funcs/utils/relationships.js:906](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/relationships.js:906>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 909:
````javascript
return {
        success: false,
        message: 'Não foi possível identificar essa dupla.'
      };
````

Linha 919:
````javascript
return {
        success: false,
        message: 'Nenhum relacionamento ativo encontrado entre essas pessoas.'
      };
````

Linha 928:
````javascript
return {
        success: true,
        message: '✨ Este relacionamento não possui histórico de traições!',
        mentions: [userA, userB],
        betrayalCount: 0
      };
````

Linha 963:
````javascript
return {
      success: true,
      message: lines.join('\n'),
      mentions: Array.from(new Set([userA, userB, ...betrayals.map(b => b.traitor), ...betrayals.map(b => b.accomplice)].filter(Boolean))),
      betrayalCount: betrayals.length
    };
````

Montagem dos retornos:

Linha 907:
````javascript
key = this._getPairKey(userA, userB)
````

Linha 915:
````javascript
data = this._loadData()
````

Linha 916:
````javascript
pair = data.pairs[key]
````

Linha 925:
````javascript
betrayals = (pair.history || []).filter(h => h.type === 'traicao')
````

Linha 936:
````javascript
partnerA = getUserName(userA)
````

Linha 937:
````javascript
partnerB = getUserName(userB)
````

Linha 939:
````javascript
lines = [
      '📜 *HISTÓRICO DE TRAIÇÕES*',
      '',
      `👥 Casal: @${partnerA} & @${partnerB}`,
      `💔 Total de traições: ${betrayals.length}`,
      ''
    ]
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
31666: se (!isGroup)
31670: se (!isModoBn)
31679: se (mentionedList.length >= 2)
31681: se (menc_os2)
31686: se (!activePair)
31694: se (userOne === userTwo)
31700: se (!historyResult.success)
````
Barreiras locais de papel/contexto:

index.js:31666
````javascript
if (!isGroup) {
          await reply('⚠️ Esse comando só pode ser usado em grupos.');
          break;
        }
````

**Local:** [index.js:31663](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:31663>) até linha 31710.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'historicotraicao':
      case 'historicotraicoes':
      case 'historicodetraicao': {
        if (!isGroup) {
          await reply('⚠️ Esse comando só pode ser usado em grupos.');
          break;
        }
        if (!isModoBn) {
          await reply('❌ O modo brincadeira não está ativo nesse grupo.');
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
            await reply('❌ Você não marcou ninguém e não possui relacionamento ativo para consultar o histórico.');
            break;
          }
          userOne = sender;
          userTwo = activePair.partnerId;
        }

        if (userOne === userTwo) {
          await reply('❌ Selecione pessoas diferentes para consultar o histórico.');
          break;
        }

        const historyResult = relationshipManager.getBetrayalHistory(userOne, userTwo);
        if (!historyResult.success) {
          await reply(historyResult.message);
          break;
        }

        await nazu.sendMessage(from, {
          text: historyResult.message,
          mentions: historyResult.mentions || [userOne, userTwo]
        });
        break;
      }
````

### Funções vinculadas

- [getActivePairForUser — start/dados/src/funcs/utils/relationships.js:573](../funcoes/F01038.md)
- [getBetrayalHistory — start/dados/src/funcs/utils/relationships.js:906](../funcoes/F01045.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Array.isArray`


# C0552 — !casal

---
**Comando(s):** `!casal`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:31714 — `reply`:

````javascript
reply("╭━━━⊱ 💔 *ERRO* 💔 ⊱━━━╮\n│\n│ ❌ Este comando só funciona\n│    em grupos!\n│\n╰━━━━━━━━━━━━━━━━━━━━╯")
````

Envio em index.js:31715 — `reply`:

````javascript
reply('❌ O modo brincadeira não está ativo nesse grupo.')
````

Envio em index.js:31716 — `reply`:

````javascript
reply('❌ Preciso de pelo menos 2 membros no grupo!')
````

Envio em index.js:31737 — `reply`:

````javascript
reply(`╭━━━⊱ 💘 *CASAL* 💘 ⊱━━━╮
│
│ 💫 *${comentario}*
│
│ 👑 *CASAL DO MOMENTO*
│ @${getUserName(membro1)} ❤️ @${getUserName(membro2)}
│
│ 📊 *Estatísticas*
│ └─ 💖 Ship: *${shipLevel}%*
│ └─ 🎯 Chance: *${chance}%*
│
│ ${statusShip}
│
│ ${chance >= 70 ? '🎉 Já podem marcar o casamento!' : chance >= 50 ? '👀 Vale a pena investir!' : '😂 Melhor ficar só na amizade!'}
│
╰━━━━━━━━━━━━━━━━━━━━━━╯`, {
            mentions: [membro1, membro2]
          })
````

Envio em index.js:31757 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 31717:
````javascript
path = buildGroupFilePath(from)
````

Linha 31719:
````javascript
data = await optimizer.loadJsonWithCache(path, { mark: {} })
````

Linha 31720:
````javascript
membros = AllgroupMembers.filter(m => !['0', 'marca'].includes(data.mark[m]))
````

Linha 31721:
````javascript
membro1 = membros[Math.floor(Math.random() * membros.length)]
````

Linha 31722:
````javascript
membro2 = membros[Math.floor(Math.random() * membros.length)]
````

Linha 31724:
````javascript
membro2 = membros[Math.floor(Math.random() * membros.length)]
````

Linha 31726:
````javascript
shipLevel = Math.floor(Math.random() * 101)
````

Linha 31727:
````javascript
chance = Math.floor(Math.random() * 101)
````

Linha 31728:
````javascript
comentarios = [
            'Cupido acabou de atirar!', 'O amor está no ar!', 'Combinação perfeita detectada!',
            'Ship aprovado pela comunidade!', 'Quimica confirmada!', 'Casal goals incoming!'
          ]
````

Linha 31732:
````javascript
comentario = comentarios[Math.floor(Math.random() * comentarios.length)]
````

Linha 31733:
````javascript
statusShip = shipLevel >= 80 ? '🔥 SHIP INCENDIÁRIO!' : 
                           shipLevel >= 60 ? '😍 Ship promissor!' : 
                           shipLevel >= 40 ? '😊 Rolou uma química!' : 
                           shipLevel >= 20 ? '🤔 Meio forçado...' : '😅 Só na amizade!'
````



### Retorno de buildGroupFilePath — [index.js:904](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:904>)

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
31714: se (!isGroup)
31715: se (!isModoBn)
31716: se (AllgroupMembers.length < 2)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
31727: chance = Math.floor(Math.random() * 101)
````
Barreiras locais de papel/contexto:

index.js:31714
````javascript
if (!isGroup) return reply("╭━━━⊱ 💔 *ERRO* 💔 ⊱━━━╮\n│\n│ ❌ Este comando só funciona\n│    em grupos!\n│\n╰━━━━━━━━━━━━━━━━━━━━╯");
````

**Local:** [index.js:31712](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:31712>) até linha 31759.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'casal':
        try {
          if (!isGroup) return reply("╭━━━⊱ 💔 *ERRO* 💔 ⊱━━━╮\n│\n│ ❌ Este comando só funciona\n│    em grupos!\n│\n╰━━━━━━━━━━━━━━━━━━━━╯");
          if (!isModoBn) return reply('❌ O modo brincadeira não está ativo nesse grupo.');
          if (AllgroupMembers.length < 2) return reply('❌ Preciso de pelo menos 2 membros no grupo!');
          let path = buildGroupFilePath(from);
          // Otimização: Usar cache para leitura de arquivo
          let data = await optimizer.loadJsonWithCache(path, { mark: {} });
          let membros = AllgroupMembers.filter(m => !['0', 'marca'].includes(data.mark[m]));
          const membro1 = membros[Math.floor(Math.random() * membros.length)];
          let membro2 = membros[Math.floor(Math.random() * membros.length)];
          while (membro2 === membro1) {
            membro2 = membros[Math.floor(Math.random() * membros.length)];
          }
          const shipLevel = Math.floor(Math.random() * 101);
          const chance = Math.floor(Math.random() * 101);
          const comentarios = [
            'Cupido acabou de atirar!', 'O amor está no ar!', 'Combinação perfeita detectada!',
            'Ship aprovado pela comunidade!', 'Quimica confirmada!', 'Casal goals incoming!'
          ];
          const comentario = comentarios[Math.floor(Math.random() * comentarios.length)];
          const statusShip = shipLevel >= 80 ? '🔥 SHIP INCENDIÁRIO!' : 
                           shipLevel >= 60 ? '😍 Ship promissor!' : 
                           shipLevel >= 40 ? '😊 Rolou uma química!' : 
                           shipLevel >= 20 ? '🤔 Meio forçado...' : '😅 Só na amizade!';
          await reply(`╭━━━⊱ 💘 *CASAL* 💘 ⊱━━━╮
│
│ 💫 *${comentario}*
│
│ 👑 *CASAL DO MOMENTO*
│ @${getUserName(membro1)} ❤️ @${getUserName(membro2)}
│
│ 📊 *Estatísticas*
│ └─ 💖 Ship: *${shipLevel}%*
│ └─ 🎯 Chance: *${chance}%*
│
│ ${statusShip}
│
│ ${chance >= 70 ? '🎉 Já podem marcar o casamento!' : chance >= 50 ? '👀 Vale a pena investir!' : '😂 Melhor ficar só na amizade!'}
│
╰━━━━━━━━━━━━━━━━━━━━━━╯`, {
            mentions: [membro1, membro2]
          });
        } catch (e) {
          console.error(e);
          await reply("Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`optimizer.loadJsonWithCache`, `AllgroupMembers.filter`, `['0', 'marca'].includes`, `Math.floor`, `Math.random`, `console.error`


# C0553 — !shipo

---
**Comando(s):** `!shipo`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:31762 — `reply`:

````javascript
reply("╭━━━⊱ 💔 *ERRO* 💔 ⊱━━━╮\n│\n│ ❌ Este comando só funciona\n│    em grupos!\n│\n╰━━━━━━━━━━━━━━━━━━━━╯")
````

Envio em index.js:31763 — `reply`:

````javascript
reply('❌ O modo brincadeira não está ativo nesse grupo.')
````

Envio em index.js:31764 — `reply`:

````javascript
reply(`╭━━━⊱ 💘 *SHIPO* 💘 ⊱━━━╮
│
│ ❌ Marque alguém para
│    encontrar um par!
│
│ 💡 *Exemplo:*
│ ${prefix}shipo @fulano
│
╰━━━━━━━━━━━━━━━━━━━━╯`)
````

Envio em index.js:31773 — `reply`:

````javascript
reply('❌ Preciso de pelo menos 2 membros no grupo!')
````

Envio em index.js:31796 — `reply`:

````javascript
reply(`╭━━━⊱ ${emoji} *SHIPO* ${emoji} ⊱━━━╮
│
│ 💫 *${comentario}*
│
│ 👑 *SHIP SELECIONADO*
│ @${getUserName(menc_os2)} ✨ @${getUserName(par)}
│
│ 💫 *Ship name:* ${nomeShip}
│
│ 📊 *Estatísticas*
│ └─ 💖 Ship: *${shipLevel}%*
│ └─ 🎯 Compatibilidade: *${chance}%*
│
│ ${statusShip}
│
│ ${chance >= 75 ? '🎉 Relacionamento dos sonhos!' : chance >= 50 ? '👀 Merece uma chance!' : '😂 Melhor só shippar mesmo!'}
│
╰━━━━━━━━━━━━━━━━━━━━━━━╯`, {
            mentions: [menc_os2, par]
          })
````

Envio em index.js:31818 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 31774:
````javascript
path = buildGroupFilePath(from)
````

Linha 31776:
````javascript
data = await optimizer.loadJsonWithCache(path, { mark: {} })
````

Linha 31777:
````javascript
membros = AllgroupMembers.filter(m => !['0', 'marca'].includes(data.mark[m]))
````

Linha 31778:
````javascript
par = membros[Math.floor(Math.random() * membros.length)]
````

Linha 31780:
````javascript
par = membros[Math.floor(Math.random() * membros.length)]
````

Linha 31782:
````javascript
shipLevel = Math.floor(Math.random() * 101)
````

Linha 31783:
````javascript
chance = Math.floor(Math.random() * 101)
````

Linha 31784:
````javascript
nomeShip = `${getUserName(menc_os2).slice(0,3)}${getUserName(par).slice(-3)}`
````

Linha 31785:
````javascript
comentarios = [
            'Encontrei o par perfeito!', 'Match feito no céu!', 'Combinação aprovada!',
            'Ship name já tá pronto!', 'Quero ver essa dupla!', 'Shippando forte!'
          ]
````

Linha 31789:
````javascript
comentario = comentarios[Math.floor(Math.random() * comentarios.length)]
````

Linha 31790:
````javascript
emojisShip = ['💘', '💖', '💝', '💞', '💕', '❤️', '💓']
````

Linha 31791:
````javascript
emoji = emojisShip[Math.floor(Math.random() * emojisShip.length)]
````

Linha 31792:
````javascript
statusShip = shipLevel >= 85 ? '🔥 SHIP LENDÁRIO!' : 
                           shipLevel >= 70 ? '🎆 Ship de qualidade!' : 
                           shipLevel >= 50 ? '😊 Tem potencial!' : 
                           shipLevel >= 30 ? '🤔 Pode rolar...' : '😅 Força demais!'
````



### Retorno de buildGroupFilePath — [index.js:904](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:904>)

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
31762: se (!isGroup)
31763: se (!isModoBn)
31764: se (!menc_os2)
31773: se (AllgroupMembers.length < 2)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
31783: chance = Math.floor(Math.random() * 101)
````
Barreiras locais de papel/contexto:

index.js:31762
````javascript
if (!isGroup) return reply("╭━━━⊱ 💔 *ERRO* 💔 ⊱━━━╮\n│\n│ ❌ Este comando só funciona\n│    em grupos!\n│\n╰━━━━━━━━━━━━━━━━━━━━╯");
````

**Local:** [index.js:31760](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:31760>) até linha 31820.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'shipo':
        try {
          if (!isGroup) return reply("╭━━━⊱ 💔 *ERRO* 💔 ⊱━━━╮\n│\n│ ❌ Este comando só funciona\n│    em grupos!\n│\n╰━━━━━━━━━━━━━━━━━━━━╯");
          if (!isModoBn) return reply('❌ O modo brincadeira não está ativo nesse grupo.');
          if (!menc_os2) return reply(`╭━━━⊱ 💘 *SHIPO* 💘 ⊱━━━╮
│
│ ❌ Marque alguém para
│    encontrar um par!
│
│ 💡 *Exemplo:*
│ ${prefix}shipo @fulano
│
╰━━━━━━━━━━━━━━━━━━━━╯`);
          if (AllgroupMembers.length < 2) return reply('❌ Preciso de pelo menos 2 membros no grupo!');
          let path = buildGroupFilePath(from);
          // Otimização: Usar cache para leitura de arquivo
          let data = await optimizer.loadJsonWithCache(path, { mark: {} });
          let membros = AllgroupMembers.filter(m => !['0', 'marca'].includes(data.mark[m]));
          let par = membros[Math.floor(Math.random() * membros.length)];
          while (par === menc_os2) {
            par = membros[Math.floor(Math.random() * membros.length)];
          }
          const shipLevel = Math.floor(Math.random() * 101);
          const chance = Math.floor(Math.random() * 101);
          const nomeShip = `${getUserName(menc_os2).slice(0,3)}${getUserName(par).slice(-3)}`;
          const comentarios = [
            'Encontrei o par perfeito!', 'Match feito no céu!', 'Combinação aprovada!',
            'Ship name já tá pronto!', 'Quero ver essa dupla!', 'Shippando forte!'
          ];
          const comentario = comentarios[Math.floor(Math.random() * comentarios.length)];
          const emojisShip = ['💘', '💖', '💝', '💞', '💕', '❤️', '💓'];
          const emoji = emojisShip[Math.floor(Math.random() * emojisShip.length)];
          const statusShip = shipLevel >= 85 ? '🔥 SHIP LENDÁRIO!' : 
                           shipLevel >= 70 ? '🎆 Ship de qualidade!' : 
                           shipLevel >= 50 ? '😊 Tem potencial!' : 
                           shipLevel >= 30 ? '🤔 Pode rolar...' : '😅 Força demais!';
          await reply(`╭━━━⊱ ${emoji} *SHIPO* ${emoji} ⊱━━━╮
│
│ 💫 *${comentario}*
│
│ 👑 *SHIP SELECIONADO*
│ @${getUserName(menc_os2)} ✨ @${getUserName(par)}
│
│ 💫 *Ship name:* ${nomeShip}
│
│ 📊 *Estatísticas*
│ └─ 💖 Ship: *${shipLevel}%*
│ └─ 🎯 Compatibilidade: *${chance}%*
│
│ ${statusShip}
│
│ ${chance >= 75 ? '🎉 Relacionamento dos sonhos!' : chance >= 50 ? '👀 Merece uma chance!' : '😂 Melhor só shippar mesmo!'}
│
╰━━━━━━━━━━━━━━━━━━━━━━━╯`, {
            mentions: [menc_os2, par]
          });
        } catch (e) {
          console.error(e);
          await reply("Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`optimizer.loadJsonWithCache`, `AllgroupMembers.filter`, `['0', 'marca'].includes`, `Math.floor`, `Math.random`, `getUserName(menc_os2).slice`, `getUserName(par).slice`, `console.error`


# C0554 — !sn

---
**Comando(s):** `!sn`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:31823 — `reply`:

````javascript
reply("🎱 Esse comando só funciona em grupos! Chama todo mundo! �✨")
````

Envio em index.js:31824 — `reply`:

````javascript
reply('❌ O modo brincadeira está pausado nesse grupo! Hora de ativar a diversão! 🎉')
````

Envio em index.js:31825 — `reply`:

````javascript
reply(`🎱 Faça uma pergunta para o oráculo! 🔮

📝 *Exemplos:*
• ${prefix}sn Vou ganhar na loteria?
• ${prefix}sn Devo confesar meus sentimentos?
• ${prefix}sn Vale a pena investir em Bitcoin?
• ${prefix}sn Vou passar na prova?`)
````

Envio em index.js:31848 — `reply`:

````javascript
reply(`� **ORÁCULO RESPONDE** 🎱

🤔 *Pergunta:* "${q}"

${emoji} **Resposta:** *${resposta}*

📊 *Confiança:* ${confianca}%

${isPositive ? '🎉 O destino sorri para você!' : '😅 Mas não desista dos seus sonhos!'}`)
````

Envio em index.js:31859 — `reply`:

````javascript
reply("🎱 A bola 8 travou! Tenta de novo! �")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 31832:
````javascript
respostasPositivas = [
            'Sim! 🎉', 'Claro que sim! 😎', 'Com certeza! ✨', 'Pode apostar! 🎯',
            'Sem dúvida! 👍', 'Obviamente! 😌', 'É isso aí! 🚀', 'Vai dar certo! 🍀'
          ]
````

Linha 31836:
````javascript
respostasNegativas = [
            'Não! 😅', 'Nem pensar! 😂', 'Esquece! 🤭', 'Nada a ver! 🙄',
            'De jeito nenhum! 😑', 'Que nada! 😒', 'Não rola! 😶', 'Melhor não! 😬'
          ]
````

Linha 31840:
````javascript
isPositive = Math.random() > 0.5
````

Linha 31841:
````javascript
resposta = isPositive ? 
            respostasPositivas[Math.floor(Math.random() * respostasPositivas.length)] :
            respostasNegativas[Math.floor(Math.random() * respostasNegativas.length)]
````

Linha 31845:
````javascript
confianca = Math.floor(Math.random() * 30) + 70
````

Linha 31846:
````javascript
emoji = isPositive ? '🎆' : '💔'
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
31823: se (!isGroup)
31824: se (!isModoBn)
31825: se (!q)
````
Barreiras locais de papel/contexto:

index.js:31823
````javascript
if (!isGroup) return reply("🎱 Esse comando só funciona em grupos! Chama todo mundo! �✨");
````

**Local:** [index.js:31821](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:31821>) até linha 31861.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'sn':
        try {
          if (!isGroup) return reply("🎱 Esse comando só funciona em grupos! Chama todo mundo! �✨");
          if (!isModoBn) return reply('❌ O modo brincadeira está pausado nesse grupo! Hora de ativar a diversão! 🎉');
          if (!q) return reply(`🎱 Faça uma pergunta para o oráculo! 🔮

📝 *Exemplos:*
• ${prefix}sn Vou ganhar na loteria?
• ${prefix}sn Devo confesar meus sentimentos?
• ${prefix}sn Vale a pena investir em Bitcoin?
• ${prefix}sn Vou passar na prova?`);
          const respostasPositivas = [
            'Sim! 🎉', 'Claro que sim! 😎', 'Com certeza! ✨', 'Pode apostar! 🎯',
            'Sem dúvida! 👍', 'Obviamente! 😌', 'É isso aí! 🚀', 'Vai dar certo! 🍀'
          ];
          const respostasNegativas = [
            'Não! 😅', 'Nem pensar! 😂', 'Esquece! 🤭', 'Nada a ver! 🙄',
            'De jeito nenhum! 😑', 'Que nada! 😒', 'Não rola! 😶', 'Melhor não! 😬'
          ];
          const isPositive = Math.random() > 0.5;
          const resposta = isPositive ? 
            respostasPositivas[Math.floor(Math.random() * respostasPositivas.length)] :
            respostasNegativas[Math.floor(Math.random() * respostasNegativas.length)];
          
          const confianca = Math.floor(Math.random() * 30) + 70; // 70-100%
          const emoji = isPositive ? '🎆' : '💔';
          
          await reply(`� **ORÁCULO RESPONDE** 🎱

🤔 *Pergunta:* "${q}"

${emoji} **Resposta:** *${resposta}*

📊 *Confiança:* ${confianca}%

${isPositive ? '🎉 O destino sorri para você!' : '😅 Mas não desista dos seus sonhos!'}`);
        } catch (e) {
          console.error(e);
          await reply("🎱 A bola 8 travou! Tenta de novo! �");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Math.random`, `Math.floor`, `console.error`


# C0555 — !sorte

---
**Comando(s):** `!sorte`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:31864 — `reply`:

````javascript
reply("🍀 Esse comando só funciona em grupos! Chama a galera pra testar a sorte! ✨👥")
````

Envio em index.js:31865 — `reply`:

````javascript
reply('❌ O modo brincadeira está desativado nesse grupo! Hora de liberar a diversão! 🎉🎲')
````

Envio em index.js:31890 — `reply`:

````javascript
reply(`🔮 *${comentario}*

🍀 **MEDIDOR DE SORTE** 🍀
👤 *Pessoa:* ${nome}

🎯 **Nível de sorte:** *${nivelSorte}%*

${statusSorte}

💡 *Dica do dia:* ${dica}

${nivelSorte >= 70 ? '🎉 Hoje é seu dia de sorte!' : nivelSorte >= 40 ? '🤔 Cuidado com as decisões!' : '😬 Melhor ficar em casa hoje!'}`, {
            mentions: menc_os2 ? [menc_os2] : []
          })
````

Envio em index.js:31906 — `reply`:

````javascript
reply("🍀 O trevo de 4 folhas fugiu! Tenta de novo! 🏃‍♂️💨")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 31868:
````javascript
nome = menc_os2 ? getUserName(menc_os2) : pushname
````

Linha 31869:
````javascript
nivelSorte = Math.floor(Math.random() * 101)
````

Linha 31871:
````javascript
comentarios = [
            'Os astros foram consultados...', 'A fortuna foi analisada...', 'O destino revelou...',
            'As energias cósmicas mostram...', 'O universo sussurrou...', 'A roda da fortuna girou...'
          ]
````

Linha 31875:
````javascript
comentario = comentarios[Math.floor(Math.random() * comentarios.length)]
````

Linha 31877:
````javascript
statusSorte = nivelSorte >= 90 ? '🌟 SORTE LENDÁRIA!' : 
                            nivelSorte >= 75 ? '🍀 Super sortudo!' : 
                            nivelSorte >= 60 ? '✨ Boa sorte!' : 
                            nivelSorte >= 40 ? '🤞 Sorte média!' : 
                            nivelSorte >= 20 ? '😅 Sorte baixa...' : '💀 Azar total!'
````

Linha 31883:
````javascript
dicas = [
            'Aposte na loteria hoje!', 'Evite gatos pretos!', 'Use algo verde!', 'Faça um pedido!',
            'Procure trevos de 4 folhas!', 'Cuidado com espelhos quebrados!', 'Jogue sal por cima do ombro!',
            'Vista algo amarelo!', 'Evite passar debaixo de escadas!', 'Faça uma simpatia!'
          ]
````

Linha 31888:
````javascript
dica = dicas[Math.floor(Math.random() * dicas.length)]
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
31864: se (!isGroup)
31865: se (!isModoBn)
````
Barreiras locais de papel/contexto:

index.js:31864
````javascript
if (!isGroup) return reply("🍀 Esse comando só funciona em grupos! Chama a galera pra testar a sorte! ✨👥");
````

**Local:** [index.js:31862](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:31862>) até linha 31908.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'sorte':
        try {
          if (!isGroup) return reply("🍀 Esse comando só funciona em grupos! Chama a galera pra testar a sorte! ✨👥");
          if (!isModoBn) return reply('❌ O modo brincadeira está desativado nesse grupo! Hora de liberar a diversão! 🎉🎲');
          
          const usuario = menc_os2 || sender;
          const nome = menc_os2 ? getUserName(menc_os2) : pushname;
          const nivelSorte = Math.floor(Math.random() * 101);
          
          const comentarios = [
            'Os astros foram consultados...', 'A fortuna foi analisada...', 'O destino revelou...',
            'As energias cósmicas mostram...', 'O universo sussurrou...', 'A roda da fortuna girou...'
          ];
          const comentario = comentarios[Math.floor(Math.random() * comentarios.length)];
          
          const statusSorte = nivelSorte >= 90 ? '🌟 SORTE LENDÁRIA!' : 
                            nivelSorte >= 75 ? '🍀 Super sortudo!' : 
                            nivelSorte >= 60 ? '✨ Boa sorte!' : 
                            nivelSorte >= 40 ? '🤞 Sorte média!' : 
                            nivelSorte >= 20 ? '😅 Sorte baixa...' : '💀 Azar total!';
          
          const dicas = [
            'Aposte na loteria hoje!', 'Evite gatos pretos!', 'Use algo verde!', 'Faça um pedido!',
            'Procure trevos de 4 folhas!', 'Cuidado com espelhos quebrados!', 'Jogue sal por cima do ombro!',
            'Vista algo amarelo!', 'Evite passar debaixo de escadas!', 'Faça uma simpatia!'
          ];
          const dica = dicas[Math.floor(Math.random() * dicas.length)];
          
          await reply(`🔮 *${comentario}*

🍀 **MEDIDOR DE SORTE** 🍀
👤 *Pessoa:* ${nome}

🎯 **Nível de sorte:** *${nivelSorte}%*

${statusSorte}

💡 *Dica do dia:* ${dica}

${nivelSorte >= 70 ? '🎉 Hoje é seu dia de sorte!' : nivelSorte >= 40 ? '🤔 Cuidado com as decisões!' : '😬 Melhor ficar em casa hoje!'}`, {
            mentions: menc_os2 ? [menc_os2] : []
          });
        } catch (e) {
          console.error(e);
          await reply("🍀 O trevo de 4 folhas fugiu! Tenta de novo! 🏃‍♂️💨");
        }
        break;
````

### Funções vinculadas

- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Math.floor`, `Math.random`, `console.error`


# C0556 — !admins

---
**Comando(s):** `!admins` / `!admin` / `!adm` / `!adms`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:31913 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:31917 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            text: msg + membros.map(m => `➤ @${getUserName(m)}`).join('\n'),
            mentions: membros
          })
````

Envio em index.js:31923 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 31915:
````javascript
membros = groupAdmins
````

Linha 31916:
````javascript
msg = `📢 *Mencionando os admins do grupo:* ${q ? `\n💬 *Mensagem:* ${q}` : ''}\n\n`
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
31913: se (!isGroup)
````
Barreiras locais de papel/contexto:

index.js:31913
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

**Local:** [index.js:31909](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:31909>) até linha 31925.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'admins':
      case 'admin':
      case 'adm':
      case 'adms':
        if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
        try {
          let membros = groupAdmins;
          let msg = `📢 *Mencionando os admins do grupo:* ${q ? `\n💬 *Mensagem:* ${q}` : ''}\n\n`;
          await nazu.sendMessage(from, {
            text: msg + membros.map(m => `➤ @${getUserName(m)}`).join('\n'),
            mentions: membros
          });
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

`membros.map(m => `➤ @${getUserName(m)}`).join`, `membros.map`, `console.error`


# C0557 — !perfilbn

---
**Comando(s):** `!perfilbn` / `!meuniveis`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:31969 — `sendMessage`:

````javascript
nazu.sendMessage(from, { image: { url: profilePic }, caption: perfilText, mentions: [target] }, { quoted: info })
````

Envio em index.js:31972 — `reply`:

````javascript
reply('Ocorreu um erro ao gerar o perfil 💔')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 31929:
````javascript
target = sender
````

Linha 31930:
````javascript
targetId = getUserName(target)
````

Linha 31931:
````javascript
targetName = `@${targetId}`
````

Linha 31932:
````javascript
levels = {
            puta: Math.floor(Math.random() * 101),
            gado: Math.floor(Math.random() * 101),
            corno: Math.floor(Math.random() * 101),
            sortudo: Math.floor(Math.random() * 101),
            carisma: Math.floor(Math.random() * 101),
            rico: Math.floor(Math.random() * 101),
            gostosa: Math.floor(Math.random() * 101),
            feio: Math.floor(Math.random() * 101)
          }
````

Linha 31942:
````javascript
pacoteValue = `R$ ${(Math.random() * 10000 + 1).toFixed(2).replace('.', ',')}`
````

Linha 31943:
````javascript
humors = ['😎 Tranquilão', '🔥 No fogo', '😴 Sonolento', '🤓 Nerd mode', '😜 Loucura total', '🧘 Zen']
````

Linha 31944:
````javascript
randomHumor = humors[Math.floor(Math.random() * humors.length)]
````

Linha 31945:
````javascript
profilePic = 'https://raw.githubusercontent.com/gameverse/uploads/main/outros/1747053564257_bzswae.bin'
````

Linha 31947:
````javascript
profilePic = await nazu.profilePictureUrl(target, 'image')
````

Linha 31951:
````javascript
bio = 'Sem bio disponível'
````

Linha 31952:
````javascript
bioSetAt = ''
````

Linha 31954:
````javascript
statusData = await nazu.fetchStatus(target)
````

Linha 31955:
````javascript
status = statusData?.[0]?.status
````

Linha 31957:
````javascript
bio = status.status || bio
````

Linha 31958:
````javascript
bioSetAt = new Date(status.setAt).toLocaleString('pt-BR', {
                dateStyle: 'short',
                timeStyle: 'short',
                timeZone: 'America/Sao_Paulo'
              })
````

Linha 31967:
````javascript
perfilText = `📋 Perfil de ${targetName} 📋\n\n👤 *Nome*: ${pushname || 'Desconhecido'}\n📱 *Número*: ${targetId}\n📜 *Bio*: ${bio}${bioSetAt ? `\n🕒 *Bio atualizada em*: ${bioSetAt}` : ''}\n💰 *Valor do Pacote*: ${pacoteValue} 🫦\n😸 *Humor*: ${randomHumor}\n\n🎭 *Níveis*:\n  • Puta: ${levels.puta}%\n  • Gado: ${levels.gado}%\n  • Corno: ${levels.corno}%\n  • Sortudo: ${levels.sortudo}%\n  • Carisma: ${levels.carisma}%\n  • Rico: ${levels.rico}%\n  • Gostosa: ${levels.gostosa}%\n  • Feio: ${levels.feio}%`.trim()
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
image: { url: profilePic } (linha 31969)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
31956: se (status)
````

**Local:** [index.js:31926](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:31926>) até linha 31974.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'perfilbn':
      case 'meuniveis':
        try {
          const target = sender;
          const targetId = getUserName(target);
          const targetName = `@${targetId}`;
          const levels = {
            puta: Math.floor(Math.random() * 101),
            gado: Math.floor(Math.random() * 101),
            corno: Math.floor(Math.random() * 101),
            sortudo: Math.floor(Math.random() * 101),
            carisma: Math.floor(Math.random() * 101),
            rico: Math.floor(Math.random() * 101),
            gostosa: Math.floor(Math.random() * 101),
            feio: Math.floor(Math.random() * 101)
          };
          const pacoteValue = `R$ ${(Math.random() * 10000 + 1).toFixed(2).replace('.', ',')}`;
          const humors = ['😎 Tranquilão', '🔥 No fogo', '😴 Sonolento', '🤓 Nerd mode', '😜 Loucura total', '🧘 Zen'];
          const randomHumor = humors[Math.floor(Math.random() * humors.length)];
          let profilePic = 'https://raw.githubusercontent.com/gameverse/uploads/main/outros/1747053564257_bzswae.bin';
          try {
            profilePic = await nazu.profilePictureUrl(target, 'image');
          } catch (error) {
            console.warn(`Falha ao obter foto do perfil de ${targetName}:`, error.message);
          }
          let bio = 'Sem bio disponível';
          let bioSetAt = '';
          try {
            const statusData = await nazu.fetchStatus(target);
            const status = statusData?.[0]?.status;
            if (status) {
              bio = status.status || bio;
              bioSetAt = new Date(status.setAt).toLocaleString('pt-BR', {
                dateStyle: 'short',
                timeStyle: 'short',
                timeZone: 'America/Sao_Paulo'
              });
            }
          } catch (error) {
            console.warn(`Falha ao obter status/bio de ${targetName}:`, error.message);
          }
          const perfilText = `📋 Perfil de ${targetName} 📋\n\n👤 *Nome*: ${pushname || 'Desconhecido'}\n📱 *Número*: ${targetId}\n📜 *Bio*: ${bio}${bioSetAt ? `\n🕒 *Bio atualizada em*: ${bioSetAt}` : ''}\n💰 *Valor do Pacote*: ${pacoteValue} 🫦\n😸 *Humor*: ${randomHumor}\n\n🎭 *Níveis*:\n  • Puta: ${levels.puta}%\n  • Gado: ${levels.gado}%\n  • Corno: ${levels.corno}%\n  • Sortudo: ${levels.sortudo}%\n  • Carisma: ${levels.carisma}%\n  • Rico: ${levels.rico}%\n  • Gostosa: ${levels.gostosa}%\n  • Feio: ${levels.feio}%`.trim();
          
          await nazu.sendMessage(from, { image: { url: profilePic }, caption: perfilText, mentions: [target] }, { quoted: info });
        } catch (error) {
          console.error('Erro ao processar comando perfil:', error);
          await reply('Ocorreu um erro ao gerar o perfil 💔');
        }
        break;
````

### Funções vinculadas

- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Math.floor`, `Math.random`, `(Math.random() * 10000 + 1).toFixed(2).replace`, `(Math.random() * 10000 + 1).toFixed`, `nazu.profilePictureUrl`, `console.warn`, `nazu.fetchStatus`, `new Date(status.setAt).toLocaleString`, ``📋 Perfil de ${targetName} 📋\n\n👤 *Nome*: ${pushname || 'Desconhecido'}\n📱 *Número*: ${targetId}\n📜 *Bio*: ${bio}${bioSetAt ? `\n🕒 *Bio atualizada em*: ${bioSetAt}` : ''}\n💰 *Valor do Pacote*: ${pacoteValue} 🫦\n😸 *Humor*: ${randomHumor}\n\n🎭 *Níveis*:\n  • Puta: ${levels.puta}%\n  • Gado: ${levels.gado}%\n  • Corno: ${levels.corno}%\n  • Sortudo: ${levels.sortudo}%\n  • Carisma: ${levels.carisma}%\n  • Rico: ${levels.rico}%\n  • Gostosa: ${levels.gostosa}%\n  • Feio: ${levels.feio}%`.trim`, `console.error`


# C0558 — !ppt

---
**Comando(s):** `!ppt`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:31977 — `reply`:

````javascript
reply(`🎮 *Pedra, Papel ou Tesoura*\n\n💡 *Como jogar:*\n• Escolha sua jogada após o comando\n• Ex: ${prefix}ppt pedra\n• Ex: ${prefix}ppt papel\n• Ex: ${prefix}ppt tesoura\n\n🎲 Vamos ver quem ganha!`)
````

Envio em index.js:31979 — `reply`:

````javascript
reply('Escolha inválida! Use: pedra, papel ou tesoura.')
````

Envio em index.js:31990 — `reply`:

````javascript
reply(`🖐️ *Pedra, Papel, Tesoura* 🖐️\n\nVocê: ${usuarioEscolha}\nEu: ${botEscolha}\n\n${resultado}`)
````

Envio em index.js:31993 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 31978:
````javascript
escolhas = ['pedra', 'papel', 'tesoura']
````

Linha 31980:
````javascript
botEscolha = escolhas[Math.floor(Math.random() * 3)]
````

Linha 31981:
````javascript
usuarioEscolha = q.toLowerCase()
````

Linha 31984:
````javascript
resultado = 'Empate! 🤝'
````

Linha 31986:
````javascript
resultado = 'Você ganhou! 🎉'
````

Linha 31988:
````javascript
resultado = 'Eu ganhei! 😎'
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
31977: se (!q)
31979: se (!escolhas.includes(q.toLowerCase()))
31983: se (usuarioEscolha === botEscolha)
31985: se (usuarioEscolha === 'pedra' && botEscolha === 'tesoura' || usuarioEscolha === 'papel' && botEscolha === 'pedra' || usuarioEscolha === 'tesoura' && botEscolha === 'papel')
````

**Local:** [index.js:31975](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:31975>) até linha 31995.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ppt':
        try {
          if (!q) return reply(`🎮 *Pedra, Papel ou Tesoura*\n\n💡 *Como jogar:*\n• Escolha sua jogada após o comando\n• Ex: ${prefix}ppt pedra\n• Ex: ${prefix}ppt papel\n• Ex: ${prefix}ppt tesoura\n\n🎲 Vamos ver quem ganha!`);
          const escolhas = ['pedra', 'papel', 'tesoura'];
          if (!escolhas.includes(q.toLowerCase())) return reply('Escolha inválida! Use: pedra, papel ou tesoura.');
          const botEscolha = escolhas[Math.floor(Math.random() * 3)];
          const usuarioEscolha = q.toLowerCase();
          let resultado;
          if (usuarioEscolha === botEscolha) {
            resultado = 'Empate! 🤝';
          } else if (usuarioEscolha === 'pedra' && botEscolha === 'tesoura' || usuarioEscolha === 'papel' && botEscolha === 'pedra' || usuarioEscolha === 'tesoura' && botEscolha === 'papel') {
            resultado = 'Você ganhou! 🎉';
          } else {
            resultado = 'Eu ganhei! 😎';
          }
          await reply(`🖐️ *Pedra, Papel, Tesoura* 🖐️\n\nVocê: ${usuarioEscolha}\nEu: ${botEscolha}\n\n${resultado}`);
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

`escolhas.includes`, `q.toLowerCase`, `Math.floor`, `Math.random`, `console.error`


# C0559 — !eununca

---
**Comando(s):** `!eununca`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:31998 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:31999 — `reply`:

````javascript
reply('❌ O modo brincadeira não esta ativo nesse grupo')
````

Envio em index.js:32010 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno ao gerar a enquete do Eu Nunca.")
````


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### sendPollMessage — [start/dados/src/utils/pollHelper.js:8](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/pollHelper.js:8>)

Envio em start/dados/src/utils/pollHelper.js:13 — `sendMessage`:

````javascript
sock.sendMessage(jid, {
      poll: {
        name,
        values,
        selectableCount
      }
    }, options)
````

Envio em start/dados/src/utils/pollHelper.js:44 — `relayMessage`:

````javascript
sock.relayMessage(jid, waMsg.message, { messageId: waMsg.key.id })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 25:
````javascript
messageSecret = crypto.randomBytes(32)
````

Linha 26:
````javascript
pollCreationMessage = {
        name: name,
        selectableOptionsCount: selectableCount,
        options: (values || []).map(val => ({ optionName: typeof val === 'string' ? val : (val.optionName || String(val)) }))
      }
````

Linha 32:
````javascript
messageContent = {
        pollCreationMessageV3: pollCreationMessage,
        messageContextInfo: {
          messageSecret
        }
      }
````

Linha 39:
````javascript
waMsg = generateWAMessageFromContent(jid, messageContent, {
        userJid: sock.user?.id || sock.user?.jid,
        quoted: options.quoted
      })
````


### Retorno de sendPollMessage — [start/dados/src/utils/pollHelper.js:8](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/pollHelper.js:8>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 45:
````javascript
return waMsg;
````

Montagem dos retornos:

Linha 25:
````javascript
messageSecret = crypto.randomBytes(32)
````

Linha 26:
````javascript
pollCreationMessage = {
        name: name,
        selectableOptionsCount: selectableCount,
        options: (values || []).map(val => ({ optionName: typeof val === 'string' ? val : (val.optionName || String(val)) }))
      }
````

Linha 32:
````javascript
messageContent = {
        pollCreationMessageV3: pollCreationMessage,
        messageContextInfo: {
          messageSecret
        }
      }
````

Linha 39:
````javascript
waMsg = generateWAMessageFromContent(jid, messageContent, {
        userJid: sock.user?.id || sock.user?.jid,
        quoted: options.quoted
      })
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função sendPollMessage:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
31998: se (!isGroup)
31999: se (!isModoBn)
````
Barreiras locais de papel/contexto:

index.js:31998
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

**Local:** [index.js:31996](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:31996>) até linha 32012.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'eununca':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isModoBn) return reply('❌ O modo brincadeira não esta ativo nesse grupo');
          
          const pollQuestion = toolsJson().iNever[Math.floor(Math.random() * toolsJson().iNever.length)];
          
          await sendPollMessage(nazu, from, {
            name: `🔞 *EU NUNCA*\n\n${pollQuestion}`,
            values: ['🙈 Eu nunca', '🙋 Eu já'],
            selectableCount: 1
          }, { quoted: info });
        } catch (e) {
          console.error('Erro no comando eununca:', e);
          await reply("❌ Ocorreu um erro interno ao gerar a enquete do Eu Nunca.");
        }
        break;
````

### Funções vinculadas

- [sendPollMessage — start/dados/src/utils/pollHelper.js:8](../funcoes/F01572.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`toolsJson`, `Math.floor`, `Math.random`, `console.error`


# C0560 — !caraoucoroa

---
**Comando(s):** `!caraoucoroa` / `!caracoroa` / `!moeda`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:32017 — `reply`:

````javascript
reply('❌ O modo brincadeira não está ativo neste grupo')
````

Envio em index.js:32040 — `reply`:

````javascript
reply(text)
````

Envio em index.js:32043 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao girar a moeda.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32019:
````javascript
escolhas = ['cara', 'coroa']
````

Linha 32020:
````javascript
resultado = escolhas[Math.floor(Math.random() * 2)]
````

Linha 32021:
````javascript
emojiResultado = resultado === 'cara' ? '👤 *CARA*' : '👑 *COROA*'
````

Linha 32023:
````javascript
aposta = q ? q.toLowerCase().trim() : null
````

Linha 32025:
````javascript
text = `🪙 *CARA OU COROA* 🪙\n\n`
````

Linha 32026:
````javascript
text += `A moeda girou no ar... 🔄\n`
````

Linha 32027:
````javascript
text += `E caiu em: ${emojiResultado}!\n\n`
````

Linha 32030:
````javascript
emojiAposta = aposta === 'cara' ? '👤 Cara' : '👑 Coroa'
````

Linha 32032:
````javascript
text += `🎯 Sua aposta: *${emojiAposta}*\n🎉 *PARABÉNS! Você acertou!* 🏆`
````

Linha 32034:
````javascript
text += `🎯 Sua aposta: *${emojiAposta}*\n❌ *Que pena! Você errou!* 💔`
````

Linha 32037:
````javascript
text += `💡 *Dica:* Tente apostar usando: *${prefix}caraoucoroa cara* ou *${prefix}caraoucoroa coroa*`
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
32017: se (!isModoBn)
32029: se (aposta && escolhas.includes(aposta))
32031: se (aposta === resultado)
````

**Local:** [index.js:32013](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32013>) até linha 32045.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'caraoucoroa':
      case 'caracoroa':
      case 'moeda':
        try {
          if (!isModoBn) return reply('❌ O modo brincadeira não está ativo neste grupo');
          
          const escolhas = ['cara', 'coroa'];
          const resultado = escolhas[Math.floor(Math.random() * 2)];
          const emojiResultado = resultado === 'cara' ? '👤 *CARA*' : '👑 *COROA*';
          
          const aposta = q ? q.toLowerCase().trim() : null;
          
          let text = `🪙 *CARA OU COROA* 🪙\n\n`;
          text += `A moeda girou no ar... 🔄\n`;
          text += `E caiu em: ${emojiResultado}!\n\n`;
          
          if (aposta && escolhas.includes(aposta)) {
            const emojiAposta = aposta === 'cara' ? '👤 Cara' : '👑 Coroa';
            if (aposta === resultado) {
              text += `🎯 Sua aposta: *${emojiAposta}*\n🎉 *PARABÉNS! Você acertou!* 🏆`;
            } else {
              text += `🎯 Sua aposta: *${emojiAposta}*\n❌ *Que pena! Você errou!* 💔`;
            }
          } else {
            text += `💡 *Dica:* Tente apostar usando: *${prefix}caraoucoroa cara* ou *${prefix}caraoucoroa coroa*`;
          }
          
          await reply(text);
        } catch (e) {
          console.error('Erro no comando caraoucoroa:', e);
          await reply("❌ Ocorreu um erro ao girar a moeda.");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Math.floor`, `Math.random`, `q.toLowerCase().trim`, `q.toLowerCase`, `escolhas.includes`, `console.error`


# C0561 — !vab

---
**Comando(s):** `!vab`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:32048 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:32049 — `reply`:

````javascript
reply('❌ O modo brincadeira não esta ativo nesse grupo')
````

Envio em index.js:32053 — `reply`:

````javascript
reply(`🤔 *O QUE VOCÊ PREFERE?*\n\n1️⃣ ${vabs.option1}\n2️⃣ ${vabs.option2}`)
````

Envio em index.js:32056 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32051:
````javascript
vabs = vabJson()[Math.floor(Math.random() * vabJson().length)]
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
32048: se (!isGroup)
32049: se (!isModoBn)
````
Barreiras locais de papel/contexto:

index.js:32048
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

**Local:** [index.js:32046](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32046>) até linha 32058.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'vab':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isModoBn) return reply('❌ O modo brincadeira não esta ativo nesse grupo');
          
          const vabs = vabJson()[Math.floor(Math.random() * vabJson().length)];
          
          await reply(`🤔 *O QUE VOCÊ PREFERE?*\n\n1️⃣ ${vabs.option1}\n2️⃣ ${vabs.option2}`);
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

`vabJson`, `Math.floor`, `Math.random`, `console.error`


# C0562 — !conselho

---
**Comando(s):** `!conselho`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:32063 — `reply`:

````javascript
reply(`💡 *Conselho do dia:*\n\n${conselho}`)
````

Envio em index.js:32066 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao buscar o conselho.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32061:
````javascript
conselhos = toolsJson().Conselhos
````

Linha 32062:
````javascript
conselho = conselhos[Math.floor(Math.random() * conselhos.length)]
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:32059](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32059>) até linha 32068.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'conselho':
        try {
          const conselhos = toolsJson().Conselhos;
          const conselho = conselhos[Math.floor(Math.random() * conselhos.length)];
          await reply(`💡 *Conselho do dia:*\n\n${conselho}`);
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro ao buscar o conselho.");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`toolsJson`, `Math.floor`, `Math.random`, `console.error`


# C0563 — !conselhobiblico

---
**Comando(s):** `!conselhobiblico` / `!versiculo` / `!biblia`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:32075 — `reply`:

````javascript
reply(`📖 *Conselho Bíblico:*\n\n${conselhoBiblico}`)
````

Envio em index.js:32078 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao buscar o versículo.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32073:
````javascript
conselhosBiblicos = toolsJson().ConselhosBiblicos
````

Linha 32074:
````javascript
conselhoBiblico = conselhosBiblicos[Math.floor(Math.random() * conselhosBiblicos.length)]
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:32069](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32069>) até linha 32080.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'conselhobiblico':
      case 'versiculo':
      case 'biblia':
        try {
          const conselhosBiblicos = toolsJson().ConselhosBiblicos;
          const conselhoBiblico = conselhosBiblicos[Math.floor(Math.random() * conselhosBiblicos.length)];
          await reply(`📖 *Conselho Bíblico:*\n\n${conselhoBiblico}`);
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro ao buscar o versículo.");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`toolsJson`, `Math.floor`, `Math.random`, `console.error`


# C0564 — !cantada

---
**Comando(s):** `!cantada` / `!cantadas`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:32086 — `reply`:

````javascript
reply(`💘 *Cantada:*\n\n${cantada}`)
````

Envio em index.js:32089 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao buscar a cantada.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32084:
````javascript
cantadas = toolsJson().Cantadas
````

Linha 32085:
````javascript
cantada = cantadas[Math.floor(Math.random() * cantadas.length)]
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:32081](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32081>) até linha 32091.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'cantada':
      case 'cantadas':
        try {
          const cantadas = toolsJson().Cantadas;
          const cantada = cantadas[Math.floor(Math.random() * cantadas.length)];
          await reply(`💘 *Cantada:*\n\n${cantada}`);
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro ao buscar a cantada.");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`toolsJson`, `Math.floor`, `Math.random`, `console.error`


# C0565 — !piada

---
**Comando(s):** `!piada` / `!piadas`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:32097 — `reply`:

````javascript
reply(`😂 *Piada:*\n\n${piada}`)
````

Envio em index.js:32100 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao buscar a piada.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32095:
````javascript
piadas = toolsJson().Piadas
````

Linha 32096:
````javascript
piada = piadas[Math.floor(Math.random() * piadas.length)]
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:32092](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32092>) até linha 32102.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'piada':
      case 'piadas':
        try {
          const piadas = toolsJson().Piadas;
          const piada = piadas[Math.floor(Math.random() * piadas.length)];
          await reply(`😂 *Piada:*\n\n${piada}`);
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro ao buscar a piada.");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`toolsJson`, `Math.floor`, `Math.random`, `console.error`


# C0566 — !charada

---
**Comando(s):** `!charada` / `!enigma`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:32108 — `reply`:

````javascript
reply(`🧩 *Charada:*\n\n${charada}`)
````

Envio em index.js:32111 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao buscar a charada.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32106:
````javascript
charadas = toolsJson().Charadas
````

Linha 32107:
````javascript
charada = charadas[Math.floor(Math.random() * charadas.length)]
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:32103](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32103>) até linha 32113.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'charada':
      case 'enigma':
        try {
          const charadas = toolsJson().Charadas;
          const charada = charadas[Math.floor(Math.random() * charadas.length)];
          await reply(`🧩 *Charada:*\n\n${charada}`);
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro ao buscar a charada.");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`toolsJson`, `Math.floor`, `Math.random`, `console.error`


# C0567 — !motivacional

---
**Comando(s):** `!motivacional` / `!motivacao` / `!frasemotivacional`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:32120 — `reply`:

````javascript
reply(`🚀 *Frase Motivacional:*\n\n${motivacional}`)
````

Envio em index.js:32123 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao buscar a frase.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32118:
````javascript
motivacionais = toolsJson().FrasesMotivacionais
````

Linha 32119:
````javascript
motivacional = motivacionais[Math.floor(Math.random() * motivacionais.length)]
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:32114](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32114>) até linha 32125.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'motivacional':
      case 'motivacao':
      case 'frasemotivacional':
        try {
          const motivacionais = toolsJson().FrasesMotivacionais;
          const motivacional = motivacionais[Math.floor(Math.random() * motivacionais.length)];
          await reply(`🚀 *Frase Motivacional:*\n\n${motivacional}`);
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro ao buscar a frase.");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`toolsJson`, `Math.floor`, `Math.random`, `console.error`


# C0568 — !elogio

---
**Comando(s):** `!elogio` / `!elogiar`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:32131 — `reply`:

````javascript
reply(`🌟 *Elogio:*\n\n${elogio}`)
````

Envio em index.js:32134 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao buscar o elogio.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32129:
````javascript
elogios = toolsJson().Elogios
````

Linha 32130:
````javascript
elogio = elogios[Math.floor(Math.random() * elogios.length)]
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:32126](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32126>) até linha 32136.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'elogio':
      case 'elogiar':
        try {
          const elogios = toolsJson().Elogios;
          const elogio = elogios[Math.floor(Math.random() * elogios.length)];
          await reply(`🌟 *Elogio:*\n\n${elogio}`);
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro ao buscar o elogio.");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`toolsJson`, `Math.floor`, `Math.random`, `console.error`


# C0569 — !reflexao

---
**Comando(s):** `!reflexao` / `!pensamento`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:32142 — `reply`:

````javascript
reply(`🤔 *Reflexão:*\n\n${reflexao}`)
````

Envio em index.js:32145 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao buscar a reflexão.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32140:
````javascript
reflexoes = toolsJson().Reflexoes
````

Linha 32141:
````javascript
reflexao = reflexoes[Math.floor(Math.random() * reflexoes.length)]
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:32137](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32137>) até linha 32147.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'reflexao':
      case 'pensamento':
        try {
          const reflexoes = toolsJson().Reflexoes;
          const reflexao = reflexoes[Math.floor(Math.random() * reflexoes.length)];
          await reply(`🤔 *Reflexão:*\n\n${reflexao}`);
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro ao buscar a reflexão.");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`toolsJson`, `Math.floor`, `Math.random`, `console.error`


# C0570 — !fato

---
**Comando(s):** `!fato` / `!fatocurioso` / `!curiosidade`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:32154 — `reply`:

````javascript
reply(`🔬 *Fato Curioso:*\n\n${fato}`)
````

Envio em index.js:32157 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao buscar o fato.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32152:
````javascript
fatos = toolsJson().curiousFacts
````

Linha 32153:
````javascript
fato = fatos[Math.floor(Math.random() * fatos.length)]
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:32148](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32148>) até linha 32159.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'fato':
      case 'fatocurioso':
      case 'curiosidade':
        try {
          const fatos = toolsJson().curiousFacts;
          const fato = fatos[Math.floor(Math.random() * fatos.length)];
          await reply(`🔬 *Fato Curioso:*\n\n${fato}`);
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro ao buscar o fato.");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`toolsJson`, `Math.floor`, `Math.random`, `console.error`


# C0571 — !surubao

---
**Comando(s):** `!surubao` / `!suruba`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:32166 — `reply`:

````javascript
reply(`Apenas em grupos`)
````

Envio em index.js:32167 — `reply`:

````javascript
reply('O modo brincadeira nao esta ativo no grupo')
````

Envio em index.js:32168 — `reply`:

````javascript
reply(`Eita, coloque o número de pessoas após o comando.`)
````

Envio em index.js:32169 — `reply`:

````javascript
reply("Coloque um número menor, ou seja, abaixo de *15*.")
````

Envio em index.js:32193 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            image: {
              url: 'https://raw.githubusercontent.com/gameverse/uploads/main/outros/1747545773146_rrv7of.bin'
            },
            caption: ABC,
            mentions: mencts
          })
````

Envio em index.js:32202 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32171:
````javascript
emojiskk = ["🥵", "😈", "🫣", "😏"]
````

Linha 32173:
````javascript
emojis2 = emojiskk[Math.floor(Math.random() * emojiskk.length)]
````

Linha 32175:
````javascript
frasekk = [`tá querendo relações sexuais a ${q}, topa?`, `quer que *${q}* pessoas venham de *chicote, algema e corda de alpinista*.`, `quer que ${q} pessoas der tapa na cara, lhe chame de cachorra e fud3r bem gostosinho...`]
````

Linha 32176:
````javascript
path = buildGroupFilePath(from)
````

Linha 32178:
````javascript
data = await optimizer.loadJsonWithCache(path, { mark: {} })
````

Linha 32179:
````javascript
membros = AllgroupMembers.filter(m => !['0', 'marca'].includes(data.mark[m]))
````

Linha 32181:
````javascript
context = frasekk[Math.floor(Math.random() * frasekk.length)]
````

Linha 32183:
````javascript
ABC = `${emojis2} @${getUserName(sender)} ${context}\n\n`
````

Linha 32185:
````javascript
mencts = [sender]
````

Linha 32188:
````javascript
menb = membros[Math.floor(Math.random() * membros.length)]
````

Linha 32190:
````javascript
ABC += `@${menb.split("@")[0]}\n`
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
image: {
              url: 'https://raw.githubusercontent.com/gameverse/uploads/main/outros/1747545773146_rrv7of.bin'
            } (linha 32194)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
32163: se (isModoLite)
32166: se (!isGroup)
32167: se (!isModoBn)
32168: se (!q)
32169: se (Number(q) > 15)
````
Barreiras locais de papel/contexto:

index.js:32166
````javascript
if (!isGroup) return reply(`Apenas em grupos`);
````

**Local:** [index.js:32160](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32160>) até linha 32204.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'surubao':
      case 'suruba':
        try {
          if (isModoLite) return nazu.react('❌', {
            key: info.key
          });
          if (!isGroup) return reply(`Apenas em grupos`);
          if (!isModoBn) return reply('O modo brincadeira nao esta ativo no grupo');
          if (!q) return reply(`Eita, coloque o número de pessoas após o comando.`);
          if (Number(q) > 15) return reply("Coloque um número menor, ou seja, abaixo de *15*.");
          var emojiskk;
          emojiskk = ["🥵", "😈", "🫣", "😏"];
          var emojis2;
          emojis2 = emojiskk[Math.floor(Math.random() * emojiskk.length)];
          var frasekk;
          frasekk = [`tá querendo relações sexuais a ${q}, topa?`, `quer que *${q}* pessoas venham de *chicote, algema e corda de alpinista*.`, `quer que ${q} pessoas der tapa na cara, lhe chame de cachorra e fud3r bem gostosinho...`];
          let path = buildGroupFilePath(from);
          // Otimização: Usar cache para leitura de arquivo
          let data = await optimizer.loadJsonWithCache(path, { mark: {} });
          let membros = AllgroupMembers.filter(m => !['0', 'marca'].includes(data.mark[m]));
          var context;
          context = frasekk[Math.floor(Math.random() * frasekk.length)];
          var ABC;
          ABC = `${emojis2} @${getUserName(sender)} ${context}\n\n`;
          var mencts;
          mencts = [sender];
          for (var i = 0; i < q; i++) {
            var menb;
            menb = membros[Math.floor(Math.random() * membros.length)];
            var ABC;
            ABC += `@${menb.split("@")[0]}\n`;
            mencts.push(menb);
          }
          await nazu.sendMessage(from, {
            image: {
              url: 'https://raw.githubusercontent.com/gameverse/uploads/main/outros/1747545773146_rrv7of.bin'
            },
            caption: ABC,
            mentions: mencts
          });
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`nazu.react`, `Number`, `Math.floor`, `Math.random`, `optimizer.loadJsonWithCache`, `AllgroupMembers.filter`, `['0', 'marca'].includes`, `menb.split`, `mencts.push`, `console.error`


# C0572 — !suicidio

---
**Comando(s):** `!suicidio`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:32206 — `reply`:

````javascript
reply(`*É uma pena que tenha tomado essa decisão ${pushname}, vamos sentir saudades... 😕*`)
````

Envio em index.js:32210 — `reply`:

````javascript
reply(`*Ainda bem que morreu, não aguentava mais essa praga kkkkkk*`)
````

Envio em index.js:32216 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Valores/expressões de tempo, custo e recompensa:

````javascript
32207: setTimeout — intervalo: 2000
32209: setTimeout — intervalo: 1000
````

**Local:** [index.js:32205](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32205>) até linha 32218.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'suicidio':
        reply(`*É uma pena que tenha tomado essa decisão ${pushname}, vamos sentir saudades... 😕*`).then(() => {
          setTimeout(() => {
            nazu.groupParticipantsUpdate(from, [sender], "remove").then(() => {
              setTimeout(() => {
                reply(`*Ainda bem que morreu, não aguentava mais essa praga kkkkkk*`);
              }, 1000);
            });
          }, 2000);
        }).catch((e) => {
          console.error(e);
          reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        });
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reply(`*É uma pena que tenha tomado essa decisão ${pushname}, vamos sentir saudades... 😕*`).then(() => {
          setTimeout(() => {
            nazu.groupParticipantsUpdate(from, [sender], "remove").then(() => {
              setTimeout(() => {
                reply(`*Ainda bem que morreu, não aguentava mais essa praga kkkkkk*`);
              }, 1000);
            });
          }, 2000);
        }).catch`, `reply(`*É uma pena que tenha tomado essa decisão ${pushname}, vamos sentir saudades... 😕*`).then`, `setTimeout`, `nazu.groupParticipantsUpdate(from, [sender], "remove").then`, `nazu.groupParticipantsUpdate`, `console.error`


# C0573 — !gay

---
**Comando(s):** `!gay` / `!burro` / `!inteligente` / `!otaku` / `!fiel` / `!infiel` / `!corno` / `!gado` / `!gostoso` / `!feio` / `!rico` / `!pobre` / `!pirocudo` / `!pirokudo` / `!nazista` / `!ladrao` / `!safado` / `!vesgo` / `!bebado` / `!machista` / `!homofobico` / `!racista` / `!chato` / `!sortudo` / `!azarado` / `!forte` / `!fraco` / `!pegador` / `!otario` / `!macho` / `!bobo` / `!nerd` / `!preguicoso` / `!trabalhador` / `!brabo` / `!lindo` / `!malandro` / `!simpatico` / `!engracado` / `!charmoso` / `!misterioso` / `!carinhoso` / `!desumilde` / `!humilde` / `!ciumento` / `!corajoso` / `!covarde` / `!esperto` / `!talarico` / `!chorao` / `!brincalhao` / `!bolsonarista` / `!petista` / `!comunista` / `!lulista` / `!traidor` / `!bandido` / `!cachorro` / `!vagabundo` / `!pilantra` / `!mito` / `!padrao` / `!comedia` / `!psicopata` / `!fortao` / `!magrelo` / `!bombado` / `!chefe` / `!presidente` / `!rei` / `!patrao` / `!playboy` / `!zueiro` / `!gamer` / `!programador` / `!visionario` / `!billionario` / `!poderoso` / `!vencedor` / `!senhor` / `!fofoqueiro` / `!dorminhoco` / `!comilao` / `!sedentario` / `!atleta` / `!estudioso` / `!romantico` / `!extrovertido` / `!introvertido` / `!calmo` / `!nervoso` / `!organizado` / `!bagunceiro` / `!economico` / `!gastador` / `!saudavel` / `!doente` / `!supersticioso` / `!cetico` / `!religioso` / `!ateu` / `!tradicional` / `!moderno` / `!conservador` / `!liberal` / `!patriotico` / `!cosmopolita` / `!rural` / `!urbano` / `!aventureiro` / `!caseiro` / `!viajante` / `!local` / `!global` / `!tecnologico` / `!analogico` / `!digital` / `!offline` / `!online` / `!social` / `!antisocial` / `!popular` / `!solitario` / `!lider` / `!seguidor` / `!independente` / `!dependente` / `!criativo` / `!pratico` / `!sonhador` / `!realista` / `!otimista` / `!pessimista` / `!confiante` / `!inseguro` / `!maduro` / `!infantil` / `!serio` / `!sortudo2` / `!zueira` / `!viaja nte` / `!responsavel` / `!irresponsavel`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:32366 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:32367 — `reply`:

````javascript
reply('❌ O modo brincadeira não esta ativo nesse grupo')
````

Envio em index.js:32379 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              image: localMedia.image,
              caption: responseText,
              mentions: [target]
            })
````

Envio em index.js:32385 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              video: localMedia.video,
              caption: responseText,
              mentions: [target],
              gifPlayback: true
            })
````

Envio em index.js:32392 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              text: responseText,
              mentions: [target]
            })
````

Envio em index.js:32399 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32371:
````javascript
target = menc_os2 ? menc_os2 : sender
````

Linha 32372:
````javascript
targetName = `@${getUserName(target)}`
````

Linha 32373:
````javascript
level = Math.floor(Math.random() * 101)
````

Linha 32374:
````javascript
responses = fs.existsSync(__dirname + '/funcs/json/gamestext.json') ? JSON.parse(fs.readFileSync(__dirname + '/funcs/json/gamestext.json')) : {}
````

Linha 32375:
````javascript
responseText = responses[command].replaceAll('#nome#', targetName).replaceAll('#level#', level) || `📊 ${targetName} tem *${level}%* de ${command}! 🔥`
````

Linha 32377:
````javascript
localMedia = getBNLocalMedia(command)
````



### Retorno de getUserName — [start/dados/src/utils/helpers.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:451>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 452:
````javascript
return 'unknown';
````

### Retorno de getBNLocalMedia — [index.js:531](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:531>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 549:
````javascript
return { video: buffer };
````

Linha 551:
````javascript
return { image: buffer };
````

Montagem dos retornos:

Linha 533:
````javascript
basePath = pathz.join(__dirname, '..', 'midias', 'brincadeiras')
````

Linha 537:
````javascript
normalizedCmd = command.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, '')
````

Linha 543:
````javascript
fileName = `!${normalizedCmd}${ext}`
````

Linha 544:
````javascript
filePath = pathz.join(basePath, fileName)
````

Linha 547:
````javascript
buffer = fs.readFileSync(filePath)
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(__dirname + '/funcs/json/games.json')

fs.readFileSync(__dirname + '/funcs/json/gamestext.json')

image: localMedia.image (linha 32380)

video: localMedia.video (linha 32386)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
32363: se (isModoLite && ['pirocudo', 'pirokudo', 'gostoso', 'nazista', 'machista', 'homofobico', 'racista'].includes(command))
32366: se (!isGroup)
32367: se (!isModoBn)
32378: se (localMedia?.image)
32384: se (localMedia?.video)
````
**Precedência Pokémon:** `!lider` passam primeiro pelo roteador Pokémon; o significado pode depender de ModoPoke ou retornar ao switch. Ver [rotas](../ROTAS-POKEMON.md).

Barreiras locais de papel/contexto:

index.js:32366
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

**Local:** [index.js:32219](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32219>) até linha 32401.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'gay':
      case 'burro':
      case 'inteligente':
      case 'otaku':
      case 'fiel':
      case 'infiel':
      case 'corno':
      case 'gado':
      case 'gostoso':
      case 'feio':
      case 'rico':
      case 'pobre':
      case 'pirocudo':
      case 'pirokudo':
      case 'nazista':
      case 'ladrao':
      case 'safado':
      case 'vesgo':
      case 'bebado':
      case 'machista':
      case 'homofobico':
      case 'racista':
      case 'chato':
      case 'sortudo':
      case 'azarado':
      case 'forte':
      case 'fraco':
      case 'pegador':
      case 'otario':
      case 'macho':
      case 'bobo':
      case 'nerd':
      case 'preguicoso':
      case 'trabalhador':
      case 'brabo':
      case 'lindo':
      case 'malandro':
      case 'simpatico':
      case 'engracado':
      case 'charmoso':
      case 'misterioso':
      case 'carinhoso':
      case 'desumilde':
      case 'humilde':
      case 'ciumento':
      case 'corajoso':
      case 'covarde':
      case 'esperto':
      case 'talarico':
      case 'chorao':
      case 'brincalhao':
      case 'bolsonarista':
      case 'petista':
      case 'comunista':
      case 'lulista':
      case 'traidor':
      case 'bandido':
      case 'cachorro':
      case 'vagabundo':
      case 'pilantra':
      case 'mito':
      case 'padrao':
      case 'comedia':
      case 'psicopata':
      case 'fortao':
      case 'magrelo':
      case 'bombado':
      case 'chefe':
      case 'presidente':
      case 'rei':
      case 'patrao':
      case 'playboy':
      case 'zueiro':
      case 'gamer':
      case 'programador':
      case 'visionario':
      case 'billionario':
      case 'poderoso':
      case 'vencedor':
      case 'senhor':
      case 'fofoqueiro':
      case 'dorminhoco':
      case 'comilao':
      case 'sedentario':
      case 'atleta':
      case 'estudioso':
      case 'romantico':
      case 'extrovertido':
      case 'introvertido':
      case 'calmo':
      case 'nervoso':
      case 'organizado':
      case 'bagunceiro':
      case 'economico':
      case 'gastador':
      case 'saudavel':
      case 'doente':
      case 'supersticioso':
      case 'cetico':
      case 'religioso':
      case 'ateu':
      case 'tradicional':
      case 'moderno':
      case 'conservador':
      case 'liberal':
      case 'patriotico':
      case 'cosmopolita':
      case 'rural':
      case 'urbano':
      case 'aventureiro':
      case 'caseiro':
      case 'viajante':
      case 'local':
      case 'global':
      case 'tecnologico':
      case 'analogico':
      case 'digital':
      case 'offline':
      case 'online':
      case 'social':
      case 'antisocial':
      case 'popular':
      case 'solitario':
      case 'lider':
      case 'seguidor':
      case 'independente':
      case 'dependente':
      case 'criativo':
      case 'pratico':
      case 'sonhador':
      case 'realista':
      case 'otimista':
      case 'pessimista':
      case 'confiante':
      case 'inseguro':
      case 'maduro':
      case 'infantil':
      case 'serio':
      case 'sortudo2':
      case 'zueira':
      case 'viaja nte':
      case 'responsavel':
      case 'irresponsavel':
        try {
          if (isModoLite && ['pirocudo', 'pirokudo', 'gostoso', 'nazista', 'machista', 'homofobico', 'racista'].includes(command)) return nazu.react('❌', {
            key: info.key
          });
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isModoBn) return reply('❌ O modo brincadeira não esta ativo nesse grupo');
          let gamesData = fs.existsSync(__dirname + '/funcs/json/games.json') ? JSON.parse(fs.readFileSync(__dirname + '/funcs/json/games.json')) : {
            games: {}
          };
          const target = menc_os2 ? menc_os2 : sender;
          const targetName = `@${getUserName(target)}`;
          const level = Math.floor(Math.random() * 101);
          let responses = fs.existsSync(__dirname + '/funcs/json/gamestext.json') ? JSON.parse(fs.readFileSync(__dirname + '/funcs/json/gamestext.json')) : {};
          const responseText = responses[command].replaceAll('#nome#', targetName).replaceAll('#level#', level) || `📊 ${targetName} tem *${level}%* de ${command}! 🔥`;
          
          const localMedia = getBNLocalMedia(command);
          if (localMedia?.image) {
            await nazu.sendMessage(from, {
              image: localMedia.image,
              caption: responseText,
              mentions: [target]
            });
          } else if (localMedia?.video) {
            await nazu.sendMessage(from, {
              video: localMedia.video,
              caption: responseText,
              mentions: [target],
              gifPlayback: true
            });
          } else {
            await nazu.sendMessage(from, {
              text: responseText,
              mentions: [target]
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
- [getBNLocalMedia — index.js:531](../funcoes/F00010.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`['pirocudo', 'pirokudo', 'gostoso', 'nazista', 'machista', 'homofobico', 'racista'].includes`, `nazu.react`, `fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `Math.floor`, `Math.random`, `responses[command].replaceAll('#nome#', targetName).replaceAll`, `responses[command].replaceAll`, `console.error`


# C0574 — !lesbica

---
**Comando(s):** `!lesbica` / `!burra` / `!corna` / `!gostosa` / `!feia` / `!rica` / `!bucetuda` / `!ladra` / `!safada` / `!vesga` / `!bebada` / `!homofobica` / `!chata` / `!sortuda` / `!azarada` / `!fraca` / `!pegadora` / `!otaria` / `!boba` / `!preguicosa` / `!trabalhadora` / `!braba` / `!linda` / `!malandra` / `!simpatica` / `!engracada` / `!charmosa` / `!misteriosa` / `!carinhosa` / `!ciumenta` / `!corajosa` / `!esperta` / `!talarica` / `!chorona` / `!brincalhona` / `!traidora` / `!bandida` / `!cachorra` / `!vagabunda` / `!fortona` / `!magrela` / `!bombada` / `!presidenta` / `!rainha` / `!patroa` / `!programadora` / `!visionaria` / `!bilionaria` / `!poderosa` / `!vencedora` / `!senhora` / `!fofoqueira` / `!dorminhoca` / `!comilona` / `!sedentaria` / `!estudiosa` / `!romantica` / `!extrovertida` / `!introvertida` / `!calma` / `!nervosa` / `!organizada` / `!bagunceira` / `!economica` / `!gastadora` / `!supersticiosa` / `!cetica` / `!religiosa` / `!ateia` / `!moderna` / `!conservadora` / `!patriotica` / `!urbana` / `!aventureira` / `!caseira` / `!tecnologica` / `!analogica` / `!solitaria` / `!seguidora` / `!criativa` / `!pratica` / `!sonhadora` / `!insegura` / `!madura` / `!seria`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:32491 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:32492 — `reply`:

````javascript
reply('❌ O modo brincadeira não esta ativo nesse grupo')
````

Envio em index.js:32504 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              image: localMedia.image,
              caption: responseText,
              mentions: [target]
            })
````

Envio em index.js:32510 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              video: localMedia.video,
              caption: responseText,
              mentions: [target],
              gifPlayback: true
            })
````

Envio em index.js:32517 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              text: responseText,
              mentions: [target]
            })
````

Envio em index.js:32524 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32496:
````javascript
target = menc_os2 ? menc_os2 : sender
````

Linha 32497:
````javascript
targetName = `@${getUserName(target)}`
````

Linha 32498:
````javascript
level = Math.floor(Math.random() * 101)
````

Linha 32499:
````javascript
responses = fs.existsSync(__dirname + '/funcs/json/gamestext2.json') ? JSON.parse(fs.readFileSync(__dirname + '/funcs/json/gamestext2.json')) : {}
````

Linha 32500:
````javascript
responseText = responses[command].replaceAll('#nome#', targetName).replaceAll('#level#', level) || `📊 ${targetName} tem *${level}%* de ${command}! 🔥`
````

Linha 32502:
````javascript
localMedia = getBNLocalMedia(command)
````



### Retorno de getUserName — [start/dados/src/utils/helpers.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:451>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 452:
````javascript
return 'unknown';
````

### Retorno de getBNLocalMedia — [index.js:531](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:531>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 549:
````javascript
return { video: buffer };
````

Linha 551:
````javascript
return { image: buffer };
````

Montagem dos retornos:

Linha 533:
````javascript
basePath = pathz.join(__dirname, '..', 'midias', 'brincadeiras')
````

Linha 537:
````javascript
normalizedCmd = command.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, '')
````

Linha 543:
````javascript
fileName = `!${normalizedCmd}${ext}`
````

Linha 544:
````javascript
filePath = pathz.join(basePath, fileName)
````

Linha 547:
````javascript
buffer = fs.readFileSync(filePath)
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(__dirname + '/funcs/json/games.json')

fs.readFileSync(__dirname + '/funcs/json/gamestext2.json')

image: localMedia.image (linha 32505)

video: localMedia.video (linha 32511)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
32488: se (isModoLite && ['bucetuda', 'cachorra', 'vagabunda', 'racista', 'nazista', 'gostosa', 'machista', 'homofobica'].includes(command))
32491: se (!isGroup)
32492: se (!isModoBn)
32503: se (localMedia?.image)
32509: se (localMedia?.video)
````
Barreiras locais de papel/contexto:

index.js:32491
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

**Local:** [index.js:32402](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32402>) até linha 32526.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'lesbica':
      case 'burra':
      case 'corna':
      case 'gostosa':
      case 'feia':
      case 'rica':
      case 'bucetuda':
      case 'ladra':
      case 'safada':
      case 'vesga':
      case 'bebada':
      case 'homofobica':
      case 'chata':
      case 'sortuda':
      case 'azarada':
      case 'fraca':
      case 'pegadora':
      case 'otaria':
      case 'boba':
      case 'preguicosa':
      case 'trabalhadora':
      case 'braba':
      case 'linda':
      case 'malandra':
      case 'simpatica':
      case 'engracada':
      case 'charmosa':
      case 'misteriosa':
      case 'carinhosa':
      case 'ciumenta':
      case 'corajosa':
      case 'esperta':
      case 'talarica':
      case 'chorona':
      case 'brincalhona':
      case 'traidora':
      case 'bandida':
      case 'cachorra':
      case 'vagabunda':
      case 'fortona':
      case 'magrela':
      case 'bombada':
      case 'presidenta':
      case 'rainha':
      case 'patroa':
      case 'programadora':
      case 'visionaria':
      case 'bilionaria':
      case 'poderosa':
      case 'vencedora':
      case 'senhora':
      case 'fofoqueira':
      case 'dorminhoca':
      case 'comilona':
      case 'sedentaria':
      case 'estudiosa':
      case 'romantica':
      case 'extrovertida':
      case 'introvertida':
      case 'calma':
      case 'nervosa':
      case 'organizada':
      case 'bagunceira':
      case 'economica':
      case 'gastadora':
      case 'supersticiosa':
      case 'cetica':
      case 'religiosa':
      case 'ateia':
      case 'moderna':
      case 'conservadora':
      case 'patriotica':
      case 'urbana':
      case 'aventureira':
      case 'caseira':
      case 'tecnologica':
      case 'analogica':
      case 'solitaria':
      case 'seguidora':
      case 'criativa':
      case 'pratica':
      case 'sonhadora':
      case 'insegura':
      case 'madura':
      case 'seria':
        try {
          if (isModoLite && ['bucetuda', 'cachorra', 'vagabunda', 'racista', 'nazista', 'gostosa', 'machista', 'homofobica'].includes(command)) return nazu.react('❌', {
            key: info.key
          });
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isModoBn) return reply('❌ O modo brincadeira não esta ativo nesse grupo');
          let gamesData = fs.existsSync(__dirname + '/funcs/json/games.json') ? JSON.parse(fs.readFileSync(__dirname + '/funcs/json/games.json')) : {
            games: {}
          };
          const target = menc_os2 ? menc_os2 : sender;
          const targetName = `@${getUserName(target)}`;
          const level = Math.floor(Math.random() * 101);
          let responses = fs.existsSync(__dirname + '/funcs/json/gamestext2.json') ? JSON.parse(fs.readFileSync(__dirname + '/funcs/json/gamestext2.json')) : {};
          const responseText = responses[command].replaceAll('#nome#', targetName).replaceAll('#level#', level) || `📊 ${targetName} tem *${level}%* de ${command}! 🔥`;
          
          const localMedia = getBNLocalMedia(command);
          if (localMedia?.image) {
            await nazu.sendMessage(from, {
              image: localMedia.image,
              caption: responseText,
              mentions: [target]
            });
          } else if (localMedia?.video) {
            await nazu.sendMessage(from, {
              video: localMedia.video,
              caption: responseText,
              mentions: [target],
              gifPlayback: true
            });
          } else {
            await nazu.sendMessage(from, {
              text: responseText,
              mentions: [target]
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
- [getBNLocalMedia — index.js:531](../funcoes/F00010.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`['bucetuda', 'cachorra', 'vagabunda', 'racista', 'nazista', 'gostosa', 'machista', 'homofobica'].includes`, `nazu.react`, `fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `Math.floor`, `Math.random`, `responses[command].replaceAll('#nome#', targetName).replaceAll`, `responses[command].replaceAll`, `console.error`


# C0575 — !rankgay

---
**Comando(s):** `!rankgay` / `!rankburro` / `!rankinteligente` / `!rankotaku` / `!rankfiel` / `!rankinfiel` / `!rankcorno` / `!rankgado` / `!rankgostoso` / `!rankrico` / `!rankpobre` / `!rankforte` / `!rankpegador` / `!rankmacho` / `!ranknerd` / `!ranktrabalhador` / `!rankbrabo` / `!ranklindo` / `!rankmalandro` / `!rankengracado` / `!rankcharmoso` / `!rankvisionario` / `!rankpoderoso` / `!rankvencedor` / `!rankgays` / `!rankburros` / `!rankinteligentes` / `!rankotakus` / `!rankfiels` / `!rankinfieis` / `!rankcornos` / `!rankgados` / `!rankgostosos` / `!rankricos` / `!rankpobres` / `!rankfortes` / `!rankpegadores` / `!rankmachos` / `!ranknerds` / `!ranktrabalhadores` / `!rankbrabos` / `!ranklindos` / `!rankmalandros` / `!rankengracados` / `!rankcharmosos` / `!rankvisionarios` / `!rankpoderosos` / `!rankvencedores`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:32579 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:32580 — `reply`:

````javascript
reply('❌ O modo brincadeira não está ativo nesse grupo.')
````

Envio em index.js:32589 — `reply`:

````javascript
reply('❌ Membros insuficientes para formar um ranking.')
````

Envio em index.js:32603 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              image: localMedia.image,
              caption: responseText,
              mentions: top5
            })
````

Envio em index.js:32609 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              video: localMedia.video,
              caption: responseText,
              mentions: top5,
              gifPlayback: true
            })
````

Envio em index.js:32616 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              text: responseText,
              mentions: top5
            })
````

Envio em index.js:32623 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32581:
````javascript
path = buildGroupFilePath(from)
````

Linha 32585:
````javascript
data = fs.existsSync(path) ? JSON.parse(fs.readFileSync(path)) : {
            mark: {}
          }
````

Linha 32588:
````javascript
membros = AllgroupMembers.filter(m => !['0', 'marca'].includes(data.mark[m]))
````

Linha 32590:
````javascript
top5 = membros.sort(() => Math.random() - 0.5).slice(0, 5)
````

Linha 32591:
````javascript
cleanedCommand = command.endsWith('s') ? command.slice(0, -1) : command
````

Linha 32592:
````javascript
ranksData = fs.existsSync(__dirname + '/funcs/json/ranks.json') ? JSON.parse(fs.readFileSync(__dirname + '/funcs/json/ranks.json')) : {
            ranks: {}
          }
````

Linha 32595:
````javascript
responseText = ranksData[cleanedCommand] || `📊 *Ranking de ${cleanedCommand.replace('rank', '')}*:\n\n`
````

Linha 32598:
````javascript
responseText += `🏅 *#${i + 1}* - @${getUserName(m)}\n`
````

Linha 32601:
````javascript
localMedia = getBNLocalMedia(cleanedCommand)
````



### Retorno de buildGroupFilePath — [index.js:904](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:904>)

### Retorno de getUserName — [start/dados/src/utils/helpers.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:451>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 452:
````javascript
return 'unknown';
````

### Retorno de getBNLocalMedia — [index.js:531](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:531>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 549:
````javascript
return { video: buffer };
````

Linha 551:
````javascript
return { image: buffer };
````

Montagem dos retornos:

Linha 533:
````javascript
basePath = pathz.join(__dirname, '..', 'midias', 'brincadeiras')
````

Linha 537:
````javascript
normalizedCmd = command.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, '')
````

Linha 543:
````javascript
fileName = `!${normalizedCmd}${ext}`
````

Linha 544:
````javascript
filePath = pathz.join(basePath, fileName)
````

Linha 547:
````javascript
buffer = fs.readFileSync(filePath)
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(__dirname + '/funcs/json/games.json')

fs.readFileSync(path)

fs.readFileSync(__dirname + '/funcs/json/ranks.json')

image: localMedia.image (linha 32604)

video: localMedia.video (linha 32610)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
32576: se (isModoLite && ['rankgostoso', 'rankgostosos', 'ranknazista'].includes(command))
32579: se (!isGroup)
32580: se (!isModoBn)
32589: se (membros.length < 5)
32602: se (localMedia?.image)
32608: se (localMedia?.video)
````
Barreiras locais de papel/contexto:

index.js:32579
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

**Local:** [index.js:32527](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32527>) até linha 32625.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'rankgay':
      case 'rankburro':
      case 'rankinteligente':
      case 'rankotaku':
      case 'rankfiel':
      case 'rankinfiel':
      case 'rankcorno':
      case 'rankgado':
      case 'rankgostoso':
      case 'rankrico':
      case 'rankpobre':
      case 'rankforte':
      case 'rankpegador':
      case 'rankmacho':
      case 'ranknerd':
      case 'ranktrabalhador':
      case 'rankbrabo':
      case 'ranklindo':
      case 'rankmalandro':
      case 'rankengracado':
      case 'rankcharmoso':
      case 'rankvisionario':
      case 'rankpoderoso':
      case 'rankvencedor':
      case 'rankgays':
      case 'rankburros':
      case 'rankinteligentes':
      case 'rankotakus':
      case 'rankfiels':
      case 'rankinfieis':
      case 'rankcornos':
      case 'rankgados':
      case 'rankgostosos':
      case 'rankricos':
      case 'rankpobres':
      case 'rankfortes':
      case 'rankpegadores':
      case 'rankmachos':
      case 'ranknerds':
      case 'ranktrabalhadores':
      case 'rankbrabos':
      case 'ranklindos':
      case 'rankmalandros':
      case 'rankengracados':
      case 'rankcharmosos':
      case 'rankvisionarios':
      case 'rankpoderosos':
      case 'rankvencedores':
        try {
          if (isModoLite && ['rankgostoso', 'rankgostosos', 'ranknazista'].includes(command)) return nazu.react('❌', {
            key: info.key
          });
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isModoBn) return reply('❌ O modo brincadeira não está ativo nesse grupo.');
          let path = buildGroupFilePath(from);
          let gamesData = fs.existsSync(__dirname + '/funcs/json/games.json') ? JSON.parse(fs.readFileSync(__dirname + '/funcs/json/games.json')) : {
            ranks: {}
          };
          let data = fs.existsSync(path) ? JSON.parse(fs.readFileSync(path)) : {
            mark: {}
          };
          let membros = AllgroupMembers.filter(m => !['0', 'marca'].includes(data.mark[m]));
          if (membros.length < 5) return reply('❌ Membros insuficientes para formar um ranking.');
          let top5 = membros.sort(() => Math.random() - 0.5).slice(0, 5);
          let cleanedCommand = command.endsWith('s') ? command.slice(0, -1) : command;
          let ranksData = fs.existsSync(__dirname + '/funcs/json/ranks.json') ? JSON.parse(fs.readFileSync(__dirname + '/funcs/json/ranks.json')) : {
            ranks: {}
          };
          let responseText = ranksData[cleanedCommand] || `📊 *Ranking de ${cleanedCommand.replace('rank', '')}*:\n\n`;
          top5.forEach((m, i) => {
            
            responseText += `🏅 *#${i + 1}* - @${getUserName(m)}\n`;
          });
          
          const localMedia = getBNLocalMedia(cleanedCommand);
          if (localMedia?.image) {
            await nazu.sendMessage(from, {
              image: localMedia.image,
              caption: responseText,
              mentions: top5
            });
          } else if (localMedia?.video) {
            await nazu.sendMessage(from, {
              video: localMedia.video,
              caption: responseText,
              mentions: top5,
              gifPlayback: true
            });
          } else {
            await nazu.sendMessage(from, {
              text: responseText,
              mentions: top5
            });
          }
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [getBNLocalMedia — index.js:531](../funcoes/F00010.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`['rankgostoso', 'rankgostosos', 'ranknazista'].includes`, `nazu.react`, `fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `AllgroupMembers.filter`, `['0', 'marca'].includes`, `membros.sort(() => Math.random() - 0.5).slice`, `membros.sort`, `Math.random`, `command.endsWith`, `command.slice`, `cleanedCommand.replace`, `top5.forEach`, `console.error`


# C0576 — !ranklesbica

---
**Comando(s):** `!ranklesbica` / `!rankburra` / `!rankcorna` / `!rankgada` / `!rankgostosa` / `!rankrica` / `!rankpegadora` / `!ranktrabalhadora` / `!rankbraba` / `!ranklinda` / `!rankmalandra` / `!rankengracada` / `!rankcharmosa` / `!rankvisionaria` / `!rankpoderosa` / `!rankvencedora` / `!ranklesbicas` / `!rankburras` / `!rankcornas` / `!rankgads` / `!rankgostosas` / `!rankricas` / `!rankpegadoras` / `!ranktrabalhadoras` / `!rankbrabas` / `!ranklindas` / `!rankmalandras` / `!rankengracadas` / `!rankcharmosas` / `!rankvisionarias` / `!rankpoderosas` / `!rankvencedoras`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:32662 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:32663 — `reply`:

````javascript
reply('❌ O modo brincadeira não está ativo nesse grupo.')
````

Envio em index.js:32672 — `reply`:

````javascript
reply('❌ Membros insuficientes para formar um ranking.')
````

Envio em index.js:32686 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              image: localMedia.image,
              caption: responseText,
              mentions: top5
            })
````

Envio em index.js:32692 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              video: localMedia.video,
              caption: responseText,
              mentions: top5,
              gifPlayback: true
            })
````

Envio em index.js:32699 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              text: responseText,
              mentions: top5
            })
````

Envio em index.js:32706 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32664:
````javascript
path = buildGroupFilePath(from)
````

Linha 32668:
````javascript
data = fs.existsSync(path) ? JSON.parse(fs.readFileSync(path)) : {
            mark: {}
          }
````

Linha 32671:
````javascript
membros = AllgroupMembers.filter(m => !['0', 'marca'].includes(data.mark[m]))
````

Linha 32673:
````javascript
top5 = membros.sort(() => Math.random() - 0.5).slice(0, 5)
````

Linha 32674:
````javascript
cleanedCommand = command.endsWith('s') ? command.slice(0, -1) : command
````

Linha 32675:
````javascript
ranksData = fs.existsSync(__dirname + '/funcs/json/ranks.json') ? JSON.parse(fs.readFileSync(__dirname + '/funcs/json/ranks.json')) : {
            ranks: {}
          }
````

Linha 32678:
````javascript
responseText = ranksData[cleanedCommand] + '\n\n' || `📊 *Ranking de ${cleanedCommand.replace('rank', '')}*:\n\n`
````

Linha 32681:
````javascript
responseText += `🏅 *#${i + 1}* - @${getUserName(m)}\n`
````

Linha 32684:
````javascript
localMedia = getBNLocalMedia(cleanedCommand)
````



### Retorno de buildGroupFilePath — [index.js:904](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:904>)

### Retorno de getUserName — [start/dados/src/utils/helpers.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:451>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 452:
````javascript
return 'unknown';
````

### Retorno de getBNLocalMedia — [index.js:531](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:531>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 549:
````javascript
return { video: buffer };
````

Linha 551:
````javascript
return { image: buffer };
````

Montagem dos retornos:

Linha 533:
````javascript
basePath = pathz.join(__dirname, '..', 'midias', 'brincadeiras')
````

Linha 537:
````javascript
normalizedCmd = command.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, '')
````

Linha 543:
````javascript
fileName = `!${normalizedCmd}${ext}`
````

Linha 544:
````javascript
filePath = pathz.join(basePath, fileName)
````

Linha 547:
````javascript
buffer = fs.readFileSync(filePath)
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(__dirname + '/funcs/json/games.json')

fs.readFileSync(path)

fs.readFileSync(__dirname + '/funcs/json/ranks.json')

image: localMedia.image (linha 32687)

video: localMedia.video (linha 32693)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
32659: se (isModoLite && ['rankgostosa', 'rankgostosas', 'ranknazista'].includes(command))
32662: se (!isGroup)
32663: se (!isModoBn)
32672: se (membros.length < 5)
32685: se (localMedia?.image)
32691: se (localMedia?.video)
````
Barreiras locais de papel/contexto:

index.js:32662
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

**Local:** [index.js:32626](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32626>) até linha 32708.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ranklesbica':
      case 'rankburra':
      case 'rankcorna':
      case 'rankgada':
      case 'rankgostosa':
      case 'rankrica':
      case 'rankpegadora':
      case 'ranktrabalhadora':
      case 'rankbraba':
      case 'ranklinda':
      case 'rankmalandra':
      case 'rankengracada':
      case 'rankcharmosa':
      case 'rankvisionaria':
      case 'rankpoderosa':
      case 'rankvencedora':
      case 'ranklesbicas':
      case 'rankburras':
      case 'rankcornas':
      case 'rankgads':
      case 'rankgostosas':
      case 'rankricas':
      case 'rankpegadoras':
      case 'ranktrabalhadoras':
      case 'rankbrabas':
      case 'ranklindas':
      case 'rankmalandras':
      case 'rankengracadas':
      case 'rankcharmosas':
      case 'rankvisionarias':
      case 'rankpoderosas':
      case 'rankvencedoras':
        try {
          if (isModoLite && ['rankgostosa', 'rankgostosas', 'ranknazista'].includes(command)) return nazu.react('❌', {
            key: info.key
          });
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isModoBn) return reply('❌ O modo brincadeira não está ativo nesse grupo.');
          let path = buildGroupFilePath(from);
          let gamesData = fs.existsSync(__dirname + '/funcs/json/games.json') ? JSON.parse(fs.readFileSync(__dirname + '/funcs/json/games.json')) : {
            ranks: {}
          };
          let data = fs.existsSync(path) ? JSON.parse(fs.readFileSync(path)) : {
            mark: {}
          };
          let membros = AllgroupMembers.filter(m => !['0', 'marca'].includes(data.mark[m]));
          if (membros.length < 5) return reply('❌ Membros insuficientes para formar um ranking.');
          let top5 = membros.sort(() => Math.random() - 0.5).slice(0, 5);
          let cleanedCommand = command.endsWith('s') ? command.slice(0, -1) : command;
          let ranksData = fs.existsSync(__dirname + '/funcs/json/ranks.json') ? JSON.parse(fs.readFileSync(__dirname + '/funcs/json/ranks.json')) : {
            ranks: {}
          };
          let responseText = ranksData[cleanedCommand] + '\n\n' || `📊 *Ranking de ${cleanedCommand.replace('rank', '')}*:\n\n`;
          top5.forEach((m, i) => {
            
            responseText += `🏅 *#${i + 1}* - @${getUserName(m)}\n`;
          });
          
          const localMedia = getBNLocalMedia(cleanedCommand);
          if (localMedia?.image) {
            await nazu.sendMessage(from, {
              image: localMedia.image,
              caption: responseText,
              mentions: top5
            });
          } else if (localMedia?.video) {
            await nazu.sendMessage(from, {
              video: localMedia.video,
              caption: responseText,
              mentions: top5,
              gifPlayback: true
            });
          } else {
            await nazu.sendMessage(from, {
              text: responseText,
              mentions: top5
            });
          }
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [getBNLocalMedia — index.js:531](../funcoes/F00010.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`['rankgostosa', 'rankgostosas', 'ranknazista'].includes`, `nazu.react`, `fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `AllgroupMembers.filter`, `['0', 'marca'].includes`, `membros.sort(() => Math.random() - 0.5).slice`, `membros.sort`, `Math.random`, `command.endsWith`, `command.slice`, `cleanedCommand.replace`, `top5.forEach`, `console.error`


# C0577 — !chute

---
**Comando(s):** `!chute` / `!chutar` / `!tapa` / `!soco` / `!socar` / `!beijo` / `!beijar` / `!beijob` / `!beijarb` / `!abraco` / `!abracar` / `!mata` / `!matar` / `!tapar` / `!goza` / `!gozar` / `!mamar` / `!mamada` / `!cafune` / `!morder` / `!mordida` / `!lamber` / `!lambida` / `!explodir` / `!sexo`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:32739 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:32740 — `reply`:

````javascript
reply('❌ O modo brincadeira não está ativo nesse grupo.')
````

Envio em index.js:32741 — `reply`:

````javascript
reply('Marque um usuário.')
````

Envio em index.js:32753 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              image: localMedia.image,
              caption: responseText,
              mentions: [menc_os2]
            })
````

Envio em index.js:32759 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              video: localMedia.video,
              caption: responseText,
              mentions: [menc_os2],
              gifPlayback: true
            })
````

Envio em index.js:32766 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              text: responseText,
              mentions: [menc_os2]
            })
````

Envio em index.js:32773 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32745:
````javascript
GamezinData = fs.existsSync(__dirname + '/funcs/json/markgame.json') ? JSON.parse(fs.readFileSync(__dirname + '/funcs/json/markgame.json')) : {
            ranks: {}
          }
````

Linha 32748:
````javascript
responseText = GamezinData[command].replaceAll('#nome#', `@${getUserName(menc_os2)}`) || `Voce acabou de dar um(a) ${command} no(a) @${getUserName(menc_os2)}`
````

Linha 32750:
````javascript
localMedia = getBNLocalMedia(command)
````



### Retorno de getUserName — [start/dados/src/utils/helpers.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:451>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 452:
````javascript
return 'unknown';
````

### Retorno de getBNLocalMedia — [index.js:531](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:531>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 549:
````javascript
return { video: buffer };
````

Linha 551:
````javascript
return { image: buffer };
````

Montagem dos retornos:

Linha 533:
````javascript
basePath = pathz.join(__dirname, '..', 'midias', 'brincadeiras')
````

Linha 537:
````javascript
normalizedCmd = command.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, '')
````

Linha 543:
````javascript
fileName = `!${normalizedCmd}${ext}`
````

Linha 544:
````javascript
filePath = pathz.join(basePath, fileName)
````

Linha 547:
````javascript
buffer = fs.readFileSync(filePath)
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(__dirname + '/funcs/json/games.json')

fs.readFileSync(__dirname + '/funcs/json/markgame.json')

image: localMedia.image (linha 32754)

video: localMedia.video (linha 32760)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
32736: se (isModoLite && comandosImpróprios.includes(command))
32739: se (!isGroup)
32740: se (!isModoBn)
32741: se (!menc_os2)
32752: se (localMedia?.image)
32758: se (localMedia?.video)
````
Barreiras locais de papel/contexto:

index.js:32739
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

**Local:** [index.js:32709](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32709>) até linha 32775.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'chute':
      case 'chutar':
      case 'tapa':
      case 'soco':
      case 'socar':
      case 'beijo':
      case 'beijar':
      case 'beijob':
      case 'beijarb':
      case 'abraco':
      case 'abracar':
      case 'mata':
      case 'matar':
      case 'tapar':
      case 'goza':
      case 'gozar':
      case 'mamar':
      case 'mamada':
      case 'cafune':
      case 'morder':
      case 'mordida':
      case 'lamber':
      case 'lambida':
      case 'explodir':
      case 'sexo':
        try {
          const comandosImpróprios = ['sexo', 'surubao', 'goza', 'gozar', 'mamar', 'mamada', 'beijob', 'beijarb', 'tapar'];
          if (isModoLite && comandosImpróprios.includes(command)) return nazu.react('❌', {
            key: info.key
          });
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isModoBn) return reply('❌ O modo brincadeira não está ativo nesse grupo.');
          if (!menc_os2) return reply('Marque um usuário.');
          let gamesData = fs.existsSync(__dirname + '/funcs/json/games.json') ? JSON.parse(fs.readFileSync(__dirname + '/funcs/json/games.json')) : {
            games2: {}
          };
          let GamezinData = fs.existsSync(__dirname + '/funcs/json/markgame.json') ? JSON.parse(fs.readFileSync(__dirname + '/funcs/json/markgame.json')) : {
            ranks: {}
          };
          let responseText = GamezinData[command].replaceAll('#nome#', `@${getUserName(menc_os2)}`) || `Voce acabou de dar um(a) ${command} no(a) @${getUserName(menc_os2)}`;
          
          const localMedia = getBNLocalMedia(command);
          
          if (localMedia?.image) {
            await nazu.sendMessage(from, {
              image: localMedia.image,
              caption: responseText,
              mentions: [menc_os2]
            });
          } else if (localMedia?.video) {
            await nazu.sendMessage(from, {
              video: localMedia.video,
              caption: responseText,
              mentions: [menc_os2],
              gifPlayback: true
            });
          } else {
            await nazu.sendMessage(from, {
              text: responseText,
              mentions: [menc_os2]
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
- [getBNLocalMedia — index.js:531](../funcoes/F00010.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`comandosImpróprios.includes`, `nazu.react`, `fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `GamezinData[command].replaceAll`, `console.error`


# C0578 — !afk

---
**Comando(s):** `!afk`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:32778 — `reply`:

````javascript
reply("Este comando só funciona em grupos.")
````

Envio em index.js:32793 — `reply`:

````javascript
reply(afkSetMessage)
````

Envio em index.js:32796 — `reply`:

````javascript
reply("Ocorreu um erro ao definir AFK 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32779:
````javascript
reason = q.trim()
````

Linha 32788:
````javascript
afkSetMessage = `😴 Você está AFK.`
````

Linha 32790:
````javascript
afkSetMessage += `
Motivo: ${reason}`
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
32778: se (!isGroup)
32789: se (reason)
````
Barreiras locais de papel/contexto:

index.js:32778
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos.");
````

**Local:** [index.js:32776](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32776>) até linha 32798.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'afk':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos.");
          const reason = q.trim();
          
          groupData.afkUsers = groupData.afkUsers || {};
          
          groupData.afkUsers[sender] = {
            reason: reason || 'Não especificado',
            since: Date.now()
          };
          fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
          let afkSetMessage = `😴 Você está AFK.`;
          if (reason) {
            afkSetMessage += `
Motivo: ${reason}`;
          }
          await reply(afkSetMessage);
        } catch (e) {
          console.error('Erro no comando afk:', e);
          await reply("Ocorreu um erro ao definir AFK 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim`, `Date.now`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0579 — !voltei

---
**Comando(s):** `!voltei`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:32801 — `reply`:

````javascript
reply("Este comando só funciona em grupos.")
````

Envio em index.js:32805 — `reply`:

````javascript
reply(`👋 Bem-vindo(a) de volta! Seu status AFK foi removido.`)
````

Envio em index.js:32807 — `reply`:

````javascript
reply("Você não estava AFK.")
````

Envio em index.js:32811 — `reply`:

````javascript
reply("Ocorreu um erro ao remover AFK 💔")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
32801: se (!isGroup)
32802: se (groupData.afkUsers && groupData.afkUsers[sender])
````
Barreiras locais de papel/contexto:

index.js:32801
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos.");
````

**Local:** [index.js:32799](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32799>) até linha 32813.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'voltei':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos.");
          if (groupData.afkUsers && groupData.afkUsers[sender]) {
            delete groupData.afkUsers[sender];
            fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
            await reply(`👋 Bem-vindo(a) de volta! Seu status AFK foi removido.`);
          } else {
            await reply("Você não estava AFK.");
          }
        } catch (e) {
          console.error('Erro no comando voltei:', e);
          await reply("Ocorreu um erro ao remover AFK 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0580 — !regras

---
**Comando(s):** `!regras`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:32816 — `reply`:

````javascript
reply("Este comando só funciona em grupos.")
````

Envio em index.js:32818 — `reply`:

````javascript
reply("📜 Nenhuma regra definida para este grupo ainda.")
````

Envio em index.js:32827 — `reply`:

````javascript
reply(rulesMessage)
````

Envio em index.js:32830 — `reply`:

````javascript
reply("Ocorreu um erro ao buscar as regras 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32820:
````javascript
rulesMessage = `📜 *Regras do Grupo ${groupName}* 📜

`
````

Linha 32824:
````javascript
rulesMessage += `${index + 1}. ${rule}
`
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
32816: se (!isGroup)
32817: se (!groupData.rules || groupData.rules.length === 0)
````
Barreiras locais de papel/contexto:

index.js:32816
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos.");
````

**Local:** [index.js:32814](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32814>) até linha 32832.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'regras':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos.");
          if (!groupData.rules || groupData.rules.length === 0) {
            return reply("📜 Nenhuma regra definida para este grupo ainda.");
          }
          let rulesMessage = `📜 *Regras do Grupo ${groupName}* 📜

`;
          groupData.rules.forEach((rule, index) => {
            rulesMessage += `${index + 1}. ${rule}
`;
          });
          await reply(rulesMessage);
        } catch (e) {
          console.error('Erro no comando regras:', e);
          await reply("Ocorreu um erro ao buscar as regras 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`groupData.rules.forEach`, `console.error`


# C0581 — !addregra

---
**Comando(s):** `!addregra` / `!addrule`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem adicionar regras.");
````


**Resposta:**

Envio em index.js:32836 — `reply`:

````javascript
reply("Este comando só funciona em grupos.")
````

Envio em index.js:32837 — `reply`:

````javascript
reply("Apenas administradores podem adicionar regras.")
````

Envio em index.js:32838 — `reply`:

````javascript
reply(`📝 Por favor, forneça o texto da regra. Ex: ${prefix}addregra Proibido spam.`)
````

Envio em index.js:32843 — `reply`:

````javascript
reply(`✅ Regra adicionada com sucesso!
${groupData.rules.length}. ${q}`)
````

Envio em index.js:32847 — `reply`:

````javascript
reply("Ocorreu um erro ao adicionar a regra 💔")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
32836: se (!isGroup)
32837: se (!isGroupAdmin)
32838: se (!q)
````
Barreiras locais de papel/contexto:

index.js:32836
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos.");
````

index.js:32837
````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem adicionar regras.");
````

**Local:** [index.js:32833](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32833>) até linha 32849.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'addregra':
      case 'addrule':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos.");
          if (!isGroupAdmin) return reply("Apenas administradores podem adicionar regras.");
          if (!q) return reply(`📝 Por favor, forneça o texto da regra. Ex: ${prefix}addregra Proibido spam.`);
          
          groupData.rules = groupData.rules || [];
          groupData.rules.push(q);
          fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
          await reply(`✅ Regra adicionada com sucesso!
${groupData.rules.length}. ${q}`);
        } catch (e) {
          console.error('Erro no comando addregra:', e);
          await reply("Ocorreu um erro ao adicionar a regra 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`groupData.rules.push`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0582 — !delregra

---
**Comando(s):** `!delregra` / `!delrule`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem remover regras.");
````


**Resposta:**

Envio em index.js:32853 — `reply`:

````javascript
reply("Este comando só funciona em grupos.")
````

Envio em index.js:32854 — `reply`:

````javascript
reply("Apenas administradores podem remover regras.")
````

Envio em index.js:32855 — `reply`:

````javascript
reply(`🔢 Por favor, forneça o número da regra a ser removida. Ex: ${prefix}delregra 3`)
````

Envio em index.js:32860 — `reply`:

````javascript
reply(`❌ Número de regra inválido. Use ${prefix}regras para ver a lista. Atualmente existem ${groupData.rules.length} regras.`)
````

Envio em index.js:32864 — `reply`:

````javascript
reply(`🗑️ Regra "${removedRule}" removida com sucesso!`)
````

Envio em index.js:32867 — `reply`:

````javascript
reply("Ocorreu um erro ao remover a regra 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32858:
````javascript
ruleNumber = parseInt(q)
````

Linha 32862:
````javascript
removedRule = groupData.rules.splice(ruleNumber - 1, 1)
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
32853: se (!isGroup)
32854: se (!isGroupAdmin)
32855: se (!q || isNaN(parseInt(q)))
32859: se (ruleNumber < 1 || ruleNumber > groupData.rules.length)
````
Barreiras locais de papel/contexto:

index.js:32853
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos.");
````

index.js:32854
````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem remover regras.");
````

**Local:** [index.js:32850](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32850>) até linha 32869.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'delregra':
      case 'delrule':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos.");
          if (!isGroupAdmin) return reply("Apenas administradores podem remover regras.");
          if (!q || isNaN(parseInt(q))) return reply(`🔢 Por favor, forneça o número da regra a ser removida. Ex: ${prefix}delregra 3`);
          
          groupData.rules = groupData.rules || [];
          const ruleNumber = parseInt(q);
          if (ruleNumber < 1 || ruleNumber > groupData.rules.length) {
            return reply(`❌ Número de regra inválido. Use ${prefix}regras para ver a lista. Atualmente existem ${groupData.rules.length} regras.`);
          }
          const removedRule = groupData.rules.splice(ruleNumber - 1, 1);
          fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
          await reply(`🗑️ Regra "${removedRule}" removida com sucesso!`);
        } catch (e) {
          console.error('Erro no comando delregra:', e);
          await reply("Ocorreu um erro ao remover a regra 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`isNaN`, `parseInt`, `groupData.rules.splice`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0583 — !addmod

---
**Comando(s):** `!addmod`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem adicionar moderadores.");
````


**Resposta:**

Envio em index.js:32872 — `reply`:

````javascript
reply("Este comando só funciona em grupos.")
````

Envio em index.js:32873 — `reply`:

````javascript
reply("Apenas administradores podem adicionar moderadores.")
````

Envio em index.js:32874 — `reply`:

````javascript
reply(`Marque o usuário que deseja promover a moderador. Ex: ${prefix}addmod @usuario`)
````

Envio em index.js:32877 — `reply`:

````javascript
reply(`@${getUserName(modToAdd)} já é um moderador.`, {
              mentions: [modToAdd]
            })
````

Envio em index.js:32883 — `reply`:

````javascript
reply(`✅ @${getUserName(modToAdd)} foi promovido a moderador do grupo!`, {
            mentions: [modToAdd]
          })
````

Envio em index.js:32888 — `reply`:

````javascript
reply("Ocorreu um erro ao adicionar moderador 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32875:
````javascript
modToAdd = menc_os2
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
32872: se (!isGroup)
32873: se (!isGroupAdmin)
32874: se (!menc_os2)
32876: se (groupData.moderators.includes(modToAdd))
````
Barreiras locais de papel/contexto:

index.js:32872
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos.");
````

index.js:32873
````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem adicionar moderadores.");
````

**Local:** [index.js:32870](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32870>) até linha 32890.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'addmod':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos.");
          if (!isGroupAdmin) return reply("Apenas administradores podem adicionar moderadores.");
          if (!menc_os2) return reply(`Marque o usuário que deseja promover a moderador. Ex: ${prefix}addmod @usuario`);
          const modToAdd = menc_os2;
          if (groupData.moderators.includes(modToAdd)) {
            return reply(`@${getUserName(modToAdd)} já é um moderador.`, {
              mentions: [modToAdd]
            });
          }
          groupData.moderators.push(modToAdd);
          fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
          await reply(`✅ @${getUserName(modToAdd)} foi promovido a moderador do grupo!`, {
            mentions: [modToAdd]
          });
        } catch (e) {
          console.error('Erro no comando addmod:', e);
          await reply("Ocorreu um erro ao adicionar moderador 💔");
        }
        break;
````

### Funções vinculadas

- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`groupData.moderators.includes`, `groupData.moderators.push`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0584 — !delmod

---
**Comando(s):** `!delmod`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem remover moderadores.");
````


**Resposta:**

Envio em index.js:32893 — `reply`:

````javascript
reply("Este comando só funciona em grupos.")
````

Envio em index.js:32894 — `reply`:

````javascript
reply("Apenas administradores podem remover moderadores.")
````

Envio em index.js:32895 — `reply`:

````javascript
reply(`Marque o usuário que deseja remover de moderador. Ex: ${prefix}delmod @usuario`)
````

Envio em index.js:32899 — `reply`:

````javascript
reply(`@${getUserName(modToRemove)} não é um moderador.`, {
              mentions: [modToRemove]
            })
````

Envio em index.js:32905 — `reply`:

````javascript
reply(`✅ @${getUserName(modToRemove)} não é mais um moderador do grupo.`, {
            mentions: [modToRemove]
          })
````

Envio em index.js:32910 — `reply`:

````javascript
reply("Ocorreu um erro ao remover moderador 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32896:
````javascript
modToRemove = menc_os2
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
32893: se (!isGroup)
32894: se (!isGroupAdmin)
32895: se (!menc_os2)
32898: se (modIndex === -1)
````
Barreiras locais de papel/contexto:

index.js:32893
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos.");
````

index.js:32894
````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem remover moderadores.");
````

**Local:** [index.js:32891](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32891>) até linha 32912.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'delmod':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos.");
          if (!isGroupAdmin) return reply("Apenas administradores podem remover moderadores.");
          if (!menc_os2) return reply(`Marque o usuário que deseja remover de moderador. Ex: ${prefix}delmod @usuario`);
          const modToRemove = menc_os2;
          const modIndex = groupData.moderators.indexOf(modToRemove);
          if (modIndex === -1) {
            return reply(`@${getUserName(modToRemove)} não é um moderador.`, {
              mentions: [modToRemove]
            });
          }
          groupData.moderators.splice(modIndex, 1);
          fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
          await reply(`✅ @${getUserName(modToRemove)} não é mais um moderador do grupo.`, {
            mentions: [modToRemove]
          });
        } catch (e) {
          console.error('Erro no comando delmod:', e);
          await reply("Ocorreu um erro ao remover moderador 💔");
        }
        break;
````

### Funções vinculadas

- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`groupData.moderators.indexOf`, `groupData.moderators.splice`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0585 — !listmods

---
**Comando(s):** `!listmods` / `!modlist`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:32916 — `reply`:

````javascript
reply("Este comando só funciona em grupos.")
````

Envio em index.js:32918 — `reply`:

````javascript
reply("🛡️ Não há moderadores definidos para este grupo.")
````

Envio em index.js:32926 — `reply`:

````javascript
reply(modsMessage, {
            mentions: mentionedUsers
          })
````

Envio em index.js:32931 — `reply`:

````javascript
reply("Ocorreu um erro ao listar moderadores 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32920:
````javascript
modsMessage = `🛡️ *Moderadores do Grupo ${groupName}* 🛡️\n\n`
````

Linha 32923:
````javascript
modsMessage += `➥ @${getUserName(modJid)}\n`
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
32916: se (!isGroup)
32917: se (groupData.moderators.length === 0)
````
Barreiras locais de papel/contexto:

index.js:32916
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos.");
````

**Local:** [index.js:32913](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32913>) até linha 32933.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'listmods':
      case 'modlist':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos.");
          if (groupData.moderators.length === 0) {
            return reply("🛡️ Não há moderadores definidos para este grupo.");
          }
          let modsMessage = `🛡️ *Moderadores do Grupo ${groupName}* 🛡️\n\n`;
          const mentionedUsers = [];
          groupData.moderators.forEach(modJid => {
            modsMessage += `➥ @${getUserName(modJid)}\n`;
            mentionedUsers.push(modJid);
          });
          await reply(modsMessage, {
            mentions: mentionedUsers
          });
        } catch (e) {
          console.error('Erro no comando listmods:', e);
          await reply("Ocorreu um erro ao listar moderadores 💔");
        }
        break;
````

### Funções vinculadas

- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`groupData.moderators.forEach`, `mentionedUsers.push`, `console.error`


# C0586 — !grantmodcmd

---
**Comando(s):** `!grantmodcmd` / `!addmodcmd`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem gerenciar permissões de moderador.");
````


**Resposta:**

Envio em index.js:32937 — `reply`:

````javascript
reply("Este comando só funciona em grupos.")
````

Envio em index.js:32938 — `reply`:

````javascript
reply("Apenas administradores podem gerenciar permissões de moderador.")
````

Envio em index.js:32939 — `reply`:

````javascript
reply(`Por favor, especifique o comando para permitir aos moderadores. Ex: ${prefix}grantmodcmd ban`)
````

Envio em index.js:32942 — `reply`:

````javascript
reply(`Comando "${cmdToAllow}" já está permitido para moderadores.`)
````

Envio em index.js:32946 — `reply`:

````javascript
reply(`✅ Moderadores agora podem usar o comando: ${prefix}${cmdToAllow}`)
````

Envio em index.js:32949 — `reply`:

````javascript
reply("Ocorreu um erro ao permitir comando para moderadores 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32940:
````javascript
cmdToAllow = q.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "").replaceAll(prefix, "")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
32937: se (!isGroup)
32938: se (!isGroupAdmin)
32939: se (!q)
32941: se (groupData.allowedModCommands.includes(cmdToAllow))
````
Barreiras locais de papel/contexto:

index.js:32937
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos.");
````

index.js:32938
````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem gerenciar permissões de moderador.");
````

**Local:** [index.js:32934](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32934>) até linha 32951.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'grantmodcmd':
      case 'addmodcmd':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos.");
          if (!isGroupAdmin) return reply("Apenas administradores podem gerenciar permissões de moderador.");
          if (!q) return reply(`Por favor, especifique o comando para permitir aos moderadores. Ex: ${prefix}grantmodcmd ban`);
          const cmdToAllow = q.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "").replaceAll(prefix, "");
          if (groupData.allowedModCommands.includes(cmdToAllow)) {
            return reply(`Comando "${cmdToAllow}" já está permitido para moderadores.`);
          }
          groupData.allowedModCommands.push(cmdToAllow);
          fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
          await reply(`✅ Moderadores agora podem usar o comando: ${prefix}${cmdToAllow}`);
        } catch (e) {
          console.error('Erro no comando grantmodcmd:', e);
          await reply("Ocorreu um erro ao permitir comando para moderadores 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "").replaceAll`, `q.trim().toLowerCase().normalize('NFD').replace`, `q.trim().toLowerCase().normalize`, `q.trim().toLowerCase`, `q.trim`, `groupData.allowedModCommands.includes`, `groupData.allowedModCommands.push`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0587 — !revokemodcmd

---
**Comando(s):** `!revokemodcmd` / `!delmodcmd`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem gerenciar permissões de moderador.");
````


**Resposta:**

Envio em index.js:32955 — `reply`:

````javascript
reply("Este comando só funciona em grupos.")
````

Envio em index.js:32956 — `reply`:

````javascript
reply("Apenas administradores podem gerenciar permissões de moderador.")
````

Envio em index.js:32957 — `reply`:

````javascript
reply(`Por favor, especifique o comando para proibir aos moderadores. Ex: ${prefix}revokemodcmd ban`)
````

Envio em index.js:32961 — `reply`:

````javascript
reply(`Comando "${cmdToDeny}" não estava permitido para moderadores.`)
````

Envio em index.js:32965 — `reply`:

````javascript
reply(`✅ Moderadores não podem mais usar o comando: ${prefix}${cmdToDeny}`)
````

Envio em index.js:32968 — `reply`:

````javascript
reply("Ocorreu um erro ao proibir comando para moderadores 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32958:
````javascript
cmdToDeny = q.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "").replaceAll(prefix, "")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
32955: se (!isGroup)
32956: se (!isGroupAdmin)
32957: se (!q)
32960: se (cmdIndex === -1)
````
Barreiras locais de papel/contexto:

index.js:32955
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos.");
````

index.js:32956
````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem gerenciar permissões de moderador.");
````

**Local:** [index.js:32952](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32952>) até linha 32970.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'revokemodcmd':
      case 'delmodcmd':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos.");
          if (!isGroupAdmin) return reply("Apenas administradores podem gerenciar permissões de moderador.");
          if (!q) return reply(`Por favor, especifique o comando para proibir aos moderadores. Ex: ${prefix}revokemodcmd ban`);
          const cmdToDeny = q.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "").replaceAll(prefix, "");
          const cmdIndex = groupData.allowedModCommands.indexOf(cmdToDeny);
          if (cmdIndex === -1) {
            return reply(`Comando "${cmdToDeny}" não estava permitido para moderadores.`);
          }
          groupData.allowedModCommands.splice(cmdIndex, 1);
          fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
          await reply(`✅ Moderadores não podem mais usar o comando: ${prefix}${cmdToDeny}`);
        } catch (e) {
          console.error('Erro no comando revokemodcmd:', e);
          await reply("Ocorreu um erro ao proibir comando para moderadores 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "").replaceAll`, `q.trim().toLowerCase().normalize('NFD').replace`, `q.trim().toLowerCase().normalize`, `q.trim().toLowerCase`, `q.trim`, `groupData.allowedModCommands.indexOf`, `groupData.allowedModCommands.splice`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0588 — !listmodcmds

---
**Comando(s):** `!listmodcmds`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:32973 — `reply`:

````javascript
reply("Este comando só funciona em grupos.")
````

Envio em index.js:32975 — `reply`:

````javascript
reply("🔧 Nenhum comando específico permitido para moderadores neste grupo.")
````

Envio em index.js:32981 — `reply`:

````javascript
reply(cmdsMessage)
````

Envio em index.js:32984 — `reply`:

````javascript
reply("Ocorreu um erro ao listar comandos de moderadores 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32977:
````javascript
cmdsMessage = `🔧 *Comandos Permitidos para Moderadores em ${groupName}* 🔧\n\n`
````

Linha 32979:
````javascript
cmdsMessage += `➥ ${prefix}${cmd}\n`
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
32973: se (!isGroup)
32974: se (groupData.allowedModCommands.length === 0)
````
Barreiras locais de papel/contexto:

index.js:32973
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos.");
````

**Local:** [index.js:32971](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32971>) até linha 32986.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'listmodcmds':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos.");
          if (groupData.allowedModCommands.length === 0) {
            return reply("🔧 Nenhum comando específico permitido para moderadores neste grupo.");
          }
          let cmdsMessage = `🔧 *Comandos Permitidos para Moderadores em ${groupName}* 🔧\n\n`;
          groupData.allowedModCommands.forEach(cmd => {
            cmdsMessage += `➥ ${prefix}${cmd}\n`;
          });
          await reply(cmdsMessage);
        } catch (e) {
          console.error('Erro no comando listmodcmds:', e);
          await reply("Ocorreu um erro ao listar comandos de moderadores 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`groupData.allowedModCommands.forEach`, `console.error`


# C0589 — !wl.add

---
**Comando(s):** `!wl.add` / `!wladd` / `!addwhitelist`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem adicionar usuários à whitelist.");
````


**Resposta:**

Envio em index.js:32992 — `reply`:

````javascript
reply("Este comando só funciona em grupos.")
````

Envio em index.js:32993 — `reply`:

````javascript
reply("Apenas administradores podem adicionar usuários à whitelist.")
````

Envio em index.js:32997 — `reply`:

````javascript
reply(`📋 *Uso do comando:*
${prefix}wl.add @usuario | anti1,anti2,anti3

*Antis disponíveis:*
${availableAntis.map(a => `• ${a}`).join('\n')}

*Exemplo:*
${prefix}wl.add @usuario | antilink,antistatus,antiporn`)
````

Envio em index.js:33013 — `reply`:

````javascript
reply(`⚠️ Especifique os antis após o |

*Exemplo:*
${prefix}wl.add @usuario | antilink,antistatus`)
````

Envio em index.js:33022 — `reply`:

````javascript
reply('⚠️ Nenhum anti válido foi especificado. Use o formato: antilink,antistatus,antiporn')
````

Envio em index.js:33029 — `reply`:

````javascript
reply(`❌ Antis inválidos: ${invalidAntis.join(', ')}\n\n*Válidos:* ${validAntis.join(', ')}`)
````

Envio em index.js:33040 — `reply`:

````javascript
reply(`✅ @${getUserName(userId)} adicionado à whitelist!\n\n*Antis ignorados:*\n${antis.map(a => `• ${a}`).join('\n')}`, {
            mentions: [userId]
          })
````

Envio em index.js:33045 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao adicionar à whitelist.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32996:
````javascript
availableAntis = ['antilink', 'antilinkgp', 'antilinkhard', 'antilinksoft', 'antiporn', 'antistatus', 'antibtn', 'antidoc', 'antiloc', 'antifig']
````

Linha 33007:
````javascript
userId = menc_os2
````

Linha 33009:
````javascript
wlArgs = q.split('|').map(a => a.trim())
````

Linha 33010:
````javascript
antisString = wlArgs.length > 1 ? wlArgs[1] : wlArgs[0]
````

Linha 33019:
````javascript
antis = antisString.split(',').map(a => a.trim().toLowerCase()).filter(a => a.length > 0 && !a.includes('@'))
````

Linha 33025:
````javascript
validAntis = ['antilink', 'antilinkgp', 'antilinkhard', 'antilinksoft', 'antiporn', 'antistatus', 'antibtn', 'antidoc', 'antiloc', 'antifig']
````

Linha 33026:
````javascript
invalidAntis = antis.filter(a => !validAntis.includes(a))
````



### Retorno de persistGroupData — [index.js:2153](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:2153>)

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
32992: se (!isGroup)
32993: se (!isGroupAdmin)
32995: se (!menc_os2)
33012: se (!antisString || antisString.length === 0)
33021: se (antis.length === 0)
33028: se (invalidAntis.length > 0)
````
Barreiras locais de papel/contexto:

index.js:32992
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos.");
````

index.js:32993
````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem adicionar usuários à whitelist.");
````

**Local:** [index.js:32988](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:32988>) até linha 33047.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'wl.add':
      case 'wladd':
      case 'addwhitelist':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos.");
          if (!isGroupAdmin) return reply("Apenas administradores podem adicionar usuários à whitelist.");
          
          if (!menc_os2) {
            const availableAntis = ['antilink', 'antilinkgp', 'antilinkhard', 'antilinksoft', 'antiporn', 'antistatus', 'antibtn', 'antidoc', 'antiloc', 'antifig'];
            return reply(`📋 *Uso do comando:*
${prefix}wl.add @usuario | anti1,anti2,anti3

*Antis disponíveis:*
${availableAntis.map(a => `• ${a}`).join('\n')}

*Exemplo:*
${prefix}wl.add @usuario | antilink,antistatus,antiporn`);
          }
          
          const userId = menc_os2;
          
          const wlArgs = q.split('|').map(a => a.trim());
          const antisString = wlArgs.length > 1 ? wlArgs[1] : wlArgs[0];
          
          if (!antisString || antisString.length === 0) {
            return reply(`⚠️ Especifique os antis após o |

*Exemplo:*
${prefix}wl.add @usuario | antilink,antistatus`);
          }
          
          const antis = antisString.split(',').map(a => a.trim().toLowerCase()).filter(a => a.length > 0 && !a.includes('@'));
          
          if (antis.length === 0) {
            return reply('⚠️ Nenhum anti válido foi especificado. Use o formato: antilink,antistatus,antiporn');
          }
          
          const validAntis = ['antilink', 'antilinkgp', 'antilinkhard', 'antilinksoft', 'antiporn', 'antistatus', 'antibtn', 'antidoc', 'antiloc', 'antifig'];
          const invalidAntis = antis.filter(a => !validAntis.includes(a));
          
          if (invalidAntis.length > 0) {
            return reply(`❌ Antis inválidos: ${invalidAntis.join(', ')}\n\n*Válidos:* ${validAntis.join(', ')}`);
          }
          
          groupData.adminWhitelist[userId] = {
            antis: antis,
            addedBy: sender,
            addedAt: new Date().toISOString()
          };
          
          persistGroupData();
          
          await reply(`✅ @${getUserName(userId)} adicionado à whitelist!\n\n*Antis ignorados:*\n${antis.map(a => `• ${a}`).join('\n')}`, {
            mentions: [userId]
          });
        } catch (e) {
          console.error('Erro no comando wl.add:', e);
          await reply("❌ Ocorreu um erro ao adicionar à whitelist.");
        }
        break;
````

### Funções vinculadas

- [persistGroupData — index.js:2153](../funcoes/F00046.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [writeJsonFileAsync — index.js:623](../funcoes/F00012.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`availableAntis.map(a => `• ${a}`).join`, `availableAntis.map`, `q.split('|').map`, `q.split`, `a.trim`, `antisString.split(',').map(a => a.trim().toLowerCase()).filter`, `antisString.split(',').map`, `antisString.split`, `a.trim().toLowerCase`, `a.includes`, `antis.filter`, `validAntis.includes`, `invalidAntis.join`, `validAntis.join`, `new Date().toISOString`, `antis.map(a => `• ${a}`).join`, `antis.map`, `console.error`


# C0590 — !wl.remove

---
**Comando(s):** `!wl.remove` / `!wlremove` / `!removewhitelist`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem remover usuários da whitelist.");
````


**Resposta:**

Envio em index.js:33053 — `reply`:

````javascript
reply("Este comando só funciona em grupos.")
````

Envio em index.js:33054 — `reply`:

````javascript
reply("Apenas administradores podem remover usuários da whitelist.")
````

Envio em index.js:33057 — `reply`:

````javascript
reply(`⚠️ Marque o usuário que deseja remover da whitelist.\n\nEx: ${prefix}wl.remove @usuario`)
````

Envio em index.js:33063 — `reply`:

````javascript
reply(`@${getUserName(userId)} não está na whitelist.`, {
              mentions: [userId]
            })
````

Envio em index.js:33071 — `reply`:

````javascript
reply(`✅ @${getUserName(userId)} removido da whitelist!`, {
            mentions: [userId]
          })
````

Envio em index.js:33076 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao remover da whitelist.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 33060:
````javascript
userId = menc_os2
````



### Retorno de getUserName — [start/dados/src/utils/helpers.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:451>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 452:
````javascript
return 'unknown';
````

### Retorno de persistGroupData — [index.js:2153](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:2153>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
33053: se (!isGroup)
33054: se (!isGroupAdmin)
33056: se (!menc_os2)
33062: se (!groupData.adminWhitelist[userId])
````
Barreiras locais de papel/contexto:

index.js:33053
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos.");
````

index.js:33054
````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem remover usuários da whitelist.");
````

**Local:** [index.js:33049](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:33049>) até linha 33078.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'wl.remove':
      case 'wlremove':
      case 'removewhitelist':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos.");
          if (!isGroupAdmin) return reply("Apenas administradores podem remover usuários da whitelist.");
          
          if (!menc_os2) {
            return reply(`⚠️ Marque o usuário que deseja remover da whitelist.\n\nEx: ${prefix}wl.remove @usuario`);
          }
          
          const userId = menc_os2;
          
          if (!groupData.adminWhitelist[userId]) {
            return reply(`@${getUserName(userId)} não está na whitelist.`, {
              mentions: [userId]
            });
          }
          
          delete groupData.adminWhitelist[userId];
          persistGroupData();
          
          await reply(`✅ @${getUserName(userId)} removido da whitelist!`, {
            mentions: [userId]
          });
        } catch (e) {
          console.error('Erro no comando wl.remove:', e);
          await reply("❌ Ocorreu um erro ao remover da whitelist.");
        }
        break;
````

### Funções vinculadas

- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [persistGroupData — index.js:2153](../funcoes/F00046.md)
- [writeJsonFileAsync — index.js:623](../funcoes/F00012.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0591 — !wl.lista

---
**Comando(s):** `!wl.lista` / `!wllist` / `!listawhitelist` / `!whitelistlista`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:33085 — `reply`:

````javascript
reply("Este comando só funciona em grupos.")
````

Envio em index.js:33090 — `reply`:

````javascript
reply('📋 Não há usuários na whitelist deste grupo.')
````

Envio em index.js:33111 — `reply`:

````javascript
reply(message, { mentions })
````

Envio em index.js:33114 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao listar whitelist.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 33087:
````javascript
whitelistEntries = Object.entries(groupData.adminWhitelist || {})
````

Linha 33093:
````javascript
message = `📋 *Whitelist do Grupo*\n`
````

Linha 33094:
````javascript
message += `═══════════════════\n\n`
````

Linha 33100:
````javascript
message += `${index + 1}. @${getUserName(userId)}\n`
````

Linha 33101:
````javascript
message += `   *Antis ignorados:*\n`
````

Linha 33103:
````javascript
message += `   • ${anti}\n`
````

Linha 33105:
````javascript
message += `   *Adicionado em:* ${new Date(data.addedAt).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}\n\n`
````

Linha 33108:
````javascript
message += `═══════════════════\n`
````

Linha 33109:
````javascript
message += `Total: ${whitelistEntries.length} usuário(s)`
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
33085: se (!isGroup)
33089: se (whitelistEntries.length === 0)
````
Barreiras locais de papel/contexto:

index.js:33085
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos.");
````

**Local:** [index.js:33080](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:33080>) até linha 33116.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'wl.lista':
      case 'wllist':
      case 'listawhitelist':
      case 'whitelistlista':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos.");
          
          const whitelistEntries = Object.entries(groupData.adminWhitelist || {});
          
          if (whitelistEntries.length === 0) {
            return reply('📋 Não há usuários na whitelist deste grupo.');
          }
          
          let message = `📋 *Whitelist do Grupo*\n`;
          message += `═══════════════════\n\n`;
          
          const mentions = [];
          
          whitelistEntries.forEach(([userId, data], index) => {
            mentions.push(userId);
            message += `${index + 1}. @${getUserName(userId)}\n`;
            message += `   *Antis ignorados:*\n`;
            data.antis.forEach(anti => {
              message += `   • ${anti}\n`;
            });
            message += `   *Adicionado em:* ${new Date(data.addedAt).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}\n\n`;
          });
          
          message += `═══════════════════\n`;
          message += `Total: ${whitelistEntries.length} usuário(s)`;
          
          await reply(message, { mentions });
        } catch (e) {
          console.error('Erro no comando wl.lista:', e);
          await reply("❌ Ocorreu um erro ao listar whitelist.");
        }
        break;
````

### Funções vinculadas

- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Object.entries`, `whitelistEntries.forEach`, `mentions.push`, `data.antis.forEach`, `new Date(data.addedAt).toLocaleString`, `console.error`


# C0592 — !minmessage

---
**Comando(s):** `!minmessage`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem configurar isso.");
````


**Resposta:**

Envio em index.js:33120 — `reply`:

````javascript
reply("Este comando só funciona em grupos.")
````

Envio em index.js:33121 — `reply`:

````javascript
reply("Apenas administradores podem configurar isso.")
````

Envio em index.js:33122 — `reply`:

````javascript
reply(`Uso: ${prefix}minmessage <mínimo de dígitos> <ban/adv> ou ${prefix}minmessage off`)
````

Envio em index.js:33126 — `reply`:

````javascript
reply(`✅ Sistema de legenda mínima desativado.`)
````

Envio em index.js:33131 — `reply`:

````javascript
reply(`Formato inválido. Use: ${prefix}minmessage <número positivo> <ban/adv>`)
````

Envio em index.js:33135 — `reply`:

````javascript
reply(`✅ Configurado: Mínimo de ${minDigits} caracteres em legendas de fotos/vídeos. Ação em violação: ${action === 'ban' ? 'banir' : 'advertir'}.`)
````

Envio em index.js:33139 — `reply`:

````javascript
reply("Ocorreu um erro ao configurar 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 33128:
````javascript
minDigits = parseInt(args[0])
````

Linha 33129:
````javascript
action = args[1]?.toLowerCase()
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
33120: se (!isGroup)
33121: se (!isGroupAdmin)
33122: se (!args[0])
33123: se (args[0].toLowerCase() === 'off')
33130: se (isNaN(minDigits) || minDigits < 1 || !['ban', 'adv'].includes(action))
````
Barreiras locais de papel/contexto:

index.js:33120
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos.");
````

index.js:33121
````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem configurar isso.");
````

**Local:** [index.js:33118](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:33118>) até linha 33141.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'minmessage':
  try {
    if (!isGroup) return reply("Este comando só funciona em grupos.");
    if (!isGroupAdmin) return reply("Apenas administradores podem configurar isso.");
    if (!args[0]) return reply(`Uso: ${prefix}minmessage <mínimo de dígitos> <ban/adv> ou ${prefix}minmessage off`);
    if (args[0].toLowerCase() === 'off') {
      delete groupData.minMessage;
      fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
      await reply(`✅ Sistema de legenda mínima desativado.`);
    } else {
      const minDigits = parseInt(args[0]);
      const action = args[1]?.toLowerCase();
      if (isNaN(minDigits) || minDigits < 1 || !['ban', 'adv'].includes(action)) {
        return reply(`Formato inválido. Use: ${prefix}minmessage <número positivo> <ban/adv>`);
      }
      groupData.minMessage = { minDigits, action };
      fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
      await reply(`✅ Configurado: Mínimo de ${minDigits} caracteres em legendas de fotos/vídeos. Ação em violação: ${action === 'ban' ? 'banir' : 'advertir'}.`);
    }
  } catch (e) {
    console.error('Erro no comando minmessage:', e);
    await reply("Ocorreu um erro ao configurar 💔");
  }
  break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args[0].toLowerCase`, `fs.writeFileSync`, `JSON.stringify`, `parseInt`, `args[1]?.toLowerCase`, `isNaN`, `['ban', 'adv'].includes`, `console.error`


# C0593 — !nuke

---
**Comando(s):** `!nuke`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply('Apenas o dono pode usar este comando.');
````


**Resposta:**

Envio em index.js:33145 — `reply`:

````javascript
reply('Apenas o dono pode usar este comando.')
````

Envio em index.js:33146 — `reply`:

````javascript
reply('Apenas em grupos.')
````

Envio em index.js:33147 — `reply`:

````javascript
reply('Preciso ser admin para isso.')
````

Envio em index.js:33149 — `reply`:

````javascript
reply('Nenhum membro para banir.')
````

Envio em index.js:33153 — `reply`:

````javascript
reply('Ocorreu um erro ao banir 💔')
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
33145: se (!isOwner)
33146: se (!isGroup)
33147: se (!isBotAdmin)
33149: se (membersToBan.length === 0)
````
Barreiras locais de papel/contexto:

index.js:33145
````javascript
if (!isOwner) return reply('Apenas o dono pode usar este comando.');
````

index.js:33146
````javascript
if (!isGroup) return reply('Apenas em grupos.');
````

index.js:33147
````javascript
if (!isBotAdmin) return reply('Preciso ser admin para isso.');
````

**Local:** [index.js:33143](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:33143>) até linha 33155.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'nuke':
  try {
    if (!isOwner) return reply('Apenas o dono pode usar este comando.');
    if (!isGroup) return reply('Apenas em grupos.');
    if (!isBotAdmin) return reply('Preciso ser admin para isso.');
    const membersToBan = AllgroupMembers.filter(m => m !== nazu.user.id && m !== sender);
    if (membersToBan.length === 0) return reply('Nenhum membro para banir.');
    await nazu.groupParticipantsUpdate(from, membersToBan, 'remove');
  } catch (e) {
    console.error('Erro no nuke:', e);
    await reply('Ocorreu um erro ao banir 💔');
  }
  break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`AllgroupMembers.filter`, `nazu.groupParticipantsUpdate`, `console.error`


# C0594 — !msgprefix

---
**Comando(s):** `!msgprefix`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply('Apenas o dono pode configurar isso.');
````


**Resposta:**

Envio em index.js:33159 — `reply`:

````javascript
reply('Apenas o dono pode configurar isso.')
````

Envio em index.js:33160 — `reply`:

````javascript
reply('Uso: ' + prefix + 'msgprefix off ou ' + prefix + 'msgprefix texto aqui #prefixo#')
````

Envio em index.js:33163 — `reply`:

````javascript
reply(newMsg ? `✅ Mensagem prefix configurada: ${newMsg.replace('#prefixo#', prefix)}` : '✅ Mensagem prefix desativada.')
````

Envio em index.js:33165 — `reply`:

````javascript
reply('Erro ao salvar.')
````

Envio em index.js:33169 — `reply`:

````javascript
reply('Ocorreu um erro 💔')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 33161:
````javascript
newMsg = q.trim().toLowerCase() === 'off' ? false : q
````



### Retorno de saveMsgPrefix — [start/dados/src/utils/database.js:477](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:477>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
33159: se (!isOwner)
33160: se (!q)
33162: se (saveMsgPrefix(newMsg))
````
Barreiras locais de papel/contexto:

index.js:33159
````javascript
if (!isOwner) return reply('Apenas o dono pode configurar isso.');
````

**Local:** [index.js:33157](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:33157>) até linha 33171.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'msgprefix':
  try {
    if (!isOwner) return reply('Apenas o dono pode configurar isso.');
    if (!q) return reply('Uso: ' + prefix + 'msgprefix off ou ' + prefix + 'msgprefix texto aqui #prefixo#');
    const newMsg = q.trim().toLowerCase() === 'off' ? false : q;
    if (saveMsgPrefix(newMsg)) {
      await reply(newMsg ? `✅ Mensagem prefix configurada: ${newMsg.replace('#prefixo#', prefix)}` : '✅ Mensagem prefix desativada.');
    } else {
      await reply('Erro ao salvar.');
    }
  } catch (e) {
    console.error('Erro no msgprefix:', e);
    await reply('Ocorreu um erro 💔');
  }
  break;
````

### Funções vinculadas

- [saveMsgPrefix — start/dados/src/utils/database.js:477](../funcoes/F01222.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim().toLowerCase`, `q.trim`, `newMsg.replace`, `console.error`


# C0595 — !setlinkgrupo

---
**Comando(s):** `!setlinkgrupo` / `!setgrupomain` / `!setgrupo` / `!linkgrupo`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply('🚫 Apenas o dono do bot pode alterar o link do grupo oficial do Menu Principal!');
````


**Resposta:**

Envio em index.js:33178 — `reply`:

````javascript
reply('🚫 Apenas o dono do bot pode alterar o link do grupo oficial do Menu Principal!')
````

Envio em index.js:33182 — `reply`:

````javascript
reply(
        `💬 *CONFIGURAR LINK DO GRUPO OFICIAL (MENU PRINCIPAL)*\n\n` +
        `🔗 *Link Atual:* ${currentLink}\n\n` +
        `💡 *Como alterar:*\n` +
        `• *${prefix}${command} https://chat.whatsapp.com/SeuGrupo*`
      )
````

Envio em index.js:33192 — `reply`:

````javascript
reply('❌ Por favor, envie um link válido (começando com http:// ou https://).')
````

Envio em index.js:33196 — `reply`:

````javascript
reply(`✅ *Link do Grupo Oficial do Menu Principal atualizado com sucesso!*\n\n🔗 *Novo Link:* ${newUrl}`)
````

Envio em index.js:33199 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao atualizar o link do grupo principal.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 33181:
````javascript
currentLink = getSystemSetting('main_group_url', 'https://chat.whatsapp.com/FrH9H5CgJI3LjF6ldQot0d?mode=gi_t')
````

Linha 33190:
````javascript
newUrl = q.trim()
````



### Retorno de getSystemSetting — [start/dados/src/funcs/pokemon/core/database.js:599](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/database.js:599>)

### Retorno de setSystemSetting — [start/dados/src/funcs/pokemon/core/database.js:606](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/database.js:606>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
33178: se (!isOwner)
33180: se (!q)
33191: se (!newUrl.startsWith('http://') && !newUrl.startsWith('https://'))
````
Barreiras locais de papel/contexto:

index.js:33178
````javascript
if (!isOwner) return reply('🚫 Apenas o dono do bot pode alterar o link do grupo oficial do Menu Principal!');
````

**Local:** [index.js:33173](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:33173>) até linha 33201.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'setlinkgrupo':
  case 'setgrupomain':
  case 'setgrupo':
  case 'linkgrupo':
  try {
    if (!isOwner) return reply('🚫 Apenas o dono do bot pode alterar o link do grupo oficial do Menu Principal!');
    
    if (!q) {
      const currentLink = getSystemSetting('main_group_url', 'https://chat.whatsapp.com/FrH9H5CgJI3LjF6ldQot0d?mode=gi_t');
      return reply(
        `💬 *CONFIGURAR LINK DO GRUPO OFICIAL (MENU PRINCIPAL)*\n\n` +
        `🔗 *Link Atual:* ${currentLink}\n\n` +
        `💡 *Como alterar:*\n` +
        `• *${prefix}${command} https://chat.whatsapp.com/SeuGrupo*`
      );
    }

    const newUrl = q.trim();
    if (!newUrl.startsWith('http://') && !newUrl.startsWith('https://')) {
      return reply('❌ Por favor, envie um link válido (começando com http:// ou https://).');
    }

    setSystemSetting('main_group_url', newUrl);
    await reply(`✅ *Link do Grupo Oficial do Menu Principal atualizado com sucesso!*\n\n🔗 *Novo Link:* ${newUrl}`);
  } catch (e) {
    console.error('Erro no setlinkgrupo:', e);
    await reply('❌ Ocorreu um erro ao atualizar o link do grupo principal.');
  }
  break;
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

`q.trim`, `newUrl.startsWith`, `console.error`


# C0596 — !setlinkgrupopoke

---
**Comando(s):** `!setlinkgrupopoke` / `!setgrupopoke`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply('🚫 Apenas o dono do bot pode alterar o link do grupo oficial do Menu Pokémon!');
````


**Resposta:**

Envio em index.js:33206 — `reply`:

````javascript
reply('🚫 Apenas o dono do bot pode alterar o link do grupo oficial do Menu Pokémon!')
````

Envio em index.js:33210 — `reply`:

````javascript
reply(
        `💬 *CONFIGURAR LINK DO GRUPO OFICIAL (MENU POKÉMON)*\n\n` +
        `🔗 *Link Atual:* ${currentLink}\n\n` +
        `💡 *Como alterar:*\n` +
        `• *${prefix}${command} https://chat.whatsapp.com/SeuGrupoPoke*`
      )
````

Envio em index.js:33220 — `reply`:

````javascript
reply('❌ Por favor, envie um link válido (começando com http:// ou https://).')
````

Envio em index.js:33224 — `reply`:

````javascript
reply(`✅ *Link do Grupo Oficial Pokémon atualizado com sucesso!*\n\n🔗 *Novo Link:* ${newUrl}`)
````

Envio em index.js:33227 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao atualizar o link do grupo pokémon.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 33209:
````javascript
currentLink = getSystemSetting('pokemon_group_url', 'https://chat.whatsapp.com/ExemploGrupoOficial')
````

Linha 33218:
````javascript
newUrl = q.trim()
````



### Retorno de getSystemSetting — [start/dados/src/funcs/pokemon/core/database.js:599](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/database.js:599>)

### Retorno de setSystemSetting — [start/dados/src/funcs/pokemon/core/database.js:606](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/database.js:606>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
33206: se (!isOwner)
33208: se (!q)
33219: se (!newUrl.startsWith('http://') && !newUrl.startsWith('https://'))
````
Barreiras locais de papel/contexto:

index.js:33206
````javascript
if (!isOwner) return reply('🚫 Apenas o dono do bot pode alterar o link do grupo oficial do Menu Pokémon!');
````

**Local:** [index.js:33203](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:33203>) até linha 33229.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'setlinkgrupopoke':
  case 'setgrupopoke':
  try {
    if (!isOwner) return reply('🚫 Apenas o dono do bot pode alterar o link do grupo oficial do Menu Pokémon!');
    
    if (!q) {
      const currentLink = getSystemSetting('pokemon_group_url', 'https://chat.whatsapp.com/ExemploGrupoOficial');
      return reply(
        `💬 *CONFIGURAR LINK DO GRUPO OFICIAL (MENU POKÉMON)*\n\n` +
        `🔗 *Link Atual:* ${currentLink}\n\n` +
        `💡 *Como alterar:*\n` +
        `• *${prefix}${command} https://chat.whatsapp.com/SeuGrupoPoke*`
      );
    }

    const newUrl = q.trim();
    if (!newUrl.startsWith('http://') && !newUrl.startsWith('https://')) {
      return reply('❌ Por favor, envie um link válido (começando com http:// ou https://).');
    }

    setSystemSetting('pokemon_group_url', newUrl);
    await reply(`✅ *Link do Grupo Oficial Pokémon atualizado com sucesso!*\n\n🔗 *Novo Link:* ${newUrl}`);
  } catch (e) {
    console.error('Erro no setlinkgrupopoke:', e);
    await reply('❌ Ocorreu um erro ao atualizar o link do grupo pokémon.');
  }
  break;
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

`q.trim`, `newUrl.startsWith`, `console.error`


# C0597 — !menuentretenimento

---
**Comando(s):** `!menuentretenimento` / `!menugv` / `!gv` / `!gvstream` / `!gvcinema` / `!gvflix` / `!superflix` / `!entretenimento` / `!menuflix` / `!menuentreter` / `!streaming` / `!cinema` / `!flix`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:33246 — `sendInteractiveWithRetry`:

````javascript
sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: menuData.text },
        footer: { text: menuData.footer },
        header: { title: '🍿 GAMEVERSE STREAMING', hasMediaAttachment: false },
        nativeFlowMessage: {
          messageVersion: 1,
          buttons: menuData.interactiveButtons
        }
      }
    }, { quoted: info })
````

Envio em index.js:33259 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao carregar o Menu de Entretenimento Gameverse.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 33245:
````javascript
menuData = await menuEntretenimento(prefix, nomebot, pushname)
````



### Retorno de menuEntretenimento — [start/dados/src/menus/menuEntretenimento.js:6](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menuEntretenimento.js:6>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 81:
````javascript
return {
        text,
        footer: '🍿 Gameverse Streaming • Filmes, Séries & Animes em HD',
        interactiveButtons
    };
````

Montagem dos retornos:

Linha 7:
````javascript
header = customDesign.header || `╭━━━🍿 ❲ *GAMEVERSE STREAMING* ❳ 🍿━━━╮\n│ 👤 Usuário: *#user#*\n│ 🤖 Sistema: *#botname#*\n╰━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━╯`
````

Linha 8:
````javascript
formattedHeader = header
        .replace(/#user#/g, userName)
        .replace(/#botname#/g, botName)
````

Linha 12:
````javascript
text = `${formattedHeader}

🍿 *BEM-VINDO AO GAMEVERSE STREAMING!* 🎬
───────────────────────────────
Assista a Filmes, Séries e Animes em HD com players rápidos diretamente do Gameverse!

📌 *COMANDOS DISPONÍVEIS:*

🎬 *FILMES & LANÇAMENTOS:*
• *${prefix}gvfilme [nome]* ── Buscar Filme & Gerar Player GV
• *${prefix}gvlancamentos* ── Filmes & Séries em Alta na Semana
• *${prefix}gvrecomenda* ── Recomendação Aleatória de Filme/Série
• *${prefix}gvtop* ── Filmes Mais Bem Avaliados no Cinema

📺 *SÉRIES & TEMPORADAS:*
• *${prefix}gvserie [nome]* ── Buscar Série & Temporadas
• *${prefix}gvep [nome] [temp] [ep]* ── Player de Episódio Específico

🍿 *ANIMES & ANIMAÇÕES:*
• *${prefix}gvanime [nome]* ── Buscar Animes & Desenhos

🔍 *BUSCA & NAVEGAÇÃO:*
• *${prefix}gvbusca [nome]* ── Pesquisa Geral no Catálogo Gameverse
───────────────────────────────
💡 _Dica: Digite o nome do título após o comando para obter capa, sinopse, nota e o link do player HD Gameverse!_`
````

Linha 38:
````javascript
interactiveButtons = [
        {
            name: 'single_select',
            buttonParamsJson: JSON.stringify({
                title: '🍿 GAMEVERSE STREAMING',
                sections: [
                    {
                        title: '🎬 CATÁLOGO & BUSCAS GV',
                        rows: [
                            { header: '🎬 Filmes', title: 'Buscar Filmes', description: 'Pesquisar filmes e abrir player GV', id: `${prefix}gvfilme` },
                            { header: '📺 Séries', title: 'Buscar Séries', description: 'Pesquisar séries e temporadas', id: `${prefix}gvserie` },
                            { header: '🍿 Animes', title: 'Buscar Animes', description: 'Pesquisar animes e séries animadas no Gameverse', id: `${prefix}gvanime` },
                            { header: '🔥 Lançamentos', title: 'Top Lançamentos', description: 'Ver títulos em alta na semana', id: `${prefix}gvlancamentos` },
                            { header: '🎲 Recomendação', title: 'GV Indicação', description: 'Receber sugestão aleatória para assistir', id: `${prefix}gvrecomenda` },
                            { header: '⭐ Top Avaliados', title: 'Mais Bem Avaliados', description: 'Filmes com maiores notas da crítica', id: `${prefix}gvtop` },
                            { header: '🔍 Busca Geral', title: 'Busca Rápida GV', description: 'Buscar filmes, séries e animes no Gameverse', id: `${prefix}gvbusca` }
                        ]
                    }
                ]
            })
        },
        {
            name: 'cta_url',
            buttonParamsJson: JSON.stringify({
                display_text: '🍿 Portal Gameverse HD',
                url: 'https://superflixapi.pro',
                merchant_url: 'https://superflixapi.pro'
            })
        },
        {
            name: 'quick_reply',
            buttonParamsJson: JSON.stringify({ display_text: '🔥 LANÇAMENTOS', id: `${prefix}gvlancamentos` })
        },
        {
            name: 'quick_reply',
            buttonParamsJson: JSON.stringify({ display_text: '🎲 RECOMENDAÇÃO', id: `${prefix}gvrecomenda` })
        },
        {
            name: 'quick_reply',
            buttonParamsJson: JSON.stringify({ display_text: '📋 MENU PRINCIPAL', id: `${prefix}menu` })
        }
    ]
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: menuData.text },
        footer: { text: menuData.footer },
        header: { title: '🍿 GAMEVERSE STREAMING', hasMediaAttachment: false },
        nativeFlowMessage: {
          messageVersion: 1,
          buttons: menuData.interactiveButtons
        }
      }
    }, { quoted: info })

interactiveMessage: {
        body: { text: menuData.text },
        footer: { text: menuData.footer },
        header: { title: '🍿 GAMEVERSE STREAMING', hasMediaAttachment: false },
        nativeFlowMessage: {
          messageVersion: 1,
          buttons: menuData.interactiveButtons
        }
      } (linha 33247)

nativeFlowMessage: {
          messageVersion: 1,
          buttons: menuData.interactiveButtons
        } (linha 33251)

buttons: menuData.interactiveButtons (linha 33253)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:33231](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:33231>) até linha 33261.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'menuentretenimento':
  case 'menugv':
  case 'gv':
  case 'gvstream':
  case 'gvcinema':
  case 'gvflix':
  case 'superflix':
  case 'entretenimento':
  case 'menuflix':
  case 'menuentreter':
  case 'streaming':
  case 'cinema':
  case 'flix':
  try {
    const menuData = await menuEntretenimento(prefix, nomebot, pushname);
    await sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: menuData.text },
        footer: { text: menuData.footer },
        header: { title: '🍿 GAMEVERSE STREAMING', hasMediaAttachment: false },
        nativeFlowMessage: {
          messageVersion: 1,
          buttons: menuData.interactiveButtons
        }
      }
    }, { quoted: info });
  } catch (e) {
    console.error('Erro no menuentretenimento:', e);
    await reply('❌ Ocorreu um erro ao carregar o Menu de Entretenimento Gameverse.');
  }
  break;
````

### Funções vinculadas

- [menuEntretenimento — start/dados/src/menus/menuEntretenimento.js:6](../funcoes/F01707.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0598 — !gvfilme

---
**Comando(s):** `!gvfilme` / `!gameversefilme` / `!superfilme` / `!superflixfilme`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:33269 — `reply`:

````javascript
reply(
        `🎬 *GAMEVERSE FILMES*\n\n` +
        `Por favor, informe o nome do filme que deseja buscar.\n\n` +
        `💡 *Exemplo:* ${prefix}${command} Matrix`
      )
````

Envio em index.js:33275 — `reply`:

````javascript
reply(`🔎 *Buscando filme no Gameverse...*\n🍿 *"${q}"*`)
````

Envio em index.js:33278 — `reply`:

````javascript
reply(`❌ Nenhum filme encontrado para: *${q}*`)
````

Envio em index.js:33311 — `sendInteractiveWithRetry`:

````javascript
sendInteractiveWithRetry(nazu, from, {
          interactiveMessage: {
            body: { text: caption },
            footer: { text: '🍿 Gameverse • Filmes em HD' },
            header: { title: '🍿 GAMEVERSE CINEMA', hasMediaAttachment: true, imageMessage: media.imageMessage },
            nativeFlowMessage: { messageVersion: 1, buttons }
          }
        }, { quoted: info })
````

Envio em index.js:33322 — `sendInteractiveWithRetry`:

````javascript
sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: caption },
        footer: { text: '🍿 Gameverse • Filmes em HD' },
        header: { title: '🍿 GAMEVERSE CINEMA', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      }
    }, { quoted: info })
````

Envio em index.js:33332 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao buscar o filme no Gameverse.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 33276:
````javascript
filme = await superflix.searchMovie(q)
````

Linha 33281:
````javascript
caption = 
      `🎬 *${filme.title}* (${filme.year})\n` +
      `━━━━━━━━━━━━━━━━━━━\n` +
      `⭐ *Nota:* ${filme.rating} / 10\n` +
      `📅 *Lançamento:* ${filme.releaseDate}\n\n` +
      `📝 *Sinopse:*\n${filme.overview.length > 300 ? filme.overview.substring(0, 300) + '...' : filme.overview}\n\n` +
      `🍿 *Clique no botão abaixo para assistir via Player HD Gameverse!*`
````

Linha 33289:
````javascript
buttons = [
      {
        name: 'cta_url',
        buttonParamsJson: JSON.stringify({
          display_text: '🍿 ASSISTIR FILME HD',
          url: filme.superflixUrl,
          merchant_url: filme.superflixUrl
        })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🔥 LANÇAMENTOS', id: `${prefix}gvlancamentos` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🍿 MENU STREAMING', id: `${prefix}menugv` })
      }
    ]
````

Linha 33310:
````javascript
media = await prepareWAMessageMedia({ image: { url: filme.poster }, mimetype: 'image/jpeg' }, { upload: nazu.waUploadToServer })
````



### Retorno de searchMovie — [start/dados/src/funcs/superflix.js:60](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/superflix.js:60>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 70:
````javascript
return {
    type: 'filme',
    id: item.id,
    title: item.title || item.original_title,
    originalTitle: item.original_title,
    overview: item.overview || 'Sinopse não disponível.',
    rating: item.vote_average ? item.vote_average.toFixed(1) : 'N/A',
    releaseDate: item.release_date || 'Desconhecida',
    year,
    poster,
    backdrop,
    superflixUrl: `${SUPERFLIX_BASE_URL}/filme/${item.id}`,
    superflixAltUrl: `${SUPERFLIX_ALT_URL}/filme/${item.id}`,
    allResults: data.results.slice(0, 5)
  };
````

Montagem dos retornos:

Linha 62:
````javascript
data = await tmdbFetch('/search/movie', { query })
````

Linha 65:
````javascript
item = data.results[0]
````

Linha 66:
````javascript
poster = item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : null
````

Linha 67:
````javascript
backdrop = item.backdrop_path ? `https://image.tmdb.org/t/p/w1280${item.backdrop_path}` : null
````

Linha 68:
````javascript
year = item.release_date ? item.release_date.split('-')[0] : 'N/A'
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
prepareWAMessageMedia({ image: { url: filme.poster }, mimetype: 'image/jpeg' }, { upload: nazu.waUploadToServer })

image: { url: filme.poster } (linha 33310)

sendInteractiveWithRetry(nazu, from, {
          interactiveMessage: {
            body: { text: caption },
            footer: { text: '🍿 Gameverse • Filmes em HD' },
            header: { title: '🍿 GAMEVERSE CINEMA', hasMediaAttachment: true, imageMessage: media.imageMessage },
            nativeFlowMessage: { messageVersion: 1, buttons }
          }
        }, { quoted: info })

interactiveMessage: {
            body: { text: caption },
            footer: { text: '🍿 Gameverse • Filmes em HD' },
            header: { title: '🍿 GAMEVERSE CINEMA', hasMediaAttachment: true, imageMessage: media.imageMessage },
            nativeFlowMessage: { messageVersion: 1, buttons }
          } (linha 33312)

nativeFlowMessage: { messageVersion: 1, buttons } (linha 33316)

buttons: buttons (linha 33316)

sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: caption },
        footer: { text: '🍿 Gameverse • Filmes em HD' },
        header: { title: '🍿 GAMEVERSE CINEMA', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      }
    }, { quoted: info })

interactiveMessage: {
        body: { text: caption },
        footer: { text: '🍿 Gameverse • Filmes em HD' },
        header: { title: '🍿 GAMEVERSE CINEMA', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      } (linha 33323)

nativeFlowMessage: { messageVersion: 1, buttons } (linha 33327)

buttons: buttons (linha 33327)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
33268: se (!q)
33277: se (!filme)
33308: se (filme.poster)
````

**Local:** [index.js:33263](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:33263>) até linha 33334.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'gvfilme':
  case 'gameversefilme':
  case 'superfilme':
  case 'superflixfilme':
  try {
    if (!q) {
      return reply(
        `🎬 *GAMEVERSE FILMES*\n\n` +
        `Por favor, informe o nome do filme que deseja buscar.\n\n` +
        `💡 *Exemplo:* ${prefix}${command} Matrix`
      );
    }
    await reply(`🔎 *Buscando filme no Gameverse...*\n🍿 *"${q}"*`);
    const filme = await superflix.searchMovie(q);
    if (!filme) {
      return reply(`❌ Nenhum filme encontrado para: *${q}*`);
    }

    const caption = 
      `🎬 *${filme.title}* (${filme.year})\n` +
      `━━━━━━━━━━━━━━━━━━━\n` +
      `⭐ *Nota:* ${filme.rating} / 10\n` +
      `📅 *Lançamento:* ${filme.releaseDate}\n\n` +
      `📝 *Sinopse:*\n${filme.overview.length > 300 ? filme.overview.substring(0, 300) + '...' : filme.overview}\n\n` +
      `🍿 *Clique no botão abaixo para assistir via Player HD Gameverse!*`;

    const buttons = [
      {
        name: 'cta_url',
        buttonParamsJson: JSON.stringify({
          display_text: '🍿 ASSISTIR FILME HD',
          url: filme.superflixUrl,
          merchant_url: filme.superflixUrl
        })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🔥 LANÇAMENTOS', id: `${prefix}gvlancamentos` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🍿 MENU STREAMING', id: `${prefix}menugv` })
      }
    ];

    if (filme.poster) {
      try {
        const media = await prepareWAMessageMedia({ image: { url: filme.poster }, mimetype: 'image/jpeg' }, { upload: nazu.waUploadToServer });
        return await sendInteractiveWithRetry(nazu, from, {
          interactiveMessage: {
            body: { text: caption },
            footer: { text: '🍿 Gameverse • Filmes em HD' },
            header: { title: '🍿 GAMEVERSE CINEMA', hasMediaAttachment: true, imageMessage: media.imageMessage },
            nativeFlowMessage: { messageVersion: 1, buttons }
          }
        }, { quoted: info });
      } catch (e) {}
    }

    await sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: caption },
        footer: { text: '🍿 Gameverse • Filmes em HD' },
        header: { title: '🍿 GAMEVERSE CINEMA', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      }
    }, { quoted: info });
  } catch (e) {
    console.error('Erro no gvfilme:', e);
    await reply('❌ Ocorreu um erro ao buscar o filme no Gameverse.');
  }
  break;
````

### Funções vinculadas

- [searchMovie — start/dados/src/funcs/superflix.js:60](../funcoes/F00752.md)
- [tmdbFetch — start/dados/src/funcs/superflix.js:30](../funcoes/F00751.md)
- [getApiKey — start/dados/src/funcs/superflix.js:16](../funcoes/F00749.md)
- [rotateApiKey — start/dados/src/funcs/superflix.js:20](../funcoes/F00750.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`filme.overview.substring`, `JSON.stringify`, `prepareWAMessageMedia`, `console.error`


# C0599 — !gvserie

---
**Comando(s):** `!gvserie` / `!gameverseserie` / `!superserie` / `!superflixserie`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:33342 — `reply`:

````javascript
reply(
        `📺 *GAMEVERSE SÉRIES*\n\n` +
        `Por favor, informe o nome da série que deseja buscar.\n\n` +
        `💡 *Exemplo:* ${prefix}${command} Stranger Things`
      )
````

Envio em index.js:33348 — `reply`:

````javascript
reply(`🔎 *Buscando série no Gameverse...*\n🍿 *"${q}"*`)
````

Envio em index.js:33351 — `reply`:

````javascript
reply(`❌ Nenhuma série encontrada para: *${q}*`)
````

Envio em index.js:33385 — `sendInteractiveWithRetry`:

````javascript
sendInteractiveWithRetry(nazu, from, {
          interactiveMessage: {
            body: { text: caption },
            footer: { text: '📺 Gameverse • Séries em HD' },
            header: { title: '📺 GAMEVERSE SÉRIES', hasMediaAttachment: true, imageMessage: media.imageMessage },
            nativeFlowMessage: { messageVersion: 1, buttons }
          }
        }, { quoted: info })
````

Envio em index.js:33396 — `sendInteractiveWithRetry`:

````javascript
sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: caption },
        footer: { text: '📺 Gameverse • Séries em HD' },
        header: { title: '📺 GAMEVERSE SÉRIES', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      }
    }, { quoted: info })
````

Envio em index.js:33406 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao buscar a série no Gameverse.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 33349:
````javascript
serie = await superflix.searchSeries(q)
````

Linha 33354:
````javascript
caption = 
      `📺 *${serie.name}* (${serie.year})\n` +
      `━━━━━━━━━━━━━━━━━━━\n` +
      `⭐ *Nota:* ${serie.rating} / 10\n` +
      `📦 *Temporadas:* ${serie.seasonsCount} | *Episódios:* ${serie.episodesCount}\n` +
      `📅 *Estréia:* ${serie.firstAirDate}\n\n` +
      `📝 *Sinopse:*\n${serie.overview.length > 300 ? serie.overview.substring(0, 300) + '...' : serie.overview}\n\n` +
      `💡 *Assista a série no player Gameverse ou busque episódios com ${prefix}gvep ${serie.name} [temp] [ep]*`
````

Linha 33363:
````javascript
buttons = [
      {
        name: 'cta_url',
        buttonParamsJson: JSON.stringify({
          display_text: '📺 ASSISTIR SÉRIE HD',
          url: serie.defaultEpisodeUrl,
          merchant_url: serie.defaultEpisodeUrl
        })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🍿 EP 1 TEMPORADA 1', id: `${prefix}gvep ${serie.name} 1 1` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🍿 MENU STREAMING', id: `${prefix}menugv` })
      }
    ]
````

Linha 33384:
````javascript
media = await prepareWAMessageMedia({ image: { url: serie.poster }, mimetype: 'image/jpeg' }, { upload: nazu.waUploadToServer })
````



### Retorno de searchSeries — [start/dados/src/funcs/superflix.js:90](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/superflix.js:90>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 110:
````javascript
return {
    type: 'serie',
    id: item.id,
    name: item.name || item.original_name,
    originalName: item.original_name,
    overview: item.overview || 'Sinopse não disponível.',
    rating: item.vote_average ? item.vote_average.toFixed(1) : 'N/A',
    firstAirDate: item.first_air_date || 'Desconhecida',
    year,
    seasonsCount,
    episodesCount,
    poster,
    backdrop,
    superflixUrl: `${SUPERFLIX_BASE_URL}/serie/${item.id}`,
    superflixAltUrl: `${SUPERFLIX_ALT_URL}/serie/${item.id}`,
    defaultEpisodeUrl: `${SUPERFLIX_BASE_URL}/serie/${item.id}/1/1`,
    allResults: data.results.slice(0, 5)
  };
````

Montagem dos retornos:

Linha 92:
````javascript
data = await tmdbFetch('/search/tv', { query })
````

Linha 95:
````javascript
item = data.results[0]
````

Linha 96:
````javascript
poster = item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : null
````

Linha 97:
````javascript
backdrop = item.backdrop_path ? `https://image.tmdb.org/t/p/w1280${item.backdrop_path}` : null
````

Linha 98:
````javascript
year = item.first_air_date ? item.first_air_date.split('-')[0] : 'N/A'
````

Linha 100:
````javascript
seasonsCount = 1
````

Linha 101:
````javascript
episodesCount = 'N/A'
````

Linha 103:
````javascript
details = await tmdbFetch(`/tv/${item.id}`)
````

Linha 105:
````javascript
seasonsCount = details.number_of_seasons || 1
````

Linha 106:
````javascript
episodesCount = details.number_of_episodes || 'N/A'
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
prepareWAMessageMedia({ image: { url: serie.poster }, mimetype: 'image/jpeg' }, { upload: nazu.waUploadToServer })

image: { url: serie.poster } (linha 33384)

sendInteractiveWithRetry(nazu, from, {
          interactiveMessage: {
            body: { text: caption },
            footer: { text: '📺 Gameverse • Séries em HD' },
            header: { title: '📺 GAMEVERSE SÉRIES', hasMediaAttachment: true, imageMessage: media.imageMessage },
            nativeFlowMessage: { messageVersion: 1, buttons }
          }
        }, { quoted: info })

interactiveMessage: {
            body: { text: caption },
            footer: { text: '📺 Gameverse • Séries em HD' },
            header: { title: '📺 GAMEVERSE SÉRIES', hasMediaAttachment: true, imageMessage: media.imageMessage },
            nativeFlowMessage: { messageVersion: 1, buttons }
          } (linha 33386)

nativeFlowMessage: { messageVersion: 1, buttons } (linha 33390)

buttons: buttons (linha 33390)

sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: caption },
        footer: { text: '📺 Gameverse • Séries em HD' },
        header: { title: '📺 GAMEVERSE SÉRIES', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      }
    }, { quoted: info })

interactiveMessage: {
        body: { text: caption },
        footer: { text: '📺 Gameverse • Séries em HD' },
        header: { title: '📺 GAMEVERSE SÉRIES', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      } (linha 33397)

nativeFlowMessage: { messageVersion: 1, buttons } (linha 33401)

buttons: buttons (linha 33401)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
33341: se (!q)
33350: se (!serie)
33382: se (serie.poster)
````

**Local:** [index.js:33336](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:33336>) até linha 33408.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'gvserie':
  case 'gameverseserie':
  case 'superserie':
  case 'superflixserie':
  try {
    if (!q) {
      return reply(
        `📺 *GAMEVERSE SÉRIES*\n\n` +
        `Por favor, informe o nome da série que deseja buscar.\n\n` +
        `💡 *Exemplo:* ${prefix}${command} Stranger Things`
      );
    }
    await reply(`🔎 *Buscando série no Gameverse...*\n🍿 *"${q}"*`);
    const serie = await superflix.searchSeries(q);
    if (!serie) {
      return reply(`❌ Nenhuma série encontrada para: *${q}*`);
    }

    const caption = 
      `📺 *${serie.name}* (${serie.year})\n` +
      `━━━━━━━━━━━━━━━━━━━\n` +
      `⭐ *Nota:* ${serie.rating} / 10\n` +
      `📦 *Temporadas:* ${serie.seasonsCount} | *Episódios:* ${serie.episodesCount}\n` +
      `📅 *Estréia:* ${serie.firstAirDate}\n\n` +
      `📝 *Sinopse:*\n${serie.overview.length > 300 ? serie.overview.substring(0, 300) + '...' : serie.overview}\n\n` +
      `💡 *Assista a série no player Gameverse ou busque episódios com ${prefix}gvep ${serie.name} [temp] [ep]*`;

    const buttons = [
      {
        name: 'cta_url',
        buttonParamsJson: JSON.stringify({
          display_text: '📺 ASSISTIR SÉRIE HD',
          url: serie.defaultEpisodeUrl,
          merchant_url: serie.defaultEpisodeUrl
        })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🍿 EP 1 TEMPORADA 1', id: `${prefix}gvep ${serie.name} 1 1` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🍿 MENU STREAMING', id: `${prefix}menugv` })
      }
    ];

    if (serie.poster) {
      try {
        const media = await prepareWAMessageMedia({ image: { url: serie.poster }, mimetype: 'image/jpeg' }, { upload: nazu.waUploadToServer });
        return await sendInteractiveWithRetry(nazu, from, {
          interactiveMessage: {
            body: { text: caption },
            footer: { text: '📺 Gameverse • Séries em HD' },
            header: { title: '📺 GAMEVERSE SÉRIES', hasMediaAttachment: true, imageMessage: media.imageMessage },
            nativeFlowMessage: { messageVersion: 1, buttons }
          }
        }, { quoted: info });
      } catch (e) {}
    }

    await sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: caption },
        footer: { text: '📺 Gameverse • Séries em HD' },
        header: { title: '📺 GAMEVERSE SÉRIES', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      }
    }, { quoted: info });
  } catch (e) {
    console.error('Erro no gvserie:', e);
    await reply('❌ Ocorreu um erro ao buscar a série no Gameverse.');
  }
  break;
````

### Funções vinculadas

- [searchSeries — start/dados/src/funcs/superflix.js:90](../funcoes/F00753.md)
- [tmdbFetch — start/dados/src/funcs/superflix.js:30](../funcoes/F00751.md)
- [getApiKey — start/dados/src/funcs/superflix.js:16](../funcoes/F00749.md)
- [rotateApiKey — start/dados/src/funcs/superflix.js:20](../funcoes/F00750.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`serie.overview.substring`, `JSON.stringify`, `prepareWAMessageMedia`, `console.error`


# C0600 — !gvanime

---
**Comando(s):** `!gvanime` / `!gameverseanime` / `!superanime` / `!superflixanime`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:33416 — `reply`:

````javascript
reply(
        `🍿 *GAMEVERSE ANIMES*\n\n` +
        `Por favor, informe o nome do anime.\n\n` +
        `💡 *Exemplo:* ${prefix}${command} Naruto`
      )
````

Envio em index.js:33422 — `reply`:

````javascript
reply(`🔎 *Buscando animes no Gameverse...*\n🍿 *"${q}"*`)
````

Envio em index.js:33425 — `reply`:

````javascript
reply(`❌ Nenhum anime encontrado para: *${q}*`)
````

Envio em index.js:33453 — `sendInteractiveWithRetry`:

````javascript
sendInteractiveWithRetry(nazu, from, {
          interactiveMessage: {
            body: { text: caption },
            footer: { text: '🍿 Gameverse • Animes em HD' },
            header: { title: '🍿 GAMEVERSE ANIMES', hasMediaAttachment: true, imageMessage: media.imageMessage },
            nativeFlowMessage: { messageVersion: 1, buttons }
          }
        }, { quoted: info })
````

Envio em index.js:33464 — `sendInteractiveWithRetry`:

````javascript
sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: caption },
        footer: { text: '🍿 Gameverse • Animes em HD' },
        header: { title: '🍿 GAMEVERSE ANIMES', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      }
    }, { quoted: info })
````

Envio em index.js:33474 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao buscar o anime no Gameverse.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 33423:
````javascript
anime = await superflix.searchAnime(q)
````

Linha 33428:
````javascript
caption = 
      `🍿 *${anime.name}* (${anime.year})\n` +
      `━━━━━━━━━━━━━━━━━━━\n` +
      `⭐ *Nota:* ${anime.rating} / 10\n\n` +
      `📝 *Sinopse:*\n${anime.overview.length > 300 ? anime.overview.substring(0, 300) + '...' : anime.overview}\n\n` +
      `🍿 *Assista ao anime no player HD Gameverse!*`
````

Linha 33435:
````javascript
buttons = [
      {
        name: 'cta_url',
        buttonParamsJson: JSON.stringify({
          display_text: '🍿 ASSISTIR ANIME HD',
          url: anime.defaultEpisodeUrl,
          merchant_url: anime.defaultEpisodeUrl
        })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🍿 MENU STREAMING', id: `${prefix}menugv` })
      }
    ]
````

Linha 33452:
````javascript
media = await prepareWAMessageMedia({ image: { url: anime.poster }, mimetype: 'image/jpeg' }, { upload: nazu.waUploadToServer })
````



### Retorno de searchAnime — [start/dados/src/funcs/superflix.js:133](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/superflix.js:133>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 144:
````javascript
return {
    type: 'anime',
    id: item.id,
    name: item.name || item.original_name,
    overview: item.overview || 'Sinopse não disponível.',
    rating: item.vote_average ? item.vote_average.toFixed(1) : 'N/A',
    year,
    poster,
    superflixUrl: `${SUPERFLIX_BASE_URL}/serie/${item.id}`,
    defaultEpisodeUrl: `${SUPERFLIX_BASE_URL}/serie/${item.id}/1/1`
  };
````

Montagem dos retornos:

Linha 136:
````javascript
data = await tmdbFetch('/search/tv', { query })
````

Linha 140:
````javascript
item = data.results.find(i => i.genre_ids?.includes(16)) || data.results[0]
````

Linha 141:
````javascript
poster = item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : null
````

Linha 142:
````javascript
year = item.first_air_date ? item.first_air_date.split('-')[0] : 'N/A'
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
prepareWAMessageMedia({ image: { url: anime.poster }, mimetype: 'image/jpeg' }, { upload: nazu.waUploadToServer })

image: { url: anime.poster } (linha 33452)

sendInteractiveWithRetry(nazu, from, {
          interactiveMessage: {
            body: { text: caption },
            footer: { text: '🍿 Gameverse • Animes em HD' },
            header: { title: '🍿 GAMEVERSE ANIMES', hasMediaAttachment: true, imageMessage: media.imageMessage },
            nativeFlowMessage: { messageVersion: 1, buttons }
          }
        }, { quoted: info })

interactiveMessage: {
            body: { text: caption },
            footer: { text: '🍿 Gameverse • Animes em HD' },
            header: { title: '🍿 GAMEVERSE ANIMES', hasMediaAttachment: true, imageMessage: media.imageMessage },
            nativeFlowMessage: { messageVersion: 1, buttons }
          } (linha 33454)

nativeFlowMessage: { messageVersion: 1, buttons } (linha 33458)

buttons: buttons (linha 33458)

sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: caption },
        footer: { text: '🍿 Gameverse • Animes em HD' },
        header: { title: '🍿 GAMEVERSE ANIMES', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      }
    }, { quoted: info })

interactiveMessage: {
        body: { text: caption },
        footer: { text: '🍿 Gameverse • Animes em HD' },
        header: { title: '🍿 GAMEVERSE ANIMES', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      } (linha 33465)

nativeFlowMessage: { messageVersion: 1, buttons } (linha 33469)

buttons: buttons (linha 33469)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
33415: se (!q)
33424: se (!anime)
33450: se (anime.poster)
````

**Local:** [index.js:33410](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:33410>) até linha 33476.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'gvanime':
  case 'gameverseanime':
  case 'superanime':
  case 'superflixanime':
  try {
    if (!q) {
      return reply(
        `🍿 *GAMEVERSE ANIMES*\n\n` +
        `Por favor, informe o nome do anime.\n\n` +
        `💡 *Exemplo:* ${prefix}${command} Naruto`
      );
    }
    await reply(`🔎 *Buscando animes no Gameverse...*\n🍿 *"${q}"*`);
    const anime = await superflix.searchAnime(q);
    if (!anime) {
      return reply(`❌ Nenhum anime encontrado para: *${q}*`);
    }

    const caption = 
      `🍿 *${anime.name}* (${anime.year})\n` +
      `━━━━━━━━━━━━━━━━━━━\n` +
      `⭐ *Nota:* ${anime.rating} / 10\n\n` +
      `📝 *Sinopse:*\n${anime.overview.length > 300 ? anime.overview.substring(0, 300) + '...' : anime.overview}\n\n` +
      `🍿 *Assista ao anime no player HD Gameverse!*`;

    const buttons = [
      {
        name: 'cta_url',
        buttonParamsJson: JSON.stringify({
          display_text: '🍿 ASSISTIR ANIME HD',
          url: anime.defaultEpisodeUrl,
          merchant_url: anime.defaultEpisodeUrl
        })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🍿 MENU STREAMING', id: `${prefix}menugv` })
      }
    ];

    if (anime.poster) {
      try {
        const media = await prepareWAMessageMedia({ image: { url: anime.poster }, mimetype: 'image/jpeg' }, { upload: nazu.waUploadToServer });
        return await sendInteractiveWithRetry(nazu, from, {
          interactiveMessage: {
            body: { text: caption },
            footer: { text: '🍿 Gameverse • Animes em HD' },
            header: { title: '🍿 GAMEVERSE ANIMES', hasMediaAttachment: true, imageMessage: media.imageMessage },
            nativeFlowMessage: { messageVersion: 1, buttons }
          }
        }, { quoted: info });
      } catch (e) {}
    }

    await sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: caption },
        footer: { text: '🍿 Gameverse • Animes em HD' },
        header: { title: '🍿 GAMEVERSE ANIMES', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      }
    }, { quoted: info });
  } catch (e) {
    console.error('Erro no gvanime:', e);
    await reply('❌ Ocorreu um erro ao buscar o anime no Gameverse.');
  }
  break;
````

### Funções vinculadas

- [searchAnime — start/dados/src/funcs/superflix.js:133](../funcoes/F00754.md)
- [tmdbFetch — start/dados/src/funcs/superflix.js:30](../funcoes/F00751.md)
- [getApiKey — start/dados/src/funcs/superflix.js:16](../funcoes/F00749.md)
- [rotateApiKey — start/dados/src/funcs/superflix.js:20](../funcoes/F00750.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`anime.overview.substring`, `JSON.stringify`, `prepareWAMessageMedia`, `console.error`
