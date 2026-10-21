# Catálogo — C0301 a C0350

Parte do inventário estático. Consulte README e REGRAS-GLOBAIS antes de interpretar permissões e condições.

# C0301 — !menubn

---
**Comando(s):** `!menubn` / `!menubrincadeira` / `!menubrincadeiras` / `!gamemenu`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:21929 — `sendMenuWithMedia`:

````javascript
sendMenuWithMedia('brincadeiras', async () => menuContent)
````

Envio em index.js:21932 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao carregar o menu de brincadeiras")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 21927:
````javascript
customDesign = getMenuDesignWithDefaults(nomebot, pushname)
````

Linha 21928:
````javascript
menuContent = await menubn(prefix, nomebot, pushname, isModoLite, customDesign)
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

### Retorno de menubn — [start/dados/src/menus/menubn.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menubn.js:1>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 406:
````javascript
return menuContent;
````

Montagem dos retornos:

Linha 19:
````javascript
formattedHeader = header.replace(/#user#/g, userName)
````

Linha 20:
````javascript
menuContent = `${formattedHeader}

${menuTopBorder}${separatorIcon} *📚 INÍCIO*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}tutorial
${bottomBorder}


${menuTopBorder}${separatorIcon} *${gamesMenuTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}tictactoe @user
${middleBorder}${menuItemIcon}${prefix}connect4 @user
${middleBorder}${menuItemIcon}${prefix}uno criar
${middleBorder}${menuItemIcon}${prefix}uno entrar
${middleBorder}${menuItemIcon}${prefix}uno jogar <n°>
${middleBorder}${menuItemIcon}${prefix}uno cancelar
${middleBorder}${menuItemIcon}${prefix}memoria
${middleBorder}${menuItemIcon}${prefix}memoria ranking
${middleBorder}${menuItemIcon}${prefix}wordle
${middleBorder}${menuItemIcon}${prefix}quiz <categoria>
${middleBorder}${menuItemIcon}${prefix}forca
${middleBorder}${menuItemIcon}${prefix}digitar @usuario
${middleBorder}${menuItemIcon}${prefix}batalhanaval @usuario
${middleBorder}${menuItemIcon}${prefix}stop
${middleBorder}${menuItemIcon}${prefix}anagrama
${middleBorder}${menuItemIcon}${prefix}dueloquiz @usuario [número]
${middleBorder}${menuItemIcon}${prefix}cacapalavras [dificuldade]
${middleBorder}${menuItemIcon}${prefix}jogodavelha
${middleBorder}${menuItemIcon}${prefix}eununca
${middleBorder}${menuItemIcon}${prefix}caraoucoroa [cara/coroa]
${middleBorder}${menuItemIcon}${prefix}vab
${middleBorder}${menuItemIcon}${prefix}chance
${middleBorder}${menuItemIcon}${prefix}quando
${middleBorder}${menuItemIcon}${prefix}sorte
${middleBorder}${menuItemIcon}${prefix}casal
${middleBorder}${menuItemIcon}${prefix}shipo
${middleBorder}${menuItemIcon}${prefix}sn
${middleBorder}${menuItemIcon}${prefix}ppt${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}suicidio`}
${bottomBorder}

${menuTopBorder}${separatorIcon} *${phrasesMenuTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}conselho
${middleBorder}${menuItemIcon}${prefix}conselhobiblico
${middleBorder}${menuItemIcon}${prefix}cantada
${middleBorder}${menuItemIcon}${prefix}piada
${middleBorder}${menuItemIcon}${prefix}charada
${middleBorder}${menuItemIcon}${prefix}motivacional
${middleBorder}${menuItemIcon}${prefix}elogio
${middleBorder}${menuItemIcon}${prefix}reflexao
${middleBorder}${menuItemIcon}${prefix}fato
${bottomBorder}

${menuTopBorder}${separatorIcon} *${interactionsMenuTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}chute
${middleBorder}${menuItemIcon}${prefix}chutar
${middleBorder}${menuItemIcon}${prefix}tapa
${middleBorder}${menuItemIcon}${prefix}soco
${middleBorder}${menuItemIcon}${prefix}socar
${middleBorder}${menuItemIcon}${prefix}explodir
${middleBorder}${menuItemIcon}${prefix}abraco
${middleBorder}${menuItemIcon}${prefix}abracar
${middleBorder}${menuItemIcon}${prefix}morder
${middleBorder}${menuItemIcon}${prefix}mordida
${middleBorder}${menuItemIcon}${prefix}lamber
${middleBorder}${menuItemIcon}${prefix}lambida
${middleBorder}${menuItemIcon}${prefix}beijo
${middleBorder}${menuItemIcon}${prefix}beijar
${middleBorder}${menuItemIcon}${prefix}mata
${middleBorder}${menuItemIcon}${prefix}matar
${middleBorder}${menuItemIcon}${prefix}cafune
${bottomBorder}
`
````

Linha 95:
````javascript
menuContent += `
${menuTopBorder}${separatorIcon} *${hotInteractionsMenuTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}surubao
${middleBorder}${menuItemIcon}${prefix}sexo
${middleBorder}${menuItemIcon}${prefix}beijob
${middleBorder}${menuItemIcon}${prefix}beijarb
${middleBorder}${menuItemIcon}${prefix}tapar
${middleBorder}${menuItemIcon}${prefix}goza
${middleBorder}${menuItemIcon}${prefix}gozar
${middleBorder}${menuItemIcon}${prefix}mamar
${middleBorder}${menuItemIcon}${prefix}mamada
${bottomBorder}
`
````

Linha 110:
````javascript
menuContent += `
${menuTopBorder}${separatorIcon} *${maleFunMenuTitle}*
${middleBorder}
${isLiteMode ? '' : `${middleBorder}${menuItemIcon}${prefix}gay\n`}${middleBorder}${menuItemIcon}${prefix}burro
${middleBorder}${menuItemIcon}${prefix}inteligente
${middleBorder}${menuItemIcon}${prefix}otaku
${middleBorder}${menuItemIcon}${prefix}fiel
${middleBorder}${menuItemIcon}${prefix}infiel${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}corno`}
${middleBorder}${menuItemIcon}${prefix}gado
${middleBorder}${menuItemIcon}${prefix}gostoso
${middleBorder}${menuItemIcon}${prefix}feio
${middleBorder}${menuItemIcon}${prefix}rico
${middleBorder}${menuItemIcon}${prefix}pobre${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}pirocudo${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}nazista`}${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}ladrao`}`}
${middleBorder}${menuItemIcon}${prefix}safado
${middleBorder}${menuItemIcon}${prefix}vesgo

${menuTopBorder}${separatorIcon} *${relationshipMenuTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}brincadeira
${middleBorder}${menuItemIcon}${prefix}namoro
${middleBorder}${menuItemIcon}${prefix}casamento
${middleBorder}${menuItemIcon}${prefix}relacionamento
${middleBorder}${menuItemIcon}${prefix}terminar
${middleBorder}${menuItemIcon}${prefix}trair
${middleBorder}${menuItemIcon}${prefix}historicotraicao
${bottomBorder}
${middleBorder}${menuItemIcon}${prefix}bebado${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}machista${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}homofobico${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}racista`}`}`}
${middleBorder}${menuItemIcon}${prefix}chato
${middleBorder}${menuItemIcon}${prefix}sortudo
${middleBorder}${menuItemIcon}${prefix}azarado
${middleBorder}${menuItemIcon}${prefix}forte
${middleBorder}${menuItemIcon}${prefix}fraco
${middleBorder}${menuItemIcon}${prefix}pegador
${middleBorder}${menuItemIcon}${prefix}otario
${middleBorder}${menuItemIcon}${prefix}macho
${middleBorder}${menuItemIcon}${prefix}bobo
${middleBorder}${menuItemIcon}${prefix}nerd
${middleBorder}${menuItemIcon}${prefix}preguicoso
${middleBorder}${menuItemIcon}${prefix}trabalhador
${middleBorder}${menuItemIcon}${prefix}brabo
${middleBorder}${menuItemIcon}${prefix}lindo
${middleBorder}${menuItemIcon}${prefix}malandro
${middleBorder}${menuItemIcon}${prefix}simpatico
${middleBorder}${menuItemIcon}${prefix}engracado
${middleBorder}${menuItemIcon}${prefix}charmoso
${middleBorder}${menuItemIcon}${prefix}misterioso
${middleBorder}${menuItemIcon}${prefix}carinhoso
${middleBorder}${menuItemIcon}${prefix}desumilde
${middleBorder}${menuItemIcon}${prefix}humilde
${middleBorder}${menuItemIcon}${prefix}ciumento
${middleBorder}${menuItemIcon}${prefix}corajoso
${middleBorder}${menuItemIcon}${prefix}covarde
${middleBorder}${menuItemIcon}${prefix}esperto${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}talarico`}
${middleBorder}${menuItemIcon}${prefix}chorao
${middleBorder}${menuItemIcon}${prefix}brincalhao${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}bolsonarista${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}petista${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}comunista${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}lulista${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}traidor${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}bandido${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}cachorro${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}vagabundo${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}pilantra`}`}`}`}`}`}`}`}`}
${middleBorder}${menuItemIcon}${prefix}mito
${middleBorder}${menuItemIcon}${prefix}padrao
${middleBorder}${menuItemIcon}${prefix}comedia${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}psicopata`}
${middleBorder}${menuItemIcon}${prefix}fortao
${middleBorder}${menuItemIcon}${prefix}global
${middleBorder}${menuItemIcon}${prefix}humilde
${middleBorder}${menuItemIcon}${prefix}independente
${middleBorder}${menuItemIcon}${prefix}infantil
${middleBorder}${menuItemIcon}${prefix}inseguro
${middleBorder}${menuItemIcon}${prefix}introvertido
${middleBorder}${menuItemIcon}${prefix}irresponsavel
${middleBorder}${menuItemIcon}${prefix}lider
${middleBorder}${menuItemIcon}${prefix}liberal
${middleBorder}${menuItemIcon}${prefix}local
${middleBorder}${menuItemIcon}${prefix}maduro
${middleBorder}${menuItemIcon}${prefix}magrelo
${middleBorder}${menuItemIcon}${prefix}malandro
${middleBorder}${menuItemIcon}${prefix}misterioso
${middleBorder}${menuItemIcon}${prefix}mito
${middleBorder}${menuItemIcon}${prefix}moderno
${middleBorder}${menuItemIcon}${prefix}nerd
${middleBorder}${menuItemIcon}${prefix}nervoso
${middleBorder}${menuItemIcon}${prefix}offline
${middleBorder}${menuItemIcon}${prefix}online
${middleBorder}${menuItemIcon}${prefix}otimista
${middleBorder}${menuItemIcon}${prefix}padrao
${middleBorder}${menuItemIcon}${prefix}patriotico
${middleBorder}${menuItemIcon}${prefix}pessimista
${middleBorder}${menuItemIcon}${prefix}pratico
${middleBorder}${menuItemIcon}${prefix}programador
${middleBorder}${menuItemIcon}${prefix}rainha
${middleBorder}${menuItemIcon}${prefix}realista
${middleBorder}${menuItemIcon}${prefix}religioso
${middleBorder}${menuItemIcon}${prefix}responsavel
${middleBorder}${menuItemIcon}${prefix}romantico
${middleBorder}${menuItemIcon}${prefix}rural
${middleBorder}${menuItemIcon}${prefix}saudavel
${middleBorder}${menuItemIcon}${prefix}seguidor
${middleBorder}${menuItemIcon}${prefix}serio
${middleBorder}${menuItemIcon}${prefix}social
${middleBorder}${menuItemIcon}${prefix}solitario
${middleBorder}${menuItemIcon}${prefix}sonhador
${middleBorder}${menuItemIcon}${prefix}sorte
${middleBorder}${menuItemIcon}${prefix}supersticioso
${middleBorder}${menuItemIcon}${prefix}tecnologico
${middleBorder}${menuItemIcon}${prefix}tradicional
${middleBorder}${menuItemIcon}${prefix}urbano
${middleBorder}${menuItemIcon}${prefix}viajante
${middleBorder}${menuItemIcon}${prefix}visionario
${middleBorder}${menuItemIcon}${prefix}zueiro
${middleBorder}${menuItemIcon}${prefix}billionario
${middleBorder}${menuItemIcon}${prefix}gamer
${middleBorder}${menuItemIcon}${prefix}programador
${middleBorder}${menuItemIcon}${prefix}visionario
${middleBorder}${menuItemIcon}${prefix}billionario
${middleBorder}${menuItemIcon}${prefix}poderoso
${middleBorder}${menuItemIcon}${prefix}vencedor
${middleBorder}${menuItemIcon}${prefix}senhor
${bottomBorder}

${menuTopBorder}${separatorIcon} *${femaleFunMenuTitle}*
${middleBorder}
${isLiteMode ? '' : `${middleBorder}${menuItemIcon}${prefix}lesbica\n`}${middleBorder}${menuItemIcon}${prefix}burra
${middleBorder}${menuItemIcon}${prefix}inteligente
${middleBorder}${menuItemIcon}${prefix}otaku
${middleBorder}${menuItemIcon}${prefix}fiel
${middleBorder}${menuItemIcon}${prefix}infiel${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}corna`}
${middleBorder}${menuItemIcon}${prefix}gada
${middleBorder}${menuItemIcon}${prefix}gostosa
${middleBorder}${menuItemIcon}${prefix}feia
${middleBorder}${menuItemIcon}${prefix}rica
${middleBorder}${menuItemIcon}${prefix}pobre${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}bucetuda${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}nazista${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}ladra`}`}`}
${middleBorder}${menuItemIcon}${prefix}safada
${middleBorder}${menuItemIcon}${prefix}vesga
${middleBorder}${menuItemIcon}${prefix}bebada${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}machista${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}homofobica${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}racista`}`}`}
${middleBorder}${menuItemIcon}${prefix}chata
${middleBorder}${menuItemIcon}${prefix}sortuda
${middleBorder}${menuItemIcon}${prefix}azarada
${middleBorder}${menuItemIcon}${prefix}forte
${middleBorder}${menuItemIcon}${prefix}fraca
${middleBorder}${menuItemIcon}${prefix}pegadora
${middleBorder}${menuItemIcon}${prefix}otaria
${middleBorder}${menuItemIcon}${prefix}boba
${middleBorder}${menuItemIcon}${prefix}nerd
${middleBorder}${menuItemIcon}${prefix}preguicosa
${middleBorder}${menuItemIcon}${prefix}trabalhadora
${middleBorder}${menuItemIcon}${prefix}braba
${middleBorder}${menuItemIcon}${prefix}linda
${middleBorder}${menuItemIcon}${prefix}malandra
${middleBorder}${menuItemIcon}${prefix}simpatica
${middleBorder}${menuItemIcon}${prefix}engracada
${middleBorder}${menuItemIcon}${prefix}charmosa
${middleBorder}${menuItemIcon}${prefix}misteriosa
${middleBorder}${menuItemIcon}${prefix}carinhosa
${middleBorder}${menuItemIcon}${prefix}desumilde
${middleBorder}${menuItemIcon}${prefix}humilde
${middleBorder}${menuItemIcon}${prefix}ciumenta
${middleBorder}${menuItemIcon}${prefix}corajosa
${middleBorder}${menuItemIcon}${prefix}covarde
${middleBorder}${menuItemIcon}${prefix}esperta${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}talarica`}
${middleBorder}${menuItemIcon}${prefix}chorona
${middleBorder}${menuItemIcon}${prefix}brincalhona${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}bolsonarista${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}petista${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}comunista${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}lulista${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}traidora${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}bandida${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}cachorra${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}vagabunda${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}pilantra`}`}`}`}`}`}`}`}`}
${middleBorder}${menuItemIcon}${prefix}mito
${middleBorder}${menuItemIcon}${prefix}padrao
${middleBorder}${menuItemIcon}${prefix}comedia${isLiteMode ? '' : `\n${middleBorder}${menuItemIcon}${prefix}psicopata`}
${middleBorder}${menuItemIcon}${prefix}ateia
${middleBorder}${menuItemIcon}${prefix}aventureira
${middleBorder}${menuItemIcon}${prefix}bagunceira
${middleBorder}${menuItemIcon}${prefix}calma
${middleBorder}${menuItemIcon}${prefix}caseira
${middleBorder}${menuItemIcon}${prefix}cetica
${middleBorder}${menuItemIcon}${prefix}confiante
${middleBorder}${menuItemIcon}${prefix}conservadora
${middleBorder}${menuItemIcon}${prefix}cosmopolita
${middleBorder}${menuItemIcon}${prefix}covarde
${middleBorder}${menuItemIcon}${prefix}criativa
${middleBorder}${menuItemIcon}${prefix}dependente
${middleBorder}${menuItemIcon}${prefix}desumilde
${middleBorder}${menuItemIcon}${prefix}digital
${middleBorder}${menuItemIcon}${prefix}dorminhoca
${middleBorder}${menuItemIcon}${prefix}doente
${middleBorder}${menuItemIcon}${prefix}economica
${middleBorder}${menuItemIcon}${prefix}engracada
${middleBorder}${menuItemIcon}${prefix}esperta
${middleBorder}${menuItemIcon}${prefix}estudiosa
${middleBorder}${menuItemIcon}${prefix}extrovertida
${middleBorder}${menuItemIcon}${prefix}fofoqueira
${middleBorder}${menuItemIcon}${prefix}fortona
${middleBorder}${menuItemIcon}${prefix}fraca
${middleBorder}${menuItemIcon}${prefix}gastadora
${middleBorder}${menuItemIcon}${prefix}global
${middleBorder}${menuItemIcon}${prefix}humilde
${middleBorder}${menuItemIcon}${prefix}independente
${middleBorder}${menuItemIcon}${prefix}infantil
${middleBorder}${menuItemIcon}${prefix}insegura
${middleBorder}${menuItemIcon}${prefix}introvertida
${middleBorder}${menuItemIcon}${prefix}irresponsavel
${middleBorder}${menuItemIcon}${prefix}lider
${middleBorder}${menuItemIcon}${prefix}liberal
${middleBorder}${menuItemIcon}${prefix}local
${middleBorder}${menuItemIcon}${prefix}madura
${middleBorder}${menuItemIcon}${prefix}magrela
${middleBorder}${menuItemIcon}${prefix}misteriosa
${middleBorder}${menuItemIcon}${prefix}mito
${middleBorder}${menuItemIcon}${prefix}moderna
${middleBorder}${menuItemIcon}${prefix}nervosa
${middleBorder}${menuItemIcon}${prefix}offline
${middleBorder}${menuItemIcon}${prefix}online
${middleBorder}${menuItemIcon}${prefix}otimista
${middleBorder}${menuItemIcon}${prefix}padrao
${middleBorder}${menuItemIcon}${prefix}patriotica
${middleBorder}${menuItemIcon}${prefix}pessimista
${middleBorder}${menuItemIcon}${prefix}pratica
${middleBorder}${menuItemIcon}${prefix}programadora
${middleBorder}${menuItemIcon}${prefix}rainha
${middleBorder}${menuItemIcon}${prefix}realista
${middleBorder}${menuItemIcon}${prefix}religiosa
${middleBorder}${menuItemIcon}${prefix}romantica
${middleBorder}${menuItemIcon}${prefix}rural
${middleBorder}${menuItemIcon}${prefix}saudavel
${middleBorder}${menuItemIcon}${prefix}sedentaria
${middleBorder}${menuItemIcon}${prefix}seguidora
${middleBorder}${menuItemIcon}${prefix}seria
${middleBorder}${menuItemIcon}${prefix}simpatica
${middleBorder}${menuItemIcon}${prefix}social
${middleBorder}${menuItemIcon}${prefix}solitaria
${middleBorder}${menuItemIcon}${prefix}sonhadora
${middleBorder}${menuItemIcon}${prefix}sorte
${middleBorder}${menuItemIcon}${prefix}supersticiosa
${middleBorder}${menuItemIcon}${prefix}tecnologica
${middleBorder}${menuItemIcon}${prefix}tradicional
${middleBorder}${menuItemIcon}${prefix}urbana
${middleBorder}${menuItemIcon}${prefix}vencedora
${middleBorder}${menuItemIcon}${prefix}viajante
${middleBorder}${menuItemIcon}${prefix}visionaria
${middleBorder}${menuItemIcon}${prefix}zueira
${middleBorder}${menuItemIcon}${prefix}bilionaria
${middleBorder}${menuItemIcon}${prefix}gamer
${middleBorder}${menuItemIcon}${prefix}programadora
${middleBorder}${menuItemIcon}${prefix}visionaria
${middleBorder}${menuItemIcon}${prefix}bilionaria
${middleBorder}${menuItemIcon}${prefix}poderosa
${middleBorder}${menuItemIcon}${prefix}vencedora
${middleBorder}${menuItemIcon}${prefix}senhora
${bottomBorder}

${menuTopBorder}${separatorIcon} *${maleRanksMenuTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}rankgay
${middleBorder}${menuItemIcon}${prefix}rankburro
${middleBorder}${menuItemIcon}${prefix}rankinteligente
${middleBorder}${menuItemIcon}${prefix}rankotaku
${middleBorder}${menuItemIcon}${prefix}rankfiel
${middleBorder}${menuItemIcon}${prefix}rankinfiel
${middleBorder}${menuItemIcon}${prefix}rankcorno
${middleBorder}${menuItemIcon}${prefix}rankgado
${middleBorder}${menuItemIcon}${prefix}rankgostoso
${middleBorder}${menuItemIcon}${prefix}rankrico
${middleBorder}${menuItemIcon}${prefix}rankpobre
${middleBorder}${menuItemIcon}${prefix}rankforte
${middleBorder}${menuItemIcon}${prefix}rankpegador
${middleBorder}${menuItemIcon}${prefix}rankmacho
${middleBorder}${menuItemIcon}${prefix}ranknerd
${middleBorder}${menuItemIcon}${prefix}ranktrabalhador
${middleBorder}${menuItemIcon}${prefix}rankbrabo
${middleBorder}${menuItemIcon}${prefix}ranklindo
${middleBorder}${menuItemIcon}${prefix}rankmalandro
${middleBorder}${menuItemIcon}${prefix}rankengracado
${middleBorder}${menuItemIcon}${prefix}rankcharmoso
${middleBorder}${menuItemIcon}${prefix}rankvisionario
${middleBorder}${menuItemIcon}${prefix}rankpoderoso
${middleBorder}${menuItemIcon}${prefix}rankvencedor
${bottomBorder}

${menuTopBorder}${separatorIcon} *${femaleRanksMenuTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}ranklesbica
${middleBorder}${menuItemIcon}${prefix}rankburra
${middleBorder}${menuItemIcon}${prefix}rankinteligente
${middleBorder}${menuItemIcon}${prefix}rankotaku
${middleBorder}${menuItemIcon}${prefix}rankfiel
${middleBorder}${menuItemIcon}${prefix}rankinfiel
${middleBorder}${menuItemIcon}${prefix}rankcorna
${middleBorder}${menuItemIcon}${prefix}rankgada
${middleBorder}${menuItemIcon}${prefix}rankgostosa
${middleBorder}${menuItemIcon}${prefix}rankrica
${middleBorder}${menuItemIcon}${prefix}rankpobre
${middleBorder}${menuItemIcon}${prefix}rankforte
${middleBorder}${menuItemIcon}${prefix}rankpegadora
${middleBorder}${menuItemIcon}${prefix}ranknerd
${middleBorder}${menuItemIcon}${prefix}ranktrabalhadora
${middleBorder}${menuItemIcon}${prefix}rankbraba
${middleBorder}${menuItemIcon}${prefix}ranklinda
${middleBorder}${menuItemIcon}${prefix}rankmalandra
${middleBorder}${menuItemIcon}${prefix}rankengracada
${middleBorder}${menuItemIcon}${prefix}rankcharmosa
${middleBorder}${menuItemIcon}${prefix}rankvisionaria
${middleBorder}${menuItemIcon}${prefix}rankpoderosa
${middleBorder}${menuItemIcon}${prefix}rankvencedora
${bottomBorder}
`
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendMenuWithMedia('brincadeiras', async () => menuContent)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Valores/expressões de tempo, custo e recompensa:

````javascript
21927: customDesign = getMenuDesignWithDefaults(nomebot, pushname)
````

**Local:** [index.js:21922](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:21922>) até linha 21934.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'menubn':
      case 'menubrincadeira':
      case 'menubrincadeiras':
      case 'gamemenu':
        try {
          const customDesign = getMenuDesignWithDefaults(nomebot, pushname);
          let menuContent = await menubn(prefix, nomebot, pushname, isModoLite, customDesign);
          await sendMenuWithMedia('brincadeiras', async () => menuContent);
        } catch (error) {
          console.error('Erro ao enviar menu de brincadeiras:', error);
          await reply("❌ Ocorreu um erro ao carregar o menu de brincadeiras");
        }
        break;
````

### Funções vinculadas

- [getMenuDesignWithDefaults — start/dados/src/utils/database.js:2811](../funcoes/F01340.md)
- [menubn — start/dados/src/menus/menubn.js:1](../funcoes/F01699.md)
- [loadMenuDesign — start/dados/src/utils/database.js:2771](../funcoes/F01338.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0302 — !menudown

---
**Comando(s):** `!menudown` / `!menudownload` / `!menudownloads` / `!downmenu` / `!downloadmenu`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:21941 — `sendMenuWithMedia`:

````javascript
sendMenuWithMedia('downloads', menudown)
````

Envio em index.js:21944 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao carregar o menu de downloads")
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendMenuWithMedia('downloads', menudown)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:21935](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:21935>) até linha 21946.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'menudown':
      case 'menudownload':
      case 'menudownloads':
      case 'downmenu':
      case 'downloadmenu':
        try {
          await sendMenuWithMedia('downloads', menudown);
        } catch (error) {
          console.error('Erro ao enviar menu de downloads:', error);
          await reply("❌ Ocorreu um erro ao carregar o menu de downloads");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0303 — !ferramentas

---
**Comando(s):** `!ferramentas` / `!menuferramentas` / `!menuferramenta` / `!toolsmenu` / `!tools`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:21953 — `sendMenuWithMedia`:

````javascript
sendMenuWithMedia('ferramentas', menuFerramentas)
````

Envio em index.js:21956 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao carregar o menu de ferramentas")
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendMenuWithMedia('ferramentas', menuFerramentas)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:21947](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:21947>) até linha 21958.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ferramentas':
      case 'menuferramentas':
      case 'menuferramenta':
      case 'toolsmenu':
      case 'tools':
        try {
          await sendMenuWithMedia('ferramentas', menuFerramentas);
        } catch (error) {
          console.error('Erro ao enviar menu de ferramentas:', error);
          await reply("❌ Ocorreu um erro ao carregar o menu de ferramentas");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0304 — !menupokemon

---
**Comando(s):** `!menupokemon` / `!menupoke` / `!pokemonmenu` / `!menupk` / `!pkmenu` / `!pokemenu` / `!pkhelp` / `!pkajuda`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:21968 — `sendMenuWithMedia`:

````javascript
sendMenuWithMedia('pokemon', menuPokemon)
````

Envio em index.js:21971 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao carregar o menu Pokémon")
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendMenuWithMedia('pokemon', menuPokemon)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:21959](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:21959>) até linha 21973.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'menupokemon':
      case 'menupoke':
      case 'pokemonmenu':
      case 'menupk':
      case 'pkmenu':
      case 'pokemenu':
      case 'pkhelp':
      case 'pkajuda':
        try {
          await sendMenuWithMedia('pokemon', menuPokemon);
        } catch (error) {
          console.error('Erro ao enviar menu Pokémon:', error);
          await reply("❌ Ocorreu um erro ao carregar o menu Pokémon");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0305 — !menuadm

---
**Comando(s):** `!menuadm` / `!menuadmin` / `!menuadmins` / `!admmenu`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:21979 — `sendMenuWithMedia`:

````javascript
sendMenuWithMedia('admin', menuadm)
````

Envio em index.js:21982 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao carregar o menu de administração")
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendMenuWithMedia('admin', menuadm)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:21974](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:21974>) até linha 21984.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'menuadm':
      case 'menuadmin':
      case 'menuadmins':
      case 'admmenu':
        try {
          await sendMenuWithMedia('admin', menuadm);
        } catch (error) {
          console.error('Erro ao enviar menu de administração:', error);
          await reply("❌ Ocorreu um erro ao carregar o menu de administração");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0306 — !menumembros

---
**Comando(s):** `!menumembros` / `!menumemb` / `!menugeral` / `!membmenu` / `!membermenu`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:21991 — `sendMenuWithMedia`:

````javascript
sendMenuWithMedia('membros', menuMembros)
````

Envio em index.js:21994 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao carregar o menu de membros")
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendMenuWithMedia('membros', menuMembros)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:21985](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:21985>) até linha 21996.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'menumembros':
      case 'menumemb':
      case 'menugeral':
      case 'membmenu':
      case 'membermenu':
        try {
          await sendMenuWithMedia('membros', menuMembros);
        } catch (error) {
          console.error('Erro ao enviar menu de membros:', error);
          await reply("❌ Ocorreu um erro ao carregar o menu de membros");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0307 — !configcmdnotfound

---
**Comando(s):** `!configcmdnotfound` / `!setcmdmsg`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````


**Resposta:**

Envio em index.js:21999 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:22005 — `reply`:

````javascript
reply(`📝 *Uso do ${prefix}configcmdnotfound:*\n\n` +
            `• ${prefix}configcmdnotfound activate - Ativar mensagens de comando não encontrado\n` +
            `• ${prefix}configcmdnotfound deactivate - Desativar mensagens de comando não encontrado\n` +
            `• ${prefix}configcmdnotfound set <mensagem> - Definir mensagem personalizada\n` +
            `• ${prefix}configcmdnotfound style <estilo> - Definir estilo (friendly, formal, casual, emoji)\n` +
            `• ${prefix}configcmdnotfound preview - Pré-visualizar mensagem atual\n` +
            `• ${prefix}configcmdnotfound reset - Restaurar configurações padrão\n\n` +
            `📌 *Variáveis disponíveis:*\n` +
            `{command} - Comando digitado\n` +
            `{prefix} - Prefixo do bot\n` +
            `{user} - Usuário que digitou\n` +
            `{botName} - Nome do bot\n` +
            `{userName} - Nome do usuário`)
````

Envio em index.js:22024 — `reply`:

````javascript
reply('✅ Mensagens de comando não encontrados foram ativadas!')
````

Envio em index.js:22031 — `reply`:

````javascript
reply('✅ Mensagens de comando não encontrados foram desativadas!')
````

Envio em index.js:22038 — `reply`:

````javascript
reply('❌ Por favor, forneça uma mensagem personalizada.\n\nExemplo: ' +
                prefix + 'configcmdnotfound set O comando {command} não existe! Tente {prefix}menu')
````

Envio em index.js:22045 — `reply`:

````javascript
reply('❌ A mensagem contém problemas:\n\n• ' + validation.issues.join('\n• ') + '\n\nCorrija esses problemas e tente novamente.')
````

Envio em index.js:22050 — `reply`:

````javascript
reply('✅ Mensagem personalizada salva com sucesso!')
````

Envio em index.js:22053 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao salvar a mensagem. Tente novamente.')
````

Envio em index.js:22061 — `reply`:

````javascript
reply('❌ Estilo inválido! Estilos disponíveis: ' + validStyles.join(', '))
````

Envio em index.js:22066 — `reply`:

````javascript
reply(`✅ Estilo alterado para "${style}" com sucesso!`)
````

Envio em index.js:22083 — `reply`:

````javascript
reply(`🔍 *Pré-visualização da mensagem:*\n\n${previewMessage}\n\n✅ *Status da configuração:*\n• Ativado: ${cmdNotFoundConfig.enabled ? 'Sim' : 'Não'}\n• Estilo: ${cmdNotFoundConfig.style}\n• Última atualização: ${new Date(cmdNotFoundConfig.lastUpdated || Date.now()).toLocaleString('pt-BR')}`)
````

Envio em index.js:22099 — `reply`:

````javascript
reply('✅ Configurações de comando não encontradas restauradas para o padrão!')
````

Envio em index.js:22104 — `reply`:

````javascript
reply('❌ Subcomando inválido! Use ' + prefix + 'configcmdnotfound para ver a lista de comandos disponíveis.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 22001:
````javascript
cmdNotFoundConfig = loadCmdNotFoundConfig()
````

Linha 22036:
````javascript
newMessage = args.slice(1).join(' ')
````

Linha 22043:
````javascript
validation = validateMessageTemplate(newMessage)
````

Linha 22058:
````javascript
style = args[1]?.toLowerCase()
````

Linha 22059:
````javascript
validStyles = ['friendly', 'formal', 'casual', 'emoji']
````

Linha 22071:
````javascript
userName = pushname || getUserName(sender)
````

Linha 22072:
````javascript
previewMessage = formatMessageWithFallback(
              cmdNotFoundConfig.message,
              {
                command: 'exemplo',
                prefix: prefixo,
                user: sender,
                botName: nomebot,
                userName: userName
              },
              '❌ Comando não encontrado! Tente ' + prefixo + 'menu para ver todos os comandos disponíveis.'
            )
````



### Retorno de loadCmdNotFoundConfig — [start/dados/src/utils/database.js:537](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:537>)

### Retorno de saveCmdNotFoundConfig — [start/dados/src/utils/database.js:716](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:716>)

### Retorno de validateMessageTemplate — [start/dados/src/utils/database.js:748](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:748>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 750:
````javascript
return { valid: false, error: 'Mensagem inválida ou vazia' };
````

Linha 770:
````javascript
return {
    valid: issues.length === 0,
    issues: issues.length > 0 ? issues : null,
    variables: foundVariables
  };
````

Montagem dos retornos:

Linha 753:
````javascript
issues = []
````

Linha 762:
````javascript
foundVariables = template.match(/\{[^}]+\}/g) || []
````

### Retorno de getUserName — [start/dados/src/utils/helpers.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:451>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 452:
````javascript
return 'unknown';
````

### Retorno de formatMessageWithFallback — [start/dados/src/utils/database.js:777](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:777>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 782:
````javascript
return fallbackMessage;
````

Linha 792:
````javascript
return formattedMessage;
````

Linha 795:
````javascript
return fallbackMessage;
````

Montagem dos retornos:

Linha 785:
````javascript
formattedMessage = template
````

Linha 788:
````javascript
placeholder = `{${key}}`
````

Linha 789:
````javascript
formattedMessage = formattedMessage.replace(new RegExp(placeholder, 'g'), variables[key] || '')
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
21999: se (!isOwner)
22004: se (!subcommand)
22023: se (saveCmdNotFoundConfig(cmdNotFoundConfig, 'ativado'))
22030: se (saveCmdNotFoundConfig(cmdNotFoundConfig, 'desativado'))
22037: se (!newMessage)
22044: se (!validation.valid)
22049: se (saveCmdNotFoundConfig(cmdNotFoundConfig))
22060: se (!validStyles.includes(style))
22065: se (saveCmdNotFoundConfig(cmdNotFoundConfig, `estilo alterado para ${style}`))
22098: se (saveCmdNotFoundConfig(cmdNotFoundConfig, 'resetado para padrão'))
````
Barreiras locais de papel/contexto:

index.js:21999
````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````
Seletores internos (não confundir um estado interno com um comando digitável):

````javascript
[
  {
    "expression": "subcommand",
    "line": 22020,
    "cases": [
      "'activate'",
      "'deactivate'",
      "'set'",
      "'style'",
      "'preview'",
      "'reset'",
      "default"
    ]
  }
]
````

**Local:** [index.js:21997](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:21997>) até linha 22106.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'configcmdnotfound':
      case 'setcmdmsg':
        if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
        
        const cmdNotFoundConfig = loadCmdNotFoundConfig();
        const subcommand = args[0]?.toLowerCase();
        
        if (!subcommand) {
          return reply(`📝 *Uso do ${prefix}configcmdnotfound:*\n\n` +
            `• ${prefix}configcmdnotfound activate - Ativar mensagens de comando não encontrado\n` +
            `• ${prefix}configcmdnotfound deactivate - Desativar mensagens de comando não encontrado\n` +
            `• ${prefix}configcmdnotfound set <mensagem> - Definir mensagem personalizada\n` +
            `• ${prefix}configcmdnotfound style <estilo> - Definir estilo (friendly, formal, casual, emoji)\n` +
            `• ${prefix}configcmdnotfound preview - Pré-visualizar mensagem atual\n` +
            `• ${prefix}configcmdnotfound reset - Restaurar configurações padrão\n\n` +
            `📌 *Variáveis disponíveis:*\n` +
            `{command} - Comando digitado\n` +
            `{prefix} - Prefixo do bot\n` +
            `{user} - Usuário que digitou\n` +
            `{botName} - Nome do bot\n` +
            `{userName} - Nome do usuário`);
        }
        
        switch (subcommand) {
          case 'activate':
            cmdNotFoundConfig.enabled = true;
            if (saveCmdNotFoundConfig(cmdNotFoundConfig, 'ativado')) {
              reply('✅ Mensagens de comando não encontrados foram ativadas!');
            }
            break;
            
          case 'deactivate':
            cmdNotFoundConfig.enabled = false;
            if (saveCmdNotFoundConfig(cmdNotFoundConfig, 'desativado')) {
              reply('✅ Mensagens de comando não encontrados foram desativadas!');
            }
            break;
            
          case 'set':
            const newMessage = args.slice(1).join(' ');
            if (!newMessage) {
              return reply('❌ Por favor, forneça uma mensagem personalizada.\n\nExemplo: ' +
                prefix + 'configcmdnotfound set O comando {command} não existe! Tente {prefix}menu');
            }
            
            // Validate the message template
            const validation = validateMessageTemplate(newMessage);
            if (!validation.valid) {
              return reply('❌ A mensagem contém problemas:\n\n• ' + validation.issues.join('\n• ') + '\n\nCorrija esses problemas e tente novamente.');
            }
            
            cmdNotFoundConfig.message = newMessage;
            if (saveCmdNotFoundConfig(cmdNotFoundConfig)) {
              reply('✅ Mensagem personalizada salva com sucesso!');
              console.log(`🔧 Comando não encontrado: Mensagem alterada por ${pushname} (${sender})`);
            } else {
              reply('❌ Ocorreu um erro ao salvar a mensagem. Tente novamente.');
            }
            break;
            
          case 'style':
            const style = args[1]?.toLowerCase();
            const validStyles = ['friendly', 'formal', 'casual', 'emoji'];
            if (!validStyles.includes(style)) {
              return reply('❌ Estilo inválido! Estilos disponíveis: ' + validStyles.join(', '));
            }
            
            cmdNotFoundConfig.style = style;
            if (saveCmdNotFoundConfig(cmdNotFoundConfig, `estilo alterado para ${style}`)) {
              reply(`✅ Estilo alterado para "${style}" com sucesso!`);
            }
            break;
            
          case 'preview':
            const userName = pushname || getUserName(sender);
            const previewMessage = formatMessageWithFallback(
              cmdNotFoundConfig.message,
              {
                command: 'exemplo',
                prefix: prefixo,
                user: sender,
                botName: nomebot,
                userName: userName
              },
              '❌ Comando não encontrado! Tente ' + prefixo + 'menu para ver todos os comandos disponíveis.'
            );
            reply(`🔍 *Pré-visualização da mensagem:*\n\n${previewMessage}\n\n✅ *Status da configuração:*\n• Ativado: ${cmdNotFoundConfig.enabled ? 'Sim' : 'Não'}\n• Estilo: ${cmdNotFoundConfig.style}\n• Última atualização: ${new Date(cmdNotFoundConfig.lastUpdated || Date.now()).toLocaleString('pt-BR')}`);
            break;
            
          case 'reset':
            cmdNotFoundConfig.enabled = true;
            cmdNotFoundConfig.message = '❌ Comando não encontrado! Tente {prefix}menu para ver todos os comandos disponíveis.';
            cmdNotFoundConfig.style = 'friendly';
            cmdNotFoundConfig.variables = {
              command: '{command}',
              prefix: '{prefix}',
              user: '{user}',
              botName: '{botName}',
              userName: '{userName}'
            };
            
            if (saveCmdNotFoundConfig(cmdNotFoundConfig, 'resetado para padrão')) {
              reply('✅ Configurações de comando não encontradas restauradas para o padrão!');
            }
            break;
            
          default:
            reply('❌ Subcomando inválido! Use ' + prefix + 'configcmdnotfound para ver a lista de comandos disponíveis.');
        }
        break;
````

### Funções vinculadas

- [loadCmdNotFoundConfig — start/dados/src/utils/database.js:537](../funcoes/F01225.md)
- [saveCmdNotFoundConfig — start/dados/src/utils/database.js:716](../funcoes/F01235.md)
- [validateMessageTemplate — start/dados/src/utils/database.js:748](../funcoes/F01236.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [formatMessageWithFallback — start/dados/src/utils/database.js:777](../funcoes/F01237.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args[0]?.toLowerCase`, `args.slice(1).join`, `args.slice`, `validation.issues.join`, `console.log`, `args[1]?.toLowerCase`, `validStyles.includes`, `validStyles.join`, `new Date(cmdNotFoundConfig.lastUpdated || Date.now()).toLocaleString`, `Date.now`


# C0308 — !tutorial

---
**Comando(s):** `!tutorial` / `!guia` / `!ajuda`

**Permissão:** Somente dono.

````javascript
if (!isOwner) {
            await reply("⚠️ Este comando é exclusivo para o dono do bot.");
            return;
          }
````


**Resposta:**

Envio em index.js:22116 — `reply`:

````javascript
reply("⚠️ Este comando é exclusivo para o dono do bot.")
````

Envio em index.js:22699 — `reply`:

````javascript
reply(tutorialText)
````

Envio em index.js:22702 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao exibir o tutorial.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 22120:
````javascript
tutorialText = `📚 *TUTORIAL COMPLETO - ${nomebot}*

Bem-vindo ao guia completo de configuração e personalização! Vamos aprender passo a passo como aproveitar ao máximo seu bot.

━━━━━━━━━━━━━━━━━━━━
📋 *ÍNDICE*
━━━━━━━━━━━━━━━━━━━━

1️⃣ Configurações Básicas
2️⃣ Personalização Visual  
3️⃣ Sistema de Comandos
4️⃣ Automação e Respostas
5️⃣ Gerenciamento de Usuários
6️⃣ Sistema de Aluguel
7️⃣ Sub-Bots
8️⃣ Sistema VIP/Premium
9️⃣ Controle e Manutenção
🔟 Monitoramento e Análise
1️⃣1️⃣ Transmissões

━━━━━━━━━━━━━━━━━━━━
1️⃣ *CONFIGURAÇÕES BÁSICAS*
━━━━━━━━━━━━━━━━━━━━

🔹 *Alterando o Prefixo*
Use: ${prefix}prefixo <novo_prefixo>
Exemplo: ${prefix}prefixo .
• Define qual símbolo inicia os comandos
• Pode ser: ! . / # $ ou qualquer caractere

🔹 *Mensagem de Prefixo*
Use: ${prefix}msgprefix <mensagem>
Exemplo: ${prefix}msgprefix Use #prefixo# antes do comando!
• Mensagem mostrada quando esquecem o prefixo
• Use #prefixo# onde o prefixo deve aparecer
• Para desativar: ${prefix}msgprefix off

🔹 *Nome do Bot*
Use: ${prefix}nomebot <nome>
Exemplo: ${prefix}nomebot Gameverse
• Altera o nome exibido nos menus
• Use nomes curtos e memoráveis

🔹 *Nome do Dono*
Use: ${prefix}nomedono <nome>
Exemplo: ${prefix}nomedono João
• Seu nome nos créditos do bot

🔹 *Número do Dono*
Use: ${prefix}numerodono <número>
Exemplo: ${prefix}numerodono 5511999999999
• Formato: DDI + DDD + número
• Usado para permissões de dono

🔹 *Mensagem de Comando Não Encontrado*
Use: ${prefix}configcmdnotfound <ação>
Ações disponíveis:
• activate - Ativar mensagens personalizadas
• deactivate - Desativar mensagens
• set <texto> - Definir mensagem customizada
• style <estilo> - Mudar estilo (friendly/formal/casual/emoji)
• preview - Ver como ficará a mensagem
• reset - Restaurar configurações padrão

Variáveis disponíveis:
{command} - Comando digitado
{prefix} - Prefixo do bot
{user} - Usuário que digitou
{botName} - Nome do bot
{userName} - Nome do usuário

Exemplo: ${prefix}configcmdnotfound set ❌ {command} não existe! Veja: {prefix}menu

🔹 *Personalização de Grupos*
Use: ${prefix}personalizargrupo
• Ativa/desativa personalização por grupo
• Quando ativo, admins podem:
  - Mudar foto do menu do grupo
  - Personalizar nome do bot no grupo

━━━━━━━━━━━━━━━━━━━━
2️⃣ *PERSONALIZAÇÃO VISUAL*
━━━━━━━━━━━━━━━━━━━━

🎨 *Design do Menu*
Use: ${prefix}designmenu
• Mostra design atual

🔹 *Personalizando Elementos:*

• Borda Superior:
  ${prefix}setborda ╭━━━⊱ ⊰━━━╮

• Borda Inferior:
  ${prefix}setbordafim ╰━━━⊱ ⊰━━━╯

• Borda do Meio:
  ${prefix}setbordameio │

• Ícone de Itens:
  ${prefix}setitem ➤

• Separador:
  ${prefix}setseparador ❖

• Ícone de Título:
  ${prefix}settitulo ✦

• Cabeçalho Personalizado:
  ${prefix}setheader ╭━━━❖ Olá, #user# ❖━━━╮

🔄 *Resetar Design*
Use: ${prefix}resetdesign
• Volta ao design padrão

📸 *Mídia do Menu*

• Foto do Menu: ${prefix}fotomenu
  Responda uma imagem
  
• Vídeo do Menu: ${prefix}videomenu
  Responda um vídeo
  
• Áudio do Menu: ${prefix}audiomenu
  Responda um áudio
  Para remover: ${prefix}audiomenu off
  
• Foto do Bot (perfil): ${prefix}fotobot
  Responda uma imagem

📱 *"Ler Mais" nos Menus*
Use: ${prefix}lermais
• Ativa/desativa caracteres invisíveis no início do menu
• Quando ativo, WhatsApp mostra "Ler mais"
• Deixa os menus mais limpos na prévia

━━━━━━━━━━━━━━━━━━━━
3️⃣ *SISTEMA DE COMANDOS*
━━━━━━━━━━━━━━━━━━━━

✨ *Criar Comandos Personalizados*

🔹 *Comando de Texto:*
${prefix}addcmd <nome> | <resposta>
Exemplo: ${prefix}addcmd oi | Olá! Tudo bem?

🔹 *Comando com Mídia:*
${prefix}addcmdmidia <nome> | <legenda>
• Responda uma imagem/vídeo/áudio
Exemplo: ${prefix}addcmdmidia bemvindo | Seja bem-vindo!

🔹 *Gerenciar Comandos:*
• Listar: ${prefix}listcmd
• Deletar: ${prefix}delcmd <nome>
• Testar: ${prefix}testcmd <nome>
• Definir resposta: ${prefix}setcmdmsg (mesmo que configcmdnotfound)

🔀 *Sistema de Alias*
• Adicionar: ${prefix}addalias <comando_existente> | <novo_nome>
  Exemplo: ${prefix}addalias sticker | fig
• Listar: ${prefix}listalias
• Remover: ${prefix}delalias <alias>

🚫 *Limitar Comandos*
• Limitar: ${prefix}cmdlimitar <comando> <max_usos> <tempo_em_segundos>
  Exemplo: ${prefix}cmdlimitar gpt 3 60
  (3 usos a cada 60 segundos)
• Deslimitar: ${prefix}cmddeslimitar <comando>
• Ver limites: ${prefix}cmdlimites

━━━━━━━━━━━━━━━━━━━━
4️⃣ *AUTOMAÇÃO E RESPOSTAS*
━━━━━━━━━━━━━━━━━━━━

🤖 *Respostas Automáticas*

🔹 *Resposta de Texto:*
${prefix}addauto <palavra> | <resposta>
Exemplo: ${prefix}addauto oi | Olá! Como posso ajudar?

🔹 *Resposta com Mídia:*
${prefix}addautomidia <palavra> | <legenda>
• Responda uma imagem/vídeo
• A mídia será enviada quando alguém digitar a palavra

🔹 *Gerenciar:*
• Listar: ${prefix}listauto
• Deletar: ${prefix}delauto <palavra>

😊 *Reações Automáticas*
• Adicionar: ${prefix}addreact <palavra> <emoji>
  Exemplo: ${prefix}addreact obrigado 🙏
• Listar: ${prefix}listreact
• Deletar: ${prefix}delreact <id>

🔓 *Comandos Sem Prefixo*
• Adicionar: ${prefix}addnopref <comando>
  Exemplo: ${prefix}addnopref menu
• Listar: ${prefix}listnopref
• Deletar: ${prefix}delnopref <comando>

⏰ *Mensagens Automáticas (em grupos)*
📌 Comando só funciona em grupos!

• Adicionar: ${prefix}automsg add HH:MM | descrição
  Responda uma mensagem (texto/imagem/vídeo/áudio/documento/sticker)
  Exemplo: ${prefix}automsg add 08:00 | Bom dia!
  
• Listar: ${prefix}automsg list
  Mostra todas as mensagens automáticas do grupo
  
• Deletar: ${prefix}automsg del <id>
  Remove uma mensagem automática
  
• Ativar: ${prefix}automsg on <id>
  Ativa uma mensagem desativada
  
• Desativar: ${prefix}automsg off <id>
  Desativa sem deletar

💡 As mensagens serão enviadas no horário definido, todos os dias!

━━━━━━━━━━━━━━━━━━━━
5️⃣ *GERENCIAMENTO DE USUÁRIOS*
━━━━━━━━━━━━━━━━━━━━

👑 *Sub-Donos*
• Adicionar: ${prefix}addsubdono @usuario
• Remover: ${prefix}delsubdono @usuario
• Listar: ${prefix}listasubdonos
• Sub-donos têm acesso a comandos de dono

💎 *Usuários Premium*
• Adicionar: ${prefix}addpremium @usuario
• Remover: ${prefix}delpremium @usuario
• Listar: ${prefix}listprem
• Resetar gold: ${prefix}resetgold @usuario
  (Remove todo ouro/pontos do usuário)

🎁 *Sistema de Indicações*
• Adicionar indicação: ${prefix}addindicacao @usuario
  Adiciona +1 indicação ao usuário
  
• Ver ranking: ${prefix}topindica
  Mostra top 10 usuários com mais indicações
  
• Remover indicações: ${prefix}delindicacao @usuario [quantidade]
  Se não especificar quantidade, remove todas
  Exemplo: ${prefix}delindicacao @usuario 5
  Remove 5 indicações

🚫 *Blacklist Global*
• Banir: ${prefix}addblackglobal @usuario | motivo
  ou: ${prefix}addblackglobal 5511999999999 | motivo
• Desbanir: ${prefix}rmblackglobal @usuario
  ou: ${prefix}rmblackglobal 5511999999999
• Listar: ${prefix}listblackglobal
• Usuário banido é removido automaticamente dos grupos

🚷 *Banimento de Grupos*
• Banir grupo: ${prefix}bangp
  Bane o grupo atual
• Desbanir: ${prefix}unbangp <id_grupo>
• Listar: ${prefix}listbangp

🔒 *Bloqueios Específicos*
• Bloquear comando: ${prefix}blockcmdg <comando> <grupo_id>
• Bloquear usuário: ${prefix}blockuserg @usuario <grupo_id>
• Desbloquear comando: ${prefix}unblockcmdg <comando> <grupo_id>
• Desbloquear usuário: ${prefix}unblockuserg @usuario <grupo_id>
• Listar bloqueios: ${prefix}listblocks

━━━━━━━━━━━━━━━━━━━━
6️⃣ *SISTEMA DE ALUGUEL*
━━━━━━━━━━━━━━━━━━━━

💰 *Configuração Inicial*
1. Ativar sistema: ${prefix}modoaluguel on
2. Configurar divulgação: ${prefix}setdiv (responda mensagem)

📝 *Gerenciar Aluguéis*

• Adicionar aluguel:
  ${prefix}addaluguel <dias> <id_grupo>
  Exemplo: ${prefix}addaluguel 30 120363...@g.us

• Gerar código de ativação:
  ${prefix}gerarcod <dias> <quantidade>
  Exemplo: ${prefix}gerarcod 30 5

• Estender aluguel:
  ${prefix}estenderaluguel <dias> <id_grupo>

• Ver informações:
  ${prefix}infoaluguel <id_grupo>

• Listar todos:
  ${prefix}listaraluguel
  ou ${prefix}listaluguel

• Remover aluguel:
  ${prefix}removeraluguel <id_grupo>

• Limpar vencidos:
  ${prefix}limparaluguel

• Dia grátis:
  ${prefix}dayfree <id_grupo>

🎁 *Divulgação Automática*
Use: ${prefix}divulgar
• Envia mensagem de divulgação em todos os grupos

━━━━━━━━━━━━━━━━━━━━
7️⃣ *SUB-BOTS*
━━━━━━━━━━━━━━━━━━━━

🤖 *Sistema de Sub-Bots*

📱 *Para o Dono Principal:*

1. Adicionar sub-bot:
   ${prefix}addsubbot <numero> | <nome>
   Exemplo: ${prefix}addsubbot 5511988887777 | Bot Auxiliar

2. Gerar código de conexão:
   ${prefix}gerarcodigo <numero>

3. Listar sub-bots:
   ${prefix}listarsubbots

4. Remover sub-bot:
   ${prefix}removesubbot <numero>

5. Conectar manualmente:
   ${prefix}conectarsubbot <numero>

📱 *Para o Sub-Bot:*

1. Receba o código do dono
2. Use: ${prefix}conectar <código>
3. Pronto! Seu sub-bot está conectado

ℹ️ *Informações Importantes:*
• Sub-bots compartilham comandos e configurações
• Podem responder em grupos diferentes
• Útil para atender mais usuários

━━━━━━━━━━━━━━━━━━━━
8️⃣ *SISTEMA VIP/PREMIUM*
━━━━━━━━━━━━━━━━━━━━

💎 *Comandos Exclusivos VIP*

• Tornar comando VIP:
  ${prefix}addcmdvip <comando>
  Exemplo: ${prefix}addcmdvip gpt4

• Remover restrição:
  ${prefix}removecmdvip <comando>

• Listar comandos VIP:
  ${prefix}listcmdvip

• Ativar/Desativar sistema:
  ${prefix}togglecmdvip

• Estatísticas:
  ${prefix}statsvip

• Menu VIP personalizado:
  ${prefix}menuvip

• Informações VIP de usuário:
  ${prefix}infovip @usuario

━━━━━━━━━━━━━━━━━━━━
9️⃣ *CONTROLE E MANUTENÇÃO*
━━━━━━━━━━━━━━━━━━━━

🔧 *Controle do Bot*

• Atualizar bot:
  ${prefix}atualizar
  Baixa e aplica atualizações do repositório

• Reiniciar:
  ${prefix}reiniciar
  Reinicia o bot completamente

• Entrar em grupo:
  ${prefix}entrar <link>
  Faz o bot entrar em um grupo via link

• Sair de grupo:
  ${prefix}sairgp
  Bot sai do grupo atual

• Virar ADM:
  ${prefix}seradm
  Bot vira administrador (você deve promovê-lo)

• Virar membro:
  ${prefix}sermembro
  Remove privilégios de admin do bot

🛡️ *Proteção Anti-Ban*
Use: ${prefix}antibanmarcar <ação>
Ações: on, off, status

Protege o bot de banimento ao usar comandos de marcação em massa (hidetag, marcar, etc) em grupos com 150+ membros.

• on - Ativar proteção (limite de 5 usos a cada 5h)
• off - Desativar proteção
• status - Ver status atual e usos restantes

🧹 *Limpeza e Manutenção*

• Limpar banco de dados:
  ${prefix}limpardb
  Remove dados antigos/desnecessários

• Limpar ranking de grupos:
  ${prefix}limparrankg
  Reseta rankings de todos os grupos

• Reviver QR Code:
  ${prefix}reviverqr
  Gera novo QR para reconexão

• Nuke (CUIDADO!):
  ${prefix}nuke
  Limpa TUDO - use apenas se necessário

━━━━━━━━━━━━━━━━━━━━
🔟 *MONITORAMENTO E ANÁLISE*
━━━━━━━━━━━━━━━━━━━━

📊 *Monitoramento de Grupos*

• Listar todos os grupos:
  ${prefix}listagp
  Mostra todos os grupos onde o bot está

• Visualização de mensagens:
  ${prefix}viewmsg on/off
  Ativa/desativa o status de visualização do bot

🤖 *Monitoramento de IA*

• Status da IA:
  ${prefix}iastatus
  Estatísticas de uso da IA

• Limpar cache de IA:
  ${prefix}iaclear
  Limpa histórico de conversas da IA

• Recuperar IA:
  ${prefix}iarecovery
  Recupera IA de erros

💻 *Desenvolvimento*

• Ver cases disponíveis:
  ${prefix}cases
  Lista todos os comandos disponíveis

• Ver código de comando:
  ${prefix}getcase <comando>
  Mostra o código-fonte do comando

🔒 *Controles de Privacidade*

• Anti-PV - Nível 1:
  ${prefix}antipv
  Ignora mensagens no privado

• Anti-PV - Nível 2:
  ${prefix}antipv2
  Responde e bloqueia automaticamente

• Anti-PV - Nível 3:
  ${prefix}antipv3
  Bloqueia imediatamente

• Anti-PV - Nível 4:
  ${prefix}antipv4
  Modo ultra-restritivo

• Mensagem do Anti-PV:
  ${prefix}antipvmsg <texto>
  Personaliza mensagem de bloqueio

• Anti-spam de comandos:
  ${prefix}antispamcmd
  Ativa/desativa proteção anti-spam

🌍 *Modo Lite Global*
Use: ${prefix}modoliteglobal
• Ativa/desativa filtro de conteúdo inapropriado
• Quando ativo, filtra conteúdo adulto em todos os grupos
• Ideal para ambientes familiares

━━━━━━━━━━━━━━━━━━━━
1️⃣1️⃣ *TRANSMISSÕES*
━━━━━━━━━━━━━━━━━━━━

📡 *Enviar Mensagens em Massa*

🔹 *Transmissão em Grupos:*
${prefix}tm <mensagem>
• Envia mensagem para todos os grupos
• Use com responsabilidade
• Pode incluir texto, imagens, vídeos

Exemplo: ${prefix}tm Novidade! Bot atualizado 🎉

🔹 *Transmissão Privada:*
${prefix}tm2 <mensagem>
• Envia para usuários inscritos no PV
• Usuários se inscrevem com: ${prefix}inscrevertm
• Só funciona no privado do usuário

📊 *Status da Transmissão:*
${prefix}statustm
• Ver quantos usuários estão inscritos
• Estatísticas de envios
• Última transmissão realizada

💡 *Dicas para Transmissões:*
• Use com moderação para não ser bloqueado
• Envie conteúdo relevante
• Respeite os usuários

━━━━━━━━━━━━━━━━━━━━
📚 *RECURSOS EXTRAS*
━━━━━━━━━━━━━━━━━━━━

💡 *Dicas Gerais:*

✅ Use sempre com moderação
✅ Teste comandos antes de divulgar
✅ Mantenha backups das configurações
✅ Acompanhe os logs do bot
✅ Configure API keys para IA
✅ Ative proteção anti-ban em grupos grandes
✅ Use o sistema de aluguel para monetizar

⚠️ *Avisos Importantes:*

• Comando ${prefix}nuke deleta TUDO - use com cuidado!
• Anti-PV níveis 3 e 4 bloqueiam todos no privado
• Transmissões em massa podem resultar em ban
• Sempre teste novos comandos em grupos pequenos
• Mantenha o bot atualizado regularmente

━━━━━━━━━━━━━━━━━━━━
📞 *SUPORTE*
━━━━━━━━━━━━━━━━━━━━

Precisa de ajuda? Entre em contato:
• Dono: ${nomedono}
• Número: ${numerodono}

━━━━━━━━━━━━━━━━━━━━

✨ *Próximos Passos:*
1. Configure o básico (prefixo, nome, API keys)
2. Personalize o visual do menu
3. Adicione comandos e automações personalizadas
4. Configure o sistema de aluguel (se for monetizar)
5. Teste tudo em um grupo privado
6. Adicione o bot aos seus grupos!

📚 Use ${prefix}tutorial a qualquer momento para consultar este guia novamente.

🎉 *Aproveite seu bot ${nomebot}!*`
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
22115: se (!isOwner)
````
Barreiras locais de papel/contexto:

index.js:22115
````javascript
if (!isOwner) {
            await reply("⚠️ Este comando é exclusivo para o dono do bot.");
            return;
          }
````

**Local:** [index.js:22111](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:22111>) até linha 22704.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'tutorial':
      case 'guia':
      case 'ajuda':
        try {
          if (!isOwner) {
            await reply("⚠️ Este comando é exclusivo para o dono do bot.");
            return;
          }

          const tutorialText = `📚 *TUTORIAL COMPLETO - ${nomebot}*

Bem-vindo ao guia completo de configuração e personalização! Vamos aprender passo a passo como aproveitar ao máximo seu bot.

━━━━━━━━━━━━━━━━━━━━
📋 *ÍNDICE*
━━━━━━━━━━━━━━━━━━━━

1️⃣ Configurações Básicas
2️⃣ Personalização Visual  
3️⃣ Sistema de Comandos
4️⃣ Automação e Respostas
5️⃣ Gerenciamento de Usuários
6️⃣ Sistema de Aluguel
7️⃣ Sub-Bots
8️⃣ Sistema VIP/Premium
9️⃣ Controle e Manutenção
🔟 Monitoramento e Análise
1️⃣1️⃣ Transmissões

━━━━━━━━━━━━━━━━━━━━
1️⃣ *CONFIGURAÇÕES BÁSICAS*
━━━━━━━━━━━━━━━━━━━━

🔹 *Alterando o Prefixo*
Use: ${prefix}prefixo <novo_prefixo>
Exemplo: ${prefix}prefixo .
• Define qual símbolo inicia os comandos
• Pode ser: ! . / # $ ou qualquer caractere

🔹 *Mensagem de Prefixo*
Use: ${prefix}msgprefix <mensagem>
Exemplo: ${prefix}msgprefix Use #prefixo# antes do comando!
• Mensagem mostrada quando esquecem o prefixo
• Use #prefixo# onde o prefixo deve aparecer
• Para desativar: ${prefix}msgprefix off

🔹 *Nome do Bot*
Use: ${prefix}nomebot <nome>
Exemplo: ${prefix}nomebot Gameverse
• Altera o nome exibido nos menus
• Use nomes curtos e memoráveis

🔹 *Nome do Dono*
Use: ${prefix}nomedono <nome>
Exemplo: ${prefix}nomedono João
• Seu nome nos créditos do bot

🔹 *Número do Dono*
Use: ${prefix}numerodono <número>
Exemplo: ${prefix}numerodono 5511999999999
• Formato: DDI + DDD + número
• Usado para permissões de dono

🔹 *Mensagem de Comando Não Encontrado*
Use: ${prefix}configcmdnotfound <ação>
Ações disponíveis:
• activate - Ativar mensagens personalizadas
• deactivate - Desativar mensagens
• set <texto> - Definir mensagem customizada
• style <estilo> - Mudar estilo (friendly/formal/casual/emoji)
• preview - Ver como ficará a mensagem
• reset - Restaurar configurações padrão

Variáveis disponíveis:
{command} - Comando digitado
{prefix} - Prefixo do bot
{user} - Usuário que digitou
{botName} - Nome do bot
{userName} - Nome do usuário

Exemplo: ${prefix}configcmdnotfound set ❌ {command} não existe! Veja: {prefix}menu

🔹 *Personalização de Grupos*
Use: ${prefix}personalizargrupo
• Ativa/desativa personalização por grupo
• Quando ativo, admins podem:
  - Mudar foto do menu do grupo
  - Personalizar nome do bot no grupo

━━━━━━━━━━━━━━━━━━━━
2️⃣ *PERSONALIZAÇÃO VISUAL*
━━━━━━━━━━━━━━━━━━━━

🎨 *Design do Menu*
Use: ${prefix}designmenu
• Mostra design atual

🔹 *Personalizando Elementos:*

• Borda Superior:
  ${prefix}setborda ╭━━━⊱ ⊰━━━╮

• Borda Inferior:
  ${prefix}setbordafim ╰━━━⊱ ⊰━━━╯

• Borda do Meio:
  ${prefix}setbordameio │

• Ícone de Itens:
  ${prefix}setitem ➤

• Separador:
  ${prefix}setseparador ❖

• Ícone de Título:
  ${prefix}settitulo ✦

• Cabeçalho Personalizado:
  ${prefix}setheader ╭━━━❖ Olá, #user# ❖━━━╮

🔄 *Resetar Design*
Use: ${prefix}resetdesign
• Volta ao design padrão

📸 *Mídia do Menu*

• Foto do Menu: ${prefix}fotomenu
  Responda uma imagem
  
• Vídeo do Menu: ${prefix}videomenu
  Responda um vídeo
  
• Áudio do Menu: ${prefix}audiomenu
  Responda um áudio
  Para remover: ${prefix}audiomenu off
  
• Foto do Bot (perfil): ${prefix}fotobot
  Responda uma imagem

📱 *"Ler Mais" nos Menus*
Use: ${prefix}lermais
• Ativa/desativa caracteres invisíveis no início do menu
• Quando ativo, WhatsApp mostra "Ler mais"
• Deixa os menus mais limpos na prévia

━━━━━━━━━━━━━━━━━━━━
3️⃣ *SISTEMA DE COMANDOS*
━━━━━━━━━━━━━━━━━━━━

✨ *Criar Comandos Personalizados*

🔹 *Comando de Texto:*
${prefix}addcmd <nome> | <resposta>
Exemplo: ${prefix}addcmd oi | Olá! Tudo bem?

🔹 *Comando com Mídia:*
${prefix}addcmdmidia <nome> | <legenda>
• Responda uma imagem/vídeo/áudio
Exemplo: ${prefix}addcmdmidia bemvindo | Seja bem-vindo!

🔹 *Gerenciar Comandos:*
• Listar: ${prefix}listcmd
• Deletar: ${prefix}delcmd <nome>
• Testar: ${prefix}testcmd <nome>
• Definir resposta: ${prefix}setcmdmsg (mesmo que configcmdnotfound)

🔀 *Sistema de Alias*
• Adicionar: ${prefix}addalias <comando_existente> | <novo_nome>
  Exemplo: ${prefix}addalias sticker | fig
• Listar: ${prefix}listalias
• Remover: ${prefix}delalias <alias>

🚫 *Limitar Comandos*
• Limitar: ${prefix}cmdlimitar <comando> <max_usos> <tempo_em_segundos>
  Exemplo: ${prefix}cmdlimitar gpt 3 60
  (3 usos a cada 60 segundos)
• Deslimitar: ${prefix}cmddeslimitar <comando>
• Ver limites: ${prefix}cmdlimites

━━━━━━━━━━━━━━━━━━━━
4️⃣ *AUTOMAÇÃO E RESPOSTAS*
━━━━━━━━━━━━━━━━━━━━

🤖 *Respostas Automáticas*

🔹 *Resposta de Texto:*
${prefix}addauto <palavra> | <resposta>
Exemplo: ${prefix}addauto oi | Olá! Como posso ajudar?

🔹 *Resposta com Mídia:*
${prefix}addautomidia <palavra> | <legenda>
• Responda uma imagem/vídeo
• A mídia será enviada quando alguém digitar a palavra

🔹 *Gerenciar:*
• Listar: ${prefix}listauto
• Deletar: ${prefix}delauto <palavra>

😊 *Reações Automáticas*
• Adicionar: ${prefix}addreact <palavra> <emoji>
  Exemplo: ${prefix}addreact obrigado 🙏
• Listar: ${prefix}listreact
• Deletar: ${prefix}delreact <id>

🔓 *Comandos Sem Prefixo*
• Adicionar: ${prefix}addnopref <comando>
  Exemplo: ${prefix}addnopref menu
• Listar: ${prefix}listnopref
• Deletar: ${prefix}delnopref <comando>

⏰ *Mensagens Automáticas (em grupos)*
📌 Comando só funciona em grupos!

• Adicionar: ${prefix}automsg add HH:MM | descrição
  Responda uma mensagem (texto/imagem/vídeo/áudio/documento/sticker)
  Exemplo: ${prefix}automsg add 08:00 | Bom dia!
  
• Listar: ${prefix}automsg list
  Mostra todas as mensagens automáticas do grupo
  
• Deletar: ${prefix}automsg del <id>
  Remove uma mensagem automática
  
• Ativar: ${prefix}automsg on <id>
  Ativa uma mensagem desativada
  
• Desativar: ${prefix}automsg off <id>
  Desativa sem deletar

💡 As mensagens serão enviadas no horário definido, todos os dias!

━━━━━━━━━━━━━━━━━━━━
5️⃣ *GERENCIAMENTO DE USUÁRIOS*
━━━━━━━━━━━━━━━━━━━━

👑 *Sub-Donos*
• Adicionar: ${prefix}addsubdono @usuario
• Remover: ${prefix}delsubdono @usuario
• Listar: ${prefix}listasubdonos
• Sub-donos têm acesso a comandos de dono

💎 *Usuários Premium*
• Adicionar: ${prefix}addpremium @usuario
• Remover: ${prefix}delpremium @usuario
• Listar: ${prefix}listprem
• Resetar gold: ${prefix}resetgold @usuario
  (Remove todo ouro/pontos do usuário)

🎁 *Sistema de Indicações*
• Adicionar indicação: ${prefix}addindicacao @usuario
  Adiciona +1 indicação ao usuário
  
• Ver ranking: ${prefix}topindica
  Mostra top 10 usuários com mais indicações
  
• Remover indicações: ${prefix}delindicacao @usuario [quantidade]
  Se não especificar quantidade, remove todas
  Exemplo: ${prefix}delindicacao @usuario 5
  Remove 5 indicações

🚫 *Blacklist Global*
• Banir: ${prefix}addblackglobal @usuario | motivo
  ou: ${prefix}addblackglobal 5511999999999 | motivo
• Desbanir: ${prefix}rmblackglobal @usuario
  ou: ${prefix}rmblackglobal 5511999999999
• Listar: ${prefix}listblackglobal
• Usuário banido é removido automaticamente dos grupos

🚷 *Banimento de Grupos*
• Banir grupo: ${prefix}bangp
  Bane o grupo atual
• Desbanir: ${prefix}unbangp <id_grupo>
• Listar: ${prefix}listbangp

🔒 *Bloqueios Específicos*
• Bloquear comando: ${prefix}blockcmdg <comando> <grupo_id>
• Bloquear usuário: ${prefix}blockuserg @usuario <grupo_id>
• Desbloquear comando: ${prefix}unblockcmdg <comando> <grupo_id>
• Desbloquear usuário: ${prefix}unblockuserg @usuario <grupo_id>
• Listar bloqueios: ${prefix}listblocks

━━━━━━━━━━━━━━━━━━━━
6️⃣ *SISTEMA DE ALUGUEL*
━━━━━━━━━━━━━━━━━━━━

💰 *Configuração Inicial*
1. Ativar sistema: ${prefix}modoaluguel on
2. Configurar divulgação: ${prefix}setdiv (responda mensagem)

📝 *Gerenciar Aluguéis*

• Adicionar aluguel:
  ${prefix}addaluguel <dias> <id_grupo>
  Exemplo: ${prefix}addaluguel 30 120363...@g.us

• Gerar código de ativação:
  ${prefix}gerarcod <dias> <quantidade>
  Exemplo: ${prefix}gerarcod 30 5

• Estender aluguel:
  ${prefix}estenderaluguel <dias> <id_grupo>

• Ver informações:
  ${prefix}infoaluguel <id_grupo>

• Listar todos:
  ${prefix}listaraluguel
  ou ${prefix}listaluguel

• Remover aluguel:
  ${prefix}removeraluguel <id_grupo>

• Limpar vencidos:
  ${prefix}limparaluguel

• Dia grátis:
  ${prefix}dayfree <id_grupo>

🎁 *Divulgação Automática*
Use: ${prefix}divulgar
• Envia mensagem de divulgação em todos os grupos

━━━━━━━━━━━━━━━━━━━━
7️⃣ *SUB-BOTS*
━━━━━━━━━━━━━━━━━━━━

🤖 *Sistema de Sub-Bots*

📱 *Para o Dono Principal:*

1. Adicionar sub-bot:
   ${prefix}addsubbot <numero> | <nome>
   Exemplo: ${prefix}addsubbot 5511988887777 | Bot Auxiliar

2. Gerar código de conexão:
   ${prefix}gerarcodigo <numero>

3. Listar sub-bots:
   ${prefix}listarsubbots

4. Remover sub-bot:
   ${prefix}removesubbot <numero>

5. Conectar manualmente:
   ${prefix}conectarsubbot <numero>

📱 *Para o Sub-Bot:*

1. Receba o código do dono
2. Use: ${prefix}conectar <código>
3. Pronto! Seu sub-bot está conectado

ℹ️ *Informações Importantes:*
• Sub-bots compartilham comandos e configurações
• Podem responder em grupos diferentes
• Útil para atender mais usuários

━━━━━━━━━━━━━━━━━━━━
8️⃣ *SISTEMA VIP/PREMIUM*
━━━━━━━━━━━━━━━━━━━━

💎 *Comandos Exclusivos VIP*

• Tornar comando VIP:
  ${prefix}addcmdvip <comando>
  Exemplo: ${prefix}addcmdvip gpt4

• Remover restrição:
  ${prefix}removecmdvip <comando>

• Listar comandos VIP:
  ${prefix}listcmdvip

• Ativar/Desativar sistema:
  ${prefix}togglecmdvip

• Estatísticas:
  ${prefix}statsvip

• Menu VIP personalizado:
  ${prefix}menuvip

• Informações VIP de usuário:
  ${prefix}infovip @usuario

━━━━━━━━━━━━━━━━━━━━
9️⃣ *CONTROLE E MANUTENÇÃO*
━━━━━━━━━━━━━━━━━━━━

🔧 *Controle do Bot*

• Atualizar bot:
  ${prefix}atualizar
  Baixa e aplica atualizações do repositório

• Reiniciar:
  ${prefix}reiniciar
  Reinicia o bot completamente

• Entrar em grupo:
  ${prefix}entrar <link>
  Faz o bot entrar em um grupo via link

• Sair de grupo:
  ${prefix}sairgp
  Bot sai do grupo atual

• Virar ADM:
  ${prefix}seradm
  Bot vira administrador (você deve promovê-lo)

• Virar membro:
  ${prefix}sermembro
  Remove privilégios de admin do bot

🛡️ *Proteção Anti-Ban*
Use: ${prefix}antibanmarcar <ação>
Ações: on, off, status

Protege o bot de banimento ao usar comandos de marcação em massa (hidetag, marcar, etc) em grupos com 150+ membros.

• on - Ativar proteção (limite de 5 usos a cada 5h)
• off - Desativar proteção
• status - Ver status atual e usos restantes

🧹 *Limpeza e Manutenção*

• Limpar banco de dados:
  ${prefix}limpardb
  Remove dados antigos/desnecessários

• Limpar ranking de grupos:
  ${prefix}limparrankg
  Reseta rankings de todos os grupos

• Reviver QR Code:
  ${prefix}reviverqr
  Gera novo QR para reconexão

• Nuke (CUIDADO!):
  ${prefix}nuke
  Limpa TUDO - use apenas se necessário

━━━━━━━━━━━━━━━━━━━━
🔟 *MONITORAMENTO E ANÁLISE*
━━━━━━━━━━━━━━━━━━━━

📊 *Monitoramento de Grupos*

• Listar todos os grupos:
  ${prefix}listagp
  Mostra todos os grupos onde o bot está

• Visualização de mensagens:
  ${prefix}viewmsg on/off
  Ativa/desativa o status de visualização do bot

🤖 *Monitoramento de IA*

• Status da IA:
  ${prefix}iastatus
  Estatísticas de uso da IA

• Limpar cache de IA:
  ${prefix}iaclear
  Limpa histórico de conversas da IA

• Recuperar IA:
  ${prefix}iarecovery
  Recupera IA de erros

💻 *Desenvolvimento*

• Ver cases disponíveis:
  ${prefix}cases
  Lista todos os comandos disponíveis

• Ver código de comando:
  ${prefix}getcase <comando>
  Mostra o código-fonte do comando

🔒 *Controles de Privacidade*

• Anti-PV - Nível 1:
  ${prefix}antipv
  Ignora mensagens no privado

• Anti-PV - Nível 2:
  ${prefix}antipv2
  Responde e bloqueia automaticamente

• Anti-PV - Nível 3:
  ${prefix}antipv3
  Bloqueia imediatamente

• Anti-PV - Nível 4:
  ${prefix}antipv4
  Modo ultra-restritivo

• Mensagem do Anti-PV:
  ${prefix}antipvmsg <texto>
  Personaliza mensagem de bloqueio

• Anti-spam de comandos:
  ${prefix}antispamcmd
  Ativa/desativa proteção anti-spam

🌍 *Modo Lite Global*
Use: ${prefix}modoliteglobal
• Ativa/desativa filtro de conteúdo inapropriado
• Quando ativo, filtra conteúdo adulto em todos os grupos
• Ideal para ambientes familiares

━━━━━━━━━━━━━━━━━━━━
1️⃣1️⃣ *TRANSMISSÕES*
━━━━━━━━━━━━━━━━━━━━

📡 *Enviar Mensagens em Massa*

🔹 *Transmissão em Grupos:*
${prefix}tm <mensagem>
• Envia mensagem para todos os grupos
• Use com responsabilidade
• Pode incluir texto, imagens, vídeos

Exemplo: ${prefix}tm Novidade! Bot atualizado 🎉

🔹 *Transmissão Privada:*
${prefix}tm2 <mensagem>
• Envia para usuários inscritos no PV
• Usuários se inscrevem com: ${prefix}inscrevertm
• Só funciona no privado do usuário

📊 *Status da Transmissão:*
${prefix}statustm
• Ver quantos usuários estão inscritos
• Estatísticas de envios
• Última transmissão realizada

💡 *Dicas para Transmissões:*
• Use com moderação para não ser bloqueado
• Envie conteúdo relevante
• Respeite os usuários

━━━━━━━━━━━━━━━━━━━━
📚 *RECURSOS EXTRAS*
━━━━━━━━━━━━━━━━━━━━

💡 *Dicas Gerais:*

✅ Use sempre com moderação
✅ Teste comandos antes de divulgar
✅ Mantenha backups das configurações
✅ Acompanhe os logs do bot
✅ Configure API keys para IA
✅ Ative proteção anti-ban em grupos grandes
✅ Use o sistema de aluguel para monetizar

⚠️ *Avisos Importantes:*

• Comando ${prefix}nuke deleta TUDO - use com cuidado!
• Anti-PV níveis 3 e 4 bloqueiam todos no privado
• Transmissões em massa podem resultar em ban
• Sempre teste novos comandos em grupos pequenos
• Mantenha o bot atualizado regularmente

━━━━━━━━━━━━━━━━━━━━
📞 *SUPORTE*
━━━━━━━━━━━━━━━━━━━━

Precisa de ajuda? Entre em contato:
• Dono: ${nomedono}
• Número: ${numerodono}

━━━━━━━━━━━━━━━━━━━━

✨ *Próximos Passos:*
1. Configure o básico (prefixo, nome, API keys)
2. Personalize o visual do menu
3. Adicione comandos e automações personalizadas
4. Configure o sistema de aluguel (se for monetizar)
5. Teste tudo em um grupo privado
6. Adicione o bot aos seus grupos!

📚 Use ${prefix}tutorial a qualquer momento para consultar este guia novamente.

🎉 *Aproveite seu bot ${nomebot}!*`;

          await reply(tutorialText);
        } catch (error) {
          console.error('Erro no comando tutorial:', error);
          await reply('❌ Ocorreu um erro ao exibir o tutorial.');
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0309 — !menudono

---
**Comando(s):** `!menudono` / `!ownermenu`

**Permissão:** Somente dono.

````javascript
if (!isOwner) {
            await reply("⚠️ Este menu é exclusivo para o dono do bot.");
            return;
          }
````


**Resposta:**

Envio em index.js:22710 — `reply`:

````javascript
reply("⚠️ Este menu é exclusivo para o dono do bot.")
````

Envio em index.js:22713 — `sendMenuWithMedia`:

````javascript
sendMenuWithMedia('dono', menuDono)
````

Envio em index.js:22716 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao carregar o menu do dono")
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendMenuWithMedia('dono', menuDono)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
22709: se (!isOwner)
````
Barreiras locais de papel/contexto:

index.js:22709
````javascript
if (!isOwner) {
            await reply("⚠️ Este menu é exclusivo para o dono do bot.");
            return;
          }
````

**Local:** [index.js:22706](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:22706>) até linha 22718.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'menudono':
      case 'ownermenu':
        try {
          if (!isOwner) {
            await reply("⚠️ Este menu é exclusivo para o dono do bot.");
            return;
          }
          await sendMenuWithMedia('dono', menuDono);
        } catch (error) {
          console.error('Erro ao enviar menu do dono:', error);
          await reply("❌ Ocorreu um erro ao carregar o menu do dono");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0310 — !stickermenu

---
**Comando(s):** `!stickermenu` / `!menusticker` / `!menufig`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:22723 — `sendMenuWithMedia`:

````javascript
sendMenuWithMedia('stickers', menuSticker)
````

Envio em index.js:22726 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao carregar o menu de stickers")
````

Envio em index.js:22837 — `sendInteractiveWithRetry`:

````javascript
sendInteractiveWithRetry(nazu, from, interactiveMsg, { quoted: info }, () => menuPreparedMediaCache.clear())
````

Envio em index.js:22843 — `sendInteractiveWithRetry`:

````javascript
sendInteractiveWithRetry(nazu, from, {
            [useVideo ? 'video' : 'image']: mediaBuffer,
            caption: lerMaisPrefix + menuText,
            gifPlayback: useVideo,
            mimetype: useVideo ? 'video/mp4' : 'image/jpeg'
          }, {
            quoted: info
          })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 22731:
````javascript
customBotName = nomebot
````

Linha 22732:
````javascript
customMediaPath = null
````

Linha 22735:
````javascript
groupCustom = getGroupCustomization(from)
````

Linha 22738:
````javascript
customBotName = groupCustom.customName
````

Linha 22741:
````javascript
customMediaPath = groupCustom.customPhoto
````

Linha 22751:
````javascript
mediaPath = customMediaPath
````

Linha 22752:
````javascript
useVideo = false
````

Linha 22755:
````javascript
isPokemonMenu = menuType && ['pokemon', 'poke', 'menupoke', 'pokemenu', 'menupokemon'].includes(String(menuType).toLowerCase())
````

Linha 22758:
````javascript
menuSpecificVideo = menuType ? [
              __dirname + `/../midias/menu${menuType}.mp4`,
              __dirname + `/../midias/${menuType}.mp4`,
              __dirname + `/../midias/menu_${menuType}.mp4`,
              ...(isPokemonMenu ? [
                __dirname + '/../midias/menupoke.mp4',
                __dirname + '/../midias/pokemenu.mp4'
              ] : [])
            ].find(p => fs.existsSync(p)) : null
````

Linha 22768:
````javascript
menuSpecificImage = menuType ? [
              __dirname + `/../midias/menu${menuType}.jpg`,
              __dirname + `/../midias/${menuType}.jpg`,
              __dirname + `/../midias/menu_${menuType}.jpg`,
              ...(isPokemonMenu ? [
                __dirname + '/../midias/menupoke.jpg',
                __dirname + '/../midias/pokemenu.jpg'
              ] : [])
            ].find(p => fs.existsSync(p)) : null
````

Linha 22779:
````javascript
mediaPath = menuSpecificVideo
````

Linha 22780:
````javascript
useVideo = true
````

Linha 22782:
````javascript
mediaPath = menuSpecificImage
````

Linha 22783:
````javascript
useVideo = false
````

Linha 22785:
````javascript
menuVideoOptimizedPath = __dirname + '/../midias/menu_optimized.mp4'
````

Linha 22786:
````javascript
menuVideoPath = fs.existsSync(menuVideoOptimizedPath)
                ? menuVideoOptimizedPath
                : __dirname + '/../midias/menu.mp4'
````

Linha 22789:
````javascript
menuImagePath = __dirname + '/../midias/menu.jpg'
````

Linha 22790:
````javascript
useVideo = fs.existsSync(menuVideoPath)
````

Linha 22791:
````javascript
mediaPath = useVideo ? menuVideoPath : menuImagePath
````

Linha 22797:
````javascript
customDesign = getMenuDesignWithDefaults(customBotName, pushname)
````

Linha 22800:
````javascript
menuResult = typeof menuFunction === 'function' ? 
            (typeof menuFunction.then === 'function' ? 
              await menuFunction : 
              await menuFunction(prefix, customBotName, pushname, customDesign)) : 
            'Menu não disponível'
````

Linha 22806:
````javascript
lerMaisPrefix = getMenuLerMaisText()
````

Linha 22811:
````javascript
mediaMessageObj = await prepareCachedMenuMedia(nazu, mediaPath, useVideo, mediaBuffer, null)
````

Linha 22814:
````javascript
mediaMessageObj = null
````

Linha 22817:
````javascript
mediaKey = useVideo ? 'videoMessage' : 'imageMessage'
````

Linha 22818:
````javascript
processedMediaMsg = mediaMessageObj ? (mediaMessageObj[mediaKey] || {}) : {}
````

Linha 22823:
````javascript
interactiveMsg = {
              interactiveMessage: {
                header: {
                  hasMediaAttachment: true,
                  [mediaKey]: processedMediaMsg
                },
                body: { text: lerMaisPrefix + (menuResult.text || '') },
                footer: { text: menuResult.footer || customBotName },
                nativeFlowMessage: {
                  buttons: menuResult.interactiveButtons
                }
              }
            }
````

Linha 22841:
````javascript
menuText = typeof menuResult === 'string' ? menuResult : (menuResult?.text || '')
````



### Retorno de isGroupCustomizationEnabled — [start/dados/src/utils/database.js:3083](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:3083>)

### Retorno de getGroupCustomization — [start/dados/src/utils/database.js:3095](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:3095>)

### Retorno de getCachedMenuMediaBuffer — [index.js:46](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:46>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 51:
````javascript
return { buffer: cached.buffer, cacheKey, size: stat.size };
````

Linha 57:
````javascript
return { buffer, cacheKey, size: stat.size };
````

Montagem dos retornos:

Linha 47:
````javascript
stat = await fsPromises.stat(mediaPath)
````

Linha 48:
````javascript
cacheKey = `${mediaPath}:${stat.mtimeMs}:${stat.size}`
````

Linha 49:
````javascript
cached = menuMediaBufferCache.get(cacheKey)
````

Linha 54:
````javascript
buffer = await fsPromises.readFile(mediaPath)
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

### Retorno de getMenuLerMaisText — [start/dados/src/utils/database.js:3222](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:3222>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 3224:
````javascript
return '';
````

Linha 3227:
````javascript
return '‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎‎\n';
````

### Retorno de prepareCachedMenuMedia — [index.js:60](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:60>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 80:
````javascript
return media;
````

Montagem dos retornos:

Linha 68:
````javascript
mediaPayload = useVideo
    ? { video: mediaBuffer, mimetype: 'video/mp4', gifPlayback: true }
    : { image: mediaBuffer, mimetype: 'image/jpeg' }
````

Linha 72:
````javascript
media = await prepareWAMessageMedia(mediaPayload, {
    upload: nazu.waUploadToServer,
    mediaCache: undefined,
    logger: undefined
  })
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendMenuWithMedia('stickers', menuSticker)

interactiveMessage: {
                header: {
                  hasMediaAttachment: true,
                  [mediaKey]: processedMediaMsg
                },
                body: { text: lerMaisPrefix + (menuResult.text || '') },
                footer: { text: menuResult.footer || customBotName },
                nativeFlowMessage: {
                  buttons: menuResult.interactiveButtons
                }
              } (linha 22824)

nativeFlowMessage: {
                  buttons: menuResult.interactiveButtons
                } (linha 22831)

buttons: menuResult.interactiveButtons (linha 22832)

sendInteractiveWithRetry(nazu, from, interactiveMsg, { quoted: info }, () => menuPreparedMediaCache.clear())

sendInteractiveWithRetry(nazu, from, {
            [useVideo ? 'video' : 'image']: mediaBuffer,
            caption: lerMaisPrefix + menuText,
            gifPlayback: useVideo,
            mimetype: useVideo ? 'video/mp4' : 'image/jpeg'
          }, {
            quoted: info
          })
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
22734: se (isGroup && isGroupCustomizationEnabled())
22736: se (groupCustom)
22737: se (groupCustom.customName)
22740: se (groupCustom.customPhoto && fs.existsSync(groupCustom.customPhoto))
22749: se (customMediaPath)
22778: se (menuSpecificVideo)
22781: se (menuSpecificImage)
22808: se (typeof menuResult === 'object' && menuResult !== null && menuResult.interactiveButtons)
22819: se (useVideo && processedMediaMsg)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
22731: customBotName = nomebot
22732: customMediaPath = null
22735: groupCustom = getGroupCustomization(from)
22797: customDesign = getMenuDesignWithDefaults(customBotName, pushname)
````

**Local:** [index.js:22719](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:22719>) até linha 22851.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'stickermenu':
      case 'menusticker':
      case 'menufig':
        try {
          await sendMenuWithMedia('stickers', menuSticker);
        } catch (error) {
          console.error('Erro ao enviar menu de stickers:', error);
          await reply("❌ Ocorreu um erro ao carregar o menu de stickers");
        }
        break;
        async function sendMenuWithMedia(menuType, menuFunction) {
          // Verifica se o grupo tem personalização
          let customBotName = nomebot;
          let customMediaPath = null;
          
          if (isGroup && isGroupCustomizationEnabled()) {
            const groupCustom = getGroupCustomization(from);
            if (groupCustom) {
              if (groupCustom.customName) {
                customBotName = groupCustom.customName;
              }
              if (groupCustom.customPhoto && fs.existsSync(groupCustom.customPhoto)) {
                customMediaPath = groupCustom.customPhoto;
              }
            }
          }
          
          // Define a mídia a ser usada sem leitura síncrona, mantendo a aparência atual
          let mediaPath, useVideo, mediaBuffer;
          
          if (customMediaPath) {
            // Usa a foto personalizada do grupo
            mediaPath = customMediaPath;
            useVideo = false;
          } else {
            // Verifica se o menu solicitado é o menu do Pokémon
            const isPokemonMenu = menuType && ['pokemon', 'poke', 'menupoke', 'pokemenu', 'menupokemon'].includes(String(menuType).toLowerCase());

            // Verifica se há mídia específica do menuType (ex: midias/menuadm.mp4, midias/adm.mp4, etc.)
            const menuSpecificVideo = menuType ? [
              __dirname + `/../midias/menu${menuType}.mp4`,
              __dirname + `/../midias/${menuType}.mp4`,
              __dirname + `/../midias/menu_${menuType}.mp4`,
              ...(isPokemonMenu ? [
                __dirname + '/../midias/menupoke.mp4',
                __dirname + '/../midias/pokemenu.mp4'
              ] : [])
            ].find(p => fs.existsSync(p)) : null;

            const menuSpecificImage = menuType ? [
              __dirname + `/../midias/menu${menuType}.jpg`,
              __dirname + `/../midias/${menuType}.jpg`,
              __dirname + `/../midias/menu_${menuType}.jpg`,
              ...(isPokemonMenu ? [
                __dirname + '/../midias/menupoke.jpg',
                __dirname + '/../midias/pokemenu.jpg'
              ] : [])
            ].find(p => fs.existsSync(p)) : null;

            if (menuSpecificVideo) {
              mediaPath = menuSpecificVideo;
              useVideo = true;
            } else if (menuSpecificImage) {
              mediaPath = menuSpecificImage;
              useVideo = false;
            } else {
              const menuVideoOptimizedPath = __dirname + '/../midias/menu_optimized.mp4';
              const menuVideoPath = fs.existsSync(menuVideoOptimizedPath)
                ? menuVideoOptimizedPath
                : __dirname + '/../midias/menu.mp4';
              const menuImagePath = __dirname + '/../midias/menu.jpg';
              useVideo = fs.existsSync(menuVideoPath);
              mediaPath = useVideo ? menuVideoPath : menuImagePath;
            }
          }
          ({ buffer: mediaBuffer } = await getCachedMenuMediaBuffer(mediaPath));
          
          // Obtém o design personalizado do menu
          const customDesign = getMenuDesignWithDefaults(customBotName, pushname);
          
          // Aplica o design personalizado ao menu
          const menuResult = typeof menuFunction === 'function' ? 
            (typeof menuFunction.then === 'function' ? 
              await menuFunction : 
              await menuFunction(prefix, customBotName, pushname, customDesign)) : 
            'Menu não disponível';
          
          const lerMaisPrefix = getMenuLerMaisText();
          
          if (typeof menuResult === 'object' && menuResult !== null && menuResult.interactiveButtons) {
            let mediaMessageObj;
            try {
              mediaMessageObj = await prepareCachedMenuMedia(nazu, mediaPath, useVideo, mediaBuffer, null);
            } catch (uploadErr) {
              console.error('Erro ao fazer upload da mídia para menu interativo:', uploadErr);
              mediaMessageObj = null;
            }
            
            const mediaKey = useVideo ? 'videoMessage' : 'imageMessage';
            const processedMediaMsg = mediaMessageObj ? (mediaMessageObj[mediaKey] || {}) : {};
            if (useVideo && processedMediaMsg) {
              processedMediaMsg.gifPlayback = true;
            }
            
            const interactiveMsg = {
              interactiveMessage: {
                header: {
                  hasMediaAttachment: true,
                  [mediaKey]: processedMediaMsg
                },
                body: { text: lerMaisPrefix + (menuResult.text || '') },
                footer: { text: menuResult.footer || customBotName },
                nativeFlowMessage: {
                  buttons: menuResult.interactiveButtons
                }
              }
            };
            
            await sendInteractiveWithRetry(nazu, from, interactiveMsg, { quoted: info }, () => menuPreparedMediaCache.clear());
            return;
          }
          
          const menuText = typeof menuResult === 'string' ? menuResult : (menuResult?.text || '');
          
          await sendInteractiveWithRetry(nazu, from, {
            [useVideo ? 'video' : 'image']: mediaBuffer,
            caption: lerMaisPrefix + menuText,
            gifPlayback: useVideo,
            mimetype: useVideo ? 'video/mp4' : 'image/jpeg'
          }, {
            quoted: info
          });
        }
````

### Funções vinculadas

- [isGroupCustomizationEnabled — start/dados/src/utils/database.js:3083](../funcoes/F01351.md)
- [getGroupCustomization — start/dados/src/utils/database.js:3095](../funcoes/F01353.md)
- [getCachedMenuMediaBuffer — index.js:46](../funcoes/F00002.md)
- [getMenuDesignWithDefaults — start/dados/src/utils/database.js:2811](../funcoes/F01340.md)
- [getMenuLerMaisText — start/dados/src/utils/database.js:3222](../funcoes/F01368.md)
- [prepareCachedMenuMedia — index.js:60](../funcoes/F00003.md)
- [loadGroupCustomization — start/dados/src/utils/database.js:3074](../funcoes/F01349.md)
- [loadMenuDesign — start/dados/src/utils/database.js:2771](../funcoes/F01338.md)
- [isMenuLerMaisEnabled — start/dados/src/utils/database.js:3210](../funcoes/F01366.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [loadMenuLerMais — start/dados/src/utils/database.js:3201](../funcoes/F01364.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`, `fs.existsSync`, `['pokemon', 'poke', 'menupoke', 'pokemenu', 'menupokemon'].includes`, `String(menuType).toLowerCase`, `String`, `[
              __dirname + `/../midias/menu${menuType}.mp4`,
              __dirname + `/../midias/${menuType}.mp4`,
              __dirname + `/../midias/menu_${menuType}.mp4`,
              ...(isPokemonMenu ? [
                __dirname + '/../midias/menupoke.mp4',
                __dirname + '/../midias/pokemenu.mp4'
              ] : [])
            ].find`, `[
              __dirname + `/../midias/menu${menuType}.jpg`,
              __dirname + `/../midias/${menuType}.jpg`,
              __dirname + `/../midias/menu_${menuType}.jpg`,
              ...(isPokemonMenu ? [
                __dirname + '/../midias/menupoke.jpg',
                __dirname + '/../midias/pokemenu.jpg'
              ] : [])
            ].find`, `menuFunction`, `menuPreparedMediaCache.clear`


# C0311 — !antipv3

---
**Comando(s):** `!antipv3`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
````


**Resposta:**

Envio em index.js:22854 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono 💔")
````

Envio em index.js:22857 — `reply`:

````javascript
reply(`✅ Antipv3 ${antipvData.mode ? 'ativado' : 'desativado'}! O bot agora ${antipvData.mode ? 'bloqueia usuários que usam comandos no privado' : 'responde normalmente no privado'}.`)
````

Envio em index.js:22860 — `reply`:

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
22854: se (!isOwner)
````
Barreiras locais de papel/contexto:

index.js:22854
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
````

**Local:** [index.js:22852](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:22852>) até linha 22862.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'antipv3':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
          antipvData.mode = antipvData.mode === 'antipv3' ? null : 'antipv3';
          writeJsonFile(ANTIPV_FILE, antipvData);
          await reply(`✅ Antipv3 ${antipvData.mode ? 'ativado' : 'desativado'}! O bot agora ${antipvData.mode ? 'bloqueia usuários que usam comandos no privado' : 'responde normalmente no privado'}.`);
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

`console.error`


# C0312 — !antipv2

---
**Comando(s):** `!antipv2`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
````


**Resposta:**

Envio em index.js:22865 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono 💔")
````

Envio em index.js:22868 — `reply`:

````javascript
reply(`✅ Antipv2 ${antipvData.mode ? 'ativado' : 'desativado'}! O bot agora ${antipvData.mode ? 'avisa que comandos só funcionam em grupos no privado' : 'responde normalmente no privado'}.`)
````

Envio em index.js:22871 — `reply`:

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
22865: se (!isOwner)
````
Barreiras locais de papel/contexto:

index.js:22865
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
````

**Local:** [index.js:22863](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:22863>) até linha 22873.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'antipv2':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
          antipvData.mode = antipvData.mode === 'antipv2' ? null : 'antipv2';
          writeJsonFile(ANTIPV_FILE, antipvData);
          await reply(`✅ Antipv2 ${antipvData.mode ? 'ativado' : 'desativado'}! O bot agora ${antipvData.mode ? 'avisa que comandos só funcionam em grupos no privado' : 'responde normalmente no privado'}.`);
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

`console.error`


# C0313 — !antipv4

---
**Comando(s):** `!antipv4`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
````


**Resposta:**

Envio em index.js:22876 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono 💔")
````

Envio em index.js:22879 — `reply`:

````javascript
reply(`✅ Antipv4 ${antipvData.mode ? 'ativado' : 'desativado'}! O bot agora ${antipvData.mode ? 'avisa que o bot so funciona em grupos' : 'responde normalmente no privado'}.`)
````

Envio em index.js:22882 — `reply`:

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
22876: se (!isOwner)
````
Barreiras locais de papel/contexto:

index.js:22876
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
````

**Local:** [index.js:22874](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:22874>) até linha 22884.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'antipv4':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
          antipvData.mode = antipvData.mode === 'antipv4' ? null : 'antipv4';
          writeJsonFile(ANTIPV_FILE, antipvData);
          await reply(`✅ Antipv4 ${antipvData.mode ? 'ativado' : 'desativado'}! O bot agora ${antipvData.mode ? 'avisa que o bot so funciona em grupos' : 'responde normalmente no privado'}.`);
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

`console.error`


# C0314 — !setmsgprivado

---
**Comando(s):** `!setmsgprivado` / `!setmsgpvd` / `!msgprivado` / `!msgpvd` / `!antipvmessage` / `!antipvmsg`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````


**Resposta:**

Envio em index.js:22892 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:22893 — `reply`:

````javascript
reply(`Por favor, forneça a nova mensagem para avisar no privado. Exemplo: ${prefix}setmsgprivado Comandos no privado estão desativados!`)
````

Envio em index.js:22901 — `reply`:

````javascript
reply(`✅ Mensagem do privado atualizada com sucesso!\n\n*Nova mensagem:*\n"${antipvData.message}"`)
````

Envio em index.js:22904 — `reply`:

````javascript
reply("Ocorreu um erro ao configurar a mensagem do privado 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 22894:
````javascript
antipvFile = DATABASE_DIR + '/antipv.json'
````

Linha 22895:
````javascript
antipvData = loadJsonFile(antipvFile, {
            mode: 'off',
            message: '❌ Os comandos do bot funcionam apenas em grupos! Adicione o bot em um grupo para utilizar.'
          })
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

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
22892: se (!isOwner)
22893: se (!q)
````
Barreiras locais de papel/contexto:

index.js:22892
````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````

**Local:** [index.js:22885](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:22885>) até linha 22906.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'setmsgprivado':
      case 'setmsgpvd':
      case 'msgprivado':
      case 'msgpvd':
      case 'antipvmessage':
      case 'antipvmsg':
        try {
          if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
          if (!q) return reply(`Por favor, forneça a nova mensagem para avisar no privado. Exemplo: ${prefix}setmsgprivado Comandos no privado estão desativados!`);
          const antipvFile = DATABASE_DIR + '/antipv.json';
          let antipvData = loadJsonFile(antipvFile, {
            mode: 'off',
            message: '❌ Os comandos do bot funcionam apenas em grupos! Adicione o bot em um grupo para utilizar.'
          });
          antipvData.message = q.trim();
          writeJsonFile(antipvFile, antipvData);
          await reply(`✅ Mensagem do privado atualizada com sucesso!\n\n*Nova mensagem:*\n"${antipvData.message}"`);
        } catch (e) {
          console.error('Erro no comando setmsgprivado:', e);
          await reply("Ocorreu um erro ao configurar a mensagem do privado 💔");
        }
        break;
````

### Funções vinculadas

- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim`, `console.error`


# C0315 — !antipv

---
**Comando(s):** `!antipv`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
````


**Resposta:**

Envio em index.js:22909 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono 💔")
````

Envio em index.js:22912 — `reply`:

````javascript
reply(`✅ Antipv ${antipvData.mode ? 'ativado' : 'desativado'}! O bot agora ${antipvData.mode ? 'ignora mensagens no privado' : 'responde normalmente no privado'}.`)
````

Envio em index.js:22915 — `reply`:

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
22909: se (!isOwner)
````
Barreiras locais de papel/contexto:

index.js:22909
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
````

**Local:** [index.js:22907](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:22907>) até linha 22917.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'antipv':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
          antipvData.mode = antipvData.mode === 'antipv' ? null : 'antipv';
          writeJsonFile(ANTIPV_FILE, antipvData);
          await reply(`✅ Antipv ${antipvData.mode ? 'ativado' : 'desativado'}! O bot agora ${antipvData.mode ? 'ignora mensagens no privado' : 'responde normalmente no privado'}.`);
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

`console.error`


# C0316 — !entrar

---
**Comando(s):** `!entrar`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
````


**Resposta:**

Envio em index.js:22920 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono 💔")
````

Envio em index.js:22921 — `reply`:

````javascript
reply('Digite um link de convite válido! Exemplo: ' + prefix + 'entrar https://chat.whatsapp.com/...')
````

Envio em index.js:22924 — `reply`:

````javascript
reply(`✅ Entrei no grupo com sucesso!`)
````

Envio em index.js:22926 — `reply`:

````javascript
reply('❌ Erro ao entrar no grupo. Link inválido ou permissão negada.')
````

Envio em index.js:22930 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
22920: se (!isOwner)
22921: se (!q || !q.includes('chat.whatsapp.com'))
````
Barreiras locais de papel/contexto:

index.js:22920
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
````

**Local:** [index.js:22918](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:22918>) até linha 22932.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'entrar':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
          if (!q || !q.includes('chat.whatsapp.com')) return reply('Digite um link de convite válido! Exemplo: ' + prefix + 'entrar https://chat.whatsapp.com/...');
          const code = q.split('https://chat.whatsapp.com/')[1];
          await nazu.groupAcceptInvite(code).then(res => {
            reply(`✅ Entrei no grupo com sucesso!`);
          }).catch(err => {
            reply('❌ Erro ao entrar no grupo. Link inválido ou permissão negada.');
          });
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

`q.includes`, `q.split`, `nazu.groupAcceptInvite(code).then(res => {
            reply(`✅ Entrei no grupo com sucesso!`);
          }).catch`, `nazu.groupAcceptInvite(code).then`, `nazu.groupAcceptInvite`, `console.error`


# C0317 — !sairgp

---
**Comando(s):** `!sairgp`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
````


**Resposta:**

Envio em index.js:22935 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono 💔")
````

Envio em index.js:22948 — `reply`:

````javascript
reply('❌ Você precisa estar em um grupo ou fornecer o ID do grupo! Exemplo: ' + prefix + 'sairgp 120363123456789012@g.us')
````

Envio em index.js:22954 — `reply`:

````javascript
reply('❌ ID de grupo inválido! Deve terminar com @g.us')
````

Envio em index.js:22961 — `reply`:

````javascript
reply('❌ Grupo não encontrado ou não tenho acesso a ele.')
````

Envio em index.js:22968 — `reply`:

````javascript
reply(`✅ Sai do grupo "${groupName}" com sucesso!`)
````

Envio em index.js:22972 — `reply`:

````javascript
reply(`✅ Comando de saída executado para o grupo ${groupId}`)
````

Envio em index.js:22976 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 22937:
````javascript
groupId = null
````

Linha 22941:
````javascript
groupId = q.trim()
````

Linha 22944:
````javascript
groupId = groupId + '@g.us'
````

Linha 22949:
````javascript
groupId = from
````

Linha 22959:
````javascript
groupMetadata = await nazu.groupMetadata(groupId).catch(() => null)
````

Linha 22964:
````javascript
groupName = groupMetadata.subject || 'Grupo desconhecido'
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
22935: se (!isOwner)
22939: se (q && q.trim())
22943: se (!groupId.includes('@'))
22948: se (!isGroup)
22953: se (!groupId.endsWith('@g.us'))
22960: se (!groupMetadata)
````
Barreiras locais de papel/contexto:

index.js:22935
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
````

index.js:22948
````javascript
if (!isGroup) return reply('❌ Você precisa estar em um grupo ou fornecer o ID do grupo! Exemplo: ' + prefix + 'sairgp 120363123456789012@g.us');
````

**Local:** [index.js:22933](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:22933>) até linha 22978.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'sairgp':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
          
          let groupId = null;
          
          if (q && q.trim()) {
            // Se forneceu um ID, usa ele
            groupId = q.trim();
            // Garante que tem @g.us se não tiver
            if (!groupId.includes('@')) {
              groupId = groupId + '@g.us';
            }
          } else {
            // Se não forneceu ID, usa o grupo atual
            if (!isGroup) return reply('❌ Você precisa estar em um grupo ou fornecer o ID do grupo! Exemplo: ' + prefix + 'sairgp 120363123456789012@g.us');
            groupId = from;
          }
          
          // Verifica se é um ID de grupo válido
          if (!groupId.endsWith('@g.us')) {
            return reply('❌ ID de grupo inválido! Deve terminar com @g.us');
          }
          
          // Tenta obter informações do grupo para confirmar
          try {
            const groupMetadata = await nazu.groupMetadata(groupId).catch(() => null);
            if (!groupMetadata) {
              return reply('❌ Grupo não encontrado ou não tenho acesso a ele.');
            }
            
            const groupName = groupMetadata.subject || 'Grupo desconhecido';
            
            // Sai do grupo
            await nazu.groupLeave(groupId);
            await reply(`✅ Sai do grupo "${groupName}" com sucesso!`);
          } catch (error) {
            // Tenta sair mesmo assim
            await nazu.groupLeave(groupId).catch(() => {});
            await reply(`✅ Comando de saída executado para o grupo ${groupId}`);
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

`q.trim`, `groupId.includes`, `groupId.endsWith`, `nazu.groupMetadata(groupId).catch`, `nazu.groupMetadata`, `nazu.groupLeave`, `nazu.groupLeave(groupId).catch`, `console.error`


# C0318 — !tm

---
**Comando(s):** `!tm`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
````


**Resposta:**

Envio em index.js:22981 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono 💔")
````

Envio em index.js:22982 — `reply`:

````javascript
reply('Digite uma mensagem ou marque uma imagem/vídeo! Exemplo: ' + prefix + 'tm Olá a todos!')
````

Envio em index.js:23052 — `sendMessage`:

````javascript
nazu.sendMessage(group.id, message)
````

Envio em index.js:23064 — `reply`:

````javascript
reply(`✅ Transmissão enviada para ${enviados}/${totalGroups} grupos!`)
````

Envio em index.js:23067 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 22984:
````javascript
cabecalho = `╔══════════════════════\n║  📡 *TRANSMISSÃO DA BOT* 📡\n╚══════════════════════\n\n`
````

Linha 22987:
````javascript
baseMessage = {}
````

Linha 22991:
````javascript
image = await getFileBuffer(info.message.imageMessage, 'image')
````

Linha 22992:
````javascript
captionOriginal = info.message.imageMessage?.caption || ''
````

Linha 22993:
````javascript
textoFinal = q || captionOriginal
````

Linha 22995:
````javascript
baseMessage = {
              image,
              caption: textoFinal ? `${cabecalho}${textoFinal}` : cabecalho.trim()
            }
````

Linha 23002:
````javascript
video = await getFileBuffer(info.message.videoMessage, 'video')
````

Linha 23003:
````javascript
captionOriginal = info.message.videoMessage?.caption || ''
````

Linha 23004:
````javascript
textoFinal = q || captionOriginal
````

Linha 23006:
````javascript
baseMessage = {
              video,
              caption: textoFinal ? `${cabecalho}${textoFinal}` : cabecalho.trim()
            }
````

Linha 23013:
````javascript
image = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.imageMessage, 'image')
````

Linha 23015:
````javascript
baseMessage = {
              image,
              caption: q ? `${cabecalho}${q}` : cabecalho.trim()
            }
````

Linha 23022:
````javascript
video = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.videoMessage, 'video')
````

Linha 23024:
````javascript
baseMessage = {
              video,
              caption: q ? `${cabecalho}${q}` : cabecalho.trim()
            }
````

Linha 23031:
````javascript
baseMessage = {
              text: `${cabecalho}${q}`
            }
````

Linha 23036:
````javascript
groups = await nazu.groupFetchAllParticipating()
````

Linha 23037:
````javascript
totalGroups = Object.keys(groups).length
````

Linha 23038:
````javascript
enviados = 0
````

Linha 23043:
````javascript
message = { ...baseMessage }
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

### Retorno de genSuffix — [index.js:22985](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:22985>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
image: image (linha 22996)

video: video (linha 23007)

image: image (linha 23016)

video: video (linha 23025)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
22981: se (!isOwner)
22982: se (!q && !isImage && !isVideo && !isQuotedImage && !isQuotedVideo)
22990: se (isImage)
23001: se (isVideo)
23012: se (isQuotedImage)
23021: se (isQuotedVideo)
23045: se (message.caption)
23048: se (message.text)
23055: se (enviados < totalGroups)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
23056: delay = Math.floor(Math.random() * 1000) + 1000
23057: setTimeout — intervalo: delay
````
Barreiras locais de papel/contexto:

index.js:22981
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
````

**Local:** [index.js:22979](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:22979>) até linha 23069.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'tm':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
          if (!q && !isImage && !isVideo && !isQuotedImage && !isQuotedVideo) return reply('Digite uma mensagem ou marque uma imagem/vídeo! Exemplo: ' + prefix + 'tm Olá a todos!');
          
          const cabecalho = `╔══════════════════════\n║  📡 *TRANSMISSÃO DA BOT* 📡\n╚══════════════════════\n\n`;
          const genSuffix = () => Math.floor(100 + Math.random() * 900).toString();
          
          let baseMessage = {};
          
          // Verifica se a mensagem atual tem imagem
          if (isImage) {
            const image = await getFileBuffer(info.message.imageMessage, 'image');
            const captionOriginal = info.message.imageMessage?.caption || '';
            const textoFinal = q || captionOriginal;
            
            baseMessage = {
              image,
              caption: textoFinal ? `${cabecalho}${textoFinal}` : cabecalho.trim()
            };
          } 
          // Verifica se a mensagem atual tem vídeo
          else if (isVideo) {
            const video = await getFileBuffer(info.message.videoMessage, 'video');
            const captionOriginal = info.message.videoMessage?.caption || '';
            const textoFinal = q || captionOriginal;
            
            baseMessage = {
              video,
              caption: textoFinal ? `${cabecalho}${textoFinal}` : cabecalho.trim()
            };
          }
          // Verifica se cita uma imagem
          else if (isQuotedImage) {
            const image = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.imageMessage, 'image');
            
            baseMessage = {
              image,
              caption: q ? `${cabecalho}${q}` : cabecalho.trim()
            };
          } 
          // Verifica se cita um vídeo
          else if (isQuotedVideo) {
            const video = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.videoMessage, 'video');
            
            baseMessage = {
              video,
              caption: q ? `${cabecalho}${q}` : cabecalho.trim()
            };
          } 
          // Apenas texto
          else {
            baseMessage = {
              text: `${cabecalho}${q}`
            };
          }
          
          const groups = await nazu.groupFetchAllParticipating();
          const totalGroups = Object.keys(groups).length;
          let enviados = 0;
          
          for (const group of Object.values(groups)) {
            try {
              const suffix = genSuffix();
              const message = { ...baseMessage };
              
              if (message.caption) {
                message.caption = `${message.caption}\n\n> ID: ${suffix}`;
              }
              if (message.text) {
                message.text = `${message.text}\n\n> ID: ${suffix}`;
              }
              
              await nazu.sendMessage(group.id, message);
              enviados++;
              
              if (enviados < totalGroups) {
                const delay = Math.floor(Math.random() * 1000) + 1000;
                await new Promise(resolve => setTimeout(resolve, delay));
              }
            } catch (error) {
              console.error(`Erro ao enviar para grupo ${group.id}:`, error.message);
            }
          }
          
          await reply(`✅ Transmissão enviada para ${enviados}/${totalGroups} grupos!`);
        } catch (e) {
          console.error(e);
          await reply("Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [genSuffix — index.js:22985](../funcoes/F00120.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Math.floor(100 + Math.random() * 900).toString`, `Math.floor`, `Math.random`, `cabecalho.trim`, `nazu.groupFetchAllParticipating`, `Object.keys`, `Object.values`, `setTimeout`, `console.error`


# C0319 — !inscrevertm

---
**Comando(s):** `!inscrevertm` / `!inscrevertm2`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:23075 — `reply`:

````javascript
reply('⚠️ Este comando só funciona no privado! Me chama no PV para se inscrever.')
````

Envio em index.js:23080 — `reply`:

````javascript
reply(`✅ Você já está inscrito nas transmissões!\n\n📊 *Estatísticas:*\n• Total de inscritos: ${stats.totalSubscribers}\n• Mensagens enviadas: ${stats.totalMessages}\n• Última transmissão: ${stats.lastBroadcast || 'Nenhuma ainda'}`)
````

Envio em index.js:23086 — `reply`:

````javascript
reply(`🎉 *Inscrição confirmada!*\n\nVocê agora receberá as transmissões da bot diretamente no seu privado.\n\n💡 *Como funciona:*\n• Você receberá mensagens importantes da equipe\n• Para cancelar, use: ${prefix}desinscrever\n\n✨ Obrigado por se inscrever!`)
````

Envio em index.js:23089 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao processar sua inscrição. Tente novamente mais tarde.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 23079:
````javascript
stats = transmissao.getStats()
````



### Retorno de isSubscribed — [start/dados/src/funcs/utils/transmissao.js:137](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/transmissao.js:137>)

### Retorno de getStats — [start/dados/src/funcs/utils/transmissao.js:153](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/transmissao.js:153>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 155:
````javascript
return {
        totalSubscribers: data.stats.totalSubscribers,
        totalMessages: data.stats.totalMessages,
        lastBroadcast: data.stats.lastBroadcast,
        subscribers: data.subscribers
    };
````

Montagem dos retornos:

Linha 154:
````javascript
data = loadSubscribers()
````

### Retorno de subscribe — [start/dados/src/funcs/utils/transmissao.js:62](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/transmissao.js:62>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 69:
````javascript
return {
            success: false,
            message: '⚠️ Você já está inscrito na lista de transmissão!'
        };
````

Linha 86:
````javascript
return {
            success: true,
            message: `✅ *Inscrição realizada com sucesso!*\n\n` +
                     `📱 Você agora receberá as transmissões do dono.\n` +
                     `👥 Total de inscritos: ${data.stats.totalSubscribers}\n\n` +
                     `💡 Para cancelar, use o mesmo comando novamente.`
        };
````

Linha 95:
````javascript
return {
        success: false,
        message: '❌ Erro ao inscrever na lista de transmissão.'
    };
````

Montagem dos retornos:

Linha 63:
````javascript
data = loadSubscribers()
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23075: se (isGroup)
23078: se (transmissao.isSubscribed(sender))
````
Barreiras locais de papel/contexto:

index.js:23075
````javascript
if (isGroup) return reply('⚠️ Este comando só funciona no privado! Me chama no PV para se inscrever.');
````

**Local:** [index.js:23072](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23072>) até linha 23091.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'inscrevertm':
      case 'inscrevertm2':
        try {
          if (isGroup) return reply('⚠️ Este comando só funciona no privado! Me chama no PV para se inscrever.');
          
          // Verifica se o usuário já está inscrito
          if (transmissao.isSubscribed(sender)) {
            const stats = transmissao.getStats();
            return reply(`✅ Você já está inscrito nas transmissões!\n\n📊 *Estatísticas:*\n• Total de inscritos: ${stats.totalSubscribers}\n• Mensagens enviadas: ${stats.totalMessages}\n• Última transmissão: ${stats.lastBroadcast || 'Nenhuma ainda'}`);
          }
          
          // Inscreve o usuário
          transmissao.subscribe(sender, pushname || 'Usuário');
          
          reply(`🎉 *Inscrição confirmada!*\n\nVocê agora receberá as transmissões da bot diretamente no seu privado.\n\n💡 *Como funciona:*\n• Você receberá mensagens importantes da equipe\n• Para cancelar, use: ${prefix}desinscrever\n\n✨ Obrigado por se inscrever!`);
        } catch (e) {
          console.error('[INSCREVERTM ERROR]', e);
          await reply("❌ Ocorreu um erro ao processar sua inscrição. Tente novamente mais tarde.");
        }
        break;
````

### Funções vinculadas

- [isSubscribed — start/dados/src/funcs/utils/transmissao.js:137](../funcoes/F01112.md)
- [getStats — start/dados/src/funcs/utils/transmissao.js:153](../funcoes/F01114.md)
- [subscribe — start/dados/src/funcs/utils/transmissao.js:62](../funcoes/F01110.md)
- [loadSubscribers — start/dados/src/funcs/utils/transmissao.js:15](../funcoes/F01108.md)
- [saveSubscribers — start/dados/src/funcs/utils/transmissao.js:45](../funcoes/F01109.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0320 — !desinscrever

---
**Comando(s):** `!desinscrever` / `!desinscrevertm` / `!cancelartm`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:23097 — `reply`:

````javascript
reply('⚠️ Este comando só funciona no privado!')
````

Envio em index.js:23101 — `reply`:

````javascript
reply('⚠️ Você não está inscrito nas transmissões.')
````

Envio em index.js:23107 — `reply`:

````javascript
reply(`✅ *Inscrição cancelada!*\n\nVocê não receberá mais as transmissões.\n\n💡 Para se inscrever novamente, use: ${prefix}inscrevertm`)
````

Envio em index.js:23110 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao processar sua solicitação.")
````



### Retorno de isSubscribed — [start/dados/src/funcs/utils/transmissao.js:137](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/transmissao.js:137>)

### Retorno de unsubscribe — [start/dados/src/funcs/utils/transmissao.js:104](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/transmissao.js:104>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 111:
````javascript
return {
            success: false,
            message: '⚠️ Você não está inscrito na lista de transmissão!'
        };
````

Linha 120:
````javascript
return {
            success: true,
            message: `✅ *Inscrição cancelada!*\n\n` +
                     `📱 Você não receberá mais transmissões.\n` +
                     `👥 Total de inscritos: ${data.stats.totalSubscribers}`
        };
````

Linha 128:
````javascript
return {
        success: false,
        message: '❌ Erro ao cancelar inscrição.'
    };
````

Montagem dos retornos:

Linha 105:
````javascript
data = loadSubscribers()
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23097: se (isGroup)
23100: se (!transmissao.isSubscribed(sender))
````
Barreiras locais de papel/contexto:

index.js:23097
````javascript
if (isGroup) return reply('⚠️ Este comando só funciona no privado!');
````

**Local:** [index.js:23093](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23093>) até linha 23112.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'desinscrever':
      case 'desinscrevertm':
      case 'cancelartm':
        try {
          if (isGroup) return reply('⚠️ Este comando só funciona no privado!');
          
          // Verifica se o usuário está inscrito
          if (!transmissao.isSubscribed(sender)) {
            return reply('⚠️ Você não está inscrito nas transmissões.');
          }
          
          // Remove a inscrição
          transmissao.unsubscribe(sender);
          
          reply(`✅ *Inscrição cancelada!*\n\nVocê não receberá mais as transmissões.\n\n💡 Para se inscrever novamente, use: ${prefix}inscrevertm`);
        } catch (e) {
          console.error('[DESINSCREVER ERROR]', e);
          await reply("❌ Ocorreu um erro ao processar sua solicitação.");
        }
        break;
````

### Funções vinculadas

- [isSubscribed — start/dados/src/funcs/utils/transmissao.js:137](../funcoes/F01112.md)
- [unsubscribe — start/dados/src/funcs/utils/transmissao.js:104](../funcoes/F01111.md)
- [loadSubscribers — start/dados/src/funcs/utils/transmissao.js:15](../funcoes/F01108.md)
- [saveSubscribers — start/dados/src/funcs/utils/transmissao.js:45](../funcoes/F01109.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0321 — !tm2

---
**Comando(s):** `!tm2`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("🚫 Este comando é apenas para o meu dono 💔");
````


**Resposta:**

Envio em index.js:23116 — `reply`:

````javascript
reply("🚫 Este comando é apenas para o meu dono 💔")
````

Envio em index.js:23117 — `reply`:

````javascript
reply('Digite uma mensagem ou marque uma imagem/vídeo! Exemplo: ' + prefix + 'tm2 Olá inscritos!')
````

Envio em index.js:23123 — `reply`:

````javascript
reply('⚠️ Ainda não há inscritos para enviar a transmissão.\n\n💡 Os usuários devem usar o comando /inscrevertm no privado para se inscrever.')
````

Envio em index.js:23195 — `sendMessage`:

````javascript
nazu.sendMessage(subscriber.id, message)
````

Envio em index.js:23219 — `reply`:

````javascript
reply(`✅ *Transmissão concluída!*\n\n📊 *Resultado:*\n• Enviados: ${enviados}\n• Falhas: ${falhas}\n• Total de inscritos: ${stats.totalSubscribers}\n\n🕐 ${new Date().toLocaleString('pt-BR')}`)
````

Envio em index.js:23222 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao enviar a transmissão.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 23120:
````javascript
subscribers = transmissao.getSubscribers()
````

Linha 23126:
````javascript
cabecalho = `╔══════════════════════\n║  📡 *TRANSMISSÃO PRIVADA* 📡\n╚══════════════════════\n\n`
````

Linha 23129:
````javascript
baseMessage = {}
````

Linha 23133:
````javascript
image = await getFileBuffer(info.message.imageMessage, 'image')
````

Linha 23134:
````javascript
captionOriginal = info.message.imageMessage?.caption || ''
````

Linha 23135:
````javascript
textoFinal = q || captionOriginal
````

Linha 23137:
````javascript
baseMessage = {
              image,
              caption: textoFinal ? `${cabecalho}${textoFinal}` : cabecalho.trim()
            }
````

Linha 23144:
````javascript
video = await getFileBuffer(info.message.videoMessage, 'video')
````

Linha 23145:
````javascript
captionOriginal = info.message.videoMessage?.caption || ''
````

Linha 23146:
````javascript
textoFinal = q || captionOriginal
````

Linha 23148:
````javascript
baseMessage = {
              video,
              caption: textoFinal ? `${cabecalho}${textoFinal}` : cabecalho.trim()
            }
````

Linha 23155:
````javascript
image = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.imageMessage, 'image')
````

Linha 23157:
````javascript
baseMessage = {
              image,
              caption: q ? `${cabecalho}${q}` : cabecalho.trim()
            }
````

Linha 23164:
````javascript
video = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.videoMessage, 'video')
````

Linha 23166:
````javascript
baseMessage = {
              video,
              caption: q ? `${cabecalho}${q}` : cabecalho.trim()
            }
````

Linha 23173:
````javascript
baseMessage = {
              text: `${cabecalho}${q}`
            }
````

Linha 23178:
````javascript
totalSubscribers = subscribers.length
````

Linha 23179:
````javascript
enviados = 0
````

Linha 23180:
````javascript
falhas = 0
````

Linha 23186:
````javascript
message = { ...baseMessage }
````

Linha 23218:
````javascript
stats = transmissao.getStats()
````



### Retorno de getSubscribers — [start/dados/src/funcs/utils/transmissao.js:145](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/transmissao.js:145>)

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

### Retorno de genSuffix — [index.js:22985](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:22985>)

### Retorno de incrementMessageCount — [start/dados/src/funcs/utils/transmissao.js:166](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/transmissao.js:166>)

### Retorno de removeSubscriber — [start/dados/src/funcs/utils/transmissao.js:182](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/transmissao.js:182>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 187:
````javascript
return {
            success: false,
            message: '⚠️ Usuário não encontrado na lista!'
        };
````

Linha 197:
````javascript
return {
            success: true,
            message: `✅ Usuário ${subscriber.name} removido da lista!\n👥 Total: ${data.stats.totalSubscribers}`
        };
````

Linha 203:
````javascript
return {
        success: false,
        message: '❌ Erro ao remover usuário.'
    };
````

Montagem dos retornos:

Linha 183:
````javascript
data = loadSubscribers()
````

Linha 185:
````javascript
subscriber = data.subscribers.find(sub => sub.id === userId)
````

### Retorno de getStats — [start/dados/src/funcs/utils/transmissao.js:153](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/transmissao.js:153>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 155:
````javascript
return {
        totalSubscribers: data.stats.totalSubscribers,
        totalMessages: data.stats.totalMessages,
        lastBroadcast: data.stats.lastBroadcast,
        subscribers: data.subscribers
    };
````

Montagem dos retornos:

Linha 154:
````javascript
data = loadSubscribers()
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
image: image (linha 23138)

video: video (linha 23149)

image: image (linha 23158)

video: video (linha 23167)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23116: se (!isOwner)
23117: se (!q && !isImage && !isVideo && !isQuotedImage && !isQuotedVideo)
23122: se (subscribers.length === 0)
23132: se (isImage)
23143: se (isVideo)
23154: se (isQuotedImage)
23163: se (isQuotedVideo)
23188: se (message.caption)
23191: se (message.text)
23202: se (enviados < totalSubscribers)
23211: se (error.message.includes('not-authorized') || error.message.includes('invalid'))
````
Valores/expressões de tempo, custo e recompensa:

````javascript
23203: delay = Math.floor(Math.random() * 2000) + 1500
23204: setTimeout — intervalo: delay
````
Barreiras locais de papel/contexto:

index.js:23116
````javascript
if (!isOwner) return reply("🚫 Este comando é apenas para o meu dono 💔");
````

**Local:** [index.js:23114](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23114>) até linha 23224.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'tm2':
        try {
          if (!isOwner) return reply("🚫 Este comando é apenas para o meu dono 💔");
          if (!q && !isImage && !isVideo && !isQuotedImage && !isQuotedVideo) return reply('Digite uma mensagem ou marque uma imagem/vídeo! Exemplo: ' + prefix + 'tm2 Olá inscritos!');
          
          // Obtém lista de inscritos
          const subscribers = transmissao.getSubscribers();
          
          if (subscribers.length === 0) {
            return reply('⚠️ Ainda não há inscritos para enviar a transmissão.\n\n💡 Os usuários devem usar o comando /inscrevertm no privado para se inscrever.');
          }
          
          const cabecalho = `╔══════════════════════\n║  📡 *TRANSMISSÃO PRIVADA* 📡\n╚══════════════════════\n\n`;
          const genSuffix = () => Math.floor(100 + Math.random() * 900).toString();
          
          let baseMessage = {};
          
          // Verifica se a mensagem atual tem imagem
          if (isImage) {
            const image = await getFileBuffer(info.message.imageMessage, 'image');
            const captionOriginal = info.message.imageMessage?.caption || '';
            const textoFinal = q || captionOriginal;
            
            baseMessage = {
              image,
              caption: textoFinal ? `${cabecalho}${textoFinal}` : cabecalho.trim()
            };
          } 
          // Verifica se a mensagem atual tem vídeo
          else if (isVideo) {
            const video = await getFileBuffer(info.message.videoMessage, 'video');
            const captionOriginal = info.message.videoMessage?.caption || '';
            const textoFinal = q || captionOriginal;
            
            baseMessage = {
              video,
              caption: textoFinal ? `${cabecalho}${textoFinal}` : cabecalho.trim()
            };
          }
          // Verifica se cita uma imagem
          else if (isQuotedImage) {
            const image = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.imageMessage, 'image');
            
            baseMessage = {
              image,
              caption: q ? `${cabecalho}${q}` : cabecalho.trim()
            };
          } 
          // Verifica se cita um vídeo
          else if (isQuotedVideo) {
            const video = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.videoMessage, 'video');
            
            baseMessage = {
              video,
              caption: q ? `${cabecalho}${q}` : cabecalho.trim()
            };
          } 
          // Apenas texto
          else {
            baseMessage = {
              text: `${cabecalho}${q}`
            };
          }
          
          const totalSubscribers = subscribers.length;
          let enviados = 0;
          let falhas = 0;
          
          // Envia para cada inscrito
          for (const subscriber of subscribers) {
            try {
              const suffix = genSuffix();
              const message = { ...baseMessage };
              
              if (message.caption) {
                message.caption = `${message.caption}\n\n> ID: ${suffix}`;
              }
              if (message.text) {
                message.text = `${message.text}\n\n> ID: ${suffix}`;
              }
              
              await nazu.sendMessage(subscriber.id, message);
              enviados++;
              
              // Incrementa contador de mensagens recebidas pelo usuário
              transmissao.incrementMessageCount(subscriber.id);
              
              // Delay aleatório entre envios para evitar ban
              if (enviados < totalSubscribers) {
                const delay = Math.floor(Math.random() * 2000) + 1500; // 1.5s a 3.5s
                await new Promise(resolve => setTimeout(resolve, delay));
              }
            } catch (error) {
              console.error(`Erro ao enviar para ${subscriber.id}:`, error.message);
              falhas++;
              
              // Se o erro for por conta bloqueada/número inválido, remove da lista
              if (error.message.includes('not-authorized') || error.message.includes('invalid')) {
                transmissao.removeSubscriber(subscriber.id);
                console.log(`Inscrito ${subscriber.id} removido automaticamente (conta inválida)`);
              }
            }
          }
          
          const stats = transmissao.getStats();
          await reply(`✅ *Transmissão concluída!*\n\n📊 *Resultado:*\n• Enviados: ${enviados}\n• Falhas: ${falhas}\n• Total de inscritos: ${stats.totalSubscribers}\n\n🕐 ${new Date().toLocaleString('pt-BR')}`);
        } catch (e) {
          console.error('[TM2 ERROR]', e);
          await reply("❌ Ocorreu um erro ao enviar a transmissão.");
        }
        break;
````

### Funções vinculadas

- [getSubscribers — start/dados/src/funcs/utils/transmissao.js:145](../funcoes/F01113.md)
- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [genSuffix — index.js:22985](../funcoes/F00120.md)
- [incrementMessageCount — start/dados/src/funcs/utils/transmissao.js:166](../funcoes/F01115.md)
- [removeSubscriber — start/dados/src/funcs/utils/transmissao.js:182](../funcoes/F01116.md)
- [getStats — start/dados/src/funcs/utils/transmissao.js:153](../funcoes/F01114.md)
- [loadSubscribers — start/dados/src/funcs/utils/transmissao.js:15](../funcoes/F01108.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)
- [saveSubscribers — start/dados/src/funcs/utils/transmissao.js:45](../funcoes/F01109.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Math.floor(100 + Math.random() * 900).toString`, `Math.floor`, `Math.random`, `cabecalho.trim`, `setTimeout`, `console.error`, `error.message.includes`, `console.log`, `new Date().toLocaleString`


# C0322 — !statustm

---
**Comando(s):** `!statustm` / `!statustm2`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("🚫 Este comando é apenas para o meu dono 💔");
````


**Resposta:**

Envio em index.js:23229 — `reply`:

````javascript
reply("🚫 Este comando é apenas para o meu dono 💔")
````

Envio em index.js:23254 — `reply`:

````javascript
reply(message)
````

Envio em index.js:23257 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao consultar as estatísticas.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 23231:
````javascript
stats = transmissao.getStats()
````

Linha 23232:
````javascript
subscribers = transmissao.getSubscribers()
````

Linha 23234:
````javascript
message = `📊 *STATUS DA TRANSMISSÃO TM2*\n\n`
````

Linha 23235:
````javascript
message += `👥 *Inscritos:* ${stats.totalSubscribers}\n`
````

Linha 23236:
````javascript
message += `📨 *Mensagens enviadas:* ${stats.totalMessages}\n`
````

Linha 23237:
````javascript
message += `🕐 *Última transmissão:* ${stats.lastBroadcast || 'Nenhuma ainda'}\n\n`
````

Linha 23240:
````javascript
message += `📋 *Lista de inscritos:*\n`
````

Linha 23242:
````javascript
nome = sub.name || 'Sem nome'
````

Linha 23243:
````javascript
msgs = sub.messagesReceived || 0
````

Linha 23244:
````javascript
message += `${i + 1}. ${nome} (${msgs} msgs)\n`
````

Linha 23248:
````javascript
message += `\n... e mais ${subscribers.length - 20} inscritos.`
````

Linha 23251:
````javascript
message += `⚠️ Ainda não há inscritos.`
````



### Retorno de getStats — [start/dados/src/funcs/utils/transmissao.js:153](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/transmissao.js:153>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 155:
````javascript
return {
        totalSubscribers: data.stats.totalSubscribers,
        totalMessages: data.stats.totalMessages,
        lastBroadcast: data.stats.lastBroadcast,
        subscribers: data.subscribers
    };
````

Montagem dos retornos:

Linha 154:
````javascript
data = loadSubscribers()
````

### Retorno de getSubscribers — [start/dados/src/funcs/utils/transmissao.js:145](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/transmissao.js:145>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23229: se (!isOwner)
23239: se (subscribers.length > 0)
23247: se (subscribers.length > 20)
````
Barreiras locais de papel/contexto:

index.js:23229
````javascript
if (!isOwner) return reply("🚫 Este comando é apenas para o meu dono 💔");
````

**Local:** [index.js:23226](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23226>) até linha 23259.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'statustm':
      case 'statustm2':
        try {
          if (!isOwner) return reply("🚫 Este comando é apenas para o meu dono 💔");
          
          const stats = transmissao.getStats();
          const subscribers = transmissao.getSubscribers();
          
          let message = `📊 *STATUS DA TRANSMISSÃO TM2*\n\n`;
          message += `👥 *Inscritos:* ${stats.totalSubscribers}\n`;
          message += `📨 *Mensagens enviadas:* ${stats.totalMessages}\n`;
          message += `🕐 *Última transmissão:* ${stats.lastBroadcast || 'Nenhuma ainda'}\n\n`;
          
          if (subscribers.length > 0) {
            message += `📋 *Lista de inscritos:*\n`;
            subscribers.slice(0, 20).forEach((sub, i) => {
              const nome = sub.name || 'Sem nome';
              const msgs = sub.messagesReceived || 0;
              message += `${i + 1}. ${nome} (${msgs} msgs)\n`;
            });
            
            if (subscribers.length > 20) {
              message += `\n... e mais ${subscribers.length - 20} inscritos.`;
            }
          } else {
            message += `⚠️ Ainda não há inscritos.`;
          }
          
          reply(message);
        } catch (e) {
          console.error('[STATUSTM ERROR]', e);
          await reply("❌ Ocorreu um erro ao consultar as estatísticas.");
        }
        break;
````

### Funções vinculadas

- [getStats — start/dados/src/funcs/utils/transmissao.js:153](../funcoes/F01114.md)
- [getSubscribers — start/dados/src/funcs/utils/transmissao.js:145](../funcoes/F01113.md)
- [loadSubscribers — start/dados/src/funcs/utils/transmissao.js:15](../funcoes/F01108.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`subscribers.slice(0, 20).forEach`, `subscribers.slice`, `console.error`


# C0323 — !reviverqr

---
**Comando(s):** `!reviverqr`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply('🚫 Este comando é exclusivo para o proprietário!');
````


**Resposta:**

Envio em index.js:23262 — `reply`:

````javascript
reply('🚫 Este comando é exclusivo para o proprietário!')
````

Envio em index.js:23291 — `reply`:

````javascript
reply(message)
````

Envio em index.js:23293 — `reply`:

````javascript
reply('🔄 Reiniciando agora...')
````

Envio em index.js:23299 — `reply`:

````javascript
reply(`❌ Erro ao executar a limpeza: ${error.message}`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 23265:
````javascript
totalDeleted = 0
````

Linha 23280:
````javascript
message = '🧹 Limpeza de arquivos concluída!\n\n'
````

Linha 23282:
````javascript
message += '📊 Arquivos excluídos por categoria:\n'
````

Linha 23285:
````javascript
message += `- ${category}: ${count} arquivo(s)\n`
````

Linha 23288:
````javascript
message += `\n📈 Total de arquivos excluídos: ${totalDeleted}\n`
````

Linha 23290:
````javascript
message += '🔄 Reiniciando o sistema em 2 segundos...'
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23262: se (!isOwner)
23272: se (file.startsWith(pattern))
````
Valores/expressões de tempo, custo e recompensa:

````javascript
23292: setTimeout — intervalo: 2000
23294: setTimeout — intervalo: 1200
````
Barreiras locais de papel/contexto:

index.js:23262
````javascript
if (!isOwner) return reply('🚫 Este comando é exclusivo para o proprietário!');
````

**Local:** [index.js:23261](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23261>) até linha 23301.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'reviverqr':
        if (!isOwner) return reply('🚫 Este comando é exclusivo para o proprietário!');
        const qrcodeDir = pathz.join(__dirname, '..', 'database', 'qr-code');
        const filePatterns = ['pre-key', 'sender', 'session'];
        let totalDeleted = 0;
        const deletedByCategory = {};
        try {
          filePatterns.forEach(pattern => deletedByCategory[pattern] = 0);
          const files = fs.readdirSync(qrcodeDir);
          for (const file of files) {
            for (const pattern of filePatterns) {
              if (file.startsWith(pattern)) {
                const filePath = pathz.join(qrcodeDir, file);
                fs.unlinkSync(filePath);
                deletedByCategory[pattern]++;
                totalDeleted++;
              }
            }
          }
          let message = '🧹 Limpeza de arquivos concluída!\n\n';
          
          message += '📊 Arquivos excluídos por categoria:\n';
          for (const [category, count] of Object.entries(deletedByCategory)) {
            
            message += `- ${category}: ${count} arquivo(s)\n`;
          }
          
          message += `\n📈 Total de arquivos excluídos: ${totalDeleted}\n`;
          
          message += '🔄 Reiniciando o sistema em 2 segundos...';
          reply(message);
          setTimeout(() => {
            reply('🔄 Reiniciando agora...');
            setTimeout(() => {
              process.exit();
            }, 1200);
          }, 2000);
        } catch (error) {
          reply(`❌ Erro ao executar a limpeza: ${error.message}`);
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`pathz.join`, `filePatterns.forEach`, `fs.readdirSync`, `file.startsWith`, `fs.unlinkSync`, `Object.entries`, `setTimeout`, `process.exit`


# C0324 — !cases

---
**Comando(s):** `!cases`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````


**Resposta:**

Envio em index.js:23303 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono")
````

Envio em index.js:23318 — `reply`:

````javascript
reply(`📜 *Lista de Comandos (Cases)*:\n\n${caseList.join('\n')}\n\nTotal: ${caseList.length} comandos`)
````

Envio em index.js:23321 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 23307:
````javascript
cases = new Set()
````

Linha 23317:
````javascript
caseList = Array.from(cases).sort()
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(__dirname + '/index.js', 'utf-8')
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23303: se (!isOwner)
````
Barreiras locais de papel/contexto:

index.js:23303
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````

**Local:** [index.js:23302](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23302>) até linha 23323.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'cases':
        if (!isOwner) return reply("Este comando é apenas para o meu dono");
        try {
          const indexContent = fs.readFileSync(__dirname + '/index.js', 'utf-8');
          const caseRegex = /case\s+'([^']+)'\s*:/g;
          const cases = new Set();
          let match;
          while ((match = caseRegex.exec(indexContent)) !== null) {
            cases.add(match[1]);
          }
          const multiCaseRegex = /case\s+'([^']+)'\s*:\s*case\s+'([^']+)'\s*:/g;
          while ((match = multiCaseRegex.exec(indexContent)) !== null) {
            cases.add(match[1]);
            cases.add(match[2]);
          }
          const caseList = Array.from(cases).sort();
          await reply(`📜 *Lista de Comandos (Cases)*:\n\n${caseList.join('\n')}\n\nTotal: ${caseList.length} comandos`);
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

`fs.readFileSync`, `caseRegex.exec`, `cases.add`, `multiCaseRegex.exec`, `Array.from(cases).sort`, `Array.from`, `caseList.join`, `console.error`


# C0325 — !getcase

---
**Comando(s):** `!getcase`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````


**Resposta:**

Envio em index.js:23325 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono")
````

Envio em index.js:23327 — `reply`:

````javascript
reply('❌ Digite o nome do comando. Exemplo: ' + prefix + 'getcase menu')
````

Envio em index.js:23330 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            document: Buffer.from(caseCode, 'utf-8'),
            mimetype: 'text/plain',
            fileName: `${q}.txt`
          }, {
            quoted: info
          })
````

Envio em index.js:23339 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 23329:
````javascript
caseCode = (fs.readFileSync(__dirname + "/index.js", "utf-8").match(new RegExp(`case\\s*["'\`]${q}["'\`]\\s*:[\\s\\S]*?break\\s*;?`, "i")) || [])[0]
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(__dirname + "/index.js", "utf-8")

document: Buffer.from(caseCode, 'utf-8') (linha 23331)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23325: se (!isOwner)
23327: se (!q)
````
Barreiras locais de papel/contexto:

index.js:23325
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````

**Local:** [index.js:23324](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23324>) até linha 23341.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'getcase':
        if (!isOwner) return reply("Este comando é apenas para o meu dono");
        try {
          if (!q) return reply('❌ Digite o nome do comando. Exemplo: ' + prefix + 'getcase menu');
          var caseCode;
          caseCode = (fs.readFileSync(__dirname + "/index.js", "utf-8").match(new RegExp(`case\\s*["'\`]${q}["'\`]\\s*:[\\s\\S]*?break\\s*;?`, "i")) || [])[0];
          await nazu.sendMessage(from, {
            document: Buffer.from(caseCode, 'utf-8'),
            mimetype: 'text/plain',
            fileName: `${q}.txt`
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

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.readFileSync(__dirname + "/index.js", "utf-8").match`, `fs.readFileSync`, `Buffer.from`, `console.error`


# C0326 — !boton

---
**Comando(s):** `!boton` / `!botoff`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````


**Resposta:**

Envio em index.js:23344 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono")
````

Envio em index.js:23349 — `reply`:

````javascript
reply('🌟 O bot já está ativado!')
````

Envio em index.js:23352 — `reply`:

````javascript
reply('🌙 O bot já está desativado!')
````

Envio em index.js:23357 — `reply`:

````javascript
reply(message)
````

Envio em index.js:23360 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 23356:
````javascript
message = command === 'boton' ? '✅ *Bot ativado!* Agora todos podem usar os comandos.' : '✅ *Bot desativado!* Apenas o dono pode usar comandos.'
````



### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23344: se (!isOwner)
23348: se (command === 'boton' && isOn)
23351: se (command === 'botoff' && !isOn)
````
Barreiras locais de papel/contexto:

index.js:23344
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````

**Local:** [index.js:23342](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23342>) até linha 23362.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'boton':
      case 'botoff':
        if (!isOwner) return reply("Este comando é apenas para o meu dono");
        try {
          const botStateFile = pathz.join(DATABASE_DIR, 'botState.json');
          const isOn = botState.status === 'on';
          if (command === 'boton' && isOn) {
            return reply('🌟 O bot já está ativado!');
          }
          if (command === 'botoff' && !isOn) {
            return reply('🌙 O bot já está desativado!');
          }
          botState.status = command === 'boton' ? 'on' : 'off';
          writeJsonFile(botStateFile, botState);
          const message = command === 'boton' ? '✅ *Bot ativado!* Agora todos podem usar os comandos.' : '✅ *Bot desativado!* Apenas o dono pode usar comandos.';
          await reply(message);
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`pathz.join`, `console.error`


# C0327 — !blockcmdg

---
**Comando(s):** `!blockcmdg`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````


**Resposta:**

Envio em index.js:23364 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono")
````

Envio em index.js:23368 — `reply`:

````javascript
reply('❌ Informe o comando a bloquear! Ex.: ' + prefix + 'blockcmd sticker')
````

Envio em index.js:23376 — `reply`:

````javascript
reply(`✅ Comando *${cmdToBlock}* bloqueado globalmente!\nMotivo: ${reason}`)
````

Envio em index.js:23379 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 23366:
````javascript
cmdToBlock = q?.toLowerCase().split(' ')[0]
````

Linha 23367:
````javascript
reason = q?.split(' ').slice(1).join(' ') || 'Sem motivo informado'
````



### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23364: se (!isOwner)
23368: se (!cmdToBlock)
````
Barreiras locais de papel/contexto:

index.js:23364
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````

**Local:** [index.js:23363](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23363>) até linha 23381.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'blockcmdg':
        if (!isOwner) return reply("Este comando é apenas para o meu dono");
        try {
          const cmdToBlock = q?.toLowerCase().split(' ')[0];
          const reason = q?.split(' ').slice(1).join(' ') || 'Sem motivo informado';
          if (!cmdToBlock) return reply('❌ Informe o comando a bloquear! Ex.: ' + prefix + 'blockcmd sticker');
          const blockFile = pathz.join(DATABASE_DIR, 'globalBlocks.json');
          globalBlocks.commands = globalBlocks.commands || {};
          globalBlocks.commands[cmdToBlock] = {
            reason,
            timestamp: Date.now()
          };
          writeJsonFile(blockFile, globalBlocks);
          await reply(`✅ Comando *${cmdToBlock}* bloqueado globalmente!\nMotivo: ${reason}`);
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q?.toLowerCase().split`, `q?.toLowerCase`, `q?.split(' ').slice(1).join`, `q?.split(' ').slice`, `q?.split`, `pathz.join`, `Date.now`, `console.error`


# C0328 — !unblockcmdg

---
**Comando(s):** `!unblockcmdg`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````


**Resposta:**

Envio em index.js:23383 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono")
````

Envio em index.js:23386 — `reply`:

````javascript
reply('❌ Informe o comando a desbloquear! Ex.: ' + prefix + 'unblockcmd sticker')
````

Envio em index.js:23389 — `reply`:

````javascript
reply(`❌ O comando *${cmdToUnblock}* não está bloqueado!`)
````

Envio em index.js:23393 — `reply`:

````javascript
reply(`✅ Comando *${cmdToUnblock}* desbloqueado globalmente!`)
````

Envio em index.js:23396 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 23385:
````javascript
cmdToUnblock = q?.toLowerCase().split(' ')[0]
````



### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23383: se (!isOwner)
23386: se (!cmdToUnblock)
23388: se (!globalBlocks.commands || !globalBlocks.commands[cmdToUnblock])
````
Barreiras locais de papel/contexto:

index.js:23383
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````

**Local:** [index.js:23382](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23382>) até linha 23398.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'unblockcmdg':
        if (!isOwner) return reply("Este comando é apenas para o meu dono");
        try {
          const cmdToUnblock = q?.toLowerCase().split(' ')[0];
          if (!cmdToUnblock) return reply('❌ Informe o comando a desbloquear! Ex.: ' + prefix + 'unblockcmd sticker');
          const blockFile = pathz.join(DATABASE_DIR, 'globalBlocks.json');
          if (!globalBlocks.commands || !globalBlocks.commands[cmdToUnblock]) {
            return reply(`❌ O comando *${cmdToUnblock}* não está bloqueado!`);
          }
          delete globalBlocks.commands[cmdToUnblock];
          writeJsonFile(blockFile, globalBlocks);
          await reply(`✅ Comando *${cmdToUnblock}* desbloqueado globalmente!`);
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q?.toLowerCase().split`, `q?.toLowerCase`, `pathz.join`, `console.error`


# C0329 — !blockuserg

---
**Comando(s):** `!blockuserg`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````


**Resposta:**

Envio em index.js:23400 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono")
````

Envio em index.js:23402 — `reply`:

````javascript
reply("Marque alguém 🙄")
````

Envio em index.js:23407 — `reply`:

````javascript
reply("Erro ao processar usuário mencionado")
````

Envio em index.js:23415 — `reply`:

````javascript
reply(`✅ Usuário @${getUserName(menc_os3)} bloqueado globalmente!\nMotivo: ${reason}`, {
            mentions: [menc_os3]
          })
````

Envio em index.js:23420 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 23404:
````javascript
reason = q ? q.includes('@') ? q.includes(' ') ? q.split(' ').slice(1).join(' ') : "Não informado" : q : 'Não informado'
````

Linha 23406:
````javascript
menc_os3 = (menc_os2 && menc_os2.includes(' ')) ? menc_os2.split(' ')[0] : menc_os2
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
23400: se (!isOwner)
23402: se (!menc_os2)
23407: se (!menc_os3)
````
Barreiras locais de papel/contexto:

index.js:23400
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````

**Local:** [index.js:23399](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23399>) até linha 23422.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'blockuserg':
        if (!isOwner) return reply("Este comando é apenas para o meu dono");
        try {
          if (!menc_os2) return reply("Marque alguém 🙄");
          var reason;
          reason = q ? q.includes('@') ? q.includes(' ') ? q.split(' ').slice(1).join(' ') : "Não informado" : q : 'Não informado';
          var menc_os3;
          menc_os3 = (menc_os2 && menc_os2.includes(' ')) ? menc_os2.split(' ')[0] : menc_os2;
          if (!menc_os3) return reply("Erro ao processar usuário mencionado");
          const blockFile = pathz.join(DATABASE_DIR, 'globalBlocks.json');
          globalBlocks.users = globalBlocks.users || {};
          globalBlocks.users[menc_os3] = {
            reason,
            timestamp: Date.now()
          };
          writeJsonFile(blockFile, globalBlocks);
          await reply(`✅ Usuário @${getUserName(menc_os3)} bloqueado globalmente!\nMotivo: ${reason}`, {
            mentions: [menc_os3]
          });
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.includes`, `q.split(' ').slice(1).join`, `q.split(' ').slice`, `q.split`, `menc_os2.includes`, `menc_os2.split`, `pathz.join`, `Date.now`, `console.error`


# C0330 — !unblockuserg

---
**Comando(s):** `!unblockuserg`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````


**Resposta:**

Envio em index.js:23424 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono")
````

Envio em index.js:23426 — `reply`:

````javascript
reply("Marque alguém 🙄")
````

Envio em index.js:23429 — `reply`:

````javascript
reply(`ℹ️ Não há usuários bloqueados globalmente.`)
````

Envio em index.js:23434 — `reply`:

````javascript
reply(`❌ O usuário @${getUserName(menc_os2)} não está bloqueado globalmente!`, {
              mentions: [menc_os2]
            })
````

Envio em index.js:23440 — `reply`:

````javascript
reply(`✅ Usuário @${getUserName(menc_os2)} desbloqueado globalmente!`, {
            mentions: [menc_os2]
          })
````

Envio em index.js:23445 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````



### Retorno de getUserName — [start/dados/src/utils/helpers.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:451>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 452:
````javascript
return 'unknown';
````

### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23424: se (!isOwner)
23426: se (!menc_os2)
23428: se (!globalBlocks.users)
23433: se (!userToUnblock)
````
Barreiras locais de papel/contexto:

index.js:23424
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````

**Local:** [index.js:23423](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23423>) até linha 23447.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'unblockuserg':
        if (!isOwner) return reply("Este comando é apenas para o meu dono");
        try {
          if (!menc_os2) return reply("Marque alguém 🙄");
          const blockFile = pathz.join(DATABASE_DIR, 'globalBlocks.json');
          if (!globalBlocks.users) {
            return reply(`ℹ️ Não há usuários bloqueados globalmente.`);
          }
          const userToUnblock = globalBlocks.users[menc_os2] ? menc_os2 :
                               globalBlocks.users[getUserName(menc_os2)] ? getUserName(menc_os2) : null;
          if (!userToUnblock) {
            return reply(`❌ O usuário @${getUserName(menc_os2)} não está bloqueado globalmente!`, {
              mentions: [menc_os2]
            });
          }
          delete globalBlocks.users[userToUnblock];
          writeJsonFile(blockFile, globalBlocks);
          await reply(`✅ Usuário @${getUserName(menc_os2)} desbloqueado globalmente!`, {
            mentions: [menc_os2]
          });
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`pathz.join`, `console.error`


# C0331 — !listblocks

---
**Comando(s):** `!listblocks`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````


**Resposta:**

Envio em index.js:23449 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono")
````

Envio em index.js:23457 — `reply`:

````javascript
reply(message)
````

Envio em index.js:23460 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 23452:
````javascript
blockedCommands = globalBlocks.commands ? Object.entries(globalBlocks.commands).map(([cmd, data]) => `🔧 *${cmd}* - Motivo: ${data.reason}`).join('\n') : 'Nenhum comando bloqueado.'
````

Linha 23453:
````javascript
blockedUsers = globalBlocks.users ? Object.entries(globalBlocks.users).map(([user, data]) => {
            return `👤 *${getUserName(user)}* - Motivo: ${data.reason}`;
          }).join('\n') : 'Nenhum usuário bloqueado.'
````

Linha 23456:
````javascript
message = `🔒 *Bloqueios Globais - ${nomebot}* 🔒\n\n📜 *Comandos Bloqueados*:\n${blockedCommands}\n\n👥 *Usuários Bloqueados*:\n${blockedUsers}`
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
23449: se (!isOwner)
````
Barreiras locais de papel/contexto:

index.js:23449
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````

**Local:** [index.js:23448](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23448>) até linha 23462.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'listblocks':
        if (!isOwner) return reply("Este comando é apenas para o meu dono");
        try {
          const blockFile = pathz.join(DATABASE_DIR, 'globalBlocks.json');
          const blockedCommands = globalBlocks.commands ? Object.entries(globalBlocks.commands).map(([cmd, data]) => `🔧 *${cmd}* - Motivo: ${data.reason}`).join('\n') : 'Nenhum comando bloqueado.';
          const blockedUsers = globalBlocks.users ? Object.entries(globalBlocks.users).map(([user, data]) => {
            return `👤 *${getUserName(user)}* - Motivo: ${data.reason}`;
          }).join('\n') : 'Nenhum usuário bloqueado.';
          const message = `🔒 *Bloqueios Globais - ${nomebot}* 🔒\n\n📜 *Comandos Bloqueados*:\n${blockedCommands}\n\n👥 *Usuários Bloqueados*:\n${blockedUsers}`;
          await reply(message);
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

`pathz.join`, `Object.entries(globalBlocks.commands).map(([cmd, data]) => `🔧 *${cmd}* - Motivo: ${data.reason}`).join`, `Object.entries(globalBlocks.commands).map`, `Object.entries`, `Object.entries(globalBlocks.users).map(([user, data]) => {
            return `👤 *${getUserName(user)}* - Motivo: ${data.reason}`;
          }).join`, `Object.entries(globalBlocks.users).map`, `console.error`


# C0332 — !seradm

---
**Comando(s):** `!seradm`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````


**Resposta:**

Envio em index.js:23465 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono")
````

Envio em index.js:23469 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23465: se (!isOwner)
````
Barreiras locais de papel/contexto:

index.js:23465
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````

**Local:** [index.js:23463](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23463>) até linha 23471.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'seradm':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono");
          await nazu.groupParticipantsUpdate(from, [sender], "promote");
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

`nazu.groupParticipantsUpdate`, `console.error`


# C0333 — !sermembro

---
**Comando(s):** `!sermembro`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````


**Resposta:**

Envio em index.js:23474 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono")
````

Envio em index.js:23478 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23474: se (!isOwner)
````
Barreiras locais de papel/contexto:

index.js:23474
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````

**Local:** [index.js:23472](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23472>) até linha 23480.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'sermembro':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono");
          await nazu.groupParticipantsUpdate(from, [sender], "demote");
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

`nazu.groupParticipantsUpdate`, `console.error`


# C0334 — !prefixo

---
**Comando(s):** `!prefixo` / `!prefix`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é exclusivo para o meu dono!");
````


**Resposta:**

Envio em index.js:23484 — `reply`:

````javascript
reply("Este comando é exclusivo para o meu dono!")
````

Envio em index.js:23485 — `reply`:

````javascript
reply(`⚙️ *Configuração de Prefixo*\n\n📝 *Como usar:*\n• Digite o novo prefixo após o comando\n• Ex: ${prefix}${command} /\n• Ex: ${prefix}${command} !\n\n✅ O prefixo do bot será atualizado para o valor especificado!`)
````

Envio em index.js:23492 — `reply`:

````javascript
reply(`⚠️ O símbolo "$" é reservado e não pode ser usado como prefixo.\n✅ Prefixo alterado automaticamente para "/" globalmente!`)
````

Envio em index.js:23501 — `reply`:

````javascript
reply(`Prefixo alterado com sucesso para "${newPrefix}"!`)
````

Envio em index.js:23505 — `reply`:

````javascript
reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes, por favor! 🥺")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 23487:
````javascript
newPrefix = q.trim()
````

Linha 23491:
````javascript
newPrefix = '/'
````



### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(CONFIG_FILE)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23484: se (!isOwner)
23485: se (!q)
23490: se (newPrefix === '$')
23500: se (newPrefix !== '/')
````
Barreiras locais de papel/contexto:

index.js:23484
````javascript
if (!isOwner) return reply("Este comando é exclusivo para o meu dono!");
````

**Local:** [index.js:23481](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23481>) até linha 23507.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'prefixo':
      case 'prefix':
        try {
          if (!isOwner) return reply("Este comando é exclusivo para o meu dono!");
          if (!q) return reply(`⚙️ *Configuração de Prefixo*\n\n📝 *Como usar:*\n• Digite o novo prefixo após o comando\n• Ex: ${prefix}${command} /\n• Ex: ${prefix}${command} !\n\n✅ O prefixo do bot será atualizado para o valor especificado!`);
          
          let newPrefix = q.trim();
          
          // Bloqueia o uso de $ como prefixo e converte automaticamente para /
          if (newPrefix === '$') {
            newPrefix = '/';
            await reply(`⚠️ O símbolo "$" é reservado e não pode ser usado como prefixo.\n✅ Prefixo alterado automaticamente para "/" globalmente!`);
          }
          
          let config = JSON.parse(fs.readFileSync(CONFIG_FILE));
          config.prefixo = newPrefix;
          writeJsonFile(CONFIG_FILE, config);
          
          // Se não foi convertido, envia mensagem normal
          if (newPrefix !== '/') {
            await reply(`Prefixo alterado com sucesso para "${newPrefix}"!`);
          }
        } catch (e) {
          console.error(e);
          await reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes, por favor! 🥺");
        }
        break;
````

### Funções vinculadas

- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim`, `JSON.parse`, `fs.readFileSync`, `console.error`


# C0335 — !numerodono

---
**Comando(s):** `!numerodono` / `!numero-dono`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é exclusivo para o meu dono!");
````


**Resposta:**

Envio em index.js:23511 — `reply`:

````javascript
reply("Este comando é exclusivo para o meu dono!")
````

Envio em index.js:23512 — `reply`:

````javascript
reply(`Por favor, digite o novo número do dono.\nExemplo: ${prefix}${command} +553391967445`)
````

Envio em index.js:23516 — `reply`:

````javascript
reply(`Número do dono alterado com sucesso para "${q}"!`)
````

Envio em index.js:23519 — `reply`:

````javascript
reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes, por favor! 🥺")
````



### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(CONFIG_FILE)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23511: se (!isOwner)
23512: se (!q)
````
Barreiras locais de papel/contexto:

index.js:23511
````javascript
if (!isOwner) return reply("Este comando é exclusivo para o meu dono!");
````

**Local:** [index.js:23508](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23508>) até linha 23521.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'numerodono':
      case 'numero-dono':
        try {
          if (!isOwner) return reply("Este comando é exclusivo para o meu dono!");
          if (!q) return reply(`Por favor, digite o novo número do dono.\nExemplo: ${prefix}${command} +553391967445`);
          let config = JSON.parse(fs.readFileSync(CONFIG_FILE));
          config.numerodono = q;
          writeJsonFile(CONFIG_FILE, config);
          await reply(`Número do dono alterado com sucesso para "${q}"!`);
        } catch (e) {
          console.error(e);
          await reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes, por favor! 🥺");
        }
        break;
````

### Funções vinculadas

- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`JSON.parse`, `fs.readFileSync`, `console.error`


# C0336 — !nomedono

---
**Comando(s):** `!nomedono` / `!nome-dono`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é exclusivo para o meu dono!");
````


**Resposta:**

Envio em index.js:23525 — `reply`:

````javascript
reply("Este comando é exclusivo para o meu dono!")
````

Envio em index.js:23526 — `reply`:

````javascript
reply(`Por favor, digite o novo nome do dono.\nExemplo: ${prefix}${command} Kim`)
````

Envio em index.js:23530 — `reply`:

````javascript
reply(`Nome do dono alterado com sucesso para "${q}"!`)
````

Envio em index.js:23533 — `reply`:

````javascript
reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes, por favor! 🥺")
````



### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(CONFIG_FILE)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23525: se (!isOwner)
23526: se (!q)
````
Barreiras locais de papel/contexto:

index.js:23525
````javascript
if (!isOwner) return reply("Este comando é exclusivo para o meu dono!");
````

**Local:** [index.js:23522](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23522>) até linha 23535.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'nomedono':
      case 'nome-dono':
        try {
          if (!isOwner) return reply("Este comando é exclusivo para o meu dono!");
          if (!q) return reply(`Por favor, digite o novo nome do dono.\nExemplo: ${prefix}${command} Kim`);
          let config = JSON.parse(fs.readFileSync(CONFIG_FILE));
          config.nomedono = q;
          writeJsonFile(CONFIG_FILE, config);
          await reply(`Nome do dono alterado com sucesso para "${q}"!`);
        } catch (e) {
          console.error(e);
          await reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes, por favor! 🥺");
        }
        break;
````

### Funções vinculadas

- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`JSON.parse`, `fs.readFileSync`, `console.error`


# C0337 — !nomebot

---
**Comando(s):** `!nomebot` / `!botname` / `!nome-bot`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é exclusivo para o meu dono!");
````


**Resposta:**

Envio em index.js:23540 — `reply`:

````javascript
reply("Este comando é exclusivo para o meu dono!")
````

Envio em index.js:23541 — `reply`:

````javascript
reply(`Por favor, digite o novo nome do bot.\nExemplo: ${prefix}${command} Gameverse`)
````

Envio em index.js:23545 — `reply`:

````javascript
reply(`Nome do bot alterado com sucesso para "${q}"!`)
````

Envio em index.js:23548 — `reply`:

````javascript
reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes, por favor! 🥺")
````



### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(CONFIG_FILE)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23540: se (!isOwner)
23541: se (!q)
````
Barreiras locais de papel/contexto:

index.js:23540
````javascript
if (!isOwner) return reply("Este comando é exclusivo para o meu dono!");
````

**Local:** [index.js:23536](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23536>) até linha 23550.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'nomebot':
      case 'botname':
      case 'nome-bot':
        try {
          if (!isOwner) return reply("Este comando é exclusivo para o meu dono!");
          if (!q) return reply(`Por favor, digite o novo nome do bot.\nExemplo: ${prefix}${command} Gameverse`);
          let config = JSON.parse(fs.readFileSync(CONFIG_FILE));
          config.nomebot = q;
          writeJsonFile(CONFIG_FILE, config);
          await reply(`Nome do bot alterado com sucesso para "${q}"!`);
        } catch (e) {
          console.error(e);
          await reply("🐝 Ops! Ocorreu um erro inesperado. Tente novamente em alguns instantes, por favor! 🥺");
        }
        break;
````

### Funções vinculadas

- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`JSON.parse`, `fs.readFileSync`, `console.error`


# C0338 — !fotomenu

---
**Comando(s):** `!fotomenu` / `!videomenu` / `!mediamenu` / `!midiamenu`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````


**Resposta:**

Envio em index.js:23556 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono")
````

Envio em index.js:23562 — `reply`:

````javascript
reply(`Marque uma imagem ou um vídeo, com o comando: ${prefix + command} (mencionando a mídia)`)
````

Envio em index.js:23566 — `reply`:

````javascript
reply('✅ Mídia do menu atualizada com sucesso.')
````

Envio em index.js:23569 — `reply`:

````javascript
reply("ocorreu um erro 💔")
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

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23556: se (!isOwner)
23557: se (fs.existsSync(__dirname + '/../midias/menu.jpg'))
23558: se (fs.existsSync(__dirname + '/../midias/menu.mp4'))
23562: se (!boij && !boij2)
````
Barreiras locais de papel/contexto:

index.js:23556
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````

**Local:** [index.js:23551](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23551>) até linha 23571.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'fotomenu':
      case 'videomenu':
      case 'mediamenu':
      case 'midiamenu':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono");
          if (fs.existsSync(__dirname + '/../midias/menu.jpg')) fs.unlinkSync(__dirname + '/../midias/menu.jpg');
          if (fs.existsSync(__dirname + '/../midias/menu.mp4')) fs.unlinkSync(__dirname + '/../midias/menu.mp4');
          var RSM = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
          var boij2 = RSM?.imageMessage || info.message?.imageMessage || RSM?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessage?.message?.imageMessage || RSM?.viewOnceMessage?.message?.imageMessage;
          var boij = RSM?.videoMessage || info.message?.videoMessage || RSM?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessage?.message?.videoMessage || RSM?.viewOnceMessage?.message?.videoMessage;
          if (!boij && !boij2) return reply(`Marque uma imagem ou um vídeo, com o comando: ${prefix + command} (mencionando a mídia)`);
          var isVideo2 = !!boij;
          var buffer = await getFileBuffer(isVideo2 ? boij : boij2, isVideo2 ? 'video' : 'image');
          fs.writeFileSync(__dirname + '/../midias/menu.' + (isVideo2 ? 'mp4' : 'jpg'), buffer);
          await reply('✅ Mídia do menu atualizada com sucesso.');
        } catch (e) {
          console.error(e);
          reply("ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.existsSync`, `fs.unlinkSync`, `fs.writeFileSync`, `console.error`


# C0339 — !audiomenu

---
**Comando(s):** `!audiomenu` / `!menuaudio` / `!setmenuaudio`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
````


**Resposta:**

Envio em index.js:23577 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono 💔")
````

Envio em index.js:23582 — `reply`:

````javascript
reply("ℹ️ Não há áudio configurado para o menu.")
````

Envio em index.js:23586 — `reply`:

````javascript
reply("✅ Áudio do menu removido com sucesso!\n\n" +
              "O menu voltará a ser enviado sem áudio.")
````

Envio em index.js:23605 — `reply`:

````javascript
reply(statusMsg)
````

Envio em index.js:23618 — `reply`:

````javascript
reply('✅ *Áudio do menu configurado com sucesso!*\n\n' +
            '🎵 O áudio será enviado junto com o menu principal.\n\n' +
            `💡 Para remover, use: ${prefix}${command} off`)
````

Envio em index.js:23623 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao configurar o áudio do menu 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 23594:
````javascript
statusMsg = isMenuAudioEnabled() 
              ? `ℹ️ *Áudio do menu está ATIVO*\n\n` +
                `🎵 Um áudio está configurado para ser enviado com o menu.\n\n` +
                `📝 *Comandos disponíveis:*\n` +
                `• ${prefix}${command} - Enviar/marcar áudio para configurar\n` +
                `• ${prefix}${command} off - Remover o áudio\n` +
                `• ${prefix}${command} del - Remover o áudio`
              : `❌ *Envie ou marque um áudio* com o comando: ${prefix}${command}\n\n` +
                `🎵 Este áudio será enviado junto com o menu principal.\n\n` +
                `💡 Para remover depois, use: ${prefix}${command} off`
````



### Retorno de isMenuAudioEnabled — [start/dados/src/utils/database.js:3160](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:3160>)

### Retorno de removeMenuAudio — [start/dados/src/utils/database.js:3181](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:3181>)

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

### Retorno de setMenuAudio — [start/dados/src/utils/database.js:3173](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:3173>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23577: se (!isOwner)
23580: se (q && (q.toLowerCase() === 'off' || q.toLowerCase() === 'del' || q.toLowerCase() === 'delete' || q.toLowerCase() === 'remover'))
23581: se (!isMenuAudioEnabled())
23593: se (!audioMsg)
````
Barreiras locais de papel/contexto:

index.js:23577
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
````

**Local:** [index.js:23573](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23573>) até linha 23625.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'audiomenu':
      case 'menuaudio':
      case 'setmenuaudio':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
          
          // Verifica se é para remover
          if (q && (q.toLowerCase() === 'off' || q.toLowerCase() === 'del' || q.toLowerCase() === 'delete' || q.toLowerCase() === 'remover')) {
            if (!isMenuAudioEnabled()) {
              return reply("ℹ️ Não há áudio configurado para o menu.");
            }
            
            removeMenuAudio();
            return reply("✅ Áudio do menu removido com sucesso!\n\n" +
              "O menu voltará a ser enviado sem áudio.");
          }
          
          const RSMAudio = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
          const audioMsg = RSMAudio?.audioMessage || info.message?.audioMessage;
          
          if (!audioMsg) {
            const statusMsg = isMenuAudioEnabled() 
              ? `ℹ️ *Áudio do menu está ATIVO*\n\n` +
                `🎵 Um áudio está configurado para ser enviado com o menu.\n\n` +
                `📝 *Comandos disponíveis:*\n` +
                `• ${prefix}${command} - Enviar/marcar áudio para configurar\n` +
                `• ${prefix}${command} off - Remover o áudio\n` +
                `• ${prefix}${command} del - Remover o áudio`
              : `❌ *Envie ou marque um áudio* com o comando: ${prefix}${command}\n\n` +
                `🎵 Este áudio será enviado junto com o menu principal.\n\n` +
                `💡 Para remover depois, use: ${prefix}${command} off`;
            
            return reply(statusMsg);
          }
          
          // Baixa o áudio
          const audioBuffer = await getFileBuffer(audioMsg, 'audio');
          
          // Salva o áudio
          const audioPath = __dirname + '/../midias/menu_audio.mp3';
          fs.writeFileSync(audioPath, audioBuffer);
          
          // Atualiza a configuração
          setMenuAudio(audioPath);
          
          await reply('✅ *Áudio do menu configurado com sucesso!*\n\n' +
            '🎵 O áudio será enviado junto com o menu principal.\n\n' +
            `💡 Para remover, use: ${prefix}${command} off`);
        } catch (e) {
          console.error('Erro no comando audiomenu:', e);
          await reply("❌ Ocorreu um erro ao configurar o áudio do menu 💔");
        }
        break;
````

### Funções vinculadas

- [isMenuAudioEnabled — start/dados/src/utils/database.js:3160](../funcoes/F01360.md)
- [removeMenuAudio — start/dados/src/utils/database.js:3181](../funcoes/F01363.md)
- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [setMenuAudio — start/dados/src/utils/database.js:3173](../funcoes/F01362.md)
- [loadMenuAudio — start/dados/src/utils/database.js:3151](../funcoes/F01358.md)
- [saveMenuAudio — start/dados/src/utils/database.js:3156](../funcoes/F01359.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.toLowerCase`, `fs.writeFileSync`, `console.error`


# C0340 — !lermais

---
**Comando(s):** `!lermais` / `!lermaismenus` / `!menulermais`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
````


**Resposta:**

Envio em index.js:23631 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono 💔")
````

Envio em index.js:23644 — `reply`:

````javascript
reply(statusMsg)
````

Envio em index.js:23647 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao alterar a configuração 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 23633:
````javascript
currentState = isMenuLerMaisEnabled()
````

Linha 23634:
````javascript
newState = setMenuLerMais(!currentState)
````

Linha 23636:
````javascript
statusMsg = newState
            ? `✅ *"Ler Mais" ATIVADO nos menus!*\n\n` +
              `📱 Os menus agora exibem caracteres invisíveis no início, fazendo o WhatsApp mostrar "Ler mais".\n\n` +
              `💡 Isso deixa os menus mais limpos na prévia da conversa.`
            : `❌ *"Ler Mais" DESATIVADO nos menus!*\n\n` +
              `📱 Os menus não terão mais os caracteres invisíveis.\n\n` +
              `💡 O conteúdo completo aparecerá direto sem precisar expandir.`
````



### Retorno de isMenuLerMaisEnabled — [start/dados/src/utils/database.js:3210](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:3210>)

### Retorno de setMenuLerMais — [start/dados/src/utils/database.js:3215](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:3215>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23631: se (!isOwner)
````
Barreiras locais de papel/contexto:

index.js:23631
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
````

**Local:** [index.js:23627](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23627>) até linha 23649.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'lermais':
      case 'lermaismenus':
      case 'menulermais':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
          
          const currentState = isMenuLerMaisEnabled();
          const newState = setMenuLerMais(!currentState);
          
          const statusMsg = newState
            ? `✅ *"Ler Mais" ATIVADO nos menus!*\n\n` +
              `📱 Os menus agora exibem caracteres invisíveis no início, fazendo o WhatsApp mostrar "Ler mais".\n\n` +
              `💡 Isso deixa os menus mais limpos na prévia da conversa.`
            : `❌ *"Ler Mais" DESATIVADO nos menus!*\n\n` +
              `📱 Os menus não terão mais os caracteres invisíveis.\n\n` +
              `💡 O conteúdo completo aparecerá direto sem precisar expandir.`;
          
          await reply(statusMsg);
        } catch (e) {
          console.error('Erro no comando lermais:', e);
          await reply("❌ Ocorreu um erro ao alterar a configuração 💔");
        }
        break;
````

### Funções vinculadas

- [isMenuLerMaisEnabled — start/dados/src/utils/database.js:3210](../funcoes/F01366.md)
- [setMenuLerMais — start/dados/src/utils/database.js:3215](../funcoes/F01367.md)
- [loadMenuLerMais — start/dados/src/utils/database.js:3201](../funcoes/F01364.md)
- [saveMenuLerMais — start/dados/src/utils/database.js:3206](../funcoes/F01365.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0341 — !fotobot

---
**Comando(s):** `!fotobot` / `!fotoperfil` / `!setppbot` / `!perfilbot` / `!avatarbot`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
````


**Resposta:**

Envio em index.js:23657 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono 💔")
````

Envio em index.js:23658 — `reply`:

````javascript
reply('❌ Envie ou marque uma imagem para definir como foto de perfil do bot.\n\n📝 *Uso:* Envie uma imagem com o comando ou responda uma imagem com ' + prefix + 'fotobot')
````

Envio em index.js:23662 — `reply`:

````javascript
reply('❌ Mídia inválida. Envie uma imagem.')
````

Envio em index.js:23670 — `reply`:

````javascript
reply('✅ Foto de perfil do bot alterada com sucesso!')
````

Envio em index.js:23673 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao alterar a foto de perfil. Verifique se o ffmpeg está instalado e a imagem é válida.')
````

Envio em index.js:23677 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao alterar a foto de perfil 💔")
````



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

### Retorno de processImageForProfile — [index.js:3995](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3995>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 4022:
````javascript
return processedBuffer;
````

Montagem dos retornos:

Linha 3996:
````javascript
tempDir = pathz.join(__dirname, '..', 'database', 'tmp')
````

Linha 4000:
````javascript
outputFile = pathz.join(tempDir, `output_${Date.now()}.jpg`)
````

Linha 4012:
````javascript
processedBuffer = fs.readFileSync(outputFile)
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23657: se (!isOwner)
23658: se (!isQuotedImage && !isImage)
23662: se (!mediaInfo || mediaInfo.type !== 'image')
````
Barreiras locais de papel/contexto:

index.js:23657
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
````

**Local:** [index.js:23651](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23651>) até linha 23679.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'fotobot':
      case 'fotoperfil':
      case 'setppbot':
      case 'perfilbot':
      case 'avatarbot':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
          if (!isQuotedImage && !isImage) return reply('❌ Envie ou marque uma imagem para definir como foto de perfil do bot.\n\n📝 *Uso:* Envie uma imagem com o comando ou responda uma imagem com ' + prefix + 'fotobot');
          
          const messageToUse = isQuotedImage ? quotedMessageContent : info.message;
          const mediaInfo = getMediaInfo(messageToUse);
          if (!mediaInfo || mediaInfo.type !== 'image') return reply('❌ Mídia inválida. Envie uma imagem.');
          
          const imageBuffer = await getFileBuffer(mediaInfo.media, 'image');
          
          try {
            // Processa a imagem com ffmpeg antes de atualizar
            const processedBuffer = await processImageForProfile(imageBuffer);
            await nazu.updateProfilePicture(nazu.user.id, processedBuffer);
            reply('✅ Foto de perfil do bot alterada com sucesso!');
          } catch (updateError) {
            console.error('Erro ao alterar foto de perfil:', updateError);
            reply('❌ Ocorreu um erro ao alterar a foto de perfil. Verifique se o ffmpeg está instalado e a imagem é válida.');
          }
        } catch (e) {
          console.error('Erro no comando fotobot:', e);
          reply("❌ Ocorreu um erro ao alterar a foto de perfil 💔");
        }
        break;
````

### Funções vinculadas

- [getMediaInfo — index.js:3962](../funcoes/F00090.md)
- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [processImageForProfile — index.js:3995](../funcoes/F00091.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`nazu.updateProfilePicture`, `console.error`


# C0342 — !personalizargrupo

---
**Comando(s):** `!personalizargrupo` / `!ativarperso`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
````


**Resposta:**

Envio em index.js:23685 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono 💔")
````

Envio em index.js:23699 — `reply`:

````javascript
reply(statusMsg)
````

Envio em index.js:23702 — `reply`:

````javascript
reply("❌ Ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 23687:
````javascript
currentState = isGroupCustomizationEnabled()
````

Linha 23688:
````javascript
newState = setGroupCustomizationEnabled(!currentState)
````

Linha 23690:
````javascript
statusMsg = newState 
            ? `✅ *Sistema de Personalização Ativado!*\n\n` +
              `Agora os donos dos grupos podem:\n` +
              `📸 Mudar a foto do menu (${prefix}fotomenugrupo)\n` +
              `✏️ Mudar o nome do bot (${prefix}nomegrupo)\n\n` +
              `💡 As personalizações só afetam o grupo onde foram configuradas.`
            : `❌ *Sistema de Personalização Desativado!*\n\n` +
              `Os donos dos grupos não podem mais personalizar o bot.`
````



### Retorno de isGroupCustomizationEnabled — [start/dados/src/utils/database.js:3083](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:3083>)

### Retorno de setGroupCustomizationEnabled — [start/dados/src/utils/database.js:3088](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:3088>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23685: se (!isOwner)
````
Barreiras locais de papel/contexto:

index.js:23685
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
````

**Local:** [index.js:23682](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23682>) até linha 23704.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'personalizargrupo':
      case 'ativarperso':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono 💔");
          
          const currentState = isGroupCustomizationEnabled();
          const newState = setGroupCustomizationEnabled(!currentState);
          
          const statusMsg = newState 
            ? `✅ *Sistema de Personalização Ativado!*\n\n` +
              `Agora os donos dos grupos podem:\n` +
              `📸 Mudar a foto do menu (${prefix}fotomenugrupo)\n` +
              `✏️ Mudar o nome do bot (${prefix}nomegrupo)\n\n` +
              `💡 As personalizações só afetam o grupo onde foram configuradas.`
            : `❌ *Sistema de Personalização Desativado!*\n\n` +
              `Os donos dos grupos não podem mais personalizar o bot.`;
          
          await reply(statusMsg);
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [isGroupCustomizationEnabled — start/dados/src/utils/database.js:3083](../funcoes/F01351.md)
- [setGroupCustomizationEnabled — start/dados/src/utils/database.js:3088](../funcoes/F01352.md)
- [loadGroupCustomization — start/dados/src/utils/database.js:3074](../funcoes/F01349.md)
- [saveGroupCustomization — start/dados/src/utils/database.js:3079](../funcoes/F01350.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0343 — !fotomenugrupo

---
**Comando(s):** `!fotomenugrupo` / `!setmenupic`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Você precisa ser admin do grupo 💔");
````


**Resposta:**

Envio em index.js:23709 — `reply`:

````javascript
reply("Este comando só funciona em grupos 💔")
````

Envio em index.js:23710 — `reply`:

````javascript
reply("Você precisa ser admin do grupo 💔")
````

Envio em index.js:23713 — `reply`:

````javascript
reply("⚠️ O sistema de personalização está desativado. Peça ao dono do bot para ativar com o comando: " + prefix + "personalizargrupo")
````

Envio em index.js:23717 — `reply`:

````javascript
reply(`❌ Envie ou marque uma imagem para definir como foto do menu deste grupo.\n\n` +
              `📝 *Uso:* Envie uma imagem com o comando ou responda uma imagem com ${prefix}fotomenugrupo\n\n` +
              `💡 Para remover a personalização, use: ${prefix}removerfotomenu`)
````

Envio em index.js:23724 — `reply`:

````javascript
reply('❌ Mídia inválida. Envie uma imagem.')
````

Envio em index.js:23734 — `reply`:

````javascript
reply(`✅ *Foto do menu personalizada com sucesso!*\n\n` +
            `🎨 Esta foto será exibida apenas neste grupo quando alguém usar o comando ${prefix}menu`)
````

Envio em index.js:23738 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao personalizar a foto do menu 💔")
````



### Retorno de isGroupCustomizationEnabled — [start/dados/src/utils/database.js:3083](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:3083>)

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

### Retorno de setGroupCustomPhoto — [start/dados/src/utils/database.js:3111](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:3111>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23709: se (!isGroup)
23710: se (!isGroupAdmin)
23712: se (!isGroupCustomizationEnabled())
23716: se (!isQuotedImage && !isImage)
23724: se (!mediaInfo || mediaInfo.type !== 'image')
````
Valores/expressões de tempo, custo e recompensa:

````javascript
23729: customPhotoPath = __dirname + `/../database/grupos/${from}_menu.jpg`
````
Barreiras locais de papel/contexto:

index.js:23709
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos 💔");
````

index.js:23710
````javascript
if (!isGroupAdmin) return reply("Você precisa ser admin do grupo 💔");
````

**Local:** [index.js:23706](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23706>) até linha 23740.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'fotomenugrupo':
      case 'setmenupic':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos 💔");
          if (!isGroupAdmin) return reply("Você precisa ser admin do grupo 💔");
          
          if (!isGroupCustomizationEnabled()) {
            return reply("⚠️ O sistema de personalização está desativado. Peça ao dono do bot para ativar com o comando: " + prefix + "personalizargrupo");
          }
          
          if (!isQuotedImage && !isImage) {
            return reply(`❌ Envie ou marque uma imagem para definir como foto do menu deste grupo.\n\n` +
              `📝 *Uso:* Envie uma imagem com o comando ou responda uma imagem com ${prefix}fotomenugrupo\n\n` +
              `💡 Para remover a personalização, use: ${prefix}removerfotomenu`);
          }
          
          const messageToUse = isQuotedImage ? quotedMessageContent : info.message;
          const mediaInfo = getMediaInfo(messageToUse);
          if (!mediaInfo || mediaInfo.type !== 'image') return reply('❌ Mídia inválida. Envie uma imagem.');
          
          const imageBuffer = await getFileBuffer(mediaInfo.media, 'image');
          
          // Salva a imagem no diretório de grupos
          const customPhotoPath = __dirname + `/../database/grupos/${from}_menu.jpg`;
          fs.writeFileSync(customPhotoPath, imageBuffer);
          
          setGroupCustomPhoto(from, customPhotoPath);
          
          await reply(`✅ *Foto do menu personalizada com sucesso!*\n\n` +
            `🎨 Esta foto será exibida apenas neste grupo quando alguém usar o comando ${prefix}menu`);
        } catch (e) {
          console.error('Erro no comando fotomenugrupo:', e);
          await reply("❌ Ocorreu um erro ao personalizar a foto do menu 💔");
        }
        break;
````

### Funções vinculadas

- [isGroupCustomizationEnabled — start/dados/src/utils/database.js:3083](../funcoes/F01351.md)
- [getMediaInfo — index.js:3962](../funcoes/F00090.md)
- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [setGroupCustomPhoto — start/dados/src/utils/database.js:3111](../funcoes/F01355.md)
- [loadGroupCustomization — start/dados/src/utils/database.js:3074](../funcoes/F01349.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)
- [saveGroupCustomization — start/dados/src/utils/database.js:3079](../funcoes/F01350.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.writeFileSync`, `console.error`


# C0344 — !removerfotomenu

---
**Comando(s):** `!removerfotomenu` / `!resetfotomenu`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Você precisa ser admin do grupo 💔");
````


**Resposta:**

Envio em index.js:23745 — `reply`:

````javascript
reply("Este comando só funciona em grupos 💔")
````

Envio em index.js:23746 — `reply`:

````javascript
reply("Você precisa ser admin do grupo 💔")
````

Envio em index.js:23749 — `reply`:

````javascript
reply("⚠️ O sistema de personalização está desativado.")
````

Envio em index.js:23754 — `reply`:

````javascript
reply("ℹ️ Este grupo não possui foto personalizada.")
````

Envio em index.js:23758 — `reply`:

````javascript
reply("✅ Foto personalizada removida! O menu voltará a usar a foto padrão.")
````

Envio em index.js:23761 — `reply`:

````javascript
reply("❌ Ocorreu um erro 💔")
````



### Retorno de isGroupCustomizationEnabled — [start/dados/src/utils/database.js:3083](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:3083>)

### Retorno de getGroupCustomization — [start/dados/src/utils/database.js:3095](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:3095>)

### Retorno de removeGroupCustomPhoto — [start/dados/src/utils/database.js:3133](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:3133>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23745: se (!isGroup)
23746: se (!isGroupAdmin)
23748: se (!isGroupCustomizationEnabled())
23753: se (!customization || !customization.customPhoto)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
23752: customization = getGroupCustomization(from)
````
Barreiras locais de papel/contexto:

index.js:23745
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos 💔");
````

index.js:23746
````javascript
if (!isGroupAdmin) return reply("Você precisa ser admin do grupo 💔");
````

**Local:** [index.js:23742](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23742>) até linha 23763.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'removerfotomenu':
      case 'resetfotomenu':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos 💔");
          if (!isGroupAdmin) return reply("Você precisa ser admin do grupo 💔");
          
          if (!isGroupCustomizationEnabled()) {
            return reply("⚠️ O sistema de personalização está desativado.");
          }
          
          const customization = getGroupCustomization(from);
          if (!customization || !customization.customPhoto) {
            return reply("ℹ️ Este grupo não possui foto personalizada.");
          }
          
          removeGroupCustomPhoto(from);
          await reply("✅ Foto personalizada removida! O menu voltará a usar a foto padrão.");
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [isGroupCustomizationEnabled — start/dados/src/utils/database.js:3083](../funcoes/F01351.md)
- [getGroupCustomization — start/dados/src/utils/database.js:3095](../funcoes/F01353.md)
- [removeGroupCustomPhoto — start/dados/src/utils/database.js:3133](../funcoes/F01357.md)
- [loadGroupCustomization — start/dados/src/utils/database.js:3074](../funcoes/F01349.md)
- [saveGroupCustomization — start/dados/src/utils/database.js:3079](../funcoes/F01350.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0345 — !nomegrupo

---
**Comando(s):** `!nomegrupo` / `!nomebotgrupo` / `!setbotname`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Você precisa ser admin do grupo 💔");
````


**Resposta:**

Envio em index.js:23769 — `reply`:

````javascript
reply("Este comando só funciona em grupos 💔")
````

Envio em index.js:23770 — `reply`:

````javascript
reply("Você precisa ser admin do grupo 💔")
````

Envio em index.js:23773 — `reply`:

````javascript
reply("⚠️ O sistema de personalização está desativado. Peça ao dono do bot para ativar com o comando: " + prefix + "personalizargrupo")
````

Envio em index.js:23777 — `reply`:

````javascript
reply(`📝 *Definir nome personalizado do bot neste grupo*\n\n` +
              `Uso: ${prefix}nomegrupo <nome>\n\n` +
              `Exemplo: ${prefix}nomegrupo MeuBot\n\n` +
              `💡 Para remover a personalização, use: ${prefix}removernome`)
````

Envio em index.js:23785 — `reply`:

````javascript
reply("❌ O nome não pode ter mais de 50 caracteres.")
````

Envio em index.js:23790 — `reply`:

````javascript
reply(`✅ *Nome do bot personalizado com sucesso!*\n\n` +
            `🤖 Nome: *${customName}*\n\n` +
            `💡 Este nome será exibido apenas neste grupo nos menus e comandos.`)
````

Envio em index.js:23795 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao personalizar o nome 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 23783:
````javascript
customName = q.trim()
````



### Retorno de isGroupCustomizationEnabled — [start/dados/src/utils/database.js:3083](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:3083>)

### Retorno de setGroupCustomName — [start/dados/src/utils/database.js:3101](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:3101>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23769: se (!isGroup)
23770: se (!isGroupAdmin)
23772: se (!isGroupCustomizationEnabled())
23776: se (!q)
23784: se (customName.length > 50)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
23783: customName = q.trim()
````
Barreiras locais de papel/contexto:

index.js:23769
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos 💔");
````

index.js:23770
````javascript
if (!isGroupAdmin) return reply("Você precisa ser admin do grupo 💔");
````

**Local:** [index.js:23765](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23765>) até linha 23797.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'nomegrupo':
      case 'nomebotgrupo':
      case 'setbotname':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos 💔");
          if (!isGroupAdmin) return reply("Você precisa ser admin do grupo 💔");
          
          if (!isGroupCustomizationEnabled()) {
            return reply("⚠️ O sistema de personalização está desativado. Peça ao dono do bot para ativar com o comando: " + prefix + "personalizargrupo");
          }
          
          if (!q) {
            return reply(`📝 *Definir nome personalizado do bot neste grupo*\n\n` +
              `Uso: ${prefix}nomegrupo <nome>\n\n` +
              `Exemplo: ${prefix}nomegrupo MeuBot\n\n` +
              `💡 Para remover a personalização, use: ${prefix}removernome`);
          }
          
          const customName = q.trim();
          if (customName.length > 50) {
            return reply("❌ O nome não pode ter mais de 50 caracteres.");
          }
          
          setGroupCustomName(from, customName);
          
          await reply(`✅ *Nome do bot personalizado com sucesso!*\n\n` +
            `🤖 Nome: *${customName}*\n\n` +
            `💡 Este nome será exibido apenas neste grupo nos menus e comandos.`);
        } catch (e) {
          console.error('Erro no comando nomegrupo:', e);
          await reply("❌ Ocorreu um erro ao personalizar o nome 💔");
        }
        break;
````

### Funções vinculadas

- [isGroupCustomizationEnabled — start/dados/src/utils/database.js:3083](../funcoes/F01351.md)
- [setGroupCustomName — start/dados/src/utils/database.js:3101](../funcoes/F01354.md)
- [loadGroupCustomization — start/dados/src/utils/database.js:3074](../funcoes/F01349.md)
- [saveGroupCustomization — start/dados/src/utils/database.js:3079](../funcoes/F01350.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim`, `console.error`


# C0346 — !removernome

---
**Comando(s):** `!removernome` / `!resetnome`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Você precisa ser admin do grupo 💔");
````


**Resposta:**

Envio em index.js:23802 — `reply`:

````javascript
reply("Este comando só funciona em grupos 💔")
````

Envio em index.js:23803 — `reply`:

````javascript
reply("Você precisa ser admin do grupo 💔")
````

Envio em index.js:23806 — `reply`:

````javascript
reply("⚠️ O sistema de personalização está desativado.")
````

Envio em index.js:23811 — `reply`:

````javascript
reply("ℹ️ Este grupo não possui nome personalizado.")
````

Envio em index.js:23815 — `reply`:

````javascript
reply("✅ Nome personalizado removido! O bot voltará a usar o nome padrão.")
````

Envio em index.js:23818 — `reply`:

````javascript
reply("❌ Ocorreu um erro 💔")
````



### Retorno de isGroupCustomizationEnabled — [start/dados/src/utils/database.js:3083](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:3083>)

### Retorno de getGroupCustomization — [start/dados/src/utils/database.js:3095](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:3095>)

### Retorno de removeGroupCustomName — [start/dados/src/utils/database.js:3121](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:3121>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23802: se (!isGroup)
23803: se (!isGroupAdmin)
23805: se (!isGroupCustomizationEnabled())
23810: se (!customization || !customization.customName)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
23809: customization = getGroupCustomization(from)
````
Barreiras locais de papel/contexto:

index.js:23802
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos 💔");
````

index.js:23803
````javascript
if (!isGroupAdmin) return reply("Você precisa ser admin do grupo 💔");
````

**Local:** [index.js:23799](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23799>) até linha 23820.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'removernome':
      case 'resetnome':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos 💔");
          if (!isGroupAdmin) return reply("Você precisa ser admin do grupo 💔");
          
          if (!isGroupCustomizationEnabled()) {
            return reply("⚠️ O sistema de personalização está desativado.");
          }
          
          const customization = getGroupCustomization(from);
          if (!customization || !customization.customName) {
            return reply("ℹ️ Este grupo não possui nome personalizado.");
          }
          
          removeGroupCustomName(from);
          await reply("✅ Nome personalizado removido! O bot voltará a usar o nome padrão.");
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [isGroupCustomizationEnabled — start/dados/src/utils/database.js:3083](../funcoes/F01351.md)
- [getGroupCustomization — start/dados/src/utils/database.js:3095](../funcoes/F01353.md)
- [removeGroupCustomName — start/dados/src/utils/database.js:3121](../funcoes/F01356.md)
- [loadGroupCustomization — start/dados/src/utils/database.js:3074](../funcoes/F01349.md)
- [saveGroupCustomization — start/dados/src/utils/database.js:3079](../funcoes/F01350.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0347 — !infoperso

---
**Comando(s):** `!infoperso` / `!personalizacao`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:23825 — `reply`:

````javascript
reply("Este comando só funciona em grupos 💔")
````

Envio em index.js:23828 — `reply`:

````javascript
reply("⚠️ O sistema de personalização está desativado.")
````

Envio em index.js:23834 — `reply`:

````javascript
reply(`ℹ️ *Este grupo não possui personalizações.*\n\n` +
              `📌 Comandos disponíveis para admins:\n` +
              `• ${prefix}nomegrupo <nome> - Personalizar nome do bot\n` +
              `• ${prefix}fotomenugrupo - Personalizar foto do menu\n` +
              `• ${prefix}removernome - Remover nome personalizado\n` +
              `• ${prefix}removerfotomenu - Remover foto personalizada`)
````

Envio em index.js:23854 — `reply`:

````javascript
reply(msg)
````

Envio em index.js:23857 — `reply`:

````javascript
reply("❌ Ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 23831:
````javascript
customization = getGroupCustomization(from)
````

Linha 23842:
````javascript
msg = `🎨 *Personalizações deste Grupo*\n\n`
````

Linha 23845:
````javascript
msg += `🤖 *Nome personalizado:* ${customization.customName}\n`
````

Linha 23849:
````javascript
msg += `📸 *Foto de menu:* Personalizada\n`
````

Linha 23852:
````javascript
msg += `\n💡 Admins podem usar ${prefix}removernome ou ${prefix}removerfotomenu para resetar.`
````



### Retorno de isGroupCustomizationEnabled — [start/dados/src/utils/database.js:3083](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:3083>)

### Retorno de getGroupCustomization — [start/dados/src/utils/database.js:3095](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:3095>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
23825: se (!isGroup)
23827: se (!isGroupCustomizationEnabled())
23833: se (!customization || (!customization.customName && !customization.customPhoto))
23844: se (customization.customName)
23848: se (customization.customPhoto)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
23831: customization = getGroupCustomization(from)
````
Barreiras locais de papel/contexto:

index.js:23825
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos 💔");
````

**Local:** [index.js:23822](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23822>) até linha 23859.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'infoperso':
      case 'personalizacao':
        try {
          if (!isGroup) return reply("Este comando só funciona em grupos 💔");
          
          if (!isGroupCustomizationEnabled()) {
            return reply("⚠️ O sistema de personalização está desativado.");
          }
          
          const customization = getGroupCustomization(from);
          
          if (!customization || (!customization.customName && !customization.customPhoto)) {
            return reply(`ℹ️ *Este grupo não possui personalizações.*\n\n` +
              `📌 Comandos disponíveis para admins:\n` +
              `• ${prefix}nomegrupo <nome> - Personalizar nome do bot\n` +
              `• ${prefix}fotomenugrupo - Personalizar foto do menu\n` +
              `• ${prefix}removernome - Remover nome personalizado\n` +
              `• ${prefix}removerfotomenu - Remover foto personalizada`);
          }
          
          let msg = `🎨 *Personalizações deste Grupo*\n\n`;
          
          if (customization.customName) {
            msg += `🤖 *Nome personalizado:* ${customization.customName}\n`;
          }
          
          if (customization.customPhoto) {
            msg += `📸 *Foto de menu:* Personalizada\n`;
          }
          
          msg += `\n💡 Admins podem usar ${prefix}removernome ou ${prefix}removerfotomenu para resetar.`;
          
          await reply(msg);
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [isGroupCustomizationEnabled — start/dados/src/utils/database.js:3083](../funcoes/F01351.md)
- [getGroupCustomization — start/dados/src/utils/database.js:3095](../funcoes/F01353.md)
- [loadGroupCustomization — start/dados/src/utils/database.js:3074](../funcoes/F01349.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0348 — !setborda

---
**Comando(s):** `!setborda` / `!setbordatopo` / `!settopborder`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````


**Resposta:**

Envio em index.js:23869 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono")
````

Envio em index.js:23870 — `reply`:

````javascript
reply(`Uso: ${prefix + command} <emoji/texto>\n\nExemplo: ${prefix + command} ╭─⊰`)
````

Envio em index.js:23876 — `reply`:

````javascript
reply(`✅ Borda superior do menu definida como: ${q}`)
````

Envio em index.js:23878 — `reply`:

````javascript
reply("❌ Erro ao salvar configurações do design do menu.")
````

Envio em index.js:23882 — `reply`:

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
23869: se (!isOwner)
23870: se (!q)
23875: se (saveMenuDesign(currentDesign))
````
Barreiras locais de papel/contexto:

index.js:23869
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````

**Local:** [index.js:23865](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23865>) até linha 23884.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'setborda':
      case 'setbordatopo':
      case 'settopborder':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono");
          if (!q) return reply(`Uso: ${prefix + command} <emoji/texto>\n\nExemplo: ${prefix + command} ╭─⊰`);
          
          const currentDesign = loadMenuDesign();
          currentDesign.menuTopBorder = q;
          
          if (saveMenuDesign(currentDesign)) {
            await reply(`✅ Borda superior do menu definida como: ${q}`);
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


# C0349 — !setbordafim

---
**Comando(s):** `!setbordafim` / `!setbottomborder` / `!setbordabaixo`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````


**Resposta:**

Envio em index.js:23890 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono")
````

Envio em index.js:23891 — `reply`:

````javascript
reply(`Uso: ${prefix + command} <emoji/texto>\n\nExemplo: ${prefix + command} ╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯`)
````

Envio em index.js:23897 — `reply`:

````javascript
reply(`✅ Borda inferior do menu definida como: ${q}`)
````

Envio em index.js:23899 — `reply`:

````javascript
reply("❌ Erro ao salvar configurações do design do menu.")
````

Envio em index.js:23903 — `reply`:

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
23890: se (!isOwner)
23891: se (!q)
23896: se (saveMenuDesign(currentDesign))
````
Barreiras locais de papel/contexto:

index.js:23890
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````

**Local:** [index.js:23886](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23886>) até linha 23905.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'setbordafim':
      case 'setbottomborder':
      case 'setbordabaixo':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono");
          if (!q) return reply(`Uso: ${prefix + command} <emoji/texto>\n\nExemplo: ${prefix + command} ╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯`);
          
          const currentDesign = loadMenuDesign();
          currentDesign.bottomBorder = q;
          
          if (saveMenuDesign(currentDesign)) {
            await reply(`✅ Borda inferior do menu definida como: ${q}`);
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


# C0350 — !setbordameio

---
**Comando(s):** `!setbordameio` / `!setmiddleborder` / `!setbordamiddle`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````


**Resposta:**

Envio em index.js:23911 — `reply`:

````javascript
reply("Este comando é apenas para o meu dono")
````

Envio em index.js:23912 — `reply`:

````javascript
reply(`Uso: ${prefix + command} <emoji/texto>\n\nExemplo: ${prefix + command} ┊`)
````

Envio em index.js:23918 — `reply`:

````javascript
reply(`✅ Borda do meio do menu definida como: ${q}`)
````

Envio em index.js:23920 — `reply`:

````javascript
reply("❌ Erro ao salvar configurações do design do menu.")
````

Envio em index.js:23924 — `reply`:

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
23911: se (!isOwner)
23912: se (!q)
23917: se (saveMenuDesign(currentDesign))
````
Barreiras locais de papel/contexto:

index.js:23911
````javascript
if (!isOwner) return reply("Este comando é apenas para o meu dono");
````

**Local:** [index.js:23907](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:23907>) até linha 23926.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'setbordameio':
      case 'setmiddleborder':
      case 'setbordamiddle':
        try {
          if (!isOwner) return reply("Este comando é apenas para o meu dono");
          if (!q) return reply(`Uso: ${prefix + command} <emoji/texto>\n\nExemplo: ${prefix + command} ┊`);
          
          const currentDesign = loadMenuDesign();
          currentDesign.middleBorder = q;
          
          if (saveMenuDesign(currentDesign)) {
            await reply(`✅ Borda do meio do menu definida como: ${q}`);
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
