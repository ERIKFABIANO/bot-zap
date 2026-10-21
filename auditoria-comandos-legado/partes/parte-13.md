# Catálogo — C0601 a C0650

Parte do inventário estático. Consulte README e REGRAS-GLOBAIS antes de interpretar permissões e condições.

# C0601 — !gvep

---
**Comando(s):** `!gvep` / `!gameverseep` / `!superep` / `!superflixep`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:33484 — `reply`:

````javascript
reply(
        `🍿 *GAMEVERSE EPISÓDIOS*\n\n` +
        `💡 *Uso:* ${prefix}${command} [Nome da Série] [Temporada] [Episódio]\n` +
        `📌 *Exemplo:* ${prefix}${command} Loki 2 1`
      )
````

Envio em index.js:33504 — `reply`:

````javascript
reply(`❌ Série "${seriesName}" não encontrada.`)
````

Envio em index.js:33533 — `sendInteractiveWithRetry`:

````javascript
sendInteractiveWithRetry(nazu, from, {
          interactiveMessage: {
            body: { text: caption },
            footer: { text: `📺 Gameverse • T${season}:E${episode}` },
            header: { title: '📺 GAMEVERSE PLAYER', hasMediaAttachment: true, imageMessage: media.imageMessage },
            nativeFlowMessage: { messageVersion: 1, buttons }
          }
        }, { quoted: info })
````

Envio em index.js:33544 — `sendInteractiveWithRetry`:

````javascript
sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: caption },
        footer: { text: `📺 Gameverse • T${season}:E${episode}` },
        header: { title: '📺 GAMEVERSE PLAYER', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      }
    }, { quoted: info })
````

Envio em index.js:33554 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao gerar player do episódio no Gameverse.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 33490:
````javascript
parts = q.trim().split(' ')
````

Linha 33491:
````javascript
season = 1
````

Linha 33492:
````javascript
episode = 1
````

Linha 33495:
````javascript
episode = parseInt(parts.pop(), 10)
````

Linha 33496:
````javascript
season = parseInt(parts.pop(), 10)
````

Linha 33498:
````javascript
episode = parseInt(parts.pop(), 10)
````

Linha 33500:
````javascript
seriesName = parts.join(' ')
````

Linha 33502:
````javascript
serie = await superflix.searchSeries(seriesName)
````

Linha 33507:
````javascript
playerInfo = superflix.getEpisodePlayer(serie.id, season, episode)
````

Linha 33509:
````javascript
caption = 
      `📺 *${serie.name}* — Temporada ${season}, Ep. ${episode}\n` +
      `━━━━━━━━━━━━━━━━━━━\n` +
      `⭐ *Nota:* ${serie.rating} / 10\n\n` +
      `🍿 *Player pronto! Clique no botão abaixo para reproduzir no Gameverse!*`
````

Linha 33515:
````javascript
buttons = [
      {
        name: 'cta_url',
        buttonParamsJson: JSON.stringify({
          display_text: `▶️ ASSISTIR T${season}:E${episode} HD`,
          url: playerInfo.superflixUrl,
          merchant_url: playerInfo.superflixUrl
        })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🍿 MENU STREAMING', id: `${prefix}menugv` })
      }
    ]
````

Linha 33532:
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

### Retorno de getEpisodePlayer — [start/dados/src/funcs/superflix.js:160](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/superflix.js:160>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 163:
````javascript
return {
    tmdbId,
    season: s,
    episode: ep,
    superflixUrl: `${SUPERFLIX_BASE_URL}/serie/${tmdbId}/${s}/${ep}`,
    superflixAltUrl: `${SUPERFLIX_ALT_URL}/serie/${tmdbId}/${s}/${ep}`
  };
````

Montagem dos retornos:

Linha 161:
````javascript
s = parseInt(season, 10) || 1
````

Linha 162:
````javascript
ep = parseInt(episode, 10) || 1
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
prepareWAMessageMedia({ image: { url: serie.poster }, mimetype: 'image/jpeg' }, { upload: nazu.waUploadToServer })

image: { url: serie.poster } (linha 33532)

sendInteractiveWithRetry(nazu, from, {
          interactiveMessage: {
            body: { text: caption },
            footer: { text: `📺 Gameverse • T${season}:E${episode}` },
            header: { title: '📺 GAMEVERSE PLAYER', hasMediaAttachment: true, imageMessage: media.imageMessage },
            nativeFlowMessage: { messageVersion: 1, buttons }
          }
        }, { quoted: info })

interactiveMessage: {
            body: { text: caption },
            footer: { text: `📺 Gameverse • T${season}:E${episode}` },
            header: { title: '📺 GAMEVERSE PLAYER', hasMediaAttachment: true, imageMessage: media.imageMessage },
            nativeFlowMessage: { messageVersion: 1, buttons }
          } (linha 33534)

nativeFlowMessage: { messageVersion: 1, buttons } (linha 33538)

buttons: buttons (linha 33538)

sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: caption },
        footer: { text: `📺 Gameverse • T${season}:E${episode}` },
        header: { title: '📺 GAMEVERSE PLAYER', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      }
    }, { quoted: info })

interactiveMessage: {
        body: { text: caption },
        footer: { text: `📺 Gameverse • T${season}:E${episode}` },
        header: { title: '📺 GAMEVERSE PLAYER', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      } (linha 33545)

nativeFlowMessage: { messageVersion: 1, buttons } (linha 33549)

buttons: buttons (linha 33549)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
33483: se (!q)
33494: se (parts.length >= 3 && !isNaN(parts[parts.length - 2]) && !isNaN(parts[parts.length - 1]))
33497: se (parts.length >= 2 && !isNaN(parts[parts.length - 1]))
33503: se (!serie)
33530: se (serie.poster)
````

**Local:** [index.js:33478](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:33478>) até linha 33556.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'gvep':
  case 'gameverseep':
  case 'superep':
  case 'superflixep':
  try {
    if (!q) {
      return reply(
        `🍿 *GAMEVERSE EPISÓDIOS*\n\n` +
        `💡 *Uso:* ${prefix}${command} [Nome da Série] [Temporada] [Episódio]\n` +
        `📌 *Exemplo:* ${prefix}${command} Loki 2 1`
      );
    }
    const parts = q.trim().split(' ');
    let season = 1;
    let episode = 1;

    if (parts.length >= 3 && !isNaN(parts[parts.length - 2]) && !isNaN(parts[parts.length - 1])) {
      episode = parseInt(parts.pop(), 10);
      season = parseInt(parts.pop(), 10);
    } else if (parts.length >= 2 && !isNaN(parts[parts.length - 1])) {
      episode = parseInt(parts.pop(), 10);
    }
    const seriesName = parts.join(' ');

    const serie = await superflix.searchSeries(seriesName);
    if (!serie) {
      return reply(`❌ Série "${seriesName}" não encontrada.`);
    }

    const playerInfo = superflix.getEpisodePlayer(serie.id, season, episode);

    const caption = 
      `📺 *${serie.name}* — Temporada ${season}, Ep. ${episode}\n` +
      `━━━━━━━━━━━━━━━━━━━\n` +
      `⭐ *Nota:* ${serie.rating} / 10\n\n` +
      `🍿 *Player pronto! Clique no botão abaixo para reproduzir no Gameverse!*`;

    const buttons = [
      {
        name: 'cta_url',
        buttonParamsJson: JSON.stringify({
          display_text: `▶️ ASSISTIR T${season}:E${episode} HD`,
          url: playerInfo.superflixUrl,
          merchant_url: playerInfo.superflixUrl
        })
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
            footer: { text: `📺 Gameverse • T${season}:E${episode}` },
            header: { title: '📺 GAMEVERSE PLAYER', hasMediaAttachment: true, imageMessage: media.imageMessage },
            nativeFlowMessage: { messageVersion: 1, buttons }
          }
        }, { quoted: info });
      } catch (e) {}
    }

    await sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: caption },
        footer: { text: `📺 Gameverse • T${season}:E${episode}` },
        header: { title: '📺 GAMEVERSE PLAYER', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      }
    }, { quoted: info });
  } catch (e) {
    console.error('Erro no gvep:', e);
    await reply('❌ Ocorreu um erro ao gerar player do episódio no Gameverse.');
  }
  break;
````

### Funções vinculadas

- [searchSeries — start/dados/src/funcs/superflix.js:90](../funcoes/F00753.md)
- [getEpisodePlayer — start/dados/src/funcs/superflix.js:160](../funcoes/F00755.md)
- [tmdbFetch — start/dados/src/funcs/superflix.js:30](../funcoes/F00751.md)
- [getApiKey — start/dados/src/funcs/superflix.js:16](../funcoes/F00749.md)
- [rotateApiKey — start/dados/src/funcs/superflix.js:20](../funcoes/F00750.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim().split`, `q.trim`, `isNaN`, `parseInt`, `parts.pop`, `parts.join`, `JSON.stringify`, `prepareWAMessageMedia`, `console.error`


# C0602 — !gvlancamentos

---
**Comando(s):** `!gvlancamentos` / `!gameverselancamentos` / `!superlancamentos` / `!superflixlan`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:33563 — `reply`:

````javascript
reply('🔥 *Buscando lançamentos e tendências da semana no Gameverse...*')
````

Envio em index.js:33566 — `reply`:

````javascript
reply('❌ Não foi possível carregar os lançamentos no momento.')
````

Envio em index.js:33585 — `sendInteractiveWithRetry`:

````javascript
sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: msgText },
        footer: { text: '🔥 Gameverse Lançamentos HD' },
        header: { title: '🔥 LANÇAMENTOS DA SEMANA', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      }
    }, { quoted: info })
````

Envio em index.js:33595 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao buscar os lançamentos no Gameverse.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 33569:
````javascript
msgText = `🔥 *TOP LANÇAMENTOS E TENDÊNCIAS DA SEMANA* 🔥\n━━━━━━━━━━━━━━━━━━━\n\n`
````

Linha 33571:
````javascript
typeEmoji = item.mediaType === 'filme' ? '🎬' : '📺'
````

Linha 33572:
````javascript
msgText += `${index + 1}. ${typeEmoji} *${item.title}* (${item.year})\n`
````

Linha 33573:
````javascript
msgText += `   ⭐ Nota: ${item.rating} | 🔗 Link: ${item.superflixUrl}\n\n`
````

Linha 33576:
````javascript
msgText += `💡 _Digite ${prefix}gvfilme [nome] ou ${prefix}gvserie [nome] para ver detalhes com capas!_`
````

Linha 33578:
````javascript
buttons = [
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🍿 MENU STREAMING', id: `${prefix}menugv` })
      }
    ]
````



### Retorno de getTrending — [start/dados/src/funcs/superflix.js:175](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/superflix.js:175>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 184:
````javascript
return {
      id: item.id,
      mediaType: isMovie ? 'filme' : 'serie',
      title,
      year,
      rating: item.vote_average ? item.vote_average.toFixed(1) : 'N/A',
      poster,
      superflixUrl: isMovie ? `${SUPERFLIX_BASE_URL}/filme/${item.id}` : `${SUPERFLIX_BASE_URL}/serie/${item.id}`
    };
````

Montagem dos retornos:

Linha 180:
````javascript
isMovie = item.media_type === 'movie' || !!item.title
````

Linha 181:
````javascript
title = item.title || item.name || item.original_name
````

Linha 182:
````javascript
year = (item.release_date || item.first_air_date || '').split('-')[0] || 'N/A'
````

Linha 183:
````javascript
poster = item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : null
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: msgText },
        footer: { text: '🔥 Gameverse Lançamentos HD' },
        header: { title: '🔥 LANÇAMENTOS DA SEMANA', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      }
    }, { quoted: info })

interactiveMessage: {
        body: { text: msgText },
        footer: { text: '🔥 Gameverse Lançamentos HD' },
        header: { title: '🔥 LANÇAMENTOS DA SEMANA', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      } (linha 33586)

nativeFlowMessage: { messageVersion: 1, buttons } (linha 33590)

buttons: buttons (linha 33590)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
33565: se (!trending || !trending.length)
````

**Local:** [index.js:33558](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:33558>) até linha 33597.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'gvlancamentos':
  case 'gameverselancamentos':
  case 'superlancamentos':
  case 'superflixlan':
  try {
    await reply('🔥 *Buscando lançamentos e tendências da semana no Gameverse...*');
    const trending = await superflix.getTrending();
    if (!trending || !trending.length) {
      return reply('❌ Não foi possível carregar os lançamentos no momento.');
    }

    let msgText = `🔥 *TOP LANÇAMENTOS E TENDÊNCIAS DA SEMANA* 🔥\n━━━━━━━━━━━━━━━━━━━\n\n`;
    trending.forEach((item, index) => {
      const typeEmoji = item.mediaType === 'filme' ? '🎬' : '📺';
      msgText += `${index + 1}. ${typeEmoji} *${item.title}* (${item.year})\n`;
      msgText += `   ⭐ Nota: ${item.rating} | 🔗 Link: ${item.superflixUrl}\n\n`;
    });

    msgText += `💡 _Digite ${prefix}gvfilme [nome] ou ${prefix}gvserie [nome] para ver detalhes com capas!_`;

    const buttons = [
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🍿 MENU STREAMING', id: `${prefix}menugv` })
      }
    ];

    await sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: msgText },
        footer: { text: '🔥 Gameverse Lançamentos HD' },
        header: { title: '🔥 LANÇAMENTOS DA SEMANA', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      }
    }, { quoted: info });
  } catch (e) {
    console.error('Erro no gvlancamentos:', e);
    await reply('❌ Ocorreu um erro ao buscar os lançamentos no Gameverse.');
  }
  break;
````

### Funções vinculadas

- [getTrending — start/dados/src/funcs/superflix.js:175](../funcoes/F00756.md)
- [tmdbFetch — start/dados/src/funcs/superflix.js:30](../funcoes/F00751.md)
- [getApiKey — start/dados/src/funcs/superflix.js:16](../funcoes/F00749.md)
- [rotateApiKey — start/dados/src/funcs/superflix.js:20](../funcoes/F00750.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`trending.forEach`, `JSON.stringify`, `console.error`


# C0603 — !gvrecomenda

---
**Comando(s):** `!gvrecomenda` / `!gvindica` / `!gameverserecomenda` / `!superrecomenda` / `!superindica` / `!superflixrec`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:33606 — `reply`:

````javascript
reply('🎲 *Buscando uma recomendação imperdível no Gameverse...*')
````

Envio em index.js:33609 — `reply`:

````javascript
reply('❌ Não foi possível obter recomendação no momento.')
````

Envio em index.js:33642 — `sendInteractiveWithRetry`:

````javascript
sendInteractiveWithRetry(nazu, from, {
          interactiveMessage: {
            body: { text: caption },
            footer: { text: '🎲 Gameverse Recomendação' },
            header: { title: '🎲 RECOMENDAÇÃO GAMEVERSE', hasMediaAttachment: true, imageMessage: media.imageMessage },
            nativeFlowMessage: { messageVersion: 1, buttons }
          }
        }, { quoted: info })
````

Envio em index.js:33653 — `sendInteractiveWithRetry`:

````javascript
sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: caption },
        footer: { text: '🎲 Gameverse Recomendação' },
        header: { title: '🎲 RECOMENDAÇÃO GAMEVERSE', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      }
    }, { quoted: info })
````

Envio em index.js:33663 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao obter recomendação.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 33607:
````javascript
item = await superflix.getRandomRecommendation()
````

Linha 33612:
````javascript
typeEmoji = item.mediaType === 'filme' ? '🎬 FILME' : '📺 SÉRIE'
````

Linha 33613:
````javascript
caption = 
      `🎲 *SUGESTÃO DO DIA GAMEVERSE* 🍿\n` +
      `━━━━━━━━━━━━━━━━━━━\n` +
      `${typeEmoji}: *${item.title}* (${item.year})\n` +
      `⭐ *Nota:* ${item.rating} / 10\n\n` +
      `🍿 *Assista agora no Player Gameverse!*`
````

Linha 33620:
````javascript
buttons = [
      {
        name: 'cta_url',
        buttonParamsJson: JSON.stringify({
          display_text: '🍿 ASSISTIR AGORA HD',
          url: item.superflixUrl,
          merchant_url: item.superflixUrl
        })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🎲 OUTRA INDICAÇÃO', id: `${prefix}gvrecomenda` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🍿 MENU STREAMING', id: `${prefix}menugv` })
      }
    ]
````

Linha 33641:
````javascript
media = await prepareWAMessageMedia({ image: { url: item.poster }, mimetype: 'image/jpeg' }, { upload: nazu.waUploadToServer })
````



### Retorno de getRandomRecommendation — [start/dados/src/funcs/superflix.js:249](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/superflix.js:249>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
prepareWAMessageMedia({ image: { url: item.poster }, mimetype: 'image/jpeg' }, { upload: nazu.waUploadToServer })

image: { url: item.poster } (linha 33641)

sendInteractiveWithRetry(nazu, from, {
          interactiveMessage: {
            body: { text: caption },
            footer: { text: '🎲 Gameverse Recomendação' },
            header: { title: '🎲 RECOMENDAÇÃO GAMEVERSE', hasMediaAttachment: true, imageMessage: media.imageMessage },
            nativeFlowMessage: { messageVersion: 1, buttons }
          }
        }, { quoted: info })

interactiveMessage: {
            body: { text: caption },
            footer: { text: '🎲 Gameverse Recomendação' },
            header: { title: '🎲 RECOMENDAÇÃO GAMEVERSE', hasMediaAttachment: true, imageMessage: media.imageMessage },
            nativeFlowMessage: { messageVersion: 1, buttons }
          } (linha 33643)

nativeFlowMessage: { messageVersion: 1, buttons } (linha 33647)

buttons: buttons (linha 33647)

sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: caption },
        footer: { text: '🎲 Gameverse Recomendação' },
        header: { title: '🎲 RECOMENDAÇÃO GAMEVERSE', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      }
    }, { quoted: info })

interactiveMessage: {
        body: { text: caption },
        footer: { text: '🎲 Gameverse Recomendação' },
        header: { title: '🎲 RECOMENDAÇÃO GAMEVERSE', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      } (linha 33654)

nativeFlowMessage: { messageVersion: 1, buttons } (linha 33658)

buttons: buttons (linha 33658)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
33608: se (!item)
33639: se (item.poster)
````

**Local:** [index.js:33599](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:33599>) até linha 33665.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'gvrecomenda':
  case 'gvindica':
  case 'gameverserecomenda':
  case 'superrecomenda':
  case 'superindica':
  case 'superflixrec':
  try {
    await reply('🎲 *Buscando uma recomendação imperdível no Gameverse...*');
    const item = await superflix.getRandomRecommendation();
    if (!item) {
      return reply('❌ Não foi possível obter recomendação no momento.');
    }

    const typeEmoji = item.mediaType === 'filme' ? '🎬 FILME' : '📺 SÉRIE';
    const caption = 
      `🎲 *SUGESTÃO DO DIA GAMEVERSE* 🍿\n` +
      `━━━━━━━━━━━━━━━━━━━\n` +
      `${typeEmoji}: *${item.title}* (${item.year})\n` +
      `⭐ *Nota:* ${item.rating} / 10\n\n` +
      `🍿 *Assista agora no Player Gameverse!*`;

    const buttons = [
      {
        name: 'cta_url',
        buttonParamsJson: JSON.stringify({
          display_text: '🍿 ASSISTIR AGORA HD',
          url: item.superflixUrl,
          merchant_url: item.superflixUrl
        })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🎲 OUTRA INDICAÇÃO', id: `${prefix}gvrecomenda` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🍿 MENU STREAMING', id: `${prefix}menugv` })
      }
    ];

    if (item.poster) {
      try {
        const media = await prepareWAMessageMedia({ image: { url: item.poster }, mimetype: 'image/jpeg' }, { upload: nazu.waUploadToServer });
        return await sendInteractiveWithRetry(nazu, from, {
          interactiveMessage: {
            body: { text: caption },
            footer: { text: '🎲 Gameverse Recomendação' },
            header: { title: '🎲 RECOMENDAÇÃO GAMEVERSE', hasMediaAttachment: true, imageMessage: media.imageMessage },
            nativeFlowMessage: { messageVersion: 1, buttons }
          }
        }, { quoted: info });
      } catch (e) {}
    }

    await sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: caption },
        footer: { text: '🎲 Gameverse Recomendação' },
        header: { title: '🎲 RECOMENDAÇÃO GAMEVERSE', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      }
    }, { quoted: info });
  } catch (e) {
    console.error('Erro no gvrecomenda:', e);
    await reply('❌ Ocorreu um erro ao obter recomendação.');
  }
  break;
````

### Funções vinculadas

- [getRandomRecommendation — start/dados/src/funcs/superflix.js:249](../funcoes/F00759.md)
- [getTrending — start/dados/src/funcs/superflix.js:175](../funcoes/F00756.md)
- [tmdbFetch — start/dados/src/funcs/superflix.js:30](../funcoes/F00751.md)
- [getApiKey — start/dados/src/funcs/superflix.js:16](../funcoes/F00749.md)
- [rotateApiKey — start/dados/src/funcs/superflix.js:20](../funcoes/F00750.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`JSON.stringify`, `prepareWAMessageMedia`, `console.error`


# C0604 — !gvtop

---
**Comando(s):** `!gvtop` / `!gameversetop` / `!supertop` / `!supermelhores` / `!superflixtop`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:33673 — `reply`:

````javascript
reply('⭐ *Buscando títulos mais bem avaliados no Gameverse...*')
````

Envio em index.js:33676 — `reply`:

````javascript
reply('❌ Não foi possível carregar o ranking de melhores títulos.')
````

Envio em index.js:33694 — `sendInteractiveWithRetry`:

````javascript
sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: msgText },
        footer: { text: '⭐ Gameverse Top Avaliados HD' },
        header: { title: '⭐ MAIS BEM AVALIADOS', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      }
    }, { quoted: info })
````

Envio em index.js:33704 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao buscar títulos mais bem avaliados.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 33679:
````javascript
msgText = `⭐ *FILMES MAIS BEM AVALIADOS DO CINEMA* ⭐\n━━━━━━━━━━━━━━━━━━━\n\n`
````

Linha 33681:
````javascript
msgText += `${index + 1}. 🎬 *${item.title}* (${item.year})\n`
````

Linha 33682:
````javascript
msgText += `   ⭐ Nota: ${item.rating} | 🔗 Link: ${item.superflixUrl}\n\n`
````

Linha 33685:
````javascript
msgText += `💡 _Digite ${prefix}gvfilme [nome] para assistir com capa e sinopse completa!_`
````

Linha 33687:
````javascript
buttons = [
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🍿 MENU STREAMING', id: `${prefix}menugv` })
      }
    ]
````



### Retorno de getTopRated — [start/dados/src/funcs/superflix.js:225](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/superflix.js:225>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 233:
````javascript
return {
      id: item.id,
      mediaType: 'filme',
      title,
      year,
      rating: item.vote_average ? item.vote_average.toFixed(1) : 'N/A',
      overview: item.overview || 'Sem sinopse',
      poster,
      superflixUrl: `${SUPERFLIX_BASE_URL}/filme/${item.id}`
    };
````

Montagem dos retornos:

Linha 230:
````javascript
title = item.title || item.original_title
````

Linha 231:
````javascript
year = (item.release_date || '').split('-')[0] || 'N/A'
````

Linha 232:
````javascript
poster = item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : null
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: msgText },
        footer: { text: '⭐ Gameverse Top Avaliados HD' },
        header: { title: '⭐ MAIS BEM AVALIADOS', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      }
    }, { quoted: info })

interactiveMessage: {
        body: { text: msgText },
        footer: { text: '⭐ Gameverse Top Avaliados HD' },
        header: { title: '⭐ MAIS BEM AVALIADOS', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      } (linha 33695)

nativeFlowMessage: { messageVersion: 1, buttons } (linha 33699)

buttons: buttons (linha 33699)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
33675: se (!topRated || !topRated.length)
````

**Local:** [index.js:33667](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:33667>) até linha 33706.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'gvtop':
  case 'gameversetop':
  case 'supertop':
  case 'supermelhores':
  case 'superflixtop':
  try {
    await reply('⭐ *Buscando títulos mais bem avaliados no Gameverse...*');
    const topRated = await superflix.getTopRated();
    if (!topRated || !topRated.length) {
      return reply('❌ Não foi possível carregar o ranking de melhores títulos.');
    }

    let msgText = `⭐ *FILMES MAIS BEM AVALIADOS DO CINEMA* ⭐\n━━━━━━━━━━━━━━━━━━━\n\n`;
    topRated.forEach((item, index) => {
      msgText += `${index + 1}. 🎬 *${item.title}* (${item.year})\n`;
      msgText += `   ⭐ Nota: ${item.rating} | 🔗 Link: ${item.superflixUrl}\n\n`;
    });

    msgText += `💡 _Digite ${prefix}gvfilme [nome] para assistir com capa e sinopse completa!_`;

    const buttons = [
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🍿 MENU STREAMING', id: `${prefix}menugv` })
      }
    ];

    await sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: msgText },
        footer: { text: '⭐ Gameverse Top Avaliados HD' },
        header: { title: '⭐ MAIS BEM AVALIADOS', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      }
    }, { quoted: info });
  } catch (e) {
    console.error('Erro no gvtop:', e);
    await reply('❌ Ocorreu um erro ao buscar títulos mais bem avaliados.');
  }
  break;
````

### Funções vinculadas

- [getTopRated — start/dados/src/funcs/superflix.js:225](../funcoes/F00758.md)
- [tmdbFetch — start/dados/src/funcs/superflix.js:30](../funcoes/F00751.md)
- [getApiKey — start/dados/src/funcs/superflix.js:16](../funcoes/F00749.md)
- [rotateApiKey — start/dados/src/funcs/superflix.js:20](../funcoes/F00750.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`topRated.forEach`, `JSON.stringify`, `console.error`


# C0605 — !gvbusca

---
**Comando(s):** `!gvbusca` / `!gameversebusca` / `!superbusca` / `!superflixbusca`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:33714 — `reply`:

````javascript
reply(`🔍 *GAMEVERSE BUSCA RÁPIDA*\n\nDigite o nome para pesquisar no catálogo.\nEx: ${prefix}gvbusca Homem-Aranha`)
````

Envio em index.js:33716 — `reply`:

````javascript
reply(`🔎 *Pesquisando no catálogo Gameverse...*\n🍿 *"${q}"*`)
````

Envio em index.js:33719 — `reply`:

````javascript
reply(`❌ Nenhum resultado encontrado para: *${q}*`)
````

Envio em index.js:33737 — `sendInteractiveWithRetry`:

````javascript
sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: msgText },
        footer: { text: '🔍 Gameverse Busca HD' },
        header: { title: '🔍 CATÁLOGO GAMEVERSE', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      }
    }, { quoted: info })
````

Envio em index.js:33747 — `reply`:

````javascript
reply('❌ Ocorreu um erro na busca.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 33722:
````javascript
msgText = `🔍 *RESULTADOS DA BUSCA GAMEVERSE* 🍿\n━━━━━━━━━━━━━━━━━━━\n\n`
````

Linha 33724:
````javascript
typeEmoji = item.mediaType === 'filme' ? '🎬 [FILME]' : '📺 [SÉRIE]'
````

Linha 33725:
````javascript
msgText += `${index + 1}. ${typeEmoji} *${item.title}* (${item.year})\n`
````

Linha 33726:
````javascript
msgText += `   ⭐ Nota: ${item.rating}\n`
````

Linha 33727:
````javascript
msgText += `   🔗 Player: ${item.superflixUrl}\n\n`
````

Linha 33730:
````javascript
buttons = [
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🍿 MENU STREAMING', id: `${prefix}menugv` })
      }
    ]
````



### Retorno de searchMulti — [start/dados/src/funcs/superflix.js:199](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/superflix.js:199>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 209:
````javascript
return {
        id: item.id,
        mediaType: isMovie ? 'filme' : 'serie',
        title: item.title || item.name || item.original_name,
        year: (item.release_date || item.first_air_date || '').split('-')[0] || 'N/A',
        rating: item.vote_average ? item.vote_average.toFixed(1) : 'N/A',
        overview: item.overview || 'Sem sinopse',
        poster: item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : null,
        superflixUrl: isMovie ? `${SUPERFLIX_BASE_URL}/filme/${item.id}` : `${SUPERFLIX_BASE_URL}/serie/${item.id}`
      };
````

Montagem dos retornos:

Linha 208:
````javascript
isMovie = item.media_type === 'movie'
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: msgText },
        footer: { text: '🔍 Gameverse Busca HD' },
        header: { title: '🔍 CATÁLOGO GAMEVERSE', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      }
    }, { quoted: info })

interactiveMessage: {
        body: { text: msgText },
        footer: { text: '🔍 Gameverse Busca HD' },
        header: { title: '🔍 CATÁLOGO GAMEVERSE', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      } (linha 33738)

nativeFlowMessage: { messageVersion: 1, buttons } (linha 33742)

buttons: buttons (linha 33742)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
33713: se (!q)
33718: se (!results || !results.length)
````

**Local:** [index.js:33708](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:33708>) até linha 33749.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'gvbusca':
  case 'gameversebusca':
  case 'superbusca':
  case 'superflixbusca':
  try {
    if (!q) {
      return reply(`🔍 *GAMEVERSE BUSCA RÁPIDA*\n\nDigite o nome para pesquisar no catálogo.\nEx: ${prefix}gvbusca Homem-Aranha`);
    }
    await reply(`🔎 *Pesquisando no catálogo Gameverse...*\n🍿 *"${q}"*`);
    const results = await superflix.searchMulti(q);
    if (!results || !results.length) {
      return reply(`❌ Nenhum resultado encontrado para: *${q}*`);
    }

    let msgText = `🔍 *RESULTADOS DA BUSCA GAMEVERSE* 🍿\n━━━━━━━━━━━━━━━━━━━\n\n`;
    results.forEach((item, index) => {
      const typeEmoji = item.mediaType === 'filme' ? '🎬 [FILME]' : '📺 [SÉRIE]';
      msgText += `${index + 1}. ${typeEmoji} *${item.title}* (${item.year})\n`;
      msgText += `   ⭐ Nota: ${item.rating}\n`;
      msgText += `   🔗 Player: ${item.superflixUrl}\n\n`;
    });

    const buttons = [
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🍿 MENU STREAMING', id: `${prefix}menugv` })
      }
    ];

    await sendInteractiveWithRetry(nazu, from, {
      interactiveMessage: {
        body: { text: msgText },
        footer: { text: '🔍 Gameverse Busca HD' },
        header: { title: '🔍 CATÁLOGO GAMEVERSE', hasMediaAttachment: false },
        nativeFlowMessage: { messageVersion: 1, buttons }
      }
    }, { quoted: info });
  } catch (e) {
    console.error('Erro no gvbusca:', e);
    await reply('❌ Ocorreu um erro na busca.');
  }
  break;
````

### Funções vinculadas

- [searchMulti — start/dados/src/funcs/superflix.js:199](../funcoes/F00757.md)
- [tmdbFetch — start/dados/src/funcs/superflix.js:30](../funcoes/F00751.md)
- [getApiKey — start/dados/src/funcs/superflix.js:16](../funcoes/F00749.md)
- [rotateApiKey — start/dados/src/funcs/superflix.js:20](../funcoes/F00750.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`results.forEach`, `JSON.stringify`, `console.error`


# C0606 — !msgboton

---
**Comando(s):** `!msgboton`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply('🚫 Apenas o dono pode alterar esta configuração!');
````


**Resposta:**

Envio em index.js:33753 — `reply`:

````javascript
reply('🚫 Apenas o dono pode alterar esta configuração!')
````

Envio em index.js:33760 — `reply`:

````javascript
reply(`🔔 *Mensagem de inicialização ${statusText}!*\n\nAgora, quando o bot ligar, ${newStatus ? 'você receberá' : 'NÃO receberá'} uma mensagem de boas-vindas no seu privado.`)
````

Envio em index.js:33762 — `reply`:

````javascript
reply('❌ Erro ao salvar configuração.')
````

Envio em index.js:33766 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao processar sua solicitação.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 33755:
````javascript
currentConfig = loadMsgBotOn()
````

Linha 33756:
````javascript
newStatus = !currentConfig.enabled
````

Linha 33759:
````javascript
statusText = newStatus ? '✅ ativada' : '❌ desativada'
````



### Retorno de loadMsgBotOn — [start/dados/src/utils/database.js:488](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:488>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 516:
````javascript
return data;
````

Montagem dos retornos:

Linha 490:
````javascript
currentOwner = null
````

Linha 492:
````javascript
configPath = path.join(__dirname, '..', 'config.json')
````

Linha 493:
````javascript
configData = JSON.parse(fs.readFileSync(configPath, 'utf8'))
````

Linha 494:
````javascript
currentOwner = configData.numerodono
````

Linha 499:
````javascript
defaultEnabled = currentOwner === '553391967445' ? false : true
````

Linha 501:
````javascript
data = loadJsonFile(MSGBOTON_FILE, { 
    enabled: defaultEnabled,
    message: `✨ *Oiiiii!* ✨

Estou online e pronta para uso! 🤗💖

Muito obrigada por ter me escolhido! Fui desenvolvida do zero pelo *Kim* e são vocês usuários da bot que me motivam a seguir evoluindo! 🌸💕

Espero que você goste da bot! ✨

💬 *Considere entrar no meu grupo para tirar dúvidas e ficar por dentro das novidades:*
https://chat.whatsapp.com/Ev4juPpjZYFF6xYJnkPcAF

_Para desativar esta mensagem de inicialização, use o comando *msgboton*_`
  })
````

### Retorno de saveMsgBotOn — [start/dados/src/utils/database.js:519](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:519>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
33753: se (!isOwner)
33758: se (saveMsgBotOn(newStatus))
````
Barreiras locais de papel/contexto:

index.js:33753
````javascript
if (!isOwner) return reply('🚫 Apenas o dono pode alterar esta configuração!');
````

**Local:** [index.js:33751](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:33751>) até linha 33768.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'msgboton':
  try {
    if (!isOwner) return reply('🚫 Apenas o dono pode alterar esta configuração!');
    
    const currentConfig = loadMsgBotOn();
    const newStatus = !currentConfig.enabled;
    
    if (saveMsgBotOn(newStatus)) {
      const statusText = newStatus ? '✅ ativada' : '❌ desativada';
      await reply(`🔔 *Mensagem de inicialização ${statusText}!*\n\nAgora, quando o bot ligar, ${newStatus ? 'você receberá' : 'NÃO receberá'} uma mensagem de boas-vindas no seu privado.`);
    } else {
      await reply('❌ Erro ao salvar configuração.');
    }
  } catch (e) {
    console.error('Erro no msgboton:', e);
    await reply('❌ Ocorreu um erro ao processar sua solicitação.');
  }
  break;
````

### Funções vinculadas

- [loadMsgBotOn — start/dados/src/utils/database.js:488](../funcoes/F01223.md)
- [saveMsgBotOn — start/dados/src/utils/database.js:519](../funcoes/F01224.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0607 — !addreact

---
**Comando(s):** `!addreact`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply('Apenas o dono pode adicionar reacts.');
````


**Resposta:**

Envio em index.js:33772 — `reply`:

````javascript
reply('Apenas o dono pode adicionar reacts.')
````

Envio em index.js:33773 — `reply`:

````javascript
reply('Uso: ' + prefix + 'addreact trigger emoji')
````

Envio em index.js:33777 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:33780 — `reply`:

````javascript
reply('Ocorreu um erro 💔')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 33774:
````javascript
trigger = args[0]
````

Linha 33775:
````javascript
emoji = args[1]
````

Linha 33776:
````javascript
result = addCustomReact(trigger, emoji)
````



### Retorno de addCustomReact — [start/dados/src/utils/database.js:829](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:829>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 830:
````javascript
return { success: false, message: 'Trigger e emoji são obrigatórios.' };
````

Linha 833:
````javascript
return { success: false, message: 'Já existe um react para este trigger.' };
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
33772: se (!isOwner)
33773: se (args.length < 2)
````
Barreiras locais de papel/contexto:

index.js:33772
````javascript
if (!isOwner) return reply('Apenas o dono pode adicionar reacts.');
````

**Local:** [index.js:33770](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:33770>) até linha 33782.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'addreact':
  try {
    if (!isOwner) return reply('Apenas o dono pode adicionar reacts.');
    if (args.length < 2) return reply('Uso: ' + prefix + 'addreact trigger emoji');
    const trigger = args[0];
    const emoji = args[1];
    const result = addCustomReact(trigger, emoji);
    await reply(result.message);
  } catch (e) {
    console.error('Erro no addreact:', e);
    await reply('Ocorreu um erro 💔');
  }
  break;
````

### Funções vinculadas

- [addCustomReact — start/dados/src/utils/database.js:829](../funcoes/F01242.md)
- [loadCustomReacts — start/dados/src/utils/database.js:799](../funcoes/F01238.md)
- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)
- [saveCustomReacts — start/dados/src/utils/database.js:803](../funcoes/F01239.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0608 — !delreact

---
**Comando(s):** `!delreact`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply('Apenas o dono pode remover reacts.');
````


**Resposta:**

Envio em index.js:33786 — `reply`:

````javascript
reply('Apenas o dono pode remover reacts.')
````

Envio em index.js:33787 — `reply`:

````javascript
reply('Uso: ' + prefix + 'delreact id')
````

Envio em index.js:33789 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:33792 — `reply`:

````javascript
reply('Ocorreu um erro 💔')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 33788:
````javascript
result = deleteCustomReact(q.trim())
````



### Retorno de deleteCustomReact — [start/dados/src/utils/database.js:839](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:839>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 842:
````javascript
return { success: false, message: 'React não encontrado.' };
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
33786: se (!isOwner)
33787: se (!q)
````
Barreiras locais de papel/contexto:

index.js:33786
````javascript
if (!isOwner) return reply('Apenas o dono pode remover reacts.');
````

**Local:** [index.js:33784](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:33784>) até linha 33794.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'delreact':
  try {
    if (!isOwner) return reply('Apenas o dono pode remover reacts.');
    if (!q) return reply('Uso: ' + prefix + 'delreact id');
    const result = deleteCustomReact(q.trim());
    await reply(result.message);
  } catch (e) {
    console.error('Erro no delreact:', e);
    await reply('Ocorreu um erro 💔');
  }
  break;
````

### Funções vinculadas

- [deleteCustomReact — start/dados/src/utils/database.js:839](../funcoes/F01243.md)
- [loadCustomReacts — start/dados/src/utils/database.js:799](../funcoes/F01238.md)
- [saveCustomReacts — start/dados/src/utils/database.js:803](../funcoes/F01239.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim`, `console.error`


# C0609 — !listreact

---
**Comando(s):** `!listreact`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply('Apenas o dono pode listar reacts.');
````


**Resposta:**

Envio em index.js:33798 — `reply`:

````javascript
reply('Apenas o dono pode listar reacts.')
````

Envio em index.js:33800 — `reply`:

````javascript
reply('Nenhum react configurado.')
````

Envio em index.js:33805 — `reply`:

````javascript
reply(listMsg)
````

Envio em index.js:33808 — `reply`:

````javascript
reply('Ocorreu um erro 💔')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 33801:
````javascript
listMsg = '📋 Lista de Reacts:\n\n'
````

Linha 33803:
````javascript
listMsg += `ID: ${r.id} | Trigger: ${r.trigger} | Emoji: ${r.emoji}\n`
````



### Retorno de loadCustomReacts — [start/dados/src/utils/database.js:799](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:799>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
33798: se (!isOwner)
33800: se (reacts.length === 0)
````
Barreiras locais de papel/contexto:

index.js:33798
````javascript
if (!isOwner) return reply('Apenas o dono pode listar reacts.');
````

**Local:** [index.js:33796](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:33796>) até linha 33810.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'listreact':
  try {
    if (!isOwner) return reply('Apenas o dono pode listar reacts.');
    const reacts = loadCustomReacts();
    if (reacts.length === 0) return reply('Nenhum react configurado.');
    let listMsg = '📋 Lista de Reacts:\n\n';
    reacts.forEach(r => {
      listMsg += `ID: ${r.id} | Trigger: ${r.trigger} | Emoji: ${r.emoji}\n`;
    });
    await reply(listMsg);
  } catch (e) {
    console.error('Erro no listreact:', e);
    await reply('Ocorreu um erro 💔');
  }
  break;
````

### Funções vinculadas

- [loadCustomReacts — start/dados/src/utils/database.js:799](../funcoes/F01238.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reacts.forEach`, `console.error`


# C0610 — !freetemu

---
**Comando(s):** `!freetemu`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:33814 — `reply`:

````javascript
reply('❌ Por favor, digite um link da Temu.')
````

Envio em index.js:33815 — `reply`:

````javascript
reply('❌ Link inválido.')
````

Envio em index.js:33817 — `reply`:

````javascript
reply(
      `🎉 Aqui está o link do produto no evento como GRATUITO:\n\n` +
      `⚠️ Atenção: Nem todos os anúncios funcionam com esse método. Se não funcionar com este link, tente outro.\n\n` +
      `💡 Esse sistema foi criado por mim (Kim) e, até hoje, não vi ninguém oferecendo algo assim. Aproveite!\n\n` +
      `${KKMeMamaTemu}`
    )
````

Envio em index.js:33824 — `reply`:

````javascript
reply('❌ Ocorreu um erro inesperado 😢')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 33816:
````javascript
KKMeMamaTemu = await temuScammer.convertTemuLink(q)
````



### Retorno de convertTemuLink — [start/dados/src/funcs/private/temuScammer.js:12](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/temuScammer.js:12>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 16:
````javascript
return newLink;
````

Montagem dos retornos:

Linha 13:
````javascript
productId = extractProductId(link)
````

Linha 15:
````javascript
newLink = "https://www.temu.com/br/bmw.html?subj=downloadable-ads-shopping&tmpl=dn9&_x_ads_sub_channel=shopping&_p_rfs=1&_x_ns_prz_type=-1&_x_ns_sku_id={ID}&goods_id={ID}&sku_id={ID}&_x_gmc_account=5362938519&_x_login_type=Google&_p_jump_id=962&adg_ctx=a-a7937f52~c-df9607e9&locale_override=29~pt~BRL&_x_ns_gid={ID}&mrk_rec=1&_x_ads_channel=google&_bg_fs=1&_x_vst_scene=adg".replaceAll(/{ID}/g, productId)
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
33814: se (!q)
33815: se (!q.includes('temu'))
````

**Local:** [index.js:33812](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:33812>) até linha 33827.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'freetemu':
  try {
    if (!q) return reply('❌ Por favor, digite um link da Temu.');
    if (!q.includes('temu')) return reply('❌ Link inválido.');
    const KKMeMamaTemu = await temuScammer.convertTemuLink(q);
    await reply(
      `🎉 Aqui está o link do produto no evento como GRATUITO:\n\n` +
      `⚠️ Atenção: Nem todos os anúncios funcionam com esse método. Se não funcionar com este link, tente outro.\n\n` +
      `💡 Esse sistema foi criado por mim (Kim) e, até hoje, não vi ninguém oferecendo algo assim. Aproveite!\n\n` +
      `${KKMeMamaTemu}`
    );
  } catch (e) {
    await reply('❌ Ocorreu um erro inesperado 😢');
    console.error(e);
  }
  break;
````

### Funções vinculadas

- [convertTemuLink — start/dados/src/funcs/private/temuScammer.js:12](../funcoes/F00748.md)
- [extractProductId — start/dados/src/funcs/private/temuScammer.js:1](../funcoes/F00747.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.includes`, `console.error`


# C0611 — !cachedebug

---
**Comando(s):** `!cachedebug` / `!debugcache`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:33832 — `reply`:

````javascript
reply('🚫 Apenas o dono e subdonos podem usar este comando.')
````

Envio em index.js:33873 — `reply`:

````javascript
reply(msg)
````

Envio em index.js:33876 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao acessar o cache.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 33835:
````javascript
cacheFilePath = JID_LID_CACHE_FILE
````

Linha 33841:
````javascript
cacheData = { mappings: {}, version: 'N/A', lastUpdate: 'N/A' }
````

Linha 33844:
````javascript
cacheData = JSON.parse(fs.readFileSync(cacheFilePath, 'utf-8'))
````

Linha 33850:
````javascript
mappings = cacheData.mappings || {}
````

Linha 33851:
````javascript
entries = Object.entries(mappings)
````

Linha 33852:
````javascript
totalEntries = entries.length
````

Linha 33854:
````javascript
msg = '📊 *Cache JID→LID Debug*\n\n'
````

Linha 33855:
````javascript
msg += `📈 Total de entradas: ${totalEntries}\n`
````

Linha 33856:
````javascript
msg += `🕐 Última atualização: ${cacheData.lastUpdate || 'N/A'}\n`
````

Linha 33857:
````javascript
msg += `📦 Versão: ${cacheData.version || 'N/A'}\n\n`
````

Linha 33860:
````javascript
msg += '📋 *Últimas 10 entradas:*\n\n'
````

Linha 33863:
````javascript
jidShort = jid.substring(0, 15) + '...'
````

Linha 33864:
````javascript
lidShort = lid.substring(0, 20) + '...'
````

Linha 33865:
````javascript
msg += `${idx + 1}. JID: ${jidShort}\n   LID: ${lidShort}\n\n`
````

Linha 33868:
````javascript
msg += '⚠️ Cache vazio - nenhuma conversão JID→LID registrada ainda.\n'
````

Linha 33871:
````javascript
msg += `\n💾 Arquivo: ${cacheFilePath.split('/').slice(-2).join('/')}`
````



### Retorno de saveJidLidCache — [start/dados/src/utils/helpers.js:35](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:35>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(cacheFilePath, 'utf-8')
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
33832: se (!isOwnerOrSub)
33843: se (fs.existsSync(cacheFilePath))
33859: se (totalEntries > 0)
````

**Local:** [index.js:33829](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:33829>) até linha 33878.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'cachedebug':
  case 'debugcache':
  try {
    if (!isOwnerOrSub) return reply('🚫 Apenas o dono e subdonos podem usar este comando.');
    
    const { saveJidLidCache } = await import('./utils/helpers.js');
    const cacheFilePath = JID_LID_CACHE_FILE;
    
    // Força salvar o cache atual
    saveJidLidCache();
    
    // Lê o arquivo de cache
    let cacheData = { mappings: {}, version: 'N/A', lastUpdate: 'N/A' };
    try {
      if (fs.existsSync(cacheFilePath)) {
        cacheData = JSON.parse(fs.readFileSync(cacheFilePath, 'utf-8'));
      }
    } catch (e) {
      console.error('Erro ao ler cache:', e);
    }
    
    const mappings = cacheData.mappings || {};
    const entries = Object.entries(mappings);
    const totalEntries = entries.length;
    
    let msg = '📊 *Cache JID→LID Debug*\n\n';
    msg += `📈 Total de entradas: ${totalEntries}\n`;
    msg += `🕐 Última atualização: ${cacheData.lastUpdate || 'N/A'}\n`;
    msg += `📦 Versão: ${cacheData.version || 'N/A'}\n\n`;
    
    if (totalEntries > 0) {
      msg += '📋 *Últimas 10 entradas:*\n\n';
      const lastTen = entries.slice(-10);
      lastTen.forEach(([jid, lid], idx) => {
        const jidShort = jid.substring(0, 15) + '...';
        const lidShort = lid.substring(0, 20) + '...';
        msg += `${idx + 1}. JID: ${jidShort}\n   LID: ${lidShort}\n\n`;
      });
    } else {
      msg += '⚠️ Cache vazio - nenhuma conversão JID→LID registrada ainda.\n';
    }
    
    msg += `\n💾 Arquivo: ${cacheFilePath.split('/').slice(-2).join('/')}`;
    
    await reply(msg);
  } catch (e) {
    console.error('Erro no cachedebug:', e);
    await reply('❌ Ocorreu um erro ao acessar o cache.');
  }
  break;
````

### Funções vinculadas

- [saveJidLidCache — start/dados/src/utils/helpers.js:35](../funcoes/F01371.md)
- [doSave — start/dados/src/utils/helpers.js:43](../funcoes/F01372.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `console.error`, `Object.entries`, `entries.slice`, `lastTen.forEach`, `jid.substring`, `lid.substring`, `cacheFilePath.split('/').slice(-2).join`, `cacheFilePath.split('/').slice`, `cacheFilePath.split`


# C0612 — !horarios

---
**Comando(s):** `!horarios` / `!horariopagante` / `!sinais`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:33971 — `reply`:

````javascript
reply(responseText)
````

Envio em index.js:33974 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao gerar os horários pagantes.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 33884:
````javascript
now = new Date()
````

Linha 33885:
````javascript
brasiliaTime = new Date(now.getTime() - (3 * 60 * 60 * 1000))
````

Linha 33886:
````javascript
currentHour = String(brasiliaTime.getHours()).padStart(2, '0')
````

Linha 33887:
````javascript
currentMinute = String(brasiliaTime.getMinutes()).padStart(2, '0')
````

Linha 33911:
````javascript
responseText = `🎰✨ *HORÁRIOS PAGANTES* ✨🎰\n\n`
````

Linha 33912:
````javascript
responseText += `┏━━━━━━━━━━━━━━━━━━━━━━━━┓\n`
````

Linha 33913:
````javascript
responseText += `┃  ⏰ *Horário (BR):* ${currentHour}:${currentMinute}  ┃\n`
````

Linha 33914:
````javascript
responseText += `┃  📅 *Data:* ${brasiliaTime.toLocaleDateString('pt-BR')}     ┃\n`
````

Linha 33915:
````javascript
responseText += `┗━━━━━━━━━━━━━━━━━━━━━━━━┛\n\n`
````

Linha 33926:
````javascript
responseText += `╭─────────────────────────╮\n`
````

Linha 33927:
````javascript
responseText += `│ ${game.emoji} *${game.name}*\n`
````

Linha 33929:
````javascript
nextTimes = []
````

Linha 33953:
````javascript
responseText += `│ 🕐 ${nextTimes.slice(0, 3).join(' • ')}\n`
````

Linha 33954:
````javascript
responseText += `╰─────────────────────────╯\n\n`
````

Linha 33957:
````javascript
responseText += `┏━━━━━━━━━━━━━━━━━━━━━━━━┓\n`
````

Linha 33958:
````javascript
responseText += `┃      ⚠️ *IMPORTANTE* ⚠️      ┃\n`
````

Linha 33959:
````javascript
responseText += `┗━━━━━━━━━━━━━━━━━━━━━━━━┛\n\n`
````

Linha 33960:
````javascript
responseText += `🔞 *Conteúdo para maiores de 18 anos*\n`
````

Linha 33961:
````javascript
responseText += `📊 Estes são horários estimados\n`
````

Linha 33962:
````javascript
responseText += `🎯 Jogue com responsabilidade\n`
````

Linha 33963:
````javascript
responseText += `💰 Nunca aposte mais do que pode perder\n`
````

Linha 33964:
````javascript
responseText += `🆘 Procure ajuda se tiver vício em jogos\n`
````

Linha 33965:
````javascript
responseText += `⚖️ Apostas podem causar dependência\n\n`
````

Linha 33966:
````javascript
responseText += `┏━━━━━━━━━━━━━━━━━━━━━━━━┓\n`
````

Linha 33967:
````javascript
responseText += `┃  🍀 *BOA SORTE E JOGUE*    ┃\n`
````

Linha 33968:
````javascript
responseText += `┃     *CONSCIENTEMENTE!* 🍀  ┃\n`
````

Linha 33969:
````javascript
responseText += `┗━━━━━━━━━━━━━━━━━━━━━━━━┛`
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
33921: se (adjustedMinute < 0)
33922: se (adjustedMinute >= 60)
33936: se (minuteInt <= currentMinuteInt)
33942: se (nextTimes.length >= 3)
33949: se (nextTimes.length >= 3)
````

**Local:** [index.js:33880](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:33880>) até linha 33976.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'horarios':
  case 'horariopagante':
  case 'sinais':
    try {
      const now = new Date();
      const brasiliaTime = new Date(now.getTime() - (3 * 60 * 60 * 1000));
      const currentHour = String(brasiliaTime.getHours()).padStart(2, '0');
      const currentMinute = String(brasiliaTime.getMinutes()).padStart(2, '0');
      
      const games = [
        { name: 'Fortune Tiger 🐯', emoji: '🐯', baseMinutes: [5, 15, 25, 35, 45, 55] },
        { name: 'Fortune Mouse 🐭', emoji: '🐭', baseMinutes: [8, 18, 28, 38, 48, 58] },
        { name: 'Double Fortune 💰', emoji: '💰', baseMinutes: [3, 13, 23, 33, 43, 53] },
        { name: 'Fortune Rabbit 🐰', emoji: '🐰', baseMinutes: [7, 17, 27, 37, 47, 57] },
        { name: 'Fortune Ox 🐂', emoji: '🐂', baseMinutes: [2, 12, 22, 32, 42, 52] },
        { name: 'Wild Cash x9000 💸', emoji: '💸', baseMinutes: [4, 14, 24, 34, 44, 54] },
        { name: 'Mines ⛏️', emoji: '⛏️', baseMinutes: [6, 16, 26, 36, 46, 56] },
        { name: 'Aviator ✈️', emoji: '✈️', baseMinutes: [9, 19, 29, 39, 49, 59] },
        { name: 'Dragon Luck 🐲', emoji: '🐲', baseMinutes: [1, 11, 21, 31, 41, 51] },
        { name: 'Ganesha Gold 🕉️', emoji: '🕉️', baseMinutes: [10, 20, 30, 40, 50, 0] },
        { name: 'Bikini Paradise 👙', emoji: '👙', baseMinutes: [14, 24, 34, 44, 54, 4] },
        { name: 'Muay Thai Champion 🥊', emoji: '🥊', baseMinutes: [11, 21, 31, 41, 51, 1] },
        { name: 'Circus Delight 🎪', emoji: '🎪', baseMinutes: [13, 23, 33, 43, 53, 3] },
        { name: 'Piggy Gold 🐷', emoji: '🐷', baseMinutes: [16, 26, 36, 46, 56, 6] },
        { name: 'Midas Fortune 👑', emoji: '👑', baseMinutes: [12, 22, 32, 42, 52, 2] },
        { name: 'Sun & Moon ☀️🌙', emoji: '🌙', baseMinutes: [15, 25, 35, 45, 55, 5] },
        { name: 'Wild Bandito 🤠', emoji: '🤠', baseMinutes: [17, 27, 37, 47, 57, 7] },
        { name: 'Fortune Dragon 🐉', emoji: '🐉', baseMinutes: [19, 29, 39, 49, 59, 9] },
        { name: 'Cash Patrol 🚔', emoji: '🚔', baseMinutes: [18, 28, 38, 48, 58, 8] }
      ];

      let responseText = `🎰✨ *HORÁRIOS PAGANTES* ✨🎰\n\n`;
      responseText += `┏━━━━━━━━━━━━━━━━━━━━━━━━┓\n`;
      responseText += `┃  ⏰ *Horário (BR):* ${currentHour}:${currentMinute}  ┃\n`;
      responseText += `┃  📅 *Data:* ${brasiliaTime.toLocaleDateString('pt-BR')}     ┃\n`;
      responseText += `┗━━━━━━━━━━━━━━━━━━━━━━━━┛\n\n`;

      games.forEach(game => {
        const gameMinutes = game.baseMinutes.map(minute => {
          const variation = Math.floor(Math.random() * 7) - 3;
          let adjustedMinute = minute + variation;
          if (adjustedMinute < 0) adjustedMinute += 60;
          if (adjustedMinute >= 60) adjustedMinute -= 60;
          return String(adjustedMinute).padStart(2, '0');
        }).sort((a, b) => parseInt(a) - parseInt(b));

        responseText += `╭─────────────────────────╮\n`;
        responseText += `│ ${game.emoji} *${game.name}*\n`;
        
        const nextTimes = [];
        const currentMinuteInt = parseInt(currentMinute);
        
        for (let minute of gameMinutes) {
          const minuteInt = parseInt(minute);
          let hour = parseInt(currentHour);
          
          if (minuteInt <= currentMinuteInt) {
            hour = (hour + 1) % 24;
          }
          
          nextTimes.push(`${String(hour).padStart(2, '0')}:${minute}`);
          
          if (nextTimes.length >= 3) break;
        }
        
        while (nextTimes.length < 3) {
          for (let minute of gameMinutes) {
            let hour = (parseInt(currentHour) + Math.ceil(nextTimes.length / gameMinutes.length) + 1) % 24;
            nextTimes.push(`${String(hour).padStart(2, '0')}:${minute}`);
            if (nextTimes.length >= 3) break;
          }
        }

        responseText += `│ 🕐 ${nextTimes.slice(0, 3).join(' • ')}\n`;
        responseText += `╰─────────────────────────╯\n\n`;
      });

      responseText += `┏━━━━━━━━━━━━━━━━━━━━━━━━┓\n`;
      responseText += `┃      ⚠️ *IMPORTANTE* ⚠️      ┃\n`;
      responseText += `┗━━━━━━━━━━━━━━━━━━━━━━━━┛\n\n`;
      responseText += `🔞 *Conteúdo para maiores de 18 anos*\n`;
      responseText += `📊 Estes são horários estimados\n`;
      responseText += `🎯 Jogue com responsabilidade\n`;
      responseText += `💰 Nunca aposte mais do que pode perder\n`;
      responseText += `🆘 Procure ajuda se tiver vício em jogos\n`;
      responseText += `⚖️ Apostas podem causar dependência\n\n`;
      responseText += `┏━━━━━━━━━━━━━━━━━━━━━━━━┓\n`;
      responseText += `┃  🍀 *BOA SORTE E JOGUE*    ┃\n`;
      responseText += `┃     *CONSCIENTEMENTE!* 🍀  ┃\n`;
      responseText += `┗━━━━━━━━━━━━━━━━━━━━━━━━┛`;

      await reply(responseText);
    } catch (e) {
      console.error('Erro no comando horarios:', e);
      await reply('❌ Ocorreu um erro ao gerar os horários pagantes.');
    }
    break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`now.getTime`, `String(brasiliaTime.getHours()).padStart`, `String`, `brasiliaTime.getHours`, `String(brasiliaTime.getMinutes()).padStart`, `brasiliaTime.getMinutes`, `brasiliaTime.toLocaleDateString`, `games.forEach`, `game.baseMinutes.map(minute => {
          const variation = Math.floor(Math.random() * 7) - 3;
          let adjustedMinute = minute + variation;
          if (adjustedMinute < 0) adjustedMinute += 60;
          if (adjustedMinute >= 60) adjustedMinute -= 60;
          return String(adjustedMinute).padStart(2, '0');
        }).sort`, `game.baseMinutes.map`, `Math.floor`, `Math.random`, `String(adjustedMinute).padStart`, `parseInt`, `nextTimes.push`, `String(hour).padStart`, `Math.ceil`, `nextTimes.slice(0, 3).join`, `nextTimes.slice`, `console.error`


# C0613 — !autohorarios

---
**Comando(s):** `!autohorarios`

**Permissão:** Condicional — Jogador / Admin do grupo / Somente dono.

Há barreiras condicionais. As condições literais abaixo, incluindo subações, são a autoridade; não são equivalentes a uma única permissão.

**Resposta:**

Envio em index.js:33979 — `reply`:

````javascript
reply('⚠️ Este comando é apenas para administradores!')
````

Envio em index.js:34004 — `reply`:

````javascript
reply(helpText)
````

Envio em index.js:34030 — `reply`:

````javascript
reply('✅ *Auto horários ativado!*\n\n📤 Os horários pagantes serão enviados automaticamente a cada hora.\n\n⚡ O primeiro envio será na próxima hora cheia.')
````

Envio em index.js:34036 — `reply`:

````javascript
reply('🔴 *Auto horários desativado!*\n\n📴 Os envios automáticos foram interrompidos.')
````

Envio em index.js:34052 — `reply`:

````javascript
reply(statusResponse)
````

Envio em index.js:34061 — `reply`:

````javascript
reply('🗑️ *Link removido!*\n\n📝 Os horários automáticos não incluirão mais link de apostas.')
````

Envio em index.js:34065 — `reply`:

````javascript
reply(`✅ *Link configurado!*\n\n🔗 *URL:* ${linkUrl}\n\n📝 Este link será incluído nos horários automáticos.`)
````

Envio em index.js:34072 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao configurar os horários automáticos.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 33985:
````javascript
helpText = `┏━━━━━━━━━━━━━━━━━━━━━━━━┓\n` +
                        `┃   🤖 *AUTO HORÁRIOS*     ┃\n` +
                        `┗━━━━━━━━━━━━━━━━━━━━━━━━┛\n\n` +
                        `📋 *Comandos disponíveis:*\n\n` +
                        `🟢 \`${prefix}autohorarios on\`\n` +
                        `   ▸ Liga o envio automático\n\n` +
                        `🔴 \`${prefix}autohorarios off\`\n` +
                        `   ▸ Desliga o envio automático\n\n` +
                        `📊 \`${prefix}autohorarios status\`\n` +
                        `   ▸ Verifica status atual\n\n` +
                        `🔗 \`${prefix}autohorarios link [URL]\`\n` +
                        `   ▸ Define link de apostas\n` +
                        `   ▸ Sem URL remove o link\n\n` +
                        `⏰ *Funcionamento:*\n` +
                        `• Envia horários a cada hora\n` +
                        `• Apenas em grupos\n` +
                        `• Inclui link se configurado\n\n` +
                        `🔒 *Restrito a administradores*`
````

Linha 34008:
````javascript
autoSchedules = {}
````

Linha 34009:
````javascript
autoSchedulesPath = './dados/database/autohorarios.json'
````

Linha 34012:
````javascript
autoSchedules = JSON.parse(fs.readFileSync(autoSchedulesPath, 'utf8'))
````

Linha 34015:
````javascript
autoSchedules = {}
````

Linha 34040:
````javascript
config = autoSchedules[from]
````

Linha 34041:
````javascript
statusEmoji = config.enabled ? '🟢' : '🔴'
````

Linha 34042:
````javascript
statusText = config.enabled ? 'ATIVO' : 'INATIVO'
````

Linha 34043:
````javascript
linkStatus = config.link ? `🔗 ${config.link}` : '🚫 Nenhum link configurado'
````

Linha 34045:
````javascript
statusResponse = `┏━━━━━━━━━━━━━━━━━━━━━━━━┓\n` +
                               `┃   📊 *STATUS AUTO HORÁRIOS*  ┃\n` +
                               `┗━━━━━━━━━━━━━━━━━━━━━━━━┛\n\n` +
                               `${statusEmoji} *Status:* ${statusText}\n\n` +
                               `🔗 *Link:*\n${linkStatus}\n\n` +
                               `⏰ *Próximo envio:*\n${config.enabled ? 'Na próxima hora cheia' : 'Desativado'}`
````

Linha 34056:
````javascript
linkUrl = args.slice(1).join(' ').trim()
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(autoSchedulesPath, 'utf8')
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
33979: se (!isOwner && !isAdmins && !isGroupAdmins)
33984: se (!action || (action !== 'on' && action !== 'off' && action !== 'status' && action !== 'link'))
34011: se (fs.existsSync(autoSchedulesPath))
34018: se (!autoSchedules[from])
34058: se (!linkUrl)
````
Barreiras locais de papel/contexto:

index.js:33979
````javascript
if (!isOwner && !isAdmins && !isGroupAdmins) return reply('⚠️ Este comando é apenas para administradores!');
````
Seletores internos (não confundir um estado interno com um comando digitável):

````javascript
[
  {
    "expression": "action",
    "line": 34026,
    "cases": [
      "'on'",
      "'off'",
      "'status'",
      "'link'"
    ]
  }
]
````

**Local:** [index.js:33978](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:33978>) até linha 34074.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'autohorarios':
    if (!isOwner && !isAdmins && !isGroupAdmins) return reply('⚠️ Este comando é apenas para administradores!');
    
    try {
      const action = args[0]?.toLowerCase();
      
      if (!action || (action !== 'on' && action !== 'off' && action !== 'status' && action !== 'link')) {
        const helpText = `┏━━━━━━━━━━━━━━━━━━━━━━━━┓\n` +
                        `┃   🤖 *AUTO HORÁRIOS*     ┃\n` +
                        `┗━━━━━━━━━━━━━━━━━━━━━━━━┛\n\n` +
                        `📋 *Comandos disponíveis:*\n\n` +
                        `🟢 \`${prefix}autohorarios on\`\n` +
                        `   ▸ Liga o envio automático\n\n` +
                        `🔴 \`${prefix}autohorarios off\`\n` +
                        `   ▸ Desliga o envio automático\n\n` +
                        `📊 \`${prefix}autohorarios status\`\n` +
                        `   ▸ Verifica status atual\n\n` +
                        `🔗 \`${prefix}autohorarios link [URL]\`\n` +
                        `   ▸ Define link de apostas\n` +
                        `   ▸ Sem URL remove o link\n\n` +
                        `⏰ *Funcionamento:*\n` +
                        `• Envia horários a cada hora\n` +
                        `• Apenas em grupos\n` +
                        `• Inclui link se configurado\n\n` +
                        `🔒 *Restrito a administradores*`;
        
        await reply(helpText);
        break;
      }
      
      let autoSchedules = {};
      const autoSchedulesPath = './dados/database/autohorarios.json';
      try {
        if (fs.existsSync(autoSchedulesPath)) {
          autoSchedules = JSON.parse(fs.readFileSync(autoSchedulesPath, 'utf8'));
        }
      } catch (e) {
        autoSchedules = {};
      }
      
      if (!autoSchedules[from]) {
        autoSchedules[from] = {
          enabled: false,
          link: null,
          lastSent: 0
        };
      }
      
      switch (action) {
        case 'on':
          autoSchedules[from].enabled = true;
          fs.writeFileSync(autoSchedulesPath, JSON.stringify(autoSchedules, null, 2));
          await reply('✅ *Auto horários ativado!*\n\n📤 Os horários pagantes serão enviados automaticamente a cada hora.\n\n⚡ O primeiro envio será na próxima hora cheia.');
          break;
          
        case 'off':
          autoSchedules[from].enabled = false;
          fs.writeFileSync(autoSchedulesPath, JSON.stringify(autoSchedules, null, 2));
          await reply('🔴 *Auto horários desativado!*\n\n📴 Os envios automáticos foram interrompidos.');
          break;
          
        case 'status':
          const config = autoSchedules[from];
          const statusEmoji = config.enabled ? '🟢' : '🔴';
          const statusText = config.enabled ? 'ATIVO' : 'INATIVO';
          const linkStatus = config.link ? `🔗 ${config.link}` : '🚫 Nenhum link configurado';
          
          const statusResponse = `┏━━━━━━━━━━━━━━━━━━━━━━━━┓\n` +
                               `┃   📊 *STATUS AUTO HORÁRIOS*  ┃\n` +
                               `┗━━━━━━━━━━━━━━━━━━━━━━━━┛\n\n` +
                               `${statusEmoji} *Status:* ${statusText}\n\n` +
                               `🔗 *Link:*\n${linkStatus}\n\n` +
                               `⏰ *Próximo envio:*\n${config.enabled ? 'Na próxima hora cheia' : 'Desativado'}`;
          
          await reply(statusResponse);
          break;
          
        case 'link':
          const linkUrl = args.slice(1).join(' ').trim();
          
          if (!linkUrl) {
            autoSchedules[from].link = null;
            fs.writeFileSync(autoSchedulesPath, JSON.stringify(autoSchedules, null, 2));
            await reply('🗑️ *Link removido!*\n\n📝 Os horários automáticos não incluirão mais link de apostas.');
          } else {
            autoSchedules[from].link = linkUrl;
            fs.writeFileSync(autoSchedulesPath, JSON.stringify(autoSchedules, null, 2));
            await reply(`✅ *Link configurado!*\n\n🔗 *URL:* ${linkUrl}\n\n📝 Este link será incluído nos horários automáticos.`);
          }
          break;
      }
      
    } catch (e) {
      console.error('Erro no comando autohorarios:', e);
      await reply('❌ Ocorreu um erro ao configurar os horários automáticos.');
    }
    break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args[0]?.toLowerCase`, `fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `fs.writeFileSync`, `JSON.stringify`, `args.slice(1).join(' ').trim`, `args.slice(1).join`, `args.slice`, `console.error`


# C0614 — !rentalstats

---
**Comando(s):** `!rentalstats`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````


**Resposta:**

Envio em index.js:34078 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:34079 — `reply`:

````javascript
reply('❌ Sistema de gerenciamento de expiração de aluguel não está ativo.')
````

Envio em index.js:34112 — `reply`:

````javascript
reply(message)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 34081:
````javascript
stats = rentalExpirationManager.getStats()
````

Linha 34082:
````javascript
message = `
📊 **Estatísticas do Sistema de Expiração de Aluguel** 📊

⏰ **Status do Sistema:**
• Ativo: ${stats.isRunning ? '✅ Sim' : '❌ Não'}
• Última verificação: ${stats.lastCheckTime ? new Date(stats.lastCheckTime).toLocaleString('pt-BR') : 'Nunca'}

📈 **Estatísticas Gerais:**
• Total de verificações: ${stats.totalChecks}
• Avisos enviados: ${stats.warningsSent}
• Avisos finais enviados: ${stats.finalWarningsSent}
• Aluguéis expirados processados: ${stats.expiredProcessed}
• Erros: ${stats.errors}

⚙️ **Configurações:**
• Intervalo de verificação: ${stats.config.checkInterval}
• Dias para aviso: ${stats.config.warningDays}
• Dias para aviso final: ${stats.config.finalWarningDays}
• Limpeza automática: ${stats.config.enableAutoCleanup ? '✅ Ativada' : '❌ Desativada'}
• Notificações: ${stats.config.enableNotifications ? '✅ Ativadas' : '❌ Desativadas'}

📝 **Arquivo de Log:**
• Local: ${stats.config.logFile}

🔧 **Comandos Disponíveis:**
• ${prefix}rentalstats - Ver estatísticas
• ${prefix}rentaltest - Testar sistema manualmente
• ${prefix}rentalconfig - Configurar sistema
• ${prefix}rentalclean - Limpar logs antigos`
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
34078: se (!isOwner)
34079: se (!rentalExpirationManager)
````
Barreiras locais de papel/contexto:

index.js:34078
````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````

**Local:** [index.js:34077](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:34077>) até linha 34113.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'rentalstats':
        if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
        if (!rentalExpirationManager) return reply('❌ Sistema de gerenciamento de expiração de aluguel não está ativo.');
        
        const stats = rentalExpirationManager.getStats();
        const message = `
📊 **Estatísticas do Sistema de Expiração de Aluguel** 📊

⏰ **Status do Sistema:**
• Ativo: ${stats.isRunning ? '✅ Sim' : '❌ Não'}
• Última verificação: ${stats.lastCheckTime ? new Date(stats.lastCheckTime).toLocaleString('pt-BR') : 'Nunca'}

📈 **Estatísticas Gerais:**
• Total de verificações: ${stats.totalChecks}
• Avisos enviados: ${stats.warningsSent}
• Avisos finais enviados: ${stats.finalWarningsSent}
• Aluguéis expirados processados: ${stats.expiredProcessed}
• Erros: ${stats.errors}

⚙️ **Configurações:**
• Intervalo de verificação: ${stats.config.checkInterval}
• Dias para aviso: ${stats.config.warningDays}
• Dias para aviso final: ${stats.config.finalWarningDays}
• Limpeza automática: ${stats.config.enableAutoCleanup ? '✅ Ativada' : '❌ Desativada'}
• Notificações: ${stats.config.enableNotifications ? '✅ Ativadas' : '❌ Desativadas'}

📝 **Arquivo de Log:**
• Local: ${stats.config.logFile}

🔧 **Comandos Disponíveis:**
• ${prefix}rentalstats - Ver estatísticas
• ${prefix}rentaltest - Testar sistema manualmente
• ${prefix}rentalconfig - Configurar sistema
• ${prefix}rentalclean - Limpar logs antigos`;
        
        await reply(message);
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`rentalExpirationManager.getStats`, `new Date(stats.lastCheckTime).toLocaleString`


# C0615 — !rentaltest

---
**Comando(s):** `!rentaltest` / `!checaraluguel` / `!verificaraluguel` / `!mapearaluguel` / `!testaraluguel`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````


**Resposta:**

Envio em index.js:34120 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:34121 — `reply`:

````javascript
reply('❌ Sistema de gerenciamento de expiração de aluguel não está ativo.')
````

Envio em index.js:34123 — `reply`:

````javascript
reply('🔄 Iniciando teste manual do sistema de expiração de aluguel...')
````

Envio em index.js:34127 — `reply`:

````javascript
reply('✅ Teste concluído com sucesso! Verifique as estatísticas para mais detalhes.')
````

Envio em index.js:34130 — `reply`:

````javascript
reply(`❌ Ocorreu um erro durante o teste: ${error.message}`)
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
34120: se (!isOwner)
34121: se (!rentalExpirationManager)
````
Barreiras locais de papel/contexto:

index.js:34120
````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````

**Local:** [index.js:34115](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:34115>) até linha 34132.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'rentaltest':
      case 'checaraluguel':
      case 'verificaraluguel':
      case 'mapearaluguel':
      case 'testaraluguel':
        if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
        if (!rentalExpirationManager) return reply('❌ Sistema de gerenciamento de expiração de aluguel não está ativo.');
        
        await reply('🔄 Iniciando teste manual do sistema de expiração de aluguel...');
        
        try {
          await rentalExpirationManager.checkExpiredRentals();
          await reply('✅ Teste concluído com sucesso! Verifique as estatísticas para mais detalhes.');
        } catch (error) {
          console.error('❌ Error during rental test:', error);
          await reply(`❌ Ocorreu um erro durante o teste: ${error.message}`);
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`rentalExpirationManager.checkExpiredRentals`, `console.error`


# C0616 — !rentalconfig

---
**Comando(s):** `!rentalconfig`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````


**Resposta:**

Envio em index.js:34135 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:34136 — `reply`:

````javascript
reply(`Uso: ${prefix}rentalconfig <opção> <valor>\n\nOpções disponíveis:\n• interval <cron-expression>\n• warning <dias>\n• final <dias>\n• cleanup <horas>\n• notifications <on|off>\n• autocleanup <on|off>\n\nExemplo: ${prefix}rentalconfig warning 7`)
````

Envio em index.js:34140 — `reply`:

````javascript
reply('❌ Sistema de gerenciamento de expiração de aluguel não está ativo.')
````

Envio em index.js:34146 — `reply`:

````javascript
reply(`✅ Intervalo de verificação atualizado para: ${value}`)
````

Envio em index.js:34151 — `reply`:

````javascript
reply(`✅ Dias para aviso inicial atualizados para: ${value}`)
````

Envio em index.js:34156 — `reply`:

````javascript
reply(`✅ Dias para aviso final atualizados para: ${value}`)
````

Envio em index.js:34161 — `reply`:

````javascript
reply(`✅ Atraso para limpeza automática atualizado para: ${value} horas`)
````

Envio em index.js:34166 — `reply`:

````javascript
reply(`✅ Notificações ${rentalExpirationManager.config.enableNotifications ? 'ativadas' : 'desativadas'}`)
````

Envio em index.js:34171 — `reply`:

````javascript
reply(`✅ Limpeza automática ${rentalExpirationManager.config.enableAutoCleanup ? 'ativada' : 'desativada'}`)
````

Envio em index.js:34175 — `reply`:

````javascript
reply(`❌ Opção inválida: ${option}\nUse ${prefix}rentalconfig para ver as opções disponíveis.`)
````

Envio em index.js:34179 — `reply`:

````javascript
reply(`❌ Ocorreu um erro ao atualizar a configuração: ${error.message}`)
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
34135: se (!isOwner)
34136: se (!q)
34140: se (!rentalExpirationManager)
````
Barreiras locais de papel/contexto:

index.js:34135
````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````
Seletores internos (não confundir um estado interno com um comando digitável):

````javascript
[
  {
    "expression": "option",
    "line": 34143,
    "cases": [
      "'interval'",
      "'warning'",
      "'final'",
      "'cleanup'",
      "'notifications'",
      "'autocleanup'",
      "default"
    ]
  }
]
````

**Local:** [index.js:34134](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:34134>) até linha 34181.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'rentalconfig':
        if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
        if (!q) return reply(`Uso: ${prefix}rentalconfig <opção> <valor>\n\nOpções disponíveis:\n• interval <cron-expression>\n• warning <dias>\n• final <dias>\n• cleanup <horas>\n• notifications <on|off>\n• autocleanup <on|off>\n\nExemplo: ${prefix}rentalconfig warning 7`);
        
        const [option, value] = q.split(' ', 2);
        
        if (!rentalExpirationManager) return reply('❌ Sistema de gerenciamento de expiração de aluguel não está ativo.');
        
        try {
          switch (option) {
            case 'interval':
              rentalExpirationManager.config.checkInterval = value;
              await reply(`✅ Intervalo de verificação atualizado para: ${value}`);
              break;
              
            case 'warning':
              rentalExpirationManager.config.warningDays = parseInt(value);
              await reply(`✅ Dias para aviso inicial atualizados para: ${value}`);
              break;
              
            case 'final':
              rentalExpirationManager.config.finalWarningDays = parseInt(value);
              await reply(`✅ Dias para aviso final atualizados para: ${value}`);
              break;
              
            case 'cleanup':
              rentalExpirationManager.config.cleanupDelayHours = parseInt(value);
              await reply(`✅ Atraso para limpeza automática atualizado para: ${value} horas`);
              break;
              
            case 'notifications':
              rentalExpirationManager.config.enableNotifications = value.toLowerCase() === 'on';
              await reply(`✅ Notificações ${rentalExpirationManager.config.enableNotifications ? 'ativadas' : 'desativadas'}`);
              break;
              
            case 'autocleanup':
              rentalExpirationManager.config.enableAutoCleanup = value.toLowerCase() === 'on';
              await reply(`✅ Limpeza automática ${rentalExpirationManager.config.enableAutoCleanup ? 'ativada' : 'desativada'}`);
              break;
              
            default:
              await reply(`❌ Opção inválida: ${option}\nUse ${prefix}rentalconfig para ver as opções disponíveis.`);
          }
        } catch (error) {
          console.error('❌ Error updating rental config:', error);
          await reply(`❌ Ocorreu um erro ao atualizar a configuração: ${error.message}`);
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.split`, `parseInt`, `value.toLowerCase`, `console.error`


# C0617 — !rentalclean

---
**Comando(s):** `!rentalclean`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````


**Resposta:**

Envio em index.js:34184 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:34185 — `reply`:

````javascript
reply('❌ Sistema de gerenciamento de expiração de aluguel não está ativo.')
````

Envio em index.js:34190 — `reply`:

````javascript
reply(`✅ Estatísticas resetadas com sucesso!\n\nAntes:\n• Verificações: ${statsBefore.totalChecks}\n• Avisos: ${statsBefore.warningsSent}\n• Erros: ${statsBefore.errors}\n\nDepois:\n• Verificações: 0\n• Avisos: 0\n• Erros: 0`)
````

Envio em index.js:34193 — `reply`:

````javascript
reply(`❌ Ocorreu um erro ao limpar as estatísticas: ${error.message}`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 34188:
````javascript
statsBefore = rentalExpirationManager.getStats()
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
34184: se (!isOwner)
34185: se (!rentalExpirationManager)
````
Barreiras locais de papel/contexto:

index.js:34184
````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````

**Local:** [index.js:34183](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:34183>) até linha 34195.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'rentalclean':
        if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
        if (!rentalExpirationManager) return reply('❌ Sistema de gerenciamento de expiração de aluguel não está ativo.');
        
        try {
          const statsBefore = rentalExpirationManager.getStats();
          await rentalExpirationManager.resetStats();
          await reply(`✅ Estatísticas resetadas com sucesso!\n\nAntes:\n• Verificações: ${statsBefore.totalChecks}\n• Avisos: ${statsBefore.warningsSent}\n• Erros: ${statsBefore.errors}\n\nDepois:\n• Verificações: 0\n• Avisos: 0\n• Erros: 0`);
        } catch (error) {
          console.error('❌ Error cleaning rental stats:', error);
          await reply(`❌ Ocorreu um erro ao limpar as estatísticas: ${error.message}`);
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`rentalExpirationManager.getStats`, `rentalExpirationManager.resetStats`, `console.error`


# C0618 — !pokemon

---
**Comando(s):** `!pokemon` / `!pk` / `!pkperfil` / `!perfilpk` / `!pkpokemon` / `!pkpk` / `!pkpkperfil` / `!pkperfilpk` / `!pk pokemon` / `!pokemon pokemon` / `!pk pkpokemon` / `!pokemon pkpokemon` / `!pk pk` / `!pokemon pk` / `!pk pkpk` / `!pokemon pkpk` / `!pk perfil` / `!pokemon perfil` / `!pk pkperfil` / `!pokemon pkperfil` / `!pk pkpkperfil` / `!pokemon pkpkperfil` / `!pk perfilpk` / `!pokemon perfilpk` / `!pk pkperfilpk` / `!pokemon pkperfilpk`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdProfile — [start/dados/src/funcs/pokemon/commands/handler.js:698](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:698>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:726 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
      sock, msg.key.remoteJid,
      '⚙️ EDITAR PERFIL',
      `Escolha o que deseja alterar no seu perfil de treinador nos botões abaixo:\n\n• *Nick:* ${prefix}pk editar nick [novo_nick]\n• *Foto:* Marque uma imagem e envie ${prefix}pk editar foto`,
      'Perfil de Treinador',
      buttons, msg
    )
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:818 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'MMORPG Pokémon', buttons, msg, imgBuffer)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:820 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'MMORPG Pokémon', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 710:
````javascript
editRows = [
      { title: '✏️ Alterar Nickname', description: 'Definir um novo nome de treinador', id: `${prefix}pk editar nick` },
      { title: '🖼️ Alterar Foto de Perfil', description: 'Definir foto de perfil (marcando imagem)', id: `${prefix}pk editar foto` }
    ]
````

Linha 714:
````javascript
buttons = [
      {
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '⚙️ EDITAR PERFIL DO TREINADOR',
          sections: [{ title: 'Opções de Personalização', rows: editRows }]
        })
      },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '✏️ EDITAR NICK', id: `${prefix}pk editar nick` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🖼️ EDITAR FOTO', id: `${prefix}pk editar foto` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 VER PERFIL', id: `${prefix}pk perfil` }) }
    ]
````

Linha 751:
````javascript
mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0] ||
                    msg.message?.extendedTextMessage?.contextInfo?.participant
````

Linha 754:
````javascript
targetId = (mentioned && mentioned.includes('@')) ? mentioned : userId
````

Linha 755:
````javascript
isSelf = targetId === userId
````

Linha 757:
````javascript
trainer = getOrCreateTrainer(targetId, groupId)
````

Linha 758:
````javascript
party = getParty(targetId, groupId)
````

Linha 759:
````javascript
leadPokemon = party[0]
````

Linha 760:
````javascript
trainerName = trainer?.name || targetId.split('@')[0]
````

Linha 761:
````javascript
likesCount = getProfileLikesCount(targetId)
````

Linha 762:
````javascript
pokedexCount = getPokedexCount(targetId)
````

Linha 764:
````javascript
text = isSelf ? `🎮 *_\`PERFIL DO TREINADOR\`_* 🎮\n\n` : `🎮 *_\`PERFIL DE ${trainerName.toUpperCase()}\`_* 🎮\n\n`
````

Linha 765:
````javascript
text += `👤 *${trainerName}*\n`
````

Linha 766:
````javascript
text += `👑 *CAMPEÃO POKÉMON*\n`
````

Linha 767:
````javascript
text += `⭐ Nível: *${trainer.level}* | XP: ${trainer.exp}\n`
````

Linha 768:
````javascript
text += `💰 PokéCoins: *${(trainer.pokecoins || 0).toLocaleString()}*\n`
````

Linha 769:
````javascript
text += `🔥 Streak: *${trainer.streak_count || 0} dias*\n`
````

Linha 770:
````javascript
text += `❤️ Curtidas: *${likesCount}*\n\n`
````

Linha 772:
````javascript
text += `📊 *Estatísticas:*\n`
````

Linha 773:
````javascript
text += `• 🎯 Capturas: ${trainer.total_catches || 0}\n`
````

Linha 774:
````javascript
text += `• ✨ Shinies: ${trainer.total_shinies || 0}\n`
````

Linha 775:
````javascript
text += `• ⭐ Lendários: ${trainer.total_legendaries || 0}\n`
````

Linha 776:
````javascript
text += `• ⚔️ Batalhas: ${trainer.total_battles || 0} (${trainer.battles_won || 0}V)\n`
````

Linha 777:
````javascript
text += `• 🏅 Badges: ${(trainer.badges || []).length}/8\n`
````

Linha 778:
````javascript
text += `• 📖 Pokédex: ${pokedexCount} espécies\n\n`
````

Linha 781:
````javascript
text += `🏆 *Pokémon Principal:*\n`
````

Linha 782:
````javascript
text += `${RARITY_EMOJI[leadPokemon.rarity] || '⚪'} *${formatPokemonName(leadPokemon.species_name)}* ${leadPokemon.is_shiny ? '✨' : ''}\n`
````

Linha 783:
````javascript
text += `Nv.${leadPokemon.level} | HP: ${leadPokemon.current_hp}/${leadPokemon.stat_hp}\n\n`
````

Linha 786:
````javascript
profileRows = [
    { title: '✏️ Alterar Nickname', description: 'Definir novo nome de treinador', id: `${prefix}pk editar nick` },
    { title: '🖼️ Alterar Foto de Perfil', description: 'Alterar foto de perfil marcando imagem', id: `${prefix}pk editar foto` },
    { title: '❤️ Curtir Perfil', description: 'Curtir este perfil de treinador', id: `${prefix}pk curtir @${targetId.split('@')[0]}` },
    { title: '⚡ Ver Seu Time', description: 'Ver e gerenciar seu time ativo (6 slots)', id: `${prefix}pk time` },
    { title: '🎒 Abrir Inventário', description: 'Ver Pokébolas, Poções e itens', id: `${prefix}pk inv` },
    { title: '🖼️ Gerenciar Fundo', description: 'Ver e equipar fundos de perfil', id: `${prefix}pk fundo` },
    { title: '🔲 Gerenciar Borda', description: 'Ver e equipar bordas de perfil', id: `${prefix}pk borda` }
  ]
````

Linha 796:
````javascript
buttons = isSelf ? [
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '⚙️ GERENCIAR PERFIL DO TREINADOR',
        sections: [{ title: 'Ações de Perfil', rows: profileRows }]
      })
    },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '✏️ EDITAR NICK', id: `${prefix}pk editar nick` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🖼️ EDITAR FOTO', id: `${prefix}pk editar foto` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🖼️ FUNDO', id: `${prefix}pk fundo` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🔲 BORDA', id: `${prefix}pk borda` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '❤️ CURTIR', id: `${prefix}pk curtir @${targetId.split('@')[0]}` }) }
  ] : [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚔️ DESAFIAR', id: `${prefix}pk batalhar @${targetId.split('@')[0]}` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🤝 TROCAR', id: `${prefix}pk trocar @${targetId.split('@')[0]}` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '❤️ CURTIR', id: `${prefix}pk curtir @${targetId.split('@')[0]}` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ MEU TIME', id: `${prefix}pk time` }) }
  ]
````

Linha 817:
````javascript
imgBuffer = await generateTrainerProfile(trainer, party)
````


#### cmdEditNick — [start/dados/src/funcs/pokemon/commands/handler.js:595](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:595>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:602 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
      sock, msg.key.remoteJid,
      '✏️ EDITAR NICKNAME',
      `❌ Por favor, digite o novo nickname desejado!\n\n💡 *Exemplo:*\n• *${prefix}pk editar nick AshKetchum*\n• *perfilpk editar nick Red*`,
      'Perfil do Treinador',
      buttons, msg
    )
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:612 — `reply`:

````javascript
reply(sock, msg, '❌ O nickname deve ter entre 2 e 25 caracteres!')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:629 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `🎉 *_\`NICKNAME ATUALIZADO\`_*\n\n*Nickname alterado com sucesso para:* *${cleanNick}*!`, 'MMORPG Pokémon', buttons, msg, imgBuffer)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:631 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
      sock, msg.key.remoteJid,
      null,
      `🎉 *_\`NICKNAME ATUALIZADO\`_*\n\nSeu nickname de Treinador foi alterado para: *${cleanNick}*!`,
      'Perfil de Treinador',
      buttons, msg
    )
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 596:
````javascript
newNick = args.join(' ').trim()
````

Linha 598:
````javascript
buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🖼️ EDITAR FOTO', id: `${prefix}pk editar foto` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 VER PERFIL', id: `${prefix}pk perfil` }) }
    ]
````

Linha 615:
````javascript
cleanNick = newNick.replace(/[\r\n\t]/g, '').trim()
````

Linha 618:
````javascript
trainer = getOrCreateTrainer(userId, groupId)
````

Linha 619:
````javascript
party = getParty(userId, groupId)
````

Linha 621:
````javascript
buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 VER PERFIL', id: `${prefix}pk perfil` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🖼️ EDITAR FOTO', id: `${prefix}pk editar foto` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) }
  ]
````

Linha 628:
````javascript
imgBuffer = await generateTrainerProfile(trainer, party)
````


#### cmdEditPhoto — [start/dados/src/funcs/pokemon/commands/handler.js:641](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:641>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:649 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
      sock, msg.key.remoteJid,
      null,
      `🖼️ *_\`EDITAR FOTO DE PERFIL\`_*\n\n` +
      `📸 *Como alterar sua foto de perfil do Treinador:*\n\n` +
      `1️⃣ Envie uma imagem no chat com a legenda:\n*${prefix}pk editar foto* (ou *perfilpk editar foto*)\n\n` +
      `2️⃣ Ou *responda (marque)* qualquer imagem no chat enviando:\n*${prefix}pk editar foto* (ou *perfilpk editar foto*)`,
      'Perfil de Treinador',
      buttons, msg
    )
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:682 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `🎉 *_\`FOTO ATUALIZADA\`_*\n\n*Foto de perfil do Treinador atualizada com sucesso, ${trainer.name}!*`, 'MMORPG Pokémon', buttons, msg, imgBuffer)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:684 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
        sock, msg.key.remoteJid,
        null,
        `🎉 *_\`FOTO ATUALIZADA\`_*\n\nSua foto de perfil de Treinador foi atualizada com sucesso!`,
        'Perfil de Treinador',
        buttons, msg
      )
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:694 — `reply`:

````javascript
reply(sock, msg, `❌ Ocorreu um erro ao salvar a foto de perfil: ${err.message}`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 645:
````javascript
buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '✏️ EDITAR NICK', id: `${prefix}pk editar nick` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 VER PERFIL', id: `${prefix}pk perfil` }) }
    ]
````

Linha 671:
````javascript
trainer = getOrCreateTrainer(userId, groupId)
````

Linha 672:
````javascript
party = getParty(userId, groupId)
````

Linha 674:
````javascript
buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 VER PERFIL', id: `${prefix}pk perfil` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '✏️ EDITAR NICK', id: `${prefix}pk editar nick` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) }
    ]
````

Linha 681:
````javascript
imgBuffer = await generateTrainerProfile(trainer, party)
````


#### cmdFundo — [start/dados/src/funcs/pokemon/commands/handler.js:1102](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1102>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1169 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
    sock, msg.key.remoteJid,
    null,
    text,
    'Cosméticos visuais do Treinador',
    buttons, msg
  )
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1103:
````javascript
trainer = getOrCreateTrainer(userId, groupId)
````

Linha 1104:
````javascript
trainerName = trainer?.name || userId.split('@')[0]
````

Linha 1105:
````javascript
cosmeticsData = getTrainerCosmetics(userId)
````

Linha 1107:
````javascript
fundosOwned = []
````

Linha 1117:
````javascript
currentFundo = getCosmetic(cosmeticsData.equipped_fundo)
````

Linha 1119:
````javascript
text = `🖼️ *_\`GERENCIADOR DE FUNDOS DE PERFIL\`_* 🖼️\n\n`
````

Linha 1120:
````javascript
text += `👤 Treinador: *${trainerName}*\n`
````

Linha 1121:
````javascript
text += `🎨 Fundo Equipado: ${currentFundo ? `${currentFundo.emoji} *${currentFundo.name}*` : '❌ _Nenhum (Padrão)_'}\n\n`
````

Linha 1124:
````javascript
text += `📦 *Seus Fundos Possuídos: (0)*\n`
````

Linha 1125:
````javascript
text += `_Você ainda não possui nenhum fundo no seu inventário._`
````

Linha 1127:
````javascript
text += `📦 *Seus Fundos Disponíveis (${fundosOwned.length}):*\n`
````

Linha 1129:
````javascript
isEquipped = cosmeticsData.equipped_fundo === f.id
````

Linha 1130:
````javascript
text += `• ${f.emoji} *${f.name}* (\`${f.id}\`) ${isEquipped ? '🟢 *(Equipado)*' : ''}\n`
````

Linha 1132:
````javascript
text += `\n💡 Use *${prefix}pk equipar [id_do_fundo]* para equipar ou selecione abaixo:`
````

Linha 1142:
````javascript
buttons = []
````


#### cmdBorda — [start/dados/src/funcs/pokemon/commands/handler.js:1178](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1178>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1245 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
    sock, msg.key.remoteJid,
    null,
    text,
    'Cosméticos visuais do Treinador',
    buttons, msg
  )
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1179:
````javascript
trainer = getOrCreateTrainer(userId, groupId)
````

Linha 1180:
````javascript
trainerName = trainer?.name || userId.split('@')[0]
````

Linha 1181:
````javascript
cosmeticsData = getTrainerCosmetics(userId)
````

Linha 1183:
````javascript
bordasOwned = []
````

Linha 1193:
````javascript
currentBorda = getCosmetic(cosmeticsData.equipped_borda)
````

Linha 1195:
````javascript
text = `🔲 *_\`GERENCIADOR DE BORDAS DE PERFIL\`_* 🔲\n\n`
````

Linha 1196:
````javascript
text += `👤 Treinador: *${trainerName}*\n`
````

Linha 1197:
````javascript
text += `🎨 Borda Equipada: ${currentBorda ? `${currentBorda.emoji} *${currentBorda.name}*` : '❌ _Nenhuma (Padrão)_'}\n\n`
````

Linha 1200:
````javascript
text += `📦 *Suas Bordas Possuídas: (0)*\n`
````

Linha 1201:
````javascript
text += `_Você ainda não possui nenhuma borda no seu inventário._`
````

Linha 1203:
````javascript
text += `📦 *Suas Bordas Disponíveis (${bordasOwned.length}):*\n`
````

Linha 1205:
````javascript
isEquipped = cosmeticsData.equipped_borda === b.id
````

Linha 1206:
````javascript
text += `• ${b.emoji} *${b.name}* (\`${b.id}\`) ${isEquipped ? '🟢 *(Equipada)*' : ''}\n`
````

Linha 1208:
````javascript
text += `\n💡 Use *${prefix}pk equipar [id_da_borda]* para equipar ou selecione abaixo:`
````

Linha 1218:
````javascript
buttons = []
````


#### cmdLikeProfile — [start/dados/src/funcs/pokemon/commands/handler.js:824](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:824>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:835 — `reply`:

````javascript
reply(sock, msg, '❌ Marque ou especifique o treinador que deseja curtir! Ex: *!pk curtir @user*')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:843 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `${result.message}`, 'Sistema de Curtidas', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:854 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
    sock, msg.key.remoteJid, null,
    `❤️ *_\`CURTIDA REGISTRADA!\`_*\n\n` +
    `🎉 Você curtiu o perfil do treinador *${targetTrainer.name}*!\n` +
    `❤️ Total de curtidas de *${targetTrainer.name}*: *${likesCount}*`,
    'Sistema de Curtidas',
    buttons, msg
  )
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 825:
````javascript
mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0] ||
                    msg.message?.extendedTextMessage?.contextInfo?.participant
````

Linha 828:
````javascript
targetId = (mentioned && mentioned.includes('@')) ? mentioned : null
````

Linha 830:
````javascript
cleanArg = args[0].replace('@', '').trim()
````

Linha 831:
````javascript
targetId = `${cleanArg}@s.whatsapp.net`
````

Linha 838:
````javascript
result = likeProfile(targetId, userId)
````

Linha 840:
````javascript
buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 VER PERFIL', id: `${prefix}pk perfil @${targetId.split('@')[0]}` }) }
    ]
````

Linha 846:
````javascript
targetTrainer = getOrCreateTrainer(targetId, groupId)
````

Linha 847:
````javascript
likesCount = getProfileLikesCount(targetId)
````

Linha 849:
````javascript
buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 VER PERFIL', id: `${prefix}pk perfil @${targetId.split('@')[0]}` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚔️ DESAFIAR', id: `${prefix}pk batalhar @${targetId.split('@')[0]}` }) }
  ]
````


### Retorno de cmdProfile — [start/dados/src/funcs/pokemon/commands/handler.js:698](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:698>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdProfile:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sections: [{ title: 'Opções de Personalização', rows: editRows }] (linha 719)

sendInteractiveMessage(
      sock, msg.key.remoteJid,
      '⚙️ EDITAR PERFIL',
      `Escolha o que deseja alterar no seu perfil de treinador nos botões abaixo:\n\n• *Nick:* ${prefix}pk editar nick [novo_nick]\n• *Foto:* Marque uma imagem e envie ${prefix}pk editar foto`,
      'Perfil de Treinador',
      buttons, msg
    )

sections: [{ title: 'Ações de Perfil', rows: profileRows }] (linha 801)

sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'MMORPG Pokémon', buttons, msg, imgBuffer)

sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'MMORPG Pokémon', buttons, msg)
````


Função cmdEditNick:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(
      sock, msg.key.remoteJid,
      '✏️ EDITAR NICKNAME',
      `❌ Por favor, digite o novo nickname desejado!\n\n💡 *Exemplo:*\n• *${prefix}pk editar nick AshKetchum*\n• *perfilpk editar nick Red*`,
      'Perfil do Treinador',
      buttons, msg
    )

sendInteractiveMessage(sock, msg.key.remoteJid, null, `🎉 *_\`NICKNAME ATUALIZADO\`_*\n\n*Nickname alterado com sucesso para:* *${cleanNick}*!`, 'MMORPG Pokémon', buttons, msg, imgBuffer)

sendInteractiveMessage(
      sock, msg.key.remoteJid,
      null,
      `🎉 *_\`NICKNAME ATUALIZADO\`_*\n\nSeu nickname de Treinador foi alterado para: *${cleanNick}*!`,
      'Perfil de Treinador',
      buttons, msg
    )
````


Função cmdEditPhoto:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(
      sock, msg.key.remoteJid,
      null,
      `🖼️ *_\`EDITAR FOTO DE PERFIL\`_*\n\n` +
      `📸 *Como alterar sua foto de perfil do Treinador:*\n\n` +
      `1️⃣ Envie uma imagem no chat com a legenda:\n*${prefix}pk editar foto* (ou *perfilpk editar foto*)\n\n` +
      `2️⃣ Ou *responda (marque)* qualquer imagem no chat enviando:\n*${prefix}pk editar foto* (ou *perfilpk editar foto*)`,
      'Perfil de Treinador',
      buttons, msg
    )

sendInteractiveMessage(sock, msg.key.remoteJid, null, `🎉 *_\`FOTO ATUALIZADA\`_*\n\n*Foto de perfil do Treinador atualizada com sucesso, ${trainer.name}!*`, 'MMORPG Pokémon', buttons, msg, imgBuffer)

sendInteractiveMessage(
        sock, msg.key.remoteJid,
        null,
        `🎉 *_\`FOTO ATUALIZADA\`_*\n\nSua foto de perfil de Treinador foi atualizada com sucesso!`,
        'Perfil de Treinador',
        buttons, msg
      )
````


Função cmdFundo:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sections: [{ title: 'Fundos Possuídos', rows: fundoRows }] (linha 1148)

sendInteractiveMessage(
    sock, msg.key.remoteJid,
    null,
    text,
    'Cosméticos visuais do Treinador',
    buttons, msg
  )
````


Função cmdBorda:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sections: [{ title: 'Bordas Possuídas', rows: bordaRows }] (linha 1224)

sendInteractiveMessage(
    sock, msg.key.remoteJid,
    null,
    text,
    'Cosméticos visuais do Treinador',
    buttons, msg
  )
````


Função cmdLikeProfile:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `${result.message}`, 'Sistema de Curtidas', buttons, msg)

sendInteractiveMessage(
    sock, msg.key.remoteJid, null,
    `❤️ *_\`CURTIDA REGISTRADA!\`_*\n\n` +
    `🎉 Você curtiu o perfil do treinador *${targetTrainer.name}*!\n` +
    `❤️ Total de curtidas de *${targetTrainer.name}*: *${likesCount}*`,
    'Sistema de Curtidas',
    buttons, msg
  )
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:145](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:145>) até linha 150.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'pokemon':
      case 'pk':
      case 'perfil':
      case 'pkperfil':
      case 'perfilpk':
        return await cmdProfile(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdProfile — start/dados/src/funcs/pokemon/commands/handler.js:698](../funcoes/F00404.md)
- [cmdEditNick — start/dados/src/funcs/pokemon/commands/handler.js:595](../funcoes/F00402.md)
- [cmdEditPhoto — start/dados/src/funcs/pokemon/commands/handler.js:641](../funcoes/F00403.md)
- [cmdFundo — start/dados/src/funcs/pokemon/commands/handler.js:1102](../funcoes/F00409.md)
- [cmdBorda — start/dados/src/funcs/pokemon/commands/handler.js:1178](../funcoes/F00410.md)
- [cmdLikeProfile — start/dados/src/funcs/pokemon/commands/handler.js:824](../funcoes/F00405.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [getParty — start/dados/src/funcs/pokemon/core/trainer.js:290](../funcoes/F00627.md)
- [getProfileLikesCount — start/dados/src/funcs/pokemon/core/trainer.js:750](../funcoes/F00647.md)
- [getPokedexCount — start/dados/src/funcs/pokemon/core/trainer.js:776](../funcoes/F00649.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [generateTrainerProfile — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:603](../funcoes/F00382.md)
- [updateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:48](../funcoes/F00617.md)
- [downloadImageFromMsg — start/dados/src/funcs/pokemon/commands/handler.js:567](../funcoes/F00401.md)
- [getTrainerCosmetics — start/dados/src/funcs/pokemon/core/cosmetics.js:100](../funcoes/F00504.md)
- [getCosmetic — start/dados/src/funcs/pokemon/core/cosmetics.js:90](../funcoes/F00503.md)
- [likeProfile — start/dados/src/funcs/pokemon/core/trainer.js:732](../funcoes/F00646.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [drawTrainerBackground — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:38](../funcoes/F00374.md)
- [getEquippedCosmetics — start/dados/src/funcs/pokemon/core/cosmetics.js:228](../funcoes/F00509.md)
- [loadImageSafe — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:94](../funcoes/F00376.md)
- [drawText — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:2126](../funcoes/F00394.md)
- [getSpriteUrl — start/dados/src/funcs/pokemon/core/pokeapi.js:1082](../funcoes/F00572.md)
- [drawTrainerBorder — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:57](../funcoes/F00375.md)
- [getCosmeticRegistry — start/dados/src/funcs/pokemon/core/cosmetics.js:50](../funcoes/F00502.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [getCosmeticCanvasImage — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:24](../funcoes/F00373.md)
- [getCosmeticsDir — start/dados/src/funcs/pokemon/core/cosmetics.js:17](../funcoes/F00501.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)


# C0619 — !pkeditar

---
**Comando(s):** `!pkeditar` / `!pkpkeditar` / `!pkedit` / `!pk pkeditar` / `!pokemon pkeditar` / `!pk pkpkeditar` / `!pokemon pkpkeditar` / `!pk editar` / `!pokemon editar` / `!pk edit` / `!pokemon edit` / `!pk pkedit` / `!pokemon pkedit`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdEditNick — [start/dados/src/funcs/pokemon/commands/handler.js:595](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:595>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:602 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
      sock, msg.key.remoteJid,
      '✏️ EDITAR NICKNAME',
      `❌ Por favor, digite o novo nickname desejado!\n\n💡 *Exemplo:*\n• *${prefix}pk editar nick AshKetchum*\n• *perfilpk editar nick Red*`,
      'Perfil do Treinador',
      buttons, msg
    )
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:612 — `reply`:

````javascript
reply(sock, msg, '❌ O nickname deve ter entre 2 e 25 caracteres!')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:629 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `🎉 *_\`NICKNAME ATUALIZADO\`_*\n\n*Nickname alterado com sucesso para:* *${cleanNick}*!`, 'MMORPG Pokémon', buttons, msg, imgBuffer)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:631 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
      sock, msg.key.remoteJid,
      null,
      `🎉 *_\`NICKNAME ATUALIZADO\`_*\n\nSeu nickname de Treinador foi alterado para: *${cleanNick}*!`,
      'Perfil de Treinador',
      buttons, msg
    )
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 596:
````javascript
newNick = args.join(' ').trim()
````

Linha 598:
````javascript
buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🖼️ EDITAR FOTO', id: `${prefix}pk editar foto` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 VER PERFIL', id: `${prefix}pk perfil` }) }
    ]
````

Linha 615:
````javascript
cleanNick = newNick.replace(/[\r\n\t]/g, '').trim()
````

Linha 618:
````javascript
trainer = getOrCreateTrainer(userId, groupId)
````

Linha 619:
````javascript
party = getParty(userId, groupId)
````

Linha 621:
````javascript
buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 VER PERFIL', id: `${prefix}pk perfil` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🖼️ EDITAR FOTO', id: `${prefix}pk editar foto` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) }
  ]
````

Linha 628:
````javascript
imgBuffer = await generateTrainerProfile(trainer, party)
````


#### cmdEditPhoto — [start/dados/src/funcs/pokemon/commands/handler.js:641](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:641>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:649 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
      sock, msg.key.remoteJid,
      null,
      `🖼️ *_\`EDITAR FOTO DE PERFIL\`_*\n\n` +
      `📸 *Como alterar sua foto de perfil do Treinador:*\n\n` +
      `1️⃣ Envie uma imagem no chat com a legenda:\n*${prefix}pk editar foto* (ou *perfilpk editar foto*)\n\n` +
      `2️⃣ Ou *responda (marque)* qualquer imagem no chat enviando:\n*${prefix}pk editar foto* (ou *perfilpk editar foto*)`,
      'Perfil de Treinador',
      buttons, msg
    )
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:682 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `🎉 *_\`FOTO ATUALIZADA\`_*\n\n*Foto de perfil do Treinador atualizada com sucesso, ${trainer.name}!*`, 'MMORPG Pokémon', buttons, msg, imgBuffer)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:684 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
        sock, msg.key.remoteJid,
        null,
        `🎉 *_\`FOTO ATUALIZADA\`_*\n\nSua foto de perfil de Treinador foi atualizada com sucesso!`,
        'Perfil de Treinador',
        buttons, msg
      )
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:694 — `reply`:

````javascript
reply(sock, msg, `❌ Ocorreu um erro ao salvar a foto de perfil: ${err.message}`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 645:
````javascript
buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '✏️ EDITAR NICK', id: `${prefix}pk editar nick` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 VER PERFIL', id: `${prefix}pk perfil` }) }
    ]
````

Linha 671:
````javascript
trainer = getOrCreateTrainer(userId, groupId)
````

Linha 672:
````javascript
party = getParty(userId, groupId)
````

Linha 674:
````javascript
buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 VER PERFIL', id: `${prefix}pk perfil` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '✏️ EDITAR NICK', id: `${prefix}pk editar nick` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) }
    ]
````

Linha 681:
````javascript
imgBuffer = await generateTrainerProfile(trainer, party)
````


#### cmdProfile — [start/dados/src/funcs/pokemon/commands/handler.js:698](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:698>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:726 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
      sock, msg.key.remoteJid,
      '⚙️ EDITAR PERFIL',
      `Escolha o que deseja alterar no seu perfil de treinador nos botões abaixo:\n\n• *Nick:* ${prefix}pk editar nick [novo_nick]\n• *Foto:* Marque uma imagem e envie ${prefix}pk editar foto`,
      'Perfil de Treinador',
      buttons, msg
    )
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:818 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'MMORPG Pokémon', buttons, msg, imgBuffer)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:820 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'MMORPG Pokémon', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 710:
````javascript
editRows = [
      { title: '✏️ Alterar Nickname', description: 'Definir um novo nome de treinador', id: `${prefix}pk editar nick` },
      { title: '🖼️ Alterar Foto de Perfil', description: 'Definir foto de perfil (marcando imagem)', id: `${prefix}pk editar foto` }
    ]
````

Linha 714:
````javascript
buttons = [
      {
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '⚙️ EDITAR PERFIL DO TREINADOR',
          sections: [{ title: 'Opções de Personalização', rows: editRows }]
        })
      },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '✏️ EDITAR NICK', id: `${prefix}pk editar nick` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🖼️ EDITAR FOTO', id: `${prefix}pk editar foto` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 VER PERFIL', id: `${prefix}pk perfil` }) }
    ]
````

Linha 751:
````javascript
mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0] ||
                    msg.message?.extendedTextMessage?.contextInfo?.participant
````

Linha 754:
````javascript
targetId = (mentioned && mentioned.includes('@')) ? mentioned : userId
````

Linha 755:
````javascript
isSelf = targetId === userId
````

Linha 757:
````javascript
trainer = getOrCreateTrainer(targetId, groupId)
````

Linha 758:
````javascript
party = getParty(targetId, groupId)
````

Linha 759:
````javascript
leadPokemon = party[0]
````

Linha 760:
````javascript
trainerName = trainer?.name || targetId.split('@')[0]
````

Linha 761:
````javascript
likesCount = getProfileLikesCount(targetId)
````

Linha 762:
````javascript
pokedexCount = getPokedexCount(targetId)
````

Linha 764:
````javascript
text = isSelf ? `🎮 *_\`PERFIL DO TREINADOR\`_* 🎮\n\n` : `🎮 *_\`PERFIL DE ${trainerName.toUpperCase()}\`_* 🎮\n\n`
````

Linha 765:
````javascript
text += `👤 *${trainerName}*\n`
````

Linha 766:
````javascript
text += `👑 *CAMPEÃO POKÉMON*\n`
````

Linha 767:
````javascript
text += `⭐ Nível: *${trainer.level}* | XP: ${trainer.exp}\n`
````

Linha 768:
````javascript
text += `💰 PokéCoins: *${(trainer.pokecoins || 0).toLocaleString()}*\n`
````

Linha 769:
````javascript
text += `🔥 Streak: *${trainer.streak_count || 0} dias*\n`
````

Linha 770:
````javascript
text += `❤️ Curtidas: *${likesCount}*\n\n`
````

Linha 772:
````javascript
text += `📊 *Estatísticas:*\n`
````

Linha 773:
````javascript
text += `• 🎯 Capturas: ${trainer.total_catches || 0}\n`
````

Linha 774:
````javascript
text += `• ✨ Shinies: ${trainer.total_shinies || 0}\n`
````

Linha 775:
````javascript
text += `• ⭐ Lendários: ${trainer.total_legendaries || 0}\n`
````

Linha 776:
````javascript
text += `• ⚔️ Batalhas: ${trainer.total_battles || 0} (${trainer.battles_won || 0}V)\n`
````

Linha 777:
````javascript
text += `• 🏅 Badges: ${(trainer.badges || []).length}/8\n`
````

Linha 778:
````javascript
text += `• 📖 Pokédex: ${pokedexCount} espécies\n\n`
````

Linha 781:
````javascript
text += `🏆 *Pokémon Principal:*\n`
````

Linha 782:
````javascript
text += `${RARITY_EMOJI[leadPokemon.rarity] || '⚪'} *${formatPokemonName(leadPokemon.species_name)}* ${leadPokemon.is_shiny ? '✨' : ''}\n`
````

Linha 783:
````javascript
text += `Nv.${leadPokemon.level} | HP: ${leadPokemon.current_hp}/${leadPokemon.stat_hp}\n\n`
````

Linha 786:
````javascript
profileRows = [
    { title: '✏️ Alterar Nickname', description: 'Definir novo nome de treinador', id: `${prefix}pk editar nick` },
    { title: '🖼️ Alterar Foto de Perfil', description: 'Alterar foto de perfil marcando imagem', id: `${prefix}pk editar foto` },
    { title: '❤️ Curtir Perfil', description: 'Curtir este perfil de treinador', id: `${prefix}pk curtir @${targetId.split('@')[0]}` },
    { title: '⚡ Ver Seu Time', description: 'Ver e gerenciar seu time ativo (6 slots)', id: `${prefix}pk time` },
    { title: '🎒 Abrir Inventário', description: 'Ver Pokébolas, Poções e itens', id: `${prefix}pk inv` },
    { title: '🖼️ Gerenciar Fundo', description: 'Ver e equipar fundos de perfil', id: `${prefix}pk fundo` },
    { title: '🔲 Gerenciar Borda', description: 'Ver e equipar bordas de perfil', id: `${prefix}pk borda` }
  ]
````

Linha 796:
````javascript
buttons = isSelf ? [
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '⚙️ GERENCIAR PERFIL DO TREINADOR',
        sections: [{ title: 'Ações de Perfil', rows: profileRows }]
      })
    },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '✏️ EDITAR NICK', id: `${prefix}pk editar nick` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🖼️ EDITAR FOTO', id: `${prefix}pk editar foto` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🖼️ FUNDO', id: `${prefix}pk fundo` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🔲 BORDA', id: `${prefix}pk borda` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '❤️ CURTIR', id: `${prefix}pk curtir @${targetId.split('@')[0]}` }) }
  ] : [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚔️ DESAFIAR', id: `${prefix}pk batalhar @${targetId.split('@')[0]}` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🤝 TROCAR', id: `${prefix}pk trocar @${targetId.split('@')[0]}` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '❤️ CURTIR', id: `${prefix}pk curtir @${targetId.split('@')[0]}` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ MEU TIME', id: `${prefix}pk time` }) }
  ]
````

Linha 817:
````javascript
imgBuffer = await generateTrainerProfile(trainer, party)
````


#### cmdFundo — [start/dados/src/funcs/pokemon/commands/handler.js:1102](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1102>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1169 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
    sock, msg.key.remoteJid,
    null,
    text,
    'Cosméticos visuais do Treinador',
    buttons, msg
  )
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1103:
````javascript
trainer = getOrCreateTrainer(userId, groupId)
````

Linha 1104:
````javascript
trainerName = trainer?.name || userId.split('@')[0]
````

Linha 1105:
````javascript
cosmeticsData = getTrainerCosmetics(userId)
````

Linha 1107:
````javascript
fundosOwned = []
````

Linha 1117:
````javascript
currentFundo = getCosmetic(cosmeticsData.equipped_fundo)
````

Linha 1119:
````javascript
text = `🖼️ *_\`GERENCIADOR DE FUNDOS DE PERFIL\`_* 🖼️\n\n`
````

Linha 1120:
````javascript
text += `👤 Treinador: *${trainerName}*\n`
````

Linha 1121:
````javascript
text += `🎨 Fundo Equipado: ${currentFundo ? `${currentFundo.emoji} *${currentFundo.name}*` : '❌ _Nenhum (Padrão)_'}\n\n`
````

Linha 1124:
````javascript
text += `📦 *Seus Fundos Possuídos: (0)*\n`
````

Linha 1125:
````javascript
text += `_Você ainda não possui nenhum fundo no seu inventário._`
````

Linha 1127:
````javascript
text += `📦 *Seus Fundos Disponíveis (${fundosOwned.length}):*\n`
````

Linha 1129:
````javascript
isEquipped = cosmeticsData.equipped_fundo === f.id
````

Linha 1130:
````javascript
text += `• ${f.emoji} *${f.name}* (\`${f.id}\`) ${isEquipped ? '🟢 *(Equipado)*' : ''}\n`
````

Linha 1132:
````javascript
text += `\n💡 Use *${prefix}pk equipar [id_do_fundo]* para equipar ou selecione abaixo:`
````

Linha 1142:
````javascript
buttons = []
````


#### cmdBorda — [start/dados/src/funcs/pokemon/commands/handler.js:1178](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1178>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1245 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
    sock, msg.key.remoteJid,
    null,
    text,
    'Cosméticos visuais do Treinador',
    buttons, msg
  )
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1179:
````javascript
trainer = getOrCreateTrainer(userId, groupId)
````

Linha 1180:
````javascript
trainerName = trainer?.name || userId.split('@')[0]
````

Linha 1181:
````javascript
cosmeticsData = getTrainerCosmetics(userId)
````

Linha 1183:
````javascript
bordasOwned = []
````

Linha 1193:
````javascript
currentBorda = getCosmetic(cosmeticsData.equipped_borda)
````

Linha 1195:
````javascript
text = `🔲 *_\`GERENCIADOR DE BORDAS DE PERFIL\`_* 🔲\n\n`
````

Linha 1196:
````javascript
text += `👤 Treinador: *${trainerName}*\n`
````

Linha 1197:
````javascript
text += `🎨 Borda Equipada: ${currentBorda ? `${currentBorda.emoji} *${currentBorda.name}*` : '❌ _Nenhuma (Padrão)_'}\n\n`
````

Linha 1200:
````javascript
text += `📦 *Suas Bordas Possuídas: (0)*\n`
````

Linha 1201:
````javascript
text += `_Você ainda não possui nenhuma borda no seu inventário._`
````

Linha 1203:
````javascript
text += `📦 *Suas Bordas Disponíveis (${bordasOwned.length}):*\n`
````

Linha 1205:
````javascript
isEquipped = cosmeticsData.equipped_borda === b.id
````

Linha 1206:
````javascript
text += `• ${b.emoji} *${b.name}* (\`${b.id}\`) ${isEquipped ? '🟢 *(Equipada)*' : ''}\n`
````

Linha 1208:
````javascript
text += `\n💡 Use *${prefix}pk equipar [id_da_borda]* para equipar ou selecione abaixo:`
````

Linha 1218:
````javascript
buttons = []
````


#### cmdLikeProfile — [start/dados/src/funcs/pokemon/commands/handler.js:824](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:824>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:835 — `reply`:

````javascript
reply(sock, msg, '❌ Marque ou especifique o treinador que deseja curtir! Ex: *!pk curtir @user*')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:843 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `${result.message}`, 'Sistema de Curtidas', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:854 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
    sock, msg.key.remoteJid, null,
    `❤️ *_\`CURTIDA REGISTRADA!\`_*\n\n` +
    `🎉 Você curtiu o perfil do treinador *${targetTrainer.name}*!\n` +
    `❤️ Total de curtidas de *${targetTrainer.name}*: *${likesCount}*`,
    'Sistema de Curtidas',
    buttons, msg
  )
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 825:
````javascript
mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0] ||
                    msg.message?.extendedTextMessage?.contextInfo?.participant
````

Linha 828:
````javascript
targetId = (mentioned && mentioned.includes('@')) ? mentioned : null
````

Linha 830:
````javascript
cleanArg = args[0].replace('@', '').trim()
````

Linha 831:
````javascript
targetId = `${cleanArg}@s.whatsapp.net`
````

Linha 838:
````javascript
result = likeProfile(targetId, userId)
````

Linha 840:
````javascript
buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 VER PERFIL', id: `${prefix}pk perfil @${targetId.split('@')[0]}` }) }
    ]
````

Linha 846:
````javascript
targetTrainer = getOrCreateTrainer(targetId, groupId)
````

Linha 847:
````javascript
likesCount = getProfileLikesCount(targetId)
````

Linha 849:
````javascript
buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 VER PERFIL', id: `${prefix}pk perfil @${targetId.split('@')[0]}` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚔️ DESAFIAR', id: `${prefix}pk batalhar @${targetId.split('@')[0]}` }) }
  ]
````


### Retorno de cmdEditNick — [start/dados/src/funcs/pokemon/commands/handler.js:595](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:595>)

### Retorno de cmdEditPhoto — [start/dados/src/funcs/pokemon/commands/handler.js:641](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:641>)

### Retorno de cmdProfile — [start/dados/src/funcs/pokemon/commands/handler.js:698](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:698>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdEditNick:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(
      sock, msg.key.remoteJid,
      '✏️ EDITAR NICKNAME',
      `❌ Por favor, digite o novo nickname desejado!\n\n💡 *Exemplo:*\n• *${prefix}pk editar nick AshKetchum*\n• *perfilpk editar nick Red*`,
      'Perfil do Treinador',
      buttons, msg
    )

sendInteractiveMessage(sock, msg.key.remoteJid, null, `🎉 *_\`NICKNAME ATUALIZADO\`_*\n\n*Nickname alterado com sucesso para:* *${cleanNick}*!`, 'MMORPG Pokémon', buttons, msg, imgBuffer)

sendInteractiveMessage(
      sock, msg.key.remoteJid,
      null,
      `🎉 *_\`NICKNAME ATUALIZADO\`_*\n\nSeu nickname de Treinador foi alterado para: *${cleanNick}*!`,
      'Perfil de Treinador',
      buttons, msg
    )
````


Função cmdEditPhoto:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(
      sock, msg.key.remoteJid,
      null,
      `🖼️ *_\`EDITAR FOTO DE PERFIL\`_*\n\n` +
      `📸 *Como alterar sua foto de perfil do Treinador:*\n\n` +
      `1️⃣ Envie uma imagem no chat com a legenda:\n*${prefix}pk editar foto* (ou *perfilpk editar foto*)\n\n` +
      `2️⃣ Ou *responda (marque)* qualquer imagem no chat enviando:\n*${prefix}pk editar foto* (ou *perfilpk editar foto*)`,
      'Perfil de Treinador',
      buttons, msg
    )

sendInteractiveMessage(sock, msg.key.remoteJid, null, `🎉 *_\`FOTO ATUALIZADA\`_*\n\n*Foto de perfil do Treinador atualizada com sucesso, ${trainer.name}!*`, 'MMORPG Pokémon', buttons, msg, imgBuffer)

sendInteractiveMessage(
        sock, msg.key.remoteJid,
        null,
        `🎉 *_\`FOTO ATUALIZADA\`_*\n\nSua foto de perfil de Treinador foi atualizada com sucesso!`,
        'Perfil de Treinador',
        buttons, msg
      )
````


Função cmdProfile:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sections: [{ title: 'Opções de Personalização', rows: editRows }] (linha 719)

sendInteractiveMessage(
      sock, msg.key.remoteJid,
      '⚙️ EDITAR PERFIL',
      `Escolha o que deseja alterar no seu perfil de treinador nos botões abaixo:\n\n• *Nick:* ${prefix}pk editar nick [novo_nick]\n• *Foto:* Marque uma imagem e envie ${prefix}pk editar foto`,
      'Perfil de Treinador',
      buttons, msg
    )

sections: [{ title: 'Ações de Perfil', rows: profileRows }] (linha 801)

sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'MMORPG Pokémon', buttons, msg, imgBuffer)

sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'MMORPG Pokémon', buttons, msg)
````


Função cmdFundo:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sections: [{ title: 'Fundos Possuídos', rows: fundoRows }] (linha 1148)

sendInteractiveMessage(
    sock, msg.key.remoteJid,
    null,
    text,
    'Cosméticos visuais do Treinador',
    buttons, msg
  )
````


Função cmdBorda:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sections: [{ title: 'Bordas Possuídas', rows: bordaRows }] (linha 1224)

sendInteractiveMessage(
    sock, msg.key.remoteJid,
    null,
    text,
    'Cosméticos visuais do Treinador',
    buttons, msg
  )
````


Função cmdLikeProfile:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `${result.message}`, 'Sistema de Curtidas', buttons, msg)

sendInteractiveMessage(
    sock, msg.key.remoteJid, null,
    `❤️ *_\`CURTIDA REGISTRADA!\`_*\n\n` +
    `🎉 Você curtiu o perfil do treinador *${targetTrainer.name}*!\n` +
    `❤️ Total de curtidas de *${targetTrainer.name}*: *${likesCount}*`,
    'Sistema de Curtidas',
    buttons, msg
  )
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
155: se (args[0] === 'nick' || args[0] === 'name')
158: se (args[0] === 'foto' || args[0] === 'avatar')
````

**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:152](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:152>) até linha 161.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'pkeditar':
      case 'editar':
      case 'edit':
        if (args[0] === 'nick' || args[0] === 'name') {
          return await cmdEditNick(sock, msg, userId, groupId, args.slice(1), prefix);
        }
        if (args[0] === 'foto' || args[0] === 'avatar') {
          return await cmdEditPhoto(sock, msg, userId, groupId, args, prefix);
        }
        return await cmdProfile(sock, msg, userId, groupId, ['editar', ...args], prefix);
````

### Funções vinculadas

- [cmdEditNick — start/dados/src/funcs/pokemon/commands/handler.js:595](../funcoes/F00402.md)
- [cmdEditPhoto — start/dados/src/funcs/pokemon/commands/handler.js:641](../funcoes/F00403.md)
- [cmdProfile — start/dados/src/funcs/pokemon/commands/handler.js:698](../funcoes/F00404.md)
- [updateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:48](../funcoes/F00617.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [getParty — start/dados/src/funcs/pokemon/core/trainer.js:290](../funcoes/F00627.md)
- [generateTrainerProfile — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:603](../funcoes/F00382.md)
- [downloadImageFromMsg — start/dados/src/funcs/pokemon/commands/handler.js:567](../funcoes/F00401.md)
- [cmdFundo — start/dados/src/funcs/pokemon/commands/handler.js:1102](../funcoes/F00409.md)
- [cmdBorda — start/dados/src/funcs/pokemon/commands/handler.js:1178](../funcoes/F00410.md)
- [cmdLikeProfile — start/dados/src/funcs/pokemon/commands/handler.js:824](../funcoes/F00405.md)
- [getProfileLikesCount — start/dados/src/funcs/pokemon/core/trainer.js:750](../funcoes/F00647.md)
- [getPokedexCount — start/dados/src/funcs/pokemon/core/trainer.js:776](../funcoes/F00649.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [drawTrainerBackground — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:38](../funcoes/F00374.md)
- [getEquippedCosmetics — start/dados/src/funcs/pokemon/core/cosmetics.js:228](../funcoes/F00509.md)
- [loadImageSafe — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:94](../funcoes/F00376.md)
- [drawText — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:2126](../funcoes/F00394.md)
- [getSpriteUrl — start/dados/src/funcs/pokemon/core/pokeapi.js:1082](../funcoes/F00572.md)
- [drawTrainerBorder — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:57](../funcoes/F00375.md)
- [getTrainerCosmetics — start/dados/src/funcs/pokemon/core/cosmetics.js:100](../funcoes/F00504.md)
- [getCosmetic — start/dados/src/funcs/pokemon/core/cosmetics.js:90](../funcoes/F00503.md)
- [likeProfile — start/dados/src/funcs/pokemon/core/trainer.js:732](../funcoes/F00646.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [getCosmeticCanvasImage — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:24](../funcoes/F00373.md)
- [getCosmeticRegistry — start/dados/src/funcs/pokemon/core/cosmetics.js:50](../funcoes/F00502.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getCosmeticsDir — start/dados/src/funcs/pokemon/core/cosmetics.js:17](../funcoes/F00501.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args.slice`


# C0620 — !pkcurtir

---
**Comando(s):** `!pkcurtir` / `!pkpkcurtir` / `!pklike` / `!pkcurtida` / `!pk curtir` / `!pokemon curtir` / `!pk pkcurtir` / `!pokemon pkcurtir` / `!pk pkpkcurtir` / `!pokemon pkpkcurtir` / `!pk like` / `!pokemon like` / `!pk pklike` / `!pokemon pklike` / `!pk curtida` / `!pokemon curtida` / `!pk pkcurtida` / `!pokemon pkcurtida`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdLikeProfile — [start/dados/src/funcs/pokemon/commands/handler.js:824](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:824>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:835 — `reply`:

````javascript
reply(sock, msg, '❌ Marque ou especifique o treinador que deseja curtir! Ex: *!pk curtir @user*')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:843 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `${result.message}`, 'Sistema de Curtidas', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:854 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
    sock, msg.key.remoteJid, null,
    `❤️ *_\`CURTIDA REGISTRADA!\`_*\n\n` +
    `🎉 Você curtiu o perfil do treinador *${targetTrainer.name}*!\n` +
    `❤️ Total de curtidas de *${targetTrainer.name}*: *${likesCount}*`,
    'Sistema de Curtidas',
    buttons, msg
  )
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 825:
````javascript
mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0] ||
                    msg.message?.extendedTextMessage?.contextInfo?.participant
````

Linha 828:
````javascript
targetId = (mentioned && mentioned.includes('@')) ? mentioned : null
````

Linha 830:
````javascript
cleanArg = args[0].replace('@', '').trim()
````

Linha 831:
````javascript
targetId = `${cleanArg}@s.whatsapp.net`
````

Linha 838:
````javascript
result = likeProfile(targetId, userId)
````

Linha 840:
````javascript
buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 VER PERFIL', id: `${prefix}pk perfil @${targetId.split('@')[0]}` }) }
    ]
````

Linha 846:
````javascript
targetTrainer = getOrCreateTrainer(targetId, groupId)
````

Linha 847:
````javascript
likesCount = getProfileLikesCount(targetId)
````

Linha 849:
````javascript
buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 VER PERFIL', id: `${prefix}pk perfil @${targetId.split('@')[0]}` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚔️ DESAFIAR', id: `${prefix}pk batalhar @${targetId.split('@')[0]}` }) }
  ]
````


### Retorno de cmdLikeProfile — [start/dados/src/funcs/pokemon/commands/handler.js:824](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:824>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdLikeProfile:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, `${result.message}`, 'Sistema de Curtidas', buttons, msg)

sendInteractiveMessage(
    sock, msg.key.remoteJid, null,
    `❤️ *_\`CURTIDA REGISTRADA!\`_*\n\n` +
    `🎉 Você curtiu o perfil do treinador *${targetTrainer.name}*!\n` +
    `❤️ Total de curtidas de *${targetTrainer.name}*: *${likesCount}*`,
    'Sistema de Curtidas',
    buttons, msg
  )
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:163](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:163>) até linha 167.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'curtir':
      case 'pkcurtir':
      case 'like':
      case 'curtida':
        return await cmdLikeProfile(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdLikeProfile — start/dados/src/funcs/pokemon/commands/handler.js:824](../funcoes/F00405.md)
- [likeProfile — start/dados/src/funcs/pokemon/core/trainer.js:732](../funcoes/F00646.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [getProfileLikesCount — start/dados/src/funcs/pokemon/core/trainer.js:750](../funcoes/F00647.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)


# C0621 — !timepk

---
**Comando(s):** `!timepk` / `!pktime` / `!pkparty` / `!pk time` / `!pokemon time` / `!pk pktime` / `!pokemon pktime` / `!pk party` / `!pokemon party` / `!pk pkparty` / `!pokemon pkparty`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdParty — [start/dados/src/funcs/pokemon/commands/handler.js:864](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:864>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:875 — `reply`:

````javascript
reply(sock, msg, isSelf ? `❌ Seu time está vazio! Capture Pokémon para começar.` : `❌ O time de *@${targetName}* está vazio!`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:935 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
    sock,
    msg.key.remoteJid,
    null,
    text,
    'Clique no botão acima para gerenciar ou nos botões rápidos',
    buttons,
    msg,
    imgBuffer
  )
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 865:
````javascript
mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0] ||
                    msg.message?.extendedTextMessage?.contextInfo?.participant
````

Linha 868:
````javascript
targetId = (mentioned && mentioned.includes('@')) ? mentioned : userId
````

Linha 869:
````javascript
isSelf = targetId === userId
````

Linha 871:
````javascript
targetTrainer = getOrCreateTrainer(targetId, groupId)
````

Linha 872:
````javascript
targetName = targetTrainer?.name || targetId.split('@')[0]
````

Linha 873:
````javascript
party = getParty(targetId, groupId)
````

Linha 878:
````javascript
text = isSelf ? `⚡ *_\`SEU TIME POKÉMON\`_* ⚡ (${party.length}/6)\n\n` : `⚡ *_\`TIME DE TREINADOR\`_* ⚡ (@${targetName})\n\n`
````

Linha 879:
````javascript
i = 0
````

Linha 880:
````javascript
p = party[i]
````

Linha 881:
````javascript
hpBar = generateHPBar(p.current_hp, p.stat_hp)
````

Linha 882:
````javascript
statusEmoji = p.status_condition && p.status_condition !== 'none' ? '⚠️' : '✅'
````

Linha 883:
````javascript
xpInfo = getPokemonXpInfo(p.level, p.exp)
````

Linha 884:
````javascript
text += `${i + 1}. ${statusEmoji} ${RARITY_EMOJI[p.rarity] || '⚪'} *${formatPokemonName(p.species_name)}* ${p.is_shiny ? '✨' : ''}${p.is_alpha ? '🔴' : ''} (ID: #${p.id})\n`
````

Linha 885:
````javascript
text += `   Nv.${p.level} | ${hpBar} ${p.current_hp}/${p.stat_hp} HP\n`
````

Linha 886:
````javascript
text += `   ⭐ XP: ${xpInfo.formattedText}\n`
````

Linha 887:
````javascript
text += `   🌿 ${p.nature} | ✨ ${p.ability}\n\n`
````

Linha 890:
````javascript
partyRows = []
````

Linha 909:
````javascript
buttons = isSelf ? [
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '⚙️ GERENCIAR TIME',
        sections: [{ title: 'Ações dos Pokémon do Time', rows: partyRows }]
      })
    },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏥 CURAR TIME', id: `${prefix}pk curar` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 VER BOX', id: `${prefix}pk box` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎒 INVENTÁRIO', id: `${prefix}pk inv` }) }
  ] : [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚔️ DESAFIAR', id: `${prefix}pk batalhar @${targetId.split('@')[0]}` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🤝 TROCAR', id: `${prefix}pk trocar @${targetId.split('@')[0]}` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏥 MEU TIME', id: `${prefix}pk time` }) }
  ]
````

Linha 926:
````javascript
trainer = getOrCreateTrainer(targetId, groupId)
````

Linha 928:
````javascript
imgBuffer = null
````

Linha 930:
````javascript
imgBuffer = await generateTeamCard(trainer, party)
````


### Retorno de cmdParty — [start/dados/src/funcs/pokemon/commands/handler.js:864](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:864>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdParty:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sections: [{ title: 'Ações dos Pokémon do Time', rows: partyRows }] (linha 914)

generateTeamCard(trainer, party)

sendInteractiveMessage(
    sock,
    msg.key.remoteJid,
    null,
    text,
    'Clique no botão acima para gerenciar ou nos botões rápidos',
    buttons,
    msg,
    imgBuffer
  )
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:169](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:169>) até linha 171.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'time':
      case 'party':
        return await cmdParty(sock, msg, userId, groupId, prefix);
````

### Funções vinculadas

- [cmdParty — start/dados/src/funcs/pokemon/commands/handler.js:864](../funcoes/F00406.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [getParty — start/dados/src/funcs/pokemon/core/trainer.js:290](../funcoes/F00627.md)
- [generateHPBar — start/dados/src/funcs/pokemon/commands/handler.js:3857](../funcoes/F00464.md)
- [getPokemonXpInfo — start/dados/src/funcs/pokemon/core/trainer.js:415](../funcoes/F00636.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [generateTeamCard — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:1220](../funcoes/F00388.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [drawTrainerBackground — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:38](../funcoes/F00374.md)
- [drawRoundRectHelper — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:1035](../funcoes/F00386.md)
- [getSpriteUrl — start/dados/src/funcs/pokemon/core/pokeapi.js:1082](../funcoes/F00572.md)
- [loadImageSafe — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:94](../funcoes/F00376.md)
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


# C0622 — !pkcurar

---
**Comando(s):** `!pkcurar` / `!pkheal` / `!centropokemon` / `!pkcentro` / `!pkcentropokemon` / `!pk curar` / `!pokemon curar` / `!pk pkcurar` / `!pokemon pkcurar` / `!pk heal` / `!pokemon heal` / `!pk pkheal` / `!pokemon pkheal` / `!pk centro` / `!pokemon centro` / `!pk pkcentro` / `!pokemon pkcentro` / `!pk centropokemon` / `!pokemon centropokemon` / `!pk pkcentropokemon` / `!pokemon pkcentropokemon`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdCurar — [start/dados/src/funcs/pokemon/commands/handler.js:947](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:947>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:950 — `reply`:

````javascript
reply(sock, msg, '❌ Você não tem nenhum Pokémon no seu time!')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:968 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
      sock, msg.key.remoteJid,
      '🏥 CENTRO POKÉMON',
      `💚 Todos os Pokémon do seu time já estão com **100% de HP e PP**!\n\nNenhuma cura é necessária no momento.`,
      'Time 100% saudável',
      buttons, msg
    )
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:998 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
      sock,
      msg.key.remoteJid,
      '🏥 CENTRO POKÉMON',
      `⏱️ *CENTRO POKÉMON EM RECUPERAÇÃO*\n\nA Enfermeira Joy está atendendo outros Pokémon no momento.\n\n` +
      `⏳ Por favor, aguarde *${timeStr}* para poder curar seu time novamente no Centro Pokémon!\n\n` +
      `💡 _Dica: Você pode comprar e usar Poções do seu inventário a qualquer momento na loja com ${prefix}pk shop!_`,
      'Aguarde o tempo de recarga de 1 hora',
      buttons,
      msg
    )
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1029 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '🏥 CENTRO POKÉMON', text, 'Time 100% restaurado!', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 964:
````javascript
buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏟️ GINÁSIO', id: `${prefix}pk ginasio` }) }
    ]
````

Linha 978:
````javascript
trainer = getOrCreateTrainer(userId, groupId)
````

Linha 979:
````javascript
now = Date.now()
````

Linha 980:
````javascript
lastHeal = trainer.last_heal || 0
````

Linha 981:
````javascript
joyCooldownMin = parseInt(getSystemSetting('pokemon_joy_cooldown_min', '60'))
````

Linha 982:
````javascript
cooldownMinutes = isNaN(joyCooldownMin) ? 60 : joyCooldownMin
````

Linha 983:
````javascript
cooldown = cooldownMinutes * 60 * 1000
````

Linha 986:
````javascript
remaining = cooldown - (now - lastHeal)
````

Linha 987:
````javascript
minutes = Math.floor(remaining / 60000)
````

Linha 988:
````javascript
seconds = Math.floor((remaining % 60000) / 1000)
````

Linha 990:
````javascript
timeStr = minutes > 0 ? `${minutes} min e ${seconds} s` : `${seconds} s`
````

Linha 992:
````javascript
buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎒 INVENTÁRIO', id: `${prefix}pk inv` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🛒 SHOP', id: `${prefix}pk shop` }) }
    ]
````

Linha 1012:
````javascript
healedCount = 0
````

Linha 1021:
````javascript
text = `🏥 *CENTRO POKÉMON* 🏥\n\nA Enfermeira Joy curou a vida e restaurou os movimentos de todos os *${healedCount} Pokémon* do seu time! ✨\n\n⏱️ *Próxima cura gratuita no Centro Pokémon em 1 hora.*`
````

Linha 1023:
````javascript
buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎒 INVENTÁRIO', id: `${prefix}pk inv` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏟️ GINÁSIO', id: `${prefix}pk ginasio` }) }
  ]
````


### Retorno de cmdCurar — [start/dados/src/funcs/pokemon/commands/handler.js:947](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:947>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdCurar:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(
      sock, msg.key.remoteJid,
      '🏥 CENTRO POKÉMON',
      `💚 Todos os Pokémon do seu time já estão com **100% de HP e PP**!\n\nNenhuma cura é necessária no momento.`,
      'Time 100% saudável',
      buttons, msg
    )

sendInteractiveMessage(
      sock,
      msg.key.remoteJid,
      '🏥 CENTRO POKÉMON',
      `⏱️ *CENTRO POKÉMON EM RECUPERAÇÃO*\n\nA Enfermeira Joy está atendendo outros Pokémon no momento.\n\n` +
      `⏳ Por favor, aguarde *${timeStr}* para poder curar seu time novamente no Centro Pokémon!\n\n` +
      `💡 _Dica: Você pode comprar e usar Poções do seu inventário a qualquer momento na loja com ${prefix}pk shop!_`,
      'Aguarde o tempo de recarga de 1 hora',
      buttons,
      msg
    )

sendInteractiveMessage(sock, msg.key.remoteJid, '🏥 CENTRO POKÉMON', text, 'Time 100% restaurado!', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:173](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:173>) até linha 177.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'curar':
      case 'heal':
      case 'centro':
      case 'centropokemon':
        return await cmdCurar(sock, msg, userId, groupId, prefix);
````

### Funções vinculadas

- [cmdCurar — start/dados/src/funcs/pokemon/commands/handler.js:947](../funcoes/F00407.md)
- [getParty — start/dados/src/funcs/pokemon/core/trainer.js:290](../funcoes/F00627.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [getSystemSetting — start/dados/src/funcs/pokemon/core/database.js:599](../funcoes/F00516.md)
- [healPokemon — start/dados/src/funcs/pokemon/core/trainer.js:400](../funcoes/F00635.md)
- [updateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:48](../funcoes/F00617.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [getPokemonById — start/dados/src/funcs/pokemon/core/trainer.js:276](../funcoes/F00626.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [parsePokemon — start/dados/src/funcs/pokemon/core/trainer.js:508](../funcoes/F00638.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [generateMovesForPokemon — start/dados/src/funcs/pokemon/core/trainer.js:652](../funcoes/F00644.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
- [addMove — start/dados/src/funcs/pokemon/core/trainer.js:668](../funcoes/F00645.md)


# C0623 — !pkbox

---
**Comando(s):** `!pkbox` / `!pk box` / `!pokemon box` / `!pk pkbox` / `!pokemon pkbox`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdBox — [start/dados/src/funcs/pokemon/commands/handler.js:1032](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1032>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1041 — `reply`:

````javascript
reply(sock, msg, `📦 Seu Box está vazio! (Todos os seus ${party.length} Pokémon estão no seu time. Use *${prefix}pk time* para ver sua equipe).`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1043 — `reply`:

````javascript
reply(sock, msg, `📦 Seu Box está vazio! Capture Pokémon para começar.`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1090 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
    sock,
    msg.key.remoteJid,
    null,
    text,
    'Selecione no menu acima para equipar no time ou use a navegação',
    buttons,
    msg,
    imgBuffer
  )
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1033:
````javascript
page = parseInt(args[0]) || 1
````

Linha 1034:
````javascript
perPage = 15
````

Linha 1035:
````javascript
box = getBox(userId, groupId, page, perPage)
````

Linha 1036:
````javascript
totalCount = countBoxPokemon(userId)
````

Linha 1039:
````javascript
party = getParty(userId, groupId)
````

Linha 1046:
````javascript
totalPages = Math.max(1, Math.ceil(totalCount / perPage))
````

Linha 1048:
````javascript
text = `📦 *_\`POKÉMON BOX\`_* 📦 (${totalCount} no box) - Página ${page}/${totalPages}\n\n`
````

Linha 1050:
````javascript
xpInfo = getPokemonXpInfo(p.level, p.exp)
````

Linha 1051:
````javascript
text += `#${p.id} ${RARITY_EMOJI[p.rarity] || '⚪'} *${formatPokemonName(p.species_name)}* ${p.is_shiny ? '✨' : ''}${p.is_alpha ? '🔴' : ''} Nv.${p.level} | ⭐ XP: ${xpInfo.formattedText}\n`
````

Linha 1064:
````javascript
buttons = []
````

Linha 1081:
````javascript
trainer = getOrCreateTrainer(userId, groupId)
````

Linha 1083:
````javascript
imgBuffer = null
````

Linha 1085:
````javascript
imgBuffer = await generateBoxCard(trainer, box, page, totalPages)
````


### Retorno de cmdBox — [start/dados/src/funcs/pokemon/commands/handler.js:1032](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1032>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1056:
````javascript
return {
      header: `#${p.id} ${pName} Nv.${p.level}`,
      title: `⚡ Equipar ${pName} no Time`,
      description: `Mover #${p.id} do Box para sua equipe ativa`,
      id: `${prefix}pk equipar ${p.id}`
    };
````

Montagem dos retornos:

Linha 1055:
````javascript
pName = formatPokemonName(p.species_name)
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdBox:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sections: [{ title: `Pokémon no Box (Pág ${page})`, rows: boxRows }] (linha 1070)

generateBoxCard(trainer, box, page, totalPages)

sendInteractiveMessage(
    sock,
    msg.key.remoteJid,
    null,
    text,
    'Selecione no menu acima para equipar no time ou use a navegação',
    buttons,
    msg,
    imgBuffer
  )
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:179](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:179>) até linha 180.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'box':
        return await cmdBox(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdBox — start/dados/src/funcs/pokemon/commands/handler.js:1032](../funcoes/F00408.md)
- [getBox — start/dados/src/funcs/pokemon/core/trainer.js:304](../funcoes/F00628.md)
- [countBoxPokemon — start/dados/src/funcs/pokemon/core/trainer.js:587](../funcoes/F00640.md)
- [getParty — start/dados/src/funcs/pokemon/core/trainer.js:290](../funcoes/F00627.md)
- [getPokemonXpInfo — start/dados/src/funcs/pokemon/core/trainer.js:415](../funcoes/F00636.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [generateBoxCard — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:1377](../funcoes/F00389.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [drawTrainerBackground — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:38](../funcoes/F00374.md)
- [drawRoundRectHelper — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:1035](../funcoes/F00386.md)
- [getSpriteUrl — start/dados/src/funcs/pokemon/core/pokeapi.js:1082](../funcoes/F00572.md)
- [loadImageSafe — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:94](../funcoes/F00376.md)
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


# C0624 — !equipar

---
**Comando(s):** `!equipar` / `!colocar` / `!pkequipar` / `!pkcolocar` / `!pkaddtime` / `!pkpkequipar` / `!pkpkcolocar` / `!pk equipar` / `!pokemon equipar` / `!pk pkequipar` / `!pokemon pkequipar` / `!pk colocar` / `!pokemon colocar` / `!pk pkcolocar` / `!pokemon pkcolocar` / `!pk addtime` / `!pokemon addtime` / `!pk pkaddtime` / `!pokemon pkaddtime` / `!pk pkpkequipar` / `!pokemon pkpkequipar` / `!pk pkpkcolocar` / `!pokemon pkpkcolocar`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdEquipar — [start/dados/src/funcs/pokemon/commands/handler.js:1254](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1254>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1256 — `reply`:

````javascript
reply(sock, msg, `❌ Informe o ID do Pokémon ou do Cosmético que deseja equipar!\nExemplo: *${prefix}pk equipar 15* ou *${prefix}pk equipar bordadourada*`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1265 — `reply`:

````javascript
reply(sock, msg, res.message)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1273 — `reply`:

````javascript
reply(sock, msg, res.message)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1282 — `reply`:

````javascript
reply(sock, msg, res.message)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1288 — `reply`:

````javascript
reply(sock, msg, `❌ Cosmético ou Pokémon com ID "${arg0}" não foi encontrado!\nUse *${prefix}pk fundo*, *${prefix}pk borda* ou *${prefix}pk box* para ver seus itens/Pokémon.`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1293 — `reply`:

````javascript
reply(sock, msg, '❌ Pokémon não encontrado ou não pertence a você!')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1297 — `reply`:

````javascript
reply(sock, msg, `❌ *${formatPokemonName(pokemon.species_name)}* já está no seu time!`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1303 — `reply`:

````javascript
reply(sock, msg, `❌ Seu time já está cheio (máximo 6 Pokémon)!\nGuarde um Pokémon no Box primeiro com *${prefix}guardar [ID]*`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1305 — `reply`:

````javascript
reply(sock, msg, '❌ Não foi possível adicionar o Pokémon ao time.')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1313 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '⚡ TIME ATUALIZADO', `✅ *${formatPokemonName(pokemon.species_name)}* (#${pokemon.id}) Nv.${pokemon.level} foi equipado no seu time!`, 'MMORPG Pokémon', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1259:
````javascript
arg0 = String(args[0]).toLowerCase().trim()
````

Linha 1264:
````javascript
res = equipCosmetic(userId, args[1])
````

Linha 1272:
````javascript
res = equipCosmetic(userId, args[1])
````

Linha 1281:
````javascript
res = equipCosmetic(userId, arg0)
````

Linha 1286:
````javascript
pokemonId = parseInt(arg0)
````

Linha 1291:
````javascript
pokemon = getPokemonById(pokemonId)
````

Linha 1300:
````javascript
res = addToParty(pokemonId, userId)
````

Linha 1308:
````javascript
buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 POKÉMON BOX', id: `${prefix}pk box` }) }
  ]
````


#### cmdFundo — [start/dados/src/funcs/pokemon/commands/handler.js:1102](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1102>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1169 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
    sock, msg.key.remoteJid,
    null,
    text,
    'Cosméticos visuais do Treinador',
    buttons, msg
  )
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1103:
````javascript
trainer = getOrCreateTrainer(userId, groupId)
````

Linha 1104:
````javascript
trainerName = trainer?.name || userId.split('@')[0]
````

Linha 1105:
````javascript
cosmeticsData = getTrainerCosmetics(userId)
````

Linha 1107:
````javascript
fundosOwned = []
````

Linha 1117:
````javascript
currentFundo = getCosmetic(cosmeticsData.equipped_fundo)
````

Linha 1119:
````javascript
text = `🖼️ *_\`GERENCIADOR DE FUNDOS DE PERFIL\`_* 🖼️\n\n`
````

Linha 1120:
````javascript
text += `👤 Treinador: *${trainerName}*\n`
````

Linha 1121:
````javascript
text += `🎨 Fundo Equipado: ${currentFundo ? `${currentFundo.emoji} *${currentFundo.name}*` : '❌ _Nenhum (Padrão)_'}\n\n`
````

Linha 1124:
````javascript
text += `📦 *Seus Fundos Possuídos: (0)*\n`
````

Linha 1125:
````javascript
text += `_Você ainda não possui nenhum fundo no seu inventário._`
````

Linha 1127:
````javascript
text += `📦 *Seus Fundos Disponíveis (${fundosOwned.length}):*\n`
````

Linha 1129:
````javascript
isEquipped = cosmeticsData.equipped_fundo === f.id
````

Linha 1130:
````javascript
text += `• ${f.emoji} *${f.name}* (\`${f.id}\`) ${isEquipped ? '🟢 *(Equipado)*' : ''}\n`
````

Linha 1132:
````javascript
text += `\n💡 Use *${prefix}pk equipar [id_do_fundo]* para equipar ou selecione abaixo:`
````

Linha 1142:
````javascript
buttons = []
````


#### cmdBorda — [start/dados/src/funcs/pokemon/commands/handler.js:1178](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1178>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1245 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
    sock, msg.key.remoteJid,
    null,
    text,
    'Cosméticos visuais do Treinador',
    buttons, msg
  )
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1179:
````javascript
trainer = getOrCreateTrainer(userId, groupId)
````

Linha 1180:
````javascript
trainerName = trainer?.name || userId.split('@')[0]
````

Linha 1181:
````javascript
cosmeticsData = getTrainerCosmetics(userId)
````

Linha 1183:
````javascript
bordasOwned = []
````

Linha 1193:
````javascript
currentBorda = getCosmetic(cosmeticsData.equipped_borda)
````

Linha 1195:
````javascript
text = `🔲 *_\`GERENCIADOR DE BORDAS DE PERFIL\`_* 🔲\n\n`
````

Linha 1196:
````javascript
text += `👤 Treinador: *${trainerName}*\n`
````

Linha 1197:
````javascript
text += `🎨 Borda Equipada: ${currentBorda ? `${currentBorda.emoji} *${currentBorda.name}*` : '❌ _Nenhuma (Padrão)_'}\n\n`
````

Linha 1200:
````javascript
text += `📦 *Suas Bordas Possuídas: (0)*\n`
````

Linha 1201:
````javascript
text += `_Você ainda não possui nenhuma borda no seu inventário._`
````

Linha 1203:
````javascript
text += `📦 *Suas Bordas Disponíveis (${bordasOwned.length}):*\n`
````

Linha 1205:
````javascript
isEquipped = cosmeticsData.equipped_borda === b.id
````

Linha 1206:
````javascript
text += `• ${b.emoji} *${b.name}* (\`${b.id}\`) ${isEquipped ? '🟢 *(Equipada)*' : ''}\n`
````

Linha 1208:
````javascript
text += `\n💡 Use *${prefix}pk equipar [id_da_borda]* para equipar ou selecione abaixo:`
````

Linha 1218:
````javascript
buttons = []
````


### Retorno de cmdEquipar — [start/dados/src/funcs/pokemon/commands/handler.js:1254](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1254>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdEquipar:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '⚡ TIME ATUALIZADO', `✅ *${formatPokemonName(pokemon.species_name)}* (#${pokemon.id}) Nv.${pokemon.level} foi equipado no seu time!`, 'MMORPG Pokémon', buttons, msg)
````


Função cmdFundo:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sections: [{ title: 'Fundos Possuídos', rows: fundoRows }] (linha 1148)

sendInteractiveMessage(
    sock, msg.key.remoteJid,
    null,
    text,
    'Cosméticos visuais do Treinador',
    buttons, msg
  )
````


Função cmdBorda:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sections: [{ title: 'Bordas Possuídas', rows: bordaRows }] (linha 1224)

sendInteractiveMessage(
    sock, msg.key.remoteJid,
    null,
    text,
    'Cosméticos visuais do Treinador',
    buttons, msg
  )
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:182](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:182>) até linha 187.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'equipar':
      case 'colocar':
      case 'addtime':
      case 'pkequipar':
      case 'pkcolocar':
        return await cmdEquipar(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdEquipar — start/dados/src/funcs/pokemon/commands/handler.js:1254](../funcoes/F00411.md)
- [equipCosmetic — start/dados/src/funcs/pokemon/core/cosmetics.js:159](../funcoes/F00507.md)
- [cmdFundo — start/dados/src/funcs/pokemon/commands/handler.js:1102](../funcoes/F00409.md)
- [cmdBorda — start/dados/src/funcs/pokemon/commands/handler.js:1178](../funcoes/F00410.md)
- [getCosmetic — start/dados/src/funcs/pokemon/core/cosmetics.js:90](../funcoes/F00503.md)
- [getPokemonById — start/dados/src/funcs/pokemon/core/trainer.js:276](../funcoes/F00626.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [addToParty — start/dados/src/funcs/pokemon/core/trainer.js:338](../funcoes/F00630.md)
- [getTrainerCosmetics — start/dados/src/funcs/pokemon/core/cosmetics.js:100](../funcoes/F00504.md)
- [saveTrainerCosmetics — start/dados/src/funcs/pokemon/core/cosmetics.js:123](../funcoes/F00505.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [getCosmeticRegistry — start/dados/src/funcs/pokemon/core/cosmetics.js:50](../funcoes/F00502.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parsePokemon — start/dados/src/funcs/pokemon/core/trainer.js:508](../funcoes/F00638.md)
- [getParty — start/dados/src/funcs/pokemon/core/trainer.js:290](../funcoes/F00627.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [getCosmeticsDir — start/dados/src/funcs/pokemon/core/cosmetics.js:17](../funcoes/F00501.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [generateMovesForPokemon — start/dados/src/funcs/pokemon/core/trainer.js:652](../funcoes/F00644.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [addMove — start/dados/src/funcs/pokemon/core/trainer.js:668](../funcoes/F00645.md)


# C0625 — !pkfundo

---
**Comando(s):** `!pkfundo` / `!pkfundos` / `!pkpkfundo` / `!pkpkfundos` / `!pk fundo` / `!pokemon fundo` / `!pk pkfundo` / `!pokemon pkfundo` / `!pk fundos` / `!pokemon fundos` / `!pk pkfundos` / `!pokemon pkfundos` / `!pk pkpkfundo` / `!pokemon pkpkfundo` / `!pk pkpkfundos` / `!pokemon pkpkfundos`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdFundo — [start/dados/src/funcs/pokemon/commands/handler.js:1102](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1102>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1169 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
    sock, msg.key.remoteJid,
    null,
    text,
    'Cosméticos visuais do Treinador',
    buttons, msg
  )
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1103:
````javascript
trainer = getOrCreateTrainer(userId, groupId)
````

Linha 1104:
````javascript
trainerName = trainer?.name || userId.split('@')[0]
````

Linha 1105:
````javascript
cosmeticsData = getTrainerCosmetics(userId)
````

Linha 1107:
````javascript
fundosOwned = []
````

Linha 1117:
````javascript
currentFundo = getCosmetic(cosmeticsData.equipped_fundo)
````

Linha 1119:
````javascript
text = `🖼️ *_\`GERENCIADOR DE FUNDOS DE PERFIL\`_* 🖼️\n\n`
````

Linha 1120:
````javascript
text += `👤 Treinador: *${trainerName}*\n`
````

Linha 1121:
````javascript
text += `🎨 Fundo Equipado: ${currentFundo ? `${currentFundo.emoji} *${currentFundo.name}*` : '❌ _Nenhum (Padrão)_'}\n\n`
````

Linha 1124:
````javascript
text += `📦 *Seus Fundos Possuídos: (0)*\n`
````

Linha 1125:
````javascript
text += `_Você ainda não possui nenhum fundo no seu inventário._`
````

Linha 1127:
````javascript
text += `📦 *Seus Fundos Disponíveis (${fundosOwned.length}):*\n`
````

Linha 1129:
````javascript
isEquipped = cosmeticsData.equipped_fundo === f.id
````

Linha 1130:
````javascript
text += `• ${f.emoji} *${f.name}* (\`${f.id}\`) ${isEquipped ? '🟢 *(Equipado)*' : ''}\n`
````

Linha 1132:
````javascript
text += `\n💡 Use *${prefix}pk equipar [id_do_fundo]* para equipar ou selecione abaixo:`
````

Linha 1142:
````javascript
buttons = []
````


### Retorno de cmdFundo — [start/dados/src/funcs/pokemon/commands/handler.js:1102](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1102>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdFundo:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sections: [{ title: 'Fundos Possuídos', rows: fundoRows }] (linha 1148)

sendInteractiveMessage(
    sock, msg.key.remoteJid,
    null,
    text,
    'Cosméticos visuais do Treinador',
    buttons, msg
  )
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:189](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:189>) até linha 193.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'fundo':
      case 'fundos':
      case 'pkfundo':
      case 'pkfundos':
        return await cmdFundo(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdFundo — start/dados/src/funcs/pokemon/commands/handler.js:1102](../funcoes/F00409.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [getTrainerCosmetics — start/dados/src/funcs/pokemon/core/cosmetics.js:100](../funcoes/F00504.md)
- [getCosmetic — start/dados/src/funcs/pokemon/core/cosmetics.js:90](../funcoes/F00503.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [getCosmeticRegistry — start/dados/src/funcs/pokemon/core/cosmetics.js:50](../funcoes/F00502.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [getCosmeticsDir — start/dados/src/funcs/pokemon/core/cosmetics.js:17](../funcoes/F00501.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)


# C0626 — !pkborda

---
**Comando(s):** `!pkborda` / `!pkbordas` / `!pkpkborda` / `!pkpkbordas` / `!pk borda` / `!pokemon borda` / `!pk pkborda` / `!pokemon pkborda` / `!pk bordas` / `!pokemon bordas` / `!pk pkbordas` / `!pokemon pkbordas` / `!pk pkpkborda` / `!pokemon pkpkborda` / `!pk pkpkbordas` / `!pokemon pkpkbordas`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdBorda — [start/dados/src/funcs/pokemon/commands/handler.js:1178](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1178>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1245 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
    sock, msg.key.remoteJid,
    null,
    text,
    'Cosméticos visuais do Treinador',
    buttons, msg
  )
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1179:
````javascript
trainer = getOrCreateTrainer(userId, groupId)
````

Linha 1180:
````javascript
trainerName = trainer?.name || userId.split('@')[0]
````

Linha 1181:
````javascript
cosmeticsData = getTrainerCosmetics(userId)
````

Linha 1183:
````javascript
bordasOwned = []
````

Linha 1193:
````javascript
currentBorda = getCosmetic(cosmeticsData.equipped_borda)
````

Linha 1195:
````javascript
text = `🔲 *_\`GERENCIADOR DE BORDAS DE PERFIL\`_* 🔲\n\n`
````

Linha 1196:
````javascript
text += `👤 Treinador: *${trainerName}*\n`
````

Linha 1197:
````javascript
text += `🎨 Borda Equipada: ${currentBorda ? `${currentBorda.emoji} *${currentBorda.name}*` : '❌ _Nenhuma (Padrão)_'}\n\n`
````

Linha 1200:
````javascript
text += `📦 *Suas Bordas Possuídas: (0)*\n`
````

Linha 1201:
````javascript
text += `_Você ainda não possui nenhuma borda no seu inventário._`
````

Linha 1203:
````javascript
text += `📦 *Suas Bordas Disponíveis (${bordasOwned.length}):*\n`
````

Linha 1205:
````javascript
isEquipped = cosmeticsData.equipped_borda === b.id
````

Linha 1206:
````javascript
text += `• ${b.emoji} *${b.name}* (\`${b.id}\`) ${isEquipped ? '🟢 *(Equipada)*' : ''}\n`
````

Linha 1208:
````javascript
text += `\n💡 Use *${prefix}pk equipar [id_da_borda]* para equipar ou selecione abaixo:`
````

Linha 1218:
````javascript
buttons = []
````


### Retorno de cmdBorda — [start/dados/src/funcs/pokemon/commands/handler.js:1178](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1178>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdBorda:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sections: [{ title: 'Bordas Possuídas', rows: bordaRows }] (linha 1224)

sendInteractiveMessage(
    sock, msg.key.remoteJid,
    null,
    text,
    'Cosméticos visuais do Treinador',
    buttons, msg
  )
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:195](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:195>) até linha 199.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'borda':
      case 'bordas':
      case 'pkborda':
      case 'pkbordas':
        return await cmdBorda(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdBorda — start/dados/src/funcs/pokemon/commands/handler.js:1178](../funcoes/F00410.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [getTrainerCosmetics — start/dados/src/funcs/pokemon/core/cosmetics.js:100](../funcoes/F00504.md)
- [getCosmetic — start/dados/src/funcs/pokemon/core/cosmetics.js:90](../funcoes/F00503.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [getCosmeticRegistry — start/dados/src/funcs/pokemon/core/cosmetics.js:50](../funcoes/F00502.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [getCosmeticsDir — start/dados/src/funcs/pokemon/core/cosmetics.js:17](../funcoes/F00501.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)


# C0627 — !pkdesequipar

---
**Comando(s):** `!pkdesequipar` / `!pkpkdesequipar` / `!pk desequipar` / `!pokemon desequipar` / `!pk pkdesequipar` / `!pokemon pkdesequipar` / `!pk pkpkdesequipar` / `!pokemon pkpkdesequipar`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdDesequipar — [start/dados/src/funcs/pokemon/commands/handler.js:1316](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1316>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1322 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
      sock, msg.key.remoteJid,
      '🎨 DESEQUIPAR COSMÉTICO',
      'Escolha nos botões abaixo qual cosmético deseja desequipar:',
      'Fundos e Bordas de Perfil',
      buttons, msg
    )
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1333 — `reply`:

````javascript
reply(sock, msg, res.message)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1318:
````javascript
buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🖼️ DESEQUIPAR FUNDO', id: `${prefix}pk desequipar fundo` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🔲 DESEQUIPAR BORDA', id: `${prefix}pk desequipar borda` }) }
    ]
````

Linha 1331:
````javascript
type = String(args[0]).toLowerCase().trim()
````

Linha 1332:
````javascript
res = unequipCosmetic(userId, type)
````


### Retorno de cmdDesequipar — [start/dados/src/funcs/pokemon/commands/handler.js:1316](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1316>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdDesequipar:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(
      sock, msg.key.remoteJid,
      '🎨 DESEQUIPAR COSMÉTICO',
      'Escolha nos botões abaixo qual cosmético deseja desequipar:',
      'Fundos e Bordas de Perfil',
      buttons, msg
    )
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:201](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:201>) até linha 203.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'desequipar':
      case 'pkdesequipar':
        return await cmdDesequipar(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdDesequipar — start/dados/src/funcs/pokemon/commands/handler.js:1316](../funcoes/F00412.md)
- [unequipCosmetic — start/dados/src/funcs/pokemon/core/cosmetics.js:190](../funcoes/F00508.md)
- [getTrainerCosmetics — start/dados/src/funcs/pokemon/core/cosmetics.js:100](../funcoes/F00504.md)
- [getCosmetic — start/dados/src/funcs/pokemon/core/cosmetics.js:90](../funcoes/F00503.md)
- [saveTrainerCosmetics — start/dados/src/funcs/pokemon/core/cosmetics.js:123](../funcoes/F00505.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [getCosmeticRegistry — start/dados/src/funcs/pokemon/core/cosmetics.js:50](../funcoes/F00502.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [getCosmeticsDir — start/dados/src/funcs/pokemon/core/cosmetics.js:17](../funcoes/F00501.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)


# C0628 — !guardar

---
**Comando(s):** `!guardar` / `!remover` / `!pkguardar` / `!pkremover` / `!pkremtime` / `!pkpkguardar` / `!pkpkremover` / `!pk guardar` / `!pokemon guardar` / `!pk pkguardar` / `!pokemon pkguardar` / `!pk remover` / `!pokemon remover` / `!pk pkremover` / `!pokemon pkremover` / `!pk remtime` / `!pokemon remtime` / `!pk pkremtime` / `!pokemon pkremtime` / `!pk pkpkguardar` / `!pokemon pkpkguardar` / `!pk pkpkremover` / `!pokemon pkpkremover`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdGuardar — [start/dados/src/funcs/pokemon/commands/handler.js:1336](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1336>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1339 — `reply`:

````javascript
reply(sock, msg, `❌ Use: *${prefix}guardar [ID do Pokémon]*\n\n💡 Exemplo: *${prefix}guardar 15*\n(Veja os IDs dos Pokémon do seu time com *${prefix}time*)`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1344 — `reply`:

````javascript
reply(sock, msg, '❌ Pokémon não encontrado ou não pertence a você!')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1348 — `reply`:

````javascript
reply(sock, msg, `❌ *${formatPokemonName(pokemon.species_name)}* já está guardado no Box!`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1353 — `reply`:

````javascript
reply(sock, msg, '❌ Você não pode guardar seu único Pokémon do time! Você precisa manter pelo menos 1 Pokémon.')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1363 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '📦 POKÉMON GUARDADO', `✅ *${formatPokemonName(pokemon.species_name)}* (#${pokemon.id}) foi movido para o seu Box com sucesso!`, 'MMORPG Pokémon', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1337:
````javascript
pokemonId = parseInt(args[0])
````

Linha 1342:
````javascript
pokemon = getPokemonById(pokemonId)
````

Linha 1358:
````javascript
buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 POKÉMON BOX', id: `${prefix}pk box` }) }
  ]
````


### Retorno de cmdGuardar — [start/dados/src/funcs/pokemon/commands/handler.js:1336](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1336>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdGuardar:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '📦 POKÉMON GUARDADO', `✅ *${formatPokemonName(pokemon.species_name)}* (#${pokemon.id}) foi movido para o seu Box com sucesso!`, 'MMORPG Pokémon', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:205](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:205>) até linha 210.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'guardar':
      case 'remover':
      case 'remtime':
      case 'pkguardar':
      case 'pkremover':
        return await cmdGuardar(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdGuardar — start/dados/src/funcs/pokemon/commands/handler.js:1336](../funcoes/F00413.md)
- [getPokemonById — start/dados/src/funcs/pokemon/core/trainer.js:276](../funcoes/F00626.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [getParty — start/dados/src/funcs/pokemon/core/trainer.js:290](../funcoes/F00627.md)
- [removeFromParty — start/dados/src/funcs/pokemon/core/trainer.js:351](../funcoes/F00631.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parsePokemon — start/dados/src/funcs/pokemon/core/trainer.js:508](../funcoes/F00638.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [generateMovesForPokemon — start/dados/src/funcs/pokemon/core/trainer.js:652](../funcoes/F00644.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [addMove — start/dados/src/funcs/pokemon/core/trainer.js:668](../funcoes/F00645.md)


# C0629 — !lider

---
**Comando(s):** `!lider` / `!lead` / `!pklider` / `!pklead` / `!pkpklider` / `!pkpklead` / `!pk lider` / `!pokemon lider` / `!pk pklider` / `!pokemon pklider` / `!pk lead` / `!pokemon lead` / `!pk pklead` / `!pokemon pklead` / `!pk pkpklider` / `!pokemon pkpklider` / `!pk pkpklead` / `!pokemon pkpklead`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdLider — [start/dados/src/funcs/pokemon/commands/handler.js:1366](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1366>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1369 — `reply`:

````javascript
reply(sock, msg, `❌ Use: *${prefix}lider [ID do Pokémon]*\n\n💡 Exemplo: *${prefix}lider 15*`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1374 — `reply`:

````javascript
reply(sock, msg, '❌ Pokémon não encontrado ou não pertence a você!')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1378 — `reply`:

````javascript
reply(sock, msg, `❌ *${formatPokemonName(pokemon.species_name)}* precisa estar no seu time para se tornar líder!\nEquipe-o primeiro com *${prefix}equipar ${pokemonId}*`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1387 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '👑 NOVO LÍDER DE TIME', `⭐ *${formatPokemonName(pokemon.species_name)}* (#${pokemon.id}) agora é o líder (slot 1) do seu time!`, 'MMORPG Pokémon', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1367:
````javascript
pokemonId = parseInt(args[0])
````

Linha 1372:
````javascript
pokemon = getPokemonById(pokemonId)
````

Linha 1383:
````javascript
buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) }
  ]
````


### Retorno de cmdLider — [start/dados/src/funcs/pokemon/commands/handler.js:1366](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1366>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdLider:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '👑 NOVO LÍDER DE TIME', `⭐ *${formatPokemonName(pokemon.species_name)}* (#${pokemon.id}) agora é o líder (slot 1) do seu time!`, 'MMORPG Pokémon', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:212](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:212>) até linha 216.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'lider':
      case 'lead':
      case 'pklider':
      case 'pklead':
        return await cmdLider(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdLider — start/dados/src/funcs/pokemon/commands/handler.js:1366](../funcoes/F00414.md)
- [getPokemonById — start/dados/src/funcs/pokemon/core/trainer.js:276](../funcoes/F00626.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [setLeadPokemon — start/dados/src/funcs/pokemon/core/trainer.js:364](../funcoes/F00632.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parsePokemon — start/dados/src/funcs/pokemon/core/trainer.js:508](../funcoes/F00638.md)
- [getParty — start/dados/src/funcs/pokemon/core/trainer.js:290](../funcoes/F00627.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [generateMovesForPokemon — start/dados/src/funcs/pokemon/core/trainer.js:652](../funcoes/F00644.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [addMove — start/dados/src/funcs/pokemon/core/trainer.js:668](../funcoes/F00645.md)


# C0630 — !pokedex

---
**Comando(s):** `!pokedex` / `!dex` / `!pkdex` / `!pkpokedex` / `!pk pokedex` / `!pokemon pokedex` / `!pk pkpokedex` / `!pokemon pkpokedex` / `!pk dex` / `!pokemon dex` / `!pk pkdex` / `!pokemon pkdex`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdPokedex — [start/dados/src/funcs/pokemon/commands/handler.js:1390](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1390>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1405 — `reply`:

````javascript
reply(sock, msg, `❌ Pokémon *${query}* não encontrado!`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1418 — `sendImage`:

````javascript
sendImage(sock, msg, imgBuffer, caption)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1426 — `reply`:

````javascript
reply(sock, msg, caption)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1476 — `sendImage`:

````javascript
sendImage(sock, msg, imgBuffer, text)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1479 — `reply`:

````javascript
reply(sock, msg, text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1391:
````javascript
db = getDB()
````

Linha 1392:
````javascript
trainer = getOrCreateTrainer(userId, groupId)
````

Linha 1395:
````javascript
pokedexRows = db.prepare('SELECT species_id FROM pokedex WHERE trainer_id = ?').all(userId)
````

Linha 1396:
````javascript
caughtSpeciesIds = new Set(pokedexRows.map(r => r.species_id))
````

Linha 1397:
````javascript
count = caughtSpeciesIds.size
````

Linha 1398:
````javascript
total = 1025
````

Linha 1399:
````javascript
percent = ((count / total) * 100).toFixed(2)
````

Linha 1403:
````javascript
query = args.join(' ').toLowerCase()
````

Linha 1404:
````javascript
pokeData = await getPokemon(isNaN(query) ? query : parseInt(query))
````

Linha 1407:
````javascript
speciesData = await getPokemonSpecies(pokeData.id)
````

Linha 1408:
````javascript
isCaught = db.prepare('SELECT id FROM pokedex WHERE trainer_id = ? AND species_id = ?')
      .get(userId, pokeData.id)
````

Linha 1412:
````javascript
imgBuffer = await generatePokedexCard(pokeData, speciesData)
````

Linha 1413:
````javascript
types = pokeData.types.map(t => `${TYPE_EMOJI[t.type.name] || ''} ${TYPE_PT[t.type.name] || t.type.name}`).join(' | ')
````

Linha 1414:
````javascript
caption = `${isCaught ? '✅' : '🔒'} *#${String(pokeData.id).padStart(4, '0')} ${formatPokemonName(pokeData.name)}*\n${types}\n${isCaught ? 'Status: CAPTURADO!' : 'Status: NÃO CAPTURADO'}\n\n📖 *Sua Pokédex:* ${count}/${total} (${percent}%)`
````

Linha 1416:
````javascript
caption += `\n\n🔍 *Busca:* "${pokeData.originalQuery}" → *${formatPokemonName(pokeData.name)}*`
````

Linha 1421:
````javascript
types = pokeData.types.map(t => TYPE_PT[t.type.name] || t.type.name).join('/')
````

Linha 1422:
````javascript
caption = `${isCaught ? '✅' : '🔒'} *#${String(pokeData.id).padStart(4, '0')} ${formatPokemonName(pokeData.name)}*\nTipo: ${types}\n${isCaught ? 'Status: CAPTURADO!' : 'Status: NÃO CAPTURADO'}\n\n📖 *Sua Pokédex:* ${count}/${total} (${percent}%)`
````

Linha 1424:
````javascript
caption += `\n\n🔍 *Busca:* "${pokeData.originalQuery}" → *${formatPokemonName(pokeData.name)}*`
````

Linha 1430:
````javascript
genRanges = [
      { name: 'Gen 1 (Kanto)', min: 1, max: 151 },
      { name: 'Gen 2 (Johto)', min: 152, max: 251 },
      { name: 'Gen 3 (Hoenn)', min: 252, max: 386 },
      { name: 'Gen 4 (Sinnoh)', min: 387, max: 493 },
      { name: 'Gen 5 (Unova)', min: 494, max: 649 },
      { name: 'Gen 6 (Kalos)', min: 650, max: 721 },
      { name: 'Gen 7 (Alola)', min: 722, max: 809 },
      { name: 'Gen 8 (Galar)', min: 810, max: 905 },
      { name: 'Gen 9 (Paldea)', min: 906, max: 1025 },
    ]
````

Linha 1442:
````javascript
genStats = genRanges.map(g => {
      let c = 0;
      const t = g.max - g.min + 1;
      for (let id = g.min; id <= g.max; id++) {
        if (caughtSpeciesIds.has(id)) c++;
      }
      const pct = ((c / t) * 100).toFixed(1);
      return { ...g, count: c, total: t, pct };
    })
````

Linha 1443:
````javascript
c = 0
````

Linha 1444:
````javascript
t = g.max - g.min + 1
````

Linha 1445:
````javascript
id = g.min
````

Linha 1448:
````javascript
pct = ((c / t) * 100).toFixed(1)
````

Linha 1452:
````javascript
lead = getLeadPokemon(userId, groupId)
````

Linha 1454:
````javascript
rankTitle = '🌱 Novato Pokédex'
````

Linha 1456:
````javascript
rankTitle = '🌟 Mestre Supremo'
````

Linha 1457:
````javascript
rankTitle = '👑 Lenda da Pokédex'
````

Linha 1458:
````javascript
rankTitle = '🏆 Mestre Pokédex'
````

Linha 1459:
````javascript
rankTitle = '⭐ Especialista Regional'
````

Linha 1460:
````javascript
rankTitle = '🎒 Colecionador Experiente'
````

Linha 1461:
````javascript
rankTitle = '🔍 Pesquisador Pokémon'
````

Linha 1463:
````javascript
text = `📖 *POKÉDEX NACIONAL DE ${trainer.name || 'TREINADOR'}*\n\n`
````

Linha 1464:
````javascript
text += `📊 *Progresso Geral:*\n`
````

Linha 1465:
````javascript
text += `✅ *Capturados:* ${count}/${total}\n`
````

Linha 1466:
````javascript
text += `📈 *Conclusão:* *${percent}%*\n`
````

Linha 1467:
````javascript
text += `🏆 *Ranque Pokédex:* ${rankTitle}\n\n`
````

Linha 1468:
````javascript
text += `🌍 *Progresso por Geração:*\n`
````

Linha 1470:
````javascript
text += `• *${g.name}:* ${g.count}/${g.total} (${g.pct}%)\n`
````

Linha 1472:
````javascript
text += `\n💡 Use *!dex [nome/número]* para ver detalhes de um Pokémon.`
````

Linha 1475:
````javascript
imgBuffer = await generatePokedexOverviewCard(trainer, count, total, genStats, lead)
````


### Retorno de cmdPokedex — [start/dados/src/funcs/pokemon/commands/handler.js:1390](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1390>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1449:
````javascript
return { ...g, count: c, total: t, pct };
````

Montagem dos retornos:

Linha 1391:
````javascript
db = getDB()
````

Linha 1395:
````javascript
pokedexRows = db.prepare('SELECT species_id FROM pokedex WHERE trainer_id = ?').all(userId)
````

Linha 1396:
````javascript
caughtSpeciesIds = new Set(pokedexRows.map(r => r.species_id))
````

Linha 1397:
````javascript
count = caughtSpeciesIds.size
````

Linha 1398:
````javascript
total = 1025
````

Linha 1443:
````javascript
c = 0
````

Linha 1444:
````javascript
t = g.max - g.min + 1
````

Linha 1448:
````javascript
pct = ((c / t) * 100).toFixed(1)
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdPokedex:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
generatePokedexCard(pokeData, speciesData)

generatePokedexOverviewCard(trainer, count, total, genStats, lead)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:218](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:218>) até linha 220.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'pokedex':
      case 'dex':
        return await cmdPokedex(sock, msg, userId, groupId, args);
````

### Funções vinculadas

- [cmdPokedex — start/dados/src/funcs/pokemon/commands/handler.js:1390](../funcoes/F00415.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [getPokemon — start/dados/src/funcs/pokemon/core/pokeapi.js:348](../funcoes/F00557.md)
- [getPokemonSpecies — start/dados/src/funcs/pokemon/core/pokeapi.js:474](../funcoes/F00558.md)
- [generatePokedexCard — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:470](../funcoes/F00381.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [getLeadPokemon — start/dados/src/funcs/pokemon/core/trainer.js:321](../funcoes/F00629.md)
- [generatePokedexOverviewCard — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:304](../funcoes/F00379.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [getOfficialArtUrl — start/dados/src/funcs/pokemon/core/pokeapi.js:1090](../funcoes/F00573.md)
- [loadImageSafe — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:94](../funcoes/F00376.md)
- [drawRoundRectHelper — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:1035](../funcoes/F00386.md)
- [drawTrainerBackground — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:38](../funcoes/F00374.md)
- [getEquippedCosmetics — start/dados/src/funcs/pokemon/core/cosmetics.js:228](../funcoes/F00509.md)
- [drawGlassRect — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:278](../funcoes/F00378.md)
- [drawText — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:2126](../funcoes/F00394.md)
- [drawTrainerBorder — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:57](../funcoes/F00375.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [getCosmeticCanvasImage — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:24](../funcoes/F00373.md)
- [getTrainerCosmetics — start/dados/src/funcs/pokemon/core/cosmetics.js:100](../funcoes/F00504.md)
- [getCosmetic — start/dados/src/funcs/pokemon/core/cosmetics.js:90](../funcoes/F00503.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
- [getCosmeticRegistry — start/dados/src/funcs/pokemon/core/cosmetics.js:50](../funcoes/F00502.md)
- [getCosmeticsDir — start/dados/src/funcs/pokemon/core/cosmetics.js:17](../funcoes/F00501.md)


# C0631 — !pkinfo

---
**Comando(s):** `!pkinfo` / `!pkpkinfo` / `!pk pkinfo` / `!pokemon pkinfo` / `!pk pkpkinfo` / `!pokemon pkpkinfo` / `!pk info` / `!pokemon info`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdPokemonInfo — [start/dados/src/funcs/pokemon/commands/handler.js:1484](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1484>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1486 — `reply`:

````javascript
reply(sock, msg, '❌ Use: !pkinfo [ID do Pokémon]')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1490 — `reply`:

````javascript
reply(sock, msg, '❌ Pokémon não encontrado!')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1498 — `sendImage`:

````javascript
sendImage(sock, msg, imgBuffer, text)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1511 — `reply`:

````javascript
reply(sock, msg, text)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1485:
````javascript
pokemonId = parseInt(args[0])
````

Linha 1488:
````javascript
pokemon = getPokemonById(pokemonId)
````

Linha 1494:
````javascript
trainer = getOrCreateTrainer(userId, groupId)
````

Linha 1495:
````javascript
imgBuffer = await generatePokemonCard(pokemon, trainer.name || userId.split('@')[0])
````

Linha 1496:
````javascript
xpInfo = getPokemonXpInfo(pokemon.level, pokemon.exp)
````

Linha 1497:
````javascript
text = `${RARITY_EMOJI[pokemon.rarity] || '⚪'} *${formatPokemonName(pokemon.species_name)}* ${pokemon.is_shiny ? '✨' : ''}${pokemon.is_alpha ? '🔴' : ''}\nNv.${pokemon.level} | ID: ${pokemon.id}\n⭐ XP: ${xpInfo.formattedText}`
````

Linha 1500:
````javascript
p = pokemon
````

Linha 1501:
````javascript
xpInfo = getPokemonXpInfo(p.level, p.exp)
````

Linha 1502:
````javascript
text = `${RARITY_EMOJI[p.rarity] || '⚪'} *${formatPokemonName(p.species_name)}* ${p.is_shiny ? '✨' : ''}\n\n`
````

Linha 1503:
````javascript
text += `⚔️ Nível: ${p.level} | 🌿 ${p.nature}\n`
````

Linha 1504:
````javascript
text += `⭐ XP: ${xpInfo.formattedText}\n`
````

Linha 1505:
````javascript
text += `✨ Habilidade: ${p.ability}\n`
````

Linha 1506:
````javascript
text += `❤️ HP: ${p.current_hp}/${p.stat_hp}\n`
````

Linha 1507:
````javascript
text += `⚔️ ATK: ${p.stat_atk} | 🛡️ DEF: ${p.stat_def}\n`
````

Linha 1508:
````javascript
text += `💫 SPA: ${p.stat_spa} | 💎 SPD: ${p.stat_spd}\n`
````

Linha 1509:
````javascript
text += `⚡ SPE: ${p.stat_spe}\n`
````

Linha 1510:
````javascript
text += `🎯 IVs: HP${p.iv_hp}/ATK${p.iv_atk}/DEF${p.iv_def}/SPA${p.iv_spa}/SPD${p.iv_spd}/SPE${p.iv_spe}`
````


### Retorno de cmdPokemonInfo — [start/dados/src/funcs/pokemon/commands/handler.js:1484](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1484>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdPokemonInfo:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
generatePokemonCard(pokemon, trainer.name || userId.split('@')[0])
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:222](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:222>) até linha 224.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'pkinfo':
      case 'info':
        return await cmdPokemonInfo(sock, msg, userId, groupId, args);
````

### Funções vinculadas

- [cmdPokemonInfo — start/dados/src/funcs/pokemon/commands/handler.js:1484](../funcoes/F00416.md)
- [getPokemonById — start/dados/src/funcs/pokemon/core/trainer.js:276](../funcoes/F00626.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [generatePokemonCard — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:113](../funcoes/F00377.md)
- [getPokemonXpInfo — start/dados/src/funcs/pokemon/core/trainer.js:415](../funcoes/F00636.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parsePokemon — start/dados/src/funcs/pokemon/core/trainer.js:508](../funcoes/F00638.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [getEquippedCosmetics — start/dados/src/funcs/pokemon/core/cosmetics.js:228](../funcoes/F00509.md)
- [drawTrainerBackground — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:38](../funcoes/F00374.md)
- [getSpriteUrl — start/dados/src/funcs/pokemon/core/pokeapi.js:1082](../funcoes/F00572.md)
- [loadImageSafe — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:94](../funcoes/F00376.md)
- [drawTrainerBorder — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:57](../funcoes/F00375.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [generateMovesForPokemon — start/dados/src/funcs/pokemon/core/trainer.js:652](../funcoes/F00644.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
- [getTrainerCosmetics — start/dados/src/funcs/pokemon/core/cosmetics.js:100](../funcoes/F00504.md)
- [getCosmetic — start/dados/src/funcs/pokemon/core/cosmetics.js:90](../funcoes/F00503.md)
- [getCosmeticCanvasImage — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:24](../funcoes/F00373.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [addMove — start/dados/src/funcs/pokemon/core/trainer.js:668](../funcoes/F00645.md)
- [getCosmeticRegistry — start/dados/src/funcs/pokemon/core/cosmetics.js:50](../funcoes/F00502.md)
- [getCosmeticsDir — start/dados/src/funcs/pokemon/core/cosmetics.js:17](../funcoes/F00501.md)


# C0632 — !pkcatch

---
**Comando(s):** `!pkcatch` / `!pkcapturar` / `!capturar` / `!catch` / `!pk catch` / `!pokemon catch` / `!pk pkcatch` / `!pokemon pkcatch` / `!pk capturar` / `!pokemon capturar` / `!pk pkcapturar` / `!pokemon pkcapturar`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdCatch — [start/dados/src/funcs/pokemon/commands/handler.js:1610](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1610>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1614 — `reply`:

````javascript
reply(sock, msg, '❌ Não há nenhum Pokémon selvagem aqui agora!\n\nPokémon aparecem automaticamente no grupo.')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1659 — `reply`:

````javascript
reply(sock, msg, finalMsg)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1661 — `reply`:

````javascript
reply(sock, msg, result.message)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1622:
````javascript
ballType = args[0].toLowerCase()
````

Linha 1629:
````javascript
result = await attemptCapture(userId, groupId, ballType)
````

Linha 1645:
````javascript
finalMsg = result.message
````

Linha 1647:
````javascript
finalMsg += `\n\n🏆 *CONQUISTA DESBLOQUEADA!*\n`
````

Linha 1649:
````javascript
finalMsg += `${ach.emoji} *${ach.name}*\n`
````

Linha 1656:
````javascript
finalMsg += `\n\n✨ *${formatPokemonName(result.pokemon.species_name)}* pode evoluir! Use *${prefix}evoluir ${result.pokemon.id}*`
````


#### sendInteractiveCaptureMenu — [start/dados/src/funcs/pokemon/commands/handler.js:1515](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1515>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1518 — `reply`:

````javascript
reply(sock, msg, '❌ Não há nenhum Pokémon selvagem aqui agora!\n\nPokémon aparecem automaticamente no grupo.')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1602 — `sendMessage`:

````javascript
sock.sendMessage(msg.key.remoteJid, { interactiveMessage }, { quoted: msg })
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1606 — `reply`:

````javascript
reply(sock, msg, fallbackText)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1516:
````javascript
spawn = getActiveSpawn(groupId)
````

Linha 1522:
````javascript
trainerRow = db.prepare('SELECT settings FROM trainers WHERE id = ?').get(userId)
````

Linha 1523:
````javascript
settings = JSON.parse(trainerRow?.settings || '{}')
````

Linha 1524:
````javascript
userBalls = settings.balls || {}
````

Linha 1525:
````javascript
userBerries = settings.berries || {}
````

Linha 1527:
````javascript
ballRows = Object.entries(POKEBALLS).map(([key, ball]) => {
    const qty = userBalls[key] || 0;
    return {
      header: `${ball.emoji} Qtd: ${qty}x`,
      title: ball.name,
      description: `${ball.description} | Taxa: ${ball.catchRate}x`,
      id: `${prefix}pk capturar ${key}`
    };
  })
````

Linha 1528:
````javascript
qty = userBalls[key] || 0
````

Linha 1537:
````javascript
berryRows = Object.entries(BERRIES).map(([key, berry]) => {
    const qty = userBerries[key] || 0;
    return {
      header: `${berry.emoji} Qtd: ${qty}x`,
      title: berry.name,
      description: `Bônus: ${berry.catchBonus}x na taxa de captura`,
      id: `${prefix}pk berry ${key}`
    };
  })
````

Linha 1538:
````javascript
qty = userBerries[key] || 0
````

Linha 1547:
````javascript
buttons = [
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '🔴 ESCOLHER POKÉBOLA',
        sections: [{ title: '🎒 Suas Pokébolas', rows: ballRows }]
      })
    },
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '🍓 USAR BERRY',
        sections: [{ title: '🎒 Suas Berries', rows: berryRows }]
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

Linha 1585:
````javascript
spawnText = formatSpawnMessage(spawn)
````

Linha 1586:
````javascript
text = `${spawnText}\n\n🎯 *MENU DE CAPTURA POKÉMON*\n\nSelecione a Pokébola ou Berry desejada nos botões abaixo:`
````

Linha 1588:
````javascript
interactiveMessage = {
    header: {
      title: '🎯 CAPTURA POKÉMON',
      hasMediaAttachment: false
    },
    body: { text },
    footer: { text: 'Escolha seu item de captura' },
    nativeFlowMessage: {
      buttons,
      messageVersion: 1
    }
  }
````

Linha 1605:
````javascript
fallbackText = `${text}\n\n💡 Use *${prefix}capturar [bola]* (ex: ${prefix}capturar ultraball)`
````


### Retorno de cmdCatch — [start/dados/src/funcs/pokemon/commands/handler.js:1610](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1610>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdCatch:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveCaptureMenu(sock, msg, userId, groupId, prefix)

sendInteractiveCaptureMenu(sock, msg, userId, groupId, prefix)
````


Função sendInteractiveCaptureMenu:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sections: [{ title: '🎒 Suas Pokébolas', rows: ballRows }] (linha 1552)

sections: [{ title: '🎒 Suas Berries', rows: berryRows }] (linha 1559)

nativeFlowMessage: {
      buttons,
      messageVersion: 1
    } (linha 1595)

buttons: buttons (linha 1596)

interactiveMessage: interactiveMessage (linha 1602)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:227](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:227>) até linha 229.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'catch':
      case 'capturar':
        return await cmdCatch(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdCatch — start/dados/src/funcs/pokemon/commands/handler.js:1610](../funcoes/F00418.md)
- [getActiveSpawn — start/dados/src/funcs/pokemon/core/spawn.js:635](../funcoes/F00587.md)
- [sendInteractiveCaptureMenu — start/dados/src/funcs/pokemon/commands/handler.js:1515](../funcoes/F00417.md)
- [attemptCapture — start/dados/src/funcs/pokemon/core/capture.js:195](../funcoes/F00498.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [checkAchievements — start/dados/src/funcs/pokemon/economy/achievements.js:109](../funcoes/F00650.md)
- [updateQuestProgress — start/dados/src/funcs/pokemon/economy/achievements.js:220](../funcoes/F00653.md)
- [checkLevelUpEvolution — start/dados/src/funcs/pokemon/core/evolution.js:351](../funcoes/F00532.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [formatSpawnMessage — start/dados/src/funcs/pokemon/core/spawn.js:672](../funcoes/F00590.md)
- [calculateCatchRate — start/dados/src/funcs/pokemon/core/capture.js:103](../funcoes/F00496.md)
- [refundCaptureItem — start/dados/src/funcs/pokemon/core/capture.js:174](../funcoes/F00497.md)
- [createPokemon — start/dados/src/funcs/pokemon/core/trainer.js:135](../funcoes/F00624.md)
- [getParty — start/dados/src/funcs/pokemon/core/trainer.js:290](../funcoes/F00627.md)
- [addToParty — start/dados/src/funcs/pokemon/core/trainer.js:338](../funcoes/F00630.md)
- [addCoins — start/dados/src/funcs/pokemon/core/trainer.js:59](../funcoes/F00618.md)
- [addTrainerExp — start/dados/src/funcs/pokemon/core/trainer.js:82](../funcoes/F00620.md)
- [addLog — start/dados/src/funcs/pokemon/core/logger.js:25](../funcoes/F00545.md)
- [buildCaptureMessage — start/dados/src/funcs/pokemon/core/capture.js:376](../funcoes/F00499.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [check — start/dados/src/funcs/pokemon/economy/achievements.js:115](../funcoes/F00651.md)
- [getDailyQuests — start/dados/src/funcs/pokemon/economy/achievements.js:198](../funcoes/F00652.md)
- [getPokemonById — start/dados/src/funcs/pokemon/core/trainer.js:276](../funcoes/F00626.md)
- [checkEvolutionConditions — start/dados/src/funcs/pokemon/core/evolution.js:63](../funcoes/F00527.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [getPokemon — start/dados/src/funcs/pokemon/core/pokeapi.js:348](../funcoes/F00557.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
- [getRandomNature — start/dados/src/funcs/pokemon/core/pokeapi.js:1016](../funcoes/F00570.md)
- [generateIVs — start/dados/src/funcs/pokemon/core/pokeapi.js:994](../funcoes/F00567.md)
- [generateEVs — start/dados/src/funcs/pokemon/core/pokeapi.js:1009](../funcoes/F00569.md)
- [calculateStats — start/dados/src/funcs/pokemon/core/pokeapi.js:955](../funcoes/F00565.md)
- [generateMovesForPokemon — start/dados/src/funcs/pokemon/core/trainer.js:652](../funcoes/F00644.md)
- [parsePokemon — start/dados/src/funcs/pokemon/core/trainer.js:508](../funcoes/F00638.md)
- [calculateTrainerLevel — start/dados/src/funcs/pokemon/core/trainer.js:101](../funcoes/F00621.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [getPokemonSpecies — start/dados/src/funcs/pokemon/core/pokeapi.js:474](../funcoes/F00558.md)
- [getEvolutionChain — start/dados/src/funcs/pokemon/core/pokeapi.js:502](../funcoes/F00559.md)
- [findEvolutions — start/dados/src/funcs/pokemon/core/evolution.js:108](../funcoes/F00528.md)
- [checkSingleEvolution — start/dados/src/funcs/pokemon/core/evolution.js:132](../funcoes/F00529.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [roll — start/dados/src/funcs/pokemon/core/pokeapi.js:995](../funcoes/F00568.md)
- [calcStat — start/dados/src/funcs/pokemon/core/pokeapi.js:975](../funcoes/F00566.md)
- [addMove — start/dados/src/funcs/pokemon/core/trainer.js:668](../funcoes/F00645.md)


# C0633 — !pkusaritem

---
**Comando(s):** `!pkusaritem` / `!pkitem` / `!pk usaritem` / `!pokemon usaritem` / `!pk pkusaritem` / `!pokemon pkusaritem` / `!pk item` / `!pokemon item` / `!pk pkitem` / `!pokemon pkitem`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdUseItemInBattle — [start/dados/src/funcs/pokemon/commands/handler.js:2025](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2025>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2028 — `reply`:

````javascript
reply(sock, msg, `❌ Use: ${prefix}usaritem [item]\nExemplo: ${prefix}usaritem potion`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2040 — `reply`:

````javascript
reply(sock, msg, result.message)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 2026:
````javascript
itemKey = args[0]?.toLowerCase()
````

Linha 2031:
````javascript
result = await useBattleItem(userId, groupId, itemKey)
````


#### sendBattleTurn — [start/dados/src/funcs/pokemon/commands/handler.js:3412](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:3412>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3459 — `reply`:

````javascript
reply(sock, msg, fullText + '\n\n⚠️ Erro ao carregar interface visual, mas a batalha continua!')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3571 — `reply`:

````javascript
reply(sock, msg, fullText + '\n\n⚠️ Erro ao preparar imagem.')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3589 — `sendMessage`:

````javascript
sock.sendMessage(msg.key.remoteJid, { 
      interactiveMessage 
    }, { quoted: msg })
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3596 — `reply`:

````javascript
reply(sock, msg, (text || '') + '\n\n❌ Erro visual. Use !atacar [nome] para continuar.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 3414:
````javascript
db = getDB()
````

Linha 3415:
````javascript
groupId = msg.key.remoteJid
````

Linha 3418:
````javascript
battle = db.prepare('SELECT challenger_id, defender_id, is_championship, challenger_switches, defender_switches FROM battles WHERE id = ?').get(battleId)
````

Linha 3421:
````javascript
t1 = getOrCreateTrainer(battle.challenger_id, groupId)
````

Linha 3422:
````javascript
challengerNick = t1.name || battle.challenger_id.split('@')[0]
````

Linha 3425:
````javascript
t2 = getOrCreateTrainer(battle.defender_id, groupId)
````

Linha 3426:
````javascript
defenderNick = t2.name || battle.defender_id.split('@')[0]
````

Linha 3430:
````javascript
challengerNick = 'Treinador 1'
````

Linha 3431:
````javascript
defenderNick = opponentPokemon.is_wild ? `${formatPokemonName(opponentPokemon.species_name)} (Selvagem)` : 'Oponente'
````

Linha 3433:
````javascript
isChampionship = battle?.is_championship === 1
````

Linha 3434:
````javascript
champSettings = getGroupChampionshipSettings(groupId)
````

Linha 3437:
````javascript
vsBanner = isChampionship 
      ? `🏆 *MODO CAMPEONATO ATIVO!*\n⚔️ *COMBATE:* @${challengerNick} 🆚 @${defenderNick}`
      : `⚔️ *COMBATE:* @${challengerNick} 🆚 @${defenderNick}`
````

Linha 3441:
````javascript
fullText = text || ''
````

Linha 3443:
````javascript
fullText = `${vsBanner}\n\n${fullText}`
````

Linha 3446:
````javascript
isOwnerTurn = currentTurnId === myPokemon.owner_id
````

Linha 3447:
````javascript
imgBuffer = await generateBattleScreen(
      myPokemon, opponentPokemon, weather, isOwnerTurn, challengerNick, defenderNick,
      {
        isChampionship,
        challengerSwitches: battle?.challenger_switches || 0,
        defenderSwitches: battle?.defender_switches || 0,
        maxSwitches: champSettings?.championship_max_switches ?? 2
      }
    )
````

Linha 3463:
````javascript
media = await prepareWAMessageMedia({ 
      image: imgBuffer,
      mimetype: 'image/jpeg'
    }, { 
      upload: sock.waUploadToServer,
      mediaCache: undefined,
      logger: undefined
    })
````

Linha 3473:
````javascript
attackRows = await Promise.all((myPokemon.moves || []).map(async (m, idx) => {
      let moveData = null;
      try {
        moveData = await getMove(m.name);
      } catch (e) {}
      const moveType = (moveData?.type?.name || m.type || 'normal').toLowerCase();
      const moveEmoji = TYPE_EMOJI[moveType] || '⚔️';
      const moveTypePt = (TYPE_PT[moveType] || moveType).toUpperCase();

      return {
        header: `${moveEmoji} ${moveTypePt} • Slot ${idx + 1}`,
        title: `${moveEmoji} ${formatPokemonName(m.name)}`,
        description: `PP: ${m.pp}/${m.maxPp || m.pp}`,
        id: `${prefix}pk atacar ${idx + 1}`
      };
    }))
````

Linha 3474:
````javascript
moveData = null
````

Linha 3476:
````javascript
moveData = await getMove(m.name)
````

Linha 3478:
````javascript
moveType = (moveData?.type?.name || m.type || 'normal').toLowerCase()
````

Linha 3479:
````javascript
moveEmoji = TYPE_EMOJI[moveType] || '⚔️'
````

Linha 3480:
````javascript
moveTypePt = (TYPE_PT[moveType] || moveType).toUpperCase()
````

Linha 3525:
````javascript
buttons = [
      {
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '⚔️ ATACAR',
          sections: [{ title: 'Seus Movimentos', rows: attackRows }]
        })
      }
    ]
````

Linha 3535:
````javascript
maxSwitches = champSettings?.championship_max_switches ?? 2
````

Linha 3566:
````javascript
isSelfTurn = isOwnerTurn
````

Linha 3567:
````javascript
turnName = isSelfTurn ? myPokemon.species_name : opponentPokemon.species_name
````

Linha 3574:
````javascript
interactiveMessage = {
      header: {
        title: '⚔️ BATALHA POKÉMON',
        hasMediaAttachment: true,
        imageMessage: media.imageMessage
      },
      body: { text: fullText },
      footer: { text: `⚔️ ${challengerNick} VS ${defenderNick} • Turno: ${formatPokemonName(turnName)}` },
      nativeFlowMessage: {
        buttons,
        messageVersion: 1
      }
    }
````


### Retorno de cmdUseItemInBattle — [start/dados/src/funcs/pokemon/commands/handler.js:2025](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2025>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdUseItemInBattle:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função sendBattleTurn:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
generateBattleScreen(
      myPokemon, opponentPokemon, weather, isOwnerTurn, challengerNick, defenderNick,
      {
        isChampionship,
        challengerSwitches: battle?.challenger_switches || 0,
        defenderSwitches: battle?.defender_switches || 0,
        maxSwitches: champSettings?.championship_max_switches ?? 2
      }
    )

prepareWAMessageMedia({ 
      image: imgBuffer,
      mimetype: 'image/jpeg'
    }, { 
      upload: sock.waUploadToServer,
      mediaCache: undefined,
      logger: undefined
    })

image: imgBuffer (linha 3464)

sections: [{ title: 'Seus Movimentos', rows: attackRows }] (linha 3530)

sections: [{ title: 'Seu Time', rows: switchRows }] (linha 3545)

sections: [{ title: 'Itens Medicinais', rows: itemRows }] (linha 3554)

nativeFlowMessage: {
        buttons,
        messageVersion: 1
      } (linha 3582)

buttons: buttons (linha 3583)

interactiveMessage: interactiveMessage (linha 3590)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:231](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:231>) até linha 233.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'usaritem':
      case 'item':
        return await cmdUseItemInBattle(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdUseItemInBattle — start/dados/src/funcs/pokemon/commands/handler.js:2025](../funcoes/F00428.md)
- [useBattleItem — start/dados/src/funcs/pokemon/battle/battle.js:1068](../funcoes/F00344.md)
- [sendBattleTurn — start/dados/src/funcs/pokemon/commands/handler.js:3412](../funcoes/F00459.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [findUserBattle — start/dados/src/funcs/pokemon/battle/battle.js:302](../funcoes/F00332.md)
- [parseBattle — start/dados/src/funcs/pokemon/battle/battle.js:962](../funcoes/F00341.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [updatePokemon — start/dados/src/funcs/pokemon/core/trainer.js:390](../funcoes/F00634.md)
- [executeNpcAiCounterAttack — start/dados/src/funcs/pokemon/battle/npc.js:337](../funcoes/F00358.md)
- [finalizeNpcBattle — start/dados/src/funcs/pokemon/battle/npc.js:417](../funcoes/F00359.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [getGroupChampionshipSettings — start/dados/src/funcs/pokemon/core/database.js:612](../funcoes/F00518.md)
- [generateBattleScreen — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:770](../funcoes/F00384.md)
- [getMove — start/dados/src/funcs/pokemon/core/pokeapi.js:763](../funcoes/F00560.md)
- [getParty — start/dados/src/funcs/pokemon/core/trainer.js:290](../funcoes/F00627.md)
- [getInventory — start/dados/src/funcs/pokemon/economy/shop.js:416](../funcoes/F00670.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [cleanExpiredBattles — start/dados/src/funcs/pokemon/battle/battle.js:1004](../funcoes/F00343.md)
- [checkAccuracy — start/dados/src/funcs/pokemon/battle/battle.js:150](../funcoes/F00327.md)
- [checkCrit — start/dados/src/funcs/pokemon/battle/battle.js:159](../funcoes/F00328.md)
- [calculateDamage — start/dados/src/funcs/pokemon/battle/battle.js:69](../funcoes/F00326.md)
- [updateNpcCooldown — start/dados/src/funcs/pokemon/battle/npc.js:121](../funcoes/F00354.md)
- [addCoins — start/dados/src/funcs/pokemon/core/trainer.js:59](../funcoes/F00618.md)
- [addTrainerExp — start/dados/src/funcs/pokemon/core/trainer.js:82](../funcoes/F00620.md)
- [getLeadPokemon — start/dados/src/funcs/pokemon/core/trainer.js:321](../funcoes/F00629.md)
- [addPokemonExp — start/dados/src/funcs/pokemon/core/trainer.js:448](../funcoes/F00637.md)
- [getPokemon — start/dados/src/funcs/pokemon/core/pokeapi.js:348](../funcoes/F00557.md)
- [createPokemon — start/dados/src/funcs/pokemon/core/trainer.js:135](../funcoes/F00624.md)
- [addLog — start/dados/src/funcs/pokemon/core/logger.js:25](../funcoes/F00545.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [drawRoundRectHelper — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:1035](../funcoes/F00386.md)
- [loadImageSafe — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:94](../funcoes/F00376.md)
- [getSpriteUrl — start/dados/src/funcs/pokemon/core/pokeapi.js:1082](../funcoes/F00572.md)
- [drawHPBar — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:996](../funcoes/F00385.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getTypeEffectiveness — start/dados/src/funcs/pokemon/battle/battle.js:57](../funcoes/F00325.md)
- [calculateTrainerLevel — start/dados/src/funcs/pokemon/core/trainer.js:101](../funcoes/F00621.md)
- [getPokemonById — start/dados/src/funcs/pokemon/core/trainer.js:276](../funcoes/F00626.md)
- [calculateStats — start/dados/src/funcs/pokemon/core/pokeapi.js:955](../funcoes/F00565.md)
- [getPokemonXpInfo — start/dados/src/funcs/pokemon/core/trainer.js:415](../funcoes/F00636.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
- [getRandomNature — start/dados/src/funcs/pokemon/core/pokeapi.js:1016](../funcoes/F00570.md)
- [generateIVs — start/dados/src/funcs/pokemon/core/pokeapi.js:994](../funcoes/F00567.md)
- [generateEVs — start/dados/src/funcs/pokemon/core/pokeapi.js:1009](../funcoes/F00569.md)
- [generateMovesForPokemon — start/dados/src/funcs/pokemon/core/trainer.js:652](../funcoes/F00644.md)
- [parsePokemon — start/dados/src/funcs/pokemon/core/trainer.js:508](../funcoes/F00638.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [calcStat — start/dados/src/funcs/pokemon/core/pokeapi.js:975](../funcoes/F00566.md)
- [roll — start/dados/src/funcs/pokemon/core/pokeapi.js:995](../funcoes/F00568.md)
- [addMove — start/dados/src/funcs/pokemon/core/trainer.js:668](../funcoes/F00645.md)


# C0634 — !pkusar

---
**Comando(s):** `!pkusar` / `!pk usar` / `!pokemon usar` / `!pk pkusar` / `!pokemon pkusar`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdUseItemInBattle — [start/dados/src/funcs/pokemon/commands/handler.js:2025](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2025>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2028 — `reply`:

````javascript
reply(sock, msg, `❌ Use: ${prefix}usaritem [item]\nExemplo: ${prefix}usaritem potion`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2040 — `reply`:

````javascript
reply(sock, msg, result.message)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 2026:
````javascript
itemKey = args[0]?.toLowerCase()
````

Linha 2031:
````javascript
result = await useBattleItem(userId, groupId, itemKey)
````


#### cmdUseBerry — [start/dados/src/funcs/pokemon/commands/handler.js:1665](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1665>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1667 — `reply`:

````javascript
reply(sock, msg, `❌ Use: *${prefix}berry [tipo]*\nExemplo: *${prefix}berry razz*\n\nTipos disponíveis: razz, golden_razz, nanab, pinap, silver_pinap`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1671 — `reply`:

````javascript
reply(sock, msg, result.message)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1712 — `sendMessage`:

````javascript
sock.sendMessage(msg.key.remoteJid, { interactiveMessage }, { quoted: msg })
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1714 — `reply`:

````javascript
reply(sock, msg, `${result.message}\n\n💡 Use *${prefix}pk capturar [bola]* para jogar!`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1666:
````javascript
berryType = args[0]?.toLowerCase()
````

Linha 1669:
````javascript
result = useBerry(userId, groupId, berryType)
````

Linha 1674:
````javascript
buttons = [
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

Linha 1698:
````javascript
interactiveMessage = {
    header: {
      title: '🍓 BERRY APLICADA',
      hasMediaAttachment: false
    },
    body: { text: result.message },
    footer: { text: 'MMORPG Pokémon - Arremesse sua bola' },
    nativeFlowMessage: {
      buttons,
      messageVersion: 1
    }
  }
````


#### sendBattleTurn — [start/dados/src/funcs/pokemon/commands/handler.js:3412](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:3412>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3459 — `reply`:

````javascript
reply(sock, msg, fullText + '\n\n⚠️ Erro ao carregar interface visual, mas a batalha continua!')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3571 — `reply`:

````javascript
reply(sock, msg, fullText + '\n\n⚠️ Erro ao preparar imagem.')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3589 — `sendMessage`:

````javascript
sock.sendMessage(msg.key.remoteJid, { 
      interactiveMessage 
    }, { quoted: msg })
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3596 — `reply`:

````javascript
reply(sock, msg, (text || '') + '\n\n❌ Erro visual. Use !atacar [nome] para continuar.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 3414:
````javascript
db = getDB()
````

Linha 3415:
````javascript
groupId = msg.key.remoteJid
````

Linha 3418:
````javascript
battle = db.prepare('SELECT challenger_id, defender_id, is_championship, challenger_switches, defender_switches FROM battles WHERE id = ?').get(battleId)
````

Linha 3421:
````javascript
t1 = getOrCreateTrainer(battle.challenger_id, groupId)
````

Linha 3422:
````javascript
challengerNick = t1.name || battle.challenger_id.split('@')[0]
````

Linha 3425:
````javascript
t2 = getOrCreateTrainer(battle.defender_id, groupId)
````

Linha 3426:
````javascript
defenderNick = t2.name || battle.defender_id.split('@')[0]
````

Linha 3430:
````javascript
challengerNick = 'Treinador 1'
````

Linha 3431:
````javascript
defenderNick = opponentPokemon.is_wild ? `${formatPokemonName(opponentPokemon.species_name)} (Selvagem)` : 'Oponente'
````

Linha 3433:
````javascript
isChampionship = battle?.is_championship === 1
````

Linha 3434:
````javascript
champSettings = getGroupChampionshipSettings(groupId)
````

Linha 3437:
````javascript
vsBanner = isChampionship 
      ? `🏆 *MODO CAMPEONATO ATIVO!*\n⚔️ *COMBATE:* @${challengerNick} 🆚 @${defenderNick}`
      : `⚔️ *COMBATE:* @${challengerNick} 🆚 @${defenderNick}`
````

Linha 3441:
````javascript
fullText = text || ''
````

Linha 3443:
````javascript
fullText = `${vsBanner}\n\n${fullText}`
````

Linha 3446:
````javascript
isOwnerTurn = currentTurnId === myPokemon.owner_id
````

Linha 3447:
````javascript
imgBuffer = await generateBattleScreen(
      myPokemon, opponentPokemon, weather, isOwnerTurn, challengerNick, defenderNick,
      {
        isChampionship,
        challengerSwitches: battle?.challenger_switches || 0,
        defenderSwitches: battle?.defender_switches || 0,
        maxSwitches: champSettings?.championship_max_switches ?? 2
      }
    )
````

Linha 3463:
````javascript
media = await prepareWAMessageMedia({ 
      image: imgBuffer,
      mimetype: 'image/jpeg'
    }, { 
      upload: sock.waUploadToServer,
      mediaCache: undefined,
      logger: undefined
    })
````

Linha 3473:
````javascript
attackRows = await Promise.all((myPokemon.moves || []).map(async (m, idx) => {
      let moveData = null;
      try {
        moveData = await getMove(m.name);
      } catch (e) {}
      const moveType = (moveData?.type?.name || m.type || 'normal').toLowerCase();
      const moveEmoji = TYPE_EMOJI[moveType] || '⚔️';
      const moveTypePt = (TYPE_PT[moveType] || moveType).toUpperCase();

      return {
        header: `${moveEmoji} ${moveTypePt} • Slot ${idx + 1}`,
        title: `${moveEmoji} ${formatPokemonName(m.name)}`,
        description: `PP: ${m.pp}/${m.maxPp || m.pp}`,
        id: `${prefix}pk atacar ${idx + 1}`
      };
    }))
````

Linha 3474:
````javascript
moveData = null
````

Linha 3476:
````javascript
moveData = await getMove(m.name)
````

Linha 3478:
````javascript
moveType = (moveData?.type?.name || m.type || 'normal').toLowerCase()
````

Linha 3479:
````javascript
moveEmoji = TYPE_EMOJI[moveType] || '⚔️'
````

Linha 3480:
````javascript
moveTypePt = (TYPE_PT[moveType] || moveType).toUpperCase()
````

Linha 3525:
````javascript
buttons = [
      {
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '⚔️ ATACAR',
          sections: [{ title: 'Seus Movimentos', rows: attackRows }]
        })
      }
    ]
````

Linha 3535:
````javascript
maxSwitches = champSettings?.championship_max_switches ?? 2
````

Linha 3566:
````javascript
isSelfTurn = isOwnerTurn
````

Linha 3567:
````javascript
turnName = isSelfTurn ? myPokemon.species_name : opponentPokemon.species_name
````

Linha 3574:
````javascript
interactiveMessage = {
      header: {
        title: '⚔️ BATALHA POKÉMON',
        hasMediaAttachment: true,
        imageMessage: media.imageMessage
      },
      body: { text: fullText },
      footer: { text: `⚔️ ${challengerNick} VS ${defenderNick} • Turno: ${formatPokemonName(turnName)}` },
      nativeFlowMessage: {
        buttons,
        messageVersion: 1
      }
    }
````


### Retorno de getActiveBattle — [start/dados/src/funcs/pokemon/battle/battle.js:954](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/battle/battle.js:954>)

### Retorno de cmdUseItemInBattle — [start/dados/src/funcs/pokemon/commands/handler.js:2025](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2025>)

### Retorno de cmdUseBerry — [start/dados/src/funcs/pokemon/commands/handler.js:1665](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1665>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdUseItemInBattle:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdUseBerry:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
nativeFlowMessage: {
      buttons,
      messageVersion: 1
    } (linha 1705)

buttons: buttons (linha 1706)

interactiveMessage: interactiveMessage (linha 1712)
````


Função sendBattleTurn:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
generateBattleScreen(
      myPokemon, opponentPokemon, weather, isOwnerTurn, challengerNick, defenderNick,
      {
        isChampionship,
        challengerSwitches: battle?.challenger_switches || 0,
        defenderSwitches: battle?.defender_switches || 0,
        maxSwitches: champSettings?.championship_max_switches ?? 2
      }
    )

prepareWAMessageMedia({ 
      image: imgBuffer,
      mimetype: 'image/jpeg'
    }, { 
      upload: sock.waUploadToServer,
      mediaCache: undefined,
      logger: undefined
    })

image: imgBuffer (linha 3464)

sections: [{ title: 'Seus Movimentos', rows: attackRows }] (linha 3530)

sections: [{ title: 'Seu Time', rows: switchRows }] (linha 3545)

sections: [{ title: 'Itens Medicinais', rows: itemRows }] (linha 3554)

nativeFlowMessage: {
        buttons,
        messageVersion: 1
      } (linha 3582)

buttons: buttons (linha 3583)

interactiveMessage: interactiveMessage (linha 3590)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
236: se (args[0] && (SHOP_ITEMS[args[0].toLowerCase()]?.category === 'medicine' || getActiveBattle(userId, groupId)))
````

**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:235](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:235>) até linha 239.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'usar':
        if (args[0] && (SHOP_ITEMS[args[0].toLowerCase()]?.category === 'medicine' || getActiveBattle(userId, groupId))) {
          return await cmdUseItemInBattle(sock, msg, userId, groupId, args, prefix);
        }
        return await cmdUseBerry(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [getActiveBattle — start/dados/src/funcs/pokemon/battle/battle.js:954](../funcoes/F00340.md)
- [cmdUseItemInBattle — start/dados/src/funcs/pokemon/commands/handler.js:2025](../funcoes/F00428.md)
- [cmdUseBerry — start/dados/src/funcs/pokemon/commands/handler.js:1665](../funcoes/F00419.md)
- [findUserBattle — start/dados/src/funcs/pokemon/battle/battle.js:302](../funcoes/F00332.md)
- [parseBattle — start/dados/src/funcs/pokemon/battle/battle.js:962](../funcoes/F00341.md)
- [useBattleItem — start/dados/src/funcs/pokemon/battle/battle.js:1068](../funcoes/F00344.md)
- [sendBattleTurn — start/dados/src/funcs/pokemon/commands/handler.js:3412](../funcoes/F00459.md)
- [useBerry — start/dados/src/funcs/pokemon/core/capture.js:411](../funcoes/F00500.md)
- [cleanExpiredBattles — start/dados/src/funcs/pokemon/battle/battle.js:1004](../funcoes/F00343.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [updatePokemon — start/dados/src/funcs/pokemon/core/trainer.js:390](../funcoes/F00634.md)
- [executeNpcAiCounterAttack — start/dados/src/funcs/pokemon/battle/npc.js:337](../funcoes/F00358.md)
- [finalizeNpcBattle — start/dados/src/funcs/pokemon/battle/npc.js:417](../funcoes/F00359.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [getGroupChampionshipSettings — start/dados/src/funcs/pokemon/core/database.js:612](../funcoes/F00518.md)
- [generateBattleScreen — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:770](../funcoes/F00384.md)
- [getMove — start/dados/src/funcs/pokemon/core/pokeapi.js:763](../funcoes/F00560.md)
- [getParty — start/dados/src/funcs/pokemon/core/trainer.js:290](../funcoes/F00627.md)
- [getInventory — start/dados/src/funcs/pokemon/economy/shop.js:416](../funcoes/F00670.md)
- [getActiveSpawn — start/dados/src/funcs/pokemon/core/spawn.js:635](../funcoes/F00587.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [checkAccuracy — start/dados/src/funcs/pokemon/battle/battle.js:150](../funcoes/F00327.md)
- [checkCrit — start/dados/src/funcs/pokemon/battle/battle.js:159](../funcoes/F00328.md)
- [calculateDamage — start/dados/src/funcs/pokemon/battle/battle.js:69](../funcoes/F00326.md)
- [updateNpcCooldown — start/dados/src/funcs/pokemon/battle/npc.js:121](../funcoes/F00354.md)
- [addCoins — start/dados/src/funcs/pokemon/core/trainer.js:59](../funcoes/F00618.md)
- [addTrainerExp — start/dados/src/funcs/pokemon/core/trainer.js:82](../funcoes/F00620.md)
- [getLeadPokemon — start/dados/src/funcs/pokemon/core/trainer.js:321](../funcoes/F00629.md)
- [addPokemonExp — start/dados/src/funcs/pokemon/core/trainer.js:448](../funcoes/F00637.md)
- [getPokemon — start/dados/src/funcs/pokemon/core/pokeapi.js:348](../funcoes/F00557.md)
- [createPokemon — start/dados/src/funcs/pokemon/core/trainer.js:135](../funcoes/F00624.md)
- [addLog — start/dados/src/funcs/pokemon/core/logger.js:25](../funcoes/F00545.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [drawRoundRectHelper — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:1035](../funcoes/F00386.md)
- [loadImageSafe — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:94](../funcoes/F00376.md)
- [getSpriteUrl — start/dados/src/funcs/pokemon/core/pokeapi.js:1082](../funcoes/F00572.md)
- [drawHPBar — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:996](../funcoes/F00385.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getTypeEffectiveness — start/dados/src/funcs/pokemon/battle/battle.js:57](../funcoes/F00325.md)
- [calculateTrainerLevel — start/dados/src/funcs/pokemon/core/trainer.js:101](../funcoes/F00621.md)
- [getPokemonById — start/dados/src/funcs/pokemon/core/trainer.js:276](../funcoes/F00626.md)
- [calculateStats — start/dados/src/funcs/pokemon/core/pokeapi.js:955](../funcoes/F00565.md)
- [getPokemonXpInfo — start/dados/src/funcs/pokemon/core/trainer.js:415](../funcoes/F00636.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
- [getRandomNature — start/dados/src/funcs/pokemon/core/pokeapi.js:1016](../funcoes/F00570.md)
- [generateIVs — start/dados/src/funcs/pokemon/core/pokeapi.js:994](../funcoes/F00567.md)
- [generateEVs — start/dados/src/funcs/pokemon/core/pokeapi.js:1009](../funcoes/F00569.md)
- [generateMovesForPokemon — start/dados/src/funcs/pokemon/core/trainer.js:652](../funcoes/F00644.md)
- [parsePokemon — start/dados/src/funcs/pokemon/core/trainer.js:508](../funcoes/F00638.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [calcStat — start/dados/src/funcs/pokemon/core/pokeapi.js:975](../funcoes/F00566.md)
- [roll — start/dados/src/funcs/pokemon/core/pokeapi.js:995](../funcoes/F00568.md)
- [addMove — start/dados/src/funcs/pokemon/core/trainer.js:668](../funcoes/F00645.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args[0].toLowerCase`


# C0635 — !pkberry

---
**Comando(s):** `!pkberry` / `!berry` / `!pkberries` / `!pkfruta` / `!pkfrutas` / `!pk berry` / `!pokemon berry` / `!pk pkberry` / `!pokemon pkberry` / `!pk berries` / `!pokemon berries` / `!pk pkberries` / `!pokemon pkberries` / `!pk fruta` / `!pokemon fruta` / `!pk pkfruta` / `!pokemon pkfruta` / `!pk frutas` / `!pokemon frutas` / `!pk pkfrutas` / `!pokemon pkfrutas`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdUseBerry — [start/dados/src/funcs/pokemon/commands/handler.js:1665](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1665>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1667 — `reply`:

````javascript
reply(sock, msg, `❌ Use: *${prefix}berry [tipo]*\nExemplo: *${prefix}berry razz*\n\nTipos disponíveis: razz, golden_razz, nanab, pinap, silver_pinap`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1671 — `reply`:

````javascript
reply(sock, msg, result.message)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1712 — `sendMessage`:

````javascript
sock.sendMessage(msg.key.remoteJid, { interactiveMessage }, { quoted: msg })
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1714 — `reply`:

````javascript
reply(sock, msg, `${result.message}\n\n💡 Use *${prefix}pk capturar [bola]* para jogar!`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1666:
````javascript
berryType = args[0]?.toLowerCase()
````

Linha 1669:
````javascript
result = useBerry(userId, groupId, berryType)
````

Linha 1674:
````javascript
buttons = [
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

Linha 1698:
````javascript
interactiveMessage = {
    header: {
      title: '🍓 BERRY APLICADA',
      hasMediaAttachment: false
    },
    body: { text: result.message },
    footer: { text: 'MMORPG Pokémon - Arremesse sua bola' },
    nativeFlowMessage: {
      buttons,
      messageVersion: 1
    }
  }
````


### Retorno de cmdUseBerry — [start/dados/src/funcs/pokemon/commands/handler.js:1665](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1665>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdUseBerry:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
nativeFlowMessage: {
      buttons,
      messageVersion: 1
    } (linha 1705)

buttons: buttons (linha 1706)

interactiveMessage: interactiveMessage (linha 1712)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:241](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:241>) até linha 245.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'berry':
      case 'berries':
      case 'fruta':
      case 'frutas':
        return await cmdUseBerry(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdUseBerry — start/dados/src/funcs/pokemon/commands/handler.js:1665](../funcoes/F00419.md)
- [useBerry — start/dados/src/funcs/pokemon/core/capture.js:411](../funcoes/F00500.md)
- [getActiveSpawn — start/dados/src/funcs/pokemon/core/spawn.js:635](../funcoes/F00587.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)


# C0636 — !pkfazenda

---
**Comando(s):** `!pkfazenda` / `!fazenda` / `!farm` / `!pkfarm` / `!pkpkfazenda` / `!pkpkfarm` / `!pk pkfazenda` / `!pokemon pkfazenda` / `!pk pkpkfazenda` / `!pokemon pkpkfazenda` / `!pk fazenda` / `!pokemon fazenda` / `!pk farm` / `!pokemon farm` / `!pk pkfarm` / `!pokemon pkfarm` / `!pk pkpkfarm` / `!pokemon pkpkfarm`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdFarm — [start/dados/src/funcs/pokemon/commands/handler.js:4302](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:4302>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4445 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
      sock,
      msg.key.remoteJid,
      '👨‍🌾 FAZENDA POKÉMON',
      text,
      'Selecione uma ação nos botões interativos acima',
      buttons,
      msg,
      imgBuffer
    )
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4463 — `reply`:

````javascript
reply(sock, msg, res.message)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4468 — `reply`:

````javascript
reply(sock, msg, res.message)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4483 — `reply`:

````javascript
reply(sock, msg, `❌ Canteiro #${plotIndex + 1} é inválido! Sua fazenda possui ${farm.plots.length} canteiros.`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4520 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
        sock,
        msg.key.remoteJid,
        `🌱 PLANTAR NO CANTEIRO #${plotIndex + 1}`,
        `Por favor, selecione qual semente/cultivo deseja plantar no *Canteiro #${plotIndex + 1}* no menu abaixo:`,
        'Menu de Plantio',
        buttons,
        msg
      )
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4532 — `reply`:

````javascript
reply(sock, msg, res.message)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4537 — `reply`:

````javascript
reply(sock, msg, res.message)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4542 — `reply`:

````javascript
reply(sock, msg, res.message)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4547 — `reply`:

````javascript
reply(sock, msg, res.message)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4558 — `reply`:

````javascript
reply(sock, msg, res.message)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4562 — `reply`:

````javascript
reply(sock, msg, res.message)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4574 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
        sock,
        msg.key.remoteJid,
        '💰 MOCHILA VAZIA',
        `❌ Sua mochila da fazenda está *vazia*!\n\nColha seus canteiros ou realize atividades (Pescaria, Mineração, Colmeia, etc.) para obter produtos e vendê-los por PokéCoins.`,
        'Menu da Fazenda',
        buttons,
        msg
      )
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4635 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
      sock,
      msg.key.remoteJid,
      '💰 VENDA DE PRODUÇÃO',
      menuText,
      'Mercado de Insumos Pokémon',
      buttons,
      msg
    )
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4646 — `reply`:

````javascript
reply(sock, msg, `❌ Subcomando inválido! Use: *${prefix}pkfazenda* para abrir o menu da fazenda.`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 4303:
````javascript
subCommand = args[0]?.toLowerCase()
````

Linha 4306:
````javascript
farm = getOrCreateFarm(userId)
````

Linha 4307:
````javascript
trainer = getOrCreateTrainer(userId, groupId)
````

Linha 4308:
````javascript
text = formatFarmStatus(userId)
````

Linha 4311:
````javascript
imgBuffer = null
````

Linha 4313:
````javascript
imgBuffer = await generateFarmCard(trainer, farm)
````

Linha 4319:
````javascript
plotRows = farm.plots.map((p, idx) => {
      const ready = p.crop && Date.now() >= p.readyAt;
      const status = p.crop
        ? (ready ? `✅ Pronto (${FARM_PRODUCTS[p.crop]?.name || p.crop})` : `⏳ Crescendo (${FARM_PRODUCTS[p.crop]?.name || p.crop})`)
        : '🌱 Vazio (Pronto para plantar)';
      return {
        header: `🌱 Canteiro #${idx + 1}`,
        title: `🌱 Plantar no Canteiro #${idx + 1}`,
        description: status,
        id: `${prefix}pkfazenda plantar ${idx + 1}`
      };
    })
````

Linha 4320:
````javascript
ready = p.crop && Date.now() >= p.readyAt
````

Linha 4321:
````javascript
status = p.crop
        ? (ready ? `✅ Pronto (${FARM_PRODUCTS[p.crop]?.name || p.crop})` : `⏳ Crescendo (${FARM_PRODUCTS[p.crop]?.name || p.crop})`)
        : '🌱 Vazio (Pronto para plantar)'
````

Linha 4332:
````javascript
plantRows = Object.entries(FARM_PRODUCTS)
      .filter(([_, p]) => p.growthTime)
      .map(([key, prod]) => ({
        header: `${prod.emoji} ${prod.name}`,
        title: `🌱 Plantar ${prod.name} (Canteiro #1)`,
        description: `Tempo: ${Math.round(prod.growthTime / 60000)}m | Cat: ${prod.category}`,
        id: `${prefix}pkfazenda plantar 1 ${key}`
      }))
````

Linha 4341:
````javascript
activityRows = [
      {
        header: '💰 Vender Produtos',
        title: '💰 Vender Produtos da Fazenda',
        description: 'Vender seus insumos estocados por PokéCoins',
        id: `${prefix}pkfazenda vender`
      },
      {
        header: '🧺 Colheita Total',
        title: '🧺 Colher Todos os Canteiros Prontos',
        description: 'Recolher os cultivos maduros dos seus canteiros',
        id: `${prefix}pkfazenda colher`
      },
      {
        header: '🍯 Mel & Néctar',
        title: '🍯 Produção na Colmeia',
        description: 'Obter Mel, Néctar e Pólen (CD: 30m)',
        id: `${prefix}pkfazenda colmeia`
      },
      {
        header: '🎣 Peixes & Algas',
        title: '🎣 Pescaria no Lago',
        description: 'Pescadaria para Pokémon de Água/Gelo (CD: 20m)',
        id: `${prefix}pkfazenda pescar`
      },
      {
        header: '⛏️ Minérios & Cristais',
        title: '⛏️ Extração na Mina',
        description: 'Minerais para Pokémon de Pedra/Aço (CD: 25m)',
        id: `${prefix}pkfazenda minerar`
      },
      {
        header: '⚡ Carga Elétrica',
        title: '⚡ Gerador Elétrico',
        description: 'Baterias para Pokémon Elétricos (CD: 30m)',
        id: `${prefix}pkfazenda gerador`
      },
      {
        header: '👻 Essências Espirituais',
        title: '👻 Coletor Espiritual',
        description: 'Energia Espiritual para Pokémon Fantasma/Sombrio (CD: 30m)',
        id: `${prefix}pkfazenda coletar`
      },
      {
        header: '🥩 Proteínas & Carnes',
        title: '🥩 Pecuária & Ração',
        description: 'Alimentos para Pokémon de Fogo/Lutador/Dragão (CD: 30m)',
        id: `${prefix}pkfazenda pecuaria`
      },
      {
        header: '🏡 Expandir Terreno',
        title: '🏡 Expandir Fazenda (+1 Canteiro)',
        description: farm.plots.length >= 10 ? 'Fazenda no nível máximo (10 Canteiros)' : `Custo: ${getPlotCost(farm.plots.length).toLocaleString()} PokéCoins (Canteiro #${farm.plots.length + 1})`,
        id: `${prefix}pkfazenda expandir`
      }
    ]
````

Linha 4398:
````javascript
buttons = [
      {
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '🌾 AÇÕES DA FAZENDA',
          sections: [
            {
              title: '🌾 Ações Rápidas em Massa',
              rows: [
                {
                  header: '🌱 Plantar Todos os Canteiros',
                  title: '🌱 Plantar Todos os Canteiros Vazios',
                  description: 'Plantar Berries em todos os canteiros livres de uma vez',
                  id: `${prefix}pkfazenda plantartodos`
                },
                {
                  header: '✨ Colheita Total',
                  title: '✨ Colher Canteiros + Instalações',
                  description: 'Recolher todos os canteiros e atividades prontas',
                  id: `${prefix}pkfazenda colhertudo`
                }
              ]
            },
            { title: '🌱 Escolher Canteiro para Plantar', rows: plotRows },
            { title: '🛠️ Atividades & Instalações', rows: activityRows },
            { title: '🌱 Sementes & Plantio Rápido (Canteiro #1)', rows: plantRows.slice(0, 8) }
          ]
        })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🌱 PLANTAR TODOS', id: `${prefix}pkfazenda plantartodos` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '✨ COLHER TUDO', id: `${prefix}pkfazenda colhertudo` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '💰 VENDER PRODUÇÃO', id: `${prefix}pkfazenda vender` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🧺 COLHER CANTEIROS', id: `${prefix}pkfazenda colher` })
      }
    ]
````

Linha 4458:
````javascript
cropKey = args[1]?.toLowerCase()
````

Linha 4459:
````javascript
cropKey = args[2]?.toLowerCase()
````

Linha 4460:
````javascript
cropKey = 'berries'
````

Linha 4462:
````javascript
res = plantAllCrops(userId, cropKey)
````

Linha 4467:
````javascript
res = harvestAll(userId)
````

Linha 4472:
````javascript
farm = getOrCreateFarm(userId)
````

Linha 4473:
````javascript
plotIndex = (parseInt(args[1]) || 1) - 1
````

Linha 4474:
````javascript
cropKey = args[2]?.toLowerCase()
````

Linha 4478:
````javascript
cropKey = args[1].toLowerCase()
````

Linha 4479:
````javascript
plotIndex = 0
````

Linha 4487:
````javascript
plantRows = Object.entries(FARM_PRODUCTS)
        .filter(([_, p]) => p.growthTime)
        .map(([key, prod]) => ({
          header: `${prod.emoji} ${prod.name}`,
          title: `🌱 Plantar ${prod.name}`,
          description: `Tempo: ${Math.round(prod.growthTime / 60000)}m | Canteiro #${plotIndex + 1}`,
          id: `${prefix}pkfazenda plantar ${plotIndex + 1} ${key}`
        }))
````

Linha 4496:
````javascript
otherPlotRows = farm.plots.map((p, idx) => ({
        header: `🌱 Canteiro #${idx + 1}`,
        title: `🌱 Trocar para Canteiro #${idx + 1}`,
        description: p.crop ? `Ocupado (${FARM_PRODUCTS[p.crop]?.name || p.crop})` : 'Vazio',
        id: `${prefix}pkfazenda plantar ${idx + 1}`
      }))
````

Linha 4503:
````javascript
buttons = [
        {
          name: 'single_select',
          buttonParamsJson: JSON.stringify({
            title: `🌱 SELEÇÃO CANTEIRO #${plotIndex + 1}`,
            sections: [
              { title: `🌱 Sementes para o Canteiro #${plotIndex + 1}`, rows: plantRows },
              { title: '🏡 Escolher Outro Canteiro', rows: otherPlotRows }
            ]
          })
        },
        {
          name: 'quick_reply',
          buttonParamsJson: JSON.stringify({ display_text: '👨‍🌾 VER FAZENDA', id: `${prefix}pkfazenda` })
        }
      ]
````

Linha 4531:
````javascript
res = plantCrop(userId, plotIndex, cropKey)
````

Linha 4536:
````javascript
res = harvestCrops(userId)
````

Linha 4541:
````javascript
res = harvestActivity(userId, subCommand)
````

Linha 4546:
````javascript
res = expandFarm(userId)
````

Linha 4551:
````javascript
itemKey = args[1]?.toLowerCase()
````

Linha 4552:
````javascript
quantityArg = args[2] || 'tudo'
````

Linha 4557:
````javascript
res = sellAllFarmProducts(userId, groupId)
````

Linha 4561:
````javascript
res = sellFarmProduct(userId, groupId, itemKey, quantityArg)
````

Linha 4566:
````javascript
farm = getOrCreateFarm(userId)
````

Linha 4567:
````javascript
availableItems = Object.entries(farm.inventory).filter(([_, qty]) => qty > 0 && FARM_PRODUCTS[_])
````

Linha 4570:
````javascript
buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '👨‍🌾 VER FAZENDA', id: `${prefix}pkfazenda` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🧺 COLHER CANTEIROS', id: `${prefix}pkfazenda colher` }) }
      ]
````

Linha 4585:
````javascript
totalInvCoins = 0
````

Linha 4586:
````javascript
totalInvItems = 0
````

Linha 4588:
````javascript
sellRows = availableItems.map(([key, qty]) => {
      const prod = FARM_PRODUCTS[key];
      const unitPrice = prod.price || 100;
      const totalPrice = unitPrice * qty;
      totalInvCoins += totalPrice;
      totalInvItems += qty;

      return {
        header: `${prod.emoji} ${prod.name} (${qty}x)`,
        title: `💰 Vender ${qty}x ${prod.name} (+${totalPrice.toLocaleString()} 🪙)`,
        description: `Preço Unitário: ${unitPrice} 🪙 | Ganho Total: ${totalPrice.toLocaleString()} PokéCoins`,
        id: `${prefix}pkfazenda vender ${key} tudo`
      };
    })
````

Linha 4589:
````javascript
prod = FARM_PRODUCTS[key]
````

Linha 4590:
````javascript
unitPrice = prod.price || 100
````

Linha 4591:
````javascript
totalPrice = unitPrice * qty
````

Linha 4592:
````javascript
totalInvCoins += totalPrice
````

Linha 4593:
````javascript
totalInvItems += qty
````

Linha 4603:
````javascript
sellAllRow = {
      header: '📦 VENDA COMPLETA',
      title: `💰 VENDER TUDO (${totalInvItems} itens)`,
      description: `Lucro Total Estimado: +${totalInvCoins.toLocaleString()} PokéCoins`,
      id: `${prefix}pkfazenda vender tudo`
    }
````

Linha 4610:
````javascript
buttons = [
      {
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '💰 MENU DE VENDA DA FAZENDA',
          sections: [
            { title: '⚡ Venda Rápida Total', rows: [sellAllRow] },
            { title: '📦 Selecionar Produto para Vender', rows: sellRows }
          ]
        })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '💰 VENDER TUDO', id: `${prefix}pkfazenda vender tudo` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '👨‍🌾 VOLTAR À FAZENDA', id: `${prefix}pkfazenda` })
      }
    ]
````

Linha 4631:
````javascript
menuText = `💰 *MERCADO DA FAZENDA*\n\n` +
      `Selecione abaixo o produto que deseja vender ou clique em *Vender Tudo* para converter todos os seus insumos em PokéCoins!\n\n` +
      `📦 *Seu Estoque:* ${totalInvItems} itens | 💵 *Valor Total:* +${totalInvCoins.toLocaleString()} PokéCoins`
````


### Retorno de cmdFarm — [start/dados/src/funcs/pokemon/commands/handler.js:4302](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:4302>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 4324:
````javascript
return {
        header: `🌱 Canteiro #${idx + 1}`,
        title: `🌱 Plantar no Canteiro #${idx + 1}`,
        description: status,
        id: `${prefix}pkfazenda plantar ${idx + 1}`
      };
````

Linha 4595:
````javascript
return {
        header: `${prod.emoji} ${prod.name} (${qty}x)`,
        title: `💰 Vender ${qty}x ${prod.name} (+${totalPrice.toLocaleString()} 🪙)`,
        description: `Preço Unitário: ${unitPrice} 🪙 | Ganho Total: ${totalPrice.toLocaleString()} PokéCoins`,
        id: `${prefix}pkfazenda vender ${key} tudo`
      };
````

Montagem dos retornos:

Linha 4320:
````javascript
ready = p.crop && Date.now() >= p.readyAt
````

Linha 4321:
````javascript
status = p.crop
        ? (ready ? `✅ Pronto (${FARM_PRODUCTS[p.crop]?.name || p.crop})` : `⏳ Crescendo (${FARM_PRODUCTS[p.crop]?.name || p.crop})`)
        : '🌱 Vazio (Pronto para plantar)'
````

Linha 4589:
````javascript
prod = FARM_PRODUCTS[key]
````

Linha 4590:
````javascript
unitPrice = prod.price || 100
````

Linha 4591:
````javascript
totalPrice = unitPrice * qty
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdFarm:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
generateFarmCard(trainer, farm)

sections: [
            {
              title: '🌾 Ações Rápidas em Massa',
              rows: [
                {
                  header: '🌱 Plantar Todos os Canteiros',
                  title: '🌱 Plantar Todos os Canteiros Vazios',
                  description: 'Plantar Berries em todos os canteiros livres de uma vez',
                  id: `${prefix}pkfazenda plantartodos`
                },
                {
                  header: '✨ Colheita Total',
                  title: '✨ Colher Canteiros + Instalações',
                  description: 'Recolher todos os canteiros e atividades prontas',
                  id: `${prefix}pkfazenda colhertudo`
                }
              ]
            },
            { title: '🌱 Escolher Canteiro para Plantar', rows: plotRows },
            { title: '🛠️ Atividades & Instalações', rows: activityRows },
            { title: '🌱 Sementes & Plantio Rápido (Canteiro #1)', rows: plantRows.slice(0, 8) }
          ] (linha 4403)

sendInteractiveMessage(
      sock,
      msg.key.remoteJid,
      '👨‍🌾 FAZENDA POKÉMON',
      text,
      'Selecione uma ação nos botões interativos acima',
      buttons,
      msg,
      imgBuffer
    )

sections: [
              { title: `🌱 Sementes para o Canteiro #${plotIndex + 1}`, rows: plantRows },
              { title: '🏡 Escolher Outro Canteiro', rows: otherPlotRows }
            ] (linha 4508)

sendInteractiveMessage(
        sock,
        msg.key.remoteJid,
        `🌱 PLANTAR NO CANTEIRO #${plotIndex + 1}`,
        `Por favor, selecione qual semente/cultivo deseja plantar no *Canteiro #${plotIndex + 1}* no menu abaixo:`,
        'Menu de Plantio',
        buttons,
        msg
      )

sendInteractiveMessage(
        sock,
        msg.key.remoteJid,
        '💰 MOCHILA VAZIA',
        `❌ Sua mochila da fazenda está *vazia*!\n\nColha seus canteiros ou realize atividades (Pescaria, Mineração, Colmeia, etc.) para obter produtos e vendê-los por PokéCoins.`,
        'Menu da Fazenda',
        buttons,
        msg
      )

sections: [
            { title: '⚡ Venda Rápida Total', rows: [sellAllRow] },
            { title: '📦 Selecionar Produto para Vender', rows: sellRows }
          ] (linha 4615)

sendInteractiveMessage(
      sock,
      msg.key.remoteJid,
      '💰 VENDA DE PRODUÇÃO',
      menuText,
      'Mercado de Insumos Pokémon',
      buttons,
      msg
    )
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:248](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:248>) até linha 252.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'pkfazenda':
      case 'fazenda':
      case 'farm':
      case 'pkfarm':
        return await cmdFarm(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdFarm — start/dados/src/funcs/pokemon/commands/handler.js:4302](../funcoes/F00477.md)
- [getOrCreateFarm — start/dados/src/funcs/pokemon/core/farm.js:73](../funcoes/F00534.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [formatFarmStatus — start/dados/src/funcs/pokemon/core/farm.js:343](../funcoes/F00540.md)
- [generateFarmCard — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:1504](../funcoes/F00390.md)
- [getPlotCost — start/dados/src/funcs/pokemon/core/farm.js:64](../funcoes/F00533.md)
- [plantAllCrops — start/dados/src/funcs/pokemon/core/farm.js:491](../funcoes/F00543.md)
- [harvestAll — start/dados/src/funcs/pokemon/core/farm.js:528](../funcoes/F00544.md)
- [plantCrop — start/dados/src/funcs/pokemon/core/farm.js:136](../funcoes/F00536.md)
- [harvestCrops — start/dados/src/funcs/pokemon/core/farm.js:169](../funcoes/F00537.md)
- [harvestActivity — start/dados/src/funcs/pokemon/core/farm.js:209](../funcoes/F00538.md)
- [expandFarm — start/dados/src/funcs/pokemon/core/farm.js:312](../funcoes/F00539.md)
- [sellAllFarmProducts — start/dados/src/funcs/pokemon/core/farm.js:450](../funcoes/F00542.md)
- [sellFarmProduct — start/dados/src/funcs/pokemon/core/farm.js:406](../funcoes/F00541.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [drawTrainerBackground — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:38](../funcoes/F00374.md)
- [drawRoundRectHelper — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:1035](../funcoes/F00386.md)
- [drawTrainerBorder — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:57](../funcoes/F00375.md)
- [saveFarm — start/dados/src/funcs/pokemon/core/farm.js:118](../funcoes/F00535.md)
- [removeCoins — start/dados/src/funcs/pokemon/core/trainer.js:70](../funcoes/F00619.md)
- [addCoins — start/dados/src/funcs/pokemon/core/trainer.js:59](../funcoes/F00618.md)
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


# C0637 — !pokepet

---
**Comando(s):** `!pokepet` / `!pkpet` / `!pet` / `!pkpokepet` / `!pkpkpet` / `!pk pokepet` / `!pokemon pokepet` / `!pk pkpokepet` / `!pokemon pkpokepet` / `!pk pkpet` / `!pokemon pkpet` / `!pk pkpkpet` / `!pokemon pkpkpet` / `!pk pet` / `!pokemon pet`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdPet — [start/dados/src/funcs/pokemon/commands/handler.js:4649](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:4649>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4768 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
      sock,
      msg.key.remoteJid,
      '🐾 POKÉPET COMPANHEIRO',
      text,
      'Escolha uma ação para cuidar ou equipar seu PokéPet',
      buttons,
      msg,
      imgBuffer
    )
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4792 — `reply`:

````javascript
reply(sock, msg, `❌ Você não possui nenhum Pokémon para equipar como pet!`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4819 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
        sock,
        msg.key.remoteJid,
        '🐾 EQUIPAR POKÉPET',
        `❌ Selecione no menu abaixo qual Pokémon você deseja equipar como seu PokéPet ativo:`,
        'Seleção de Companheiro',
        buttons,
        msg
      )
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4835 — `reply`:

````javascript
reply(sock, msg, `❌ Você não possui nenhum Pokémon com o ID #${pokeId}!`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4866 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
        sock,
        msg.key.remoteJid,
        '⚠️ AVISO DE RISCO DO POKÉPET',
        warningText,
        'Clique em Aceitar para confirmar ou Negar para cancelar',
        buttons,
        msg
      )
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4878 — `reply`:

````javascript
reply(sock, msg, res.message)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4883 — `reply`:

````javascript
reply(sock, msg, res.message)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4888 — `reply`:

````javascript
reply(sock, msg, res.message)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4893 — `reply`:

````javascript
reply(sock, msg, res.message)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4913 — `reply`:

````javascript
reply(sock, msg, `❌ Você não possui alimentos no estoque da sua fazenda!\n\n💡 Use *${prefix}pkfazenda* para cultivar ou produzir alimentos.`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4930 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
        sock,
        msg.key.remoteJid,
        '🍖 ALIMENTAR POKÉPET',
        `❌ Selecione abaixo qual alimento da sua fazenda deseja dar ao seu pet:`,
        'Seleção de Alimento',
        buttons,
        msg
      )
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4942 — `reply`:

````javascript
reply(sock, msg, res.message)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4945 — `reply`:

````javascript
reply(sock, msg, `❌ Subcomando de pet inválido! Use: *${prefix}pkpet* para ver o status.`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 4651:
````javascript
db = getDB()
````

Linha 4654:
````javascript
petState = await updatePetState(userId)
````

Linha 4655:
````javascript
trainer = getOrCreateTrainer(userId, groupId)
````

Linha 4656:
````javascript
pet = (petState && petState.active && !petState.dead) ? petState.pet : null
````

Linha 4657:
````javascript
pokemon = (petState && petState.active && !petState.dead) ? petState.pokemon : null
````

Linha 4658:
````javascript
pokemon = parsePokemon(pokemon)
````

Linha 4660:
````javascript
text = await formatPetStatus(userId)
````

Linha 4663:
````javascript
imgBuffer = null
````

Linha 4665:
````javascript
imgBuffer = await generatePetCard(trainer, pet, pokemon)
````

Linha 4671:
````javascript
careRows = [
      {
        header: '💧 Dar Água',
        title: '💧 Dar Água Fresca ao Pet',
        description: 'Restaura +25% de Sede e melhora a saúde',
        id: `${prefix}pkpet agua`
      },
      {
        header: '⚽ Brincadeira',
        title: '⚽ Brincar com o Pet',
        description: 'Aumenta +20% de Felicidade',
        id: `${prefix}pkpet brincar`
      }
    ]
````

Linha 4687:
````javascript
farm = getOrCreateFarm(userId)
````

Linha 4688:
````javascript
foodRows = Object.entries(farm.inventory || {})
      .filter(([_, qty]) => qty > 0)
      .map(([key, qty]) => {
        const prod = FARM_PRODUCTS[key] || { name: key, emoji: '🍖' };
        return {
          header: `${prod.emoji} ${prod.name}`,
          title: `🍖 Alimentar com ${prod.name} (${qty}x)`,
          description: `Utiliza 1x ${prod.name} do estoque da fazenda`,
          id: `${prefix}pkpet alimentar ${key}`
        };
      })
````

Linha 4691:
````javascript
prod = FARM_PRODUCTS[key] || { name: key, emoji: '🍖' }
````

Linha 4701:
````javascript
userPokemonList = db.prepare(`
      SELECT id, species_name, nickname, level, is_shiny
      FROM pokemon
      WHERE owner_id = ?
      ORDER BY in_party DESC, level DESC
      LIMIT 10
    `).all(userId)
````

Linha 4709:
````javascript
equipRows = userPokemonList.map(p => {
      const name = p.nickname || formatPokemonName(p.species_name);
      return {
        header: `🐾 Nv.${p.level} ${name}`,
        title: `🐾 Equipar ${name} #${p.id} como PokéPet`,
        description: `Define este Pokémon como seu companheiro ativo`,
        id: `${prefix}pkpet equipar ${p.id}`
      };
    })
````

Linha 4710:
````javascript
name = p.nickname || formatPokemonName(p.species_name)
````

Linha 4728:
````javascript
sections = [
      { title: '❤️ Cuidados Diários', rows: careRows }
    ]
````

Linha 4742:
````javascript
buttons = [
      {
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '🐾 AÇÕES DO POKÉPET',
          sections
        })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '💧 DAR ÁGUA', id: `${prefix}pkpet agua` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '⚽ BRINCAR', id: `${prefix}pkpet brincar` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🍖 ALIMENTAR', id: `${prefix}pkpet alimentar` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🔴 DESEQUIPAR', id: `${prefix}pkpet desequipar` })
      }
    ]
````

Linha 4781:
````javascript
pokeId = parseInt(args[1])
````

Linha 4783:
````javascript
userPokemonList = db.prepare(`
        SELECT id, species_name, nickname, level
        FROM pokemon
        WHERE owner_id = ?
        ORDER BY in_party DESC, level DESC
        LIMIT 10
      `).all(userId)
````

Linha 4795:
````javascript
equipRows = userPokemonList.map(p => {
        const name = p.nickname || formatPokemonName(p.species_name);
        return {
          header: `🐾 Nv.${p.level} ${name}`,
          title: `🐾 Equipar ${name} #${p.id}`,
          description: `Tornar este Pokémon seu PokéPet ativo`,
          id: `${prefix}pkpet equipar ${p.id}`
        };
      })
````

Linha 4796:
````javascript
name = p.nickname || formatPokemonName(p.species_name)
````

Linha 4805:
````javascript
buttons = [
        {
          name: 'single_select',
          buttonParamsJson: JSON.stringify({
            title: '🐾 ESCOLHER POKÉPET',
            sections: [{ title: '🐾 Meus Pokémon Disponíveis', rows: equipRows }]
          })
        },
        {
          name: 'quick_reply',
          buttonParamsJson: JSON.stringify({ display_text: '🐾 VER POKÉPET', id: `${prefix}pkpet` })
        }
      ]
````

Linha 4833:
````javascript
pokemon = db.prepare('SELECT * FROM pokemon WHERE id = ? AND owner_id = ?').get(pokeId, userId)
````

Linha 4838:
````javascript
name = pokemon.nickname || formatPokemonName(pokemon.species_name)
````

Linha 4839:
````javascript
petXpRate = parseInt(getSystemSetting('pet_xp_rate', 5000)) || 5000
````

Linha 4841:
````javascript
warningText = `⚠️ *TERMO DE ALERTA & CONTRATO DO POKÉPET* ⚠️\n\n` +
        `Você está prestes a equipar *${name}* (Nv. ${pokemon.level} #${pokemon.id}) como seu PokéPet acompanhante!\n\n` +
        `⭐ *VANTAGEM MASSIVA DE XP:*\n` +
        `• Seu pet ganhará uma quantia **MASSIVA DE XP PASSIVO (+${petXpRate.toLocaleString()} XP/hora)** enquanto mantiver a saúde em **60% ou mais**!\n\n` +
        `💀 *ALERTA DE MORTE PERMANENTE (PERMA-DEATH):*\n` +
        `• Se você deixar seu pet **24 horas sem cuidados** (fome, sede ou felicidade) e a saúde dele chegar a **0%**, **O POKÉMON IRÁ MORRER PERMANENTEMENTE E SERÁ EXCLUÍDO DO SEU INVENTÁRIO!**\n\n` +
        `❓ *Você aceita os riscos e deseja confirmar o equipamento deste Pokémon?*`
````

Linha 4849:
````javascript
buttons = [
        {
          name: 'quick_reply',
          buttonParamsJson: JSON.stringify({
            display_text: '✅ ACEITAR E EQUIPAR',
            id: `${prefix}pkpet equipar ${pokeId} confirmar`
          })
        },
        {
          name: 'quick_reply',
          buttonParamsJson: JSON.stringify({
            display_text: '❌ NEGAR E CANCELAR',
            id: `${prefix}pkpet`
          })
        }
      ]
````

Linha 4877:
````javascript
res = await equipPet(userId, pokeId)
````

Linha 4882:
````javascript
res = await unequipPet(userId)
````

Linha 4887:
````javascript
res = await giveWater(userId)
````

Linha 4892:
````javascript
res = await playWithPet(userId)
````

Linha 4897:
````javascript
foodKey = args[1]?.toLowerCase()
````

Linha 4899:
````javascript
farm = getOrCreateFarm(userId)
````

Linha 4900:
````javascript
foodRows = Object.entries(farm.inventory || {})
        .filter(([_, qty]) => qty > 0)
        .map(([key, qty]) => {
          const prod = FARM_PRODUCTS[key] || { name: key, emoji: '🍖' };
          return {
            header: `${prod.emoji} ${prod.name}`,
            title: `🍖 Alimentar com ${prod.name} (${qty}x)`,
            description: `Alimentar pet usando 1x ${prod.name}`,
            id: `${prefix}pkpet alimentar ${key}`
          };
        })
````

Linha 4903:
````javascript
prod = FARM_PRODUCTS[key] || { name: key, emoji: '🍖' }
````

Linha 4916:
````javascript
buttons = [
        {
          name: 'single_select',
          buttonParamsJson: JSON.stringify({
            title: '🍖 ESCOLHER ALIMENTO',
            sections: [{ title: '🌾 Alimentos no Estoque', rows: foodRows }]
          })
        },
        {
          name: 'quick_reply',
          buttonParamsJson: JSON.stringify({ display_text: '👨‍🌾 IR À FAZENDA', id: `${prefix}pkfazenda` })
        }
      ]
````

Linha 4941:
````javascript
res = await feedPet(userId, foodKey)
````


### Retorno de cmdPet — [start/dados/src/funcs/pokemon/commands/handler.js:4649](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:4649>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 4692:
````javascript
return {
          header: `${prod.emoji} ${prod.name}`,
          title: `🍖 Alimentar com ${prod.name} (${qty}x)`,
          description: `Utiliza 1x ${prod.name} do estoque da fazenda`,
          id: `${prefix}pkpet alimentar ${key}`
        };
````

Linha 4711:
````javascript
return {
        header: `🐾 Nv.${p.level} ${name}`,
        title: `🐾 Equipar ${name} #${p.id} como PokéPet`,
        description: `Define este Pokémon como seu companheiro ativo`,
        id: `${prefix}pkpet equipar ${p.id}`
      };
````

Linha 4797:
````javascript
return {
          header: `🐾 Nv.${p.level} ${name}`,
          title: `🐾 Equipar ${name} #${p.id}`,
          description: `Tornar este Pokémon seu PokéPet ativo`,
          id: `${prefix}pkpet equipar ${p.id}`
        };
````

Linha 4904:
````javascript
return {
            header: `${prod.emoji} ${prod.name}`,
            title: `🍖 Alimentar com ${prod.name} (${qty}x)`,
            description: `Alimentar pet usando 1x ${prod.name}`,
            id: `${prefix}pkpet alimentar ${key}`
          };
````

Montagem dos retornos:

Linha 4651:
````javascript
db = getDB()
````

Linha 4654:
````javascript
petState = await updatePetState(userId)
````

Linha 4657:
````javascript
pokemon = (petState && petState.active && !petState.dead) ? petState.pokemon : null
````

Linha 4658:
````javascript
pokemon = parsePokemon(pokemon)
````

Linha 4691:
````javascript
prod = FARM_PRODUCTS[key] || { name: key, emoji: '🍖' }
````

Linha 4710:
````javascript
name = p.nickname || formatPokemonName(p.species_name)
````

Linha 4781:
````javascript
pokeId = parseInt(args[1])
````

Linha 4796:
````javascript
name = p.nickname || formatPokemonName(p.species_name)
````

Linha 4833:
````javascript
pokemon = db.prepare('SELECT * FROM pokemon WHERE id = ? AND owner_id = ?').get(pokeId, userId)
````

Linha 4838:
````javascript
name = pokemon.nickname || formatPokemonName(pokemon.species_name)
````

Linha 4903:
````javascript
prod = FARM_PRODUCTS[key] || { name: key, emoji: '🍖' }
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdPet:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
generatePetCard(trainer, pet, pokemon)

sections: sections (linha 4747)

sendInteractiveMessage(
      sock,
      msg.key.remoteJid,
      '🐾 POKÉPET COMPANHEIRO',
      text,
      'Escolha uma ação para cuidar ou equipar seu PokéPet',
      buttons,
      msg,
      imgBuffer
    )

sections: [{ title: '🐾 Meus Pokémon Disponíveis', rows: equipRows }] (linha 4810)

sendInteractiveMessage(
        sock,
        msg.key.remoteJid,
        '🐾 EQUIPAR POKÉPET',
        `❌ Selecione no menu abaixo qual Pokémon você deseja equipar como seu PokéPet ativo:`,
        'Seleção de Companheiro',
        buttons,
        msg
      )

sendInteractiveMessage(
        sock,
        msg.key.remoteJid,
        '⚠️ AVISO DE RISCO DO POKÉPET',
        warningText,
        'Clique em Aceitar para confirmar ou Negar para cancelar',
        buttons,
        msg
      )

sections: [{ title: '🌾 Alimentos no Estoque', rows: foodRows }] (linha 4921)

sendInteractiveMessage(
        sock,
        msg.key.remoteJid,
        '🍖 ALIMENTAR POKÉPET',
        `❌ Selecione abaixo qual alimento da sua fazenda deseja dar ao seu pet:`,
        'Seleção de Alimento',
        buttons,
        msg
      )
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:254](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:254>) até linha 257.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'pokepet':
      case 'pkpet':
      case 'pet':
        return await cmdPet(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdPet — start/dados/src/funcs/pokemon/commands/handler.js:4649](../funcoes/F00478.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [updatePetState — start/dados/src/funcs/pokemon/core/pet.js:65](../funcoes/F00549.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [parsePokemon — start/dados/src/funcs/pokemon/core/trainer.js:508](../funcoes/F00638.md)
- [formatPetStatus — start/dados/src/funcs/pokemon/core/pet.js:306](../funcoes/F00555.md)
- [generatePetCard — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:1700](../funcoes/F00391.md)
- [getOrCreateFarm — start/dados/src/funcs/pokemon/core/farm.js:73](../funcoes/F00534.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [getSystemSetting — start/dados/src/funcs/pokemon/core/database.js:599](../funcoes/F00516.md)
- [equipPet — start/dados/src/funcs/pokemon/core/pet.js:137](../funcoes/F00550.md)
- [unequipPet — start/dados/src/funcs/pokemon/core/pet.js:171](../funcoes/F00551.md)
- [giveWater — start/dados/src/funcs/pokemon/core/pet.js:194](../funcoes/F00552.md)
- [playWithPet — start/dados/src/funcs/pokemon/core/pet.js:217](../funcoes/F00553.md)
- [feedPet — start/dados/src/funcs/pokemon/core/pet.js:240](../funcoes/F00554.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [computeStatDecay — start/dados/src/funcs/pokemon/core/pet.js:41](../funcoes/F00548.md)
- [addPokemonExp — start/dados/src/funcs/pokemon/core/trainer.js:448](../funcoes/F00637.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [generateMovesForPokemon — start/dados/src/funcs/pokemon/core/trainer.js:652](../funcoes/F00644.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
- [getPokemonXpInfo — start/dados/src/funcs/pokemon/core/trainer.js:415](../funcoes/F00636.md)
- [getBar — start/dados/src/funcs/pokemon/core/pet.js:327](../funcoes/F00556.md)
- [drawTrainerBackground — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:38](../funcoes/F00374.md)
- [getSpriteUrl — start/dados/src/funcs/pokemon/core/pokeapi.js:1082](../funcoes/F00572.md)
- [loadImageSafe — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:94](../funcoes/F00376.md)
- [drawRoundRectHelper — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:1035](../funcoes/F00386.md)
- [drawTrainerBorder — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:57](../funcoes/F00375.md)
- [saveFarm — start/dados/src/funcs/pokemon/core/farm.js:118](../funcoes/F00535.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonById — start/dados/src/funcs/pokemon/core/trainer.js:276](../funcoes/F00626.md)
- [getPokemon — start/dados/src/funcs/pokemon/core/pokeapi.js:348](../funcoes/F00557.md)
- [calculateStats — start/dados/src/funcs/pokemon/core/pokeapi.js:955](../funcoes/F00565.md)
- [addMove — start/dados/src/funcs/pokemon/core/trainer.js:668](../funcoes/F00645.md)
- [getEquippedCosmetics — start/dados/src/funcs/pokemon/core/cosmetics.js:228](../funcoes/F00509.md)
- [getCosmeticCanvasImage — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:24](../funcoes/F00373.md)
- [calcStat — start/dados/src/funcs/pokemon/core/pokeapi.js:975](../funcoes/F00566.md)
- [getTrainerCosmetics — start/dados/src/funcs/pokemon/core/cosmetics.js:100](../funcoes/F00504.md)
- [getCosmetic — start/dados/src/funcs/pokemon/core/cosmetics.js:90](../funcoes/F00503.md)
- [getCosmeticRegistry — start/dados/src/funcs/pokemon/core/cosmetics.js:50](../funcoes/F00502.md)
- [getCosmeticsDir — start/dados/src/funcs/pokemon/core/cosmetics.js:17](../funcoes/F00501.md)


# C0638 — !sintese

---
**Comando(s):** `!sintese` / `!sintesepokemon` / `!pksintese` / `!fusao` / `!fuse` / `!pksintesepokemon` / `!pkpksintese` / `!pkfusao` / `!pkfuse` / `!pk sintese` / `!pokemon sintese` / `!pk pksintese` / `!pokemon pksintese` / `!pk sintesepokemon` / `!pokemon sintesepokemon` / `!pk pksintesepokemon` / `!pokemon pksintesepokemon` / `!pk pkpksintese` / `!pokemon pkpksintese` / `!pk fusao` / `!pokemon fusao` / `!pk pkfusao` / `!pokemon pkfusao` / `!pk fuse` / `!pokemon fuse` / `!pk pkfuse` / `!pokemon pkfuse`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdSintese — [start/dados/src/funcs/pokemon/commands/handler.js:5020](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:5020>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:5092 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
      sock,
      msg.key.remoteJid,
      null,
      menu,
      '⚡ MMORPG Pokémon • Painel de Fusão por Botões',
      buttons,
      msg
    )
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:5106 — `reply`:

````javascript
reply(sock, msg, result.message)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:5158 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
      sock,
      msg.key.remoteJid,
      null,
      caption,
      '⚡ MMORPG Pokémon • Resultado de Fusão com Imagem',
      resultButtons,
      msg,
      imageBuffer
    )
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:5174 — `reply`:

````javascript
reply(sock, msg, text, [userId])
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 5021:
````javascript
trainer = getOrCreateTrainer(userId, groupId)
````

Linha 5022:
````javascript
argRarity = args[0] ? args[0].toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") : null
````

Linha 5025:
````javascript
summary = getSurplusSummary(userId)
````

Linha 5026:
````javascript
menu = `🧬 *_\`SISTEMA DE SÍNTESE POKÉMON\`_* 🧬\n\n`
````

Linha 5027:
````javascript
menu += `Combine Pokémon excedentes (duplicados) para gerar um novo Pokémon de raridade superior!\n\n`
````

Linha 5028:
````javascript
menu += `🛡️ *Regra de Proteção*: O sistema sempre preserva o Pokémon de **maior nível** de cada espécie, seus favoritados e ativos no mercado.\n\n`
````

Linha 5030:
````javascript
menu += `📊 *Seus Pokémon Excedentes Disponíveis:*\n`
````

Linha 5031:
````javascript
menu += `⚪ *Comum*: ${summary.comum.available}/${summary.comum.required} ${summary.comum.canSynthesize ? '✅ (Pronto!)' : '❌'}\n`
````

Linha 5032:
````javascript
menu += `🟢 *Incomum*: ${summary.incomum.available}/${summary.incomum.required} ${summary.incomum.canSynthesize ? '✅ (Pronto!)' : '❌'}\n`
````

Linha 5033:
````javascript
menu += `🔵 *Raro*: ${summary.raro.available}/${summary.raro.required} ${summary.raro.canSynthesize ? '✅ (Pronto!)' : '❌'}\n`
````

Linha 5034:
````javascript
menu += `🟣 *Épico*: ${summary.epico.available}/${summary.epico.required} ${summary.epico.canSynthesize ? '✅ (Pronto!)' : '❌'}\n\n`
````

Linha 5036:
````javascript
menu += `📋 *Tabela de Receitas:*\n\n`
````

Linha 5037:
````javascript
menu += `⚪ *10 Comuns* ➔ 🟢 Incomum  ·  🔵 Raro  ·  🟣 Épico\n\n`
````

Linha 5038:
````javascript
menu += `🟢 *5 Incomuns* ➔ 🔵 Raro  ·  🟣 Épico  ·  🟠 Ultra Raro\n\n`
````

Linha 5039:
````javascript
menu += `🔵 *5 Raros* ➔ 🟣 Épico  ·  🟠 Ultra Raro\n\n`
````

Linha 5040:
````javascript
menu += `🟣 *5 Épicos* ➔ 🟠 Ultra Raro  ·  ⭐ Lendário\n\n`
````

Linha 5041:
````javascript
menu += `👇 *Selecione no menu de botões abaixo qual fusão deseja realizar:*`
````

Linha 5043:
````javascript
selectRows = [
      {
        header: `⚪ Síntese Comum (10x)`,
        title: `⚪ Fundir 10 Comuns (${summary.comum.available}/${summary.comum.required})`,
        description: `🟢 Incomum  ·  🔵 Raro  ·  🟣 Épico`,
        id: `${prefix}sintese comum`
      },
      {
        header: `🟢 Síntese Incomum (5x)`,
        title: `🟢 Fundir 5 Incomuns (${summary.incomum.available}/${summary.incomum.required})`,
        description: `🔵 Raro  ·  🟣 Épico  ·  🟠 Ultra Raro`,
        id: `${prefix}sintese incomum`
      },
      {
        header: `🔵 Síntese Rara (5x)`,
        title: `🔵 Fundir 5 Raros (${summary.raro.available}/${summary.raro.required})`,
        description: `🟣 Épico  ·  🟠 Ultra Raro`,
        id: `${prefix}sintese raro`
      },
      {
        header: `🟣 Síntese Épica (5x)`,
        title: `🟣 Fundir 5 Épicos (${summary.epico.available}/${summary.epico.required})`,
        description: `🟠 Ultra Raro  ·  ⭐ Lendário`,
        id: `${prefix}sintese epico`
      }
    ]
````

Linha 5070:
````javascript
buttons = [
      {
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '🧬 SELECIONAR FUSÃO',
          sections: [{ title: '🧬 Opções de Síntese Excedente', rows: selectRows }]
        })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '⚪ FUSÃO COMUM (10x)', id: `${prefix}sintese comum` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🟢 FUSÃO INCOMUM (5x)', id: `${prefix}sintese incomum` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '📦 VER MEU STORAGE BOX', id: `${prefix}pkbox` })
      }
    ]
````

Linha 5104:
````javascript
result = await performSynthesis(userId, groupId, argRarity)
````

Linha 5113:
````javascript
cardPath = await generateSynthesisCard({
      trainerName: trainer.name || userId.split('@')[0],
      pokemon: newPokemon,
      inputRarity,
      outcomeRarity,
      isUpgrade,
      isSuperUpgrade
    })
````

Linha 5122:
````javascript
userTag = `@${userId.split('@')[0]}`
````

Linha 5123:
````javascript
pokeName = formatPokemonName(newPokemon.species_name)
````

Linha 5124:
````javascript
rEmoji = RARITY_EMOJI[outcomeRarity] || '⚪'
````

Linha 5126:
````javascript
caption = `🧬 *_\`SISTEMA DE SÍNTESE POKÉMON\`_* 🧬\n\n`
````

Linha 5127:
````javascript
caption += `🎉 Parabéns ${userTag}! Sua fusão de Pokémon excedentes foi um sucesso absoluto!\n\n`
````

Linha 5128:
````javascript
caption += `✨ *Resultado:* *${pokeName}* (Nv. ${newPokemon.level}) ${newPokemon.is_shiny ? '✨' : ''}\n`
````

Linha 5129:
````javascript
caption += `🏅 *Raridade:* ${rEmoji} *${outcomeRarity.toUpperCase().replace('_', ' ')}*\n`
````

Linha 5133:
````javascript
caption += `\n🌟 *SORTE EXTRAORDINÁRIA!* Você acertou o *1% LENDÁRIO* na Síntese Épica! 🌟`
````

Linha 5135:
````javascript
caption += `\n🎉 *SÚPER UPGRADE!* Você conseguiu um salto de raridade surpreendente!`
````

Linha 5138:
````javascript
caption += `\n✨ *UPGRADE DA SORTE!* Você conseguiu uma raridade superior à esperada!`
````

Linha 5141:
````javascript
imageBuffer = readFileSync(cardPath)
````

Linha 5143:
````javascript
resultButtons = [
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '🧬 OUTRA SÍNTESE', id: `${prefix}sintese` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '📦 MEU STORAGE BOX', id: `${prefix}pkbox` })
      },
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: '⚡ MEU TIME', id: `${prefix}pktime` })
      }
    ]
````

Linha 5170:
````javascript
userTag = `@${userId.split('@')[0]}`
````

Linha 5171:
````javascript
pokeName = formatPokemonName(newPokemon.species_name)
````

Linha 5172:
````javascript
rEmoji = RARITY_EMOJI[outcomeRarity] || '⚪'
````

Linha 5173:
````javascript
text = `🧬 *SÍNTESE POKÉMON CONCLUÍDA!* 🧬\n\n🎉 Parabéns ${userTag}! Você gerou um *${pokeName}* Nv.${newPokemon.level} [${rEmoji} *${outcomeRarity.toUpperCase()}*]!`
````


### Retorno de cmdSintese — [start/dados/src/funcs/pokemon/commands/handler.js:5020](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:5020>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdSintese:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sections: [{ title: '🧬 Opções de Síntese Excedente', rows: selectRows }] (linha 5075)

sendInteractiveMessage(
      sock,
      msg.key.remoteJid,
      null,
      menu,
      '⚡ MMORPG Pokémon • Painel de Fusão por Botões',
      buttons,
      msg
    )

generateSynthesisCard({
      trainerName: trainer.name || userId.split('@')[0],
      pokemon: newPokemon,
      inputRarity,
      outcomeRarity,
      isUpgrade,
      isSuperUpgrade
    })

readFileSync(cardPath)

sendInteractiveMessage(
      sock,
      msg.key.remoteJid,
      null,
      caption,
      '⚡ MMORPG Pokémon • Resultado de Fusão com Imagem',
      resultButtons,
      msg,
      imageBuffer
    )
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:260](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:260>) até linha 265.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'sintese':
      case 'sintesepokemon':
      case 'pksintese':
      case 'fusao':
      case 'fuse':
        return await cmdSintese(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdSintese — start/dados/src/funcs/pokemon/commands/handler.js:5020](../funcoes/F00481.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [getSurplusSummary — start/dados/src/funcs/pokemon/core/synthesis.js:112](../funcoes/F00597.md)
- [performSynthesis — start/dados/src/funcs/pokemon/core/synthesis.js:131](../funcoes/F00598.md)
- [generateSynthesisCard — start/dados/src/funcs/pokemon/canvas/synthesisCard.js:130](../funcoes/F00397.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [getSurplusPokemonByRarity — start/dados/src/funcs/pokemon/core/synthesis.js:53](../funcoes/F00596.md)
- [createPokemon — start/dados/src/funcs/pokemon/core/trainer.js:135](../funcoes/F00624.md)
- [addLog — start/dados/src/funcs/pokemon/core/logger.js:25](../funcoes/F00545.md)
- [drawEnergyEffects — start/dados/src/funcs/pokemon/canvas/synthesisCard.js:72](../funcoes/F00396.md)
- [drawGlassRect — start/dados/src/funcs/pokemon/canvas/synthesisCard.js:43](../funcoes/F00395.md)
- [getOfficialArtUrl — start/dados/src/funcs/pokemon/core/pokeapi.js:1090](../funcoes/F00573.md)
- [getSpriteUrl — start/dados/src/funcs/pokemon/core/pokeapi.js:1082](../funcoes/F00572.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [getPokemon — start/dados/src/funcs/pokemon/core/pokeapi.js:348](../funcoes/F00557.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
- [getRandomNature — start/dados/src/funcs/pokemon/core/pokeapi.js:1016](../funcoes/F00570.md)
- [generateIVs — start/dados/src/funcs/pokemon/core/pokeapi.js:994](../funcoes/F00567.md)
- [generateEVs — start/dados/src/funcs/pokemon/core/pokeapi.js:1009](../funcoes/F00569.md)
- [calculateStats — start/dados/src/funcs/pokemon/core/pokeapi.js:955](../funcoes/F00565.md)
- [generateMovesForPokemon — start/dados/src/funcs/pokemon/core/trainer.js:652](../funcoes/F00644.md)
- [getParty — start/dados/src/funcs/pokemon/core/trainer.js:290](../funcoes/F00627.md)
- [parsePokemon — start/dados/src/funcs/pokemon/core/trainer.js:508](../funcoes/F00638.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [roll — start/dados/src/funcs/pokemon/core/pokeapi.js:995](../funcoes/F00568.md)
- [calcStat — start/dados/src/funcs/pokemon/core/pokeapi.js:975](../funcoes/F00566.md)
- [addMove — start/dados/src/funcs/pokemon/core/trainer.js:668](../funcoes/F00645.md)


# C0639 — !pkbatalhar

---
**Comando(s):** `!pkbatalhar` / `!pkbattle` / `!batalhar` / `!desafiar` / `!pkdesafiar` / `!pkpvp` / `!pk batalhar` / `!pokemon batalhar` / `!pk pkbatalhar` / `!pokemon pkbatalhar` / `!pk battle` / `!pokemon battle` / `!pk pkbattle` / `!pokemon pkbattle` / `!pk desafiar` / `!pokemon desafiar` / `!pk pkdesafiar` / `!pokemon pkdesafiar` / `!pk pvp` / `!pokemon pvp` / `!pk pkpvp` / `!pokemon pkpvp`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdBattle — [start/dados/src/funcs/pokemon/commands/handler.js:1762](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1762>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1785 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '⚔️ DESAFIAR JOGADOR', guideText, 'Batalhas PvP Interativas', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1789 — `reply`:

````javascript
reply(sock, msg, '❌ Você não pode desafiar você mesmo!')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1796 — `reply`:

````javascript
reply(sock, msg, `❌ O treinador *@${oppNick}* já está em uma batalha no momento!`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1819 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '⚔️ DESAFIO DE BATALHA', challengeText, `⚔️ ${challengerNick} VS ${defenderNick}`, buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1821 — `reply`:

````javascript
reply(sock, msg, result.message)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1767:
````javascript
mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0] ||
                    msg.message?.extendedTextMessage?.contextInfo?.participant
````

Linha 1771:
````javascript
guideText = `⚔️ *DESAFIAR UM TREINADOR PARA BATALHA PVP* ⚔️\n\n` +
      `Para desafiar outro jogador no grupo, use o comando marcando o usuário!\n\n` +
      `📌 *Exemplo:* *${prefix}pkbatalhar @usuário*\n` +
      `📌 *Exemplo:* *${prefix}desafiar @usuário*\n\n` +
      `💡 *Como funciona a batalha:*\n` +
      `• O jogador desafiado recebe um botão interativo para aceitar.\n` +
      `• A batalha ocorre em tempo real com tela gráfica e botões de ataques!`
````

Linha 1779:
````javascript
buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏟️ GINÁSIOS DE KANTO', id: `${prefix}pk ginasio` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🚨 RAIDS ATIVAS', id: `${prefix}pk raid` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏥 CURAR TIME', id: `${prefix}pk curar` }) }
    ]
````

Linha 1795:
````javascript
oppNick = getOrCreateTrainer(mentioned, groupId).name || mentioned.split('@')[0]
````

Linha 1799:
````javascript
result = await startPvPBattle(userId, mentioned, groupId)
````

Linha 1801:
````javascript
myPokemon = result.challengerPokemon
````

Linha 1802:
````javascript
oppPokemon = result.defenderPokemon
````

Linha 1803:
````javascript
challengerNick = getOrCreateTrainer(userId, groupId).name || userId.split('@')[0]
````

Linha 1804:
````javascript
defenderNick = getOrCreateTrainer(mentioned, groupId).name || mentioned.split('@')[0]
````

Linha 1806:
````javascript
challengeText = `⚔️ *DESAFIO DE BATALHA POKÉMON!* ⚔️\n\n`
````

Linha 1807:
````javascript
challengeText += `🥊 *DUELO:* @${challengerNick} 🆚 @${defenderNick}\n\n`
````

Linha 1808:
````javascript
challengeText += `🔴 *${formatPokemonName(myPokemon.species_name)}* (Nv.${myPokemon.level}) - @${challengerNick}\n`
````

Linha 1809:
````javascript
challengeText += `🆚\n`
````

Linha 1810:
````javascript
challengeText += `🔵 *${formatPokemonName(oppPokemon.species_name)}* (Nv.${oppPokemon.level}) - @${defenderNick}\n\n`
````

Linha 1811:
````javascript
challengeText += `👉 *@${defenderNick}*, toque no botão *⚔️ ACEITAR DESAFIO* ou digite *${prefix}aceitar* para iniciar o combate!`
````

Linha 1813:
````javascript
buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚔️ ACEITAR DESAFIO', id: `${prefix}pk aceitar` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏥 CURAR TIME', id: `${prefix}pk curar` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER MEU TIME', id: `${prefix}pk time` }) }
    ]
````


#### resendCurrentBattleScreen — [start/dados/src/funcs/pokemon/commands/handler.js:1718](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1718>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1749 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '⚔️ BATALHA PENDENTE', pendingMsg, `⚔️ ${challengerNick} VS ${defenderNick}`, buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1719:
````javascript
battle = getActiveBattle(userId, groupId)
````

Linha 1726:
````javascript
challengerTrainer = getOrCreateTrainer(battle.challenger_id, groupId)
````

Linha 1727:
````javascript
defenderTrainer = getOrCreateTrainer(battle.defender_id, groupId)
````

Linha 1728:
````javascript
challengerNick = challengerTrainer?.name || battle.challenger_id.split('@')[0]
````

Linha 1729:
````javascript
defenderNick = defenderTrainer?.name || battle.defender_id.split('@')[0]
````

Linha 1735:
````javascript
pendingMsg = `⚠️ *VOCÊ JÁ POSSUI UM DESAFIO PENDENTE!*\n\n`
````

Linha 1736:
````javascript
pendingMsg += `⚔️ *DUELO:* @${challengerNick} 🆚 @${defenderNick}\n\n`
````

Linha 1738:
````javascript
pendingMsg += `👉 *@${defenderNick}*, toque em *⚔️ ACEITAR DESAFIO* ou digite *${prefix}aceitar* para iniciar!`
````

Linha 1740:
````javascript
pendingMsg += `⏳ Aguardando *@${defenderNick}* aceitar o desafio (*${prefix}aceitar*)!`
````

Linha 1743:
````javascript
buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚔️ ACEITAR DESAFIO', id: `${prefix}pk aceitar` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏥 CURAR TIME', id: `${prefix}pk curar` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER MEU TIME', id: `${prefix}pk time` }) }
    ]
````


#### sendBattleTurn — [start/dados/src/funcs/pokemon/commands/handler.js:3412](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:3412>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3459 — `reply`:

````javascript
reply(sock, msg, fullText + '\n\n⚠️ Erro ao carregar interface visual, mas a batalha continua!')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3571 — `reply`:

````javascript
reply(sock, msg, fullText + '\n\n⚠️ Erro ao preparar imagem.')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3589 — `sendMessage`:

````javascript
sock.sendMessage(msg.key.remoteJid, { 
      interactiveMessage 
    }, { quoted: msg })
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3596 — `reply`:

````javascript
reply(sock, msg, (text || '') + '\n\n❌ Erro visual. Use !atacar [nome] para continuar.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 3414:
````javascript
db = getDB()
````

Linha 3415:
````javascript
groupId = msg.key.remoteJid
````

Linha 3418:
````javascript
battle = db.prepare('SELECT challenger_id, defender_id, is_championship, challenger_switches, defender_switches FROM battles WHERE id = ?').get(battleId)
````

Linha 3421:
````javascript
t1 = getOrCreateTrainer(battle.challenger_id, groupId)
````

Linha 3422:
````javascript
challengerNick = t1.name || battle.challenger_id.split('@')[0]
````

Linha 3425:
````javascript
t2 = getOrCreateTrainer(battle.defender_id, groupId)
````

Linha 3426:
````javascript
defenderNick = t2.name || battle.defender_id.split('@')[0]
````

Linha 3430:
````javascript
challengerNick = 'Treinador 1'
````

Linha 3431:
````javascript
defenderNick = opponentPokemon.is_wild ? `${formatPokemonName(opponentPokemon.species_name)} (Selvagem)` : 'Oponente'
````

Linha 3433:
````javascript
isChampionship = battle?.is_championship === 1
````

Linha 3434:
````javascript
champSettings = getGroupChampionshipSettings(groupId)
````

Linha 3437:
````javascript
vsBanner = isChampionship 
      ? `🏆 *MODO CAMPEONATO ATIVO!*\n⚔️ *COMBATE:* @${challengerNick} 🆚 @${defenderNick}`
      : `⚔️ *COMBATE:* @${challengerNick} 🆚 @${defenderNick}`
````

Linha 3441:
````javascript
fullText = text || ''
````

Linha 3443:
````javascript
fullText = `${vsBanner}\n\n${fullText}`
````

Linha 3446:
````javascript
isOwnerTurn = currentTurnId === myPokemon.owner_id
````

Linha 3447:
````javascript
imgBuffer = await generateBattleScreen(
      myPokemon, opponentPokemon, weather, isOwnerTurn, challengerNick, defenderNick,
      {
        isChampionship,
        challengerSwitches: battle?.challenger_switches || 0,
        defenderSwitches: battle?.defender_switches || 0,
        maxSwitches: champSettings?.championship_max_switches ?? 2
      }
    )
````

Linha 3463:
````javascript
media = await prepareWAMessageMedia({ 
      image: imgBuffer,
      mimetype: 'image/jpeg'
    }, { 
      upload: sock.waUploadToServer,
      mediaCache: undefined,
      logger: undefined
    })
````

Linha 3473:
````javascript
attackRows = await Promise.all((myPokemon.moves || []).map(async (m, idx) => {
      let moveData = null;
      try {
        moveData = await getMove(m.name);
      } catch (e) {}
      const moveType = (moveData?.type?.name || m.type || 'normal').toLowerCase();
      const moveEmoji = TYPE_EMOJI[moveType] || '⚔️';
      const moveTypePt = (TYPE_PT[moveType] || moveType).toUpperCase();

      return {
        header: `${moveEmoji} ${moveTypePt} • Slot ${idx + 1}`,
        title: `${moveEmoji} ${formatPokemonName(m.name)}`,
        description: `PP: ${m.pp}/${m.maxPp || m.pp}`,
        id: `${prefix}pk atacar ${idx + 1}`
      };
    }))
````

Linha 3474:
````javascript
moveData = null
````

Linha 3476:
````javascript
moveData = await getMove(m.name)
````

Linha 3478:
````javascript
moveType = (moveData?.type?.name || m.type || 'normal').toLowerCase()
````

Linha 3479:
````javascript
moveEmoji = TYPE_EMOJI[moveType] || '⚔️'
````

Linha 3480:
````javascript
moveTypePt = (TYPE_PT[moveType] || moveType).toUpperCase()
````

Linha 3525:
````javascript
buttons = [
      {
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '⚔️ ATACAR',
          sections: [{ title: 'Seus Movimentos', rows: attackRows }]
        })
      }
    ]
````

Linha 3535:
````javascript
maxSwitches = champSettings?.championship_max_switches ?? 2
````

Linha 3566:
````javascript
isSelfTurn = isOwnerTurn
````

Linha 3567:
````javascript
turnName = isSelfTurn ? myPokemon.species_name : opponentPokemon.species_name
````

Linha 3574:
````javascript
interactiveMessage = {
      header: {
        title: '⚔️ BATALHA POKÉMON',
        hasMediaAttachment: true,
        imageMessage: media.imageMessage
      },
      body: { text: fullText },
      footer: { text: `⚔️ ${challengerNick} VS ${defenderNick} • Turno: ${formatPokemonName(turnName)}` },
      nativeFlowMessage: {
        buttons,
        messageVersion: 1
      }
    }
````


### Retorno de cmdBattle — [start/dados/src/funcs/pokemon/commands/handler.js:1762](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1762>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdBattle:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '⚔️ DESAFIAR JOGADOR', guideText, 'Batalhas PvP Interativas', buttons, msg)

sendInteractiveMessage(sock, msg.key.remoteJid, '⚔️ DESAFIO DE BATALHA', challengeText, `⚔️ ${challengerNick} VS ${defenderNick}`, buttons, msg)
````


Função resendCurrentBattleScreen:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '⚔️ BATALHA PENDENTE', pendingMsg, `⚔️ ${challengerNick} VS ${defenderNick}`, buttons, msg)
````


Função sendBattleTurn:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
generateBattleScreen(
      myPokemon, opponentPokemon, weather, isOwnerTurn, challengerNick, defenderNick,
      {
        isChampionship,
        challengerSwitches: battle?.challenger_switches || 0,
        defenderSwitches: battle?.defender_switches || 0,
        maxSwitches: champSettings?.championship_max_switches ?? 2
      }
    )

prepareWAMessageMedia({ 
      image: imgBuffer,
      mimetype: 'image/jpeg'
    }, { 
      upload: sock.waUploadToServer,
      mediaCache: undefined,
      logger: undefined
    })

image: imgBuffer (linha 3464)

sections: [{ title: 'Seus Movimentos', rows: attackRows }] (linha 3530)

sections: [{ title: 'Seu Time', rows: switchRows }] (linha 3545)

sections: [{ title: 'Itens Medicinais', rows: itemRows }] (linha 3554)

nativeFlowMessage: {
        buttons,
        messageVersion: 1
      } (linha 3582)

buttons: buttons (linha 3583)

interactiveMessage: interactiveMessage (linha 3590)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:268](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:268>) até linha 272.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'batalhar':
      case 'battle':
      case 'desafiar':
      case 'pvp':
        return await cmdBattle(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdBattle — start/dados/src/funcs/pokemon/commands/handler.js:1762](../funcoes/F00421.md)
- [resendCurrentBattleScreen — start/dados/src/funcs/pokemon/commands/handler.js:1718](../funcoes/F00420.md)
- [getActiveBattle — start/dados/src/funcs/pokemon/battle/battle.js:954](../funcoes/F00340.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [startPvPBattle — start/dados/src/funcs/pokemon/battle/battle.js:232](../funcoes/F00331.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [sendBattleTurn — start/dados/src/funcs/pokemon/commands/handler.js:3412](../funcoes/F00459.md)
- [findUserBattle — start/dados/src/funcs/pokemon/battle/battle.js:302](../funcoes/F00332.md)
- [parseBattle — start/dados/src/funcs/pokemon/battle/battle.js:962](../funcoes/F00341.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [getLeadPokemon — start/dados/src/funcs/pokemon/core/trainer.js:321](../funcoes/F00629.md)
- [getGroupChampionshipSettings — start/dados/src/funcs/pokemon/core/database.js:612](../funcoes/F00518.md)
- [buildBattleStartMessage — start/dados/src/funcs/pokemon/battle/battle.js:992](../funcoes/F00342.md)
- [generateBattleScreen — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:770](../funcoes/F00384.md)
- [getMove — start/dados/src/funcs/pokemon/core/pokeapi.js:763](../funcoes/F00560.md)
- [getParty — start/dados/src/funcs/pokemon/core/trainer.js:290](../funcoes/F00627.md)
- [getInventory — start/dados/src/funcs/pokemon/economy/shop.js:416](../funcoes/F00670.md)
- [cleanExpiredBattles — start/dados/src/funcs/pokemon/battle/battle.js:1004](../funcoes/F00343.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [drawRoundRectHelper — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:1035](../funcoes/F00386.md)
- [loadImageSafe — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:94](../funcoes/F00376.md)
- [getSpriteUrl — start/dados/src/funcs/pokemon/core/pokeapi.js:1082](../funcoes/F00572.md)
- [drawHPBar — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:996](../funcoes/F00385.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)


# C0640 — !pkaceitar

---
**Comando(s):** `!pkaceitar` / `!pkaccept` / `!pk aceitar` / `!pokemon aceitar` / `!pk pkaceitar` / `!pokemon pkaceitar` / `!pk accept` / `!pokemon accept` / `!pk pkaccept` / `!pokemon pkaccept`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdAcceptBattle — [start/dados/src/funcs/pokemon/commands/handler.js:1916](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1916>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1926 — `reply`:

````javascript
reply(sock, msg, result.message)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1917:
````javascript
result = acceptBattle(userId, groupId)
````


#### sendBattleTurn — [start/dados/src/funcs/pokemon/commands/handler.js:3412](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:3412>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3459 — `reply`:

````javascript
reply(sock, msg, fullText + '\n\n⚠️ Erro ao carregar interface visual, mas a batalha continua!')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3571 — `reply`:

````javascript
reply(sock, msg, fullText + '\n\n⚠️ Erro ao preparar imagem.')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3589 — `sendMessage`:

````javascript
sock.sendMessage(msg.key.remoteJid, { 
      interactiveMessage 
    }, { quoted: msg })
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3596 — `reply`:

````javascript
reply(sock, msg, (text || '') + '\n\n❌ Erro visual. Use !atacar [nome] para continuar.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 3414:
````javascript
db = getDB()
````

Linha 3415:
````javascript
groupId = msg.key.remoteJid
````

Linha 3418:
````javascript
battle = db.prepare('SELECT challenger_id, defender_id, is_championship, challenger_switches, defender_switches FROM battles WHERE id = ?').get(battleId)
````

Linha 3421:
````javascript
t1 = getOrCreateTrainer(battle.challenger_id, groupId)
````

Linha 3422:
````javascript
challengerNick = t1.name || battle.challenger_id.split('@')[0]
````

Linha 3425:
````javascript
t2 = getOrCreateTrainer(battle.defender_id, groupId)
````

Linha 3426:
````javascript
defenderNick = t2.name || battle.defender_id.split('@')[0]
````

Linha 3430:
````javascript
challengerNick = 'Treinador 1'
````

Linha 3431:
````javascript
defenderNick = opponentPokemon.is_wild ? `${formatPokemonName(opponentPokemon.species_name)} (Selvagem)` : 'Oponente'
````

Linha 3433:
````javascript
isChampionship = battle?.is_championship === 1
````

Linha 3434:
````javascript
champSettings = getGroupChampionshipSettings(groupId)
````

Linha 3437:
````javascript
vsBanner = isChampionship 
      ? `🏆 *MODO CAMPEONATO ATIVO!*\n⚔️ *COMBATE:* @${challengerNick} 🆚 @${defenderNick}`
      : `⚔️ *COMBATE:* @${challengerNick} 🆚 @${defenderNick}`
````

Linha 3441:
````javascript
fullText = text || ''
````

Linha 3443:
````javascript
fullText = `${vsBanner}\n\n${fullText}`
````

Linha 3446:
````javascript
isOwnerTurn = currentTurnId === myPokemon.owner_id
````

Linha 3447:
````javascript
imgBuffer = await generateBattleScreen(
      myPokemon, opponentPokemon, weather, isOwnerTurn, challengerNick, defenderNick,
      {
        isChampionship,
        challengerSwitches: battle?.challenger_switches || 0,
        defenderSwitches: battle?.defender_switches || 0,
        maxSwitches: champSettings?.championship_max_switches ?? 2
      }
    )
````

Linha 3463:
````javascript
media = await prepareWAMessageMedia({ 
      image: imgBuffer,
      mimetype: 'image/jpeg'
    }, { 
      upload: sock.waUploadToServer,
      mediaCache: undefined,
      logger: undefined
    })
````

Linha 3473:
````javascript
attackRows = await Promise.all((myPokemon.moves || []).map(async (m, idx) => {
      let moveData = null;
      try {
        moveData = await getMove(m.name);
      } catch (e) {}
      const moveType = (moveData?.type?.name || m.type || 'normal').toLowerCase();
      const moveEmoji = TYPE_EMOJI[moveType] || '⚔️';
      const moveTypePt = (TYPE_PT[moveType] || moveType).toUpperCase();

      return {
        header: `${moveEmoji} ${moveTypePt} • Slot ${idx + 1}`,
        title: `${moveEmoji} ${formatPokemonName(m.name)}`,
        description: `PP: ${m.pp}/${m.maxPp || m.pp}`,
        id: `${prefix}pk atacar ${idx + 1}`
      };
    }))
````

Linha 3474:
````javascript
moveData = null
````

Linha 3476:
````javascript
moveData = await getMove(m.name)
````

Linha 3478:
````javascript
moveType = (moveData?.type?.name || m.type || 'normal').toLowerCase()
````

Linha 3479:
````javascript
moveEmoji = TYPE_EMOJI[moveType] || '⚔️'
````

Linha 3480:
````javascript
moveTypePt = (TYPE_PT[moveType] || moveType).toUpperCase()
````

Linha 3525:
````javascript
buttons = [
      {
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '⚔️ ATACAR',
          sections: [{ title: 'Seus Movimentos', rows: attackRows }]
        })
      }
    ]
````

Linha 3535:
````javascript
maxSwitches = champSettings?.championship_max_switches ?? 2
````

Linha 3566:
````javascript
isSelfTurn = isOwnerTurn
````

Linha 3567:
````javascript
turnName = isSelfTurn ? myPokemon.species_name : opponentPokemon.species_name
````

Linha 3574:
````javascript
interactiveMessage = {
      header: {
        title: '⚔️ BATALHA POKÉMON',
        hasMediaAttachment: true,
        imageMessage: media.imageMessage
      },
      body: { text: fullText },
      footer: { text: `⚔️ ${challengerNick} VS ${defenderNick} • Turno: ${formatPokemonName(turnName)}` },
      nativeFlowMessage: {
        buttons,
        messageVersion: 1
      }
    }
````


### Retorno de cmdAcceptBattle — [start/dados/src/funcs/pokemon/commands/handler.js:1916](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1916>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdAcceptBattle:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função sendBattleTurn:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
generateBattleScreen(
      myPokemon, opponentPokemon, weather, isOwnerTurn, challengerNick, defenderNick,
      {
        isChampionship,
        challengerSwitches: battle?.challenger_switches || 0,
        defenderSwitches: battle?.defender_switches || 0,
        maxSwitches: champSettings?.championship_max_switches ?? 2
      }
    )

prepareWAMessageMedia({ 
      image: imgBuffer,
      mimetype: 'image/jpeg'
    }, { 
      upload: sock.waUploadToServer,
      mediaCache: undefined,
      logger: undefined
    })

image: imgBuffer (linha 3464)

sections: [{ title: 'Seus Movimentos', rows: attackRows }] (linha 3530)

sections: [{ title: 'Seu Time', rows: switchRows }] (linha 3545)

sections: [{ title: 'Itens Medicinais', rows: itemRows }] (linha 3554)

nativeFlowMessage: {
        buttons,
        messageVersion: 1
      } (linha 3582)

buttons: buttons (linha 3583)

interactiveMessage: interactiveMessage (linha 3590)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:274](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:274>) até linha 276.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'aceitar':
      case 'accept':
        return await cmdAcceptBattle(sock, msg, userId, groupId, prefix);
````

### Funções vinculadas

- [cmdAcceptBattle — start/dados/src/funcs/pokemon/commands/handler.js:1916](../funcoes/F00424.md)
- [acceptBattle — start/dados/src/funcs/pokemon/battle/battle.js:317](../funcoes/F00333.md)
- [sendBattleTurn — start/dados/src/funcs/pokemon/commands/handler.js:3412](../funcoes/F00459.md)
- [cleanExpiredBattles — start/dados/src/funcs/pokemon/battle/battle.js:1004](../funcoes/F00343.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parseBattle — start/dados/src/funcs/pokemon/battle/battle.js:962](../funcoes/F00341.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [getGroupChampionshipSettings — start/dados/src/funcs/pokemon/core/database.js:612](../funcoes/F00518.md)
- [generateBattleScreen — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:770](../funcoes/F00384.md)
- [getMove — start/dados/src/funcs/pokemon/core/pokeapi.js:763](../funcoes/F00560.md)
- [getParty — start/dados/src/funcs/pokemon/core/trainer.js:290](../funcoes/F00627.md)
- [getInventory — start/dados/src/funcs/pokemon/economy/shop.js:416](../funcoes/F00670.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [drawRoundRectHelper — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:1035](../funcoes/F00386.md)
- [loadImageSafe — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:94](../funcoes/F00376.md)
- [getSpriteUrl — start/dados/src/funcs/pokemon/core/pokeapi.js:1082](../funcoes/F00572.md)
- [drawHPBar — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:996](../funcoes/F00385.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)


# C0641 — !pkatacar

---
**Comando(s):** `!pkatacar` / `!pkattack` / `!pk atacar` / `!pokemon atacar` / `!pk pkatacar` / `!pokemon pkatacar` / `!pk attack` / `!pokemon attack` / `!pk pkattack` / `!pokemon pkattack`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdAttack — [start/dados/src/funcs/pokemon/commands/handler.js:1930](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1930>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1942 — `reply`:

````javascript
reply(sock, msg, '❌ Você não tem Pokémon no time!')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1950 — `reply`:

````javascript
reply(sock, msg, text)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1956 — `reply`:

````javascript
reply(sock, msg, result.message)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1970 — `reply`:

````javascript
reply(sock, msg, result.message)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1931:
````javascript
moveName = args.join(' ')
````

Linha 1933:
````javascript
battle = getActiveBattle(userId, groupId)
````

Linha 1934:
````javascript
activePokemon = null
````

Linha 1936:
````javascript
isChallenger = battle.challenger_id === userId
````

Linha 1937:
````javascript
activePokemon = isChallenger ? battle.challengerPokemon : battle.defenderPokemon
````

Linha 1939:
````javascript
activePokemon = getLeadPokemon(userId, groupId)
````

Linha 1944:
````javascript
moves = activePokemon.moves || []
````

Linha 1945:
````javascript
text = `⚔️ *Movimentos de ${formatPokemonName(activePokemon.species_name)}* (Nv.${activePokemon.level}):\n\n`
````

Linha 1947:
````javascript
text += `${idx + 1}. *${formatPokemonName(m.name)}* (PP: ${m.pp}/${m.maxPp || m.pp})\n`
````

Linha 1949:
````javascript
text += `\n💡 Use *${prefix}atacar [1-${moves.length}]* ou *${prefix}atacar [nome]*`
````

Linha 1953:
````javascript
result = await executeAttack(userId, groupId, moveName)
````

Linha 1963:
````javascript
b = result.battle
````

Linha 1964:
````javascript
isNextChallenger = b.current_turn === b.challenger_id
````

Linha 1965:
````javascript
activePokemon = isNextChallenger ? b.challengerPokemon : b.defenderPokemon
````


#### sendBattleTurn — [start/dados/src/funcs/pokemon/commands/handler.js:3412](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:3412>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3459 — `reply`:

````javascript
reply(sock, msg, fullText + '\n\n⚠️ Erro ao carregar interface visual, mas a batalha continua!')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3571 — `reply`:

````javascript
reply(sock, msg, fullText + '\n\n⚠️ Erro ao preparar imagem.')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3589 — `sendMessage`:

````javascript
sock.sendMessage(msg.key.remoteJid, { 
      interactiveMessage 
    }, { quoted: msg })
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3596 — `reply`:

````javascript
reply(sock, msg, (text || '') + '\n\n❌ Erro visual. Use !atacar [nome] para continuar.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 3414:
````javascript
db = getDB()
````

Linha 3415:
````javascript
groupId = msg.key.remoteJid
````

Linha 3418:
````javascript
battle = db.prepare('SELECT challenger_id, defender_id, is_championship, challenger_switches, defender_switches FROM battles WHERE id = ?').get(battleId)
````

Linha 3421:
````javascript
t1 = getOrCreateTrainer(battle.challenger_id, groupId)
````

Linha 3422:
````javascript
challengerNick = t1.name || battle.challenger_id.split('@')[0]
````

Linha 3425:
````javascript
t2 = getOrCreateTrainer(battle.defender_id, groupId)
````

Linha 3426:
````javascript
defenderNick = t2.name || battle.defender_id.split('@')[0]
````

Linha 3430:
````javascript
challengerNick = 'Treinador 1'
````

Linha 3431:
````javascript
defenderNick = opponentPokemon.is_wild ? `${formatPokemonName(opponentPokemon.species_name)} (Selvagem)` : 'Oponente'
````

Linha 3433:
````javascript
isChampionship = battle?.is_championship === 1
````

Linha 3434:
````javascript
champSettings = getGroupChampionshipSettings(groupId)
````

Linha 3437:
````javascript
vsBanner = isChampionship 
      ? `🏆 *MODO CAMPEONATO ATIVO!*\n⚔️ *COMBATE:* @${challengerNick} 🆚 @${defenderNick}`
      : `⚔️ *COMBATE:* @${challengerNick} 🆚 @${defenderNick}`
````

Linha 3441:
````javascript
fullText = text || ''
````

Linha 3443:
````javascript
fullText = `${vsBanner}\n\n${fullText}`
````

Linha 3446:
````javascript
isOwnerTurn = currentTurnId === myPokemon.owner_id
````

Linha 3447:
````javascript
imgBuffer = await generateBattleScreen(
      myPokemon, opponentPokemon, weather, isOwnerTurn, challengerNick, defenderNick,
      {
        isChampionship,
        challengerSwitches: battle?.challenger_switches || 0,
        defenderSwitches: battle?.defender_switches || 0,
        maxSwitches: champSettings?.championship_max_switches ?? 2
      }
    )
````

Linha 3463:
````javascript
media = await prepareWAMessageMedia({ 
      image: imgBuffer,
      mimetype: 'image/jpeg'
    }, { 
      upload: sock.waUploadToServer,
      mediaCache: undefined,
      logger: undefined
    })
````

Linha 3473:
````javascript
attackRows = await Promise.all((myPokemon.moves || []).map(async (m, idx) => {
      let moveData = null;
      try {
        moveData = await getMove(m.name);
      } catch (e) {}
      const moveType = (moveData?.type?.name || m.type || 'normal').toLowerCase();
      const moveEmoji = TYPE_EMOJI[moveType] || '⚔️';
      const moveTypePt = (TYPE_PT[moveType] || moveType).toUpperCase();

      return {
        header: `${moveEmoji} ${moveTypePt} • Slot ${idx + 1}`,
        title: `${moveEmoji} ${formatPokemonName(m.name)}`,
        description: `PP: ${m.pp}/${m.maxPp || m.pp}`,
        id: `${prefix}pk atacar ${idx + 1}`
      };
    }))
````

Linha 3474:
````javascript
moveData = null
````

Linha 3476:
````javascript
moveData = await getMove(m.name)
````

Linha 3478:
````javascript
moveType = (moveData?.type?.name || m.type || 'normal').toLowerCase()
````

Linha 3479:
````javascript
moveEmoji = TYPE_EMOJI[moveType] || '⚔️'
````

Linha 3480:
````javascript
moveTypePt = (TYPE_PT[moveType] || moveType).toUpperCase()
````

Linha 3525:
````javascript
buttons = [
      {
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '⚔️ ATACAR',
          sections: [{ title: 'Seus Movimentos', rows: attackRows }]
        })
      }
    ]
````

Linha 3535:
````javascript
maxSwitches = champSettings?.championship_max_switches ?? 2
````

Linha 3566:
````javascript
isSelfTurn = isOwnerTurn
````

Linha 3567:
````javascript
turnName = isSelfTurn ? myPokemon.species_name : opponentPokemon.species_name
````

Linha 3574:
````javascript
interactiveMessage = {
      header: {
        title: '⚔️ BATALHA POKÉMON',
        hasMediaAttachment: true,
        imageMessage: media.imageMessage
      },
      body: { text: fullText },
      footer: { text: `⚔️ ${challengerNick} VS ${defenderNick} • Turno: ${formatPokemonName(turnName)}` },
      nativeFlowMessage: {
        buttons,
        messageVersion: 1
      }
    }
````


### Retorno de cmdAttack — [start/dados/src/funcs/pokemon/commands/handler.js:1930](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1930>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdAttack:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função sendBattleTurn:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
generateBattleScreen(
      myPokemon, opponentPokemon, weather, isOwnerTurn, challengerNick, defenderNick,
      {
        isChampionship,
        challengerSwitches: battle?.challenger_switches || 0,
        defenderSwitches: battle?.defender_switches || 0,
        maxSwitches: champSettings?.championship_max_switches ?? 2
      }
    )

prepareWAMessageMedia({ 
      image: imgBuffer,
      mimetype: 'image/jpeg'
    }, { 
      upload: sock.waUploadToServer,
      mediaCache: undefined,
      logger: undefined
    })

image: imgBuffer (linha 3464)

sections: [{ title: 'Seus Movimentos', rows: attackRows }] (linha 3530)

sections: [{ title: 'Seu Time', rows: switchRows }] (linha 3545)

sections: [{ title: 'Itens Medicinais', rows: itemRows }] (linha 3554)

nativeFlowMessage: {
        buttons,
        messageVersion: 1
      } (linha 3582)

buttons: buttons (linha 3583)

interactiveMessage: interactiveMessage (linha 3590)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:278](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:278>) até linha 280.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'atacar':
      case 'attack':
        return await cmdAttack(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdAttack — start/dados/src/funcs/pokemon/commands/handler.js:1930](../funcoes/F00425.md)
- [getActiveBattle — start/dados/src/funcs/pokemon/battle/battle.js:954](../funcoes/F00340.md)
- [getLeadPokemon — start/dados/src/funcs/pokemon/core/trainer.js:321](../funcoes/F00629.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [executeAttack — start/dados/src/funcs/pokemon/battle/battle.js:340](../funcoes/F00334.md)
- [checkAchievements — start/dados/src/funcs/pokemon/economy/achievements.js:109](../funcoes/F00650.md)
- [updateQuestProgress — start/dados/src/funcs/pokemon/economy/achievements.js:220](../funcoes/F00653.md)
- [sendBattleTurn — start/dados/src/funcs/pokemon/commands/handler.js:3412](../funcoes/F00459.md)
- [findUserBattle — start/dados/src/funcs/pokemon/battle/battle.js:302](../funcoes/F00332.md)
- [parseBattle — start/dados/src/funcs/pokemon/battle/battle.js:962](../funcoes/F00341.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [getPokemon — start/dados/src/funcs/pokemon/core/pokeapi.js:348](../funcoes/F00557.md)
- [generateMovesForPokemon — start/dados/src/funcs/pokemon/core/trainer.js:652](../funcoes/F00644.md)
- [updatePokemon — start/dados/src/funcs/pokemon/core/trainer.js:390](../funcoes/F00634.md)
- [getMove — start/dados/src/funcs/pokemon/core/pokeapi.js:763](../funcoes/F00560.md)
- [processStatusEffect — start/dados/src/funcs/pokemon/battle/battle.js:180](../funcoes/F00330.md)
- [executeNpcAiCounterAttack — start/dados/src/funcs/pokemon/battle/npc.js:337](../funcoes/F00358.md)
- [finalizeNpcBattle — start/dados/src/funcs/pokemon/battle/npc.js:417](../funcoes/F00359.md)
- [parseTypes — start/dados/src/funcs/pokemon/battle/battle.js:476](../funcoes/F00335.md)
- [checkAccuracy — start/dados/src/funcs/pokemon/battle/battle.js:150](../funcoes/F00327.md)
- [checkCrit — start/dados/src/funcs/pokemon/battle/battle.js:159](../funcoes/F00328.md)
- [calculateDamage — start/dados/src/funcs/pokemon/battle/battle.js:69](../funcoes/F00326.md)
- [applyStatusEffect — start/dados/src/funcs/pokemon/battle/battle.js:168](../funcoes/F00329.md)
- [handleBattleEnd — start/dados/src/funcs/pokemon/battle/battle.js:708](../funcoes/F00336.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [addCoins — start/dados/src/funcs/pokemon/core/trainer.js:59](../funcoes/F00618.md)
- [addTrainerExp — start/dados/src/funcs/pokemon/core/trainer.js:82](../funcoes/F00620.md)
- [check — start/dados/src/funcs/pokemon/economy/achievements.js:115](../funcoes/F00651.md)
- [getDailyQuests — start/dados/src/funcs/pokemon/economy/achievements.js:198](../funcoes/F00652.md)
- [getGroupChampionshipSettings — start/dados/src/funcs/pokemon/core/database.js:612](../funcoes/F00518.md)
- [generateBattleScreen — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:770](../funcoes/F00384.md)
- [getParty — start/dados/src/funcs/pokemon/core/trainer.js:290](../funcoes/F00627.md)
- [getInventory — start/dados/src/funcs/pokemon/economy/shop.js:416](../funcoes/F00670.md)
- [cleanExpiredBattles — start/dados/src/funcs/pokemon/battle/battle.js:1004](../funcoes/F00343.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [addMove — start/dados/src/funcs/pokemon/core/trainer.js:668](../funcoes/F00645.md)
- [updateNpcCooldown — start/dados/src/funcs/pokemon/battle/npc.js:121](../funcoes/F00354.md)
- [addPokemonExp — start/dados/src/funcs/pokemon/core/trainer.js:448](../funcoes/F00637.md)
- [createPokemon — start/dados/src/funcs/pokemon/core/trainer.js:135](../funcoes/F00624.md)
- [addLog — start/dados/src/funcs/pokemon/core/logger.js:25](../funcoes/F00545.md)
- [getTypeEffectiveness — start/dados/src/funcs/pokemon/battle/battle.js:57](../funcoes/F00325.md)
- [updateEloAfterBattle — start/dados/src/funcs/pokemon/core/elo.js:46](../funcoes/F00524.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [calculateTrainerLevel — start/dados/src/funcs/pokemon/core/trainer.js:101](../funcoes/F00621.md)
- [drawRoundRectHelper — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:1035](../funcoes/F00386.md)
- [loadImageSafe — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:94](../funcoes/F00376.md)
- [getSpriteUrl — start/dados/src/funcs/pokemon/core/pokeapi.js:1082](../funcoes/F00572.md)
- [drawHPBar — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:996](../funcoes/F00385.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonById — start/dados/src/funcs/pokemon/core/trainer.js:276](../funcoes/F00626.md)
- [calculateStats — start/dados/src/funcs/pokemon/core/pokeapi.js:955](../funcoes/F00565.md)
- [getPokemonXpInfo — start/dados/src/funcs/pokemon/core/trainer.js:415](../funcoes/F00636.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
- [getRandomNature — start/dados/src/funcs/pokemon/core/pokeapi.js:1016](../funcoes/F00570.md)
- [generateIVs — start/dados/src/funcs/pokemon/core/pokeapi.js:994](../funcoes/F00567.md)
- [generateEVs — start/dados/src/funcs/pokemon/core/pokeapi.js:1009](../funcoes/F00569.md)
- [parsePokemon — start/dados/src/funcs/pokemon/core/trainer.js:508](../funcoes/F00638.md)
- [calculateEloChange — start/dados/src/funcs/pokemon/core/elo.js:35](../funcoes/F00523.md)
- [getEloDivision — start/dados/src/funcs/pokemon/core/elo.js:25](../funcoes/F00522.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [calcStat — start/dados/src/funcs/pokemon/core/pokeapi.js:975](../funcoes/F00566.md)
- [roll — start/dados/src/funcs/pokemon/core/pokeapi.js:995](../funcoes/F00568.md)


# C0642 — !pktrocar

---
**Comando(s):** `!pktrocar` / `!pkswitch` / `!pktrade` / `!pkpktrocar` / `!pkpkswitch` / `!pk trocar` / `!pokemon trocar` / `!pk pktrocar` / `!pokemon pktrocar` / `!pk trade` / `!pokemon trade` / `!pk pktrade` / `!pokemon pktrade` / `!pk pkpktrocar` / `!pokemon pkpktrocar` / `!pk switch` / `!pokemon switch` / `!pk pkswitch` / `!pokemon pkswitch` / `!pk pkpkswitch` / `!pokemon pkpkswitch`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdSwitch — [start/dados/src/funcs/pokemon/commands/handler.js:1974](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1974>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1987 — `reply`:

````javascript
reply(sock, msg, `❌ Use: *${prefix}trocar [1-6]* ou *${prefix}trocar <nome>* (ex: *${prefix}trocar 2*)`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1995 — `reply`:

````javascript
reply(sock, msg, result.message)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2005 — `reply`:

````javascript
reply(sock, msg, result.message)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2010 — `reply`:

````javascript
reply(sock, msg, `❌ Você só tem ${party.length} Pokémon no time!`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2014 — `reply`:

````javascript
reply(sock, msg, '❌ Este Pokémon está desmaiado!')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2017 — `reply`:

````javascript
reply(sock, msg, `✅ *${formatPokemonName(targetPokemon.species_name)}* está em campo!`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1975:
````javascript
slot = parseInt(args[0])
````

Linha 1976:
````javascript
party = getParty(userId, groupId)
````

Linha 1979:
````javascript
searchName = args.join(' ').toLowerCase()
````

Linha 1980:
````javascript
foundIdx = party.findIndex(p => p.species_name.toLowerCase() === searchName || formatPokemonName(p.species_name).toLowerCase() === searchName)
````

Linha 1982:
````javascript
slot = foundIdx + 1
````

Linha 1993:
````javascript
result = await switchPokemon(userId, groupId, slot)
````

Linha 2013:
````javascript
targetPokemon = party[slot - 1]
````


#### cmdTrade — [start/dados/src/funcs/pokemon/commands/handler.js:1825](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1825>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1842 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '🤝 TROCA DE POKÉMON', guideText, 'Sistema de Trocas Interativas', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1846 — `reply`:

````javascript
reply(sock, msg, '❌ Você não pode trocar com você mesmo!')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1852 — `reply`:

````javascript
reply(sock, msg, '❌ Seu time está vazio! Capture Pokémon para poder trocar.')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1853 — `reply`:

````javascript
reply(sock, msg, `❌ O time de @${mentioned.split('@')[0]} está vazio!`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1865 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '🤝 SOLICITAÇÃO DE TROCA', text, 'Trocas entre Treinadores', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1826:
````javascript
mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0] ||
                    msg.message?.extendedTextMessage?.contextInfo?.participant
````

Linha 1830:
````javascript
guideText = `🤝 *TROCAR POKÉMON COM OUTRO TREINADOR* 🤝\n\n` +
      `Para propor uma troca de Pokémon com alguém no grupo, marque a pessoa!\n\n` +
      `📌 *Exemplo:* *${prefix}trocar @usuário*\n` +
      `📌 *Exemplo:* *${prefix}pktrocar @usuário*\n\n` +
      `💡 *Mercado Global:* Você também pode anunciar Pokémon à venda usando *${prefix}vender [ID] [preço]* e comprar de outros treinadores!`
````

Linha 1836:
````javascript
buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 MERCADO POKÉMON', id: `${prefix}pk mercado` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 POKÉMON BOX', id: `${prefix}pk box` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🛒 POKÉSHOP', id: `${prefix}pk shop` }) }
    ]
````

Linha 1855:
````javascript
text = `🤝 *PROPOSTA DE TROCA DE POKÉMON!* 🤝\n\n` +
    `Treinador @${userId.split('@')[0]} quer iniciar uma troca de Pokémon com @${mentioned.split('@')[0]}!\n\n` +
    `👉 Toque no botão do *🏪 MERCADO GLOBAL* para ver anúncios ativos ou navegue pela sua box de trocas!`
````

Linha 1859:
````javascript
buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏪 MERCADO GLOBAL', id: `${prefix}pk mercado` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 MINHA BOX', id: `${prefix}pk box` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) }
  ]
````


#### sendBattleTurn — [start/dados/src/funcs/pokemon/commands/handler.js:3412](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:3412>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3459 — `reply`:

````javascript
reply(sock, msg, fullText + '\n\n⚠️ Erro ao carregar interface visual, mas a batalha continua!')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3571 — `reply`:

````javascript
reply(sock, msg, fullText + '\n\n⚠️ Erro ao preparar imagem.')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3589 — `sendMessage`:

````javascript
sock.sendMessage(msg.key.remoteJid, { 
      interactiveMessage 
    }, { quoted: msg })
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3596 — `reply`:

````javascript
reply(sock, msg, (text || '') + '\n\n❌ Erro visual. Use !atacar [nome] para continuar.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 3414:
````javascript
db = getDB()
````

Linha 3415:
````javascript
groupId = msg.key.remoteJid
````

Linha 3418:
````javascript
battle = db.prepare('SELECT challenger_id, defender_id, is_championship, challenger_switches, defender_switches FROM battles WHERE id = ?').get(battleId)
````

Linha 3421:
````javascript
t1 = getOrCreateTrainer(battle.challenger_id, groupId)
````

Linha 3422:
````javascript
challengerNick = t1.name || battle.challenger_id.split('@')[0]
````

Linha 3425:
````javascript
t2 = getOrCreateTrainer(battle.defender_id, groupId)
````

Linha 3426:
````javascript
defenderNick = t2.name || battle.defender_id.split('@')[0]
````

Linha 3430:
````javascript
challengerNick = 'Treinador 1'
````

Linha 3431:
````javascript
defenderNick = opponentPokemon.is_wild ? `${formatPokemonName(opponentPokemon.species_name)} (Selvagem)` : 'Oponente'
````

Linha 3433:
````javascript
isChampionship = battle?.is_championship === 1
````

Linha 3434:
````javascript
champSettings = getGroupChampionshipSettings(groupId)
````

Linha 3437:
````javascript
vsBanner = isChampionship 
      ? `🏆 *MODO CAMPEONATO ATIVO!*\n⚔️ *COMBATE:* @${challengerNick} 🆚 @${defenderNick}`
      : `⚔️ *COMBATE:* @${challengerNick} 🆚 @${defenderNick}`
````

Linha 3441:
````javascript
fullText = text || ''
````

Linha 3443:
````javascript
fullText = `${vsBanner}\n\n${fullText}`
````

Linha 3446:
````javascript
isOwnerTurn = currentTurnId === myPokemon.owner_id
````

Linha 3447:
````javascript
imgBuffer = await generateBattleScreen(
      myPokemon, opponentPokemon, weather, isOwnerTurn, challengerNick, defenderNick,
      {
        isChampionship,
        challengerSwitches: battle?.challenger_switches || 0,
        defenderSwitches: battle?.defender_switches || 0,
        maxSwitches: champSettings?.championship_max_switches ?? 2
      }
    )
````

Linha 3463:
````javascript
media = await prepareWAMessageMedia({ 
      image: imgBuffer,
      mimetype: 'image/jpeg'
    }, { 
      upload: sock.waUploadToServer,
      mediaCache: undefined,
      logger: undefined
    })
````

Linha 3473:
````javascript
attackRows = await Promise.all((myPokemon.moves || []).map(async (m, idx) => {
      let moveData = null;
      try {
        moveData = await getMove(m.name);
      } catch (e) {}
      const moveType = (moveData?.type?.name || m.type || 'normal').toLowerCase();
      const moveEmoji = TYPE_EMOJI[moveType] || '⚔️';
      const moveTypePt = (TYPE_PT[moveType] || moveType).toUpperCase();

      return {
        header: `${moveEmoji} ${moveTypePt} • Slot ${idx + 1}`,
        title: `${moveEmoji} ${formatPokemonName(m.name)}`,
        description: `PP: ${m.pp}/${m.maxPp || m.pp}`,
        id: `${prefix}pk atacar ${idx + 1}`
      };
    }))
````

Linha 3474:
````javascript
moveData = null
````

Linha 3476:
````javascript
moveData = await getMove(m.name)
````

Linha 3478:
````javascript
moveType = (moveData?.type?.name || m.type || 'normal').toLowerCase()
````

Linha 3479:
````javascript
moveEmoji = TYPE_EMOJI[moveType] || '⚔️'
````

Linha 3480:
````javascript
moveTypePt = (TYPE_PT[moveType] || moveType).toUpperCase()
````

Linha 3525:
````javascript
buttons = [
      {
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '⚔️ ATACAR',
          sections: [{ title: 'Seus Movimentos', rows: attackRows }]
        })
      }
    ]
````

Linha 3535:
````javascript
maxSwitches = champSettings?.championship_max_switches ?? 2
````

Linha 3566:
````javascript
isSelfTurn = isOwnerTurn
````

Linha 3567:
````javascript
turnName = isSelfTurn ? myPokemon.species_name : opponentPokemon.species_name
````

Linha 3574:
````javascript
interactiveMessage = {
      header: {
        title: '⚔️ BATALHA POKÉMON',
        hasMediaAttachment: true,
        imageMessage: media.imageMessage
      },
      body: { text: fullText },
      footer: { text: `⚔️ ${challengerNick} VS ${defenderNick} • Turno: ${formatPokemonName(turnName)}` },
      nativeFlowMessage: {
        buttons,
        messageVersion: 1
      }
    }
````


### Retorno de getActiveBattle — [start/dados/src/funcs/pokemon/battle/battle.js:954](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/battle/battle.js:954>)

### Retorno de cmdSwitch — [start/dados/src/funcs/pokemon/commands/handler.js:1974](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1974>)

### Retorno de cmdTrade — [start/dados/src/funcs/pokemon/commands/handler.js:1825](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1825>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdSwitch:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdTrade:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '🤝 TROCA DE POKÉMON', guideText, 'Sistema de Trocas Interativas', buttons, msg)

sendInteractiveMessage(sock, msg.key.remoteJid, '🤝 SOLICITAÇÃO DE TROCA', text, 'Trocas entre Treinadores', buttons, msg)
````


Função sendBattleTurn:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
generateBattleScreen(
      myPokemon, opponentPokemon, weather, isOwnerTurn, challengerNick, defenderNick,
      {
        isChampionship,
        challengerSwitches: battle?.challenger_switches || 0,
        defenderSwitches: battle?.defender_switches || 0,
        maxSwitches: champSettings?.championship_max_switches ?? 2
      }
    )

prepareWAMessageMedia({ 
      image: imgBuffer,
      mimetype: 'image/jpeg'
    }, { 
      upload: sock.waUploadToServer,
      mediaCache: undefined,
      logger: undefined
    })

image: imgBuffer (linha 3464)

sections: [{ title: 'Seus Movimentos', rows: attackRows }] (linha 3530)

sections: [{ title: 'Seu Time', rows: switchRows }] (linha 3545)

sections: [{ title: 'Itens Medicinais', rows: itemRows }] (linha 3554)

nativeFlowMessage: {
        buttons,
        messageVersion: 1
      } (linha 3582)

buttons: buttons (linha 3583)

interactiveMessage: interactiveMessage (linha 3590)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
289: se (!hasMention && inBattle)
292: se (cmd === 'switch' || cmd === 'pkswitch')
````

**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:282](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:282>) até linha 296.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'trocar':
      case 'trade':
      case 'pktrocar':
      case 'switch':
      case 'pkswitch': {
        const hasMention = Boolean(msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.length > 0);
        const inBattle = Boolean(getActiveBattle(userId, groupId));
        if (!hasMention && inBattle) {
          return await cmdSwitch(sock, msg, userId, groupId, args, prefix);
        }
        if (cmd === 'switch' || cmd === 'pkswitch') {
          return await cmdSwitch(sock, msg, userId, groupId, args, prefix);
        }
        return await cmdTrade(sock, msg, userId, groupId, args, prefix);
      }
````

### Funções vinculadas

- [getActiveBattle — start/dados/src/funcs/pokemon/battle/battle.js:954](../funcoes/F00340.md)
- [cmdSwitch — start/dados/src/funcs/pokemon/commands/handler.js:1974](../funcoes/F00426.md)
- [cmdTrade — start/dados/src/funcs/pokemon/commands/handler.js:1825](../funcoes/F00422.md)
- [findUserBattle — start/dados/src/funcs/pokemon/battle/battle.js:302](../funcoes/F00332.md)
- [parseBattle — start/dados/src/funcs/pokemon/battle/battle.js:962](../funcoes/F00341.md)
- [getParty — start/dados/src/funcs/pokemon/core/trainer.js:290](../funcoes/F00627.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [switchPokemon — start/dados/src/funcs/pokemon/battle/battle.js:852](../funcoes/F00338.md)
- [sendBattleTurn — start/dados/src/funcs/pokemon/commands/handler.js:3412](../funcoes/F00459.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [setLeadPokemon — start/dados/src/funcs/pokemon/core/trainer.js:364](../funcoes/F00632.md)
- [cleanExpiredBattles — start/dados/src/funcs/pokemon/battle/battle.js:1004](../funcoes/F00343.md)
- [normUser — start/dados/src/funcs/pokemon/battle/battle.js:856](../funcoes/F00339.md)
- [getGroupChampionshipSettings — start/dados/src/funcs/pokemon/core/database.js:612](../funcoes/F00518.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [executeNpcAiCounterAttack — start/dados/src/funcs/pokemon/battle/npc.js:337](../funcoes/F00358.md)
- [finalizeNpcBattle — start/dados/src/funcs/pokemon/battle/npc.js:417](../funcoes/F00359.md)
- [generateBattleScreen — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:770](../funcoes/F00384.md)
- [getMove — start/dados/src/funcs/pokemon/core/pokeapi.js:763](../funcoes/F00560.md)
- [getInventory — start/dados/src/funcs/pokemon/economy/shop.js:416](../funcoes/F00670.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [checkAccuracy — start/dados/src/funcs/pokemon/battle/battle.js:150](../funcoes/F00327.md)
- [checkCrit — start/dados/src/funcs/pokemon/battle/battle.js:159](../funcoes/F00328.md)
- [calculateDamage — start/dados/src/funcs/pokemon/battle/battle.js:69](../funcoes/F00326.md)
- [updatePokemon — start/dados/src/funcs/pokemon/core/trainer.js:390](../funcoes/F00634.md)
- [updateNpcCooldown — start/dados/src/funcs/pokemon/battle/npc.js:121](../funcoes/F00354.md)
- [addCoins — start/dados/src/funcs/pokemon/core/trainer.js:59](../funcoes/F00618.md)
- [addTrainerExp — start/dados/src/funcs/pokemon/core/trainer.js:82](../funcoes/F00620.md)
- [getLeadPokemon — start/dados/src/funcs/pokemon/core/trainer.js:321](../funcoes/F00629.md)
- [addPokemonExp — start/dados/src/funcs/pokemon/core/trainer.js:448](../funcoes/F00637.md)
- [getPokemon — start/dados/src/funcs/pokemon/core/pokeapi.js:348](../funcoes/F00557.md)
- [createPokemon — start/dados/src/funcs/pokemon/core/trainer.js:135](../funcoes/F00624.md)
- [addLog — start/dados/src/funcs/pokemon/core/logger.js:25](../funcoes/F00545.md)
- [drawRoundRectHelper — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:1035](../funcoes/F00386.md)
- [loadImageSafe — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:94](../funcoes/F00376.md)
- [getSpriteUrl — start/dados/src/funcs/pokemon/core/pokeapi.js:1082](../funcoes/F00572.md)
- [drawHPBar — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:996](../funcoes/F00385.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [getTypeEffectiveness — start/dados/src/funcs/pokemon/battle/battle.js:57](../funcoes/F00325.md)
- [calculateTrainerLevel — start/dados/src/funcs/pokemon/core/trainer.js:101](../funcoes/F00621.md)
- [getPokemonById — start/dados/src/funcs/pokemon/core/trainer.js:276](../funcoes/F00626.md)
- [calculateStats — start/dados/src/funcs/pokemon/core/pokeapi.js:955](../funcoes/F00565.md)
- [getPokemonXpInfo — start/dados/src/funcs/pokemon/core/trainer.js:415](../funcoes/F00636.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
- [getRandomNature — start/dados/src/funcs/pokemon/core/pokeapi.js:1016](../funcoes/F00570.md)
- [generateIVs — start/dados/src/funcs/pokemon/core/pokeapi.js:994](../funcoes/F00567.md)
- [generateEVs — start/dados/src/funcs/pokemon/core/pokeapi.js:1009](../funcoes/F00569.md)
- [generateMovesForPokemon — start/dados/src/funcs/pokemon/core/trainer.js:652](../funcoes/F00644.md)
- [parsePokemon — start/dados/src/funcs/pokemon/core/trainer.js:508](../funcoes/F00638.md)
- [calcStat — start/dados/src/funcs/pokemon/core/pokeapi.js:975](../funcoes/F00566.md)
- [roll — start/dados/src/funcs/pokemon/core/pokeapi.js:995](../funcoes/F00568.md)
- [addMove — start/dados/src/funcs/pokemon/core/trainer.js:668](../funcoes/F00645.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Boolean`


# C0643 — !pkdoar

---
**Comando(s):** `!pkdoar` / `!pkpkdoar` / `!pkdoarcoins` / `!pk doar` / `!pokemon doar` / `!pk pkdoar` / `!pokemon pkdoar` / `!pk pkpkdoar` / `!pokemon pkpkdoar` / `!pk doarcoins` / `!pokemon doarcoins` / `!pk pkdoarcoins` / `!pokemon pkdoarcoins`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdDonate — [start/dados/src/funcs/pokemon/commands/handler.js:1868](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1868>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1887 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '🎁 DOAR POKÉCOINS', guideText, 'Economia Pokémon Interativa', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1891 — `reply`:

````javascript
reply(sock, msg, '❌ Você não pode doar PokéCoins para você mesmo!')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1896 — `reply`:

````javascript
reply(sock, msg, `❌ Saldo insuficiente! Você possui *${(senderTrainer.pokecoins || 0).toLocaleString()} 💰 PokéCoins*.`)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:1913 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '🎁 DOAÇÃO CONCLUÍDA', text, 'Economia Pokémon', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1869:
````javascript
mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0] ||
                    msg.message?.extendedTextMessage?.contextInfo?.participant
````

Linha 1872:
````javascript
amount = parseInt(args.find(a => /^\d+$/.test(a))) || 0
````

Linha 1875:
````javascript
guideText = `🎁 *DOAR POKÉCOINS PARA UM TREINADOR* 🎁\n\n` +
      `Transfira PokéCoins do seu saldo para qualquer treinador do grupo!\n\n` +
      `📌 *Exemplo:* *${prefix}pkdoar @usuário 500*\n` +
      `📌 *Exemplo:* *${prefix}doar @usuário 1000*\n\n` +
      `💡 As moedas são creditadas instantaneamente na conta do destinatário.`
````

Linha 1881:
````javascript
buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎒 MEU INVENTÁRIO', id: `${prefix}pk inv` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎁 DAILY GIFT', id: `${prefix}pk daily` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🛒 POKÉSHOP', id: `${prefix}pk shop` }) }
    ]
````

Linha 1894:
````javascript
senderTrainer = getOrCreateTrainer(userId, groupId)
````

Linha 1904:
````javascript
text = `🎉 *DOAÇÃO REALIZADA COM SUCESSO!* 🎁\n\n` +
    `@${userId.split('@')[0]} presenteou @${mentioned.split('@')[0]} com *${amount.toLocaleString()} 💰 PokéCoins*!\n\n` +
    `💰 Seu novo saldo: *${((senderTrainer.pokecoins || 0) - amount).toLocaleString()} PokéCoins*`
````

Linha 1908:
````javascript
buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎒 INVENTÁRIO', id: `${prefix}pk inv` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🛒 POKÉSHOP', id: `${prefix}pk shop` }) }
  ]
````


### Retorno de cmdDonate — [start/dados/src/funcs/pokemon/commands/handler.js:1868](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1868>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdDonate:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '🎁 DOAR POKÉCOINS', guideText, 'Economia Pokémon Interativa', buttons, msg)

sendInteractiveMessage(sock, msg.key.remoteJid, '🎁 DOAÇÃO CONCLUÍDA', text, 'Economia Pokémon', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:298](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:298>) até linha 301.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'doar':
      case 'pkdoar':
      case 'doarcoins':
        return await cmdDonate(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdDonate — start/dados/src/funcs/pokemon/commands/handler.js:1868](../funcoes/F00423.md)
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


# C0644 — !pkrun

---
**Comando(s):** `!pkrun` / `!pkfugir` / `!pk run` / `!pokemon run` / `!pk pkrun` / `!pokemon pkrun` / `!pk fugir` / `!pokemon fugir` / `!pk pkfugir` / `!pokemon pkfugir`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdFlee — [start/dados/src/funcs/pokemon/commands/handler.js:2020](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2020>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2022 — `reply`:

````javascript
reply(sock, msg, result.message)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 2021:
````javascript
result = fleeBattle(userId, groupId)
````


### Retorno de cmdFlee — [start/dados/src/funcs/pokemon/commands/handler.js:2020](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2020>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdFlee:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:303](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:303>) até linha 305.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'run':
      case 'fugir':
        return await cmdFlee(sock, msg, userId, groupId);
````

### Funções vinculadas

- [cmdFlee — start/dados/src/funcs/pokemon/commands/handler.js:2020](../funcoes/F00427.md)
- [fleeBattle — start/dados/src/funcs/pokemon/battle/battle.js:797](../funcoes/F00337.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [findUserBattle — start/dados/src/funcs/pokemon/battle/battle.js:302](../funcoes/F00332.md)
- [updateNpcCooldown — start/dados/src/funcs/pokemon/battle/npc.js:121](../funcoes/F00354.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [cleanExpiredBattles — start/dados/src/funcs/pokemon/battle/battle.js:1004](../funcoes/F00343.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getGroupChampionshipSettings — start/dados/src/funcs/pokemon/core/database.js:612](../funcoes/F00518.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)


# C0645 — !pkginasio

---
**Comando(s):** `!pkginasio` / `!ginasio` / `!pkgym` / `!pk ginasio` / `!pokemon ginasio` / `!pk pkginasio` / `!pokemon pkginasio` / `!pk gym` / `!pokemon gym` / `!pk pkgym` / `!pokemon pkgym`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdGym — [start/dados/src/funcs/pokemon/commands/handler.js:2089](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2089>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2107 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '🏟️ DESAFIO DE GINÁSIO', result.message, 'Resultado da batalha', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 2094:
````javascript
gymId = parseInt(args[0])
````

Linha 2095:
````javascript
result = await challengeGym(userId, groupId, gymId)
````

Linha 2097:
````javascript
buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏟️ VOLTAR AOS GINÁSIOS', id: `${prefix}pk ginasio` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏥 CURAR TIME', id: `${prefix}pk curar` }) }
  ]
````


#### sendInteractiveGymMenu — [start/dados/src/funcs/pokemon/commands/handler.js:2044](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2044>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2086 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, '🏟️ GINÁSIOS DE KANTO', text, 'Desafie os Líderes de Ginásio', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 2045:
````javascript
allGyms = getAllGyms()
````

Linha 2046:
````javascript
trainer = getOrCreateTrainer(userId, groupId)
````

Linha 2047:
````javascript
userBadges = trainer.badges || []
````

Linha 2049:
````javascript
gymRows = allGyms.map(gym => {
    const hasBadge = userBadges.includes(gym.badge_name);
    const badgeEmoji = hasBadge ? '✅' : '🔒';
    return {
      header: `${badgeEmoji} ${gym.badge_name} (Nv. ${gym.difficulty * 10}+)`,
      title: `${gym.name} - Líder ${gym.leader_name}`,
      description: `Recompensa: $${gym.reward_coins} PokéCoins | ${gym.reward_exp} XP`,
      id: `${prefix}pk ginasio ${gym.id}`
    };
  })
````

Linha 2050:
````javascript
hasBadge = userBadges.includes(gym.badge_name)
````

Linha 2051:
````javascript
badgeEmoji = hasBadge ? '✅' : '🔒'
````

Linha 2060:
````javascript
buttons = [
    {
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: '🏟️ SELECIONAR GINÁSIO',
        sections: [{ title: 'Ginásios da Liga Kanto', rows: gymRows }]
      })
    },
    {
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({
        display_text: '🎖️ MINHAS INSÍGNIAS',
        id: `${prefix}pk badges`
      })
    },
    {
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({
        display_text: '🏥 CURAR TIME',
        id: `${prefix}pk curar`
      })
    }
  ]
````

Linha 2084:
````javascript
text = `🏟️ *LIGA POKÉMON - DESAFIO DE GINÁSIOS*\n\nVocê possui *${userBadges.length}/8 Insígnias* da Liga Kanto.\nSelecione o ginásio que deseja desafiar nos botões abaixo:`
````


### Retorno de cmdGym — [start/dados/src/funcs/pokemon/commands/handler.js:2089](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2089>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdGym:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveGymMenu(sock, msg, userId, groupId, prefix)

sendInteractiveMessage(sock, msg.key.remoteJid, '🏟️ DESAFIO DE GINÁSIO', result.message, 'Resultado da batalha', buttons, msg)
````


Função sendInteractiveGymMenu:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sections: [{ title: 'Ginásios da Liga Kanto', rows: gymRows }] (linha 2065)

sendInteractiveMessage(sock, msg.key.remoteJid, '🏟️ GINÁSIOS DE KANTO', text, 'Desafie os Líderes de Ginásio', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:308](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:308>) até linha 310.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ginasio':
      case 'gym':
        return await cmdGym(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdGym — start/dados/src/funcs/pokemon/commands/handler.js:2089](../funcoes/F00430.md)
- [sendInteractiveGymMenu — start/dados/src/funcs/pokemon/commands/handler.js:2044](../funcoes/F00429.md)
- [challengeGym — start/dados/src/funcs/pokemon/battle/gym.js:90](../funcoes/F00347.md)
- [checkAchievements — start/dados/src/funcs/pokemon/economy/achievements.js:109](../funcoes/F00650.md)
- [updateQuestProgress — start/dados/src/funcs/pokemon/economy/achievements.js:220](../funcoes/F00653.md)
- [getAllGyms — start/dados/src/funcs/pokemon/battle/gym.js:73](../funcoes/F00345.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [getNextGym — start/dados/src/funcs/pokemon/battle/gym.js:81](../funcoes/F00346.md)
- [challengeEliteFour — start/dados/src/funcs/pokemon/battle/gym.js:246](../funcoes/F00349.md)
- [getLeadPokemon — start/dados/src/funcs/pokemon/core/trainer.js:321](../funcoes/F00629.md)
- [simulateGymBattle — start/dados/src/funcs/pokemon/battle/gym.js:184](../funcoes/F00348.md)
- [addCoins — start/dados/src/funcs/pokemon/core/trainer.js:59](../funcoes/F00618.md)
- [addTrainerExp — start/dados/src/funcs/pokemon/core/trainer.js:82](../funcoes/F00620.md)
- [addPokemonExp — start/dados/src/funcs/pokemon/core/trainer.js:448](../funcoes/F00637.md)
- [addLog — start/dados/src/funcs/pokemon/core/logger.js:25](../funcoes/F00545.md)
- [buildGymVictoryMessage — start/dados/src/funcs/pokemon/battle/gym.js:356](../funcoes/F00350.md)
- [buildGymDefeatMessage — start/dados/src/funcs/pokemon/battle/gym.js:382](../funcoes/F00351.md)
- [check — start/dados/src/funcs/pokemon/economy/achievements.js:115](../funcoes/F00651.md)
- [getDailyQuests — start/dados/src/funcs/pokemon/economy/achievements.js:198](../funcoes/F00652.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [getPokemon — start/dados/src/funcs/pokemon/core/pokeapi.js:348](../funcoes/F00557.md)
- [calculateStats — start/dados/src/funcs/pokemon/core/pokeapi.js:955](../funcoes/F00565.md)
- [calculateTrainerLevel — start/dados/src/funcs/pokemon/core/trainer.js:101](../funcoes/F00621.md)
- [getPokemonById — start/dados/src/funcs/pokemon/core/trainer.js:276](../funcoes/F00626.md)
- [getPokemonXpInfo — start/dados/src/funcs/pokemon/core/trainer.js:415](../funcoes/F00636.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [calcStat — start/dados/src/funcs/pokemon/core/pokeapi.js:975](../funcoes/F00566.md)
- [parsePokemon — start/dados/src/funcs/pokemon/core/trainer.js:508](../funcoes/F00638.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
- [generateMovesForPokemon — start/dados/src/funcs/pokemon/core/trainer.js:652](../funcoes/F00644.md)
- [addMove — start/dados/src/funcs/pokemon/core/trainer.js:668](../funcoes/F00645.md)


# C0646 — !pkbadges

---
**Comando(s):** `!pkbadges` / `!pk badges` / `!pokemon badges` / `!pk pkbadges` / `!pokemon pkbadges`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdBadges — [start/dados/src/funcs/pokemon/commands/handler.js:2110](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2110>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2130 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Coleção de Insígnias', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 2111:
````javascript
trainer = getOrCreateTrainer(userId, groupId)
````

Linha 2112:
````javascript
badges = trainer.badges || []
````

Linha 2115:
````javascript
text = `🏅 *SEUS BADGES* (${badges.length}/8)\n\n`
````

Linha 2117:
````javascript
hasBadge = badges.includes(gym.badge_name)
````

Linha 2118:
````javascript
text += `${hasBadge ? '✅' : '🔒'} ${gym.badge_name} - ${gym.name}\n`
````

Linha 2122:
````javascript
text += `\n🌟 *Você pode desafiar a Elite Four!* Use *${prefix}ginasio*`
````

Linha 2125:
````javascript
buttons = [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏟️ DESAFIAR GINÁSIO', id: `${prefix}pk ginasio` }) },
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) }
  ]
````


### Retorno de cmdBadges — [start/dados/src/funcs/pokemon/commands/handler.js:2110](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2110>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdBadges:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Coleção de Insígnias', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:312](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:312>) até linha 313.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'badges':
        return await cmdBadges(sock, msg, userId, groupId, prefix);
````

### Funções vinculadas

- [cmdBadges — start/dados/src/funcs/pokemon/commands/handler.js:2110](../funcoes/F00431.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [getAllGyms — start/dados/src/funcs/pokemon/battle/gym.js:73](../funcoes/F00345.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)


# C0647 — !pkraid

---
**Comando(s):** `!pkraid` / `!pkpkraid` / `!pk raid` / `!pokemon raid` / `!pk pkraid` / `!pokemon pkraid` / `!pk pkpkraid` / `!pokemon pkpkraid`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdRaid — [start/dados/src/funcs/pokemon/commands/handler.js:2133](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2133>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2155 — `sendMessage`:

````javascript
sock.sendMessage(msg.key.remoteJid, payload)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2166 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, result.message || result.error || '✅ Raid criada com sucesso!', 'Raid Boss System', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2184 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Sistema de Raid Boss', buttons, msg)
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2231 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Batalhas de Raid Boss', buttons, msg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 2135:
````javascript
result = await createRaid(groupId, userId)
````

Linha 2139:
````javascript
mentions = []
````

Linha 2142:
````javascript
meta = await sock.groupMetadata(groupId)
````

Linha 2143:
````javascript
mentions = meta.participants.map(p => p.id)
````

Linha 2147:
````javascript
megaArtUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${result.boss.id}.png`
````

Linha 2150:
````javascript
payload = {
          image: { url: megaArtUrl },
          caption: result.message,
          mentions: mentions
        }
````

Linha 2162:
````javascript
buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🚨 VER RAIDS ATIVAS', id: `${prefix}pk raid` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏥 CURAR TIME', id: `${prefix}pk curar` }) }
    ]
````

Linha 2169:
````javascript
cdCheck = checkRaidCooldown(userId, groupId)
````

Linha 2170:
````javascript
statusHeader = ''
````

Linha 2172:
````javascript
statusHeader = `🟢 *STATUS DE RAID:* Você está **LIBERADO** para participar ou criar uma Raid!\n───────────────────────────────\n\n`
````

Linha 2174:
````javascript
statusHeader = `⏳ *SEU TEMPO RESTANTE (TR):* **${cdCheck.hours}h ${cdCheck.minutes}m ${cdCheck.seconds}s**\n└ *Aguarde o cooldown zerar para entrar ou criar novas Raids.*\n───────────────────────────────\n\n`
````

Linha 2179:
````javascript
text = `🚨 *_\`PAINEL DE RAIDS POKÉMON\`_* 🚨\n\n${statusHeader}❌ *Nenhuma raid ativa no momento!*\n\n💡 Use o botão abaixo ou *${prefix}pk raid criar* para iniciar uma nova batalha de Raid!`
````

Linha 2180:
````javascript
buttons = [
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '➕ CRIAR RAID', id: `${prefix}pk raid criar` }) },
      { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏥 CURAR TIME', id: `${prefix}pk curar` }) }
    ]
````

Linha 2187:
````javascript
text = `🚨 *_\`PAINEL DE RAIDS POKÉMON\`_* 🚨\n\n${statusHeader}⚔️ *RAIDS EM ANDAMENTO:* \n\n`
````

Linha 2189:
````javascript
buttons = []
````

Linha 2192:
````javascript
text += `⭐ Tier ${raid.tier || 3} | *${formatPokemonName(raid.boss_species_name)}* (Nv.${raid.boss_level})\n`
````

Linha 2193:
````javascript
text += `❤️ HP: ${raid.boss_current_hp}/${raid.boss_max_hp}\n`
````

Linha 2194:
````javascript
text += `👥 ${raid.participants.length}/${raid.max_players} jogadores\n`
````

Linha 2195:
````javascript
text += `🆔 ID: #${raid.id}\n\n`
````


### Retorno de cmdRaid — [start/dados/src/funcs/pokemon/commands/handler.js:2133](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2133>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdRaid:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
image: { url: megaArtUrl } (linha 2151)

sendInteractiveMessage(sock, msg.key.remoteJid, null, result.message || result.error || '✅ Raid criada com sucesso!', 'Raid Boss System', buttons, msg)

sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Sistema de Raid Boss', buttons, msg)

sections: [{ title: 'Raids em Andamento', rows: raidRows }] (linha 2209)

sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Batalhas de Raid Boss', buttons, msg)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:316](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:316>) até linha 318.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'raid':
      case 'pkraid':
        return await cmdRaid(sock, msg, userId, groupId, args, prefix);
````

### Funções vinculadas

- [cmdRaid — start/dados/src/funcs/pokemon/commands/handler.js:2133](../funcoes/F00432.md)
- [createRaid — start/dados/src/funcs/pokemon/battle/raid.js:164](../funcoes/F00365.md)
- [updateQuestProgress — start/dados/src/funcs/pokemon/economy/achievements.js:220](../funcoes/F00653.md)
- [checkRaidCooldown — start/dados/src/funcs/pokemon/battle/raid.js:99](../funcoes/F00361.md)
- [getActiveRaids — start/dados/src/funcs/pokemon/battle/raid.js:578](../funcoes/F00370.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [cleanExpiredRaids — start/dados/src/funcs/pokemon/battle/raid.js:151](../funcoes/F00364.md)
- [getPokemon — start/dados/src/funcs/pokemon/core/pokeapi.js:348](../funcoes/F00557.md)
- [updateTrainerLastRaid — start/dados/src/funcs/pokemon/battle/raid.js:129](../funcoes/F00362.md)
- [buildMegaRaidStartMessage — start/dados/src/funcs/pokemon/battle/raid.js:603](../funcoes/F00372.md)
- [buildRaidStartMessage — start/dados/src/funcs/pokemon/battle/raid.js:586](../funcoes/F00371.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [getDailyQuests — start/dados/src/funcs/pokemon/economy/achievements.js:198](../funcoes/F00652.md)
- [addCoins — start/dados/src/funcs/pokemon/core/trainer.js:59](../funcoes/F00618.md)
- [addTrainerExp — start/dados/src/funcs/pokemon/core/trainer.js:82](../funcoes/F00620.md)
- [getRaidCooldownMs — start/dados/src/funcs/pokemon/battle/raid.js:17](../funcoes/F00360.md)
- [getSystemSetting — start/dados/src/funcs/pokemon/core/database.js:599](../funcoes/F00516.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [calculateTrainerLevel — start/dados/src/funcs/pokemon/core/trainer.js:101](../funcoes/F00621.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)


# C0648 — !joinraid

---
**Comando(s):** `!joinraid` / `!pkjoinraid` / `!pkpkjoinraid` / `!pk joinraid` / `!pokemon joinraid` / `!pk pkjoinraid` / `!pokemon pkjoinraid` / `!pk pkpkjoinraid` / `!pokemon pkpkjoinraid`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdJoinRaid — [start/dados/src/funcs/pokemon/commands/handler.js:2234](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2234>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2242 — `reply`:

````javascript
reply(sock, msg, '❌ Nenhuma raid ativa encontrada neste grupo para você entrar! Use *!pk raid criar* para iniciar uma raid.')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2245 — `reply`:

````javascript
reply(sock, msg, result.message)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 2235:
````javascript
raidId = parseInt(args[0])
````

Linha 2237:
````javascript
raids = getActiveRaids(groupId)
````

Linha 2239:
````javascript
raidId = raids[0].id
````

Linha 2244:
````javascript
result = joinRaid(userId, groupId, raidId)
````


### Retorno de cmdJoinRaid — [start/dados/src/funcs/pokemon/commands/handler.js:2234](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2234>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdJoinRaid:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:320](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:320>) até linha 322.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'joinraid':
      case 'pkjoinraid':
        return await cmdJoinRaid(sock, msg, userId, groupId, args);
````

### Funções vinculadas

- [cmdJoinRaid — start/dados/src/funcs/pokemon/commands/handler.js:2234](../funcoes/F00433.md)
- [getActiveRaids — start/dados/src/funcs/pokemon/battle/raid.js:578](../funcoes/F00370.md)
- [joinRaid — start/dados/src/funcs/pokemon/battle/raid.js:254](../funcoes/F00366.md)
- [updateQuestProgress — start/dados/src/funcs/pokemon/economy/achievements.js:220](../funcoes/F00653.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [cleanExpiredRaids — start/dados/src/funcs/pokemon/battle/raid.js:151](../funcoes/F00364.md)
- [checkRaidCooldown — start/dados/src/funcs/pokemon/battle/raid.js:99](../funcoes/F00361.md)
- [getLeadPokemon — start/dados/src/funcs/pokemon/core/trainer.js:321](../funcoes/F00629.md)
- [updateTrainerLastRaid — start/dados/src/funcs/pokemon/battle/raid.js:129](../funcoes/F00362.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [getDailyQuests — start/dados/src/funcs/pokemon/economy/achievements.js:198](../funcoes/F00652.md)
- [addCoins — start/dados/src/funcs/pokemon/core/trainer.js:59](../funcoes/F00618.md)
- [addTrainerExp — start/dados/src/funcs/pokemon/core/trainer.js:82](../funcoes/F00620.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [getRaidCooldownMs — start/dados/src/funcs/pokemon/battle/raid.js:17](../funcoes/F00360.md)
- [getSystemSetting — start/dados/src/funcs/pokemon/core/database.js:599](../funcoes/F00516.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [calculateTrainerLevel — start/dados/src/funcs/pokemon/core/trainer.js:101](../funcoes/F00621.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)


# C0649 — !raidataque

---
**Comando(s):** `!raidataque` / `!pkraidataque` / `!pkpkraidataque` / `!pk raidataque` / `!pokemon raidataque` / `!pk pkraidataque` / `!pokemon pkraidataque` / `!pk pkpkraidataque` / `!pokemon pkpkraidataque`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdRaidAttack — [start/dados/src/funcs/pokemon/commands/handler.js:2249](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2249>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2257 — `reply`:

````javascript
reply(sock, msg, '❌ Nenhuma raid ativa encontrada para atacar! Use *!pk raid criar* para iniciar uma raid.')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:2260 — `reply`:

````javascript
reply(sock, msg, result.message)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 2250:
````javascript
raidId = parseInt(args[0])
````

Linha 2252:
````javascript
raids = getActiveRaids(groupId)
````

Linha 2254:
````javascript
raidId = raids[0].id
````

Linha 2259:
````javascript
result = await attackRaidBoss(userId, groupId, raidId)
````


### Retorno de cmdRaidAttack — [start/dados/src/funcs/pokemon/commands/handler.js:2249](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:2249>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdRaidAttack:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:324](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:324>) até linha 326.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'raidataque':
      case 'pkraidataque':
        return await cmdRaidAttack(sock, msg, userId, groupId, args);
````

### Funções vinculadas

- [cmdRaidAttack — start/dados/src/funcs/pokemon/commands/handler.js:2249](../funcoes/F00434.md)
- [getActiveRaids — start/dados/src/funcs/pokemon/battle/raid.js:578](../funcoes/F00370.md)
- [attackRaidBoss — start/dados/src/funcs/pokemon/battle/raid.js:330](../funcoes/F00367.md)
- [checkAchievements — start/dados/src/funcs/pokemon/economy/achievements.js:109](../funcoes/F00650.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [cleanExpiredRaids — start/dados/src/funcs/pokemon/battle/raid.js:151](../funcoes/F00364.md)
- [checkRaidCooldown — start/dados/src/funcs/pokemon/battle/raid.js:99](../funcoes/F00361.md)
- [getLeadPokemon — start/dados/src/funcs/pokemon/core/trainer.js:321](../funcoes/F00629.md)
- [updateTrainerLastRaid — start/dados/src/funcs/pokemon/battle/raid.js:129](../funcoes/F00362.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [updatePokemon — start/dados/src/funcs/pokemon/core/trainer.js:390](../funcoes/F00634.md)
- [handleRaidVictory — start/dados/src/funcs/pokemon/battle/raid.js:446](../funcoes/F00368.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [addCoins — start/dados/src/funcs/pokemon/core/trainer.js:59](../funcoes/F00618.md)
- [addTrainerExp — start/dados/src/funcs/pokemon/core/trainer.js:82](../funcoes/F00620.md)
- [check — start/dados/src/funcs/pokemon/economy/achievements.js:115](../funcoes/F00651.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [getRaidCooldownMs — start/dados/src/funcs/pokemon/battle/raid.js:17](../funcoes/F00360.md)
- [getSystemSetting — start/dados/src/funcs/pokemon/core/database.js:599](../funcoes/F00516.md)
- [addPokemonExp — start/dados/src/funcs/pokemon/core/trainer.js:448](../funcoes/F00637.md)
- [addMasterBallToTrainer — start/dados/src/funcs/pokemon/battle/raid.js:137](../funcoes/F00363.md)
- [getPokemon — start/dados/src/funcs/pokemon/core/pokeapi.js:348](../funcoes/F00557.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
- [createPokemon — start/dados/src/funcs/pokemon/core/trainer.js:135](../funcoes/F00624.md)
- [addLog — start/dados/src/funcs/pokemon/core/logger.js:25](../funcoes/F00545.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [calculateTrainerLevel — start/dados/src/funcs/pokemon/core/trainer.js:101](../funcoes/F00621.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonById — start/dados/src/funcs/pokemon/core/trainer.js:276](../funcoes/F00626.md)
- [calculateStats — start/dados/src/funcs/pokemon/core/pokeapi.js:955](../funcoes/F00565.md)
- [getPokemonXpInfo — start/dados/src/funcs/pokemon/core/trainer.js:415](../funcoes/F00636.md)
- [getRandomNature — start/dados/src/funcs/pokemon/core/pokeapi.js:1016](../funcoes/F00570.md)
- [generateIVs — start/dados/src/funcs/pokemon/core/pokeapi.js:994](../funcoes/F00567.md)
- [generateEVs — start/dados/src/funcs/pokemon/core/pokeapi.js:1009](../funcoes/F00569.md)
- [generateMovesForPokemon — start/dados/src/funcs/pokemon/core/trainer.js:652](../funcoes/F00644.md)
- [getParty — start/dados/src/funcs/pokemon/core/trainer.js:290](../funcoes/F00627.md)
- [parsePokemon — start/dados/src/funcs/pokemon/core/trainer.js:508](../funcoes/F00638.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [calcStat — start/dados/src/funcs/pokemon/core/pokeapi.js:975](../funcoes/F00566.md)
- [roll — start/dados/src/funcs/pokemon/core/pokeapi.js:995](../funcoes/F00568.md)
- [addMove — start/dados/src/funcs/pokemon/core/trainer.js:668](../funcoes/F00645.md)


# C0650 — !pknpc

---
**Comando(s):** `!pknpc` / `!npcpk` / `!batalhanpc` / `!npcbattle` / `!npc` / `!pkpknpc` / `!pknpcpk` / `!pkpknpcepico` / `!pkpknpclendario` / `!pkbatalhanpc` / `!pknpcbattle` / `!pk npc` / `!pokemon npc` / `!pk pknpc` / `!pokemon pknpc` / `!pk pkpknpc` / `!pokemon pkpknpc` / `!pk npcpk` / `!pokemon npcpk` / `!pk pknpcpk` / `!pokemon pknpcpk` / `!pk pkpknpcepico` / `!pokemon pkpknpcepico` / `!pk pkpknpclendario` / `!pokemon pkpknpclendario` / `!pk batalhanpc` / `!pokemon batalhanpc` / `!pk pkbatalhanpc` / `!pokemon pkbatalhanpc` / `!pk npcbattle` / `!pokemon npcbattle` / `!pk pknpcbattle` / `!pokemon pknpcbattle`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdNpc — [start/dados/src/funcs/pokemon/commands/handler.js:4948](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:4948>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4957 — `sendInteractiveMessage`:

````javascript
sendInteractiveMessage(
      sock,
      msg.key.remoteJid,
      '⚔️ BATALHA CONTRA NPC (PvE)',
      panel.text,
      'Batalhas contra NPCs Épicos e Lendários',
      panel.interactiveButtons,
      msg
    )
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:4973 — `reply`:

````javascript
reply(sock, msg, res.message)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 4949:
````javascript
difficulty = args[0]?.toLowerCase()
````

Linha 4951:
````javascript
difficulty = 'epico'
````

Linha 4952:
````javascript
difficulty = 'lendario'
````

Linha 4956:
````javascript
panel = buildNpcPanelMessage(userId, groupId, prefix)
````

Linha 4968:
````javascript
normDiff = (difficulty === 'lendario' || difficulty === 'lendário') ? 'lendario' : 'epico'
````

Linha 4970:
````javascript
res = await startNpcBattle(userId, groupId, normDiff)
````


#### sendBattleTurn — [start/dados/src/funcs/pokemon/commands/handler.js:3412](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:3412>)

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3459 — `reply`:

````javascript
reply(sock, msg, fullText + '\n\n⚠️ Erro ao carregar interface visual, mas a batalha continua!')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3571 — `reply`:

````javascript
reply(sock, msg, fullText + '\n\n⚠️ Erro ao preparar imagem.')
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3589 — `sendMessage`:

````javascript
sock.sendMessage(msg.key.remoteJid, { 
      interactiveMessage 
    }, { quoted: msg })
````

Envio em start/dados/src/funcs/pokemon/commands/handler.js:3596 — `reply`:

````javascript
reply(sock, msg, (text || '') + '\n\n❌ Erro visual. Use !atacar [nome] para continuar.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 3414:
````javascript
db = getDB()
````

Linha 3415:
````javascript
groupId = msg.key.remoteJid
````

Linha 3418:
````javascript
battle = db.prepare('SELECT challenger_id, defender_id, is_championship, challenger_switches, defender_switches FROM battles WHERE id = ?').get(battleId)
````

Linha 3421:
````javascript
t1 = getOrCreateTrainer(battle.challenger_id, groupId)
````

Linha 3422:
````javascript
challengerNick = t1.name || battle.challenger_id.split('@')[0]
````

Linha 3425:
````javascript
t2 = getOrCreateTrainer(battle.defender_id, groupId)
````

Linha 3426:
````javascript
defenderNick = t2.name || battle.defender_id.split('@')[0]
````

Linha 3430:
````javascript
challengerNick = 'Treinador 1'
````

Linha 3431:
````javascript
defenderNick = opponentPokemon.is_wild ? `${formatPokemonName(opponentPokemon.species_name)} (Selvagem)` : 'Oponente'
````

Linha 3433:
````javascript
isChampionship = battle?.is_championship === 1
````

Linha 3434:
````javascript
champSettings = getGroupChampionshipSettings(groupId)
````

Linha 3437:
````javascript
vsBanner = isChampionship 
      ? `🏆 *MODO CAMPEONATO ATIVO!*\n⚔️ *COMBATE:* @${challengerNick} 🆚 @${defenderNick}`
      : `⚔️ *COMBATE:* @${challengerNick} 🆚 @${defenderNick}`
````

Linha 3441:
````javascript
fullText = text || ''
````

Linha 3443:
````javascript
fullText = `${vsBanner}\n\n${fullText}`
````

Linha 3446:
````javascript
isOwnerTurn = currentTurnId === myPokemon.owner_id
````

Linha 3447:
````javascript
imgBuffer = await generateBattleScreen(
      myPokemon, opponentPokemon, weather, isOwnerTurn, challengerNick, defenderNick,
      {
        isChampionship,
        challengerSwitches: battle?.challenger_switches || 0,
        defenderSwitches: battle?.defender_switches || 0,
        maxSwitches: champSettings?.championship_max_switches ?? 2
      }
    )
````

Linha 3463:
````javascript
media = await prepareWAMessageMedia({ 
      image: imgBuffer,
      mimetype: 'image/jpeg'
    }, { 
      upload: sock.waUploadToServer,
      mediaCache: undefined,
      logger: undefined
    })
````

Linha 3473:
````javascript
attackRows = await Promise.all((myPokemon.moves || []).map(async (m, idx) => {
      let moveData = null;
      try {
        moveData = await getMove(m.name);
      } catch (e) {}
      const moveType = (moveData?.type?.name || m.type || 'normal').toLowerCase();
      const moveEmoji = TYPE_EMOJI[moveType] || '⚔️';
      const moveTypePt = (TYPE_PT[moveType] || moveType).toUpperCase();

      return {
        header: `${moveEmoji} ${moveTypePt} • Slot ${idx + 1}`,
        title: `${moveEmoji} ${formatPokemonName(m.name)}`,
        description: `PP: ${m.pp}/${m.maxPp || m.pp}`,
        id: `${prefix}pk atacar ${idx + 1}`
      };
    }))
````

Linha 3474:
````javascript
moveData = null
````

Linha 3476:
````javascript
moveData = await getMove(m.name)
````

Linha 3478:
````javascript
moveType = (moveData?.type?.name || m.type || 'normal').toLowerCase()
````

Linha 3479:
````javascript
moveEmoji = TYPE_EMOJI[moveType] || '⚔️'
````

Linha 3480:
````javascript
moveTypePt = (TYPE_PT[moveType] || moveType).toUpperCase()
````

Linha 3525:
````javascript
buttons = [
      {
        name: 'single_select',
        buttonParamsJson: JSON.stringify({
          title: '⚔️ ATACAR',
          sections: [{ title: 'Seus Movimentos', rows: attackRows }]
        })
      }
    ]
````

Linha 3535:
````javascript
maxSwitches = champSettings?.championship_max_switches ?? 2
````

Linha 3566:
````javascript
isSelfTurn = isOwnerTurn
````

Linha 3567:
````javascript
turnName = isSelfTurn ? myPokemon.species_name : opponentPokemon.species_name
````

Linha 3574:
````javascript
interactiveMessage = {
      header: {
        title: '⚔️ BATALHA POKÉMON',
        hasMediaAttachment: true,
        imageMessage: media.imageMessage
      },
      body: { text: fullText },
      footer: { text: `⚔️ ${challengerNick} VS ${defenderNick} • Turno: ${formatPokemonName(turnName)}` },
      nativeFlowMessage: {
        buttons,
        messageVersion: 1
      }
    }
````


### Retorno de cmdNpc — [start/dados/src/funcs/pokemon/commands/handler.js:4948](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:4948>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdNpc:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendInteractiveMessage(
      sock,
      msg.key.remoteJid,
      '⚔️ BATALHA CONTRA NPC (PvE)',
      panel.text,
      'Batalhas contra NPCs Épicos e Lendários',
      panel.interactiveButtons,
      msg
    )
````


Função sendBattleTurn:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
generateBattleScreen(
      myPokemon, opponentPokemon, weather, isOwnerTurn, challengerNick, defenderNick,
      {
        isChampionship,
        challengerSwitches: battle?.challenger_switches || 0,
        defenderSwitches: battle?.defender_switches || 0,
        maxSwitches: champSettings?.championship_max_switches ?? 2
      }
    )

prepareWAMessageMedia({ 
      image: imgBuffer,
      mimetype: 'image/jpeg'
    }, { 
      upload: sock.waUploadToServer,
      mediaCache: undefined,
      logger: undefined
    })

image: imgBuffer (linha 3464)

sections: [{ title: 'Seus Movimentos', rows: attackRows }] (linha 3530)

sections: [{ title: 'Seu Time', rows: switchRows }] (linha 3545)

sections: [{ title: 'Itens Medicinais', rows: itemRows }] (linha 3554)

nativeFlowMessage: {
        buttons,
        messageVersion: 1
      } (linha 3582)

buttons: buttons (linha 3583)

interactiveMessage: interactiveMessage (linha 3590)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [start/dados/src/funcs/pokemon/commands/handler.js:329](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:329>) até linha 336.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'npc':
      case 'pknpc':
      case 'npcpk':
      case 'pknpcepico':
      case 'pknpclendario':
      case 'batalhanpc':
      case 'npcbattle':
        return await cmdNpc(sock, msg, userId, groupId, args, cmd, prefix);
````

### Funções vinculadas

- [cmdNpc — start/dados/src/funcs/pokemon/commands/handler.js:4948](../funcoes/F00479.md)
- [buildNpcPanelMessage — start/dados/src/funcs/pokemon/battle/npc.js:147](../funcoes/F00355.md)
- [startNpcBattle — start/dados/src/funcs/pokemon/battle/npc.js:260](../funcoes/F00357.md)
- [sendBattleTurn — start/dados/src/funcs/pokemon/commands/handler.js:3412](../funcoes/F00459.md)
- [getNpcBattleCooldownStatus — start/dados/src/funcs/pokemon/battle/npc.js:72](../funcoes/F00352.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [getLeadPokemon — start/dados/src/funcs/pokemon/core/trainer.js:321](../funcoes/F00629.md)
- [formatPokemonName — start/dados/src/funcs/pokemon/core/pokeapi.js:1026](../funcoes/F00571.md)
- [generateNpcLeader — start/dados/src/funcs/pokemon/battle/npc.js:190](../funcoes/F00356.md)
- [updateNpcCooldown — start/dados/src/funcs/pokemon/battle/npc.js:121](../funcoes/F00354.md)
- [getOrCreateTrainer — start/dados/src/funcs/pokemon/core/trainer.js:25](../funcoes/F00616.md)
- [getGroupChampionshipSettings — start/dados/src/funcs/pokemon/core/database.js:612](../funcoes/F00518.md)
- [generateBattleScreen — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:770](../funcoes/F00384.md)
- [getMove — start/dados/src/funcs/pokemon/core/pokeapi.js:763](../funcoes/F00560.md)
- [getParty — start/dados/src/funcs/pokemon/core/trainer.js:290](../funcoes/F00627.md)
- [getInventory — start/dados/src/funcs/pokemon/economy/shop.js:416](../funcoes/F00670.md)
- [formatRemaining — start/dados/src/funcs/pokemon/battle/npc.js:97](../funcoes/F00353.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [getPokemon — start/dados/src/funcs/pokemon/core/pokeapi.js:348](../funcoes/F00557.md)
- [generateMovesForPokemon — start/dados/src/funcs/pokemon/core/trainer.js:652](../funcoes/F00644.md)
- [parseTrainer — start/dados/src/funcs/pokemon/core/trainer.js:108](../funcoes/F00622.md)
- [drawRoundRectHelper — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:1035](../funcoes/F00386.md)
- [loadImageSafe — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:94](../funcoes/F00376.md)
- [getSpriteUrl — start/dados/src/funcs/pokemon/core/pokeapi.js:1082](../funcoes/F00572.md)
- [drawHPBar — start/dados/src/funcs/pokemon/canvas/pokemonCard.js:996](../funcoes/F00385.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [addMove — start/dados/src/funcs/pokemon/core/trainer.js:668](../funcoes/F00645.md)
- [safeJSON — start/dados/src/funcs/pokemon/core/trainer.js:123](../funcoes/F00623.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)
