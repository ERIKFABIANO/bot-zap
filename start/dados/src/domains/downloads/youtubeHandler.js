// Comandos: play/ytmp3 (áudio) e video/playvid/ytmp4 (vídeo) — download do YouTube.
// Extraído literalmente de legacyDispatcher.js, sem mudança de comportamento.

export const YOUTUBE_AUDIO_ALIASES = ['play', 'ytmp3'];
export const YOUTUBE_VIDEO_ALIASES = ['video', 'playvid', 'ytmp4'];
export const YOUTUBE_ALIASES = [...YOUTUBE_AUDIO_ALIASES, ...YOUTUBE_VIDEO_ALIASES];

export async function handleYoutubeCommand(command, context) {
  if (!YOUTUBE_ALIASES.includes(command)) return false;

  const { q, prefix, reply, youtube, nazu, from, info, nomebot } = context;

  if (YOUTUBE_AUDIO_ALIASES.includes(command)) {
    try {
      if (!q) {
        reply(`
🎵 *GAMEVERSE MUSIC - YOUTUBE MP3*

Envie o nome da música ou link do YouTube.

💡 *Exemplos:*
• ${prefix + command} Back to Black
• ${prefix + command} https://youtube.com/watch?v=...
`);
        return true;
      }

      let videoInfo = null;
      const isDirectUrl = q.includes('youtube.com') || q.includes('youtu.be');

      if (isDirectUrl) {
        try {
          const searchRes = await youtube.searchMany(q, 1);
          if (searchRes.ok && searchRes.results && searchRes.results.length > 0) {
            videoInfo = searchRes.results[0];
          }
        } catch (e) { /* ignore search error for direct link */ }
      } else {
        await reply(`🔎 *Buscando no YouTube...*\n\n🎵 *${q}*`);
        const searchRes = await youtube.searchMany(q, 1);
        if (!searchRes.ok || !searchRes.results || !searchRes.results.length) {
          reply(`❌ Nenhum resultado encontrado para: *${q}*`);
          return true;
        }
        videoInfo = searchRes.results[0];
      }

      const title = videoInfo?.title || 'Música do YouTube';
      const canal = videoInfo?.author?.name || 'YouTube';
      const duracao = videoInfo?.timestamp || '--:--';
      const videoUrl = videoInfo?.url || (isDirectUrl ? q : `https://youtube.com`);
      const thumb = videoInfo?.thumbnail || videoInfo?.image || '';

      // 1. Enviar Card com Capa (se houver)
      if (thumb) {
        try {
          await nazu.sendMessage(from, {
            image: { url: thumb },
            caption: `🎵 *GAMEVERSE MUSIC* 🎵\n━━━━━━━━━━━━━━━━━━━\n📌 *Título:* ${title}\n👤 *Canal:* ${canal}\n⏱️ *Duração:* ${duracao}\n🔗 *Link:* ${videoUrl}`
          }, { quoted: info });
        } catch (e) { /* ignore image preview error */ }
      }

      // 2. Função Auxiliar para Texto de Progresso
      const buildProgressText = (statusText, progressBarText = '', sizeText = '') => {
        let text = `🚀 *Baixando Áudio do YouTube*\n━━━━━━━━━━━━━━━━━━━\n🎵 *${title}*\n⏱️ *Duração:* ${duracao}`;
        if (sizeText) text += `\n📦 *Tamanho:* ${sizeText}`;
        text += `\n🔄 *Status:* ${statusText}`;
        if (progressBarText) text += `\n${progressBarText}`;
        text += `\n━━━━━━━━━━━━━━━━━━━`;
        return text;
      };

      // 3. Enviar Mensagem de Texto de Progresso (editável no protocolo WhatsApp)
      const msgProgress = await reply(buildProgressText('Inicializando...', '[░░░░░░░░░░] 0%'));

      // 4. Processar Download da Música com Barra de Progresso em Tempo Real
      let lastUpdate = 0;
      let lastPercent = -1;

      const dlRes = await youtube.mp3(videoUrl, (progress) => {
        const now = Date.now();
        const currentPercent = Math.floor(progress.percent || 0);

        if ((now - lastUpdate > 800 && currentPercent !== lastPercent) || currentPercent === 100) {
          lastUpdate = now;
          lastPercent = currentPercent;

          const barLength = 10;
          const progressChars = Math.min(barLength, Math.max(0, Math.round(barLength * (currentPercent / 100))));
          const bar = '▓'.repeat(progressChars) + '░'.repeat(barLength - progressChars);
          const loadedMb = progress.loaded ? (progress.loaded / (1024 * 1024)).toFixed(2) + ' MB' : '';

          const updatedText = buildProgressText('Baixando...', `[${bar}] ${currentPercent}%`, loadedMb);

          if (msgProgress && msgProgress.key) {
            nazu.sendMessage(from, {
              edit: msgProgress.key,
              text: updatedText
            }).catch(() => {});
          }
        }
      });

      if (msgProgress && msgProgress.key) {
        const finalCard = buildProgressText('✅ Download concluído! Enviando áudio...');
        nazu.sendMessage(from, {
          edit: msgProgress.key,
          text: finalCard
        }).catch(() => {});
      }

      if (!dlRes.ok || !dlRes.buffer) {
        nazu.sendMessage(from, { text: `❌ Erro ao baixar o áudio: ${dlRes.msg || 'Falha no download'}` }, { quoted: info });
        return true;
      }

      // 3. Enviar o Áudio MP3 para o Usuário
      let sentAudio = false;
      try {
        await nazu.sendMessage(from, {
          audio: dlRes.buffer,
          mimetype: 'audio/mpeg',
          ptt: false,
          fileName: dlRes.filename || `${dlRes.title || title}.mp3`
        }, { quoted: info });
        sentAudio = true;
      } catch (err1) {
        console.error('Falha ao enviar audio/mpeg:', err1.message);
      }

      if (!sentAudio) {
        try {
          await nazu.sendMessage(from, {
            audio: dlRes.buffer,
            mimetype: 'audio/mp4',
            fileName: dlRes.filename || `${dlRes.title || title}.mp3`
          }, { quoted: info });
          sentAudio = true;
        } catch (err2) {
          console.error('Falha ao enviar audio/mp4:', err2.message);
        }
      }

      if (!sentAudio) {
        await nazu.sendMessage(from, {
          document: dlRes.buffer,
          fileName: dlRes.filename || `${dlRes.title || title}.mp3`,
          mimetype: 'audio/mpeg'
        }, { quoted: info });
      }

    } catch (err) {
      console.error('Erro no comando play:', err);
      reply("❌ Ocorreu um erro ao processar sua solicitação de música.");
    }

    return true;
  }

  // YOUTUBE_VIDEO_ALIASES: video/playvid/ytmp4
  try {
    if (!q) {
      reply(`Digite o nome do vídeo ou um link do YouTube.\n> Ex: ${prefix + command} Back to Black`);
      return true;
    }

    let videoUrl;

    if (q.includes('youtube.com') || q.includes('youtu.be')) {
      videoUrl = q;
      const msg = await reply(`🚀 *Baixando Vídeo*\n━━━━━━━━━━━━━━━\n🔄 *Status:* Inicializando...\n[░░░░░░░░░░] 0%\n━━━━━━━━━━━━━━━`);

      let lastUpdate = 0;

      youtube.mp4(videoUrl, 720, (progress) => {
        const now = Date.now();
        if (now - lastUpdate > 2000 || progress.percent === 100) {
          lastUpdate = now;
          const barLength = 10;
          const progressChars = Math.round(barLength * (progress.percent / 100));
          const bar = '▓'.repeat(progressChars) + '░'.repeat(barLength - progressChars);
          const sizeMb = (progress.total / (1024 * 1024)).toFixed(2);

          nazu.sendMessage(from, {
            edit: msg.key,
            text: `🚀 *Baixando Vídeo*\n━━━━━━━━━━━━━━━\n📦 *Tamanho:* ${sizeMb} MB\n🔄 *Status:* Baixando...\n[${bar}] ${progress.percent}%\n━━━━━━━━━━━━━━━`
          }).catch(() => {});
        }
      })

        .then(async (dlRes) => {
          if (!dlRes.ok) return reply(dlRes.msg);

          try {
            await nazu.sendMessage(from, {
              video: dlRes.buffer,
              fileName: `${dlRes.filename}`,
              mimetype: 'video/mp4'
            }, {
              quoted: info
            });
          } catch (videoError) {
            if (String(videoError).includes("ENOSPC") || String(videoError).includes("size")) {
              await reply('Arquivo muito grande, enviando como documento...');
              await nazu.sendMessage(from, {
                document: dlRes.buffer,
                fileName: `${dlRes.filename}`,
                mimetype: 'video/mp4'
              }, {
                quoted: info
              });
            } else {
              throw videoError;
            }
          }
        })
        .catch((e) => {
          console.error('Erro ao baixar/enviar vídeo direto (promise):', e);
          reply('❌ Ocorreu um erro ao processar sua solicitação. Por favor, tente novamente mais tarde.');
        });
      return true;
    } else {
      // Use Promise .then for search
      youtube.search(q)
        .then(async (videoInfo) => {

          if (!videoInfo.ok) return reply(videoInfo.msg);
          videoUrl = videoInfo.data.url;

          const caption = `\n🎬 *Vídeo Encontrado* 🎬\n\n📌 *Título:* ${videoInfo.data.title}\n👤 *Artista/Canal:* ${videoInfo.data.author.name}\n⏱ *Duração:* ${videoInfo.data.timestamp} (${videoInfo.data.seconds} segundos)\n👀 *Visualizações:* ${videoInfo.data.views.toLocaleString()}\n📅 *Publicado:* ${videoInfo.data.ago}\n📜 *Descrição:* ${videoInfo.data.description.slice(0, 100)}${videoInfo.data.description.length > 100 ? '...' : ''}\n🔗 *Link:* ${videoInfo.data.url}\n\n📹 *Enviando seu vídeo, aguarde!*`;

          nazu.sendMessage(from, {
            image: { url: videoInfo.data.thumbnail },
            caption: caption,
            footer: `By: ${nomebot}`
          }, { quoted: info }).catch((sendErr) => console.error('Erro ao enviar mensagem de resultado (playvid):', sendErr));

          let lastUpdate = 0;
          const progMsg = await reply(`🚀 *Baixando Vídeo*\n━━━━━━━━━━━━━━━\n🔄 *Status:* Inicializando...\n[░░░░░░░░░░] 0%\n━━━━━━━━━━━━━━━`);

          return youtube.mp4(videoUrl, 720, (progress) => {
            const now = Date.now();
            if (now - lastUpdate > 2000 || progress.percent === 100) {
              lastUpdate = now;
              const barLength = 10;
              const progressChars = Math.round(barLength * (progress.percent / 100));
              const bar = '▓'.repeat(progressChars) + '░'.repeat(barLength - progressChars);
              const sizeMb = (progress.total / (1024 * 1024)).toFixed(2);

              nazu.sendMessage(from, {
                edit: progMsg.key,
                text: `🚀 *Baixando Vídeo*\n━━━━━━━━━━━━━━━\n📦 *Tamanho:* ${sizeMb} MB\n🔄 *Status:* Baixando...\n[${bar}] ${progress.percent}%\n━━━━━━━━━━━━━━━`
              }).catch(() => {});
            }
          });
        })
        .then(async (dlRes) => {

          if (!dlRes.ok) return reply(dlRes.msg);

          try {
            await nazu.sendMessage(from, {
              video: dlRes.buffer,
              fileName: `${dlRes.filename}`,
              mimetype: 'video/mp4'
            }, { quoted: info });
          } catch (videoError) {
            if (String(videoError).includes("ENOSPC") || String(videoError).includes("size")) {
              await reply('Arquivo muito grande, enviando como documento...');
              await nazu.sendMessage(from, {
                document: dlRes.buffer,
                fileName: `${dlRes.filename}`,
                mimetype: 'video/mp4'
              }, { quoted: info });
            } else {
              throw videoError;
            }
          }
        })
        .catch((e) => {
          console.error('Erro no download/playvid:', e);
          reply("❌ Ocorreu um erro ao processar sua solicitação. Por favor, tente novamente mais tarde.");
        });

      return true;
    }

    // O fluxo de busca/baixar já foi tratado via promessas acima.
  } catch (e) {
    console.error('Erro no comando playvid/ytmp4:', e);

    reply("❌ Ocorreu um erro ao processar sua solicitação. Por favor, tente novamente mais tarde.");
  }

  return true;
}
